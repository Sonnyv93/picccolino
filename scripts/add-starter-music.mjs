// Adds starter tracks to Mission Control's trading music library (Content planet > Music by mood).
// Mission Control must be running (http://localhost:5174). Skips tracks already in the library.
// These are search suggestions: find each one in Instagram's audio library when you post (in-app audio
// is licensed; a copyrighted song baked into the video file can get the reel muted).
//   node scripts/add-starter-music.mjs
const BASE = process.env.MC_URL || 'http://localhost:5174'
const T = (mood, title, artist, feel) => ({ mood, title, artist, feel, inApp: true })
// Styles: phonk (Hype, Tense), cinematic / ambient (Uplifting, Emotional, Tense), lo-fi (Cool / Fun).
// Current rap / trap changes weekly: save those straight from Instagram's trending audio instead.
const TRACKS = [
  T('Hype', 'Close Eyes', 'DVRST', 'phonk cowbell drive'),
  T('Hype', 'SAHARA', 'Hensonn', 'phonk heavy bounce'),
  T('Hype', 'RAVE', 'Dxrk ダーク', 'phonk fast hard'),
  T('Hype', 'Neon Blade', 'MoonDeity', 'phonk drift neon'),
  T('Hype', 'Live Another Day', 'Kordhell', 'phonk gritty push'),
  T('Tense / Dark', 'Why So Serious?', 'Hans Zimmer & James Newton Howard', 'cinematic dread build'),
  T('Tense / Dark', 'Dream Is Collapsing', 'Hans Zimmer', 'cinematic brass pressure'),
  T('Tense / Dark', 'Mombasa', 'Hans Zimmer', 'cinematic chase pulse'),
  T('Tense / Dark', 'Murder In My Mind', 'Kordhell', 'phonk dark aggressive'),
  T('Tense / Dark', 'METAMORPHOSIS', 'INTERWORLD', 'phonk cold focus'),
  T('Uplifting', 'Arrival of the Birds', 'The Cinematic Orchestra', 'cinematic hopeful swell'),
  T('Uplifting', 'Now We Are Free', 'Hans Zimmer & Lisa Gerrard', 'cinematic rise free'),
  T('Uplifting', 'Heart of Courage', 'Two Steps From Hell', 'epic build triumph'),
  T('Uplifting', 'Cornfield Chase', 'Hans Zimmer', 'cinematic hopeful organ'),
  T('Emotional', 'On the Nature of Daylight', 'Max Richter', 'ambient strings ache'),
  T('Emotional', 'Nuvole Bianche', 'Ludovico Einaudi', 'piano reflective soft'),
  T('Emotional', "Comptine d'un autre été", 'Yann Tiersen', 'piano wistful quiet'),
  T('Emotional', 'Avril 14th', 'Aphex Twin', 'piano ambient tender'),
  T('Cool / Fun', 'Feather', 'Nujabes', 'lo-fi jazzy smooth'),
  T('Cool / Fun', 'Aruarian Dance', 'Nujabes', 'lo-fi chill flow'),
  T('Cool / Fun', 'Affection', 'Jinsang', 'lo-fi warm mellow'),
  T('Cool / Fun', 'Snowman', 'WYS', 'lo-fi calm desk'),
  T('Cool / Fun', 'Sunset Lover', 'Petit Biscuit', 'chill bright easy'),
]
// The first starter list missed Sonny's style: remove those if they were added (only ones never used or starred).
const OLD = ["Can't Hold Us", "'Till I Collapse", 'POWER', 'SICKO MODE', 'Industry Baby', 'Hall of Fame', 'Good Life', 'Feeling Good', 'Unstoppable',
  'Dreams and Nightmares (Intro)', 'Experience', 'Time', 'Runaway', 'lovely', 'Mount Everest', 'In the Air Tonight', 'Lux Æterna',
  'Money Trees', 'Redbone', 'Big Poppa', 'Nights', 'Ms. Jackson']
const res = await fetch(`${BASE}/api/reelkit`).catch(() => null)
if (!res || !res.ok) { console.error(`Mission Control isn't answering at ${BASE}. Start it, then run this again.`); process.exit(1) }
const kit = await res.json()
const oldIds = kit.music.moods.flatMap((m) => m.tracks).filter((t) => OLD.includes(t.title) && !t.star && !t.usedIn.length).map((t) => t.id)
if (oldIds.length) await fetch(`${BASE}/api/reelkit/track-remove`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ids: oldIds }) })
for (const m of kit.music.moods) m.tracks = m.tracks.filter((t) => !oldIds.includes(t.id))
const have = new Set(kit.music.moods.flatMap((m) => m.tracks.map((t) => t.title.toLowerCase())))
let added = 0, skipped = 0
for (const t of TRACKS) {
  if (have.has(t.title.toLowerCase())) { skipped++; continue }
  const r = await fetch(`${BASE}/api/reelkit/track`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(t) })
  if (!r.ok) { console.error(`Could not add ${t.title}: ${(await r.json().catch(() => ({}))).error || r.status}`); process.exit(1) }
  added++
}
console.log(`${oldIds.length ? `Removed ${oldIds.length} old starter tracks. ` : ''}Added ${added} tracks${skipped ? `, skipped ${skipped} already there` : ''}. Open Content planet > Music by mood.`)
