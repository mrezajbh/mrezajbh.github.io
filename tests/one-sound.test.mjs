// Tests of the sound of the mode "One Denmark" (assets/js/game/one/sound.js): the composer needs no sound card, so its rules can be checked note by note. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, statSync} from "node:fs";
import {composer, sound, RANGE, AGES, PACK, FX, LEVEL} from "../assets/js/game/one/sound.js";

const DIR = new URL("../assets/audio/game-one/", import.meta.url), mod = (a, n) => (a % n + n) % n, GOOD = [0, 3, 4, 7, 8, 9], MOODS = [[0, .2], [.35, .5], [.95, .9]], SCENES = ["play", "council", "week", "title"];
const NAMES = "tap open close order undo nope coin build done line won lost law vote bid hammer alarm crisis crown year hour dark light".split(" ");
// n bars of music after the moods have settled
function bars(n, {scene = "play", age = 0, worry = 0, pace = .3, seed = 7} = {}) { const c = composer(seed); c.mood({age, worry, pace}); for (let i = 0; i < 3; i++) c.next(); c.scene(scene); return Array.from({length: n}, () => c.next()); }
function* every(n) { for (const scene of SCENES) for (let age = 0; age < 5; age++) for (const [worry, pace] of MOODS) for (const seed of [3, 1234567]) yield {scene, age, worry, pace, seed, list: bars(n, {scene, age, worry, pace, seed})}; }

test("the same seed and moods give the same music, another seed gives other music", () => {
  const a = JSON.stringify(bars(24, {seed: 5, age: 2})), b = JSON.stringify(bars(24, {seed: 5, age: 2})), c = JSON.stringify(bars(24, {seed: 6, age: 2})); assert.equal(a, b); assert.notEqual(a, c);
});

test("every note lies in the range of its instrument, starts inside its bar and has a sane length and loudness", () => {
  for (const {scene, age, list} of every(48)) for (const b of list) { assert.ok(b.len > 1.5 && b.len < 4.6, `${scene} ${age}: bar of ${b.len} s`); assert.ok(b.notes.length > 0 && b.notes.length < 22); for (const x of b.notes) { const r = RANGE[x.i]; assert.ok(r, "unknown instrument " + x.i); assert.ok(x.m >= r[0] && x.m <= r[1], `${x.i} ${x.m}`); assert.ok(x.t >= 0 && x.t < b.len, `start ${x.t}`); assert.ok(x.d > .1 && x.d < 9.5, `length ${x.d}`); assert.ok(x.v > 0 && x.v <= .72, `loudness ${x.v}`); } }
});

test("no recording is moved by more than five half tones", () => {
  const by = {}; for (const [n, x] of Object.entries(PACK.notes)) (by[n.split("_")[0]] ||= []).push(x[2]);
  for (const [i, [lo, hi]] of Object.entries(RANGE)) for (let m = lo; m <= hi; m++) assert.ok(Math.min(...by[i].map(x => Math.abs(x - m))) <= 5.1, `${i} ${m}`);
});

test("at most four voices, and never too loud together", () => {
  for (const {scene, age, list} of every(48)) for (const b of list) { const parts = new Set(b.notes.filter(x => ["bass", "fig", "lead"].includes(x.r)).map(x => x.r)).size, pads = b.notes.filter(x => x.r === "pad"), inner = Math.max(0, ...pads.map(x => pads.filter(y => y.t <= x.t + .05 && y.t + y.d > x.t + .2).length)); assert.ok(parts + inner <= 4, `${scene} ${age}: ${parts} + ${inner}`); const start = b.notes.filter(x => x.t < .06).reduce((a, x) => a + x.v * x.v, 0); assert.ok(Math.sqrt(start) < 1.05, `${scene} ${age}: ${Math.sqrt(start)}`); }
});

test("strong beats are consonant with the bass; a held fourth in the council falls to the third", () => {
  let held = 0; for (const {scene, list} of every(64)) for (const b of list) { for (const m of b.strong) assert.ok(GOOD.includes(mod(m - b.bass, 12)), `tune ${mod(m - b.bass, 12)} over the bass`);
    const pads = b.notes.filter(x => x.r === "pad"); for (const x of pads.filter(x => x.t < .1)) { if (GOOD.includes(mod(x.m - b.bass, 12))) continue; assert.ok(scene === "council" && b.held, `${scene}: inner voice ${mod(x.m - b.bass, 12)}`); const y = pads.find(z => z.t > 1 && x.m - z.m > 0 && x.m - z.m < 3); assert.ok(y && GOOD.includes(mod(y.m - b.bass, 12)), "held note does not resolve"); held++; } }
  assert.ok(held > 20, "council holds back some fourths: " + held);
});

test("the tune moves in small steps, the inner voices even smaller; hardly any parallel fifths", () => {
  let steps = 0, small = 0, tritones = 0, wide = 0, move = 0, n = 0, par = 0, pairs = 0;
  for (const {scene, list} of every(64)) { if (scene === "week") continue; let last = null, old = null; for (const b of list) { const l = b.notes.filter(x => x.r === "lead"), p = b.notes.filter(x => x.r === "pad" && x.t < .1); for (const x of l) { if (last && last.i === x.i) { const d = Math.abs(x.m - last.m); steps++; if (d < 5) small++; if (d === 6) tritones++; if (d > 12) wide++; } last = x; } if (!l.length) last = null;
    if (old && p.length && old.p.length) { move += Math.abs(p[0].m - old.p[0].m); n++; pairs++; const a = mod(p[0].m - b.bass, 12), c = mod(old.p[0].m - old.b.bass, 12); if (a === c && (a === 7 || a === 0) && b.bass !== old.b.bass && Math.sign(p[0].m - old.p[0].m) === Math.sign(b.bass - old.b.bass)) par++; } old = {b, p}; } }
  assert.ok(small / steps > .8, `small steps ${small / steps}`); assert.ok(tritones / steps < .01); assert.equal(wide, 0); assert.ok(move / n < 3.2, `inner voice moves ${move / n}`); assert.ok(par / pairs < .02, `parallels ${par / pairs}`);
});

test("no bar comes twice running, and little returns within ten minutes", () => {
  for (let age = 0; age < 5; age++) { const l = bars(220, {age, worry: .2, pace: .5, seed: 91 + age}), key = b => b.notes.map(x => x.i + x.m + "@" + Math.round(x.t * 8)).join(); const seen = new Map(); let twice = 0, again = 0; l.forEach((b, i) => { const k = key(b); if (i && k === key(l[i - 1])) twice++; if (seen.has(k)) again++; seen.set(k, i); }); assert.ok(twice <= 1, `age ${age}: ${twice} twice running`); assert.ok(again / l.length < .12, `age ${age}: ${again} of ${l.length} heard before`); }
});

test("worry darkens the scale step by step and speeds the music up; it is heard within a few seconds", () => {
  for (let age = 0; age < 5; age++) { let q = -1, bpm = 0; for (const worry of [0, .3, .6, 1]) { const b = bars(6, {age, worry, pace: .5}).at(-1); assert.ok(b.mode >= q, "not darker"); assert.ok(b.bpm >= bpm - .01); q = b.mode; bpm = b.bpm; } }
  const c = composer(3); c.mood({age: 2, worry: 0, pace: .4}); for (let i = 0; i < 5; i++) c.next(); c.mood({worry: 1}); let t = 0, b; do { b = c.next(); t += b.len; } while (b.mode < 4 && t < 60); assert.ok(t < 9, `${t} s`);
  // a worry that trembles around a border does not make the music jump
  const d = composer(3); d.mood({age: 2, worry: .16}); for (let i = 0; i < 4; i++) d.next(); let flips = 0, last = null; for (let i = 0; i < 40; i++) { d.mood({worry: i % 2 ? .15 : .19}); const m = d.next().mode; if (last !== null && m !== last) flips++; last = m; } assert.ok(flips <= 1, flips + " changes");
});

test("the five ages differ in home note, measure or tempo, and instruments", () => {
  const l = AGES.map((_, age) => bars(40, {age, pace: .5})), sign = l.map(x => [x[0].key % 12, x[0].beats, Math.round(x[0].bpm / 4), [...new Set(x.flatMap(b => b.notes.map(n => n.i)))].sort().join()].join("|")); assert.equal(new Set(sign).size, 5); assert.equal(new Set(l.map(x => x[0].key % 12)).size, 5);
});

test("the title always begins with the same tune", () => {
  const tune = seed => bars(8, {scene: "title", seed, age: seed % 5, worry: (seed % 3) / 2}).map(b => b.notes.filter(x => x.r === "lead").map(x => x.m).join()).join("|"); assert.equal(tune(1), tune(2)); assert.equal(tune(2), tune(98765));
});

test("the end: eight seconds, home at last, major when won and minor when lost, then silence", () => {
  for (const won of [true, false]) for (let age = 0; age < 5; age++) { const c = composer(9); c.mood({age, worry: won ? 0 : 1}); c.next(); c.next(); c.scene("end", won); const b = c.next(); assert.equal(b.len, 8); assert.equal(c.next(), null); assert.ok(b.notes.every(x => x.t >= 0 && x.t + x.d <= 8.01), "rings longer than eight seconds"); for (const x of b.notes) assert.ok(x.m >= RANGE[x.i][0] && x.m <= RANGE[x.i][1]);
    const last = b.notes.filter(x => x.t >= 3.8 && x.r !== "drum"), home = b.key % 12; assert.equal(last.find(x => x.r === "bass").m % 12, home); const third = last.map(x => mod(x.m - home, 12)); assert.ok(third.includes(won ? 4 : 3), "third"); assert.ok(!third.includes(won ? 3 : 4)); }
});

test("effects: all names, only recordings that exist, one loudness table", () => {
  assert.deepEqual(Object.keys(FX).sort(), [...NAMES].sort()); for (const n of NAMES) { assert.ok(LEVEL[n] > 0 && LEVEL[n] < 1.6, n); assert.ok(FX[n].length > 0 && FX[n].length <= 6); for (const x of FX[n]) { const i = x[0] === "fall" ? x[6] : x[0]; assert.ok(PACK.fx[i] || RANGE[i], `${n}: ${i}`); } }
  const length = n => Math.max(...FX[n].map(x => PACK.fx[x[0]] ? x[1] + PACK.fx[x[0]][1] : x[2] + x[4])); assert.ok(NAMES.filter(n => length(n) <= .9).length >= 18);
});

test("the files: small enough, long enough for their tables, and credited", () => {
  const n = statSync(new URL("notes.mp3", DIR)).size, f = statSync(new URL("fx.mp3", DIR)).size; assert.ok(n + f <= 750 * 1024, `${n + f} bytes`);
  // constant bit rates: 48,000 and 56,000 bits a second
  const sec = [n * 8 / 48000, f * 8 / 56000], end = t => Math.max(...Object.values(t).map(x => x[0] + x[1])); assert.ok(end(PACK.notes) <= sec[0] && end(PACK.fx) <= sec[1]); assert.ok((sec[0] + sec[1]) * 48000 * 4 < 25e6, "decoded sound under 25 MB");
  for (const t of [PACK.notes, PACK.fx]) { let at = .15; for (const x of Object.values(t)) { assert.ok(x[0] >= at, "recordings overlap"); at = x[0] + x[1]; } } for (const x of Object.values(PACK.notes)) if (x[4]) assert.ok(x[3] > .5 && x[4] > x[3] + 1 && x[4] <= x[1], "loop");
  const c = readFileSync(new URL("CREDITS.txt", DIR), "utf8"); for (const k of [...Object.keys(PACK.notes), ...Object.keys(PACK.fx)]) assert.ok(c.includes(`(${k})`), k + " is not credited"); assert.match(c, /CC0 1\.0 Universal/); assert.match(c, /raw\.githubusercontent\.com\/sgossner\/VSCO-2-CE\/master\/LICENSE/);
});

test("without a browser every call is harmless", async () => {
  assert.equal(sound.is(), false); assert.equal(sound.fx("tap"), false); sound.mood({worry: 2, age: 9}); sound.scene("week"); sound.scene("nonsense"); sound.end(true); assert.equal(sound.volume("music"), .7); assert.equal(sound.volume("music", 2), 1); assert.equal(sound.volume("fx"), .9); assert.equal(sound.volume("nonsense", 1), 0); assert.equal(await sound.on(), false); assert.equal(sound.is(), true); sound.off(); assert.equal(sound.is(), false);
});
