// The warming of the main game (assets/js/game/four/warming.js, and the thermometer in hud.js): the line of the real Denmark is the one that the page on the lessons prints, the year of the limit is the one in which a game really ends when everything
// goes on as today, an order from the list saves about what the list says, and the bars of the sources leave nothing out. Nothing here compares numbers digit by digit: the last digits differ between versions of Node.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import {wish} from "../assets/js/game/four/chest.js";
import * as contest from "../assets/js/game/four/contest.js";
import * as machine from "../assets/js/game/four/machine.js";
import * as week from "../assets/js/game/four/week.js";
import * as flood from "../assets/js/game/four/flood.js";
import * as V from "../assets/js/game/four/advice.js";
import * as W from "../assets/js/game/four/warming.js";
import * as EA from "../assets/js/game/earth.js";
import {per, pace} from "../assets/js/game/four/hud.js";
import {GAS} from "../assets/js/game/names.js";
import {history} from "../assets/js/game/policy.js";
import * as E from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url)), read = f => fs.readFileSync(ROOT + f, "utf8"), copy = x => JSON.parse(JSON.stringify(x)), near = (a, b, e) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const PARTS = {contest, machine, week, flood, era, auto: true};
// one game of the computer, written down in some years: the saved game, and the gases of each finished decade
let seen = null;
const games = () => { if (seen) return seen; seen = []; const air = [], L = createFour({...PARTS, seed: 11, level: 1, homes: [8, 11, 4, 0], word: wish, on: (e, d) => { if (e === "turn") air.push(per(d.S.last)); }, minds: (api, c) => mind(api, c)});
  for (const y of [1893, 1936, 1976, 2003, 2027]) { let n = 0; while (L.year < y && !L.Z.over && n++ < 1e5) L.tick(.25); seen.push({g: L.save(), air: copy(air), y}); } return seen; };
// the game goes on, and nobody decides anything new
const open = (g, x) => createFour({...PARTS, save: copy(g), word: () => -1, minds() {}, ...x});
const late = (L, y) => { let n = 0; while (L.year < y - 1e-6 && !L.Z.over && n++ < 1e5) L.tick(Math.min(.25, y - L.year)); return L; };

test("the line of the real Denmark is the one of the lessons page, and a row of decades is read as a straight line between them", async () => {
  const R = await W.real(0), h = read("game-lessons.html").replace(/\s/g, " "); assert.equal(R.deg.length, E.N + 1); assert.equal(R.net.length, E.N); assert.equal(R.deg[0], 0);
  assert.ok(R.deg.every((v, i) => !i || v > R.deg[i - 1])); assert.ok(h.includes(R.deg[E.N].toFixed(2) + " °C"), "2050: " + R.deg[E.N]); assert.ok(h.includes(R.deg[17].toFixed(2) + " °C"), "2020: " + R.deg[17]);
  const y = W.passes(R.deg, 2.8); assert.ok(y > 2010 && y < 2035, String(y)); assert.ok(W.at(R.deg, y + 1) >= 2.8 && W.at(R.deg, y - 1) < 2.8);
  assert.ok(near(W.at([0, 1, 3], 1855), .5, 1e-9) && near(W.at([0, 1, 3], 1865), 2, 1e-9) && near(W.at([0, 1, 3], 1999), 3, 1e-9)); assert.equal(W.passes([0, 1, 3], 2), 1865); assert.equal(W.passes([0, 1, 3], 4), 0);
  for (const w of [3, 4, 11]) { const Q = await W.real(w); assert.ok(Q.deg.length === E.N + 1 && Q.deg.every(Number.isFinite), "world " + w); }
});

test("the gases that the page keeps for the Earth are those that the Earth takes from a game", () => {
  const L = EA.folk(EA.danes()); let s = E.start(0), i = 0; while (s.t < E.N) { s = E.step(s, history(s)); const a = per(s.last), b = L[i++]; for (const k of ["co2", "ch4", "n2o", "f"]) assert.ok(near(a[k], b[k], 1e-9), i + k); }
  assert.equal(L.length, E.N); for (const {g, air} of games()) { const L = open(g); assert.equal(air.length, L.t); assert.ok(air.concat([per(L.now().R)]).every(x => Object.values(x).every(Number.isFinite))); }
});

// what the crews have begun is still finished, so that the last years may run a little slower or faster than the pace of today
test("the thermometer names the year in which the game ends when everything goes on as today", () => {
  let n = 0; for (const {g} of games()) { const L = open(g), r = L.now().n.deg - L.S.deg, left = (10 * (L.t + 1) + 1850 - L.year) / 10; if (!(r > .02)) continue;
    for (const part of [.35, .8]) { const q = copy(g); q.lim = L.deg + r * left * part; const M = open(q), y = pace(M); assert.ok(y >= Math.floor(M.year) && y <= M.year + 10, `${M.year}: ${y}`); late(M, M.year + 10.5); assert.ok(M.Z.over, "the game is over"); if (process.env.SHOW) console.log(M.year, "says", y, "ends", M.Z.over); assert.ok(Math.abs(M.Z.over - y) <= 3.5, `says ${y}, ends ${M.Z.over}`); n++; } }
  assert.ok(n >= 6, n + " games");
  const q = copy(games()[0].g); q.lim = 9; assert.equal(pace(open(q)), 0);
});

test("the list holds one order of a kind, first those that can be paid, and they save about what it says", () => {
  let said = 0, done = 0, n = 0; for (const {g, y} of games()) { const L = open(g), S = W.savers(L, 6); assert.ok(W.savers(L).length <= 3); assert.ok(S.length >= 1, y + ": " + S.length);
    assert.equal(new Set(S.map(o => V.keyOf(o.p).replace(/^([a-mo-z]).*/, "$1"))).size, S.length); S.forEach((o, i) => { assert.ok(o.co2 > .005); if (i) assert.ok(S[i - 1].ok >= o.ok && (S[i - 1].ok > o.ok || S[i - 1].v >= o.v)); });
    for (const o of S) { const a = open(g), b = open(g); a.co[0].money += 1e5; b.co[0].money += 1e5; assert.ok(b.order(0, [{p: o.p, a: o.a}]), y + " " + V.keyOf(o.p)); const is = () => b.co[0].orders.some(z => z.jobs.some(j => V.keyOf(j.p) === V.keyOf(o.p) && j.a === o.a)); let k = 0; while (is() && k++ < 400 && b.year < L.year + 12) b.tick(.1);
      if (b.year >= L.year + 12 || Math.floor(b.year / 10) !== Math.floor(L.year / 10)) continue;                  // the next decade has new prices and homes: there is nothing to compare
      if (o.p.k === "n" && o.p.v === E.KINDS.indexOf("forest")) continue;                                          // new trees count from the next decade on
      late(b, b.year + .05); late(a, b.year); const d = a.now().R.co2.net - b.now().R.co2.net; if (process.env.SHOW) console.log(y, V.keyOf(o.p), o.a, o.co2.toFixed(3), d.toFixed(3)); said += o.co2; done += d; n++; assert.ok(d > 0, `${y} ${V.keyOf(o.p)} in town ${o.a}: ${d}`); } }
  assert.ok(n >= 8, n + " orders"); assert.ok(done > .7 * said && done < 1.4 * said, `they say ${said.toFixed(2)}, they save ${done.toFixed(2)}`);
});

test("the engine itself counts the gases of an order, and asking it changes nothing in the game", () => {
  const X = games(), old = X.find(x => x.y === 1976), L = open(old.g), was = JSON.stringify(L.save()), p = {k: "n", v: E.KINDS.indexOf("ammonia")}, a = [...Array(13).keys()].find(a => { const m = L.may(0, p, a); return m.ok || m.why === "money"; });
  assert.ok(a >= 0); const d = V.weigh(L, p, a).o.find(x => x[0] === "co2"); assert.ok(!d || Math.abs(d[1]) < .01, "works that only wait for hydrogen neither save gases nor cause them: " + d);
  for (const {g} of X) { const L = open(g); W.savers(L, 6); for (const o of V.all(L, 0).slice(0, 12)) V.weigh(L, o.p, o.a); } W.savers(L, 6); assert.equal(JSON.stringify(L.save()), was);
  const [x, y] = L.tried({p: {k: "d"}, a: 0, n: 0}); assert.ok(near(x.co2.net, y.co2.net, 1e-9), "no order, no difference");
});

test("works that catch CO2 save nothing where somebody already builds enough of them", () => {
  const {g} = games().find(x => x.y === 2003), v = E.KINDS.indexOf("capture"), p = {k: "n", v}, Q = open(g), C = a => V.gas(Q, p, a, Q.may(0, p, a)), clear = a => !Q.co.some(q => q.orders.some(o => o.jobs.some(j => j.p.k === "n" && j.p.v === v && j.a === a))), a = [...Array(13).keys()].filter(a => clear(a) && Q.may(0, p, a).n).sort((x, y) => C(x) - C(y))[0], alone = C(a), L = open(g);
  assert.ok(alone < -.05, "it saves something where nobody builds: " + alone); const m = L.may(0, p, a); L.co[1].money += 1e6; L.co[1].on[a] = 1; for (let i = 0; i < 12; i++) L.co[1].orders.push({id: 9e5 + i, p, jobs: [{id: 9e5 + 100 + i, c: 1, p, a, n: m.n, gw: m.gw, state: "wait"}], done: 0, at: L.year}); L.flag();
  const then = V.gas(L, p, a, m); assert.ok(then > alone + .03 && then < .02, `alone ${alone}, behind twelve others ${then}`);
});

test("the window leaves no source out, and each of its buttons gives an order that the company may give", () => {
  for (const {g, air, y} of games()) { const L = open(g), R = L.now().R, X = {L, air, hist: [], stage: {map: null}}, {title, body} = W.createWarming(X).sheet(); assert.ok(title);
    const keys = Object.keys(R.co2).filter(k => k !== "net"); for (const k of keys) if (Math.abs(R.co2[k]) > .05) assert.ok(GAS[k], "no name for " + k); assert.ok(near(keys.reduce((s, k) => s + R.co2[k], 0), R.co2.net, 1e-6));
    for (const [, k, a] of body.matchAll(/data-do="save" data-v="([^"@]+)@(\d+)"/g)) { const o = V.all(L, 0).find(o => o.a === +a && V.keyOf(o.p) === k); assert.ok(o, y + " " + k); const m = L.may(0, o.p, o.a); assert.ok(m.ok || m.why === "money"); }
    assert.ok(body.includes('data-do="earth"')); assert.ok(!body.includes('data-do="sea"'), "the sea needs the living map"); X.air = air.slice(1); assert.ok(!W.createWarming(X).sheet().body.includes('data-do="earth"') || !air.length);
    assert.ok(!/undefined|NaN/.test(body), body.match(/.{40}(?:undefined|NaN).{20}/)?.[0]); }
});
