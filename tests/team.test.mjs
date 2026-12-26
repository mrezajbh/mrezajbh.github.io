// Tests of the team, the moments and the hearts of the game by the clock (team.js, moments.js, live.js). Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync, statSync} from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as H from "../assets/js/game/policy.js";
import * as V from "../assets/js/game/live.js";
import * as B from "../assets/js/game/pieces.js";
import {MOMENTS, BYID} from "../assets/js/game/moments.js";
import {createTeam, walk, need, OPEN, GAIN, WAYS, TALENT} from "../assets/js/game/team.js";
import {ALL, AREA, era, g} from "../assets/js/game/state.js";
const {A} = E, near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b)), dice = n => () => (n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((n ^ n >>> 13) >>> 0) / 2 ** 32);
const real = t => { let s = E.start(); while (s.t < t) s = E.step(s, H.history(s)); return s; }, how = (a, b) => walk(V.far(a, b), 1);

test("every moment is a real event with a year, a town, a source and a picture", () => {
  assert.equal(MOMENTS.length, 42); assert.equal(new Set(MOMENTS.map(m => m.id)).size, 42);
  MOMENTS.forEach((m, i) => {
    assert.equal(BYID[m.id], m); assert.equal(m.i, i); assert.ok(m.y >= 1850 && m.y < 2049, `${m.id}: ${m.y}`); assert.ok(!i || m.y >= MOMENTS[i - 1].y, `${m.id} stands in the wrong place`); assert.ok(AREA[m.a], m.id);
    assert.ok(m.t.length > 5 && m.t.length < 42, m.t); assert.ok(m.x.length > 20 && m.x.length < 230, `${m.id}: ${m.x.length} characters`); assert.match(m.x, /[.]$/);
    assert.ok(m.s.length); for (const [n, u] of m.s) { assert.ok(n.length > 2); assert.match(u, /^https:\/\/[a-z0-9.-]+\//); }
    if (m.y > 2025) assert.ok(m.plan, `${m.id} has not happened yet: it must say that it is a plan`); else assert.ok(!m.plan);
    for (const x of ["avif", "webp"]) { const f = `assets/img/game/moments/${m.id}.${x}`; assert.ok(existsSync(f), f); assert.ok(statSync(f).size < 130e3, `${f} is too heavy`); }
  });
  for (const x of ["avif", "webp"]) assert.ok(existsSync(`assets/img/game/moments/all.${x}`));
  assert.equal(new Set(MOMENTS.map(m => m.a)).size, A);                        // every town calls at least once
  for (let y = 1850; y < 2050; y++) assert.ok(MOMENTS.filter(m => y >= m.y && y < m.y + OPEN).length <= 6, `too many moments in ${y}`);
});

test("a person of the team walks, goes on, and is there when it was said", () => {
  const T = createTeam({home: 8, how}), when = T.when("you", 11, 1850); assert.equal(T.here(8).length, 1); assert.ok(!T.go("you", 8, 1850)); assert.ok(T.go("you", 11, 1850)); assert.equal(T.here(8).length, 0); assert.deepEqual(T.end("you"), {a: 11, y: when});
  assert.deepEqual(T.tick(when - .01), []); assert.ok(T.of("you").f < 1 && T.of("you").f > .9); assert.deepEqual(T.tick(when).map(x => x.a), [11]); assert.equal(T.here(11).length, 1);
  T.go("you", 4, 1860); const first = T.end("you").y, then = T.when("you", 0, 1860); T.go("you", 0, 1860.1); assert.deepEqual(T.end("you"), {a: 0, y: then}); assert.deepEqual(T.tick(first), []); assert.equal(T.of("you").b, 0); assert.equal(T.tick(then + .001)[0].a, 0);   // the first way is finished before the next one begins
  for (const a of ALL) for (const b of ALL) if (a !== b) { const [x, y, z] = [0, 1, 2].map(r => walk(V.far(a, b), r)); assert.ok(x > y && y > z && z >= .25, "better roads are faster"); assert.ok(x < 4, `${AREA[a]} to ${AREA[b]}: ${x} years`); }
});

test("a moment waits for six years, and who has the talent brings twice as much", () => {
  const m = BYID.gas, T = createTeam({home: 8, how}); assert.deepEqual(T.open(1852.9), []); assert.deepEqual(T.open(1853), [m]); assert.ok(!T.open(1853 + OPEN).includes(m)); assert.equal(T.take(BYID.korsor, "learn", 1857), null);      // nobody is there
  assert.deepEqual(T.take(m, "learn", 1854.2), {way: "learn", n: 1, who: "you", gain: GAIN.learn}); assert.deepEqual(T.seen.gas, {y: 1854, w: "you", c: "learn"}); assert.equal(T.take(m, "learn", 1854.3), null); assert.ok(!T.open(1854.3).includes(m));
  for (const [who, way] of Object.entries(TALENT)) { const U = createTeam({home: 8, how}); assert.ok(U.join(who, 8)); assert.equal(U.join(who, 8), null); for (const w of WAYS) assert.equal(U.twice(m, w), w === way ? 2 : 1); assert.equal(U.take(m, way, 1853).gain, 2 * GAIN[way]); assert.equal(U.seen.gas.w, who); if (way === "hearts") assert.equal(U.hearts, 2 * GAIN.hearts); }
  const late = createTeam({home: 11, from: 1990, how}); assert.ok(!late.open(1991).some(x => x.y < 1990)); assert.equal(need(1), 6); assert.ok(need(5) > need(2));
  const S = createTeam({home: 8, how}); S.thank(4); S.join("engineer"); S.take(m, "hearts", 1853); S.go("you", 11, 1853); const U = createTeam({home: 8, how, save: JSON.parse(JSON.stringify(S.save()))}); assert.equal(U.hearts, 4 + GAIN.hearts); assert.deepEqual(U.seen, S.seen); assert.deepEqual(U.list.map(x => [x.id, x.a]), [["you", 11], ["engineer", 8]]);
  assert.ok(!U.spend(99)); assert.ok(U.spend(7)); assert.equal(U.hearts, 0);
});

test("where a person of the team stands, a work takes one year less, and without a team nothing is different", () => {
  const S = real(5), a = 8, L0 = V.createLive({S, home: a, age: era}), L1 = V.createLive({S, home: a, age: era, help: b => b === a}); let some = 0; g.S = L0.S; g.P = L0.P; g.R = L0.all; g.last = L0.all.last; g.join = L0.joined; g.guest = null;
  for (const p of B.TABKEYS.filter(k => k !== "people").flatMap(B.cards)) { if (!p || p.from) continue; const x = L0.years(p, a), y = L1.years(p, a); assert.equal(y, Math.max(1, x - 1), p.k); assert.equal(L1.years(p, 0), L0.years(p, 0)); some++; }
  assert.ok(some > 20);
});

test("what a moment brings moves only what comes later: no money is made, and nothing is built without it", () => {
  for (const seed of [1, 2, 3]) {
    const rnd = dice(seed), pick = l => l[Math.floor(rnd() * l.length)]; let decades = 0, early = 0;
    const L = V.createLive({S: E.start(), home: 8, age: era, on: (e, d) => { if (e === "turn") { const R = d.S.last; decades++; assert.ok(R.cost.build + R.cost.insulation <= R.purse * (1 + 1e-9), `${d.S.t}: ${R.cost.build} of ${R.purse}`); } }});
    while (L.S.t < 9) {
      g.S = L.S; g.P = L.P; g.R = L.all; g.last = L.all.last; g.join = L.joined; g.guest = null;
      if (rnd() < .3) { const a = pick(ALL.filter(a => L.joined[a])), p = pick(B.cards(pick(B.TABKEYS.filter(k => k !== "people")))); if (p && !p.from && p.k !== "pio" && B.can(p, a)) L.change(P => B.put(P, p, a), p); }
      if (rnd() < .02) { const m = L.money, f = L.flow; L.advance(1); early++; if (f > 1e-9) assert.ok(L.money >= m - 1e-9 && L.money <= m + f * 1.0001 + 1e-9, `${m} and ${f} became ${L.money}`); }
      if (rnd() < .02) { const n = L.crews.filter(c => c.state === "work").length; assert.equal(L.rush(), n); L.tick(.001, 9); assert.equal(L.crews.filter(c => c.state === "work" && c.t1 <= L.year - .01).length, 0); }
      L.tick(.1, 9);
    }
    assert.equal(decades, 9); assert.ok(early > 3);
  }
});

test("the library gets ahead, and what waits for the next ten years is kept with the game", () => {
  const L = V.createLive({S: real(3), home: 8, age: era}); const i = L.choices()[0]; assert.ok(L.study(i)); const p = L.library.p; L.boost(GAIN.learn); assert.ok(near(L.library.p, p + GAIN.learn)); assert.ok(L.library.left < L.learn(L.count));
  const K = V.createLive({S: real(3), home: 8, age: era}); if (K.library.i < 0) { K.boost(.35); const s = JSON.parse(JSON.stringify(K.save())), Z = V.createLive({S: real(3), home: 8, age: era, ...s}); assert.equal(s.library.more, .35); Z.study(i); assert.ok(near(Z.library.p, .35)); }
  const M = V.createLive({S: real(3), home: 8, age: era}); for (let n = 0; n < 14; n++) M.advance(1); const s = JSON.parse(JSON.stringify(M.save())); assert.ok(s.ahead > 0 && s.ahead <= .5); const Z = V.createLive({S: real(3), home: 8, age: era, ...s}), N0 = V.createLive({S: real(3), home: 8, age: era}); assert.ok(Z.money > N0.money); assert.equal(Z.save().ahead, s.ahead);
});
