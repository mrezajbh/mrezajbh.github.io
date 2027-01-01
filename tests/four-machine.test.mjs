// The contests at a machine in the main game (assets/js/game/four/machine.js and workshop.js): six machines of the laboratory stand ready for some years while the clock runs on. Whoever works best at one wins a point and the
// patent, and the better the own result, the cheaper the stations of its kind. Nothing here compares numbers digit by digit: the last digits differ between versions of Node.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import * as MC from "../assets/js/game/four/machine.js";
import * as Y from "../assets/js/game/four/say.js";
import {RULE, VERSION, AGES, WHO} from "../assets/js/game/four/rules.js";
import {WORLDS} from "../assets/js/game/worlds.js";
import {KINDS, NEEDOF, TECH} from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";
import {X, ORDER} from "../assets/js/game/lab/bench.js";
import {WORDS} from "../assets/js/game/lab/words.js";

const CO = [0, 1, 2, 3], HOMES = [8, 11, 4, 0], near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} and ${b}`), plain = t => t.replace(/<[^>]*>/g, "");
const play = (o = {}) => { const log = []; return {log, L: createFour({seed: 7, level: 1, homes: HOMES, era, machine: MC, ...o, on: (e, d) => { log.push([e, d]); if (o.on) o.on(e, d); }})}; };
// goes on to a year: no promise, the first plan that is left
const until = (L, y) => { let n = 0; while (L.year < y - 1e-9 && L.t < 20 && n++ < 9000) { if (L.Z.chest.open >= 0) L.word(-1); else if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else L.tick(Math.min(.5, y - L.year)); } return L; };

test("six machines of the laboratory, at least one in every age, with the marks, names and tasks of the laboratory", () => {
  assert.equal(MC.IDS.length, 6); assert.ok(VERSION >= 6); assert.equal(new Set(MC.IDS).size, 6); assert.deepEqual(Object.keys(Y.MACHINE).sort(), [...MC.IDS].sort());
  for (const [id, y, kinds, stars, secs] of MC.MACHINES) {
    assert.ok(ORDER.includes(id), id); assert.deepEqual(stars.slice(0, 3), X[id].stars, id + ": the marks of the stars"); assert.ok(stars[3] > stars[2] && stars[3] <= 1.05); assert.ok(secs >= 60 && secs <= 180); assert.equal(Y.MACHINE[id], WORDS[id].name); assert.equal(Y.TASK[id], plain(WORDS[id].ask)); assert.ok(Y.TRADE[id]);
    for (const k of kinds) assert.equal(MC.FOR[KINDS.indexOf(k)], id);
    // somebody who learns early can build such a station while the contest is open, or at the latest in the decade after it
    assert.ok(kinds.some(k => NEEDOF(KINDS.indexOf(k), 4).every(i => 1850 + 10 * TECH[i][1] <= y + MC.OPEN + 10)), id + ": too early");
  }
  for (let i = 1; i < 6; i++) assert.ok(MC.YEARS[i] >= MC.YEARS[i - 1] + MC.OPEN, "one after the other");
  for (const [i, end] of AGES.entries()) assert.ok(MC.YEARS.some(y => y >= end - 40 && y + MC.OPEN <= end), `a contest in the age up to ${end}`);
  assert.equal(MC.FOR.filter(Boolean).length, MC.MACHINES.flatMap(m => m[2]).length);
});

test("the marks of the stars make six different machines count the same", () => {
  for (const id of MC.IDS) { const s = MC.of(id)[3]; assert.equal(MC.grade(id, 0), 0); near(MC.grade(id, s[0]), 1 / 3); near(MC.grade(id, s[1]), 2 / 3); near(MC.grade(id, s[2]), 1); assert.equal(MC.grade(id, 1), 1); for (const g of [.1, .5, .8, 1.05]) near(MC.rank(id, MC.share(id, g)), g, 1e-6);
    let was = -1; for (let u = 0; u <= 1.001; u += .05) for (const c of [1]) { const x = MC.sofar(id, s[2], c, Math.min(1, u)); assert.ok(x >= was - 1e-9, "nobody falls back"); assert.ok(x <= s[2] + 1e-9); was = x; } assert.equal(MC.sofar(id, .5, 2, 1), .5); assert.equal(MC.sofar(id, .5, 2, 0), 0); }
  // stronger companies work better, and each of the three is best at two machines
  let s = 5; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, L = {co: WHO.map(who => ({who})), runs: () => false}, mean = (id, k) => { const m = [0, 0, 0, 0]; for (let i = 0; i < 400; i++) MC.hands(L, {id, u: CO.map(() => [rnd(), rnd()])}, [k, k, k, k]).forEach((x, c) => m[c] += MC.grade(id, x) / 400); return m; };
  for (const id of MC.IDS) { const [a, b] = [mean(id, 0), mean(id, 2)]; for (const c of CO) assert.ok(b[c] > a[c] + .2, id); const best = WHO.findIndex(w => MC.GOOD[w].includes(id)); assert.ok(best > 0); for (const c of CO) if (c !== best) assert.ok(a[best] > a[c]); }
  for (const w of WHO.slice(1)) assert.equal(MC.GOOD[w].length, 2);
  // whoever already runs such a station works better
  const q = {id: "rotor", u: CO.map(() => [.5, .5])}, r = MC.hands(L, q, [1, 1, 1, 1]), t = MC.hands({...L, runs: c => c === 0}, q, [1, 1, 1, 1]); assert.ok(t[0] > r[0]); assert.equal(t[1], r[1]);
  assert.deepEqual(MC.result([.5, .8, .2, .798]).win, 1); assert.equal(MC.result([.5, .8, .2, .798]).tie, 3); assert.equal(MC.result([.5, .8, .2, .7]).tie, -1); assert.equal(MC.result([0, 0, 0, 0]).win, -1);
});

test("the clock runs on while a machine stands ready, and the engineers go by themselves when the years are over", () => {
  const {L, log} = play(); until(L, 1880.5); const q = L.Z.mach.open; assert.ok(q, "the steam engine is open"); assert.equal(q.id, "steam"); assert.equal(q.till, 1888); assert.ok(log.some(([e, d]) => e === "machine" && d.id === "steam"));
  const r = L.rivals(); assert.equal(r.length, 4); for (const x of r) assert.ok(x > 0 && x <= 1); assert.deepEqual(L.rivals(), r, "the results of the others stand from the beginning");
  until(L, 1887.5); assert.ok(L.Z.mach.open && !L.Z.mach.open.done, "nobody has to come before the end"); until(L, 1888.2); const l = L.Z.mach.log.steam; assert.ok(l, "the engineers went there"); assert.equal(l.own, 0); assert.equal(Math.floor(l.y), 1888); assert.ok(log.some(([e, d]) => e === "made" && d.id === "steam"));
});

test("the best result wins a point and the patent, each star is a plan, and the clock waits for what the player does with the patent", () => {
  const coal = KINDS.indexOf("coal"), {cheap, keep} = RULE.craft;
  for (const way of ["keep", "sell", "share"]) {
    const {L, log} = play(); until(L, 1881); const p = L.co[0], n = p.points, x = L.craft(.999); assert.equal(x.win, 0); assert.equal(p.points, n + RULE.race.point); assert.ok(L.Z.mach.open.ask); assert.equal(L.craft(1), null, "only once"); const y = L.year; L.tick(1); assert.equal(L.year, y, "the clock waits");
    const own = CO.map(c => L.plans(coal, c)); assert.equal(own[0], 3); for (const c of CO) assert.equal(own[c], MC.stars("steam", L.Z.mach.log.steam.r[c]), "as many plans as stars"); assert.ok(Math.min(...own.slice(1)) < 3, "somebody gains from the player's patent");
    assert.equal(L.patent(1, way), false, "only the winner decides"); assert.equal(L.patent(0, "burn"), false); const trust = p.trust = 50; assert.equal(L.patent(0, way), true); assert.equal(L.Z.mach.open, null); assert.equal(L.patent(0, way), false, "only once");
    near(L.deft(coal, 0), 1 - cheap * (way === "keep" ? keep : 1)); for (const c of [1, 2, 3]) { assert.equal(L.plans(coal, c), way === "keep" ? own[c] : 3); near(L.deft(coal, c), L.plans(coal, c) ? 1 - cheap : 1); }
    assert.equal(p.trust > trust, way === "share"); until(L, 1883); if (way === "sell") { assert.ok(p.acc.licence > 0); for (const c of [1, 2, 3]) assert.ok(L.co[c].acc.licence < 0); } else for (const c of CO) assert.ok(!L.co[c].acc.licence);
    assert.ok(L.year > y); assert.ok(log.some(([e, d]) => e === "patent" && d.c === 0 && d.way === way));
  }
  // a rival that wins decides at once
  const {L} = play(); until(L, 1881); const x = L.craft(.01); assert.ok(x.win > 0); assert.equal(L.Z.mach.open, null); assert.ok(["keep", "sell", "share"].includes(L.Z.mach.won.steam.way[x.win]));
});

test("a plan makes one station of its kind cheaper, no others, and it is used up when the work begins", () => {
  const coal = {k: "n", v: KINDS.indexOf("coal")}, mill = {k: "n", v: KINDS.indexOf("windmill")}, at = HOMES[0], {cheap, keep} = RULE.craft;
  const ready = (top, way) => { const {L} = play(); until(L, 1881); const p = L.co[0]; p.money = 1e5; p.knows.push(...NEEDOF(coal.v, at).filter(i => !p.knows.includes(i))); L.flag(); const full = [L.may(0, coal, at), L.may(0, mill, at)]; assert.ok(full[0].cost > 0 && full[0].why !== "know", full[0].why); L.craft(top); if (L.Z.mach.open) L.patent(0, way); L.flag(); return {L, full}; };
  // two stars, and somebody else wins: 30% less for two stations. Three stars and the patent kept: twice as much
  for (const [top, way, n, less] of [[.01, "", 0, 0], [.74, "sell", 2, cheap], [.999, "sell", 3, cheap], [.999, "keep", 3, cheap * keep]]) { const {L, full} = ready(top, way); if (!way) { for (const b of L.Z.mach.plans) b.steam = 0; L.flag(); } assert.ok(L.plans(coal.v, 0) >= n); const d = L.deft(coal.v, 0); near(d, 1 - less); near(L.may(0, coal, at).cost / full[0].cost, d, 2e-3); near(L.may(0, mill, at).cost, full[1].cost, 1e-6); }
  const {L, full} = ready(.999, "keep"); let paid = 0; const id = L.order(0, [{p: coal, a: at}]); assert.ok(id, "the order stands"); assert.equal(L.plans(coal.v, 0), 3, "an order alone uses no plan");
  let n = 0, j; while (n++ < 400 && !(j = L.Z.co[0].orders.flatMap(o => o.jobs).find(j => j.p.k === "n" && j.p.v === coal.v && j.state === "work"))) L.tick(.05); assert.ok(j, "the crew works"); paid = j.cost; assert.equal(L.plans(coal.v, 0), 2, "one plan is used up"); assert.ok(paid < full[0].cost * (1 - cheap * keep) * 1.1);
  L.Z.mach.plans[0].steam = 0; L.flag(); near(L.deft(coal.v, 0), 1);
});

test("games that were saved before go on, the team and short games need nobody at the machine, and without reactors nobody is called to one", () => {
  const {L} = play(); until(L, 1870); const s = L.save(); delete s.mach; if (s.Z) delete s.Z.mach; const M = play({save: s}).L; assert.ok(M.Z.mach && M.Z.mach.i === 0); until(M, 1881); assert.equal(M.Z.mach.open.id, "steam");
  const late = play(); until(late.L, 1893); const s2 = late.L.save(); if (s2.Z) delete s2.Z.mach; else delete s2.mach; const P = play({save: s2}).L; assert.equal(P.Z.mach.i, 1, "what is over does not come again"); until(P, 1897); assert.equal(P.Z.mach.open.id, "rotor");
  P.hand(true); assert.equal(P.Z.mach.open, null, "the team goes there at once"); assert.ok(P.Z.mach.log.rotor);
  const atom = WORLDS.findIndex(w => w.id === "noatom"), W = play({world: atom, auto: true}).L; until(W, 1966); assert.ok(W.Z.mach.log.rotor && !W.Z.mach.log.pile);
  const old = play({machine: undefined}).L; until(old, 1890); assert.deepEqual(old.Z.mach.log, {}); assert.equal(old.deft(KINDS.indexOf("coal"), 0), 1);
});

test("the contests change the game: the same seed without them ends in another way", () => {
  const go = machine => { const {L} = play({machine, auto: true, minds: (api, c) => mind(api, c)}); until(L, 1930); return L; }, a = go(MC), b = go(undefined);
  assert.ok(a.Z.mach.log.steam && a.Z.mach.log.rotor); assert.notDeepEqual(a.co.map(p => p.points), b.co.map(p => p.points)); assert.equal(a.co.reduce((n, p) => n + (p.made || []).length, 0) >= 2, true);
});
