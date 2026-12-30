// Sound of the mode "One Denmark": chamber music that is written while the game runs, and short effects. All notes and noises are recordings (see assets/audio/game-one/CREDITS.txt).
//
//   sound.on()                         call it inside a tap; loads the two packs once; answers a promise (true = it plays, false = files missing or no sound possible: the game goes on in silence)
//   sound.off(), sound.is()            is() tells the player's choice; it is kept under "game-one-sound". After a visit with sound the first tap of the next visit starts it again
//   sound.volume("music"|"fx", 0..1)   kept for the next visit (at first .7 and .9); without a second value it answers the present one
//   sound.mood({worry, pace, age})     worry 0..1, pace 0..1, age 0..4; heard from the next bar on (2 to 5 seconds)
//   sound.scene("play"|"council"|"week"|"end"|"title"), sound.end(won)
//   sound.fx(name, {pan, pitch, gain}) pitch = steps up or down: noises move by half a tone a step, notes along the scale of the music, so rising bids stay in tune
//
// Level 2 ("Molecules") has eleven effects more, one more part of music and a small pack of its own (mol.mp3), which is loaded when the first of them is asked for; until it is there, or if it is missing, notes of level 1 stand in.
//   sound.play(name, {pan, pitch, gain, id}) the same as fx; unknown names do nothing. r-step (pitch 0..14 climbs two octaves), r-even, r-run (id = the reaction: bubbles for water and cell, flow for ammonia, gas and methanol, crackle for arc and plasma), r-pop, r-burst, r-win, claim-yes, claim-no, works, goods, crown3
//   sound.stop(name)                   lets an effect fade in a tenth of a second; r-run also stops by itself when what comes after it is heard
//   sound.music("lab")                 the music of the contests, the same as sound.scene("lab") or sound.scene("race"); sound.music("play") goes back. Worry darkens it (for example the danger of the chosen point), pace brings more drops
//   sound.level(2)                     loads the small pack early, so that the first sound of a contest has it
//
// HOW THE MUSIC IS MADE (composer(), no sound card needed, tested in tests/one-sound.test.mjs)
// 1. Each age has a home note, a measure, a tempo and instruments: mills = clarinet and harp in three-four time; steam = horn over plucked cellos; oil = violins and piano; crises and wind = flute over a flowing harp in six-eight; molecules = glockenspiel and flute over a marimba.
// 2. The scale is one of the seven-note modes on the same home note, sorted from bright to dark: lydian, major, mixolydian, dorian, minor, phrygian. Worry moves along this row. Neighbours differ in one note only, so the music darkens softly.
// 3. Eight bars make a period: home, a walk over chords that fit the mode (falling fifths most often, a chord with a diminished fifth never), an open end in bar 4, a close in bars 7 and 8. A step from chord to chord that was heard lately is less welcome.
// 4. At most four voices: a bass, one or two held inner voices, a broken chord, a tune. Not all play in every period: rests belong to calm music. A drum only doubles the bass.
// 5. Bass: root, sometimes the third, always the nearest. Tune: on strong beats a note of the chord that forms no fourth, second, seventh or tritone with the bass; between them steps of the scale; each phrase climbs, falls and rests on a long note; the first rhythm of a phrase comes back in it. Inner voices take what the chord still needs, move as little as possible, and avoid fifths and octaves in parallel with the bass.
// 6. Council: slow, few notes, the chord on the fifth step stays open, held fourths fall to the third. Week: low strings in eighths (3 + 3 + 2), darker scale, tempo and drum follow worry. End: three chords, home in major (won) or minor (lost), 8 seconds.
// 7. Contest (level 2): glass. Two held notes of rubbed glass, one low string for two bars, and above them drops of struck glass or a slow tune. It starts from the brightest scale, and every eight bars end open.
// 8. Everything comes from one row of numbers made from a seed: the same seed and the same moods give the same music.
//
// Loudness: every recorded note was brought to the same loudness; the gains below were set by measuring, so that the tune stays above the other parts also on a small loudspeaker (measured with everything below 500 Hz cut away). A soft limiter keeps every peak under -3 dB.

const FILES = {notes: new URL("../../../../../assets/audio/game-one/notes.mp3", import.meta.url), fx: new URL("../../../../../assets/audio/game-one/fx.mp3", import.meta.url), mol: new URL("../../../../../assets/audio/game-one/mol.mp3", import.meta.url)};
// start in the file, length, note, loop from, loop to (0 = none), how long the note needs to speak; made by the packing program
/*TABLE*/
export const PACK = {notes: {cello_1: [0.2, 2.83, 35.99, 1.4791, 2.78, 0.2], cello_2: [3.08, 2.8, 43, 1.5217, 2.75, 0.2], cello_3: [5.93, 2.84, 50.03, 1.3208, 2.79, 0.181], cello_4: [8.8199, 2.8, 56.98, 1.0553, 2.75, 0.2], cello_5: [11.6699, 2.88, 63.98, 1.2218, 2.83, 0.11], spic_1: [14.5999, 0.5, 36.03, 0, 0, 0], spic_2: [15.1499, 0.5, 43.03, 0, 0, 0], spic_3: [15.6999, 0.5, 49.97, 0, 0, 0], spic_4: [16.2499, 0.5, 57.05, 0, 0, 0], viola_1: [16.7999, 2.81, 52, 1.5153, 2.76, 0.2], viola_2: [19.6599, 2.85, 59, 0.9985, 2.8, 0.164], viola_3: [22.5599, 2.8, 65.01, 1.5415, 2.75, 0.2], violin_1: [25.4099, 2.86, 62, 1.6088, 2.81, 0.155], violin_2: [28.3198, 2.93, 69, 1.1369, 2.88, 0.2], violin_3: [31.2998, 2.9, 76, 1.2182, 2.85, 0.2], violin_4: [34.2498, 2.96, 83.01, 1.6837, 2.91, 0.013], harp_1: [37.2597, 2.1, 37.95, 0, 0, 0], harp_2: [39.4097, 2.1, 44.96, 0, 0, 0], harp_3: [41.5597, 2.1, 51.95, 0, 0, 0], harp_4: [43.7097, 2.1, 58.88, 0, 0, 0], harp_5: [45.8597, 2.1, 64.99, 0, 0, 0], harp_6: [48.0097, 2.1, 71.88, 0, 0, 0], harp_7: [50.1597, 2.1, 78.93, 0, 0, 0], flute_1: [52.3097, 2.53, 68.99, 1.1009, 2.48, 0.022], flute_2: [54.8897, 2.61, 76, 1.2369, 2.56, 0.033], flute_3: [57.5497, 2.68, 81.03, 1.3688, 2.63, 0.016], clarinet_1: [60.2797, 2.66, 62.04, 1.3918, 2.61, 0.068], clarinet_2: [62.9896, 2.5, 70.04, 0.7532, 2.45, 0.106], clarinet_3: [65.5396, 2.68, 74.03, 1.4291, 2.63, 0.077], horn_1: [68.2696, 2.78, 52.97, 1.5272, 2.73, 0.019], horn_2: [71.0996, 2.74, 60.03, 1.1892, 2.69, 0.034], pizz_1: [73.8895, 0.9, 35.98, 0, 0, 0], pizz_2: [74.8395, 0.9, 43.04, 0, 0, 0], pizz_3: [75.7895, 0.9, 50.09, 0, 0, 0], pizz_4: [76.7395, 0.9, 57.05, 0, 0, 0], marimba_1: [77.6895, 0.8, 54.99, 0, 0, 0], marimba_2: [78.5395, 0.8, 65, 0, 0, 0], marimba_3: [79.3895, 0.8, 72.05, 0, 0, 0], marimba_4: [80.2395, 0.8, 78.98, 0, 0, 0], glock_1: [81.0895, 1.3, 79.04, 0, 0, 0], glock_2: [82.4395, 1.3, 84.11, 0, 0, 0], glock_3: [83.7895, 1.3, 91.11, 0, 0, 0], timpani_1: [85.1395, 1.5, 46.77, 0, 0, 0], timpani_2: [86.6895, 1.5, 52.43, 0, 0, 0], piano_1: [88.2395, 2.3, 49, 0, 0, 0], piano_2: [90.5895, 2.3, 57, 0, 0, 0], piano_3: [92.9395, 2.3, 65.01, 0, 0, 0], piano_4: [95.2895, 2.3, 73.05, 0, 0, 0], piano_5: [97.6395, 2.3, 81.06, 0, 0, 0]},
  fx: {click: [0.2, 0.053], tick: [0.3029, 0.02], tock: [0.3725, 0.024], open: [0.4467, 0.147], close: [0.6437, 0.172], back: [0.8659, 0.073], drop: [0.9894, 0.201], flip: [1.2401, 0.312], off: [1.6026, 0.362], place: [2.0151, 0.333], chip: [2.3976, 0.136], coins: [2.5831, 0.3], book: [2.9328, 0.264], latch: [3.2471, 0.234], dig: [3.5314, 0.512], plank: [4.0939, 0.412], plank2: [4.5564, 0.412], knock: [5.0189, 0.312]}};
/*/TABLE*/
// the pack of level 2: held glass, struck glass, and six noises
export const PACK2 = {notes: {glass_1: [0.2, 2.95, 62, 0.9, 2.9, 0.12], glass_2: [3.2, 2.95, 71, 0.9, 2.9, 0.12], glass_3: [6.2, 2.95, 80, 0.9, 2.9, 0.12], tink_1: [9.2, 0.95, 76, 0, 0, 0], tink_2: [10.2, 0.95, 85, 0, 0, 0], tink_3: [11.2, 0.95, 95, 0, 0, 0]},
  fx: {bubbles: [12.2, 1.72], flow: [13.97, 1.72], crackle: [15.74, 1.72], pop: [17.51, 0.11], burst: [17.67, 0.8], steam: [18.52, 1.05]}};

// what each instrument may play here (its recordings are moved by five half tones at most), its place from left to right, its share of the room, the softness of its end in seconds
export const RANGE = {cello: [36, 67], spic: [36, 61], viola: [50, 69], violin: [58, 86], harp: [36, 83], flute: [66, 85], clarinet: [58, 78], horn: [49, 64], pizz: [36, 61], marimba: [52, 83], glock: [76, 95], timpani: [43, 56], piano: [46, 85]};
const PLACE = {cello: [-.28, .3, .3], spic: [-.3, .22, .06], viola: [.2, .34, .3], violin: [-.12, .36, .28], harp: [.42, .34, .5], flute: [.1, .4, .16], clarinet: [-.08, .36, .14], horn: [-.4, .5, .22], pizz: [-.34, .26, .2], marimba: [.36, .3, .25], glock: [.46, .45, .5], timpani: [-.05, .4, .5], piano: [.3, .28, .4]};
// the two instruments of level 2, and who plays for them as long as their pack is not there
export const RANGE2 = {glass: [57, 85], tink: [71, 100]};
const PLACE2 = {glass: [-.08, .44, .4], tink: [.32, .42, .34]}, SOFT2 = {glass: .7, tink: .3}, STANDIN = {glass: "violin", tink: "glock", pop: "drop", burst: "dig", steam: "off"};

const MODES = [[0, 2, 4, 6, 7, 9, 11], [0, 2, 4, 5, 7, 9, 11], [0, 2, 4, 5, 7, 9, 10], [0, 2, 3, 5, 7, 9, 10], [0, 2, 3, 5, 7, 8, 10], [0, 1, 3, 5, 7, 8, 10]];
// how welcome the chord on each step is in each mode; 0 = its fifth is diminished
const CHORDS = [[3, 2.5, 1, 0, 2, 2, .7], [3, 2, 1, 3, 3, 2.5, 0], [3, 1.5, 0, 3, 1, 1.5, 3], [3, .8, 2, 3, 1.5, 0, 3], [3, 0, 2, 2.5, 1.2, 3, 2.5], [3, 2.5, 1.5, 2, 0, 2, 1.5]];
const MOVE = [0, 2, 1, 4, 2.5, 2.5, 2], HALF = [[4, 1], [4, 3], [6, 3], [3, 6], [6, 3], [1, 6]], CLOSE = [[4, 1], [4, 3], [6, 3], [6, 3], [6, 3], [1, 6]];
// key = half tones above C; dark = place of the mode without worry; beats and tempo (beats a minute; the fourth age counts eighths)
export const AGES = [
  {name: "mills", key: 7, dark: 2, beats: 3, bpm: 80, lead: ["clarinet", "flute"], fig: "harp", pad: ["viola", "violin"], low: [38, 55]},
  {name: "steam", key: 2, dark: 3, beats: 4, bpm: 88, lead: ["horn", "clarinet"], fig: "pizz", pad: ["violin", "viola"], low: [36, 52]},
  {name: "oil", key: 5, dark: 1, beats: 4, bpm: 84, lead: ["violin", "cello"], fig: "piano", pad: ["viola", "viola"], low: [36, 53]},
  {name: "wind", key: 9, dark: 3, beats: 6, bpm: 150, lead: ["flute", "clarinet"], fig: "harp", pad: ["viola", "violin"], low: [36, 52]},
  {name: "molecules", key: 0, dark: 0, beats: 4, bpm: 92, lead: ["glock", "flute"], fig: "marimba", pad: ["violin", "viola"], low: [36, 52]}];
const LEAD = {clarinet: [62, 77], flute: [69, 84], horn: [51, 64], violin: [65, 81], cello: [52, 66], glock: [77, 93]}, PAD = {viola: [52, 67], violin: [60, 74], glass: [60, 79]}, FIG = {harp: [50, 77], pizz: [43, 60], piano: [53, 79], marimba: [57, 80]};
// rhythms of the tune by beats in a bar: calm ones first
const CELLS = {3: [[3], [2, 1], [1.5, .5, 1], [1, 2], [1, 1, 1], [2, .5, .5]], 4: [[4], [2, 2], [3, 1], [2, 1, 1], [1.5, .5, 2], [1, 1, 2], [1, 1, 1, 1]], 6: [[6], [3, 3], [3, 2, 1], [2, 1, 3], [2, 1, 2, 1], [1, 1, 1, 3]]};
// broken chords: numbers count the notes of the chord from the lowest one the instrument has here
const WAVES = {3: [[0, 2, 4], [0, 3, 2], [2, 4, 3]], 4: [[0, 2, 1, 3], [0, 2, 4, 2], [1, 3, 2, 4]], 6: [[0, 1, 2, 4, 2, 1], [0, 2, 3, 5, 3, 2], [0, 2, 4, 3, 2, 1]], 8: [[0, 2, 3, 4, 5, 4, 3, 2], [0, 1, 2, 4, 3, 2, 4, 1], [0, 2, 4, 5, 3, 4, 2, 1]]};
// the drops of the contests: which of the eight halves of the beats sound, and how a small figure of them goes up and down the notes of the chord
const DROPS = [[0, 3, 6], [0, 3, 5], [2, 4, 7], [0, 2, 5], [1, 4, 6], [0, 5, 6], [0, 3, 4, 7]], FALLS = [[0, 1, 2, 3], [3, 2, 1, 0], [1, 2, 0, 1], [2, 1, 2, 0], [0, 2, 1, 3]];
// the low strings of the hardest week: steps above the bass on the eight halves of the beats
const DRIVE = [[0, 0, 0, 4, 0, 0, 0, 4], [0, 0, 4, 0, 0, 4, 0, 0], [0, 0, 0, 2, 0, 0, 4, 0], [0, 4, 0, 0, 4, 0, 0, 4], [0, 0, 2, 0, 0, 2, 0, 4]];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, +x || 0)), mod = (a, n) => (a % n + n) % n, CONSONANT = [1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0];

// the title always begins with the same tune, and it comes back every third period: the start of the number row for it, chosen from 8,000 by its shape (small steps, one summit, home at the end)
const THEME = 2123, CALM = {worry: 0, pace: .3, age: 2};

// the composer: next() answers one bar {len, notes: [{i, m, t, d, v, r}], ...}: instrument, note, start and length in seconds from the start of the bar, loudness 0..1, part (bass, pad, fig, lead, drum, pulse, bell)
export function composer(seed = 1) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
  const want = {worry: 0, pace: .3, age: 0}, st = {worry: 0, pace: .3, age: 0}, heard = []; for (let i = 0; i < 9; i++) rnd();
  let shade = 0, theme = null, turns = 0, scene = "play", won = true, at = 0, plan = null, bpm = 0, done = false, lastWave = null, lastTexture = "";
  const prev = {bass: null, pad: [null, null], lead: null};
  const base = () => 36 + AGES[st.age].key, midi = (k, q) => base() + 12 * Math.floor(k / 7) + MODES[q][mod(k, 7)];
  const steps = (lo, hi, q) => { const l = []; for (let k = -14; k < 42; k++) { const m = midi(k, q); if (m >= lo && m <= hi) l.push([k, m]); } return l; }, inChord = (k, c) => [0, 2, 4].includes(mod(k - c, 7));
  const least = (l, f) => { let b = null, w = 1e9; for (const x of l) { const y = f(x); if (y < w) { w = y; b = x; } } return b; };
  // how many steps darker than the age's own mode; a worry that swings a little around a border changes nothing
  const mode = () => { const x = (scene === "week" ? 1.8 : scene === "council" ? 2 : 3) * st.worry, d = scene === "lab" ? 0 : AGES[st.age].dark; if (Math.abs(x - shade) > .64) shade = Math.round(x); return Math.min(5, (scene === "week" ? Math.max(3, d) : d) + shade); };
  const weighted = l => { let x = rnd() * l.reduce((c, y) => c + y[1], 0); for (const [v, w] of l) if ((x -= w) < 0) return v; return l[l.length - 1][0]; };
  // a chord after c that also leads on to the fixed chord "to"
  function walk(q, c, to = null) { const r = weighted(CHORDS[q].map((w, k) => { if (!w || k === c || k === to) return [k, 0]; const old = heard.lastIndexOf(c * 7 + k), stale = old < 0 ? 1 : Math.min(1, .2 + (heard.length - 1 - old) / 14); return [k, w * MOVE[mod(k - c, 7)] * stale * (to === null ? 1 : .5 + MOVE[mod(to - k, 7)])]; })); return r; }
  const note = c => { heard.push(c); if (heard.length > 24) heard.shift(); };

  // plans eight bars: chords, bass, tune, inner voices, all as steps of the scale
  function period() {
    const q = mode(), A = AGES[st.age], lab = scene === "lab", beats = scene === "council" || scene === "week" || lab ? 4 : A.beats, calm = 1 - st.pace; let ch;
    if (scene === "council") { ch = pick([[4, 4, 5, 3], [4, 5, 3, 4], [3, 4, 0, 4], [5, 3, 4, 4]]).concat(pick([[1, 4, 5, 4], [3, 3, 4, 4], [5, 4, 3, 4]])).map(c => CHORDS[q][c] ? c : mod(c + 2, 7)); }
    else if (scene === "week") { ch = [0]; for (let i = 1; i < 4; i++) ch.push(i === 3 ? (ch[2] === HALF[q][0] ? HALF[q][1] : HALF[q][0]) : walk(q, ch[i - 1])); ch = ch.flatMap(c => [c, c]); }
    else if (lab) { const h = pick(HALF[q]), c0 = plan && rnd() < .3 && CHORDS[q][5] ? 5 : 0, c1 = walk(q, c0), c2 = walk(q, c1, h); ch = [c0, c1, c2, h].flatMap(c => [c, c]); }
    else {
      const h = pick(HALF[q]), z = pick(CLOSE[q]), c0 = plan && rnd() < .22 && CHORDS[q][5] ? 5 : 0, c1 = walk(q, c0), c2 = walk(q, c1, h), c4 = walk(q, h), c5 = walk(q, c4, z); ch = [c0, c1, c2, h, c4, c5, z, 0]; if (h === z && rnd() < .7) ch[6] = CLOSE[q].find(c => c !== h) ?? z;
    }
    for (let i = 1; i < 8; i++) note(ch[i - 1] * 7 + ch[i]);
    // who plays: T tune, F broken chord, P two inner voices
    let tx = "TF"; if (scene === "council") tx = "P"; else if (scene === "week") tx = st.worry > .3 ? "T" : "P"; else if (lab) tx = !plan ? "FP" : weighted([["FP", 3], ["TP", 2], ["TF", 1.6], ["P", .4]].map(([k, w]) => [k, k === lastTexture ? w * .2 : w])); else { const l = [["TF", 2 + 4 * st.pace], ["T", 1 + calm], ["FP", 1 + .5 * calm], ["F", .9 * calm]].map(([k, w]) => [k, k === lastTexture ? w * .25 : w]); tx = !plan ? "TF" : scene === "title" ? pick(["TF", "TF", "T"]) : weighted(l); } lastTexture = tx;
    const lead = scene === "week" ? (st.age === 1 || st.age === 3 ? "horn" : "violin") : scene === "title" ? "violin" : lab ? (st.age < 2 ? "clarinet" : "flute") : A.lead[rnd() < .68 ? 0 : 1], pads = lab ? ["glass", "glass"] : lead === "horn" || lead === "cello" ? ["violin", "violin"] : A.pad, waves = WAVES[A.beats === 4 ? (st.pace > .4 ? 8 : 4) : A.beats]; let wave = pick(waves); if (wave === lastWave) wave = pick(waves); lastWave = wave; const drops = lab ? {at: [pick(DROPS), pick(DROPS)], way: pick(FALLS), from: 1 + Math.floor(rnd() * 3)} : null;
    const low = scene === "week" ? [36, 50] : A.low, bars = ch.map((c, p) => ({c, p, q}));
    // the bass goes to the nearest root, or to the third where that makes a small step
    for (const b of bars) { if (lab && b.p % 2) { b.bass = bars[b.p - 1].bass; b.bm = bars[b.p - 1].bm; continue; } const fixed = scene === "week" || scene === "council" || b.p === 0 || b.p === 3 || b.p === 7; const l = steps(low[0], low[1], q).filter(([k]) => mod(k - b.c, 7) === 0 || (!fixed && mod(k - b.c, 7) === 2)); const o = prev.bass ?? 43; const [k, m] = least(l, ([k, m]) => { const d = Math.abs(m - o); return d * .5 + (d > 7 ? 4 : 0) + (d % 12 === 6 ? 4 : 0) + (mod(k - b.c, 7) === 2 ? (d > 0 && d < 3 ? .6 : 3.5) : 0) + Math.abs(m - (low[0] + 7)) * .14 + rnd() * .6; }); b.bass = k; b.bm = m; prev.bass = m; }
    if (tx.includes("T")) tune(bars, lead, beats, q);
    // inner voices: what the chord still needs, near the last note, no parallels with the bass
    bars.forEach((b, n) => { b.pads = []; const two = tx.includes("P") || (tx === "T" && scene !== "week"), before = bars[n - 1], leadNow = b.lead?.[0]?.m, leadOld = before?.lead?.[0]?.m;
      for (let j = 0; j < (two ? 2 : 1); j++) { const ins = pads[j], [lo, hi] = PAD[ins], o = prev.pad[j] ?? (lo + hi) / 2 + (j ? 3 : -3), have = [mod(b.bass - b.c, 7), ...b.pads.map(x => mod(x.k - b.c, 7)), ...(b.lead?.length ? [mod(b.lead[0].k - b.c, 7)] : [])];
        const l = steps(lo, hi, q).filter(([k, m]) => inChord(k, b.c) && CONSONANT[mod(m - b.bm, 12)] && m - b.bm > 6 && b.pads.every(x => Math.abs(x.m - m) > 2)); const x = least(l.length ? l : steps(lo, hi, q).filter(([k]) => inChord(k, b.c)), ([k, m]) => { const e = mod(k - b.c, 7), d = Math.abs(m - o); let w = d * .6 + (d > 7 ? 3 : 0) + (have.includes(e) ? (e === 2 ? 3 : e === 0 ? 1 : .8) : e === 2 ? -3 : 0) + rnd() * .5; if (before && m !== o && b.bm !== before.bm && mod(m - b.bm, 12) === mod(o - before.bm, 12) && [0, 7].includes(mod(m - b.bm, 12))) w += 14; if (leadNow !== undefined) { if (Math.abs(m - leadNow) < 3) w += 5; if (leadOld !== undefined && m !== o && mod(leadNow - m, 12) === mod(leadOld - o, 12) && [0, 7].includes(mod(leadNow - m, 12))) w += 9; } return w; });
        const y = {k: x[0], m: x[1], i: ins}; if (scene === "council" && prev.pad[j] !== null) { const up = steps(lo, hi, q).find(([k]) => k === y.k + 1); if (up && up[1] === prev.pad[j] && mod(y.k - b.c, 7) === 2) y.from = up[1]; } b.pads.push(y); prev.pad[j] = y.m; } if (!two) prev.pad[1] = null; });
    return {bars, tx, lead, wave, drops, beats, q, age: st.age, scene};
  }

  // a tune for eight bars: strong beats first, then the steps between them
  function tune(bars, lead, beats, q) {
    const [lo, hi] = LEAD[lead], long = beats, room = steps(lo, hi, q), strong = t => t === 0 || (beats === 4 && t === 2) || (beats === 6 && t === 3), cells = CELLS[beats], reach = n => Math.max(1, Math.min(cells.length, Math.round(1 + n * (cells.length - 1))));
    const slow = scene === "week" || scene === "lab" || lead === "glock", top = slow ? 2 : reach(.35 + .65 * st.pace), a = cells[Math.floor(rnd() * top)], b = cells[Math.floor(rnd() * top)], c = cells[Math.min(cells.length - 1, Math.floor(rnd() * (top + 1)))], high = .5 + .35 * rnd();
    const list = []; bars.forEach((x, n) => { const p = n % 4; let cell = p === 3 ? [long] : p === 0 || p === 2 ? a : n > 3 ? c : b; const late = p === 0 && n > 0 && rnd() < .3 && cell.length > 1; let t = 0; x.lead = []; cell.forEach((d, j) => { if (!(late && j === 0)) list.push({x, n, j, t, d: p === 3 ? d * (beats === 3 ? .8 : .7) : d, strong: strong(t) || (beats < 6 && d > 1.4)}); t += d; }); });
    // bar 3 of a phrase takes the shape of bar 1 from its own first note; the second phrase begins like the first
    const at = (n, j) => list.find(o => o.n === n && o.j === j)?.m, echo = e => { if (e.n === 4) return at(0, e.j) ?? null; if (e.n % 4 !== 2 || !e.j) return null; const a = at(e.n - 2, e.j), b = at(e.n - 2, 0), c = at(e.n, 0); return a === undefined || b === undefined || c === undefined ? null : a - b + c; };
    let old = prev.lead ?? (lo + hi) / 2, was = null;
    for (const e of list) if (e.strong) { const y = (e.n % 4 + e.t / beats) / 4, goal = lo + (hi - lo) * (.3 + high * Math.sin(Math.PI * Math.min(1, y * 1.15)) * (e.n > 3 ? 1 : .85)); const l = room.filter(([k]) => inChord(k, e.x.c)), model = echo(e); const [k, m] = least(l, ([k, m]) => { const d = Math.abs(m - old), v = mod(m - e.x.bm, 12); let w = (scene === "lab" ? d * .24 : 0) + (model === null ? 0 : Math.abs(m - model) * .45) + Math.abs(m - goal) * .32 + (d === 0 ? 2.4 : d < 6 ? .25 * d : d === 6 ? 9 : d === 7 ? 2.6 : d < 10 ? 4.5 : d === 12 ? 4.5 : 10) + rnd() * 2.4 + (CONSONANT[v] ? 0 : 60); if (was && e.t === 0 && m !== was.m && e.x.bm !== was.x.bm && v === mod(was.m - was.x.bm, 12) && (v === 0 || v === 7)) w += 12; if (e.n === 7) w += [0, 9, 1, 9, 2, 9, 9][mod(k, 7)]; return w; }); e.k = k; e.m = m; old = m; if (e.t === 0) was = {m, x: e.x}; }
    for (let i = 0; i < list.length; i++) { if (list[i].strong) continue; let j = i; while (j < list.length && !list[j].strong) j++; const A = list[i - 1], B = list[j], n = j - i, ka = A ? A.k : B ? B.k - 1 : 7, kb = B ? B.k : ka, d = kb - ka; for (let h = 0; h < n; h++) { let k; if (d === 0) k = h % 2 === 0 ? ka + (h || rnd() < .65 ? 1 : -1) : ka; else if (Math.abs(d) === 1) k = n === 1 ? (rnd() < .45 ? ka : kb + Math.sign(d)) : h % 2 ? kb : kb + Math.sign(d); else k = ka + Math.round(d * (h + 1) / (n + 1)); let f = room.find(r => r[0] === k) || least(room, r => Math.abs(r[0] - k)); const e = list[i + h], before = h ? list[i + h - 1].m : A ? A.m : null; if (before !== null && Math.abs(f[1] - before) === 6) f = room.find(r => r[0] === f[0] - Math.sign(f[1] - before)) || f; e.k = f[0]; e.m = f[1]; } i = j - 1; }
    for (const e of list) e.x.lead.push({k: e.k, m: e.m, t: e.t, d: e.d, strong: e.strong}); prev.lead = list[list.length - 1].m;
  }

  // the last bars of a game: three chords in eight seconds
  function ending() {
    const q = won ? 1 : 4, T = won ? [0, 1.9, 3.9, 8] : [0, 2.1, 4.3, 8], notes = [], add = (i, k, n, d, v, r, late = 0) => { let m = midi(k, q); const [lo, hi] = RANGE[i]; while (m < lo) m += 12; while (m > hi) m -= 12; notes.push({i, m, t: T[n] + late, d: d ?? T[n + 1] - T[n] + .15, v, r}); };
    if (won) { [[3, 8, 12], [4, 8, 13], [0, 9, 14]].forEach(([b, p, l], n) => { add("cello", b, n, n === 2 ? 3.6 : null, .5, "bass"); add("viola", p, n, n === 2 ? 3.6 : null, .38, "pad"); add("violin", l + (midi(l, q) < 62 ? 7 : 0), n, n === 2 ? 3.6 : null, .5, "lead"); }); add("horn", 4, 2, 3.2, .3, "pad"); [0, 2, 4, 7, 9, 11].forEach((k, j) => add("harp", k + 7, 2, 2, .36, "fig", .12 + .11 * j)); add("harp", 8, 0, 1.6, .3, "fig", .5); add("harp", 11, 1, 1.6, .3, "fig", .5); [1, 2].forEach(n => drum(notes, midi(n === 1 ? 4 : 0, q), T[n], .34)); }
    else { [[-2, 3, 7], [-3, 1, 6], [0, 2, 4]].forEach(([b, p, l], n) => { add("cello", b + (midi(b, q) < 36 ? 7 : 0), n, n === 2 ? 3.3 : null, .46, "bass"); add("viola", p + 7, n, n === 2 ? 3.3 : null, .34, "pad"); add("clarinet", l + 14, n, n === 2 ? 3 : null, .4, "lead"); }); add("harp", 7, 2, 2, .26, "fig", .6); drum(notes, midi(0, q), T[2], .2); }
    done = true; return {len: 8, notes, chord: 0, mode: q, key: base(), beats: 4, bpm: 60, pos: 7, scene: "end", texture: "end"};
  }
  // the drum takes the note only if it can be tuned to it
  function drum(notes, m, t, v) { for (const x of [m, m + 12, m - 12]) if (x >= RANGE.timpani[0] && x <= RANGE.timpani[1]) { notes.push({i: "timpani", m: x, t, d: 1.4, v, r: "drum"}); return; } }

  function next() {
    if (scene === "end") return done ? null : ending();
    // moods move towards the wish in two bars at most
    const w = scene === "title" ? CALM : want; st.worry += clamp(w.worry - st.worry, -.5, .5); st.pace += clamp(w.pace - st.pace, -.5, .5); if (st.age !== w.age) { st.age = w.age; plan = null; bpm = 0; prev.bass = prev.lead = null; prev.pad = [null, null]; }
    if (!plan || at > 7 || plan.q !== mode()) { plan = scene === "title" && theme && ++turns % 3 === 0 ? theme : period(); if (scene === "title") theme ||= plan; at = 0; }
    const A = AGES[st.age], P = plan, b = P.bars[at], goal = scene === "council" ? 58 : scene === "lab" ? 62 + 10 * st.pace + 6 * st.worry : scene === "week" ? 104 + 26 * st.worry : A.bpm * (.88 + .24 * st.pace + .07 * st.worry) * (scene === "title" ? .92 : 1); bpm = bpm ? bpm + clamp(goal - bpm, -5, 5) : goal;
    const beat = 60 / bpm, len = beat * P.beats, notes = [], swell = [.93, 1, 1.05, .94][at % 4] * (.94 + .12 * st.worry), hum = () => .009 * rnd(), put = (i, m, t, d, v, r) => { const [lo, hi] = RANGE[i] || RANGE2[i]; if (m >= lo && m <= hi) notes.push({i, m, t: Math.max(0, t), d, v: v * swell * (.95 + .1 * rnd()), r}); };
    const q = P.q, hold = len + .14;
    if (scene === "week") {
      const w = st.worry, bm = b.bm, row = [...pick(DRIVE)]; if (w > .55 && rnd() < .5) row[7] = 1; for (let n = 0; n < 8; n++) { const k = b.bass + row[n], m = midi(k, q), acc = n === 0 || n === 3 || n === 6; put("spic", m <= 61 ? m : bm, n * beat / 2 + (n ? hum() : 0), beat * .5, (acc ? .6 : .34) * (.74 + .12 * w), "bass"); }
      if (b.p % 2 === 0) put("cello", bm + (bm < 40 ? 12 : 0), 0, 2 * len, .2 + .06 * w, "pad"); for (const x of b.pads.slice(0, 1)) put(x.i, x.m, .02, hold, .22 + .06 * w, "pad"); if (w > .45 && b.p % 2 === 0) drum(notes, bm, 0, .16 + .14 * w); if (w > .8 && b.p % 4 === 3) drum(notes, bm, 3 * beat, .18 * w);
      for (const e of b.lead || []) put(P.lead, e.m, e.t * beat + (e.t ? hum() : 0), e.d * beat + .06, (P.lead === "horn" ? .26 : .33) + .08 * w, "lead");
    } else if (scene === "council") {
      put("cello", b.bm, 0, hold, .34, "bass"); for (const x of b.pads) if (x.from) { put(x.i, x.from, 0, 2 * beat + .05, .24, "pad"); put(x.i, x.m, 2 * beat, 2 * beat + .14, .22, "pad"); } else put(x.i, x.m, .03, hold, .22, "pad");
      const l = steps(62, 82, q).filter(([k]) => inChord(k, b.c)); const h = pick(l)[1], g = l.filter(x => x[1] !== h && Math.abs(x[1] - h) < 10); if (rnd() < .85) put("harp", h, (at % 2 ? 1.5 : 2.5) * beat, 2, .26, "fig"); if (g.length && rnd() < .45) put("harp", pick(g)[1], 3 * beat + (at % 2 ? 0 : beat / 2), 2, .2, "fig"); if (at % 4 === 1) put("glock", steps(79, 91, q).filter(([k]) => inChord(k, b.c))[0]?.[1] ?? 0, 1.5 * beat, 1.2, .1, "bell"); if (at % 4 === 0 && st.worry > .4) drum(notes, b.bm, 0, .14 + .1 * st.worry);
    } else if (scene === "lab") {
      // the low note and the glass are held over the two bars of a chord; a glass note that changes in the second bar enters there
      const even = at % 2 === 0, to = P.bars[at + 1]; if (even) put("cello", b.bm, 0, 2 * len + .1, .26, "bass");
      b.pads.forEach((x, j) => { if (even) put(x.i, x.m, .02 + .06 * j, (to.pads[j].m === x.m ? 2 * len : len) + .3, .21, "pad"); else if (P.bars[at - 1].pads[j].m !== x.m) put(x.i, x.m, .02, len + .3, .2, "pad"); });
      if (P.tx.includes("F")) { const [lo, hi] = [71, 96], l = steps(lo, hi, q).filter(([k]) => inChord(k, b.c)), D = P.drops, on = D.at[at % 2], more = st.pace > .55 ? pick([1, 2, 4, 6]) : -1; let j = 0, was = null; for (let n = 0; n < 8; n++) { if (!on.includes(n) && n !== more) continue; const way = D.way[j++ % 4]; if (n && rnd() < .1) continue; let k = D.from + (at % 2 ? 3 - way : way); if (rnd() < .25 || k === was) k += rnd() < .5 ? 1 : -1; was = k = Math.max(0, Math.min(k, l.length - 1)); const m = l[k]?.[1]; if (m) put("tink", m, n * beat / 2 + (n ? 2 * hum() : 0), 1.1, on[0] === n ? .23 : n === more ? .13 : .18, "fig"); } }
      for (const e of b.lead || []) put(P.lead, e.m, e.t * beat + (e.t ? hum() : 0), e.d * beat + .05, P.lead === "flute" ? .25 : .27, "lead");
    } else {
      put("cello", b.bm, 0, hold, P.tx.includes("F") ? .38 : .44, "bass"); for (const x of b.pads) put(x.i, x.m, .02, hold, b.pads.length > 1 ? .24 : .29, "pad");
      if (P.tx.includes("F")) { const [lo, hi] = FIG[A.fig], l = steps(lo, hi, q).filter(([k, m]) => inChord(k, b.c) && m - b.bm > 4), w = [...P.wave]; if (rnd() < .4) { const j = 1 + Math.floor(rnd() * (w.length - 1)); w[j] = Math.max(0, w[j] + (rnd() < .5 ? 1 : -1)); } const thin = st.pace < .35; w.forEach((x, n) => { if (thin && w.length > 4 && n % 2) return; if (A.fig === "marimba" && w.length === 8 && [2, 5].includes(n) && st.pace < .8) return; if (n && rnd() < .07) return; const m = l[Math.min(x, l.length - 1)]?.[1]; if (m) put(A.fig, m, n * len / w.length + (n ? hum() : 0), A.fig === "pizz" ? .8 : 1.9, (n === 0 ? .4 : n % 2 ? .27 : .33) * ({marimba: .8, piano: .88}[A.fig] ?? (P.beats === 6 ? .9 : 1)), "fig"); }); }
      for (const e of b.lead || []) put(P.lead, e.m, e.t * beat + (e.t ? hum() : 0), Math.max(.18, e.d * beat + (P.lead === "glock" ? .8 : .05)), {glock: .3, horn: .44, flute: .42, violin: .57, cello: .55}[P.lead] ?? .46, "lead");
      if (st.worry > .55) { put("spic", b.bm, beat * (P.beats === 6 ? 3 : P.beats === 3 ? 2 : 2), .4, .16 + .2 * st.worry, "pulse"); if (at % 2 === 0 && st.worry > .72) drum(notes, b.bm, 0, .2 + .16 * st.worry); }
      if (at === 0 && st.worry < .3 && A.fig !== "marimba") put("glock", steps(79, 91, q).filter(([k]) => mod(k - b.c, 7) === 4)[0]?.[1] ?? 0, 0, 1.2, .08, "bell");
    }
    const r = {len, notes, chord: b.c, mode: q, key: base(), beats: P.beats, bpm, pos: at, scene, texture: P.tx, bass: b.bm, lead: P.lead, strong: b.lead?.filter(e => e.strong).map(e => e.m) || [], held: b.pads.some(x => x.from)}; at++; return r;
  }
  return {next, mood(x = {}) { if ("worry" in x) want.worry = clamp(x.worry); if ("pace" in x) want.pace = clamp(x.pace); if ("age" in x) want.age = Math.round(clamp(x.age, 0, 4)); return this; }, scene(x, w = true) { if (["play", "council", "week", "end", "title", "lab"].includes(x)) { if (x === "title") { s = THEME; theme = null; turns = 0; prev.bass = null; prev.pad = [null, null]; heard.length = 0; lastWave = null; lastTexture = ""; Object.assign(st, CALM); } scene = x; won = !!w; done = false; plan = null; bpm = 0; prev.lead = null; } return this; }, get state() { return {...st, scene}; }};
}

// ---- the player ----

// effects: [recorded noise, start in s, gain, half tones up], or [instrument, note of the present chord (0 root, 2 third, 4 fifth, 7 octave ...), start, gain, length, octave of the root], or ["fall", ...] = the same, sinking
/*FX*/
export const FX = {
  tap: [["click", 0, 1]], open: [["open", 0, 1]], close: [["close", 0, 1]],
  order: [["drop", 0, 1], ["pizz", 0, .02, .8, .4, 3]],
  undo: [["back", 0, 1], ["marimba", 2, 0, .4, .22, 4], ["marimba", 0, .09, .4, .25, 4]],
  nope: [["tock", 0, .5, -5], ["pizz", 2, 0, .5, .16, 3], ["clarinet", 2, 0, .45, .12, 4], ["tock", .14, .5, -8], ["pizz", 0, .14, .4, .22, 3], ["clarinet", 0, .14, .45, .16, 4]],
  coin: [["coins", 0, .5], ["chip", 0, .5], ["glock", 4, .03, .35, .5, 6]],
  build: [["dig", 0, .4], ["plank", .14, .8, 5], ["knock", .14, .9, 15], ["plank2", .31, .7, 3], ["knock", .31, .9, 12]],
  done: [["latch", 0, .6], ["glock", 0, .05, .4, .5, 6], ["harp", 4, .05, .7, .6, 4], ["glock", 4, .19, .45, .7, 6]],
  line: [["flip", 0, .9], ["harp", 0, .05, .7, .5, 4], ["harp", 4, .12, .7, .5, 4], ["harp", 7, .19, .8, .6, 4]],
  won: [["harp", 0, 0, .8, 1, 4], ["harp", 2, .11, .8, 1, 4], ["harp", 4, .22, .8, 1, 4], ["harp", 7, .33, .9, 1.2, 4], ["horn", 0, .33, .5, .9, 4], ["glock", 7, .44, .4, .9, 6]],
  lost: [["clarinet", 4, 0, .8, .34, 4], ["clarinet", 2, .3, .8, .34, 4], ["clarinet", 0, .6, .8, .6, 4], ["pizz", 0, .6, .5, .6, 3]],
  law: [["book", 0, 1], ["horn", 0, .04, .7, .45, 3], ["horn", 4, .04, .6, .45, 3]],
  vote: [["place", 0, 1]],
  bid: [["chip", 0, .5], ["marimba", 0, .01, .9, .3, 4]],
  hammer: [["knock", 0, .35], ["knock", 0, .8, 12], ["knock", .2, .45], ["knock", .2, 1, 12]],
  alarm: [["marimba", 0, 0, .8, .25, 4], ["marimba", 4, .14, .8, .25, 4], ["marimba", 0, .28, .8, .25, 4], ["marimba", 4, .42, .8, .3, 4]],
  crisis: [["timpani", 0, 0, 1, 1.1, 3], ["cello", 0, 0, .8, .9, 2], ["horn", 0, .05, .5, .8, 3], ["clarinet", 4, .05, .6, .75, 4], ["timpani", 0, .3, .7, 1, 3]],
  crown: [["harp", 0, 0, .6, .8, 4], ["harp", 2, .07, .6, .8, 4], ["harp", 4, .14, .6, .8, 4], ["harp", 7, .21, .7, .8, 4], ["glock", 4, .28, .4, .8, 6], ["glock", 7, .4, .45, 1, 6]],
  year: [["tick", 0, 1, 5]], hour: [["tock", 0, 1]],
  dark: [["off", 0, 1], ["fall", 0, .04, .7, .5, 3, "cello"]],
  light: [["flip", 0, .7], ["harp", 0, .03, .6, .5, 4], ["harp", 7, .1, .7, .5, 4]]
};
// brings the effects to one loudness; measured in Chromium with the test page (year, hour and tap are kept lower, because they come so often). For small loudspeakers each was measured a second time with everything below 500 Hz cut away; dull ones got a brighter noise
export const LEVEL = {tap: .46, open: .63, close: .59, order: .39, undo: .63, nope: .61, coin: .63, build: .35, done: .40, line: .29, won: .24, lost: .38, law: .26, vote: .70, bid: .46, hammer: .61, alarm: .30, crisis: .25, crown: .30, year: .43, hour: .42, dark: .60, light: .39};
/*/FX*/

// effects of level 2. Two kinds of parts are new: ["rise", note, start, gain, length, octave, instrument, by] climbs and grows; octave 0 = the lowest note of the chord that the instrument has, so that every step up is heard as a step up
export const FX2 = {
  "r-step": [["tick", 0, .3, 4], ["tink", 0, 0, .8, .34, 0]],
  "r-even": [["tink", 4, 0, .6, .5, 5], ["harp", 4, 0, .5, .5, 4], ["tink", 7, .18, .7, .8, 5], ["harp", 7, .18, .6, .9, 4]],
  "r-run": [["bubbles", 0, 1], ["rise", 0, 0, .62, 1.62, 3, "cello", 1.5], ["rise", 0, .05, .55, 1.55, 5, "glass", 1.5]],
  "r-pop": [["pop", 0, 1]],
  "r-burst": [["burst", 0, 1], ["timpani", 0, 0, .55, .8, 3]],
  "r-win": [["cello", 0, 0, .5, 1.3, 2], ["horn", 4, .02, .34, 1.25, 3], ["viola", 9, .02, .34, 1.25, 3], ["harp", 4, 0, .6, .8, 4], ["harp", 7, .13, .6, .8, 4], ["harp", 9, .26, .65, 1.1, 4], ["tink", 11, .42, .6, .9, 4]],
  "claim-yes": [["tick", 0, .3], ["marimba", 2, 0, .6, .3, 4], ["marimba", 4, .11, .65, .3, 4], ["tink", 7, .22, .6, .8, 4]],
  "claim-no": [["tock", 0, .35, -4], ["marimba", 4, 0, .55, .3, 4], ["clarinet", 4, 0, .2, .17, 4], ["marimba", 2, .17, .6, .4, 4], ["clarinet", 2, .17, .24, .34, 4]],
  works: [["latch", 0, .35], ["steam", .06, 1], ["pizz", 0, .06, .6, .25, 3], ["pizz", 0, .33, .6, .25, 3], ["pizz", 4, .56, .6, .25, 3], ["pizz", 7, .76, .65, .4, 3], ["tink", 7, .78, .3, .6, 5]],
  goods: [["plank", 0, .8, 3], ["plank2", .2, .7, 1], ["coins", .34, .3], ["harp", 0, .02, .6, .5, 4], ["harp", 4, .22, .6, .6, 4], ["harp", 7, .36, .65, .9, 4]],
  crown3: [["tink", 4, 0, .55, .6, 5], ["harp", 4, 0, .6, .6, 4], ["tink", 7, .26, .6, .6, 5], ["harp", 7, .26, .6, .6, 4], ["tink", 9, .52, .7, 1.2, 5], ["harp", 9, .52, .6, 1.2, 4], ["cello", 0, .52, .55, 1.3, 2], ["viola", 7, .52, .36, 1.3, 3], ["horn", 4, .52, .42, 1.25, 3], ["timpani", 0, .52, .4, 1.2, 3]]
};
const RUN = {ammonia: "flow", gas: "flow", methanol: "flow", arc: "crackle", plasma: "crackle"}, SMALL = ["tap", "year", "hour", "r-step", "r-pop"], LOUD = ["won", "lost", "crisis", "crown", "law", "r-burst", "r-win", "crown3"];
// brings them to the loudness of the others (-23 LUFS, measured the same way in Chromium); r-run is long and two softer, r-step and r-pop come often and are four and five softer
export const LEVEL2 = {"r-step": .30, "r-even": .34, "r-run": .28, "r-pop": .23, "r-burst": .34, "r-win": .31, "claim-yes": .37, "claim-no": .49, works: .30, goods: .31, crown3: .30};

const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined;
const near = (() => { const c = {}; return (i, m) => (c[i] ||= Object.entries({...PACK.notes, ...PACK2.notes}).filter(([n]) => n.startsWith(i + "_")).map(x => x[1])).reduce((b, x) => !b || Math.abs(x[2] - m) < Math.abs(b[2] - m) ? x : b, null); })();
const SOFT = {cello: .3, viola: .34, violin: .26, flute: .14, clarinet: .14, horn: .22, spic: .08, pizz: .1, harp: .4, marimba: .12, glock: .4, timpani: .4, piano: .3};

// joins the packs to a sound context (live or, for the tests, an offline one)
export function createPlayer(C, notes, fx, out = C.destination) {
  const gain = (v, to) => { const g = C.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  // the click at 0.1 s of each file shows where the sound really starts after decoding; browsers differ by a few hundredths of a second
  const shift = b => { if (!b) return 0; const d = b.getChannelData(0), n = Math.min(d.length, Math.round(.19 * b.sampleRate)); let k = 0, top = 0; for (let i = 0; i < n; i++) { const x = Math.abs(d[i]); if (x > top) { top = x; k = i; } } return top > .1 ? k / b.sampleRate - .1 : 0; }, d0 = shift(notes), d1 = shift(fx); let mol = null, dm = 0;          // mol: the pack of level 2, may come later
  // straight up to 0.45, then bent softly: no peak passes 0.66 (-3.6 dB)
  const lim = C.createWaveShaper(), curve = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i / 1024 - 1) * 2, a = Math.abs(x); curve[i] = Math.sign(x) * (a <= .45 ? a : .45 + .21 * Math.tanh((a - .45) / .21)); } lim.curve = curve; const master = gain(.95, lim); lim.connect(out);
  const music = gain(1, master), light = C.createBiquadFilter(), duck = gain(1, light), effects = gain(1, master), room = C.createConvolver(), send = gain(1, room);
  light.type = "highshelf"; light.frequency.value = 1800; light.gain.value = 2.5; light.connect(music);          // the soft recordings are dark; small loudspeakers need a little more above 1.8 kHz
  // a small room, about 15 dB under the music: 1.1 seconds of noise that fades and loses its bright part first
  { const n = Math.round(1.1 * C.sampleRate), h = C.createBuffer(2, n, C.sampleRate); for (const c of [0, 1]) { const d = h.getChannelData(c); let s = 11 + 7 * c, l = 0; for (let i = 0; i < n; i++) { s = s * 16807 % 2147483647; const y = 1 - i / n; l += (.12 + .5 * y * y) * (s / 1073741823.5 - 1 - l); d[i] = i < .012 * C.sampleRate ? 0 : l * y ** 3; } } room.buffer = h; room.connect(gain(1, duck)); }
  let take = null; const live = new Set(), bars = []; let now = {chord: 0, mode: 1, key: 41};
  const bus = () => { const g = gain(1, duck), parts = {}; return {g, parts, end(t, sec) { g.gain.setTargetAtTime(0, t, sec / 3); for (const x of live) if (x.bus === this) x.stop(t + sec * 1.6); setTimeout(() => { try { g.disconnect(); for (const p of Object.values(parts)) p.out.disconnect(); } catch {} }, (sec * 1.6 + 1.5) * 1000); }}; };
  const part = (b, i) => b.parts[i] ||= (() => { const [pan, wet] = PLACE[i] || PLACE2[i], p = C.createStereoPanner ? C.createStereoPanner() : gain(1); if (p.pan) p.pan.value = pan; p.connect(b.g); const w = gain(wet, send); p.connect(w); return {in: p, out: p}; })();
  // one recorded note: moved to its pitch, looped if it must be held longer than the recording, faded at the end
  function note(i, m, t, d, v, to, fall = 0, soft = SOFT[i] ?? SOFT2[i], grow = false) {
    if (RANGE2[i] && !mol) { i = STANDIN[i]; const [lo, hi] = RANGE[i]; while (m < lo) m += 12; while (m > hi) m -= 12; } const second = !!RANGE2[i], file = second ? mol : notes, dn = second ? dm : d0;
    const n = near(i, m); if (!n || !file) return null; const [at, len, base, l0, l1, wait] = n, rate = 2 ** ((m - base) / 12), s = C.createBufferSource(), g = C.createGain(), T = Math.max(C.currentTime, t - Math.min(wait / rate, .09)), full = len / rate; s.buffer = file; s.playbackRate.setValueAtTime(rate, T); if (fall) s.playbackRate.exponentialRampToValueAtTime(rate * fall, T + d);
    if (l1) { s.loop = true; s.loopStart = at + l0 + dn; s.loopEnd = at + l1 + dn; } const end = l1 ? T + d : T + Math.min(d, full); g.gain.setValueAtTime(grow ? v * .12 : v, T); if (grow) g.gain.exponentialRampToValueAtTime(v, Math.max(T + .02, end - soft * .3)); else g.gain.setValueAtTime(v, Math.max(T + .02, end - soft * .3)); g.gain.setTargetAtTime(0, Math.max(T + .02, end - soft * .3), soft / 3.2); s.connect(g); g.connect(to); s.start(T, Math.max(0, at + dn)); const stop = l1 ? end + soft * 1.1 : Math.min(T + full, end + soft * 1.1); s.stop(stop);
    const x = {bus: null, stop: q => { try { s.stop(q); } catch {} }}; live.add(x); s.onended = () => { live.delete(x); g.disconnect(); }; x.end = stop; return x;
  }
  // plays one bar of the composer at time t
  function bar(b, t) { if (!take) take = bus(); for (const x of b.notes) { const y = note(x.i, x.m, t + x.t, x.d, x.v, part(take, x.i).in); if (y) y.bus = take; } bars.push({t, chord: b.chord, mode: b.mode, key: b.key}); if (bars.length > 8) bars.shift(); }
  const sounding = [], last = {};
  // the notes of an effect of level 2 in the chord of this moment. All notes of one instrument move by octaves together, so that a figure keeps its shape at the end of a range
  function shape(l, pitch) {
    const h = new Map(), by = {}, at = k => now.key + 12 * Math.floor(k / 7) + MODES[now.mode][mod(k, 7)], step = Math.round(pitch);
    for (const x of l) { const i = x[0] === "rise" ? x[6] : x[0], r = RANGE[i] || RANGE2[i]; if (!r) continue; let m; if (x[5]) m = at(now.chord + x[1] + step) + 12 * (x[5] - 2) - (now.key > 42 ? 12 : 0); else { let k = now.chord - 14; while (at(k) < r[0] || ![0, 2, 4].includes(mod(k - now.chord, 7))) k++; m = at(k + x[1] + step); } h.set(x, m); (by[i] ||= []).push(x); }
    for (const [i, xs] of Object.entries(by)) { const [lo, hi] = RANGE[i] || RANGE2[i], m = xs.map(x => h.get(x)); let o = 0; while (Math.min(...m) + o < lo) o += 12; while (Math.max(...m) + o > hi) o -= 12; for (const x of xs) h.set(x, h.get(x) + o); }
    return h;
  }
  // one effect; notes are taken from the chord that sounds at this moment
  const hush = (name, t = C.currentTime, sec = .035) => { for (const o of sounding) if (o.name === name && o.end > t) { o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, sec); for (const x of o.parts) x.stop(t + sec * 5); o.end = t + sec * 5; } };
  function play(name, opt, when = C.currentTime) {
    const {pan = 0, pitch: up = 0, gain: v = 1, id = ""} = opt || {}, l2 = own(FX2, name), l = own(FX, name) || l2; let pitch = up; if (!l || when - (last[name] ?? -9) < .06) return false; for (let i = sounding.length - 1; i >= 0; i--) if (sounding[i].end < when) sounding.splice(i, 1);
    if (sounding.length > 5) { if (SMALL.includes(name)) return false; const o = sounding.shift(); o.g.gain.setTargetAtTime(0, when, .02); for (const x of o.parts) x.stop(when + .1); } last[name] = when; for (const b of bars) if (b.t <= when) now = b;
    const p = C.createStereoPanner ? C.createStereoPanner() : null, g = gain(clamp(v, 0, 2) * (LEVEL[name] ?? LEVEL2[name] ?? 1), p || effects); if (p) { p.pan.value = clamp(pan, -1, 1) * .8; p.connect(effects); } g.connect(gain(l2 ? .2 : .12, send)); if (l2 && name !== "r-pop") hush("r-run", when); const parts = []; let end = when; pitch = clamp(pitch, -14, 14);
    const heights = l2 ? shape(l, pitch) : null;
    for (const x of l) { const noise = x[0] === "bubbles" ? own(RUN, id) || x[0] : x[0], q = PACK.fx[noise] || (PACK2.fx[noise] && !mol && STANDIN[noise] ? PACK.fx[STANDIN[noise]] : PACK2.fx[noise]);
      if (q) { const file = q === PACK2.fx[noise] ? mol : fx, df = file === mol ? dm : d1; if (!file) continue; const [at, len] = q, s = C.createBufferSource(), h = gain(x[2], g), rate = 2 ** ((pitch + (x[3] || 0) + (name === "r-pop" ? 7 * Math.random() - 3.5 : name === "r-run" ? 2 * Math.random() - 1 : 0)) / 12); s.buffer = file; s.playbackRate.value = rate; s.connect(h); s.start(when + x[1], Math.max(0, at + df), len); s.onended = () => h.disconnect(); parts.push({stop: q => { try { s.stop(q); } catch {} }}); end = Math.max(end, when + x[1] + len / rate); }
      else if (heights) { const i = x[0] === "rise" ? x[6] : x[0], y = note(i, heights.get(x), when + x[2], x[4], x[3], g, x[0] === "rise" ? x[7] : 0, Math.min(i === "tink" ? .3 : .16, x[4] / 2), x[0] === "rise"); if (y) { parts.push(y); end = Math.max(end, when + x[2] + x[4] + .1); } }
      else { const i = x[0] === "fall" ? x[6] : x[0], k = now.chord + x[1] + Math.round(pitch); let m = now.key + 12 * Math.floor(k / 7) + MODES[now.mode][mod(k, 7)]; m += 12 * (x[5] - 2); if (now.key > 42) m -= 12; const [lo, hi] = RANGE[i]; while (m < lo) m += 12; while (m > hi) m -= 12; if (m < lo) continue; const y = note(i, m, when + x[2], x[4], x[3], g, x[0] === "fall" ? .55 : 0, Math.min(.16, x[4] / 2)); if (y) { parts.push(y); end = Math.max(end, when + x[2] + x[4] + .1); } } }
    sounding.push({name, end, g, parts}); if (LOUD.includes(name)) { duck.gain.setTargetAtTime(.55, when, .05); duck.gain.setTargetAtTime(1, when + .9, .4); } return true;
  }
  return {bar, fx: play, volume(k, v) { (k === "fx" ? effects : music).gain.setTargetAtTime(v, C.currentTime, .03); }, cut(sec = .7) { if (take) { take.end(C.currentTime, sec); take = null; } }, get sounding() { return sounding.length; }, get live() { return live.size; }, shift: [d0, d1], stop: hush, more(b) { mol = b || null; dm = shift(mol); }, get full() { return !!mol; }};
}

const KEY = "game-one-sound", read = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, write = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
export const sound = (() => {
  let two = null, failed = false, C = null, P = null, on = read(KEY, "0") === "1", loading = null, timer = 0, T = 0, score = null, sleeping = 0; const vol = {music: clamp(read(KEY + "-music", .7)), fx: clamp(read(KEY + "-fx", .9))}, wish = {mood: {worry: 0, pace: .3, age: 0}, scene: "title", won: true};
  const doc = globalThis.document, get = u => fetch(u).then(r => r.ok ? r.arrayBuffer() : null).then(b => b && new Promise(done => { const p = C.decodeAudioData(b, done, () => done(null)); p?.catch?.(() => done(null)); })).catch(() => null);
  // the pack of level 2: loaded once, when the first sound or the first contest of level 2 asks for it; a pack that cannot be had is asked for once more half a minute later
  const second = () => { wish.two = true; if (!P || two || !on) return; two = get(FILES.mol).then(b => { if (b) P.more(b); else setTimeout(() => { two = null; }, 3e4); }).catch(() => {}); };
  // writes bars ahead: about a second and a half, so that a busy page cannot tear the music
  function go() { if (!on || !P || !C || C.state !== "running") return; if (T < C.currentTime) T = C.currentTime + .08; while (T < C.currentTime + 1.4) { const b = score.next(); if (!b) return; P.bar(b, T); T += b.len; } }
  const run = () => { clearInterval(timer); timer = 0; if (on && P && !doc?.hidden) { go(); timer = setInterval(go, 250); } };
  const wake = () => { clearTimeout(sleeping); if (on && C && C.state !== "running" && C.state !== "closed" && !doc?.hidden) C.resume().then(run, () => {}); };
  const sleep = (ms = 0) => { clearInterval(timer); timer = 0; clearTimeout(sleeping); sleeping = setTimeout(() => { if (C && C.state === "running" && (!on || doc?.hidden)) C.suspend().catch(() => {}); }, ms); };
  doc?.addEventListener("visibilitychange", () => { if (doc.hidden) { clearInterval(timer); timer = 0; if (C?.state === "running") C.suspend().catch(() => {}); } else if (on && C) C.resume().then(run, () => {}); });
  // a phone lets a page be heard only after a touch, and may stop it when a call comes in: any touch wakes it
  for (const e of ["pointerup", "touchend", "keydown"]) doc?.addEventListener(e, () => { if (on && !P && !loading && !failed) api.on(); else wake(); }, {passive: true, capture: true});
  const api = {
    on() {
      on = true; write(KEY, "1"); clearTimeout(sleeping); const A = globalThis.AudioContext || globalThis.webkitAudioContext; if (!A) return Promise.resolve(false);
      try { if (!C) { try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch {} C = new A({latencyHint: "balanced"}); const s = C.createBufferSource(); s.buffer = C.createBuffer(1, 1, C.sampleRate); s.connect(C.destination); s.start(); } if (C.state !== "running") C.resume().catch(() => {}); } catch { return Promise.resolve(false); }
      if (P) { P.volume("music", vol.music); C.resume().then(run, () => {}); return Promise.resolve(true); }
      return loading ||= Promise.all([get(FILES.notes), get(FILES.fx)]).then(([n, f]) => { loading = null; failed = !n && !f; if (failed) return false; P = createPlayer(C, n, f); P.volume("music", vol.music); P.volume("fx", vol.fx); score = composer(Date.now() % 1e9); score.mood(wish.mood); score.scene(wish.scene, wish.won); T = 0; if (wish.two) second(); if (on) run(); else sleep(); return true; }).catch(() => { loading = null; failed = true; return false; });
    },
    off() { on = false; write(KEY, "0"); if (P) { P.cut(.35); score.scene(wish.scene, wish.won); T = 0; } sleep(700); },
    is: () => on,
    volume(k, v) { if (!(k in vol)) return 0; if (v !== undefined) { vol[k] = clamp(v); write(KEY + "-" + k, vol[k]); P?.volume(k, vol[k]); } return vol[k]; },
    mood(x) { Object.assign(wish.mood, x); score?.mood(x); },
    scene(x, won = true) { if (x === "race") x = "lab"; if (x === "lab") second(); if (!["play", "council", "week", "end", "title", "lab"].includes(x) || (x === wish.scene && x !== "end")) return; wish.scene = x; wish.won = won; if (!score) return; score.scene(x, won); if (on) P.cut(.6); T = C.currentTime + .34; go(); },
    end(won) { api.scene("end", !!won); },
    music(x = "play") { api.scene(x); },
    level(n) { if (n > 1) second(); },
    play(name, o) { return api.fx(name, o); },
    stop(name) { P?.stop(name); },
    fx(name, o) { if (own(FX2, name)) second(); if (!on || !P || doc?.hidden) return false; if (C.state !== "running") { wake(); return false; } return P.fx(name, o); },
    // for tests and for the curious
    get state() { return {on, ready: !!P, context: C?.state || "none", live: P?.live || 0, ...wish}; }
  };
  return api;
})();
/* made by a program from /assets/js/game/one/sound.js, sha256 5a65115aa517802a */
