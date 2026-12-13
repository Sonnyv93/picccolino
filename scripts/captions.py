#!/usr/bin/env python3
"""
captions.py - big, punchy reel subtitles from word timestamps.

Usage:
    python3 scripts/captions.py words.json [-o captions.ass] [--burn video.mp4] [--style trading|piccolino]

Rules:
    MAX_WORDS = 3     words per caption before we look for a break
    GAP_LEAD  = 0.02  a caption ends this long before the next one starts
    MAX_HOLD  = 2.0   never hold a caption longer than this over a silence

--burn renders the captions onto the video (needs ffmpeg with libass) -> <video>.captioned.mp4
words.json comes from rough_cut.py (<out>.words.json) or any [{"s","e","w"}] list.
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

MAX_WORDS = 3
GAP_LEAD = 0.02
MAX_HOLD = 2.0
BREAK_GAP = 0.30  # a pause this long always starts a new caption

# Colours are ASS &HAABBGGRR. One look per account so the two feeds stay distinct.
STYLES = {
    # trading: white text, heavy black outline, green highlight colour for emphasis
    "trading":   dict(font="Arial Black", size=88, primary="&H00FFFFFF", outline="&H00000000",
                      accent="&H0055E000", y=1180),
    # piccolino: warm cream text, dark outline
    "piccolino": dict(font="Georgia", size=84, primary="&H00D8EEF7", outline="&H00101418",
                      accent="&H004FA7E8", y=1250),
}


def ts(t):
    t = max(0.0, t)
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def cues(words):
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        end_punct = re.search(r"[.!?,;:]$", w["w"])
        if (nxt is None or len(cur) >= MAX_WORDS or end_punct
                or nxt["s"] - w["e"] > BREAK_GAP):
            out.append(cur)
            cur = []
    timed = []
    for i, c in enumerate(out):
        start = c[0]["s"]
        end = min(c[-1]["e"], start + MAX_HOLD) if i + 1 == len(out) else c[-1]["e"]
        if i + 1 < len(out):
            end = min(max(end, c[-1]["e"]), out[i + 1][0]["s"] - GAP_LEAD)
        end = min(end, start + MAX_HOLD)
        text = " ".join(w["w"] for w in c)
        text = re.sub(r"[,;:]$", "", text).upper()
        timed.append((start, max(end, start + 0.15), text))
    return timed


def ass_doc(timed, style):
    st = STYLES[style]
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,{st['font']},{st['size']},{st['primary']},{st['accent']},{st['outline']},&H80000000,-1,0,0,0,100,100,0,0,1,7,2,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = []
    for s, e, text in timed:
        lines.append(f"Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,"
                     f"{{\\pos(540,{st['y']})\\fad(60,40)}}{text}")
    return head + "\n".join(lines) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("words")
    ap.add_argument("-o", "--out")
    ap.add_argument("--burn", help="video to burn the captions onto")
    ap.add_argument("--style", choices=STYLES, default="trading")
    a = ap.parse_args()

    words = [w for w in json.loads(Path(a.words).read_text()) if w.get("w", "").strip()]
    if not words:
        sys.exit("No words in " + a.words)
    timed = cues(words)
    out = Path(a.out or Path(a.words).with_suffix(".ass"))
    out.write_text(ass_doc(timed, a.style))
    result = {"ass": str(out), "captions": len(timed)}

    if a.burn:
        video = Path(a.burn)
        burned = video.with_name(video.stem + ".captioned.mp4")
        path = str(out.resolve()).replace("\\", "/").replace(":", "\\:").replace("'", "\\'")
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vf",
                            f"scale=1080:1920:force_original_aspect_ratio=decrease,"
                            f"pad=1080:1920:(ow-iw)/2:(oh-ih)/2,subtitles='{path}'",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "copy",
                            str(burned)], capture_output=True, text=True)
        if r.returncode != 0:
            sys.exit("ffmpeg failed:\n" + r.stderr[-2000:])
        result["video"] = str(burned)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
