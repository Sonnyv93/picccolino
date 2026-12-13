---
description: Watch a reel from a link or a video file and break it down
argument-hint: <instagram/tiktok/youtube link | path to video file>
---

Watch this reel: $ARGUMENTS

1. Run `python3 scripts/watch_reel.py "$ARGUMENTS"` from the repo root.
   - If it exits with DOWNLOAD FAILED, tell the user in one or two lines why, and ask them to
     download or screen-record the reel on their phone and send the video file. Stop there.
   - If ffmpeg or yt-dlp is missing, say how to install it and stop.
2. Read `manifest.md` in the output folder, then look at EVERY `sheet_*.jpg` it lists, in order.
   Each frame has its timestamp in the top-left corner. Read `transcript.txt` if it exists.
   If there is no transcript, use the burned-in subtitles on the frames as the speech, and say
   that audio was not heard.
3. Merge what was seen and what was said into one timeline before drawing any conclusion.
   Write it as beats: timestamp | what's on screen | what's said | what changed since the last beat.
4. Then read across the timeline for structure: how it opens (the hook), how it holds attention,
   where it turns, how it closes (call to action).
5. Report only what the frames or transcript actually show. Mark anything inferred as
   *(inference)*, and anything the sampling could have missed as *(gap)*.
6. Reply with:
   - **Who / what**: account, title text, one-line summary
   - **Timeline**: the beats from step 3, compact
   - **Structure**: hook / hold / turn / close
   - **Top 3 observations**, each with timestamps
   - **What's useful for us**: tools, steps or ideas worth copying, one line each
