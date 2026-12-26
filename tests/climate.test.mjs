// Tests of the Earth of the game: the climate model FaIR written again for the browser (climate.js), the Earth of a game (earth.js), the sea and its storm floods (storms.js, sea.js). Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as C from "../assets/js/game/climate.js";
import * as E from "../assets/js/game/engine.js";
import {replay, join} from "../assets/js/game/code.js";
import {fairDifference, stopped, sets} from "./climate-checks.mjs";
import {STORMS, FOOT, field, RISE, rise} from "../assets/js/game/storms.js";
const read = p => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));
globalThis.fetch = async u => ({ok: true, json: async () => read(u)});
const X = await import("../assets/js/game/earth.js"), W = await import("../assets/js/game/sea.js");
await X.load();

test("the climate model gives the numbers of the Python package fair 2.2.5", () => {
  const d = fairDifference();
  assert.ok(d.t < 3e-4 && d.up < 3e-4, `°C ${d.t}, W/m2 ${d.up}`);
  assert.ok(d.ppm < .01 && d.ch4 < .003 && d.n2o < .003, `ppm ${d.ppm}, ppb ${d.ch4}, ${d.n2o}`);
});
test("a path in two pieces is the same as in one", () => {
  const S = sets(), n = 120, e = {co2: Array.from({length: n}, (_, i) => i / 3), ch4: Array(n).fill(200), n2o: Array(n).fill(6), f: Array(n).fill(300)}, cut = (a, b) => Object.fromEntries(Object.entries(e).map(([k, v]) => [k, v.slice(a, b)]));
  for (const p of S.slice(0, 20)) { const a = C.run(p, e), b = C.run(p, cut(0, 70)), c = C.run(p, cut(70, n), b.end); for (const q of ["t", "ppm", "ch4", "n2o", "up"]) for (let i = 0; i < 50; i++) assert.ok(Math.abs(a[q][70 + i] - c[q][i]) < 1e-4 * Math.max(1, a[q][70 + i])); }
});
test("nothing changes when nobody gives off more than before 1750", () => {
  const n = 200, e = {co2: Array(n).fill(0), ch4: Array(n).fill(26.62406681), n2o: Array(n).fill(.999096312), f: Array(n).fill(0)};
  for (const p of sets().slice(0, 50)) assert.ok(Math.abs(C.run(p, e).t[n - 1]) < 1e-3);
});
test("when CO2 stops, the warming stops: inside the range of 18 models", () => {
  const z = stopped();
  assert.ok(z.mean > -.36 && z.mean < .29, z.mean);                       // MacDougall et al. 2020: -0.36 to 0.29 °C after 50 years
  assert.ok(z.tcre[1] > .27 && z.tcre[1] < .63, z.tcre[1]);               // IPCC 2021: likely 0.27 to 0.63 °C for 1000 billion tonnes of CO2
});
test("the Earth of a game: from the gases of each person, with the range around the number of the game", () => {
  const stars = read("./data/game-stars.json"), games = [X.danes(), join([])]; assert.ok(stars);
  for (const text of games) {
    const L = X.folk(text), P = X.past(L), b = X.bands(P), n = 200;
    assert.equal(b.t[1].length, n); for (let i = 0; i < n; i++) assert.ok(b.t[0][i] <= b.t[1][i] && b.t[1][i] <= b.t[2][i]);
  }
  const s = replay(X.danes()), P = X.past(X.folk(X.danes())), b = X.bands(P);
  assert.equal(X.folk(X.danes()).length, E.N);
  assert.ok(s.deg > b.t[0][199] && s.deg < b.t[2][199], `${s.deg} in ${b.t[0][199]} to ${b.t[2][199]}`);
  // the world of 1850 is that of the real history: the CO2 in the air of 1850 as it was measured in ice, within 3 ppm
  assert.ok(Math.abs(b.ppm[1][0] - X.real().ppm[0]) < 3);
});
test("after 2050 the player decides: going on is warmer than stopping, taking CO2 back is cooler", () => {
  const P = X.past(X.folk(X.danes())), mid = a => X.ends(X.after(P, a)).sort((x, y) => x - y)[250], on = mid({co2: P.last.co2, rest: 1}), stop = mid({co2: 0, rest: 0}), back = mid({co2: -10, rest: 0});
  assert.ok(on > stop && stop > back, [on, stop, back].join());
});
test("colours of the warming: blue when it is colder, red when it is warmer, without steps", () => {
  const c = X.shade(-1), w = X.shade(3); assert.ok(c[2] > c[0] && w[0] > w[2]);
  for (let t = -1; t < 6; t += .01) { const a = X.shade(t), b = X.shade(t + .01); for (let i = 0; i < 3; i++) assert.ok(Math.abs(a[i] - b[i]) <= 4); }
});
test("the seven futures: low, middle and high in order, and the names are known", () => {
  const F = X.futures(); assert.equal(F.length, 7);
  for (const f of F) assert.ok(f.end[0] < f.end[1] && f.end[1] < f.end[2] && f.t.length === 9 && f.ppm > 300, f.id);
  assert.match(X.page("real", "", true), /seven futures/);
});
test("the sea in 2100 follows the table of the IPCC", () => {
  RISE.deg.forEach((d, i) => assert.deepEqual(rise(d).map(x => +x.toFixed(3)), RISE.m[i]));
  assert.deepEqual(rise(0), rise(1.5)); assert.deepEqual(rise(9), rise(5));
  for (let d = 1.5; d < 5; d += .1) assert.ok(rise(d + .1)[1] > rise(d)[1]);
});
test("land under water: more with every step, never more than the land, and the marks have their sources", async () => {
  const T = await W.table(); assert.equal(T.wet.length, 13);
  T.wet.forEach((r, a) => { for (let i = 1; i < r.length; i++) assert.ok(r[i] >= r[i - 1]); assert.ok(r.at(-1) <= T.area[a]); });
  assert.equal(W.wet(T, 0), 0); assert.ok(W.wet(T, 2) > W.wet(T, 1)); assert.ok(Math.abs(W.wet(T, 1.125) - (W.wet(T, 1) + W.wet(T, 1.25)) / 2) < 1e-6);
  for (const m of W.MARKS) { assert.ok(m.to >= m.at); assert.match(m.s[1], /^https:/); }
});
test("the storm floods: heights and places", () => {
  const at = (y, n) => STORMS.find(s => s.y === y).at.find(x => x[0] === n);
  assert.ok(Math.abs(at(1872, "Sønderborg")[3] - 10 * FOOT) < .006); assert.equal(at(2023, "Aabenraa")[3], 2.16);
  for (const s of STORMS) { assert.ok(s.s.length); for (const x of s.s) assert.match(x[1], /^https:/); const f = field(s, 64, 62), top = Math.max(...s.at.map(x => x[3])); assert.ok(Math.max(...f) <= top + 1e-6 && Math.max(...f) > .8 * top && Math.min(...f) >= 0); }
});
