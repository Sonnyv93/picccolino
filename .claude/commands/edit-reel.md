---
description: Rough-cut and caption a raw talking-head clip for one of the accounts
argument-hint: <trading|piccolino> <path to raw video> [reel name]
---

Edit this reel: $ARGUMENTS

1. Work out the account (`trading` or `piccolino`) from the arguments. If it's missing or
   unclear, ask which account this reel is for before doing anything. Never mix the accounts:
   use only `reels/accounts/<account>/` for every file in this run.
2. Make a slug from the reel name, or from the video's file name, prefixed with today's date
   (`YYYY-MM-DD_<slug>`). Create `reels/accounts/<account>/reel-source/<slug>/` and copy the raw
   video in as `raw.<ext>`.
3. Rough cut: `python3 scripts/rough_cut.py <slug folder>/raw.<ext> -o <slug folder>/cut.mp4 --transcribe`
   - If the speech model can't load, run it again without `--transcribe` (silence mode) and tell
     the user captions need a transcript, so they're skipped this time.
4. Captions (only if `cut.words.json` exists):
   `python3 scripts/captions.py <slug folder>/cut.words.json --burn <slug folder>/cut.mp4 --style <account>`
5. Hook check: read the first sentence from `cut.words.json`.
   - **Trading:** the hooks live in Mission Control, not in this repo. `GET http://localhost:5174/api/reelkit`
     and use `hooks.patterns` (numbered templates + examples), `hooks.proven` (Reel Lab formats with
     their best views), `hooks.rules` and `hooks.used` (what was already posted). Say which pattern the
     hook matches (or that it matches none), check it against the rules, and suggest a stronger first
     line. Then log it:
     `POST http://localhost:5174/api/reelkit/hook-used` with JSON
     `{"hook": "<exact first line>", "pattern": <number, "proven", or null>, "reel": "<slug>", "source": "edit-reel"}`.
     If Mission Control isn't running, read `~/projects/command-center/mc-reelkit.json` (the same data,
     under `data`) for the check, don't write to it, and tell the user the hook wasn't logged so they can
     log it with "Log as used" on the Content planet.
   - **Piccolino:** compare it with `reels/accounts/piccolino/hooks.md` and add a row to the used-hooks
     log in that file with today's date, the hook and the pattern number.
6. Music: suggest a mood and, if that mood has tracks, one track (starred ones first). Don't download
   anything unless the user asks.
   - **Trading:** use `music.moods` from the same `/api/reelkit` response (each mood has `useFor` and
     `tracks`).
   - **Piccolino:** use `reels/accounts/piccolino/music-library.md`.
7. Mission Control (trading account only; skip for Piccolino): tick today's reel in the
   SV Command Mission Control app at `~/projects/command-center` (runs on localhost:5174).
   If that folder doesn't exist, say so in one line and skip this step.
   a. Read `src/schedule/reels.ts` to get today's reel slots (id + label) for today's weekday.
      Pick the slot this reel is (e.g. `review` market review, `trade`, `outlook`, `news`,
      `fpwick`). If it isn't obvious, ask the user which one.
   b. Before writing anything, find how the app loads and saves `mc-content.json`
      (search `server/`, `vite.config.ts` and `src/` for `mc-content`). Work out whether the
      app re-reads the file from disk (on load, focus, or polling) or only keeps it in memory
      and overwrites it on save.
      - If the server has a save endpoint (e.g. a POST route) and the app is running, use that
        endpoint so the open app stays in sync.
      - Else, if the app re-reads the file, edit the file directly.
      - Else, don't write: tell the user to tick it in the Content panel, and why.
   c. When writing the file: copy it to `mc-content.before-edit-reel.json` first (never touch the
      app's own `.prev` / `.before-*` backups), then set `data["YYYY-MM-DD"][<slot>] = true` for
      today's local date, creating that day's object if needed and keeping every other key, and
      set `savedAt` to the current ISO time. Write valid JSON with the same formatting style.
   d. Tell the user: which slot was ticked, and to refresh Mission Control if it was open.
   e. Never fail the edit because of this step.
8. Reply with: the final video path, seconds removed by the cut, the hook verdict, the music
   suggestion, and which Mission Control box was ticked (or why not). Keep it short.
