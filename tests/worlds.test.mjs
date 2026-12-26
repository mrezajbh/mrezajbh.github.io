// Tests of the fourteen worlds, the stress test and "Can Denmark save itself?" of the game "Mill to Molecule". Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {G} from "../assets/js/game/data.js";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {WORLDS, WID, CALM, LEARN, PACE, LESS, CHILL} from "../assets/js/game/worlds.js";
import {EVENTS, YEARS, mix, sum, year, years} from "../assets/js/game/trials.js";
import {GROUPS, FUTURES, warm} from "../assets/js/game/follow.js";
import {options, letterOf} from "../assets/js/game/story.js";
import {make, keep} from "../assets/js/game/council.js";
import {study} from "../tools/game/learn.mjs";
const {N} = E, T0 = 12, near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const J = JSON.parse(fs.readFileSync(new URL("../assets/data/game-worlds.json", import.meta.url), "utf8")).worlds;
const real = w => { let s = E.start(w), S, P; const X = []; while (s.t < N) { S = s; P = L.history(s); X.push(C.encodeTurn(s, P, true)); s = E.step(s, P); } return {s, S, P, text: C.join(X, w)}; };
const first = real(0), all = WORLDS.map((_, w) => w ? real(w) : first);
const within = (w, f) => { E.enter(w); try { return f(); } finally { E.enter(0); } }, tech = id => E.TECH.find(x => x[0] === id);

test("a visit to another world leaves the plain one as it was", () => {
  const again = real(0); assert.equal(again.s.deg, first.s.deg); assert.equal(again.text, first.text); assert.deepEqual(again.s.log, first.s.log);
  assert.equal(new Set(WORLDS.map(w => w.id)).size, 14); assert.equal(WORLDS[0].id, "real");
});
test("each world changes what its rule says, and nothing before the 1970s where the rule says so", () => {
  const P = structuredClone(G.price), pop = G.pop.slice(), sea = structuredClone(G.plant.sea), wind = structuredClone(G.plant.wind), when = Object.fromEntries(E.TECH.map(x => [x[0], [x[1], x[2]]]));
  within(WID.cheap, () => { for (const k of ["coal", "oil", "gas"]) for (let t = 0; t < N; t++) if (t < T0) assert.equal(G.price[k][t], P[k][t]); else assert.ok(G.price[k][t] <= Math.min(...P[k].slice(0, T0)) + 1e-12); });
  within(WID.dear, () => { for (const k of ["coal", "oil", "gas"]) for (let t = T0; t < N; t++) assert.equal(G.price[k][t], Math.max(...P[k].slice(T0, t + 1))); });
  for (const [id, d] of [["fast", 1], ["slow", -1]]) within(WID[id], () => {
    for (const x of E.TECH) for (const i of [0, 1]) assert.equal(x[i + 1], when[x[0]][i] - (when[x[0]][i] >= T0 ? d : 0), x[0]);
    for (let t = 0; t < N; t++) assert.equal(G.plant.sea.cap[t], sea.cap[t < T0 ? t : Math.min(N - 1, t + d)]);
  });
  within(WID.alone, () => { for (const id of ["cable", "hvdc"]) assert.ok(tech(id)[1] >= N && tech(id)[2] >= N); });
  within(WID.noatom, () => assert.ok(tech("nuclear")[1] >= N));
  within(WID.calm, () => { for (const [k, v] of [["sea", sea], ["wind", wind]]) for (let t = 0; t < N; t++) assert.ok(near(G.plant[k].flh[t], v.flh[t] * CALM)); });
  within(WID.full, () => { assert.equal(G.pop[0], pop[0]); assert.ok(near(G.pop[19], 9.4, .01)); });
  assert.deepEqual(G.price, P); assert.deepEqual(G.pop, pop); assert.deepEqual(Object.fromEntries(E.TECH.map(x => [x[0], [x[1], x[2]]])), when);
  // what cannot be built is not there: no reactor, no cable abroad, nothing stored
  for (const {S, s} of [all[WID.noatom]]) assert.ok(!S.last.power.nuclear); for (const R of [all[WID.alone].s.last]) assert.ok(!R.power.imp && !R.power.exp);
});
test("the four worlds of the papers leave the past alone and change what their paper says", () => {
  const K = L.K, until = (w, t) => { let s = E.start(w); while (s.t < t) s = E.step(s, L.history(s)); return s; }, build = (s, k, gw) => { const c = E.copy(s); c.built[(k * E.A + 4) * N + s.t] += gw; return c; };
  for (const id of ["learn", "limit", "enough", "amoc"]) { const w = WID[id], a = until(0, 17), b = until(w, 17); for (const k of ["deg", "wel", "clock"]) assert.deepEqual(b[k], a[k], `${id}.${k} until 2020`); assert.deepEqual(b.last.power, a.last.power, id); }
  // learning by doing: twice as much in the world, and the next one costs the part that the paper measured, for each of the four; without more of it nothing gets cheaper
  within(WID.learn, () => { const s = until(WID.learn, 17), folk = G.pop[17];
    for (const [k, id] of [["sun", "sun"], ["wind", "wind"], ["battery", "battery"], ["electro", "electro"]]) { const x = E.lesson(K[k], 17), m = E.made(x, s, 17), two = build(s, K[k], m * folk / 1000 / x.h); assert.ok(near(E.made(x, two, 17), 2 * m, 1e-9), k); assert.ok(near(E.cheaper(K[k], 17, two) / E.cheaper(K[k], 17, s), LEARN[id].left, 1e-9), k); assert.ok(E.price(K[k], 17, 1, 4, two) < E.price(K[k], 17, 1, 4, s)); }
    assert.equal(E.lesson(K.coal, 17), null); assert.equal(E.lesson(K.sun, 16), null); assert.ok(near(E.price(K.sun, 19, 1, 4), E.price(K.sun, 17, 1, 4), 1e-9), "the table stands still from the 2020s on"); });
  // the speed limit: a plan with far more than the fastest country ever built ends at that speed, and what was planned within it is built in full
  within(WID.limit, () => { const s = until(WID.limit, 17), o = E.quick(s), all = P => { const r = E.step(s, P); return [r, k => { let w = 0; for (let a = 0; a < E.A; a++) w += (E.standing(r, k, a, 17) - E.standing(s, k, a, 17)) * E.gives(k, a, 17); return w; }]; };
    assert.ok(near(o.all.wind, 10 * PACE.wind * s.last.el, .02) && near(o.all.sun, 10 * PACE.sun * s.last.el, .02), `${JSON.stringify(o.all)} at ${s.last.el} TWh`);
    const P = E.plan(s); for (let a = 0; a < E.A; a++) { P.n[K.wind * E.A + a] = 40; P.n[K.sun * E.A + a] = 40; } const [r, got] = all(P); assert.ok(got(K.wind) <= o.wind * (1 + 1e-9) && got(K.wind) > .9 * o.wind, `${got(K.wind)} of ${o.wind}`); assert.ok(got(K.sun) <= o.sun * (1 + 1e-9) && got(K.sun) > .9 * o.sun); assert.ok(r.last.wel > .9);
    const Q = E.plan(s); Q.n[K.sun * E.A + 4] = 1; const [, few] = all(Q); assert.ok(near(few(K.sun), E.unitOf(K.sun, 4, 17) * E.gives(K.sun, 4, 17), 1e-6)); });
  // enough: from the 2020s on people drive, fly, wash and light less and take the train more; what they build is their own choice
  within(WID.enough, () => { for (const k of ["road", "fly", "heat", "light", "ships"]) for (let t = 0; t < N; t++) assert.ok(t < 17 ? G.less[k][t] === 1 : G.less[k][t] < 1 && G.less[k][t] > .4, `${k} ${t}`); assert.equal(G.less.rail[19], LESS.rail[2]); assert.ok(near(G.less.fly[19], LESS.fly[2])); assert.ok(until(WID.enough, 20).last.el < first.s.last.el - 1.5); });
  // the current: from the 2030s on the winters need more heat, the summers none
  within(WID.amoc, () => { assert.equal(G.chill.t0, 18); assert.ok(near(G.chill.x, 1 + (G.chill.winter * 90 + G.chill.between * 183) / 365, 1e-9)); assert.ok(near(G.chill.winter, 365 * CHILL.part / CHILL.days * (CHILL.winter[0] - CHILL.winter[1]), 1e-9)); const a = until(0, 19), b = until(WID.amoc, 19); assert.ok(b.last.co2.net > a.last.co2.net + 3 && b.last.el > a.last.el + 1); });
  for (const k of ["learn", "pace", "less", "chill"]) assert.ok(!G[k], k + " is gone in the plain world");
});
test("a game is saved with its world and is played again there", () => {
  all.forEach(({s, text}, w) => { assert.equal(C.split(text).world, w); assert.equal(text.startsWith(w ? `v2w${w}.` : "v2."), true); const r = C.replay(text); assert.equal(r.world, w); assert.equal(r.deg, s.deg); assert.equal(r.wel, s.wel); });
  assert.notEqual(all[WID.calm].s.deg, first.s.deg);
});
test("the best game of every world is a real game with the numbers on the page", () => {
  assert.deepEqual(J.map(x => x.id), WORLDS.map(x => x.id));
  J.forEach((x, w) => {
    const r = E.result(C.replay(x.g)); assert.equal(C.split(x.g).world, w); assert.ok(near(r.deg, x.deg, 6e-4) && near(r.wel, x.wel, 1e-4) && near(r.net, x.net, 6e-3), x.id); assert.equal(r.cities, x.towns);
    assert.ok(near(E.result(all[w].s).deg, x.real, 6e-4), "real choices in " + x.id); assert.ok(x.towns === 13 && x.wel >= .99 && x.deg < x.real, "13 towns, a full living standard and less warming in " + x.id);
  });
  for (const w of [0, 5]) { let n = 0; for (const [, r] of years(J[w].g)) n += r.holds; assert.equal(n, J[w].holds, J[w].id); }
});
test("every letter keeps two choices that can be played, in every world", () => {
  WORLDS.forEach((_, w) => { let s = E.start(w);
    while (s.t < N) { const x = letterOf(s), O = options(s), free = O.filter(o => !o.no), n = x.said.split(/\s+/).length, at = `${WORLDS[w].id}, ${E.YEAR(s.t)}s`;
      assert.ok(n >= 50 && n <= 95, `${at}: ${n} words`); assert.ok(free.length >= 2 && O.length <= 4, `${at}: ${free.length} open of ${O.length}`); assert.ok(!/undefined|NaN/.test(x.said + x.opened + x.ask + JSON.stringify(O)), at);
      if (!w) assert.equal(free.length, O.length, "the plain world closes no choice");
      if (s.t % 5 === 4) for (const o of free) { const z = make(s, keep(s), o.fix); assert.ok(Number.isFinite(z.state.last.co2.net), at); if (o.fix.pio !== undefined) assert.equal(z.plan.pio, o.fix.pio, at); }
      s = E.step(s, L.history(s)); } });
  E.enter(0);
});
test("the stress test: a normal year is the decade as it was played, and a bad year changes only the year", () => {
  const {s, S, P, text} = first, plain = sum(s.last), y = m => year(S, P, s, m), of = id => 1 << EVENTS.findIndex(e => e.id === id);
  assert.deepEqual(y(0), plain); assert.equal(YEARS, 256);
  for (const e of EVENTS) assert.ok(Object.keys(e.bad).length === 1 && e.name && e.was && e.says, e.id);
  assert.equal(Object.keys(mix(YEARS - 1)).length, EVENTS.length);
  assert.ok(y(of("cold")).cost > plain.cost && y(of("fuel")).cost > plain.cost && y(of("over")).cost > plain.cost); assert.ok(y(of("cut")).miss > plain.miss); assert.equal(y(of("fuel")).miss, plain.miss); assert.equal(y(of("react")).cost, plain.cost);
  const Y = [...years(text)]; assert.equal(Y.length, YEARS); assert.deepEqual([...new Set(Y.map(x => x[0]))].sort((a, b) => a - b), [...Array(YEARS).keys()]); assert.deepEqual(Y[0], [0, plain]);
  assert.equal(E.step(S, P).deg, s.deg, "the game itself is not touched"); assert.throws(() => [...years(C.join(C.split(text).turns.slice(0, 9)))]);
});
test("who follows: everyone since 1850 gives the warming of the game, and nobody gives the same for every game", () => {
  const every = GROUPS.find(g => g.id === "all") || GROUPS[GROUPS.length - 1], best = C.replay(J[0].g);
  for (const s of [first.s, best]) assert.ok(near(warm(s, 0, every).at50, s.deg, 1e-9), `${warm(s, 0, every).at50} and ${s.deg}`);
  const none = warm(best, 17, null); assert.deepEqual(none, warm(first.s, 17, null)); assert.deepEqual(none, warm(first.s, 0, null));
  let last = none.late; for (const g of GROUPS) { const x = warm(best, 17, g).late; assert.ok(x < last, "the more people follow, the cooler: " + g.name); last = x; }
  for (let i = 1; i < GROUPS.length; i++) for (let t = 0; t < 25; t++) assert.ok(GROUPS[i].people[t] > GROUPS[i - 1].people[t]);
  assert.deepEqual(FUTURES.map(f => f.deg), [1.8, 2.7, 4.4]);
});
test("games of visitors in other worlds are counted apart", () => {
  const L1 = [first.text, all[5].text, J[0].g, all[8].text].map((g, i) => ({id: String(i), v: 2, g: g.replace(/~/g, "")})), {R, games} = study(L1);
  assert.equal(R.refused, 0); assert.equal(R.games, 2); assert.equal(games.length, 2); assert.equal(R.worlds.length, 14); assert.deepEqual(R.worlds.map(x => x.n), [2, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0]); assert.ok(near(R.worlds[5].deg, J[5].real, 1e-3)); assert.ok(near(R.worlds[0].deg, J[0].deg, 1e-3)); assert.equal(R.worlds[1].deg, null);
});
