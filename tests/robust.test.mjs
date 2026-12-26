// Tests of the findings from the ten worlds (assets/data/game-robust.json, shown on game-lessons.html). Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {WORLDS, WID, PACE} from "../assets/js/game/worlds.js";
import {EVENTS, year} from "../assets/js/game/trials.js";

const read = f => JSON.parse(fs.readFileSync(new URL("../assets/data/" + f, import.meta.url))), J = read("game-robust.json"), near = (a, b, d) => Math.abs(a - b) <= d;
const same = (x, w) => { const r = E.result(C.replay(x.g)); assert.equal(C.split(x.g).world, w); assert.ok(near(r.deg, x.deg, 6e-5) && near(r.wel, x.wel, 6e-5) && near(r.net, x.net, 6e-3), `${WORLDS[w].id}: ${r.deg} ${x.deg}`); assert.equal(r.cities, x.towns); return r; };
// the first 17 decades of a game that starts in 2020 are those of the real Denmark
const real = WORLDS.map((_, w) => { let s = E.start(w); const T = []; while (s.t < E.N) { const P = L.history(s); T.push(C.encodeTurn(s, P, true)); s = E.step(s, P); } return {T, deg: E.result(s).deg}; });

test("the findings from the ten worlds: every game on the page is a real game in its own world", () => {
  assert.deepEqual(J.ids, WORLDS.slice(0, 10).map(w => w.id)); assert.equal(J.v, C.VERSION); J.real.forEach((x, w) => assert.ok(near(x.deg, real[w].deg, 6e-5)));
  for (const mode of ["late"]) for (const list of [J[mode].worlds, J[mode].one.plans]) { assert.equal(list.length, 10); list.forEach((x, w) => { same(x, w); assert.equal(x.towns, 13); assert.ok(x.wel >= .985, `${mode} ${WORLDS[w].id} ${x.wel}`); if (mode === "late") assert.deepEqual(C.split(x.g).turns.slice(0, 17), real[w].T.slice(0, 17), "until 2020 the choices of the real Denmark"); }); }
});
test("one plan for ten worlds: nowhere better than the best plan of that world, and everywhere far better than the real choices", () => {
  for (const mode of ["late"]) J[mode].one.plans.forEach((x, w) => { assert.ok(x.deg >= J[mode].worlds[w].deg - 5e-3, `${mode} ${WORLDS[w].id}`); assert.ok(x.deg < real[w].deg - .4, `${mode} ${WORLDS[w].id}`); });
});
test("the same plan in the four worlds from research papers, which came later: it holds in three of them, and under the speed limit power is missing", () => {
  const Q = J.later; assert.deepEqual(Q.ids, WORLDS.filter(w => w.s).map(w => w.id));
  Q.ids.forEach((id, i) => { const w = WID[id], p = Q.plans[i], b = Q.worlds[i], fails = id === "limit"; assert.ok(near(Q.real[i].deg, real[w].deg, 6e-5));
    for (const x of [p, b]) { same(x, w); assert.deepEqual(C.split(x.g).turns.slice(0, 17), real[w].T.slice(0, 17), "until 2020 the choices of the real Denmark"); }
    assert.ok(b.towns === 13 && b.wel >= .99 && b.deg < p.deg && b.deg < real[w].deg - .4, id); assert.equal(p.towns === 13 && p.wel >= .985, !fails, id); if (!fails) assert.ok(p.deg - b.deg < .05, id); });
  // the plan is the one of the ten worlds: in "Learning by doing" exactly the same is ordered in the 2020s as in the plain world
  const ask = g => C.split(g).turns[17]; assert.equal(ask(Q.plans[Q.ids.indexOf("learn")].g), ask(J.late.one.plans[0].g));
  // how fast it builds, as a part of all the power of the decade in each year, and the lowest living standard under the speed limit
  const T = C.split(J.late.one.plans[0].g).turns; let s = E.start(); for (const x of T) { const P = C.decodeTurn(s, x), t = s.t, S = s; s = E.step(s, P); const f = Q.fast.find(y => y.y === E.YEAR(t)); if (!f) continue;
    const o = {wind: 0, sun: 0}; for (const k of E.FAST) for (let a = 0; a < 13; a++) o[E.speeds(k)] += P.n[k * 13 + a] * E.unitOf(k, a, t) * E.gives(k, a, t); for (const k of ["wind", "sun"]) assert.ok(near(o[k], f[k][0], .06) && near(10 * o[k] / s.last.el, f[k][1], .006), `${k}, ${f.y}`); }
  assert.ok(Q.fast[0].wind[1] > 400 * PACE.wind, "several times as fast as the fastest country");
  { const L4 = Q.plans[Q.ids.indexOf("limit")].g; let z = E.start(WID.limit), low = [1, 0]; for (const x of C.split(L4).turns) { const t = z.t; z = E.step(z, C.decodeTurn(z, x)); if (t >= 17 && z.last.wel < low[0]) low = [z.last.wel, E.YEAR(t)]; } assert.ok(near(low[0], Q.low[0], 6e-4) && low[1] === Q.low[1]); }
  E.enter(0);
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
