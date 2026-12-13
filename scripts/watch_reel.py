#!/usr/bin/env python3
"""
watch_reel.py - turn a reel (link or video file) into things Claude can "watch".

Usage:
    python3 scripts/watch_reel.py <instagram/tiktok/youtube link | path/to/video.mp4> [--out DIR]

Output (default: .reels/<name>/):
    video.mp4         the video (downloaded, or copied from the file you gave)
    sheet_01.jpg ...  contact sheets: 12 frames each, timestamp stamped on every frame
    transcript.txt    timestamped speech, if a speech-to-text model is available
    manifest.md       what was produced and what is missing

Needs: ffmpeg/ffprobe. Optional: yt-dlp (for links), faster-whisper (for speech).
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

FRAMES_PER_SHEET = 12          # 6 x 2 grid
MAX_FRAMES = 48                # cap so long videos stay readable
MIN_INTERVAL = 1.0             # never sample more often than once a second


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def is_url(s: str) -> bool:
    return bool(re.match(r"^https?://", s))


def slug_for(src: str) -> str:
    if is_url(src):
        m = re.search(r"/(?:reel|reels|p|shorts|video)/([A-Za-z0-9_-]+)", src)
        if m:
            return m.group(1)
        return re.sub(r"[^A-Za-z0-9]+", "-", src.split("://", 1)[1])[:40].strip("-")
    return re.sub(r"[^A-Za-z0-9]+", "-", Path(src).stem)[:40].strip("-")


def download(url: str, out: Path) -> Path:
    if not shutil.which("yt-dlp"):
        sys.exit("ERROR: yt-dlp is not installed (pip install yt-dlp). "
                 "Or save the reel to your phone and pass the video file instead.")
    target = out / "video.mp4"
    r = run(["yt-dlp", "-q", "--no-warnings", "-f", "mp4/best", "--merge-output-format", "mp4",
             "-o", str(target), url])
    if r.returncode != 0 or not target.exists():
        msg = (r.stderr or r.stdout).strip().splitlines()
        sys.stderr.write("DOWNLOAD FAILED: " + (msg[-1] if msg else "unknown error") + "\n")
        sys.stderr.write(
            "Common causes: the site is blocked on this network (cloud sessions), the reel is "
            "private, or Instagram wants a login (try: yt-dlp --cookies-from-browser chrome).\n"
            "Fallback: download or screen-record the reel on your phone and pass the video file.\n")
        sys.exit(2)
    return target


def duration_of(video: Path) -> float:
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "csv=p=0", str(video)])
    return float(r.stdout.strip())


def make_sheets(video: Path, out: Path, dur: float) -> tuple[float, list[Path]]:
    interval = max(MIN_INTERVAL, dur / MAX_FRAMES)
    for old in out.glob("sheet_*.jpg"):
        old.unlink()
    stamp = ("drawtext=text='%{pts\\:hms}':x=10:y=10:fontsize=28:fontcolor=white:"
             "box=1:boxcolor=black@0.7:boxborderw=6")
    vf = f"fps=1/{interval:.3f},scale=360:-2,{stamp},tile=6x2"
    r = run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vf", vf, str(out / "sheet_%02d.jpg")])
    if r.returncode != 0:  # drawtext unavailable on some ffmpeg builds: retry without stamps
        vf = f"fps=1/{interval:.3f},scale=360:-2,tile=6x2"
        run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vf", vf, str(out / "sheet_%02d.jpg")],
            check=True)
    return interval, sorted(out.glob("sheet_*.jpg"))


def transcribe(video: Path, out: Path) -> str:
    """Returns a status line. Writes transcript.txt on success."""
    try:
        from faster_whisper import WhisperModel  # type: ignore
    except ImportError:
        return "skipped: faster-whisper not installed (pip install faster-whisper)"
    try:
        model = WhisperModel("small", device="cpu", compute_type="int8")
    except Exception as e:  # model download blocked / offline
        return f"skipped: could not load speech model ({type(e).__name__}); network may block huggingface.co"
    segments, info = model.transcribe(str(video), vad_filter=True)
    lines = []
    for s in segments:
        lines.append(f"[{s.start:6.1f}s - {s.end:6.1f}s] {s.text.strip()}")
    (out / "transcript.txt").write_text("\n".join(lines) + "\n")
    return f"ok: {len(lines)} segments, language={info.language}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("source", help="reel link or local video file")
    ap.add_argument("--out", help="output folder (default .reels/<name>)")
    ap.add_argument("--no-transcript", action="store_true")
    a = ap.parse_args()

    if not shutil.which("ffmpeg"):
        sys.exit("ERROR: ffmpeg is not installed (macOS: brew install ffmpeg).")

    out = Path(a.out or Path(".reels") / slug_for(a.source))
    out.mkdir(parents=True, exist_ok=True)

    if is_url(a.source):
        video = download(a.source, out)
    else:
        src = Path(a.source).expanduser()
        if not src.exists():
            sys.exit(f"ERROR: no such file: {src}")
        video = out / "video.mp4"
        if src.resolve() != video.resolve():
            shutil.copyfile(src, video)

    dur = duration_of(video)
    interval, sheets = make_sheets(video, out, dur)
    status = "skipped: --no-transcript" if a.no_transcript else transcribe(video, out)

    per_sheet = interval * FRAMES_PER_SHEET
    rows = [f"- {p.name}: {i*per_sheet:.0f}s - {min(dur, (i+1)*per_sheet):.0f}s"
            for i, p in enumerate(sheets)]
    manifest = "\n".join([
        f"# Reel: {a.source}",
        "",
        f"- duration: {dur:.1f}s",
        f"- one frame every {interval:.1f}s, {FRAMES_PER_SHEET} frames per sheet "
        "(left to right, top row then bottom row)",
        f"- transcript: {status}",
        "",
        "## Contact sheets",
        *rows,
    ]) + "\n"
    (out / "manifest.md").write_text(manifest)

    print(json.dumps({
        "out": str(out),
        "duration": round(dur, 1),
        "interval": round(interval, 2),
        "sheets": [str(p) for p in sheets],
        "transcript": str(out / "transcript.txt") if (out / "transcript.txt").exists() else None,
        "transcript_status": status,
    }, indent=2))


if __name__ == "__main__":
    main()
