# Reels

One set of tools, separate content per account.

| Account | Folder | Caption style |
|---------|--------|---------------|
| Trading (day trading / futures) | `reels/accounts/trading/` | `--style trading` (white + green, heavy outline) |
| Piccolino Italian Kitchen | `reels/accounts/piccolino/` | `--style piccolino` (cream, serif) |

## Shared tools
| Command / script | What it does |
|------------------|--------------|
| `/watch-reel <link or file>` | Breaks down someone else's reel: timeline, hook, structure, what to copy |
| `/edit-reel <account> <raw video>` | Rough cut + captions for your own reel, using that account's folder; trading reels are ticked off in Mission Control (`~/projects/command-center`) |
| `scripts/rough_cut.py` | Cuts pauses (silence mode) or gaps between words and repeated lines (words mode) |
| `scripts/captions.py` | 3-word punchy captions as `.ass`, optionally burned into the video |
| `scripts/watch_reel.py` | Frames + transcript used by `/watch-reel` |

Tools needed (Mac, once): `brew install ffmpeg && pip install yt-dlp faster-whisper`

## Each account folder
```
hooks.md           hook patterns + a log of hooks you posted
music-library.md   tracks by mood
music/             downloaded tracks
talking-head/      raw clips of you talking to camera
b-roll/<category>/ clips you can reuse in many reels
reel-source/<slug>/ everything for ONE reel (raw, cut, captions, final)
```

## Filing rule
- You talking to the camera → `talking-head/`
- Could this clip show up in ANOTHER reel? → `b-roll/<category>/`
- Only ever for THIS reel → `reel-source/<slug>/`

Videos, images and audio in these folders stay on your computer: git ignores them (too big).
Only the text files (hooks, music library, notes) are committed.
