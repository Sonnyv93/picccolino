#!/usr/bin/env python3
"""
rough_cut.py - cut the dead air out of a talking-head clip.

Usage:
    python3 scripts/rough_cut.py raw.mp4 [-o cut.mp4] [--words words.json] [--transcribe]

Two ways to find the cuts:
  * words mode  (--words file, or --transcribe with faster-whisper):
        keeps only the spoken words, cuts every gap between words longer than
        --max-gap (default 0.10s), and drops a sentence when you say it again
        right after (keeps the LAST take, which is usually the corrected one).
  * silence mode (default when no words are available):
        uses ffmpeg's silence detector to cut pauses, no model needed.

Writes next to the output:
    <out>.words.json      word timings moved onto the CUT timeline (feed to captions.py)
    <out>.cuts.json       which spans of the raw clip were kept

words.json format: [{"s": start_sec, "e": end_sec, "w": "word"}, ...]
"""
import argparse
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

PAD = 0.05  # seconds of breathing room kept around speech so cuts don't clip words


def sh(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def duration(video):
    return float(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                     "-of", "csv=p=0", str(video)]).stdout.strip())


def transcribe_words(video):
    try:
        from faster_whisper import WhisperModel
        model = WhisperModel("small", device="cpu", compute_type="int8")
    except Exception as e:
        sys.exit(f"ERROR: could not load faster-whisper model ({type(e).__name__}). "
                 "Install it (pip install faster-whisper) and make sure huggingface.co is reachable, "
                 "or run without --transcribe to use silence mode.")
    segs, _ = model.transcribe(str(video), word_timestamps=True, vad_filter=True)
    return [{"s": round(w.start, 3), "e": round(w.end, 3), "w": w.word.strip()}
            for s in segs for w in (s.words or [])]


def norm(text):
    return re.sub(r"[^a-z0-9 ]", "", text.lower()).strip()


def sentences(words, split_gap=0.6):
    """Group words into sentences: split on end punctuation or a long pause."""
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        if nxt is None or re.search(r"[.!?]$", w["w"]) or nxt["s"] - w["e"] > split_gap:
            out.append(cur)
            cur = []
    return out


def drop_retakes(words, threshold=0.6):
    """If a sentence is repeated (or restarted) by the next one, keep only the later take."""
    sents = sentences(words)
    keep = []
    for i, s in enumerate(sents):
        if i + 1 < len(sents):
            a = norm(" ".join(w["w"] for w in s))
            b = norm(" ".join(w["w"] for w in sents[i + 1]))
            b_head = " ".join(b.split()[: len(a.split())])  # compare against the same length
            if a and difflib.SequenceMatcher(None, a, b_head).ratio() >= threshold:
                continue  # retake follows: drop this one
        keep.extend(s)
    return keep


def spans_from_words(words, max_gap, total):
    spans = []
    for w in words:
        s, e = max(0.0, w["s"] - PAD), min(total, w["e"] + PAD)
        if spans and s - spans[-1][1] <= max_gap:
            spans[-1][1] = max(spans[-1][1], e)
        else:
            spans.append([s, e])
    return spans


def spans_from_silence(video, total, noise_db, min_silence):
    r = sh(["ffmpeg", "-hide_banner", "-i", str(video), "-af",
            f"silencedetect=noise={noise_db}dB:d={min_silence}", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    spans, cursor = [], 0.0
    for i, s in enumerate(starts):
        if s - cursor > 0.05:
            spans.append([max(0.0, cursor - PAD), min(total, s + PAD)])
        cursor = ends[i] if i < len(ends) else total
    if total - cursor > 0.05:
        spans.append([max(0.0, cursor - PAD), total])
    merged = []
    for s, e in spans:  # padding can make neighbours overlap
        if merged and s <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], e)
        else:
            merged.append([s, e])
    return merged


def render(video, spans, out):
    expr = "+".join(f"between(t,{s:.3f},{e:.3f})" for s, e in spans)
    vf = f"select='{expr}',setpts=N/FRAME_RATE/TB"
    af = f"aselect='{expr}',asetpts=N/SR/TB"
    r = sh(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vf", vf, "-af", af,
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-b:a", "192k",
            str(out)])
    if r.returncode != 0:
        sys.exit("ffmpeg failed:\n" + r.stderr[-2000:])


def remap(words, spans):
    """Move word times from the raw timeline onto the cut timeline."""
    out, offset, j = [], 0.0, 0
    starts = []
    for s, e in spans:
        starts.append(offset)
        offset += e - s
    for w in words:
        for k, (s, e) in enumerate(spans):
            if s <= w["s"] < e:
                ns = starts[k] + (w["s"] - s)
                ne = starts[k] + (min(w["e"], e) - s)
                out.append({"s": round(ns, 3), "e": round(ne, 3), "w": w["w"]})
                break
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("-o", "--out")
    ap.add_argument("--words", help="words.json with word timestamps")
    ap.add_argument("--transcribe", action="store_true", help="make word timestamps with faster-whisper")
    ap.add_argument("--max-gap", type=float, default=0.10, help="words mode: cut gaps longer than this")
    ap.add_argument("--keep-retakes", action="store_true", help="words mode: don't drop repeated lines")
    ap.add_argument("--noise", type=float, default=-35, help="silence mode: dB below which counts as silence")
    ap.add_argument("--min-silence", type=float, default=0.25, help="silence mode: shortest pause to cut")
    a = ap.parse_args()

    video = Path(a.video)
    out = Path(a.out or video.with_name(video.stem + ".cut.mp4"))
    total = duration(video)

    words = None
    if a.words:
        words = json.loads(Path(a.words).read_text())
    elif a.transcribe:
        words = transcribe_words(video)
        Path(out.with_suffix(".raw-words.json")).write_text(json.dumps(words, indent=1))

    if words:
        mode = "words"
        used = words if a.keep_retakes else drop_retakes(words)
        spans = spans_from_words(used, a.max_gap, total)
    else:
        mode = "silence"
        used = None
        spans = spans_from_silence(video, total, a.noise, a.min_silence)

    if not spans:
        sys.exit("Nothing to keep: no speech found. Try a lower --noise (e.g. -45).")

    render(video, spans, out)
    kept = sum(e - s for s, e in spans)
    base = out.with_suffix("")
    Path(f"{base}.cuts.json").write_text(json.dumps({"mode": mode, "spans": spans}, indent=1))
    if used:
        Path(f"{base}.words.json").write_text(json.dumps(remap(used, spans), indent=1))

    print(json.dumps({
        "mode": mode, "out": str(out),
        "raw_seconds": round(total, 2), "cut_seconds": round(kept, 2),
        "removed_seconds": round(total - kept, 2), "pieces": len(spans),
        "dropped_retake_words": (len(words) - len(used)) if words else 0,
        "words_for_captions": f"{base}.words.json" if used else None,
    }, indent=2))


if __name__ == "__main__":
    main()
