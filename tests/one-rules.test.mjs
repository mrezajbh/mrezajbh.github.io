// Tests of the rules of the mode "One Denmark" (assets/js/game/one/: rules, council, week, minds, game). They need no page. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import * as R from "../assets/js/game/one/rules.js";
import * as C from "../assets/js/game/one/council.js";
import * as W from "../assets/js/game/one/week.js";
import * as G from "../assets/js/game/one/game.js";
import {aims, STYLE} from "../assets/js/game/one/minds.js";

const near = (a, b, e, m = "") => assert.ok(Math.abs(a - b) <= e, `${m} ${a} is not ${b}`), four = [0, 1, 2, 3], NAMES = ["you", "engineer", "treasurer", "forester"];
const answer = (S, m) => m.type === "sign" ? G.answerSign(S, m, -1) : m.type === "draft" ? G.draftStep(S, m, -1) : m.type === "lot" ? G.answerLot(S, m, -1) : m.type === "law" ? G.answerLaw(S, m, -1) : G.answerWeek(S, m, -1);
const play = (S, to, each = () => {}) => { while (S.y < to && !G.over(S)) { const ms = G.tick(S, -1); each(S); for (const m of ms) { const x = answer(S, m); each(S, m, x); } } return S; };
// a game that stands in a certain year, with one more year counted so that the books are there
const at = (y, seed = 1) => { const S = G.begin({seed}); S.y = y; R.year(S, true); return S; };

test("the money closes: every company has what it had, plus the profit of the year, less what the owners take", () => {
  const S = G.begin({seed: 4}); let n = 0;
  while (S.y < 2050 && !G.over(S)) {
    const T = R.copy(S), before = T.co.map(o => o.money), y = S.y; R.year(T);                       // the year alone, without the orders
    const hit = new Set(T.news.filter(x => x[0] === "broke" || x[0] === "again").map(x => x[1].c)), acc = T.last.acc;
    for (const c of four) { const a = acc[c], parts = a.homes + a.bought + a.sold + a.fuel + a.rent + a.fuels + a.heat + a.keep + a.lines + a.hire + a.interest + a.office + a.tax, e = 1e-6 * (1 + a.homes);
      near(a.profit, parts, e, `${y}, company ${c}: profit`); if (!hit.has(c)) near(T.co[c].money, before[c] + a.profit + a.owners, e, `${y}, company ${c}: money`);
      assert.ok(a.owners <= 0 && (a.owners === 0 || T.co[c].money >= R.RULE.purse * a.homes - 1e-6 || hit.has(c)), "the owners take only what lies above one yearly bill"); n++; }
    near(R.sum(acc.map(a => a.hire)), 0, 1e-6 * R.bill(S), `${y}: what one pays for hired power, another gets`);
    if (y < 1960) near(-R.sum(acc.map(a => a.bought)), R.sum(acc.map(a => a.sold + a.rent)), 1e-4 * R.bill(S), `${y}: what is bought is sold`);
    near(R.sum(T.last.made), R.sum(acc.map(a => a.out)), y < 1960 ? 1e-9 : R.country(y) * 8760 / 1e6, `${y}: power of the stations`);
    for (const m of G.tick(S, -1)) answer(S, m);
  }
  assert.ok(n > 400);
});

test("homes: no share below nothing, and the four together never have more than all", () => {
  play(G.begin({seed: 6}), 2050, S => { for (let r = 0; r < R.NR; r++) { const l = S.h.map(h => h[r]); assert.ok(Math.min(...l) >= -1e-12 && R.sum(l) <= 1 + 1e-9, `${S.y} ${R.NAMES[r]} ${l}`); } });
});

test("the same seed gives the same game, another seed another one, and saving in the middle changes nothing", () => {
  const whole = play(G.begin({seed: 7}), 2050), half = play(G.begin({seed: 7}), 1950), saved = JSON.stringify(half), rest = play(JSON.parse(saved), 2050);
  assert.equal(JSON.stringify(rest), JSON.stringify(whole)); assert.ok(saved.length < 2e5, "a saved game stays small");
  assert.notEqual(JSON.stringify(play(G.begin({seed: 8}), 1900).co), JSON.stringify(play(G.begin({seed: 7}), 1900).co));
});

test("orders are refused for the right reason", () => {
  const why = (S, k, r, over) => R.may(S, 0, k, r, over).why, home = 8;
  assert.equal(R.may(at(1860), 0, "st", home).ok, true);
  assert.equal(why(at(1900), "nu", home), "know");                   // nuclear power is not known in 1900
  { const S = at(1965); assert.equal(why(S, "nu", home), "know"); S.law.atom = 1; S.co[0].inv.nu = 1; assert.notEqual(why(S, "nu", home), "know"); S.co[0].trust = 5; S.co[0].money = 1e6; assert.equal(why(S, "nu", home), "trust"); }
  { const S = at(2005); assert.equal(R.PLACES[2].s, 0); assert.equal(why(S, "se", 2), "place"); }   // region 2 has no place at sea
  { const S = at(1860), far = [...Array(R.NR).keys()].find(r => r !== home && !R.NEAR[home].some(([b]) => b === r) && R.PLACES[r].p); assert.equal(why(S, "st", far), "far"); }
  { const S = at(1860); for (let i = 0; i < R.PLACES[home].p; i++) R.plant(S, {c: 1, k: "st", r: home, mw: 1}); assert.equal(why(S, "st", home), "full"); }
  { const S = at(1860); for (let i = 0; i < R.crews(S.y, S.co[0]); i++) S.works.push({what: "plant", c: 0, k: "wm", r: 0, mw: 1, over: 0, cost: 1, y0: S.y, ready: S.y + 9}); assert.equal(why(S, "st", home), "crew"); }
  { const S = at(1860); S.co[0].money = -1e6; assert.equal(why(S, "st", home), "money"); assert.equal(R.mayCourt(S, 0, home).why, "money"); }
  { const S = at(1860); S.co[0].money = 1e6; assert.equal(R.court(S, 0, home).ok, true); assert.equal(R.court(S, 0, home).why, "busy"); }
  { const S = at(1880); assert.equal(R.mayLine(S, 0, 0).why, "know"); const T = at(1950), l = R.LINKS.findIndex(([a, b]) => a !== home && b !== home); assert.equal(R.mayLine(T, 0, l).why, "far"); }
});

test("an order costs what the question said, and the station stands when the time of building is over", () => {
  const S = at(1860), m = R.may(S, 0, "st", 8), had = S.co[0].money; R.build(S, 0, "st", 8); near(S.co[0].money, had - m.cost, 1e-9);
  const n = S.plants.length; for (let i = 0; i <= R.KIND.st.build; i++) R.year(S, true); assert.equal(S.plants.length, n + 1);
});

test("an old station may be taken over by anybody, who pays its owner a fifth; the last three of a company are safe", () => {
  const S = at(1900), mine = r => R.plant(S, {c: 1, k: "co", r, mw: 1}), p = mine(8); S.co[0].money = 1e6;
  assert.equal(R.may(S, 0, "co", 8).why, "full"); p.y0 = S.y - 60;
  const few = S.plants.filter(q => q.c === 1).length; assert.equal(R.open(S, p), few > R.RULE.keeps);
  for (let r = 0; S.plants.filter(q => q.c === 1).length <= R.RULE.keeps; r++) mine(r);
  const m = R.may(S, 0, "co", 8); assert.equal(m.ok, true); assert.equal(m.pays, 1); const had = S.co[1].money; R.build(S, 0, "co", 8, m.over); near(S.co[1].money - had, m.cost * R.RULE.buyout / (1 + R.RULE.buyout), 1e-9);
});

test("the CO2 account ends the game, and only when it is empty", () => {
  const S = at(1990); S.used = R.limit(S) - 1; assert.equal(G.over(S), ""); S.used = R.limit(S) + .1; assert.equal(G.over(S), "lost");
  assert.deepEqual([0, 1, 2].map(level => R.limit({level})), R.RULE.limits);
});

test("crowns wander: whoever holds a crown cannot win it at the next end of an age, and a company needs its part of all homes", () => {
  const S = at(1890); S.h = [.4, .3, .2, R.RULE.crown * .9].map(x => Array(R.NR).fill(x)); S.co.forEach((o, c) => { o.age.fair = 1; o.age.pay = 1 - .01 * c; o.age.mwh = 1; o.age.co2 = 1 - .1 * c; });
  const a = R.crown(S, null); assert.equal(a.big, 0); assert.equal(a.cheap, 2); assert.equal(a.clean, 2);     // company 3 is cheaper and cleaner, but too small
  assert.deepEqual([R.held(S).big, R.held(S).cheap], [0, 2]); S.y = 1930; assert.equal(R.crown(S, null).big, 1); S.y = 1970; assert.equal(R.crown(S, null).big, 0);
  assert.equal(R.points(S, 0) >= R.RULE.crowns[0] + R.RULE.crowns[2], true);
});

test("the hardest week: a reserve helps, nobody is dark for longer than the rule says, and the largest stations fail", () => {
  const S = play(G.begin({seed: 3}), 1970); assert.equal(S.y, 1970); const T = R.copy(S); T.last = S.last; delete T.done.m1970;
  const bare = W.week(R.copy(T), [0, 0, 0, 0]), safe = W.week(R.copy(T), [.3, .3, .3, .3]);
  assert.equal(bare.steps.length, W.STEPS); for (const c of four) { assert.ok(safe.dark[c] <= bare.dark[c] + 1e-12); assert.ok(bare.dark[c] <= W.MOST + 1e-12); }
  assert.equal(bare.hit.k, bare.hits[0].k); assert.equal(bare.hits.length, Math.ceil(R.RULE.hits[2]));
});

test("the vote: votes add up to a hundred, a law passes with more yes than no, and talk moves the towns", () => {
  const S = at(1960), b = C.ballot(S, "atom"); assert.equal(R.sum(b.votes) + b.town, 100);
  for (const sides of [[1, 1, 1, 1], [0, 0, 0, 0], [1, 0, 1, 0]]) { const x = C.count(b, sides); assert.equal(x.pass, x.yes > x.no); near(x.yes + x.no, 100, 1e-9); assert.ok(C.count(b, sides, 1).yes >= x.yes); }
});

test("computer companies play for two crowns that they do not hold; calm ones for none", () => {
  const S = play(G.begin({seed: 2}), 1935), h = R.held(S);
  for (const c of four) { const l = aims(S, c, 2); assert.equal(l.length, 2); for (const k of l) assert.notEqual(h[k], c); assert.equal(aims(S, c, 0).length, 0); }
});

test("twelve whole games end without an error and inside wide bounds", () => {
  const wins = {}; let lost = 0, broke = 0;
  for (let i = 0; i < 12; i++) {
    const styles = four.map(j => NAMES[(i + j) % 4]), S = G.begin({seed: 40 + i, styles, homes: [[8, 11, 4, 0], [2, 5, 9, 10], [7, 1, 3, 6]][i % 3], level: 2}), last = {};
    play(S, 2050, (S, m, x) => { if (m && m.type === "week") { for (const k in x.won) { if (x.won[k] >= 0) assert.notEqual(x.won[k], last[k], `${S.y}: the crown ${k} did not wander`); if (x.won[k] >= 0) last[k] = x.won[k]; } assert.ok(Math.max(...x.dark) <= W.MOST + 1e-12); } });
    const end = G.over(S); assert.ok(end === "end" || end === "lost", `game ${i} stops in ${S.y}`); if (end === "lost") lost++;
    for (const o of S.co) { assert.ok(Number.isFinite(o.money) && o.trust >= 0 && o.trust <= 100); broke += o.broke; }
    assert.ok(S.used > 100 && S.F > 0 && S.hist.length > 20); const t = G.table(S); wins[styles[t[0].c]] = (wins[styles[t[0].c]] || 0) + 1; assert.ok(t[0].points <= 4 * R.sum(R.RULE.crowns));
  }
  assert.ok(Object.keys(wins).length >= 2, "more than one character wins"); assert.ok(Math.max(...Object.values(wins)) <= 9); assert.ok(lost <= 9 && broke <= 12, `${lost} lost, ${broke} broke`);
  assert.deepEqual(Object.keys(STYLE).slice(0, 4).sort(), [...NAMES].sort());
});
