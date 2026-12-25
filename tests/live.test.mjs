// Tests of the game by the clock (live.js): the years run, crews build, towns join, and at the end of every ten years there is one plan for the engine. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../assets/js/game/engine.js";
import * as H from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import * as M from "../assets/js/game/marks.js";
import * as B from "../assets/js/game/pieces.js";
import * as V from "../assets/js/game/live.js";
import {start, past} from "../assets/js/game/begin.js";
import {live} from "../assets/js/game/rivals.js";
import {ROLES} from "../assets/js/game/council.js";
import {g, era, ALL, KINDS} from "../assets/js/game/state.js";
import {study} from "../tools/game/learn.mjs";
import {things, STATUE} from "../src/world/things.js";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
const {A, N, NK, TICKS} = E, near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const real = t => { let s = E.start(); while (s.t < t) s = E.step(s, H.history(s)); return s; }, key = s => JSON.stringify([s.deg, s.wel, [...s.clock], [...s.built], s.last.co2, s.last.ask]);
const dice = n => () => (n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((n ^ n >>> 13) >>> 0) / 2 ** 32);

// a player who gives orders by chance, with the cards of the build bar, as the page does it
function game(m, {seed = 1, orders = .25, habit = 1, until = N, open = null, see = () => {}} = {}) {
  const rnd = dice(seed), pick = L => L[Math.floor(rnd() * L.length)], T = [], marks = {};
  const L = V.createLive({...(open || start(m)), home: m.home, habit, age: era, on: (e, d) => {
    if (e === "turn") { const R = d.S.last; T.push(d.text); assert.ok(R.cost.build + R.cost.insulation <= R.purse * (1 + 1e-9), `${d.S.t}: built for ${R.cost.build} of ${R.purse}`); reach(R); } else if (e === "done" || e === "join") reach(null); see(e, d, L);
  }});
  function reach(R) { if (L) for (const k of M.reached(M.facts(L.S, L.joined, R ? null : L.stand(), R), marks)) { marks[k] = +L.year.toFixed(1); L.hire(); } }
  while (L.S.t < until) {
    if (rnd() < orders) {
      g.S = L.S; g.P = L.P; g.R = L.all; g.last = L.all.last; g.join = L.joined; g.guest = null;
      const x = rnd(), a = pick(ALL.filter(a => L.joined[a]));
      if (x < .15) { const b = ALL.filter(L.canJoin); if (b.length) L.join(pick(b)); }
      else if (x < .3) { const c = L.choices(); if (c.length) L.study(pick(c)); }
      else if (x < .4) { const w = L.mends(a); if (w && w.list.length) L.mend(a, pick(w.list).key); }
      else { const p = pick(B.cards(pick(B.TABKEYS.filter(k => k !== "people")))); if (p && !p.from && p.k !== "pio" && B.can(p, a)) L.change(P => B.put(P, p, a), p); }
    }
    L.tick(.1, 9);
    assert.ok(L.crews.length <= C.HANDS && L.count <= A); for (const c of L.crews) assert.ok(L.joined[c.at] || c.job || c.state !== "idle", "a crew stands outside the border");
  }
  return {L, T, marks};
}
const again = (T, s = E.start()) => { for (const x of T) s = E.step(s, C.decodeTurn(s, x)); return s; };

test("without a time a thing stands as the crews make it, and a time counts for the rest of the ten years", () => {
  let a = E.start(), b = E.start(); while (a.t < N) { const P = H.history(a); a = E.step(a, P); b = E.step(b, {...P, at: E.times()}); assert.equal(key(a), key(b), `decade ${a.t - 1}`); }
  const s = real(17), k = KINDS.indexOf("wind"), made = m => { const P = E.plan(s); P.n[k * A] = 300; P.at = E.times(); P.at[k * A] = m; const r = E.step(s, P); return [r.last.power.wind, r]; };
  const none = E.step(s, E.plan(s)).last.power.wind, all = made(0)[0] - none; assert.ok(all > 0);
  for (const m of [0, 6, 30, 48, TICKS]) assert.ok(near((made(m)[0] - none) / all, 1 - m / TICKS, 1e-6), `ready after ${m / 6} years: ${(made(m)[0] - none) / all}`);
  for (const m of [6, 30, TICKS]) assert.equal(E.step(made(m)[1], E.plan(made(m)[1])).last.power.wind, E.step(made(0)[1], E.plan(made(0)[1])).last.power.wind);      // afterwards it stands in every case
});

test("whole games with orders by chance: every ten years are a plan that can be played again, and nothing is built without the money for it", () => {
  for (const [home, from, seed, habit] of [[8, 0, 1, 1], [12, 0, 2, 2], [11, 0, 3, 0], [4, 10, 4, 1], [0, 17, 5, 2]]) {
    const {L, T} = game({home, from}, {seed, habit}), s = again([...past(from).T, ...T]);
    assert.equal(key(s), key(L.S), `from ${1850 + 10 * from}`); assert.equal(T.length, N - from); assert.ok(Number.isFinite(s.deg));
    const text = C.join([...past(from).T, ...T], 0); assert.match(text, /^[A-Za-z0-9_.~-]+$/); assert.ok(text.length <= 9000, `${text.length} characters`); assert.ok(C.isLive(text));
    const {R, games} = study([{id: "1", v: C.VERSION, g: text}]); assert.equal(R.refused, 0); if (R.games) { assert.equal(R.clock, 1); assert.ok(near(games[0].out[0], s.deg, 1e-6)); }
  }
});

test("the network: it grows beside the border and by the room of the age, and the towns outside live as the real Denmark did", () => {
  for (const home of ALL) { const J = V.joinedAt(home); assert.equal(J.length, V.START); assert.equal(J[0], home); assert.equal(new Set(J).size, V.START); }
  for (const a of ALL) for (const b of V.near(a)) assert.ok(V.near(b).includes(a));
  game({home: 7, from: 0}, {seed: 6, orders: .5, until: 9, see: (e, d, L) => {
    if (e === "join") { assert.ok(V.near(d.a).some(b => L.joined[b])); assert.ok(L.count <= V.TOWNS[era(L.S.t, L.now.last.known)]); }
  }});
  let L = V.createLive({S: E.start(), home: 12, habit: 0, age: era}), s = E.start(); while (L.S.t < 4) { const P = H.history(s); L.tick(10 - L.y); s = E.step(s, P); for (const a of ALL) if (!L.joined[a]) for (const k of ["h", "w", "r", "i", "f"]) assert.equal(L.S[k][a], P[k][a], `${k} of town ${a} after ${L.year}`); }
});

test("crews: one for every town, two to five years for a thing, and those of landmarks spread over the towns", () => {
  const L = V.createLive({S: real(17), habit: 0, age: era}); assert.equal(L.crews.length, A); assert.deepEqual(L.crews.map(c => c.at), ALL);
  for (let i = 0; i < 30; i++) L.hire(); assert.equal(L.crews.length, C.HANDS); const n = ALL.map(a => L.crews.filter(c => c.at === a).length); assert.ok(Math.max(...n) - Math.min(...n) <= 1, n.join());
  assert.deepEqual([...new Set(KINDS.map((k, v) => V.years({k: "n", v})))].sort(), [2, 3, 5]); assert.equal(V.years({k: "h", v: 4}), 2);
  const k = KINDS.indexOf("wind"), o = L.change(P => { P.n[k * A + 1] = 40; }); assert.equal(o.jobs.length, 1); let t0 = L.year; while (L.orders.length && L.year < t0 + 9) L.tick(.05); assert.ok(!L.orders.length);
  const j = o.jobs[0]; assert.equal(j.state, "done"); assert.ok(near(j.t1 - j.t0, 2, 1e-6)); L.tick(10 - L.y); assert.equal(E.standing(L.S, k, 1, 17) > E.standing(real(17), k, 1, 17), true);
});

test("ten years without an order of the player are marked, and such a game counts for nobody", () => {
  const {T, L} = game({home: 8, from: 0}, {orders: 0}); assert.ok(T.every(x => x.startsWith("~r")), T.map(x => x.slice(0, 2)).join()); assert.equal(study([{id: "1", v: C.VERSION, g: C.join(T, 0)}]).R.empty, 1);
  assert.ok(L.S.deg > real(N).deg, `who does nothing ends at ${L.S.deg.toFixed(2)} °C`);
  let text = ""; const Q = V.createLive({S: E.start(), age: era, on: (e, d) => { if (e === "turn") text = d.text; }}); Q.join(ALL.find(Q.canJoin)); Q.tick(10); assert.equal(text[0], "r"); Q.tick(10); assert.ok(text.startsWith("~r"));
});

test("a text with a wrong time, or with more work than twenty crews can do, is refused", () => {
  const s = real(17), P = E.plan(s); P.at = E.times(); P.n[7 * A + 3] = 9; P.at[7 * A + 3] = 24; const x = C.encodeTurn(s, P); assert.equal(x[0], "r"); assert.equal((x.length - 1) % 5, 0);
  assert.equal(C.encodeTurn(s, C.decodeTurn(s, x)), x); assert.equal(C.decodeTurn(s, "~" + x).helped, true); assert.throws(() => C.decodeTurn(s, x.slice(0, -1)), /length/); assert.throws(() => C.decodeTurn(s, x.slice(0, -1) + "9"), /time/);
  for (const k of ["h", "w", "r", "i", "f"]) P[k].fill(s[k][0] ? s[k][0] - 1 : 1); P.at.fill(0); assert.throws(() => C.decodeTurn(s, C.encodeTurn(s, P)), /hands/);
});

test("the library learns one technology after the other, one can be used early and one waits for the next ten years", () => {
  assert.equal(V.learn(1), 8); assert.equal(V.learn(A), 3); const E1 = [], L = V.createLive({S: real(14), habit: 0, age: era, on: (e, d) => E1.push([e, d.i])});
  const c = L.choices(false), i = c[0]; assert.ok(L.study(i)); assert.ok(!L.study(99)); L.tick(3.05); assert.deepEqual(E1.find(x => x[0] === "known"), ["known", i]); assert.equal(L.P.pio, i); assert.ok(L.now.last.known[i]);
  const j = L.choices().find(x => !c.includes(x)); if (j !== undefined) { assert.ok(L.study(j)); L.tick(3.05); assert.deepEqual(E1.find(x => x[0] === "held"), ["held", j]); L.tick(10 - L.y); assert.equal(L.P.pio, j); }
});

test("landmarks: what the real Denmark reached, who gets the points, and what stood already", () => {
  const S = []; let s = E.start(); while (s.t < N) { s = E.step(s, H.history(s)); S.push(s); }
  assert.deepEqual(M.real(S), {rail: 1870, one: 1860, light: 1900, grid: 1940, sea: 2010, warm: 2020, walls: 2020, half: 2030}); assert.equal(M.MARKS.length, 14); assert.deepEqual(Object.keys(M.PART).sort(), M.KEYS.slice().sort());
  assert.equal(M.points(7, {rail: 1870}, [{rail: 1870}, {}, {}]), 10); assert.equal(M.points(7, {rail: 1871}, [{rail: 1870}, {}, {}]), 7); assert.equal(M.points(7, {rail: 0}, [{}, {}, {}]), 7); assert.equal(M.points(7, {}, [{rail: 1870}]), 7);
  const all = new Uint8Array(A).fill(1); assert.deepEqual(M.old(real(0), all), []); assert.ok(M.old(real(17), all).includes("sea")); assert.ok(!M.old(real(17), all).includes("zero"));
  const {marks, L} = game({home: 8, from: 0}, {seed: 9, orders: .4}); assert.ok(Object.keys(marks).length >= 1); assert.equal(L.crews.length, Math.min(C.HANDS, L.count + Object.keys(marks).length));
});

test("every landmark has its figure, and the figures spread over the towns of the player", () => {
  const bin = gunzipSync(readFileSync(new URL("../assets/models/denmark-2.bin", import.meta.url))), H = JSON.parse(bin.subarray(4, 4 + bin.readUInt32LE(0)).toString()), have = new Set(Object.keys(H.models)), none = () => {};
  things({make: n => have.add(n), box: none, round: none, tube: none, rod: none, face: none, lean: none, hue: () => 0}); assert.ok(have.has("plinth"));
  assert.deepEqual(Object.keys(STATUE).sort(), M.KEYS.slice().sort()); for (const k in STATUE) for (const [n] of STATUE[k]) assert.ok(have.has(n), `${k}: ${n}`);
  for (const home of ALL) {
    const joined = new Uint8Array(A), J = V.joinedAt(home), spots = {}; for (const a of J) joined[a] = 1;
    const at = M.KEYS.slice(0, 4).map(k => spots[k] = M.spot(spots, joined, home)); assert.equal(at[0], home); assert.deepEqual(at.slice(0, 3).sort(), J.slice().sort()); assert.equal(at[3], home);
    joined.fill(1); for (const k of M.KEYS.slice(4)) spots[k] = M.spot(spots, joined, home); const n = ALL.map(a => Object.values(spots).filter(x => x === a).length); assert.deepEqual([Math.min(...n), Math.max(...n)], [1, 2]);
  }
});

test("a game that was left goes on from the beginning of its ten years", () => {
  let kept = null; const a = game({home: 5, from: 0}, {seed: 11, orders: .5, until: 6, see: (e, d, L) => { if (e === "turn" && d.S.t === 6) kept = null; }}); kept = JSON.parse(JSON.stringify(a.L.save()));
  const b = V.createLive({S: again(a.T), home: 5, towns: kept.towns, marks: kept.marks, library: kept.library, waiting: kept.waiting, habit: 1, age: era});
  assert.equal(b.count, a.L.count); assert.equal(b.crews.length, a.L.crews.length); assert.deepEqual([...b.joined], [...a.L.joined]); assert.equal(key(b.S), key(a.L.S)); assert.equal(b.library.pio, a.L.library.pio); assert.equal(b.library.i, a.L.library.i);
  const jobs = L => L.orders.flatMap(o => o.jobs).filter(j => j.p.k !== "join" && j.state !== "work").map(j => [j.p.id, j.a, j.n || 0].join()).sort(); assert.deepEqual(jobs(b), jobs(a.L)); b.tick(10 - b.y, 9); assert.equal(b.S.t, 7);
});

test("the three agents play the same game: valid plans, stars and landmarks", () => {
  for (const who of ROLES) {
    const m = {who, home: 8, from: 18, id: 7}; let s = past(18).s, n = 0;
    for (let t = 18; t < N; t++) { const f = live(m); let r; do r = f.next(); while (!r.done); const x = r.value; assert.equal(x.t, t + 1); s = E.step(s, C.decodeTurn(s, x.text)); assert.ok(near(x.deg, s.deg)); assert.ok(x.stars >= n && x.stars <= n + 3); n = x.stars; assert.equal(x.towns, A); for (const k in x.marks) assert.ok(M.KEYS.includes(k)); }
    const f = live(m); assert.equal(f.next().value, null);
  }
});
