// Adds starter tracks to Mission Control's trading music library (Content planet > Music by mood).
// Mission Control must be running (http://localhost:5174). Skips tracks already in the library.
// These are search suggestions: find each one in Instagram's audio library when you post (in-app audio
// is licensed; a copyrighted song baked into the video file can get the reel muted).
//   node scripts/add-starter-music.mjs
const BASE = process.env.MC_URL || 'http://localhost:5174'
const T = (mood, title, artist, feel) => ({ mood, title, artist, feel, inApp: true })
const TRACKS = [
  T('Hype', "Can't Hold Us", 'Macklemore & Ryan Lewis', 'fast loud victory'),
  T('Hype', "'Till I Collapse", 'Eminem', 'grind relentless heavy'),
  T('Hype', 'POWER', 'Kanye West', 'big bold flex'),
  T('Hype', 'SICKO MODE', 'Travis Scott', 'beat drop energy'),
  T('Hype', 'Industry Baby', 'Lil Nas X & Jack Harlow', 'win brass celebratory'),
  T('Uplifting', 'Hall of Fame', 'The Script ft. will.i.am', 'journey belief rise'),
  T('Uplifting', 'Good Life', 'Kanye West ft. T-Pain', 'grateful bright smooth'),
  T('Uplifting', 'Feeling Good', 'Michael Bublé', 'new start confident'),
  T('Uplifting', 'Unstoppable', 'Sia', 'determined steady strong'),
  T('Uplifting', 'Dreams and Nightmares (Intro)', 'Meek Mill', 'build-up comeback hunger'),
  T('Emotional', 'Experience', 'Ludovico Einaudi', 'reflective piano build'),
  T('Emotional', 'Time', 'Hans Zimmer', 'slow epic weight'),
  T('Emotional', 'Cornfield Chase', 'Hans Zimmer', 'hopeful organ ache'),
  T('Emotional', 'Runaway', 'Kanye West ft. Pusha T', 'honest piano raw'),
  T('Emotional', 'lovely', 'Billie Eilish & Khalid', 'quiet heavy sad'),
  T('Tense / Dark', 'Mount Everest', 'Labrinth', 'ominous slow pressure'),
  T('Tense / Dark', 'Murder In My Mind', 'Kordhell', 'phonk dark aggressive'),
  T('Tense / Dark', 'METAMORPHOSIS', 'INTERWORLD', 'phonk cold focus'),
  T('Tense / Dark', 'In the Air Tonight', 'Phil Collins', 'suspense waiting drop'),
  T('Tense / Dark', 'Lux Æterna', 'Clint Mansell', 'cinematic tension rising'),
  T('Cool / Fun', 'Money Trees', 'Kendrick Lamar ft. Jay Rock', 'laid-back smooth money'),
  T('Cool / Fun', 'Redbone', 'Childish Gambino', 'groovy chill slow'),
  T('Cool / Fun', 'Big Poppa', 'The Notorious B.I.G.', 'classic smooth flex'),
  T('Cool / Fun', 'Nights', 'Frank Ocean', 'late-night chill vibe'),
  T('Cool / Fun', 'Ms. Jackson', 'OutKast', 'fun catchy throwback'),
]
const res = await fetch(`${BASE}/api/reelkit`).catch(() => null)
if (!res || !res.ok) { console.error(`Mission Control isn't answering at ${BASE}. Start it, then run this again.`); process.exit(1) }
const kit = await res.json()
const have = new Set(kit.music.moods.flatMap((m) => m.tracks.map((t) => t.title.toLowerCase())))
let added = 0, skipped = 0
for (const t of TRACKS) {
  if (have.has(t.title.toLowerCase())) { skipped++; continue }
  const r = await fetch(`${BASE}/api/reelkit/track`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(t) })
  if (!r.ok) { console.error(`Could not add ${t.title}: ${(await r.json().catch(() => ({}))).error || r.status}`); process.exit(1) }
  added++
}
console.log(`Added ${added} tracks${skipped ? `, skipped ${skipped} already there` : ''}. Open Content planet > Music by mood.`)
