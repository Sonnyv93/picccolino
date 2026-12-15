# Tasks

## Active

- [ ] **Test /edit-reel on a real trading clip** - due Mon Dec 14, 2026
  - `/edit-reel trading <raw clip>`: check the cut doesn't clip words and the captions line up
  - Check it shows up in Mission Control's Content planet (Edited reels) and ticks today's slot
  - Only tested on a made-up clip so far, with no real speech model
- [ ] **Fill in the trading music library** in Mission Control (Content planet → Music by mood → Add track) - due Mon Dec 14, 2026
  - Add a few tracks per mood; prefer Instagram in-app audio for copyrighted songs
- [ ] **Paste ICT playlist links into the Video Watcher (Paths) planet**, then tap Start watching
  - Order: 2016/17 core content → first presentation content → all-time lectures → how to build narrative lectures
  - Needs yt-dlp on the Mac (brew install yt-dlp) and Mission Control left open

## Notes

- Trading: if London does ~80% of the daily range, avoid the NY session open (Dec 13)
- Trading (ICT): on NASDAQ (NQ), the first presented fair value gap of every hour must be 40 ticks or 4 handles. When the first presented FVG and the first presented reflection overlap, that hour is most likely a consolidation (Dec 15). Size to confirm: 4 handles = 16 ticks; 40 ticks = 10 handles

## Waiting On

## Someday

- [ ] **Set up Remote Control** to paste reel links from the phone straight into a Mac session
  - Less needed now: Muse downloads reels from a link
- [ ] **Auto zoom transitions** every few seconds
- [ ] **Playwright screenshots** of websites for b-roll
- [ ] **Look into ManyChat** for comment-keyword auto DMs (shown at $39/mo)
- [ ] **Look at the `/watch` plugin** (needs a Gemini API key) if /watch-reel isn't enough

## Done

- [x] ~~Video Watcher planet (Paths)~~ - playlists → transcript + frames → Claude study notes, ask across notes (Dec 13)
- [x] ~~Thumbnails (The Colossal) and Ready to Post (Wings of Freedom) planets~~ - auto thumbnails for finished videos (Dec 13)

- [x] ~~Set up the reel tools on the Mac~~ - ffmpeg, yt-dlp, faster-whisper installed (Dec 14)
- [x] ~~Move trading hooks, music and edited reels into Mission Control's Content planet~~ (Dec 14)
- [x] ~~Put Mission Control on GitHub~~ - private repo Sonnyv93/command-center, data files kept on the Mac (Dec 14)

- [x] ~~Decide: `/watch` plugin or our own video watcher~~ - built our own: /watch-reel (Dec 13)
- [x] ~~Add the "merge frames + transcript into a timeline" prompt as a skill~~ - part of /watch-reel (Dec 13)
- [x] ~~Get a Gemini API key~~ - not needed, we built our own watcher (Dec 13)
- [x] ~~Pick which reel-editing steps to automate first~~ - rough cut, subtitles, hooks, music, b-roll (Dec 13)
- [x] ~~Set up a hooks library~~ - `reels/accounts/<account>/hooks.md`, separate for trading and Piccolino (Dec 13)
- [x] ~~Build the rough-cut script~~ - `scripts/rough_cut.py` (Dec 13)
- [x] ~~Build the subtitles script~~ - `scripts/captions.py`, a caption style per account (Dec 13)
- [x] ~~Start a music library~~ - mood templates per account (Dec 13)
- [x] ~~Set up b-roll folders and a filing rule~~ - `reels/accounts/<account>/`, rule in `reels/README.md` (Dec 13)
- [x] ~~/edit-reel command~~ - ties it together per account (Dec 13)
