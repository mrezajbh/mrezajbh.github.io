// Tests of level 2 of the mode "One Denmark" ("Molecules": assets/js/game/one/mol.js, race.js) and of its balance (tests/data/one-mol-balance.json). They need no page. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
import * as R from "../assets/js/game/one/rules.js";
import * as C from "../assets/js/game/one/council.js";
import * as W from "../assets/js/game/one/week.js";
import * as G from "../assets/js/game/one/game.js";
import * as M from "../assets/js/game/one/mol.js";
import * as X from "../assets/js/game/one/race.js";
import {RX} from "../assets/js/game/one/react-data.js";
import {START, BEGIN} from "../assets/js/game/one/mol-start.js";
import {IDEAS} from "../assets/js/game/one/cards-mol.js";
import {CLAIMS} from "../assets/js/game/one/claim-data.js";
import {game, four, alone, row, data, learn, clear, FILE, WHO} from "../tools/game/one-mol-balance.mjs";

const near = (a, b, e, m = "") => assert.ok(Math.abs(a - b) <= e, `${m} ${a} is not ${b}`), all = [0, 1, 2, 3];
const answer = (S, m) => { if (m.claim) G.answerClaim(S, m); return m.type === "race" ? G.answerRace(S, m) : m.type === "tender" ? G.answerTender(S, m) : m.type === "sign" ? G.answerSign(S, m, -1) : m.type === "lot" ? G.answerLot(S, m, -1) : m.type === "law" ? G.answerLaw(S, m, -1) : G.answerWeek(S, m, -1); };
const play = (S, to, each = () => {}) => { while (S.y < to && !G.over(S)) { const ms = G.tick(S, -1); each(S); for (const m of ms) { const x = answer(S, m); each(S, m, x); } } return S; };
const begin = (seed = 1, o = {}) => G.begin({mol: true, seed, homes: [8], ...o});

// ---------- level 1 stays what it was: 24 whole games of the code before level 2 (end of the game, and a chain over every year)
// numbers count to the third decimal: the last digits of exp and pow differ from one version of Node to the next (up to 2e-13 in these games), the games do not
const plain = x => JSON.stringify(x, (k, v) => typeof v === "number" ? +v.toFixed(3) : v);
const RECORD = [["55a06506ba2ab528967e49cb1d157ca4","0dcaca2f236f950720ab9b0d238324d3","9193b538500a7a5f54774e0d3cd96dde","d2fd2f86f38286b3ceb0dfc6de910b85","8d75c4b50c4fd097d3b56c92bcf3a2be","256e32daee105fc9181b0abcda890d05","66640ba42a9e2ecb77f8a40825a53dd6","55f66c53f8bd467bae6e10e034d54cbc"],["8b5ec1a335cd62da6d418e0f2b8dd322","42607628a92e7c7da2f844a1f7eb1dde","cee28394b6612a2d86dacc50aa0b4bcd","d90527a784edff49ab22d376c6becb55","1e599e644459deb9d53e7469fe5d5015","ae1969e7b7bab25e98001331d4c7cbdb","f6cc19799e1833763fd637e8e92dca75","2d8550c69c753c9b4ebee9498b5cfe0b"],["142cbbc0cbd2de736633cc77c842cd61","7dfa3d3cae6c5ea70efd9963d3988d78","d61ddf10785dcea7b80a48a879914029","26e43cbdf18ba284ebf9e9cbd75e8060","e28a61736205816fe35167c67930d7fb","5c10e39a39e18453833890afb46b26da","c5e0758c659977b12c47d457a5f8b421","5588b5d9f0c247ecef7e4489960eb641"]];
test("level 1 is untouched: the same 24 games come out as before level 2 was built", () => {
  const names = ["you", "engineer", "treasurer", "forester"], homes = seed => { const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; let s = (seed * 7919 * 48271 + 7) % 2147483647 || 1; const l = []; while (l.length < 4) { s = s * 16807 % 2147483647; l.push(pool.splice(Math.floor(s / 2147483647 * pool.length), 1)[0]); } return l; };
  for (const level of [0, 1, 2]) for (let seed = 1; seed <= 8; seed++) {
    const S = G.begin({seed, level, homes: homes(seed), styles: all.map(j => names[(seed + j) % 4])}), h = createHash("sha256"); h.update(plain(S));
    G.auto(S, {log: (S, m, x) => h.update(plain([m, x === undefined ? 0 : x])), year: S => h.update(plain(S))});
    assert.equal(S.mol, undefined); assert.equal(createHash("sha256").update(plain(S)).digest("hex").slice(0, 16) + h.digest("hex").slice(0, 16), RECORD[level][seed - 1], `strength ${level}, seed ${seed}`);
  }
  const S = G.begin({seed: 1}); assert.equal(Object.keys(R.places(S, 0)).includes("c"), false); for (const k of ["ar", "am", "hy", "me", "pl"]) { S.y = 2040; assert.equal(R.knows(S, 0, k), false); }
});

test("the beginning: four alike companies in 1890, the same money, the player's own region, and the same seed gives the same game", () => {
  for (const h in START) for (let i = 0; i < 2; i++) { const S = begin(i, {homes: [+h]}), l = all.map(c => R.homesOf(S, c)); assert.equal(S.y, 1890); assert.equal(S.co[0].home, +h); assert.equal(new Set(S.co.map(o => o.home)).size, 4); assert.ok(Math.max(...l) - Math.min(...l) < .14, `region ${h}: ${l}`); assert.equal(new Set(S.co.map(o => o.money + "|" + o.trust + "|" + o.crowns.length + Object.keys(o.perk).length + Object.keys(o.inv).length)).size, 1); }
  assert.equal(JSON.stringify(begin(5)), JSON.stringify(begin(5))); assert.notEqual(JSON.stringify(begin(5).fate) + begin(5).rnd, JSON.stringify(begin(6).fate) + begin(6).rnd);
  const half = play(begin(7), 1960), rest = play(JSON.parse(JSON.stringify(half)), 2050); assert.equal(JSON.stringify(play(half, 2050)), JSON.stringify(rest), "saving in the middle changes nothing");
});

test("the money closes: what a company has, its profit, and what the works pay for power the stations get", () => {
  const S = begin(4); let n = 0;
  while (S.y < 2050 && !G.over(S)) {
    const T = R.copy(S), before = T.co.map(o => o.money), y = S.y; R.year(T); const hit = new Set(T.news.filter(x => x[0] === "broke" || x[0] === "again").map(x => x[1].c)), acc = T.last.acc, B = T.last.mol;
    for (const c of all) { const a = acc[c], parts = a.homes + a.bought + a.sold + a.fuel + a.rent + a.fuels + a.heat + a.keep + a.lines + a.hire + a.interest + a.office + a.tax + a.goods + a.raw + a.run + a.fee, e = 1e-6 * (1 + a.homes); near(a.profit, parts, e, `${y}, company ${c}: profit`); if (!hit.has(c)) near(T.co[c].money, before[c] + a.profit + a.owners, e, `${y}, company ${c}: money`); n++; }
    near(R.sum(acc.map(a => a.fee)), 0, 1e-6 * R.bill(S), `${y}: licences`);
    if (y < 1960) near(-R.sum(acc.map(a => a.bought + a.run)), R.sum(acc.map(a => a.sold + a.rent)), 1e-4 * R.bill(S), `${y}: what is bought is sold`);
    const w = Object.values(B.works); near(R.sum(w.map(x => x.paid)), -R.sum(acc.map(a => a.run)), 1e-3 * (1 + R.bill(S)), `${y}: power for the works`);
    for (const g of M.GOODS) { near(R.sum(w.filter(x => x.good === g).map(x => x.amount)), R.sum(B.made[g]), 1e-3 * (1 + R.sum(B.made[g]))); assert.ok(R.sum(B.home[g]) <= B.need[g] * 1.0001, `${y}: no more ${g} than Denmark needs`); }
    for (const m of G.tick(S, -1)) answer(S, m);
  }
  assert.ok(n > 300);
});

test("power is counted once: works only take what the homes leave over, and stop in the hardest week", () => {
  const S = play(begin(3), 1975); let seen = 0;
  for (let i = 0; i < 12; i++) { const T = R.copy(S); R.year(T, true); T.plants.forEach((p, j) => { const mw = p.mw * 8760 / 1e6; assert.ok(T.last.made[j] <= mw * 1.0001, `${p.k} makes ${T.last.made[j]} of ${mw}`); }); seen += Object.keys(T.last.mol.works).length; for (const m of G.tick(S, -1)) answer(S, m); }
  assert.ok(seen > 0); const T = R.copy(S), x = W.week(T, [0, 0, 0, 0]), U = R.copy(S); U.plants = U.plants.filter(p => !R.KIND[p.k].good); assert.deepEqual(W.week(U, [0, 0, 0, 0]).dark, x.dark);
});

test("a hydrogen store helps in the hardest week and gives firm power; other works do not", () => {
  const S = play(begin(2), 2009); const r = [...Array(13).keys()].find(r => S.plants.some(p => p.c === 0 && p.r === r)), T = R.copy(S), U = R.copy(S); R.plant(U, {c: 0, k: "hy", r, mw: M.size("hy", S.y)});
  const p = U.plants[U.plants.length - 1]; near(R.firm(p, S.y, U), p.mw * R.KIND.hy.firm, 1e-9); assert.equal(R.firm({k: "am", c: 0, r, mw: 9, flh: 0}, S.y, S), 0);
  const a = W.week(T, [0, 0, 0, 0]), b = W.week(U, [0, 0, 0, 0]); assert.ok(b.dark[0] <= a.dark[0] + 1e-12); assert.ok(R.sum(b.short) <= R.sum(a.short) + 1e-9);
});

test("the contest: the equation, one trial each round, the best result gets the patent, and a licence costs its part of the sales", () => {
  for (const id of X.IDS) { const n = X.right(id); assert.ok(X.even(id, n)); assert.ok(!X.even(id, n.map((v, i) => i ? v : v + 1))); }
  const S = play(begin(1), 1913), ms = [X.race(S, "ammonia")], m = ms[0]; X.step(S, m, 0, RX.ammonia.best.map((v, i) => i ? Math.min(v, RX.ammonia.limit.safe) : v)); while (m.round < m.rounds) X.step(S, m, 0, [0, 0]);
  delete S.done.m1913; const x = G.answerRace(S, m, 0); assert.ok(x.win >= 0 && x.score[x.win] === Math.max(...x.score)); assert.equal(S.mol.patent.ammonia.c, x.win); assert.equal(S.mol.patent.ammonia.to, S.y + 15); assert.equal(R.knows(S, 0, "am"), true);
  for (const c of all) { const r = M.recipe(S, c, "ammonia"); if (c === x.win || c === x.tie) assert.equal(r.from, "own"); else assert.ok(r.from === "own" ? r.q >= S.mol.know[x.win].ammonia * (1 - M.RULE2.fee) - 1e-9 : r.to === x.win && r.fee === M.RULE2.fee); }
  S.y += 15; for (const c of all) near(M.recipe(S, c, "ammonia").q, Math.max(M.RULE2.base, ...S.mol.know.map(k => k.ammonia)), 1e-9, "after the patent everybody has the best recipe");
});

test("works: orders are refused for the right reason, one yard in each region, and the source of hydrogen can be changed", () => {
  const S = play(begin(1), 1920), r = S.co[0].home; S.co[0].money = 1e6; S.works = [];
  assert.equal(R.may(S, 0, "me", r).why, "know"); assert.equal(R.may(S, 0, "fx", r).why, "know"); assert.equal(R.places(S, r).c, 1);
  S.plants = S.plants.filter(p => !R.KIND[p.k].mol); const m = R.may(S, 0, "am", r, 0, "coke"); assert.equal(m.ok, true); const had = S.co[0].money; assert.equal(R.build(S, 0, "am", r, 0, "coke").ok, true); near(S.co[0].money, had - m.cost, 1e-6);
  for (let i = 0; i <= R.KIND.am.build; i++) R.year(S, true); const p = S.plants.find(p => p.k === "am" && p.c === 0); assert.equal(p.src, "coke"); S.co[0].money = 1e6; assert.equal(R.may(S, 0, "am", r, 0, "coke").why, "full");
  assert.equal(M.refit(S, 0, p.id, "gas").why, "know"); assert.equal(M.refit(S, 0, p.id, "coke").why, "same"); assert.equal(M.refit(S, 0, p.id, "water").ok, true); assert.equal(M.refit(S, 0, p.id, "coke").why, "busy"); R.year(S, true); assert.equal(S.last.mol.works[p.id].why, "rest"); R.year(S, true); assert.notEqual(S.last.mol.works[p.id].why, "rest");
  S.law.coal = S.y; assert.equal(M.refit(S, 0, p.id, "coke").why, "law");
});

test("goods: atoms and energy are not made from nothing", () => {
  for (let y = 1913; y <= 2050; y++) for (const src of M.SOURCES) { const m = M.make("am", y, src), t = R.dec(y); assert.ok(m.e + R.sum(m.raw.map(x => x[1])) > 6.3, `${y} ${src}: a tonne of nitrogen in ammonia holds 6.3 MWh, the works uses less`); assert.ok(m.cap > 0 && t >= 0); }
  for (let y = 2012; y <= 2050; y++) { assert.ok(M.make("me", y).e > 1.1); if (y >= 2035) assert.ok(M.make("pl", y).e > M.make("me", y).e, "plasma takes more power for each unit of fuel"); }
  assert.ok(M.make("ar", 1910).e > 3 * M.make("am", 1920, "water").e * .9, "the arc takes far more power than water does");
});

test("crowns: three of them, nobody the same twice in a row, points 2, 2, 3 and 4", () => {
  for (const seed of [1, 2, 3]) { const last = {}, S = begin(seed); play(S, 2050, (S, m, x) => { if (m && m.type === "week") { assert.deepEqual(Object.keys(x.won), ["energy", "tech", "goods"]); for (const k in x.won) { if (x.won[k] >= 0) assert.notEqual(x.won[k], last[k]); last[k] = x.won[k]; } } }); assert.ok(R.sum(all.map(c => R.points(S, c))) <= 3 * 11); const l = M.standing(S); assert.equal(l.length, 4); assert.ok("energy" in l.lead && "goods" in l.next); }
});

test("claims come once, and a right call brings trust; the tender goes to the lowest ask", () => {
  const S = play(begin(9), 2022), m = {type: "tender", cap: 60, years: 10}, x = G.answerTender(S, m, 0, 0); assert.equal(x.help, 0); assert.ok(x.asks.filter(a => a !== null && a !== undefined).every(a => a >= x.help && a <= 60)); assert.equal(S.mol.help.to, S.y + 10);
  assert.equal(new Set(S.mol.claims).size, S.mol.claims.length); const T = R.copy(S), q = {type: "law"}; if (M.claim(T, q)) { T.co[0].trust = 50; const a = G.answerClaim(T, q, 0, 1); assert.equal(T.co[0].trust, a.true ? 55 : 45); assert.equal(G.answerClaim(T, q, 0, 1), null, "only once"); }
});

test("the forecast on the card of a works agrees with the year that follows", () => {
  let n = 0, good = 0; for (const seed of [2, 4]) { const S = begin(seed); play(S, 2045, S => { if (S.y % 9) return; for (const src of M.SOURCES) { if (!R.knows(S, 0, "am") || src === "gas" && !S.done.m1950 || src === "coke" && S.law.coal) continue; const r = all.map(c => c).concat([4, 5, 6, 7, 8, 9]).find(r => !S.plants.some(p => p.r === r && R.KIND[p.k].place === "c")); if (r === undefined) continue; const c = M.card(S, 0, "am", r, src), T = R.copy(S); R.plant(T, {c: 0, k: "am", r, src, mw: M.size("am", S.y, src)}); const id = T.n - 1; R.year(T, true); const w = T.last.mol.works[id]; n++; if (Math.abs(w.amount - c.amount) <= .25 * c.full + 1e-9) good++; } }); }
  assert.ok(n > 10 && good >= .7 * n, `${good} of ${n}`);
});

test("sixteen whole games end inside wide bounds, and fast", () => {
  const wins = {}; let lost = 0; const t0 = Date.now(); for (let i = 0; i < 16; i++) { const S = begin(60 + i, {styles: all.map(j => WHO[(i + j) % 4]), homes: [i % 12], level: i % 3}); play(S, 2050); const end = G.over(S); assert.ok(end === "end" || end === "lost"); if (end === "lost") lost++; else { const t = G.table(S)[0]; wins[S.co[t.c].style] = (wins[S.co[t.c].style] || 0) + 1; } for (const o of S.co) assert.ok(Number.isFinite(o.money) && o.trust >= 0 && o.trust <= 100); assert.ok(JSON.stringify(S).length < 3e5); }
  assert.ok(Object.keys(wins).length >= 2 && lost <= 10, JSON.stringify(wins) + " " + lost); assert.ok(Date.now() - t0 < 16 * 6000);
});

test("a contest teaches: help that goes away, a first place that says something, a bet, and equal results share the patent", () => {
  const S = begin(3); assert.deepEqual(X.IDS.map(id => X.hint(S, id)), [3, 3, 2, 2, 1, 1, 0]); S.mol.hint = 1; assert.deepEqual(X.IDS.map(id => X.hint(S, id)), [3, 3, 3, 3, 2, 2, 1]); S.mol.hint = 0;
  for (const id of X.IDS) { const m = X.race(S, id), r = RX[id], [i, j] = m.start; assert.equal(X.risky(id, i, j), 0, id + ": the ring starts at a safe place"); assert.notEqual(r.why[j][i], "both"); assert.ok(r.score[j][i] >= 15 && r.score[j][i] <= 75, `${id}: first place ${r.score[j][i]}`); assert.equal(m.bet.ask.length, 3); assert.equal(new Set(m.bet.ask).size, 3); assert.equal(m.bet.right, r.why[j][i]); assert.ok(m.bet.ask.includes(m.bet.right) && m.bet.ask.every(w => r.why.flat().includes(w))); }
  // the help moves with what the player shows
  const go = (score, first, eased) => { const T = R.copy(S), m = X.race(T, "ammonia"); m.trials = [[{i: 0, j: 0, round: 0, burst: 0, score: first}, {i: 1, j: 0, round: 1, burst: 0, score}], [], [], []]; if (eased) m.eased = 1; m.round = m.rounds; G.answerRace(T, m, 0); return T.mol.hint; }; assert.equal(go(50, 20), 1); assert.equal(go(90, 20), 0); assert.equal(go(90, 80), -1); assert.equal(go(90, 20, 1), 1);
  // two equal results: both hold the patent, both sides of a licence
  const T = play(begin(3), 1913); delete T.done.m1913; for (const k of T.mol.know) delete k.ammonia; const m = X.race(T, "ammonia"), t = (score, round) => [{i: 2, j: 2, round, burst: 0, score}]; m.trials = [t(80, 2), t(50, 0), t(80.3, 1), t(40, 0)]; m.round = m.rounds; assert.equal(X.bet(m, m.bet.right), true); const had = T.mol.judge[0][0], tech = T.mol.age.map(a => a.tech), x = G.answerRace(T, m, 0);
  assert.equal(x.win, 2); assert.equal(x.tie, 0); assert.deepEqual([T.mol.patent.ammonia.c, T.mol.patent.ammonia.with], [2, 0]); assert.equal(T.mol.judge[0][0], had + 1, "a right bet counts as a judgement"); near(T.mol.age[0].tech - tech[0], .8 + M.RULE2.bonus, 1e-6); near(T.mol.age[2].tech - tech[2], .803 + M.RULE2.bonus, 1e-6);
  for (const c of [0, 2]) assert.equal(M.recipe(T, c, "ammonia").from, "own"); const l = M.skill(T, 1, "am", "coke"); assert.equal(M.recipe(T, 1, "ammonia").from, "licence"); assert.deepEqual(l.to.filter(a => a[0] === 2 || a[0] === 0).map(a => a[1]), [M.RULE2.fee / 2, M.RULE2.fee / 2]);
  const log = T.mol.log.ammonia; assert.deepEqual([log.win, log.tie, log.trials[0][0].length], [2, 0, 5]); assert.deepEqual(log.start, m.start);
});

test("the first place has one clear reason, the bet asks nothing that would help more, and the own team plays like a calm rival", () => {
  for (const id of X.IDS) { const r = RX[id], [i, j] = X.ring(id), at = w => { const [a, b] = r.way[w] || [0, 0]; return (r.score[j + b] || [])[i + a] ?? -1; };
    assert.ok(clear(id, i, j), `${id}: the first place ${i},${j} has no clear reason, run tools/game/one-mol-balance.mjs begins`); assert.ok(at(r.why[j][i]) > r.score[j][i], `${id}: the way out of the first reason helps`);
    for (let seed = 1; seed <= 12; seed++) for (const w of X.race(begin(seed), id).bet.ask) if (w !== r.why[j][i]) assert.ok(at(w) <= Math.max(at(r.why[j][i]), r.score[j][i]), `${id}: "${w}" would help more than "${r.why[j][i]}"`); }
  // "Let my team do it": the same search with the skill of a calm rival, whatever the strength of the game
  const search = (id, g, level, equal) => { X.RIVALS.equal = equal; const S = {rnd: g * 7919 + 13, level, co: [{style: "you"}]}, m = X.race(S, id); while (m.round < m.rounds) { m.trials[0].push(X.trial(m, ...X.rival(S, m, 0))); m.round++; } return m.trials[0]; }, points = l => X.best(l)?.score || 0;
  try { let own = 0, strong = 0; for (const id of X.IDS) for (let g = 1; g <= 60; g++) { const l = search(id, g, 2, false); assert.deepEqual(l, search(id, g, 0, true)); own += points(l); strong += points(search(id, g, 2, true)); } assert.ok(own < .93 * strong, `own team ${own}, strong rivals ${strong}`); } finally { X.RIVALS.equal = true; }
});

test("reading the sentence is the best way to win a contest for whoever does not know the reaction yet", () => {
  for (const id of X.IDS) { const [reads, copies, numbers, knows] = ["reads", "copies", "numbers", "knows"].map(k => learn(id, k, 1, 400).won), all4 = `${id}: reads ${reads.toFixed(0)}, copies ${copies.toFixed(0)}, numbers ${numbers.toFixed(0)}, knows ${knows.toFixed(0)}: after new maps run tools/game/one-mol-balance.mjs begins`; assert.ok(reads >= 42 && reads <= 70, all4); assert.ok(reads > copies + 8 && reads > 2 * numbers && knows >= reads, all4); }
});

test("claims follow the calendar, an idea judged wrongly comes back, and the lab book remembers", () => {
  let wrong = 0, back = 0; const first = {};
  for (let seed = 1; seed <= 12; seed++) { const S = begin(seed), l = []; while (S.y < 2050 && !G.over(S)) for (const m of G.tick(S, 0)) { if (m.claim) { const x = CLAIMS.find(x => x.id === m.claim), old = l[l.length - 1], right = (seed + l.length) % 3 > 0; if (old) assert.ok(!(old.x.tag === x.tag && old.x.true === x.true), "the same idea with the same truth twice in a row"); assert.ok(S.y >= x.from && S.y <= x.to); G.answerClaim(S, m, 0, right ? x.true : 1 - x.true); l.push({x, right}); (first[S.y] ||= []).push(x.about); } if (m.type === "race") { X.bet(m, m.bet.right); G.answerRace(S, m, 0); } else if (m.type === "sign") G.answerSign(S, m, 0, 0); else if (m.type === "lot") G.answerLot(S, m, 0, 0); else if (m.type === "law") G.answerLaw(S, m, 0, false, 0, []); else if (m.type === "tender") G.answerTender(S, m, 0, null); else if (m.type === "week") G.answerWeek(S, m, 0, 0); }
    l.forEach((a, i) => { if (a.right || i > l.length - 4) return; wrong++; if (l.slice(i + 1, i + 4).some(b => b.x.tag === a.x.tag || M.ideaOf(a.x.tag) && M.ideaOf(b.x.tag) === M.ideaOf(a.x.tag))) back++; });
    const ideas = M.ideas(S); assert.deepEqual(ideas.map(i => i.id), IDEAS.map(i => i.id)); assert.ok(ideas.every(i => i.seen)); assert.ok(ideas.find(i => i.id === "cool").used, "a right bet on the flame"); if (S.mol.log.plasma) assert.ok(ideas.find(i => i.id === "cool").kept, "two right bets on a flame, many years apart"); assert.ok(ideas.every(i => !i.kept || i.used)); }
  assert.ok(back > .6 * wrong, `${back} of ${wrong} came back`); assert.ok(first[1900].filter(a => a === "water").length > 6 && first[1960].filter(a => a === "gas").length > 3, JSON.stringify(first));
});

test("the past for the charts: prices as the game had them, and what was made at home", () => {
  const S = play(begin(5), 1955), l = M.prices(S, "bread", 60); assert.equal(l.length, 61); assert.equal(l[60][0], 1955); assert.ok(l.every(a => a[1] > 0)); near(l[60][1], M.worldPrice(S, "bread"), 1); const v = l.map(a => a[1]); assert.ok(Math.max(...v) > 1.8 * Math.min(...v), "prices jump");
  const h = S.hist[S.hist.length - 1], B = S.last.mol; assert.equal(h.length, 16); near(h[10], 1000 * R.sum(B.home.bread) / B.need.bread, 1); near(h[12], 1000 * M.parts(B, 0), 1);
});

test("a works needs a power station of its own company that reaches it, and a crown needs a twentieth of the homes", () => {
  const S = play(begin(6), 1930), r = S.co[0].home; S.co[0].money = 1e6; S.works = []; S.plants = S.plants.filter(p => !R.KIND[p.k].mol); assert.equal(R.may(S, 0, "am", r, 0, "coke").ok, true); S.plants = S.plants.filter(p => p.c !== 0); assert.equal(R.may(S, 0, "am", r, 0, "coke").why, "far");
  for (let q = 0; q < R.NR; q++) S.h[0][q] = 0; S.mol.age[0].tech = 99; assert.notEqual(M.standing(S).lead.tech, 0);
});

test("one order for buying power and selling goods: no works regrets the power it has bought, and equal works never change places", () => {
  let years = 0; for (const seed of [3, 17]) play(begin(seed), 2050, (S, m) => { if (m || !S.last || !S.last.mol) return; const B = S.last.mol; for (const id in B.works) { const w = B.works[id]; if (w.k === "hy" || !w.amount) continue; years++; assert.ok(w.income - w.cost - w.fee >= -.01, `${seed} ${S.y} works ${id} (${w.k}) lost ${w.income - w.cost - w.fee} on raw material and power`); }
    for (const x of ["bread", "fuel"]) { const sold = R.sum(Object.values(B.works).filter(w => w.good === x).map(w => w.home)); assert.ok(sold <= B.need[x] * 1.001, "more sold at home than needed"); } });
  assert.ok(years > 300);
});

test("the card shows the six moments that it counts, and for a works that stands what it really does", () => {
  let n = 0, off = 0, other = 0, miss = 0; for (const seed of [2, 5]) { const S = begin(seed); while (S.y < 2050 && !G.over(S)) { play(S, S.y + 9); if (G.over(S)) break;
    for (const p of S.plants) { if (!R.KIND[p.k].good || p.rest >= S.y - 1) continue; const x = M.card(S, p.c, p.k, p.r, p.k === "am" ? p.src : undefined, p); near(x.when.reduce((a, w, i) => a + w.on * R.WS[i], 0) * 8760 * M.RULE2.run, x.hours, 1); assert.equal(x.when.length, 6); x.when.forEach(w => assert.ok(w.on === 0 || w.p < x.pays, "it pays more than it can")); assert.equal(x.cost, 0);
      if (p.k !== "am") continue; for (const z of M.sources(S, p.c, p)) { if (z.why === "know" || z.why === "law") continue; const T = R.copy(S), q = T.plants.find(a => a.id === p.id); if (z.src !== p.src) { const m = M.make("am", S.y, z.src); Object.assign(q, {src: z.src, e: m.e, raw: m.raw, mw: p.full * m.e * 1e3 / (8760 * M.RULE2.run), rest: S.y - 1}); } R.year(T, true); const w = T.last.mol.works[p.id]; if (!w) continue; const d = Math.abs(w.amount - z.amount) / p.full; if (z.src === p.src) { n++; off += d; } else { other++; miss += d; } } } } }
  assert.ok(n > 15 && other > 15); assert.ok(off / n < .08, `the present source is ${off / n} of full load off`); assert.ok(miss / other < .1, `another source is ${miss / other} of full load off`);
});

test("whoever makes a claim stands by it", () => {
  let n = 0; for (const seed of [1, 4]) { const S = begin(seed); while (S.y < 2050 && !G.over(S)) for (const m of G.tick(S, -1)) { if (m.claim) { const x = CLAIMS.find(x => x.id === m.claim), c = S.co.findIndex(o => o.style === x.who), z = G.answerClaim(S, m, -1); assert.ok(c > 0); assert.equal(z.ok[c], !!x.true); n++; } answer(S, m); } }
  assert.ok(n > 10);
});

// ---------- the balance
test("the balance file is up to date and keeps its promises", {skip: !fs.existsSync(FILE)}, () => {
  const B = JSON.parse(fs.readFileSync(FILE, "utf8"));
  // the first games play again as they are written; when the maps of the contests or the claims have changed since, the file has to be written again (node tools/game/one-mol-balance.mjs)
  assert.equal(data(), B.data, "maps or claims have changed: run tools/game/one-mol-balance.mjs again");
  B.first.four.forEach((l, level) => l.slice(0, 2).forEach((r, i) => assert.deepEqual(row(game(four(i, level))), r, `strength ${level}, game ${i + 1}`))); B.first.careful.forEach((l, level) => assert.deepEqual(row(game(alone(0, level))), l[0], `careful, strength ${level}`));
  for (const x of B.four) { const w = WHO.map(s => x.wins[s]); assert.ok(Math.abs(R.sum(w) + x.lost - 1) < .01); assert.ok(Math.max(...w) <= .45 && Math.min(...w) >= .08, `strength ${x.level}: ${w}`); assert.ok(x.lost <= .35); }
  const c = B.careful.map(x => x.wins); assert.ok(c[0] > c[2], c.join(" ")); assert.ok(c[1] >= .3 && c[1] <= .6, "careful against steady: " + c[1]); B.careless.forEach((x, l) => assert.ok(x.wins < B.careful[l].wins, "knowledge wins")); assert.ok(B.others.onlywork.wins <= .2, "only works: " + B.others.onlywork.wins); assert.ok(B.others.knows.wins >= c[1] - .06);
  for (const x of B.four) assert.ok(x.bread >= .85, `strength ${x.level}: fertiliser is made in Denmark in 2050 in ${x.bread} of the games`);
});
