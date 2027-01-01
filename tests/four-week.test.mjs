// The hardest week of the main game (assets/js/game/four/week.js and weekroom.js): the clock waits for it, the power adds up in every step, the page's worst case holds, who prepares and gives orders fares better than who does nothing,
// and games that were saved before go on. Nothing here compares numbers digit by digit: the last digits differ between versions of Node.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import * as CT from "../assets/js/game/four/contest.js";
import * as WK from "../assets/js/game/four/week.js";
import {WEEKS} from "../assets/js/game/one/week.js";
import {RULE, AGES} from "../assets/js/game/four/rules.js";
import * as E from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";
import {light} from "../assets/js/game/week.js";
import {graph} from "../assets/js/game/four/weekroom.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url)), sum = l => l.reduce((a, b) => a + b, 0), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b)), CO = [0, 1, 2, 3], R = RULE.week;
// a game of the computer that stops at each hardest week and shows it to look(L, y) before it goes on
const cache = new Map();
const game = (seed, level, look) => { const L = createFour({seed, level, homes: [8, 11, 4, 0], era, contest: CT, week: WK, minds: (api, c) => mind(api, c, api.Z.level, c ? undefined : "you")}); let n = 0;
  while (L.year < 2050 - 1e-6 && !L.Z.over && n++ < 9000) {
    if (L.Z.week.open) { look(L, L.Z.week.open.y); if (L.Z.week.open) L.survive(WK.whole(L, L.Z.week.open.y, L.skill())); }
    else if (L.Z.chem.open) { L.settle(CT.finish(L, CT.begin(L, L.Z.chem.open.id, L.skill()), L.skill()), true); if (L.Z.chem.open) L.prize(0, "keep"); }
    else if (L.Z.chest.open >= 0) L.word(-1);
    else if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else L.tick(.1); }
  return L; };
// the weeks of three games: what the rules know before each of them
const weeks = () => { if (!cache.size) for (const seed of [4242, 77, 900]) game(seed, 1, (L, y) => cache.set(`${seed}.${y}`, {D: WK.prepare(L, y), y, seed, worst: CO.map(c => WK.outlook(WK.prepare(L, y), c, 0, true, 1)), save: L.save()})); return [...cache.values()]; };
const run = (D, reserve = [0, 0, 0, 0], brain = null) => { const S = WK.start(D, reserve); while (S.i < WK.STEPS) { if (brain) brain(S); WK.step(S); } return S; };

test("the weeks are the six of One Denmark, and each comes in the last winter of an age", () => {
  assert.deepEqual(WK.WEEKS, WEEKS); assert.deepEqual(WK.YEARS, AGES.slice(1)); assert.equal(WK.STEPS, 7 * WK.DAY); assert.equal(R.hits.length, WK.YEARS.length); assert.ok(R.from[0] + R.from[1] + WK.DAY <= WK.STEPS, "a station that fails runs again before the week is over");
  for (const seed of [1, 2, 3, 4, 5, 6]) { const l = WK.YEARS.map(y => WK.which({seed}, y)); assert.equal(new Set(l).size, l.length, "no week comes twice in a game"); }
});

test("the clock waits for the week, and the same game has the same week", () => {
  const log = [], play = () => { const L = createFour({seed: 7, level: 1, homes: [8, 11, 4, 0], era, week: WK, on: (e, d) => log.push([e, d]), minds: (api, c) => mind(api, c, 1, c ? undefined : "you")}); while (!L.Z.week.open && L.year < 1931) { if (L.Z.chest.open >= 0) L.word(-1); if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else L.tick(.1); } return L; };
  const L = play(), y = L.year; assert.ok(y > 1929 && y < 1929.3, String(y)); L.tick(3); assert.equal(L.year, y); assert.equal(L.Z.week.open.y, 1930);
  const half = WK.start(WK.prepare(L, 1930)); WK.step(half); assert.equal(L.survive(half), null, "a week that is not over changes nothing");
  const trust = L.co.map(p => p.trust), S = WK.whole(L, 1930, L.skill()), x = L.survive(S); assert.ok(x); assert.equal(L.Z.week.open, null); assert.deepEqual(L.Z.week.log[1930], x); L.tick(.1); assert.ok(L.year > y);
  CO.forEach(c => assert.ok(near(x.trust[c], Math.min(100, trust[c] + x.trust[c]) - trust[c], 1e-6))); assert.ok(near(sum(x.paid), 0), "what one company pays for borrowed power, others get"); assert.deepEqual(log.filter(e => /^week/.test(e[0])).map(e => e[0]), ["week", "weekend"]);
  const B = play(), b = B.survive(WK.whole(B, 1930, B.skill())); x.dark.forEach((d, c) => assert.ok(near(d, b.dark[c], 1e-4))); assert.deepEqual(b.hits.map(h => [h.c, h.k, h.a, h.from]), x.hits.map(h => [h.c, h.k, h.a, h.from]));
});

test("in every step the power adds up: what is missing is borrowed or dark, and nobody gets more than there is", () => {
  for (const {D} of weeks()) {
    const S = run(D); for (const s of S.steps) { for (const c of CO) { assert.ok(s.lost[c] >= -1e-12 && s.lost[c] <= s.need[c] + 1e-12); if (!D.pool) assert.ok(s.lost[c] <= s.owe[c] + 1e-9); } assert.ok(s.lit.every(v => v >= 0 && v <= 1)); if (sum(s.lost) < 1e-12) assert.ok(s.lit.every(v => v > .999 || D.P.some(g => g.part[4] > 0))); }
    // the largest stations stand still for a day, and not before they fail
    for (const h of S.hits) { assert.ok(h.from >= R.from[0] && h.from < R.from[0] + R.from[1]); S.steps.forEach(s => { if (s.i >= h.from && s.i < h.from + WK.DAY) assert.ok(s.hit.includes(h.c)); }); }
    CO.forEach(c => assert.equal(S.hits.filter(h => h.c === c).length <= R.hits[WK.YEARS.indexOf(D.y)], true));
    // nothing changed: the same week again
    CO.forEach(c => assert.ok(near(WK.again(S, c), S.dark[c], 1e-9)));
  }
});

test("the week is not worse than the worst case on the page", () => {
  let some = 0; for (const {D, worst} of weeks()) { const S = run(D); CO.forEach(c => { const h = S.dark[c] * WK.HOURS; if (h > .1) some++; assert.ok(h <= worst[c].dark * 1.04 + .05, `${D.y}: ${h.toFixed(2)} h, the page said ${worst[c].dark.toFixed(2)} h`); }); }
  assert.ok(some > 3, "the test has weeks with homes in the dark");
});

test("who rents a reserve and gives orders has fewer dark hours than who does nothing", () => {
  let none = 0, both = 0, orders = 0, n = 0, few = 0, less = 0; for (const {D, worst} of weeks()) for (const c of CO) { if (worst[c].dark < 1) continue; n++; const others = S => { for (const d of CO) if (d !== c) WK.think(S, d, 1); }, all = S => { for (const d of CO) WK.think(S, d, d === c ? 2 : 1); };
    const a = run(D, [0, 0, 0, 0], others).dark[c], b = run(D, [0, 0, 0, 0], all).dark[c], z = run(D, CO.map(d => d === c ? .3 : 0), all).dark[c]; none += a; orders += b; both += z; if (worst[c].dark < 8) { few += a; less += b; } assert.ok(z <= a + 1e-9); }
  assert.ok(n > 8); assert.ok(orders < .98 * none, `${orders} against ${none}`); assert.ok(both < .5 * none, `${both} against ${none}`); assert.ok(few > 0 && less < .9 * few, `where little is missing the orders help most: ${less} against ${few}`);
  // each order lasts a day and can be given twice
  const {D} = weeks()[0], S = WK.start(D); assert.equal(WK.order(S, 0, "save"), true); assert.equal(WK.order(S, 0, "save"), false, "it is running"); for (let i = 0; i < WK.DAY; i++) WK.step(S); assert.equal(WK.order(S, 0, "save"), true); for (let i = 0; i < WK.DAY; i++) WK.step(S); assert.equal(WK.can(S, 0, "save"), false);
  const need = S.steps.map(s => s.need[0]), plain = WK.forecast(D, 0).need; for (let i = 0; i < 2 * WK.DAY; i++) assert.ok(near(need[i], plain[i] * (1 - R.save), 1e-6));
});

test("a reserve costs the same part of the income in every age, and nobody pays for what it does not take", () => {
  for (const {D} of weeks()) for (const c of CO) { assert.equal(WK.reserveCost(D, c, 0), 0); if (D.size[c] > 0) assert.ok(near(WK.reserveCost(D, c, .2) / D.size[c], .2 * R.rent)); }
});

test("saved games of the earlier editions go on, and a game that was left in the middle of a week waits there again", () => {
  const {save, y} = weeks().find(w => w.y === 1970), L = createFour({save, era, contest: CT, week: WK}); assert.equal(L.Z.week.open.y, y); const z = L.year; L.tick(2); assert.equal(L.year, z); assert.ok(L.survive(WK.whole(L, y, L.skill())));
  const old = JSON.parse(JSON.stringify(save)); delete old.week; old.wait = null; const O = createFour({save: old, era, contest: CT, week: WK}); assert.equal(O.Z.week.open, null); assert.equal(O.Z.week.i, 1, "the week of 1930 is over, the one of 1970 comes now"); O.tick(.1); assert.equal(O.Z.week.open.y, 1970);
  const late = JSON.parse(JSON.stringify(weeks().find(w => w.y === 2010).save)); delete late.week; const P = createFour({save: late, era, contest: CT}); P.tick(.6); const after = JSON.parse(JSON.stringify(P.save())); delete after.week; const Q = createFour({save: after, era, contest: CT, week: WK}); assert.equal(Q.Z.week.i, 3, "only the week of 2050 is still to come"); const q = Q.year; Q.tick(.1); assert.ok(Q.year > q);
  // without week.js there is none
  const N = createFour({save: old, era, contest: CT}); N.tick(.1); assert.equal(N.Z.week.open, null);
});

test("the drawing of the week has a place for every step, and night where the sun is down", () => {
  const {D} = weeks()[0], F = WK.forecast(D, 0), g = graph({w: 358, h: 116, q: D, need: F.need, have: F.have, low: F.low}); assert.ok(!/NaN|Infinity|width="-/.test(g.svg)); assert.equal((g.svg.match(/<text /g) || []).length, 7);
  const S = run(D), r = graph({w: 358, h: 98, q: D, need: F.need, have: F.have, run: true}); WK.start(D); for (const i of [1, 9, 30, 56]) assert.ok(!/NaN|Infinity|width="-/.test(r.live(S.steps.slice(0, i), S.hits.filter(h => h.c === 0), [["save", i - 1], ["hot", i]])));
  const noon = light(43 * 24 + 12), night = light(43 * 24); assert.ok(noon > .9 && night < .1);
});

test("the page knows every window and every order of the week", () => {
  const read = f => fs.readFileSync(ROOT + "assets/js/game/four/" + f, "utf8"), room = read("weekroom.js"), main = read("main.js"), sheets = read("sheets.js"), css = fs.readFileSync(ROOT + "assets/css/four.css", "utf8");
  for (const d of [...new Set([...room.matchAll(/data-do="(wk\w+)"/g)].map(m => m[1]))]) assert.match(room, new RegExp(`${d}\\(`), d); for (const o of WK.ORDERS) assert.match(room, new RegExp(`${o}:"`)); assert.match(main, /week:WK/); assert.match(main, /call\(6\)/); assert.match(sheets, /LOCK=\[[^\]]*"week","weekend"/); for (const k of ["wk-h", "wk-c", "wk-p", "wk-l", "wk-o", "wk-g", "wk-r", "wk-s"]) assert.ok(css.includes("." + k), k);
});
