// Tests of the game "Mill to Molecule" (assets/js/game) and of the program that learns from saved games (tools/game). Run with: npm test
// The comparisons with statistics are in tests/game-checks.mjs; here: the rules hold in every random game, broken texts are refused,
// late starts and saved games give the same Denmark, the models learn what is known, and no name, picture or source is missing.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {G} from "../assets/js/game/data.js";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import * as W from "../assets/js/game/names.js";
import {NEWS} from "../assets/js/game/news.js";
import {STORY, LAST} from "../assets/js/game/story.js";
import {ROLES, make, keep, search, solve, complete} from "../assets/js/game/council.js";
import {look} from "../assets/js/game/look.js";
import {played} from "./game-checks.mjs";
import * as T from "../tools/game/trees.mjs";
import * as S from "../tools/game/lessons.mjs";
import {FULL, LIST, OUT, ERAS, decades} from "../tools/game/features.mjs";
import {study, table} from "../tools/game/learn.mjs";
import * as Z from "../assets/js/game/strips.js";
const OLD = JSON.parse(fs.readFileSync(new URL("./data/game-first-edition.json", import.meta.url), "utf8")).g;
const {A, N, NK, KINDS} = E, sum = v => v.reduce((a, b) => a + b, 0), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));

test("the rules hold in every decade of 60 random games", () => {
  for (const {steps} of played()) for (const [was, s, P] of steps) {
    const R = s.last, t = R.t;
    assert.ok(s.clock.every((c, a) => c >= 1850 && c <= Math.min(E.LAST, 1860 + 10 * t + E.AHEAD) + 1e-9 && c - was.clock[a] <= 10 * s.d[a] + 1e-9), "a town moves too far");
    assert.ok(R.total <= R.purse * (1 + 1e-9), "more money spent than there is");
    assert.ok(Object.values(R.fuel).every(x => x > -1e-9 && Number.isFinite(x)) && Object.values(R.power).every(x => x > -1e-9 && Number.isFinite(x)), "fuel or power below zero");
    assert.ok(R.area.every(r => Object.values(r.cover).every(x => x > -1e-9 && x < 1 + 1e-9)), "cover outside 0 to 1");
    assert.ok(near(R.co2.net, sum(Object.entries(R.co2).filter(([k]) => k !== "net").map(x => x[1]))), "the parts of the greenhouse gases do not add up");
    assert.ok(near(R.co2.net, R.gases.co2 + R.gases.fgas + (R.gases.ch4 * E.GWP.ch4 + R.gases.n2o * E.GWP.n2o) / 1000), "the gases do not add up to the same sum");
    assert.ok(R.wood >= 0 && R.wood <= 1 && R.power.imp >= 0 && R.power.exp >= 0, "wood or trade out of range");
    for (let k = 0; k < NK; k++) for (let a = 0; a < A; a++) { const x = E.standing(s, k, a, t), most = E.POT[a][KINDS[k]]; assert.ok(x > -1e-9 && Number.isFinite(x)); if (most !== undefined) assert.ok(x <= most * (1 + 1e-6) + 1e-9, `${KINDS[k]} in area ${a}: ${x} of ${most}`); }
    for (let k = 0; k < NK; k++) if (!E.PNEED[k].every(i => R.known[i])) for (let a = 0; a < A; a++) assert.equal(s.built[(k * A + a) * N + t], 0, "built without the technology");
    assert.ok(s.pio.reduce((c, x) => c + x, 0) <= was.pio.reduce((c, x) => c + x, 0) + 1, "more than one pioneer technology in a decade");
  }
});
test("the areas hold the real number of people in every decade", () => {
  for (let t = 0; t < N; t++) assert.ok(near(sum(E.PEOPLE.map(p => p[t])), G.pop[t], 2e-5));
});
test("nothing is chosen before its time: a plan with everything of 2050 changes nothing in 1850", () => {
  const s = E.start(), P = E.plan(s); P.h.fill(8); P.w.fill(6); P.r.fill(5); P.i.fill(4); P.f.fill(4); P.link.fill(1); for (let k = 0; k < NK; k++) if (E.PNEED[k].length) for (let a = 0; a < A; a++) P.n[k * A + a] = 5;
  const n = E.step(s, P), m = E.step(s, E.plan(s)); assert.deepEqual([...n.h, ...n.w, ...n.r, ...n.i, ...n.f, ...n.link], [...m.h, ...m.w, ...m.r, ...m.i, ...m.f, ...m.link]); assert.equal(n.deg, m.deg); assert.equal(n.paid, m.paid);
});
test("a later start holds the same Denmark as the plan 'as Denmark did', and its text gives it back", () => {
  let s = E.start(); const X = []; while (s.t < N) { const P = L.history(s); X.push(C.encodeTurn(s, P, true)); s = E.step(s, P); }
  const r = C.replay(C.join(X)); assert.equal(r.deg, s.deg); assert.equal(r.wel, s.wel); assert.deepEqual(r.clock, s.clock); assert.ok(X.every(x => x[0] === "~"));
  assert.ok(E.result(s).cities === A && E.result(s).deg > 3 && E.result(s).deg < 4);
});
test("broken texts are refused", () => {
  const s = E.start();
  for (const x of ["A", "AAA", "AAAAA", "AA!A", "zzzz", "__AA", "AaAA", "OAAB", "/cAB", "_cAJ", "_dAH", "_eAG", "_fAF", "_gAE", "_hAF", "AjB_", "MiAB"]) assert.throws(() => C.decodeTurn(s, x), undefined, x);
  for (const x of ["zzzz", "_9AA", "OAAB", "_TAJ", "_UAH", "_VAG", "_WAF", "_XAE", "AZB_", "MYAB"]) assert.throws(() => C.decodeTurn(s, x, 1), undefined, "first edition " + x);
  assert.throws(() => C.replay(Array(21).fill("").join("."))); assert.throws(() => C.replay(C.join(Array(21).fill(""))));
});
test("every saved game is short enough for the database and uses its letters only", () => {
  for (const {text} of played()) { assert.ok(text.length >= 20 && text.length <= 9000, String(text.length)); assert.match(text, /^[A-Za-z0-9_.~-]+$/); }
});
test("the program that learns plays every game again, counts doubles once and refuses what is not a game", () => {
  const P = played().slice(0, 12), real = C.join(Array(N).fill("~")), list = [...P.map((p, i) => ({id: "g" + i, v: C.VERSION, g: p.text})), {id: "x1", v: C.VERSION, g: P[0].text}, {id: "x2", v: C.VERSION, g: "v2.AAAA"}, {id: "x3", v: C.VERSION - 1, g: P[1].text}, {id: "x4", v: C.VERSION, g: real}, {id: "x5", v: C.VERSION, g: P[2].text.slice(0, -3) + "!!!"}, {id: "x6", v: 1, g: OLD}, {id: "x7", v: C.VERSION, g: OLD}];
  const {R, games} = study(list), own = P.filter(p => C.split(p.text).turns.some(x => x[0] !== "~")).length;
  assert.equal(R.games, own + 1); assert.equal(R.doubles, 1); assert.equal(R.refused, 4); assert.equal(R.empty, 1 + 12 - own);
  for (const [i, g] of games.entries()) { const r = E.result(P.find(p => p.text === g.g)?.s || C.replay(g.g)); assert.equal(g.out[0], r.deg); assert.equal(g.out[1], r.wel); assert.equal(g.out[2], r.net); assert.equal(g.row.length, FULL.length); assert.ok(g.row.every(Number.isFinite), "row " + i); }
  assert.equal(sum(R.warm.n), R.games); assert.equal(R.model, null); assert.equal(table(games).trim().split("\n").length, R.games + 1); assert.equal(table(games).split("\n")[0].split(",").length, 4 + OUT.length + FULL.length);
});
test("shares in the description of a game stay between 0 and 1", () => {
  const {games} = study(played().map((p, i) => ({id: "g" + i, v: C.VERSION, g: p.text})));
  for (const g of games) FULL.forEach((c, j) => { if (c.unit === "%") assert.ok(g.row[j] > -1e-6 && (g.row[j] < 1 + 1e-6 || c.id === "bat"), `${c.name} ${c.era}: ${g.row[j]}`); });
  assert.equal(new Set(FULL.map(c => c.id + c.e)).size, FULL.length); assert.ok(LIST.every(f => f.length >= 6) && ERAS.at(-1)[2] === N);
});
test("the model finds what is known: which of six numbers decide, and how much", () => {
  const n = 6000, F = 6, R = T.dice(5), X = Float32Array.from({length: n * F}, R), y = Float32Array.from({length: n}, (_, i) => 3 * X[i * F] + (X[i * F + 1] > .5 ? 1 : 0) * X[i * F + 2]), B = T.bin(X, F, T.edges(X, F));
  const M = T.train(B.subarray(0, 4800 * F), F, y.subarray(0, 4800)), te = B.subarray(4800 * F), yt = y.subarray(4800), w = [0, 1, 2, 3, 4, 5].map(j => T.worth(M, te, F, yt, [j]));
  assert.ok(T.r2(yt, T.all(M, te, F)) > .98); assert.ok(w[0] > w[1] && w[1] > .02 && w[2] > .02); for (const j of [3, 4, 5]) assert.ok(Math.abs(w[j]) < .003, String(w[j]));
  const again = T.train(B.subarray(0, 4800 * F), F, y.subarray(0, 4800)); assert.deepEqual(T.all(again, te, F), T.all(M, te, F));
});
test("findings are taken only from games that did well, and the table names what the greenest share", () => {
  const n = 400, F = FULL.length, X = new Float32Array(n * F), Y = new Float32Array(n * OUT.length), R = T.dice(9);
  for (let i = 0; i < n; i++) { for (let j = 0; j < F; j++) X[i * F + j] = R(); const good = i % 2; Y.set([good ? 2 - X[i * F] : .1, good ? 1 : .2, 5, good ? 13 : 0, .05, 0, .05], i * OUT.length); }
  const W1 = S.which(Y, S.well); assert.equal(W1.length, 200); const c = S.common(X, Y, FULL, W1, .1).sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap)); assert.equal(c[0].j, 0); assert.ok(c[0].top > .9);
});
test("the best games of the page of findings play again to the same end, and the strips show their shares", () => {
  const J = JSON.parse(fs.readFileSync(new URL("../assets/data/game-lessons.json", import.meta.url), "utf8")); assert.equal(J.v, C.VERSION);
  for (const m of ["full", "late"]) {
    const b = J[m].best, {version, turns: T} = C.split(b.g), r = E.result(C.replay(b.g)), d = decades(s => C.decodeTurn(s, T[s.t], version)); assert.equal(version, C.VERSION);
    assert.ok(Math.abs(r.deg - b.deg) < 1e-4 && Math.abs(r.wel - b.wel) < 1e-4 && r.cities === b.cities, m);
    for (const k in b.strip) b.strip[k].forEach((x, t) => assert.ok(x === null ? d[k][t] === null : Math.abs(x - d[k][t]) < 6e-4, `${m} ${k} ${t}`));
  }
});
test("the bars of the findings: with less choice no search found a better game than the best one, and no bar is worse than one of its own searches", () => {
  const J = JSON.parse(fs.readFileSync(new URL("../assets/data/game-lessons.json", import.meta.url), "utf8"));
  for (const [k, m] of [["full", "full"], ["late", "late"], ["only", "full"], ["now", "late"]]) for (const x of J["without_" + k].list) {
    const id = `${k} ${x.id}`, e = 6e-5;
    assert.ok(x.deg >= J[m].best.deg - e, `${id}: better than the best game`); assert.ok(x.before >= x.deg - e, `${id}: the last round`);
    assert.ok(x.runs.length > 3 && x.runs.length === x.ok.length && x.runs.every((d, i) => !x.ok[i] || d >= x.deg - e), `${id}: a search was better`);
    if (k === "full" || k === "late") assert.ok(x.cities === 13 && x.wel >= .99 - e && x.second >= x.deg - e, `${id}: the goals and the second search`); else assert.ok(x.deg <= J.real.deg + e, `${id}: worse than to change nothing`);
  }
});
test("the comparison at the end of a game names the choices in which the best game was earlier", () => {
  const J = JSON.parse(fs.readFileSync(new URL("../assets/data/game-lessons.json", import.meta.url), "utf8"));
  const flat = o => Object.fromEntries(Object.keys(J.real.strip).map(k => [k, Array.from({length: N}, (_, t) => (k in o && t >= o[k] ? 0.6 : 0))]));
  const early = flat({land: 5}), later = flat({land: 10}), never = flat({});
  assert.deepEqual(Z.ahead(never, early), [{name: "Wind on land", there: 1900, here: 0, lag: 16}]);
  assert.deepEqual(Z.ahead(later, early), [{name: "Wind on land", there: 1900, here: 1950, lag: 5}]);
  assert.deepEqual(Z.ahead(later, early, 6), [{name: "Wind on land", there: 0, here: 1950, lag: 4}]);
  assert.deepEqual([Z.ahead(early, later), Z.ahead(early, early), Z.ahead(later, early, 10)], [[], [], []]);
  const h = Z.table(J.real.strip, J.full.best.strip, "One", "Other"), n = h.match(/class="gl-s"/g).length;
  assert.ok(n > 30 && n % 2 === 0); assert.equal(h.match(/data-v="[^"]*"/g).filter(x => x.split(",").length === N).length, n);
});
test("every choice, plant and technology has its words, every plant its picture, and every fact of history its source", () => {
  assert.deepEqual([W.HEAT.length, W.WORK.length, W.TRAVEL.length, W.INSUL.length, W.FARM.length], [E.HEAT.length, E.WORK.length, E.TRAVEL.length, E.INSUL.length, E.FARM.length]);
  assert.ok(KINDS.every(k => W.PLANT[k]?.length === 3)); assert.ok(E.TECH.every(([id, a, b]) => W.TECHS[id] && a >= 0 && a <= b && b < N));
  for (const [t, l] of Object.entries(NEWS)) for (const [x, u] of l) assert.ok(+t < N && /^\S.*\.$/.test(x) && /^https:\/\//.test(u), x);
  const pic = n => fs.existsSync(new URL(`../assets/img/game/${n}`, import.meta.url)); for (const d of ["", "n"]) for (const e of ["avif", "webp"]) { for (let i = 0; i < 7; i++) assert.ok(pic(`town${i}${d}.${e}`)); for (const x of ["plants2", "rotors", "towns"]) assert.ok(pic(`${x}${d}.${e}`)); for (const w of [1200, 2400]) assert.ok(pic(`map${d}-${w}.${e}`)); }
});
// ---------- the story and the council
const real = to => { let s = E.start(); while (s.t < to) s = E.step(s, L.history(s)); return s; };
test("every decade has its letter: a thing with a picture, three or four choices, a place on the map and facts with a source", () => {
  assert.equal(STORY.length, N); let four = 0; const pic = n => ["avif", "webp"].every(e => fs.existsSync(new URL(`../assets/img/game/chest/${n}.${e}`, import.meta.url)));
  for (let t = 0, s = E.start(); t < N; s = E.step(s, L.history(s)), t++) {
    const x = STORY[t], b = typeof x.text === "function" ? x.text(s) : x.text, O = x.opts(s), all = [x.thing, x.who, x.role, x.ask, b, ...(t ? [x.open(s)] : []), ...O.flatMap(o => [o.n, o.s])];
    assert.ok(pic(x.pic), x.pic); assert.ok(x.at >= 0 && x.at < A); assert.ok(x.ask.endsWith("?")); assert.ok(O.length === 3 || O.length === 4); four += O.length === 4; assert.equal(new Set(O.map(o => o.n)).size, O.length);
    assert.ok(all.every(w => typeof w === "string" && w.trim().length > 2 && !/[\u2013\u2014]|undefined|NaN/.test(w)), "words of " + t); const n = b.split(/\s+/).length; assert.ok(n >= 50 && n <= 95, `${t}: ${n} words`);
    assert.ok(x.true.length && x.true.every(([f, u]) => /^\S.*\.$/.test(f) && /^https:\/\/\S+$/.test(u)), "sources of " + t); assert.equal(!!x.dream, t >= 18);
  }
  assert.ok(pic(LAST.pic)); assert.equal(four, 9);
});
test("each choice of a letter changes the plan as it says, and the plan can be played", () => {
  let s = E.start();
  for (let t = 0; t < N; t++) {
    const plans = STORY[t].opts(s).map(o => { const x = make(s, keep(s), o.fix); if (o.fix && o.fix.pio !== undefined) assert.equal(x.plan.pio, o.fix.pio); assert.ok(x.state.t === t + 1 && Number.isFinite(x.state.last.co2.net)); for (const k of ["h", "w", "r", "i", "f"]) assert.deepEqual([...x.state[k]], [...x.plan[k]], `${1850 + 10 * t}, ${o.n}: a way that nobody knows yet`); return C.encodeTurn(s, x.plan, false); });
    assert.equal(new Set(plans).size, plans.length, `the choices of ${1850 + 10 * t} do the same`); s = E.step(s, L.history(s));
  }
});
test("the council: plans inside the budget with growing towns, the cheapest from the treasurer and the cleanest for twenty years from the forester, and they survive as text", () => {
  for (const t of [0, 8, 12]) {
    const s = real(t), b = Object.fromEntries(ROLES.map(who => [who, solve(s, null, who)])), bill = x => x.state.last.ask / x.state.last.purse, two = x => x.R.co2.net + make(x.state, { ...x.q, pio: -1 }, null).state.last.co2.net;
    for (const who of ROLES) { const x = b[who]; assert.ok(x.fine, `${who} ${t}`); assert.ok(x.R.ask <= x.R.purse * 1.0001); const p = C.decodeTurn(s, C.encodeTurn(s, x.plan, false)), y = E.step(s, p).last; assert.ok(near(y.co2.net, x.R.co2.net, 1e-6) && near(y.ask, x.R.ask, 1e-6), "the text gives another plan"); }
    assert.ok(bill(b.treasurer) <= bill(b.forester) + 1e-9, "treasurer " + t); assert.ok(two(b.forester) <= two(b.treasurer) + 1e-9, "forester " + t);
  }
});
test("the search of the council can be read step by step and never gets worse", () => {
  const s = real(3), g = search(s, STORY[3].opts(s)[0].fix, "engineer"); let last = Infinity, n = 0;
  for (const b of g) { assert.ok(b.score <= last + 1e-9); last = b.score; if (++n > 400) break; } assert.ok(n > 15);
  const e = solve(s, null, "engineer", 1); assert.ok(e.plan && complete(s, e, null).plan.pio >= -1);
});
test("the 3D map can show every decade of the real path and of the best game: ages, plants and flows are numbers", () => {
  const J = JSON.parse(fs.readFileSync(new URL("../assets/data/game-lessons.json", import.meta.url), "utf8"));
  for (const plan of [s => L.history(s), s => C.decodeTurn(s, C.split(J.full.best.g).turns[s.t], C.split(J.full.best.g).version)]) for (let s = E.start(); s.t < N;) {
    s = E.step(s, plan(s)); const v = look(s, s.t - 1, s.last); assert.equal(v.areas.length, A); for (const a of v.areas) assert.ok(a.age >= 0 && a.age <= 6 && a.light >= 0 && a.light <= 1.5, JSON.stringify(a).slice(0, 80));
    assert.ok([...v.flows].every(Number.isFinite) && v.green >= 0 && v.green <= 1);
  }
});
test("a town that is behind can catch up with the time, at the same price for a year as any other growth", () => {
  let s = E.start(); const slow = E.plan(s); slow.d.fill(0); s = E.step(s, slow); assert.ok(s.clock.every(c => c === 1850));
  const asks = d => { const P = L.history(s); P.d.fill(d); return E.step(s, P); }, one = asks(1), up = asks(3), two = asks(2);
  assert.ok(near(one.last.area[0].asked, 1860, 1e-9) && near(up.last.area[0].asked, 1870, 1e-9) && near(up.last.cost.grow, two.last.cost.grow, 1e-9) && up.last.cost.grow > 0 && one.last.cost.grow === 0);
  const r = real(5), P = E.plan(r), Q = E.plan(r); P.d.fill(1); Q.d.fill(3); assert.deepEqual([...E.step(r, P).clock], [...E.step(r, Q).clock], "a town that is not behind takes one step");
  assert.equal(C.decodeTurn(r, C.encodeTurn(r, Q, false)).d[4], 3);
});
test("the council brings towns that stayed behind back to their time when the budget allows it", () => {
  const s = E.copy(real(7)); s.clock = s.clock.map(c => c - 2); const x = solve(s, null, "engineer");
  assert.ok(x.fine && x.R.cost.grow > 0 && x.state.clock.every(c => c > 1929.9), [...x.state.clock].map(c => c.toFixed(1)).join(" "));
});
// ---------- the rules of the second edition
const planAll = (s, set) => { const P = L.history(s); for (const k in set) P[k].fill(set[k]); return P; };
test("games of the first edition can still be read: the same choices, played with the rules of today", () => {
  const {version, turns} = C.split(OLD); assert.equal(version, 1); assert.equal(turns.length, N); const seen = new Set(), s = C.replay(OLD, (s, P) => { for (let k = 0; k < NK; k++) for (let a = 0; a < A; a++) if (P.n[k * A + a]) seen.add(k); });
  assert.equal(s.t, N); assert.ok(Number.isFinite(s.deg) && E.result(s).cities === A); assert.ok(seen.size > 8 && Math.max(...seen) < 19, "a plant that the first edition did not have");
  const again = [], expected = [];
  let q = E.start();
  for (const x of turns) {
    const P = C.decodeTurn(q, x, version);
    again.push(C.encodeTurn(q, P, P.helped));
    q = E.step(q, P);
    expected.push([q, P]);
  }
  let count = 0;
  const replayed = C.replay(C.join(again), (state, plan) => {
    const [original, choice] = expected[count++];
    assert.deepEqual(plan, choice, "first edition plan " + count);
    assert.deepEqual(state, original, "first edition state " + count);
  });
  assert.equal(count, N);
  assert.deepEqual(replayed, s);
});
test("farms: half the animals give half of their methane, the measures lower what they say, and both cost money", () => {
  const s = real(18), at = f => { let x = s; for (let n = 0; n < 2; n++) x = E.step(x, planAll(x, {f})); return x.last; }, [a0, half, clean, feed, all] = [0, 1, 2, 3, 4].map(at);
  assert.ok(half.co2.farms < a0.co2.farms * .8 && half.co2.farms > a0.co2.farms * .4); assert.ok(clean.co2.farms < a0.co2.farms && feed.co2.farms < clean.co2.farms && all.co2.farms < half.co2.farms);
  assert.equal(a0.cost.farm, 0); for (const x of [half, clean, feed, all]) assert.ok(x.cost.farm > 0); assert.ok(near(a0.co2.coal, clean.co2.coal, 1e-6), "farms change nothing in the power stations");
});
test("wood stations share the wood that is there, and other stations take over instead of stopping the towns", () => {
  const s = real(16), run = gw => { const P = L.history(s); if (gw) L.bring(s, P, L.K.woodst, gw, L.people(s.t)); return E.step(s, P).last; }, a = run(0), b = run(12);
  assert.ok(a.wood > .99 && b.wood < .8, `${a.wood} ${b.wood}`); assert.ok(b.power.miss <= a.power.miss + 1e-6 && Math.min(...b.area.map(r => r.cover.light)) > .99);
});
test("cables abroad: Denmark gets back what it lent and what it buys, not more, and the short ways open before the long ones", () => {
  for (const {steps} of played()) for (const [, s] of steps) { const R = s.last; for (const g of R.grid) if (g.imp) assert.ok(g.imp <= g.exp + G.abroad.buy[R.t] * (g.need + 1e-9) * 1.02 + 1e-6, `${R.t}: ${g.imp} of ${g.exp} and ${G.abroad.buy[R.t] * g.need}`); }
  const long = G.abroad.area.map((x, a) => (x && x[3] ? a : -1)).filter(a => a >= 0), short = G.abroad.area.map((x, a) => (x && !x[3] ? a : -1)).filter(a => a >= 0); assert.ok(long.length >= 4 && short.length >= 3);
  const s = real(8), P = L.history(s); for (const a of [...long, ...short]) P.n[L.K.abroad * A + a] = 1; const n = E.step(s, P);
  for (const a of long) assert.equal(E.standing(n, L.K.abroad, a, 8), 0); for (const a of short) assert.ok(E.standing(n, L.K.abroad, a, 8) > 0);
});
test("the warming of a gas: nitrous oxide adds up like CO2, methane that stays the same warms little", () => {
  let s = E.start(); const flat = []; while (s.t < N) { s = E.step(s, L.history(s)); flat.push(s.last); }
  const x = flat[19], y = flat[12]; assert.ok(near(x.warm.co2 + x.warm.n2o + x.warm.ch4, x.deg)); assert.ok(x.warm.n2o > 0 && x.warm.ch4 / x.gases.ch4 < y.warm.ch4 / y.gases.ch4);
  assert.ok(near(s.deg, sum(flat.map(r => r.deg))));
});
