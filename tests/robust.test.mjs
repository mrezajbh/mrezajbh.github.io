// Tests of the findings from the ten worlds (assets/data/game-robust.json, shown on game-lessons.html). Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {WORLDS} from "../assets/js/game/worlds.js";
import {EVENTS, year} from "../assets/js/game/trials.js";

const read = f => JSON.parse(fs.readFileSync(new URL("../assets/data/" + f, import.meta.url))), J = read("game-robust.json"), near = (a, b, d) => Math.abs(a - b) <= d;
const same = (x, w) => { const r = E.result(C.replay(x.g)); assert.equal(C.split(x.g).world, w); assert.ok(near(r.deg, x.deg, 6e-5) && near(r.wel, x.wel, 6e-5) && near(r.net, x.net, 6e-3), `${WORLDS[w].id}: ${r.deg} ${x.deg}`); assert.equal(r.cities, x.towns); return r; };
// the first 17 decades of a game that starts in 2020 are those of the real Denmark
const real = WORLDS.map((_, w) => { let s = E.start(w); const T = []; while (s.t < E.N) { const P = L.history(s); T.push(C.encodeTurn(s, P, true)); s = E.step(s, P); } return {T, deg: E.result(s).deg}; });

test("the findings from the ten worlds: every game on the page is a real game in its own world", () => {
  assert.deepEqual(J.ids, WORLDS.map(w => w.id)); assert.equal(J.v, C.VERSION); J.real.forEach((x, w) => assert.ok(near(x.deg, real[w].deg, 6e-5)));
  for (const mode of ["late"]) for (const list of [J[mode].worlds, J[mode].one.plans]) { assert.equal(list.length, 10); list.forEach((x, w) => { same(x, w); assert.equal(x.towns, 13); assert.ok(x.wel >= .985, `${mode} ${WORLDS[w].id} ${x.wel}`); if (mode === "late") assert.deepEqual(C.split(x.g).turns.slice(0, 17), real[w].T.slice(0, 17), "until 2020 the choices of the real Denmark"); }); }
});
test("one plan for ten worlds: nowhere better than the best plan of that world, and everywhere far better than the real choices", () => {
  for (const mode of ["late"]) J[mode].one.plans.forEach((x, w) => { assert.ok(x.deg >= J[mode].worlds[w].deg - 5e-3, `${mode} ${WORLDS[w].id}`); assert.ok(x.deg < real[w].deg - .4, `${mode} ${WORLDS[w].id}`); });
});
test("the price of safety: the same game with a reserve, played again in the bad years", () => {
  const S = J.safe, t = C.split(S.g).turns; assert.equal(S.g, read("game-lessons.json").late.best.g);
  let s = E.start(), q = null; for (const x of t) { q = s; s = E.step(s, C.decodeTurn(s, x)); }
  const single = S.pts.find(p => p[2] === 8), all = S.pts.find(p => p[1] === 256), cost = st => st.last.ask / 10 / st.last.pop, cut = 1 << EVENTS.findIndex(e => e.id === "cut");
  assert.ok(single[0] < all[0]); S.pts.forEach((p, k) => k && assert.ok(p[1] >= S.pts[k - 1][1], "more reserve, no fewer good years"));
  for (const p of [S.pts[0], single, all]) {
    const P = C.decodeTurn(q, t[19]); if (p[0]) L.add(P, L.K[S.kind], L.ALL, p[0], 19, L.people(19)); const T = E.step(q, P), r = E.result(T);
    assert.ok(near(r.deg, p[4], 6e-5) && near(cost(T) - cost(s), p[3], .06), `${p[0]} GW: ${r.deg} ${cost(T) - cost(s)}`);
    let one = 0; for (let i = 0; i < 8; i++) one += year(q, P, T, 1 << i).holds ? 1 : 0; assert.equal(one, p[2], `${p[0]} GW, the eight things alone`);
    assert.equal(year(q, P, T, 255).holds, p[1] === 256, `${p[0]} GW, all eight at once`); if (!p[0]) assert.ok(near(year(q, P, T, cut).miss, S.cut, 6e-5));
  }
});
