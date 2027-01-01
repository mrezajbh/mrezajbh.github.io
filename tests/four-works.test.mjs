// Works for fertiliser and fuel in the main game (rules VERSION 7): they take power only for the part of the year that they run, the companies pay only for that, and nobody reckons with works that would stand idle beside idle ones.
// The older games keep their rule: there works take their power all year. An experiment with thousands of games (tools/game/four-learn.mjs) had shown that idle works made Denmark warmer.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {createFour} from "../assets/js/game/four/live.js";
import {mind, make, options, STYLE} from "../assets/js/game/four/minds.js";
import * as CH from "../assets/js/game/four/chem.js";
import * as CX from "../assets/js/game/four/chest.js";
import {MARKS} from "../assets/js/game/four/council.js";
import {GOALS} from "../assets/js/game/four/games.js";
import * as E from "../assets/js/game/engine.js";
import * as V from "../assets/js/game/four/advice.js";
import {G} from "../assets/js/game/data.js";
import {era} from "../assets/js/game/state.js";

const {K} = CH, {A} = E, sum = l => l.reduce((a, b) => a + b, 0), near = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} is not ${b}`);
const L = createFour({seed: 11, level: 1, homes: [7, 11, 4, 0], era, auto: true, word: () => -1, minds: (api, c) => mind(api, c)}); while (L.t < 19 && !L.Z.over) L.tick(.5);
const S = L.S, el = k => G.plant[k].el;
// the decade that begins with this state, with so many GW more of something in Copenhagen. main: with the switch of the main game
const play = (main, more = {}) => { const P = E.plan(S); P.paid = 1; if (main) P.works = 1; for (const [k, gw] of Object.entries(more)) P.n[K[k] * A + 11] += Math.round(gw / E.unitOf(K[k], 11, S.t)); return E.step(S, P).last; }, need = R => sum(R.grid.map(g => g.need));

test("idle works take no power in the main game, and as much as ever in the older ones", () => {
  const a = play(1), b = play(1, {ammonia: 8}), made = b.fuel.ammonia + b.fuel.efuel - a.fuel.ammonia - a.fuel.efuel; near(need(b) - need(a), made * el("ammonia"), .15);
  const c = play(0), d = play(0, {ammonia: 8}); near(need(d) - need(c), 4 * 8.76 * el("ammonia"), .15); assert.ok(need(c) >= need(a) - .05, "without the switch nothing takes less"); assert.ok(b.co2.net < d.co2.net, "idle works made Denmark dirtier");
  assert.equal(d.run, undefined); assert.equal(CH.runs(d, K.ammonia, 3), 1);
});

test("with hydrogen the works run, and then they take what they need", () => {
  const a = play(1, {electro: 12, sea: 30}), b = play(1, {ammonia: 2, electro: 12, sea: 30}), R = b.run; assert.equal(R.length, 3); for (const r of R) for (const x of r) assert.ok(x >= 0 && x <= 1 + 1e-9);
  assert.ok(b.fuel.ammonia > a.fuel.ammonia + 1, `${b.fuel.ammonia} ${a.fuel.ammonia}`); assert.ok(CH.runs(b, K.ammonia, 11) > .5, "the works of Copenhagen run: " + CH.runs(b, K.ammonia, 11)); near(need(b) - need(a), (b.fuel.ammonia - a.fuel.ammonia) * el("ammonia") + (b.fuel.efuel - a.fuel.efuel) * el("efuel"), .2);
  for (const k of [K.dac, K.arc, K.char]) assert.equal(CH.runs(b, k, 11), 1);
});

test("nobody builds works to stand idle beside idle ones", () => {
  const B = L.now(), full = k => ({...B, looks: undefined, mole: {...B.mole, has: (q, d) => B.mole.has(q, d) + (q === k && d === 4 ? 40 : 0)}});
  for (const n of ["ammonia", "efuel"]) for (const c of [0, 1, 2, 3]) { const a = L.co[c].home, gw = L.sizeOf(K[n], a), w = make(L, c, K[n], a, gw, full(K[n])), up = E.upkeep(K[n], L.t, gw, a, L.S); assert.equal(w.lack, "h2"); assert.ok(w.first <= w.later + 1e-9); assert.ok(w.then <= 1e-9, n + ": nothing is missing, so nobody hopes for more"); assert.ok(w.gain < .5 * up, `${n}: ${w.gain}`); assert.ok(w.own < .1 * gw * 8.76, "they would hardly make anything"); }
  const e = make(L, 0, K.electro, L.co[0].home, L.sizeOf(K.electro, L.co[0].home), full(K.ammonia)); assert.ok(e.own >= 0);
});

test("the landmark and the goal for the ships count what the own works would really make more", () => {
  const ships = MARKS.find(m => m[0] === "ships")[2], goal = GOALS.ships.g, p = n => ({k: "n", v: K[n], a: 11}), B = L.now();
  for (const n of ["ammonia", "efuel", "electro", "soec"]) { assert.equal(ships(p(n), L, 0, B, {gw: 1, own: 0}), 0); assert.ok(ships(p(n), L, 0, B, {gw: 1, own: 1}) > .4); assert.equal(goal(p(n), L, 0, B, {gw: 1}), 0); assert.equal(goal(p(n), L, 0, B, {gw: 1, own: 1.5}), 1.5); }
  assert.equal(ships(p("wind"), L, 0, B, {gw: 1, own: 1}), 0); for (const o of options(L, 1, STYLE.engineer, B)) if (o.p.k === "n" && ["ammonia", "efuel"].includes(E.KINDS[o.p.v])) assert.ok(Number.isFinite(o.own) && o.own >= -1e-9);
});

test("for the two letters about fertiliser and fuel electrolysers count too, and for the computer works that would wait count little", () => {
  const p = n => ({k: "n", v: K[n], a: 0}); for (const k of ["fuel", "ammonia"]) { for (const n of ["electro", "soec"]) assert.ok(CX.DOES[k](p(n))); assert.ok(CX.DOES[k](p(k === "fuel" ? "efuel" : "ammonia"))); assert.ok(!CX.DOES[k](p("wind"))); } assert.ok(!CX.DOES.fuel(p("ammonia")) && !CX.DOES.ammonia(p("efuel")));
  const q = {Z: {y: 0, chest: {now: [{i: 0, k: "fuel", n: 2, p: 1, done: 0, kept: 0}]}}, co: [{who: "you"}]}, step = CX.open(q, 0)[0][2]; assert.equal(step(p("electro"), q, 0, null, {waits: false}), .5); assert.equal(step(p("efuel"), q, 0, null, {}), .5); assert.ok(step(p("efuel"), q, 0, null, {waits: true}) < .1); assert.equal(step(p("wind"), q, 0, null, {}), 0);
});

test("the account tells what all works for hydrogen, ammonia and fuel do to the gases of this year", () => {
  const built = L.S.built.slice(), net = L.now().R.co2.net, [a, b] = L.bare(); assert.ok(a.fuel.ammonia + a.fuel.efuel > .5, "the game makes ammonia or fuel"); assert.equal(b.fuel.ammonia + b.fuel.efuel, 0); assert.ok(b.grid.every(g => !(g.B && g.B.made)));
  assert.equal(V.works(L), a.co2.net - b.co2.net); assert.equal(L.tried({p: {k: "n", v: K.sun}, a: 0, n: 0})[1].co2.net, a.co2.net); assert.equal(L.now().R.co2.net, net); assert.deepEqual(L.S.built, built);
  const old = createFour({seed: 11, level: 1, homes: [7, 11, 4, 0], era, auto: true, word: () => -1, minds: (api, c) => mind(api, c)}); while (old.t < 9) old.tick(.5); const [x, y] = old.bare(); assert.equal(x.co2.net, y.co2.net, "in 1940 there are no such works, so nothing changes");
});
