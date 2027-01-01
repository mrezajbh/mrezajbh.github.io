// The short games of the main game (assets/js/game/four/games.js), its worlds, and the team that plays for the player. Whole stretches of games are played here without a page. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {createFour} from "../assets/js/game/four/live.js";
import {mind, options} from "../assets/js/game/four/minds.js";
import * as GM from "../assets/js/game/four/games.js";
import * as C from "../assets/js/game/four/council.js";
import * as Y from "../assets/js/game/four/say.js";
import * as contest from "../assets/js/game/four/contest.js";
import * as week from "../assets/js/game/four/week.js";
import * as flood from "../assets/js/game/four/flood.js";
import {RULE, VERSION, WHO, AGES} from "../assets/js/game/four/rules.js";
import {AGES as TALE} from "../assets/js/game/one/cards.js";
import {WORLDS} from "../assets/js/game/worlds.js";
import * as E from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";
import {G} from "../assets/js/game/data.js";
import {FILE, key} from "../tools/game/four-games.mjs";

const {A, N, KINDS} = E, CO = [0, 1, 2, 3], at = id => WORLDS.findIndex(w => w.id === id);
// as the page does it: the computer leads the rivals at any time, and the player's company in the years before a short game and while the team plays
const play = (o = {}) => { const log = [], L = createFour({seed: 11, level: 1, homes: [8, 11, 4, 0], era, contest, week, flood, minds: (api, c) => { if (c || api.early || api.self || o.auto) mind(api, c); }, on: (e, d) => log.push([e, d]), ...o}); return {L, log}; };
const before = L => { let n = 0; while (L.early) { L.tick(5); assert.ok(++n < 1000); } return L; }, names = l => l.map(x => x[0]);

test("five short games, one for each age, with ten goals that all have a name, a way to be counted and a story", () => {
  assert.deepEqual(GM.TILL, AGES); GM.FROM.forEach((y, i) => assert.equal(GM.TILL[i] - y, 40)); assert.equal(GM.FROM[0], 1850); assert.equal(TALE.length, 5);
  const all = GM.SHORT.flat(); assert.equal(new Set(all).size, 10); assert.deepEqual(Object.keys(GM.GOALS).sort(), [...all].sort());
  for (const k of ["first", ...all]) { assert.equal(Y.STAR[k].length, 2, k); assert.match(Y.STAR[k][1], /\.$/); }
  for (const k of all) { const n = GM.GOALS[k].n, s = Y.STAR[k][1]; if (n > 1) assert.ok(s.includes(String(n)), `${k}: ${s} names ${n}`); assert.equal(typeof Y.stand(k, .4, n), "string"); }
  assert.match(Y.STAR.clean[1], /100 kg/); assert.match(Y.STAR.half[1], /^Half/); assert.equal(GM.GOALS.half.n, .5);
});

test("a short game begins with what the four companies have built, and nobody has a point", () => {
  const {L, log} = play({game: 2}); assert.ok(L.early); before(L);
  assert.equal(L.year, 1930); assert.ok(L.wait && !L.wait.crowns, "the council of the first year waits for the player"); assert.equal(L.self, false);
  for (const p of L.co) { assert.equal(p.points, 0); assert.deepEqual(p.crowns, []); assert.ok(Object.keys(L.Z.own[p.c]).length > 0 || L.now().acc[p.c].homes >= 0); }
  assert.ok(E.standing(L.S, KINDS.indexOf("coal"), 11, L.t) > 0, "Copenhagen has coal stations by 1930"); assert.ok(names(log).includes("mark"), "landmarks of the years before are taken"); assert.equal(L.Z.game.team, 0);
  const again = play({game: 2}).L; before(again); assert.deepEqual(again.co.map(p => p.money), L.co.map(p => p.money), "the same seed gives the same past");
  const first = play({game: 0}).L; assert.equal(first.early, false); assert.equal(first.year, 1850); assert.equal(first.Z.game.on, 1);
});

test("it ends with the crowns of its age, the clock stands still, and the player can go on to 2050", () => {
  const {L, log} = play({game: 3, auto: true}); before(L); let n = 0; while (!L.Z.game.done && n++ < 3000) L.tick(1);
  assert.equal(L.Z.game.done, 2010); assert.equal(Math.floor(L.year), 2010); const y = L.year; L.tick(5); assert.equal(L.year, y); assert.ok(L.wait && L.wait.crowns && L.wait.crowns.year === 2010);
  const t = log.findIndex(x => x[0] === "till"); assert.ok(t > 0 && !names(log.slice(t)).includes("council"), "no new council before the player goes on"); assert.equal(L.Z.game.got[0] > 0, GM.places(L)[0] === 0, "the first star is the first place");
  for (const g of L.Z.game.got) assert.ok(g === 0 || g >= 1970 && g <= 2010); const P = L.co.map(p => p.points); assert.ok(P.reduce((a, b) => a + b) >= 4 * RULE.crowns[3]);
  assert.ok(L.beyond()); assert.equal(L.Z.game, undefined); assert.equal(L.Z.late, 1970); assert.deepEqual(L.co.map(p => p.points), P, "points stay"); assert.equal(L.beyond(), false); for (let i = 0; i < 40; i++) L.tick(1); assert.ok(L.year > 2011);
});

test("the last short game ends in 2050 with a result", () => {
  const {L, log} = play({game: 4, auto: true, seed: 12}); before(L); let n = 0; while (L.t < N && n++ < 3000) L.tick(1);
  assert.ok(names(log).includes("end")); assert.ok(L.Z.game.done >= 2010); assert.equal(L.Z.game.got[0] > 0, !L.Z.over && GM.places(L)[0] === 0);
});

test("a goal counts from the year in which it is reached, and only once", () => {
  const {L, log} = play({game: 0}); const z = L.Z; L.co[0].money = 1e6; z.has = z.has.map((x, a) => a < 5 ? 0 : x); let n = 0; while (!z.game.got[2] && n++ < 200) { if (L.Z.chest.open >= 0) L.word(-1); if (L.wait) { L.vote(1); L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } L.tick(.25); }
  assert.deepEqual(log.filter(x => x[0] === "goal").map(x => [x[1].i, x[1].k]), [[2, "chests"]]); const y = z.game.got[2]; assert.ok(y >= 1850 && y < 1853); const F = GM.far(L); assert.equal(F[1][0], "chests"); assert.equal(F[1][1], 5); assert.equal(F[1][3], y);
  for (let i = 0; i < 20; i++) L.tick(.25); assert.equal(z.game.got[2], y); assert.equal(log.filter(x => x[0] === "goal").length, 1);
});

test("the foreman's ideas and the careful computer know what brings a goal nearer", () => {
  const {L} = play({game: 1}); before(L); const B = L.now(), open = GM.open(L, B); assert.equal(open.length, 2); assert.ok(open.every(([k, v, f]) => k[0] === "*" && v >= 0 && v <= .98 && typeof f === "function"));
  const cable = {k: "link", i: 0, a: 0}, [grid, askov] = open; assert.ok(grid[2](cable, L, 0, B, {}) > 0); assert.equal(askov[2](cable, L, 0, B, {}), 0); assert.ok(options(L, 0).length > 0);
});

test("a short game that is saved goes on like the one that was not: in the years before it, and in its age", () => {
  const run = o => createFour({era, contest, week, flood, auto: true, minds: (api, c) => mind(api, c), ...o}), state = L => [L.year, L.Z.game, L.co.map(p => [p.points, p.money, p.trust])];
  for (const y of [1872.4, 1899.3]) { const a = run({seed: 5, game: 1, level: 2, homes: [3, 11, 4, 8]}); while (a.year < y) a.tick(.5); const b = run({save: JSON.parse(JSON.stringify(a.save()))}); assert.equal(b.early, a.early); assert.equal(b.year, a.year); for (const L of [a, b]) while (L.year < 1904) L.tick(1); assert.deepEqual(state(b), state(a)); }
});

test("the team plays and gives the company back; the years are counted, and contests wait for nobody", () => {
  const {L, log} = play({game: 0}); L.hand(true); assert.ok(L.self); let n = 0; while (L.year < 1876 && n++ < 3000) L.tick(1);
  assert.ok(L.co[0].crews.length >= 2 && L.leads(0).length >= 1); assert.ok(L.Z.game.team >= 20, "years of the team: " + L.Z.game.team); assert.ok(names(log).includes("calm"), "the storm of 1872 is over without a scene"); assert.equal(L.wait, null);
  L.hand(false); assert.equal(L.self, false); n = 0; while (!L.wait && n++ < 3000) L.tick(1); assert.equal(L.year, 1880); assert.ok(L.wait.voted || L.wait.law); const was = L.year; L.tick(5); assert.equal(L.year, was, "now the council waits for the player");
});

test("from which year on a world differs from the real Denmark is what its numbers say", () => {
  const snap = () => { const o = {}, walk = (x, p) => { if (Array.isArray(x) || ArrayBuffer.isView(x)) { if (x.length === 20 && typeof x[0] === "number") o[p] = Array.from(x); else x.forEach((y, i) => walk(y, p + "." + i)); } else if (x && typeof x === "object") for (const k in x) walk(x[k], p + "." + k); else o[p] = x; }; walk(G, "G"); E.TECH.forEach(r => o["T." + r[0]] = r.slice(1, 3)); return o; };
  E.enter(0); const R = snap();
  for (let w = 1; w < WORLDS.length; w++) { const id = WORLDS[w].id, since = GM.SINCE[id]; assert.ok(since >= 1850 && since <= 2030, id); E.enter(w); const S = snap(); let first = 99;
    for (const k of new Set([...Object.keys(R), ...Object.keys(S)])) { const a = R[k], b = S[k]; if (JSON.stringify(a) === JSON.stringify(b)) continue; if (k.startsWith("T.")) first = Math.min(first, ...[0, 1].filter(i => a[i] !== b[i]).map(i => Math.min(a[i], b[i]))); else if (Array.isArray(a) && Array.isArray(b)) first = Math.min(first, a.findIndex((x, i) => x !== b[i])); }
    const t0 = (G.learn || G.pace || G.less || G.chill || {}).t0; if (first < 99 && id !== "learn") assert.ok(Math.abs(since - (1850 + 10 * first)) <= 10, `${id}: ${since} and ${1850 + 10 * first}`); if (t0 !== undefined) assert.equal(since, 1850 + 10 * t0, id); }
  E.enter(0); assert.deepEqual(GM.worlds(1890).map(i => WORLDS[i].id), ["real", "calm", "full"]); assert.equal(GM.worlds().length, 14);
});

test("in the worlds: no vote on reactors that cannot be built, no landmark for a store that stays closed, and a limit of their own", () => {
  const {L, log} = play({world: at("noatom"), game: 3}); before(L); assert.equal(L.S.world, at("noatom")); assert.ok(!log.some(x => x[0] === "law" && x[1].id === "atom")); const real = play({game: 3}); before(real.L); assert.ok(real.log.some(x => x[0] === "law" && x[1].id === "atom"));
  E.enter(at("nostore")); assert.ok(!C.stones().some(k => k[0] === "store")); assert.ok(Y.shut({k: "n", v: KINDS.indexOf("capture")})); E.enter(0); assert.equal(C.stones().length, 16); assert.ok(!Y.shut({k: "n", v: KINDS.indexOf("capture")}));
  for (const l of [0, 1, 2]) { assert.equal(GM.limit(l), RULE.limit[l]); assert.equal(play({level: l, world: at("slow")}).L.Z.lim, GM.limit(l, at("slow"))); } for (const k in GM.WARM) assert.ok(at(k) > 0 && Math.abs(GM.WARM[k]) <= .25, k);
});

test("the speed limit: wind and sun are never ordered faster than the world allows, and what is ordered is built", () => {
  const w = at("limit"); let ask = 0, got = 0; const {L} = play({world: w, auto: true, seed: 77, on(e, d) { if (e !== "turn") return; const t = d.was.t, j = {}; for (const x of L0.Z.run) { const q = x.job; if (q.p.k === "n" && E.FAST.includes(q.p.v)) { const k = q.p.v * A + q.a; j[k] = (j[k] || 0) + q.gw; } } for (const k in j) { const b = d.S.built[k * N + t] - d.was.built[k * N + t]; ask += j[k]; got += Math.min(b, j[k]); } }}), L0 = L;
  while (L.t < N) L.tick(10); assert.ok(ask > 1, "wind and sun are built: " + ask); assert.ok(got > ask * .99, `${got} of ${ask} GW`); E.enter(0);
});

test("the count of the short games and the worlds belongs to the rules of today, and every game can be won and lost", () => {
  const D = JSON.parse(fs.readFileSync(FILE, "utf8")); assert.equal(D.version, VERSION); assert.equal(D.key, key(), "a file of the rules has changed: count again with tools/game/four-games.mjs, or run it with the word same if no game changes");
  assert.equal(D.ages.length, 5); assert.equal(D.worlds.length, 13);
  D.ages.forEach((a, i) => { assert.equal(a.from, GM.FROM[i]); assert.deepEqual(a.goal, GM.SHORT[i]); assert.ok(a.games >= 200); const w = WHO.map(s => a.wins[s]); assert.ok(Math.abs(w.reduce((x, y) => x + y) + a.lost - 1) < 2e-3); assert.ok(Math.min(...w) >= .03 && Math.max(...w) <= .6, `${a.from}: ${w}`); assert.ok(a.lost <= (i === 4 ? .2 : 0), `${a.from} too warm: ${a.lost}`);
    const c = a.careful[1]; assert.ok(c.wins > a.careless.wins + .05, `${a.from}: care pays, ${c.wins} against ${a.careless.wins}`); for (const g of [...a.careful[0].goals, ...c.goals]) assert.ok(g >= .2, `${a.from}: a goal that a careful computer reaches in ${g} of the games`); assert.ok(a.careful.some(x => x.stars > 0), `${a.from}: all three stars can be won`); });
  for (const w of D.worlds) { assert.ok(w.lost >= 0 && w.lost <= .3, `${w.id} too warm: ${w.lost}`); assert.ok(w.careful.wins >= .15, `${w.id}: a careful player wins ${w.careful.wins}`); assert.ok(w.careful.lost <= .4, `${w.id} with care too warm: ${w.careful.lost}`); }
});
