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
5. Hook check: read the first sentence from `cut.words.json`. Compare it with
   `reels/accounts/<account>/hooks.md`, say which pattern it matches (or that it matches none),
   and suggest a stronger first line using that account's patterns. Add a row to the used-hooks
   log in that file with today's date, the hook and the pattern number.
6. Music: suggest a mood and, if `reels/accounts/<account>/music-library.md` has tracks under it,
   one track. Don't download anything unless the user asks.
7. Content planner (trading account only; Piccolino has no planner, skip this step):
   use the Notion tools to put the reel in the **Content** database
   (data source `collection://3e30988b-67d3-42fc-beba-feba4fe09e1d`, under Home).
   - First query it for a row that is not Posted whose Hook matches this reel's first line or
     topic (e.g. it was planned as Idea / Scripted / Filmed). If one exists, update that row
     instead of making a new one.
   - Otherwise create a new row with:
     - **Hook**: the reel's first sentence (the hook as spoken)
     - **Status**: `Edited`
     - **Platform**: `IG`
     - **Pillar**: the best fit of `Trading psychology`, `Health`, `Nervous system`,
       `ICT education`, `top of funnnel` (spelled exactly like that). Leave it empty if unsure.
     - **Post date**: leave empty unless the user gave one
   - In the page body, write the final video path, the hook pattern, and the music suggestion.
   - If the Notion tools aren't available, say so in one line and carry on; never fail the edit
     because of this step.
8. Reply with: the final video path, seconds removed by the cut, the hook verdict, the music
   suggestion, and the Notion link (or that it wasn't added). Keep it short.
