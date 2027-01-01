// The storm floods of the main game (assets/js/game/four/flood.js and storm.js): the clock waits for them, the earth adds up, homes move to those who saved them and leave those who did not,
// and games that were saved before go on. Nothing here compares numbers digit by digit: the last digits differ between versions of Node.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import * as CT from "../assets/js/game/four/contest.js";
import * as WK from "../assets/js/game/four/week.js";
import * as FL from "../assets/js/game/four/flood.js";
import {createStorm} from "../assets/js/game/four/storm.js";
import {RULE} from "../assets/js/game/four/rules.js";
import {PLAYS, createFlood, earth} from "../assets/js/game/flood.js";
import {STORMS} from "../assets/js/game/storms.js";
import {MOMENTS} from "../assets/js/game/moments.js";
import {era} from "../assets/js/game/state.js";

const sum = l => l.reduce((a, b) => a + b, 0), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b)), CO = [0, 1, 2, 3], R = RULE.flood, IDS = FL.DAYS.map(d => d[0]);
// a game of the computer up to a year. It stops at a storm, unless storm is given: then storm(L) brings it through
const play = (seed, year, {flood = FL, on, storm, homes = [8, 11, 4, 0]} = {}) => { const L = createFour({seed, level: 1, homes, era, contest: CT, week: WK, ...(flood ? {flood} : {}), on, minds: (api, c) => mind(api, c, api.Z.level, c ? undefined : "you")}); let n = 0;
  while (L.year < year - 1e-6 && !L.Z.over && n++ < 9000) {
    if (L.Z.flood.open) { if (!storm) break; storm(L); }
    else if (L.Z.week.open) L.survive(WK.whole(L, L.Z.week.open.y, L.skill()));
    else if (L.Z.chem.open) { L.settle(CT.finish(L, CT.begin(L, L.Z.chem.open.id, L.skill()), L.skill()), true); if (L.Z.chem.open) L.prize(0, "keep"); }
    else if (L.Z.chest.open >= 0) L.word(-1);
    else if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else L.tick(Math.min(.1, year - L.year)); }
  return L; };
// the games at the evening before each storm, saved: the two storms of three games, and the first storm of a player from the north, who has no office on that coast yet
let cache = null;
const eves = () => { if (!cache) { cache = []; for (const seed of [4242, 77, 900]) play(seed, 2024.5, {storm: L => { cache.push({seed, id: L.Z.flood.open.id, save: L.save()}); L.calmed(FL.whole(L, L.Z.flood.open.id, L.skill())); }}); cache.push({seed: 5, id: "1872", save: play(5, 1874, {homes: [0, 11, 4, 8]}).save()}); } return cache; };
const again = (save, on) => createFour({save, era, contest: CT, week: WK, flood: FL, on});
const shares = L => L.share.map(l => [...l]);

test("the storms are those of Defend the coast, with their places, their heights and their earth; only the hands are others", () => {
  assert.deepEqual(IDS, ["1872", "2023"]);
  for (const {id, save} of eves()) { const L = again(save), F = FL.create(L, id, [1, 1, 1, 1]), O = createFlood(id); assert.equal(F.mine.length, PLAYS[id].crews); assert.equal(F.P.length, O.P.length);
    F.P.forEach((q, i) => { for (const k of ["n", "area", "real", "top", "start"]) assert.equal(q[k], O.P[i][k]); }); assert.ok(R.rate[id] > 0 && R.rate[id] < PLAYS[id].rate); }
  for (const [id, y] of FL.DAYS) { const s = STORMS.find(s => s.id === id); assert.equal(String(Math.floor(y)), id); assert.ok(s.at.length >= PLAYS[id].at.length); }
});

test("the clock waits for the storm, and the same game has the same storm", () => {
  const log = [], a = play(7, 1874, {on: (e, d) => log.push([e, d])}), y = a.year; assert.ok(y > 1872.8 && y < 1873, String(y)); assert.equal(a.Z.flood.open.id, "1872"); a.tick(3); assert.equal(a.year, y);
  const half = FL.create(a, "1872", a.skill(), true); half.tick(1); assert.equal(a.calmed(half), null, "a storm that is not over changes nothing");
  const x = a.calmed(FL.whole(a, "1872", a.skill())); assert.ok(x); assert.equal(a.Z.flood.open, null); assert.deepEqual(a.Z.flood.log["1872"], x); a.tick(.1); assert.ok(a.year > y); assert.deepEqual(log.filter(e => ["flood", "calm"].includes(e[0])).map(e => e[0]), ["flood", "calm"]);
  const b = play(7, 1874), z = b.calmed(FL.whole(b, "1872", b.skill())); assert.equal(z.held, x.held); z.places.forEach((p, i) => p.slice(3).forEach((v, k) => assert.ok(Math.abs(v - x.places[i][3 + k]) < .2)));
});

test("the earth of a dike is what the companies carried there", () => {
  for (const {id, save} of eves()) { const L = again(save), F = FL.whole(L, id, [1, 1, 1, 1]); assert.ok(F.over);
    for (const q of F.P) { assert.ok(near(earth(q.start) + sum(q.by), q.earth, 1e-6)); const s = FL.parts(q); assert.ok(sum(q.by) > 0 ? near(sum(s), 1) : sum(s) === 0); if (!q.lost) assert.ok(q.earth >= earth(q.top) - 1e-6 && q.dike >= q.top - 1e-6, `${q.n} held only because its dike was high enough`); } }
});

test("rivals come only where they have homes, an office or the lead, one crew each", () => {
  for (const {id, save} of eves()) { const L = again(save), F = FL.whole(L, id, [2, 2, 2, 2]), own = F.C.filter(c => c.own).map(c => c.own); assert.equal(new Set(own).size, own.length);
    for (const c of [1, 2, 3]) { const some = F.P.some(q => L.share[c][q.area] > 0 || L.co[c].on[q.area] || L.lead[q.area] === c); assert.equal(own.includes(c), some); F.P.forEach((q, i) => { if (q.by[c] > 0) assert.ok(F.care[c][i] > 0); }); } }
});

test("hands decide: nobody holds nothing, and crews that are led hold more", () => {
  for (const id of IDS) { const F = createFlood(id); while (!F.over) F.tick(.1); assert.equal(F.held, 0); }
  let none = 0, calm = 0, strong = 0; for (const {id, save} of eves()) { none += FL.whole(again(save), id, [1, 1, 1, 1], false).held; calm += FL.whole(again(save), id, [0, 1, 1, 1]).held; strong += FL.whole(again(save), id, [2, 1, 1, 1]).held; }
  assert.ok(strong > none + 6, `${strong} places hold with the crews of the player, ${none} without`); assert.ok(strong >= calm && calm > none, `${none} ${calm} ${strong}`);
});

test("where a dike holds homes move to those who carried its earth, where one breaks they leave the leader", () => {
  let won = 0, left = 0, seats = 0;
  for (const {id, save} of eves()) for (const all of [true, false]) { const L = again(save), was = shares(L), lead = [...L.lead], on = L.co.map(p => [...p.on]), F = FL.whole(L, id, [2, 1, 1, 1], all), x = L.calmed(F), coast = new Set(F.P.map(q => q.area));
    for (let a = 0; a < was[0].length; a++) { const now = CO.map(c => L.share[c][a]); assert.ok(now.every(v => v >= -1e-12) && sum(now) <= 1 + 1e-9, `the homes of town ${a}`); if (!coast.has(a)) { CO.forEach(c => assert.equal(now[c], was[c][a])); continue; }
      const P = F.P.filter(q => q.area === a), broke = P.filter(q => q.lost).length;
      if (broke === P.length) { CO.forEach(c => { const d = now[c] - was[c][a]; assert.ok(c === lead[a] ? near(d, -Math.min(was[c][a], R.homes)) : Math.abs(d) < 1e-12); }); left++; }
      if (!broke && P.length === 1) CO.forEach(c => { const s = FL.parts(P[0])[c], d = now[c] - was[c][a]; if (s < R.least) assert.ok(d < 1e-9, "no earth, no homes"); else if (s > .99 && was[c][a] < .8) { assert.ok(d > 0); won++; } });
      // whoever carried the most has an office behind that dike
      for (const q of P) if (!q.lost) { const s = FL.parts(q), b = s.indexOf(Math.max(...s)); assert.equal(L.co[b].on[a], 1); }
      CO.forEach(c => { const g = x.got.find(g => g[0] === c && g[1] === a); assert.ok(Math.abs((g ? g[2] : 0) - (now[c] - was[c][a])) < 1.1e-3); }); }
    for (const [c, a] of x.seats) { assert.equal(on[c][a], 0); assert.equal(L.co[c].on[a], 1); assert.ok(L.share[c][a] > 0); seats++; }
    L.tick(1); assert.ok(L.S); }
  assert.ok(won > 0 && left > 0 && seats > 0, `${won} ${left} ${seats}: the test has all three cases`);
});

test("all work in a flooded town waits for half a year, and only there", () => {
  let n = 0; for (const {id, save} of eves()) { const L = again(save), before = L.co.map(p => p.crews.map(w => ({state: w.state, at: w.at, t1: w.t1}))), x = L.calmed(FL.whole(L, id, [0, 0, 0, 0], false));
    L.co.forEach((p, c) => { let k = 0; p.crews.forEach((w, i) => { const o = before[c][i], wet = o && o.state === "work" && x.lost.includes(o.at); if (o && o.state === "work") assert.ok(near(w.t1, o.t1 + (wet ? R.halt : 0), 1e-9)); if (wet) k++; }); assert.equal(x.wait[c], k); n += k; }); }
  assert.ok(n > 0, "some work had to wait");
});

test("the scene is worth the player's hand: homes after a storm with and without it", () => {
  const D = {0: 0, 2: 0}; for (const {id, save} of eves()) for (const s of [0, 2]) { const x = again(save); const y = x.calmed(FL.whole(x, id, [s, 1, 1, 1], s > 0)); D[s] += sum(y.got.filter(g => g[0] === 0).map(g => g[2])); }
  assert.ok(D[2] > D[0] + .3, `${D[2].toFixed(2)} of a town with, ${D[0].toFixed(2)} without`);
});

test("the flood of 1872 is a storm or a moment of history, never both, and saved games of all editions go on", () => {
  const k = MOMENTS.findIndex(m => m.id === "flood"); assert.ok(k >= 0); const seen = flood => { const l = []; play(7, 1880, {flood, storm: L => L.calmed(FL.whole(L, L.Z.flood.open.id, L.skill())), on: (e, d) => { if (e === "moment" && d.k === k) l.push("moment"); if (e === "flood") l.push("storm"); }}); return l; };
  assert.deepEqual(seen(FL), ["storm"]); assert.deepEqual(seen(null), ["moment"]);
  // a game that was saved before there were storms: the days that are over do not come again
  for (const [year, i] of [[1860, 0], [1900, 1], [2030, 2]]) { const g = play(77, year, {storm: L => L.calmed(FL.whole(L, L.Z.flood.open.id, L.skill()))}).save(); delete g.flood; const L = again(g); assert.equal(L.Z.flood.i, i, String(year)); assert.equal(L.Z.flood.open, null); }
  // a game that was saved in the evening before the storm opens there again
  const {id, save} = eves()[0], L = again(JSON.parse(JSON.stringify(save))); assert.equal(L.Z.flood.open.id, id); assert.ok(L.calmed(FL.whole(L, id, L.skill())));
});

test("the page says what a storm has brought", () => {
  const L = {lead: [0, 1, 2, 3], share: CO.map(() => new Array(13).fill(.25))}, S = createStorm({L}), x = {places: [["Kolding", 6, 1, 20, 5, 0, 0], ["Rødby", 10, 0, 4, 0, 0, 0], ["Køge", 11, 1, 25, 0, 0, 0]], lost: [10], seats: [[0, 11]], got: [[0, 6, .12], [0, 10, -.15], [0, 11, .2]], wait: [2, 0, 0, 0]}, h = S.after(x, true);
  assert.match(h, /49 m³/); assert.match(h, /Homes in Kolding<\/th><td class="up">\+12%/); assert.match(h, /Homes in Nykøbing Falster<\/th><td class="dn">−15%/); assert.match(h, /Your new office in Copenhagen, homes<\/th><td class="up">\+20%/); assert.match(h, /Your crews that must wait<\/th><td class="dn">2/); assert.match(h, /The sea broke through at Rødby\. Work in Nykøbing Falster waits for half a year\./);
  assert.match(S.after({places: [["Kolding", 6, 1, 0, 25, 0, 0]], lost: [], seats: [], got: [], wait: [0, 0, 0, 0]}), /No homes come to you, and none leave you\./); assert.equal(S.open_, false);
});
