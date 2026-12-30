// Tests of the sounds of level 2 of "One Denmark" (assets/js/game/one/sound.js): eleven effects, the music of the contests and their small pack. No sound card is needed. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, statSync} from "node:fs";
import {composer, createPlayer, sound, RANGE, RANGE2, PACK, PACK2, FX, FX2, LEVEL2} from "../assets/js/game/one/sound.js";

const DIR = new URL("../assets/audio/game-one/", import.meta.url), mod = (a, n) => (a % n + n) % n, GOOD = [0, 3, 4, 7, 8, 9], R = {...RANGE, ...RANGE2};
const NAMES = "r-step r-even r-run r-pop r-burst r-win claim-yes claim-no works goods crown3".split(" ");

// a sound context that plays nothing and writes down which recording starts when and at which speed
function deaf() {
  const heard = [], P = v => ({value: v, setValueAtTime(x) { this.value = x; }, setTargetAtTime() {}, exponentialRampToValueAtTime(x) { this.to = x; }, cancelScheduledValues() {}}), N = (x = {}) => ({connect() { return this; }, disconnect() {}, ...x});
  const buffer = sec => { const d = new Float32Array(200); d[100] = .9; return {sampleRate: 1000, duration: sec, getChannelData: () => d}; };
  return {heard, buffer, C: {currentTime: 0, sampleRate: 1000, destination: N(), createGain: () => N({gain: P(1)}), createWaveShaper: () => N(), createBiquadFilter: () => N({frequency: P(0), gain: P(0)}), createConvolver: () => N(), createStereoPanner: () => N({pan: P(0)}), createBuffer: (c, n, r) => ({getChannelData: () => new Float32Array(n), sampleRate: r}),
    createBufferSource: () => { const s = N({playbackRate: P(1), start(t, at) { heard.push({t, at, rate: s.playbackRate.value, to: s.playbackRate.to, buffer: s.buffer}); }, stop() {}}); return s; }}};
}
const tables = [...Object.entries(PACK.notes), ...Object.entries(PACK2.notes)];
// what an effect plays: instrument and note, or the name of the noise
function listen(name, opt, {chord = 0, mode = 1, key = 41, pack = true} = {}) {
  const d = deaf(), a = d.buffer(101), b = d.buffer(6), c = d.buffer(20), p = createPlayer(d.C, a, b); if (pack) p.more(c); p.bar({notes: [], chord, mode, key}, 0); const ok = p.fx(name, opt, .1), at = (l, x) => l.find(([, y]) => Math.abs(y[0] - x.at) < .002);
  return {ok, l: d.heard.map(x => { const [n, y] = x.buffer === b ? at(Object.entries(PACK.fx), x) : x.buffer === c ? at([...Object.entries(PACK2.notes), ...Object.entries(PACK2.fx)], x) : at(Object.entries(PACK.notes), x), note = tables.some(z => z[0] === n); return {t: x.t, n: note ? n.split("_")[0] : n, m: note ? y[2] + 12 * Math.log2(x.rate) : null, by: x.to ? x.to / x.rate : 1}; })};
}

test("eleven names, apart from those of level 1, each short and made of recordings that exist", () => {
  assert.deepEqual(Object.keys(FX2).sort(), [...NAMES].sort()); for (const n of NAMES) { assert.ok(!FX[n], n); assert.ok(LEVEL2[n] > .05 && LEVEL2[n] < 1.6, n); assert.ok(FX2[n].length > 0 && FX2[n].length <= 10); let end = 0; for (const x of FX2[n]) { const i = x[0] === "rise" ? x[6] : x[0], q = PACK.fx[i] || PACK2.fx[i]; assert.ok(q || R[i], `${n}: ${i}`); end = Math.max(end, q ? x[1] + q[1] : x[2] + x[4]); } assert.ok(end < 1.9, `${n}: ${end} s`); }
});

test("in every key, scale and chord the notes lie in the range of their instrument, and a figure keeps its direction", () => {
  for (const key of [43, 38, 41, 45, 36]) for (let mode = 0; mode < 6; mode++) for (let chord = 0; chord < 7; chord++) for (const pack of [true, false]) for (const n of NAMES) { const {ok, l} = listen(n, {}, {chord, mode, key, pack}); assert.ok(ok, n); assert.ok(l.length > 0, `${n} is silent`); for (const x of l) if (x.m !== null) assert.ok(x.m > R[x.n][0] - .2 && x.m < R[x.n][1] + .2, `${n}: ${x.n} ${x.m}`);
    if (pack) for (const [who, up] of {"r-even": [["tink", 1], ["harp", 1]], "r-win": [["harp", 1]], "claim-yes": [["marimba", 1]], "claim-no": [["marimba", -1]], goods: [["harp", 1]], crown3: [["tink", 1], ["harp", 1]]}[n] || []) { const m = l.filter(x => x.n === who).sort((a, b) => a.t - b.t).map(x => x.m); assert.ok(m.length > 1); for (let i = 1; i < m.length; i++) assert.ok((m[i] - m[i - 1]) * up > .5, `${n} ${who} ${m}`); } }
});

test("r-step climbs with every step of its pitch from 0 to 14; r-run rises; the reaction chooses the noise of the run", () => {
  for (const key of [43, 38, 41, 45, 36]) for (let mode = 0; mode < 6; mode++) for (let chord = 0; chord < 7; chord++) { let old = 0; for (let pitch = 0; pitch < 15; pitch++) { const m = listen("r-step", {pitch}, {chord, mode, key}).l.find(x => x.n === "tink").m; assert.ok(m > old + .5, `${pitch}: ${m} after ${old}`); old = m; } }
  const noise = id => listen("r-run", {id}).l.find(x => x.m === null).n; for (const [id, n] of Object.entries({water: "bubbles", cell: "bubbles", ammonia: "flow", gas: "flow", methanol: "flow", arc: "crackle", plasma: "crackle"})) assert.equal(noise(id), n); assert.equal(noise(undefined), "bubbles"); assert.ok(listen("r-run").l.filter(x => x.m !== null).every(x => x.by > 1.4));
});

test("names and options that make no sense do nothing and throw nothing", () => {
  for (const n of ["nonsense", "constructor", "toString", "", undefined, null, {}, 7]) assert.equal(listen(n, {}).ok, false); for (const o of [null, undefined, {pitch: NaN}, {gain: "x", pan: null}, {id: "constructor"}, {id: 5, pitch: 1e9}]) for (const n of NAMES) assert.equal(listen(n, o).ok, true, n);
  assert.equal(sound.play("r-win"), false); assert.equal(sound.play("nonsense", null), false); sound.stop("r-run"); sound.stop(); sound.level(2); sound.music("lab"); assert.equal(sound.state.scene, "lab"); sound.music("nonsense"); assert.equal(sound.state.scene, "lab"); sound.music(); assert.equal(sound.state.scene, "play"); sound.scene("race"); assert.equal(sound.state.scene, "lab"); sound.scene("play");
});

test("the music of the contests: calm, in range, at most four voices, consonant on strong beats, no bar twice running", () => {
  let small = 0, steps = 0, again = 0, all = 0; for (let age = 0; age < 5; age++) for (const [worry, pace] of [[0, .2], [.35, .5], [.95, .9]]) for (const seed of [3, 1234567]) { const c = composer(seed); c.mood({age, worry, pace}); for (let i = 0; i < 3; i++) c.next(); c.scene("lab"); const l = Array.from({length: 96}, () => c.next()), seen = new Set(); let last = null, before = "", ringing = [];
    for (const [n, b] of l.entries()) { assert.ok(b.len > 3 && b.len < 4); for (const x of b.notes) { assert.ok(x.m >= R[x.i][0] && x.m <= R[x.i][1], `${x.i} ${x.m}`); assert.ok(x.t >= 0 && x.t < b.len && x.d > .1 && x.d < 8 && x.v > 0 && x.v < .4); if (x.r === "pad") assert.ok(GOOD.includes(mod(x.m - b.bass, 12))); } for (const m of b.strong) assert.ok(GOOD.includes(mod(m - b.bass, 12)));
      ringing = ringing.map(x => ({...x, t: x.t - (l[n - 1]?.len || 0)})).filter(x => x.t + x.d > .4).concat(b.notes); const held = ringing.filter(x => x.r === "pad" && x.t < b.len / 2 && x.t + x.d > b.len / 2).length; assert.ok(1 + held + new Set(b.notes.filter(x => x.r === "fig" || x.r === "lead").map(x => x.r)).size <= 4);
      for (const x of b.notes.filter(x => x.r === "lead")) { if (last) { steps++; if (Math.abs(x.m - last) < 5) small++; } last = x.m; } const k = b.notes.map(x => x.i + x.m + "@" + Math.round(x.t * 8)).join(); assert.notEqual(k, before); before = k; if (seen.has(k)) again++; seen.add(k); all++; } }
  assert.ok(small / steps > .75, `small steps ${small / steps}`); assert.ok(again / all < .12, `heard before ${again / all}`);
});

test("the pack: under 350 KB, as long as its table, decoded under 25 MB with the packs of level 1, credited", () => {
  const n = statSync(new URL("mol.mp3", DIR)).size, sec = n * 8 / 64000, l = [...Object.values(PACK2.notes), ...Object.values(PACK2.fx)]; assert.ok(n < 350 * 1024); let at = .15; for (const x of l) { assert.ok(x[0] >= at); at = x[0] + x[1]; } assert.ok(at <= sec); const old = statSync(new URL("notes.mp3", DIR)).size * 8 / 48000 + statSync(new URL("fx.mp3", DIR)).size * 8 / 56000; assert.ok((old + sec) * 48000 * 4 < 25e6);
  for (const x of Object.values(PACK2.notes)) if (x[4]) assert.ok(x[3] > .5 && x[4] > x[3] + 1 && x[4] <= x[1]); for (const [i, [lo, hi]] of Object.entries(RANGE2)) for (let m = lo; m <= hi; m++) assert.ok(Math.min(...Object.entries(PACK2.notes).filter(([k]) => k.startsWith(i)).map(([, x]) => Math.abs(x[2] - m))) <= 5.1, `${i} ${m}`);
  const c = readFileSync(new URL("CREDITS.txt", DIR), "utf8"); for (const k of [...Object.keys(PACK2.notes), ...Object.keys(PACK2.fx)]) assert.match(c, new RegExp(`[(, ]${k}[),]`), k + " is not credited");
});
