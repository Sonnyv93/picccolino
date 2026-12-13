# Tasks

## Active

- [ ] **Set up /watch-reel on the Mac** - due Mon Dec 14, 2026
  - `git pull` the `claude/amazing-lamport-d66elw` branch
  - Install tools once: `brew install ffmpeg && pip install yt-dlp faster-whisper`
  - Test with an Instagram link: `/watch-reel <link>` (links and audio transcripts are untested so far)
  - If Instagram asks for a login, add `--cookies-from-browser chrome` to the yt-dlp call in `scripts/watch_reel.py`
- [ ] **Set up Remote Control so reels can be sent from the phone** - due Mon Dec 14, 2026
  - Do this after the /watch-reel setup above
  - On the Mac, in Terminal: go to the `piccolino-site` folder and run `claude remote-control` (or use the Claude desktop app)
  - Check the session shows up in the Claude app on the phone
  - Test the flow: Instagram → Share → Copy link → Claude app → `/watch-reel <paste>`
  - Mac must be on and awake with the session running
- [ ] **Decide: install the `/watch` plugin or build our own video watcher** - due Mon Dec 14, 2026
  - Option A: find the `/watch` plugin repo (`bradautom…` / `watch@claude-vide…`, name cut off in the reel), read its code, then install
  - Option B: build our own in picccolino (ffmpeg frames + WhisperX transcript, no API key)
- [ ] **If Option A: get a Gemini API key from Google AI Studio** - due Mon Dec 14, 2026
  - The Claude Code environment would also need to allow Google's Gemini API host
- [ ] **Add the "merge frames + transcript into a timeline" prompt as a skill** - due Mon Dec 14, 2026
  - Beats: timestamp, on screen, spoken, what changed
  - Read for structure: open, hold, turn, close; mark inferences and gaps; end with top 3 observations with timestamps
- [ ] **Pick which reel-editing steps to automate first** - due Mon Dec 14, 2026
  - From @aidendjohnston's 7 steps: hook, rough cut, subtitles, music, b-roll, transitions, call to action
- [ ] **Set up a hooks library** (`hooks.md` of proven hook patterns) - due Mon Dec 14, 2026
- [ ] **Build the rough-cut script** - due Mon Dec 14, 2026
  - WhisperX word timestamps → cut breaths and gaps over 0.1s, keep the better take of repeated lines
- [ ] **Build the subtitles script** - due Mon Dec 14, 2026
  - About 3 words per caption, no caption held over silence, outputs a `.ass` subtitle file
- [ ] **Start a music library** (`music-library.md` grouped by mood: Hype / Uplifting / Emotional / Tense / Cool-Fun) - due Mon Dec 14, 2026
- [ ] **Set up b-roll folders and a filing rule** - due Mon Dec 14, 2026
  - Talking head → `talking-head/`; reusable → `b-roll/<category>/`; one reel only → `reel-source/<slug>/`

## Waiting On

## Someday

- [ ] **Auto zoom transitions** every few seconds
- [ ] **Playwright screenshots** of websites for b-roll
- [ ] **Look into ManyChat** for comment-keyword auto DMs (shown at $39/mo)

## Done
