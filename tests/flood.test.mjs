// Tests of "Defend the coast" (assets/js/game/flood.js): the earth of a dike, the rhythm of the water, the crews, and that everybody can win on the sea of that day. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import * as F from "../assets/js/game/flood.js";
import {STORMS} from "../assets/js/game/storms.js";
import * as Q from "../assets/js/game/quest.js";
import * as V from "../assets/js/game/live.js";
import {past} from "../assets/js/game/begin.js";
import * as E from "../assets/js/game/engine.js";
import {era, KINDS} from "../assets/js/game/state.js";
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} is not ${b}`), IDS = Object.keys(F.PLAYS);
// a player who looks every "slow" seconds and sends a crew to the place with the least room where nobody works
function play(id, sea, slow = .7) { const f = F.createFlood(id, {sea}); let next = 0, t = 0; while (!f.over) { if (t >= next) { next = t + slow; let b = -1, m = 1e9; f.P.forEach((x, i) => { const r = x.dike - x.water; if (!x.lost && !f.at(i) && r < m) { m = r; b = i; } }); if (b >= 0) f.send(b); } f.tick(1 / 30); t += 1 / 30; } return f; }

test("the earth of a dike: the dikes of Lolland, and four times the earth for twice the height", () => {
  near(F.earth(F.LOLLAND.high) * F.LOLLAND.km * 1000, F.LOLLAND.m3, 1); near(F.earth(3), 4 * F.earth(1.5)); for (const h of [.5, 1, 2.51, 4]) near(F.tall(F.earth(h)), h);
});
test("the rhythm of the water: from nothing to its highest point, and then it falls", () => {
  near(F.swell(0), 0); near(F.swell(.05), 0); near(F.swell(.84), 1); near(F.swell(.93), 1); near(F.swell(1), .55);
  for (let u = .1; u < .84; u += .01) assert.ok(F.swell(u + .01) >= F.swell(u));
});
test("the places are those of the storm, with the heights that were measured", () => {
  for (const id of IDS) { const p = F.PLAYS[id], s = STORMS.find(x => x.id === id); assert.ok(p.s.length >= 2); for (const x of p.s) assert.match(x[1], /^https:/); assert.equal(p.w[0][0], 0); for (let i = 1; i < p.w.length; i++) assert.ok(p.w[i][0] > p.w[i - 1][0]);
    F.createFlood(id).P.forEach((x, i) => { const g = s.at.find(y => y[0] === p.at[i][0]); assert.ok(g, p.at[i][0]); near(x.top, g[3]); assert.ok(x.start < x.top, `${x.n} would hold by itself`); }); }
});
test("a crew runs half a second, comes from the safest dike, and cannot save what is lost", () => {
  const f = F.createFlood("1872"), n = f.C.length; for (let i = 0; i < n; i++) f.send(i); assert.equal(f.C.filter(c => c.at < 0).length, 0);
  f.tick(.4); near(f.moved, 0); f.tick(.6); near(f.moved, n * f.p.rate * .5, 1e-9);
  const safe = [0, 1, 2].sort((a, b) => f.room(b) - f.room(a))[0], c = f.send(5); assert.equal(c.from, safe); assert.equal(f.C.length, n); assert.equal(f.at(5), 1); assert.equal(f.at(safe), 0);
  while (!f.over && !f.P.some(x => x.lost)) f.tick(.1); const k = f.P.findIndex(x => x.lost); assert.ok(k >= 0); assert.equal(f.send(k), null); assert.equal(f.at(k), 0);
});
test("no more earth than the crews can move", () => { for (const id of IDS) { const f = play(id, 0), p = f.p; assert.ok(f.moved > 0 && f.moved <= p.crews * p.rate * p.sec); } });
test("without crews every coast is lost, as it was in those days", () => { for (const id of IDS) { const f = F.createFlood(id); while (!f.over) f.tick(.1); assert.equal(f.held, 0); assert.equal(f.stars, 0); } });
test("everybody can hold the coast on the sea of that day, and nobody holds all of it on the sea of 2100", () => {
  for (const id of IDS) { for (const slow of [.5, .8, 1.1]) assert.equal(play(id, 0, slow).stars, 3, `${id} every ${slow} s`); for (const [, m] of F.LATER.sea) { const f = play(id, m, .5); assert.ok(f.held < f.P.length, `${id} +${m}`); assert.ok(f.need > F.createFlood(id).need * 1.3); } }
});
test("stars: all places, all but one, half of them", () => { assert.deepEqual([7, 6, 5, 4, 3, 0].map(h => F.starsOf(h, 7)), [3, 2, 1, 1, 0, 0]); assert.deepEqual([4, 3, 2, 1].map(h => F.starsOf(h, 4)), [3, 2, 1, 0]); });
test("the water comes on the map only where a dike has broken", () => {
  for (const id of IDS) { const w = F.waters(id), n = F.PLAYS[id].at.length, none = Math.max(...w(Array(n).fill(0), 1)), all = Math.max(...w(Array(n).fill(1), 1)), top = Math.max(...F.createFlood(id).P.map(x => x.top)); near(none, 0); assert.ok(all > .8 * top); const one = w([1, ...Array(n - 1).fill(0)], 1).slice(), sum = one.reduce((a, b) => a + b, 0), full = w(Array(n).fill(1), 1).reduce((a, b) => a + b, 0); assert.ok(sum > 0 && sum < .6 * full, id); }
});
test("both floods stand in the list of the missions", () => { const h = Q.list(null); for (const id of IDS) assert.match(h, new RegExp(`data-do="flood" data-v="${id}"`)); assert.match(h, /Defend the coast/); });
test("in the game by the clock the works of a flooded town wait half a year, and only they", () => {
  const ends = flooded => { const done = {}, L = V.createLive({S: past(17).s, habit: 0, age: era, on: (e, d) => { if (e === "done") done[d.j.a] = L.year; }}); L.change(P => { for (const a of [1, 6]) P.n[KINDS.indexOf("wind") * E.A + a] = 40; }); L.tick(1);
    const n = L.halt(flooded, .5); L.tick(8.9); return {n, done}; };
  const a = ends([]), b = ends([1]); assert.equal(a.n, 0); assert.equal(b.n, 1); assert.ok(a.done[1] && a.done[6]); near(b.done[1] - a.done[1], .5, .11); near(b.done[6], a.done[6], 1e-9);
});
