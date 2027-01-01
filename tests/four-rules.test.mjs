// The rules of the main game (assets/js/game/four): four companies on one Denmark. Whole stretches of games are played here without a page. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {createFour, alive} from "../assets/js/game/four/live.js";
import {mind, options} from "../assets/js/game/four/minds.js";
import * as V from "../assets/js/game/four/advice.js";
import * as C from "../assets/js/game/four/council.js";
import * as Y from "../assets/js/game/four/say.js";
import {RULE, VERSION, WHO, AGES, YEARS} from "../assets/js/game/four/rules.js";
import {K} from "../assets/js/game/four/market.js";
import {MOMENTS} from "../assets/js/game/moments.js";
import * as E from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";
import {near} from "../assets/js/game/live.js";
import {G} from "../assets/js/game/data.js";

const {A, NK, N, KINDS, TECH, TI} = E, ALL = [...Array(A).keys()], CO = [0, 1, 2, 3], sum = l => l.reduce((a, b) => a + b, 0);
// a game in which the computer leads the three rivals, and the player's company too when auto is set
const play = (o = {}) => { const log = []; const L = createFour({seed: 7, level: 1, homes: [8, 11, 4, 0], era, minds: (api, c) => mind(api, c, api.Z.level, WHO[c]), on: (e, d) => log.push([e, d]), ...o}); return {L, log}; };
const until = (L, y) => { while (L.year < y - 1e-9 && L.t < N && !L.wait) { if (L.Z.chest.open >= 0) L.word(-1); L.tick(Math.min(1, y - L.year)); } return L; };

test("a game begins fairly: one town, two crews and the same money for each company", () => {
  const {L} = play();
  for (const p of L.co) { assert.equal(p.who, WHO[p.c]); assert.equal(sum(p.on), 1); assert.equal(p.crews.length, RULE.crews); assert.equal(p.money, L.co[0].money); assert.equal(L.lead[p.home], p.c); assert.equal(L.share[p.c][p.home], RULE.start[1]); }
  assert.equal(L.year, 1850); assert.equal(new Set(L.co.map(p => p.home)).size, 4); assert.equal(VERSION >= 1, true); assert.equal(RULE.limit.length, 3);
});

test("a hundred years by the computer: homes, towns, stations, money and knowledge stay in order", () => {
  const seen = [], {L} = play({auto: true, on(e, d) { if (e === "known") seen.push([d, L0.t]); }}), L0 = L;
  for (let y = 1851; y <= 1950; y++) {
    until(L, y);
    for (const a of ALL) {
      const s = CO.map(c => L.share[c][a]); assert.ok(s.every(x => x >= -1e-9) && sum(s) <= 1 + 1e-9, `homes of town ${a} in ${y}`);
      const l = L.lead[a]; if (l >= 0) { assert.ok(L.co[l].on[a] || s[l] > .05, "whoever leads a town is there"); }
      for (const c of CO) if (!L.co[c].on[a] && s[c] > 0) assert.ok(s[c] < .5, "homes of a company that left its town go away");
    }
    for (const p of L.co) { assert.ok(Number.isFinite(p.money) && p.trust >= 0 && p.trust <= 100); assert.ok(L.count(p.c) <= RULE.towns.at(-1)); assert.ok(p.crews.length <= RULE.most + 1 + RULE.extra[2]); }
  }
  // no station without an owner that the engine does not know, and none twice
  for (let k = 0; k < NK; k++) for (const a of ALL) for (let b = 0; b < L.t; b++) { const q = (k * A + a) * N + b, own = sum(CO.map(c => L.Z.own[c][q])); assert.ok(own <= L.S.built[q] * 1.0001 + 1e-6, `${KINDS[k]} in town ${a}`); }
  // a library may be early, but never before the first real use of a technology
  assert.ok(seen.length > 5); for (const [d, t] of seen) assert.ok(t >= TECH[d.i][1], TECH[d.i][0] + " at step " + t);
  assert.ok(sum(L.co.map(p => p.points)) >= 4 * RULE.crowns[0] + 4 * RULE.crowns[1], "the crowns of 1890 and 1930 are given"); assert.ok(L.deg > 0 && L.deg < 3);
});

test("a saved game goes on exactly as the one that was not saved", () => {
  const {L} = play({auto: true}); until(L, 1893.4); const text = JSON.stringify(L.save()), R = createFour({save: JSON.parse(text), era, auto: true, minds: (api, c) => mind(api, c, api.Z.level, WHO[c])});
  assert.equal(R.year, L.year); assert.ok(text.length < 400000, "small enough for a browser: " + text.length);
  for (const g of [L, R]) until(g, 1931);
  assert.deepEqual(R.co.map(p => [p.points, p.money, p.trust, p.knows]), L.co.map(p => [p.points, p.money, p.trust, p.knows])); assert.deepEqual([...R.lead], [...L.lead]); assert.deepEqual(CO.map(c => [...R.share[c]]), CO.map(c => [...L.share[c]]));
});

test("what an order needs: an office, the lead of the town, a neighbour, knowledge, a place and money", () => {
  const {L} = play({minds: undefined}), far = ALL.find(a => a !== 8 && !near(a).includes(8)), side = near(8)[0];
  assert.equal(L.may(0, {k: "join"}, far).why, "far"); assert.ok(L.may(0, {k: "join"}, side).ok || L.may(0, {k: "join"}, side).why === "money"); assert.equal(L.may(0, {k: "join"}, 8).why, "here");
  assert.equal(L.may(0, {k: "n", v: K.windmill}, side).why, "office"); assert.equal(L.may(0, {k: "h", v: 1}, 11).why, "office"); assert.equal(L.may(0, {k: "n", v: K.coal}, 8).why, "know"); assert.equal(L.may(0, {k: "link", i: 0}, 8).why, "know");
  assert.equal(L.may(0, {k: "n", v: K.nuclear}, 8).why, "law"); assert.equal(L.may(0, {k: "h", v: L.now().n.h[8]}, 8).why, "same");
  const m = L.may(0, {k: "n", v: K.windmill}, 8); assert.ok(m.ok && m.cost > 0 && m.gw > 0 && m.years >= 1);
  L.co[0].money = -9; assert.equal(L.may(0, {k: "woo"}, 8).why, "money");
  for (const w of ["end", "here", "far", "room", "coming", "office", "taken", "lead", "full", "law", "place", "same", "money"]) assert.ok(Y.WHY[w], "a sentence for: " + w);
});

test("a crew walks, works and is free again; what it built belongs to its company", () => {
  const {L, log} = play({minds: undefined}), before = L.co[0].money, o = L.order(0, [{p: {k: "n", v: K.windmill}, a: 8}]);
  assert.ok(o); const w = L.co[0].crews.find(w => w.job); assert.equal(w.state, "go"); until(L, 1851); assert.equal(w.state, "work"); assert.ok(L.co[0].money < before + 1);
  until(L, 1854); assert.ok(log.some(([e, d]) => e === "done" && d.j.c === 0)); assert.equal(w.state, "idle"); const B = L.now(); assert.ok(B.C[0][K.windmill * A + 8] > 0); for (const c of [1, 2, 3]) assert.equal(B.C[c][K.windmill * A + 8], 0);
  assert.ok(alive(K.windmill, 0, 1) > 0);
});

test("the council: whoever has the fewest points chooses first, every plan goes to one company only, and a vote counts homes", () => {
  const {L} = play({auto: false}); until(L, 1860.5); assert.equal(L.year, 1860); const w = L.wait; assert.ok(w && !w.law && !w.crowns);
  const D = L.Z.deal; assert.equal(D.cards.length, 5); assert.equal(new Set(D.cards).size, 5); const first = D.cards.find(k => D.taken[k] === undefined); assert.ok(L.pick(first)); assert.equal(L.wait, null); assert.equal(new Set(L.co.map(p => p.deal)).size, 4); assert.ok(L.co.every(p => p.deal));
  while (L.year < 1899.99) { until(L, 1900.5); if (L.wait && L.year < 1900) { if (!L.wait.voted) L.vote(0); L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } }
  const x = L.wait; assert.equal(x.law.id, "grid"); assert.equal(L.pick(D.cards[0]), false, "first the vote, then the plan"); L.vote(1); assert.ok(x.voted); assert.ok(Math.abs(sum(x.votes) - 1) < 1e-6 || sum(x.votes) > 0); assert.equal(L.Z.law.grid, x.result);
  for (const [y, id] of Object.entries(C.LAW)) { assert.ok(+y % 10 === 0); assert.equal(Y.LAW[id].length, C.OPTS[id], "each answer to a law has its sentence"); }
  for (const p of C.PLANS) assert.equal(Y.PLAN[p[0]].length, 2, p[0]); for (const [k] of C.MARKS) assert.equal(Y.MARK[k].length, 2, k); for (const k of C.CROWNS) assert.equal(Y.CROWN[k].length, 2, k); assert.deepEqual(AGES, [1890, 1930, 1970, 2010, 2050]);
});

test("a moment of history belongs to the first company that comes, and only to one that has an office there", () => {
  const {L, log} = play({auto: false, minds: undefined}); let m = null;
  while (!m && L.year < 1959) { if (L.Z.chest.open >= 0) L.word(-1); if (L.wait) { if (!L.wait.voted) L.vote(0); L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } L.tick(.25); m = L.Z.mom.open.find(x => L.co[0].on[x.a]) || null; }
  assert.ok(m, "something happened in Odense before 1959"); const p = L.co[0], money = p.money;
  assert.equal(L.visit(1, m.k, "money"), L.co[1].on[m.a] === 1); assert.ok(L.visit(0, m.k, "money")); assert.ok(p.money > money); assert.equal(L.visit(0, m.k, "learn"), false, "only once"); assert.ok(log.some(([e, d]) => e === "moment" && MOMENTS[d.k].a === m.a));
  for (const [k, x] of MOMENTS.entries()) assert.ok(x.y >= 1850 && x.y < 2050 && x.a >= 0 && x.a < A, "moment " + k);
});

test("the library: a moment or a star brings it ahead, and only its own company may use what it knows early", () => {
  const {L} = play({auto: false, minds: undefined}); until(L, 1859); const i = L.choices(0)[0]; assert.ok(i >= 0); L.study(0, i); L.lift(0, 1.01); assert.ok(L.co[0].knows.includes(i)); assert.equal(L.know(0)[i], 1); assert.equal(L.know(1)[i], 0);
  const l = L.co[0].lib; assert.equal(l.i, -1); L.lift(0, .3); assert.ok(l.more > .29 || L.co[0].lib.more > .29, "what comes too early is kept for the next technology");
});

test("a company that owes too much is broke, loses half of its stations and goes on", () => {
  const {L, log} = play({auto: true}); until(L, 1900); const p = L.co[2]; let n = 0; while (!log.some(([e, d]) => e === "broke" && d.c === 2) && n++ < 8) { p.money = -40 * p.size; until(L, L.year + 1); }
  assert.ok(p.broke >= 1); assert.equal(p.money >= -p.size, true); until(L, L.year + 3); assert.ok(p.acc.homes > 0, "nobody is out before 2050");
});

test("what the page tells before a choice: every option of the list has a worth, a cost and at least one line; the foreman's ideas can be ordered", () => {
  const {L} = play({auto: true}); until(L, 1925); V.stale(); const O = options(L, 0); assert.ok(O.length > 10);
  for (const o of O.slice(0, 40)) { const {m, o: x} = V.weigh(L, o.p, o.a); assert.ok(m.cost >= 0 && m.years >= 1); assert.ok(x.length || ["land", "dist", "woo", "f", "w", "r", "n"].includes(o.p.k), o.p.k); for (const [, v] of x) assert.ok(Number.isFinite(v)); }
  const I = V.ideas(L, 5); assert.ok(I.length >= 1); for (const i of I) assert.ok(i.m.ok); assert.ok(I.length < 2 || new Set(I.map(i => V.keyOf(i.p) + i.a)).size === I.length);
});

test("the laws do what they say: no nuclear station before the vote of 1960, and no coal station after the end of coal", () => {
  const {L} = play({auto: true}); until(L, 1959.5); for (const c of CO) assert.equal(L.may(c, {k: "n", v: K.nuclear}, L.co[c].home).why, "law");
  // the end of coal as it would be if it came in 1930, when coal stations stand in every game
  const M = play({auto: true}).L, coal = () => sum(ALL.map(a => E.standing(M.S, K.coal, a, M.t))); until(M, 1929.5); assert.ok(coal() > 0); M.Z.law.coal = 1930; while (M.year < 1930.5 && M.t < 9) M.tick(.5); assert.equal(coal(), 0); assert.ok(M.now().acc.every(x => Number.isFinite(x.gain)));
});

test("the times of the crews are whole years of the rules, and a small company gets help", () => {
  for (const k in YEARS) assert.ok(KINDS.includes(k) && YEARS[k] >= 2, k); const {L} = play({auto: true}); until(L, 1880); for (const c of CO) assert.equal(L.helped(c), L.co[c].acc.homes < RULE.small); assert.ok(G.links.length > 0 && TI.power >= 0);
});
