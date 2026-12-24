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
import {played} from "./game-checks.mjs";
import * as T from "../tools/game/trees.mjs";
import * as S from "../tools/game/lessons.mjs";
import {FULL, LIST, OUT, ERAS, decades} from "../tools/game/features.mjs";
import {study, table} from "../tools/game/learn.mjs";
import * as Z from "../assets/js/game/strips.js";
const {A, N, NK, KINDS} = E, sum = v => v.reduce((a, b) => a + b, 0), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));

test("the rules hold in every decade of 60 random games", () => {
  for (const {steps} of played()) for (const [was, s, P] of steps) {
    const R = s.last, t = R.t;
    assert.ok(s.clock.every((c, a) => c >= 1850 && c <= Math.min(E.LAST, 1860 + 10 * t + E.AHEAD) + 1e-9 && c - was.clock[a] <= 10 * s.d[a] + 1e-9), "a town moves too far");
    assert.ok(R.total <= R.purse * (1 + 1e-9), "more money spent than there is");
    assert.ok(Object.values(R.fuel).every(x => x > -1e-9 && Number.isFinite(x)) && Object.values(R.power).every(x => x > -1e-9 && Number.isFinite(x)), "fuel or power below zero");
    assert.ok(R.area.every(r => Object.values(r.cover).every(x => x > -1e-9 && x < 1 + 1e-9)), "cover outside 0 to 1");
    assert.ok(near(R.co2.net, sum(["coal", "oil", "gas", "peat", "fertiliser", "stored", "forest"].map(k => R.co2[k]))), "the parts of the CO2 do not add up");
    for (let k = 0; k < NK; k++) for (let a = 0; a < A; a++) { const x = E.standing(s, k, a, t), most = E.POT[a][KINDS[k]]; assert.ok(x > -1e-9 && Number.isFinite(x)); if (most !== undefined) assert.ok(x <= most * (1 + 1e-6) + 1e-9, `${KINDS[k]} in area ${a}: ${x} of ${most}`); }
    for (let k = 0; k < NK; k++) if (!E.PNEED[k].every(i => R.known[i])) for (let a = 0; a < A; a++) assert.equal(s.built[(k * A + a) * N + t], 0, "built without the technology");
    assert.ok(s.pio.reduce((c, x) => c + x, 0) <= was.pio.reduce((c, x) => c + x, 0) + 1, "more than one pioneer technology in a decade");
  }
});
test("the areas hold the real number of people in every decade", () => {
  for (let t = 0; t < N; t++) assert.ok(near(sum(E.PEOPLE.map(p => p[t])), G.pop[t], 2e-5));
});
test("nothing is chosen before its time: a plan with everything of 2050 changes nothing in 1850", () => {
  const s = E.start(), P = E.plan(s); P.h.fill(8); P.w.fill(6); P.r.fill(5); P.i.fill(4); P.link.fill(1); for (let k = 0; k < NK; k++) if (E.PNEED[k].length) for (let a = 0; a < A; a++) P.n[k * A + a] = 5;
  const n = E.step(s, P), m = E.step(s, E.plan(s)); assert.deepEqual([...n.h, ...n.w, ...n.r, ...n.i, ...n.link], [...m.h, ...m.w, ...m.r, ...m.i, ...m.link]); assert.equal(n.deg, m.deg); assert.equal(n.paid, m.paid);
});
test("a later start holds the same Denmark as the plan 'as Denmark did', and its text gives it back", () => {
  let s = E.start(); const X = []; while (s.t < N) { const P = L.history(s); X.push(C.encodeTurn(s, P, true)); s = E.step(s, P); }
  const r = C.replay(X.join(".")); assert.equal(r.deg, s.deg); assert.equal(r.wel, s.wel); assert.deepEqual(r.clock, s.clock); assert.ok(X.every(x => x[0] === "~"));
  assert.ok(E.result(s).cities === A && E.result(s).deg > 2 && E.result(s).deg < 2.5);
});
test("broken texts are refused", () => {
  const s = E.start();
  for (const x of ["A", "AAA", "AAAAA", "AA!A", "zzzz", "_9AA", "OAAB", "/TAB", "_TAJ", "_UAH", "_VAG", "_WAF", "_XAD", "AZB_", "MYAB"]) assert.throws(() => C.decodeTurn(s, x), undefined, x);
  assert.throws(() => C.replay(Array(21).fill("").join(".")));
});
test("every saved game is short enough for the database and uses its letters only", () => {
  for (const {text} of played()) { assert.ok(text.length >= 20 && text.length <= 9000, String(text.length)); assert.match(text, /^[A-Za-z0-9_.~-]+$/); }
});
test("the program that learns plays every game again, counts doubles once and refuses what is not a game", () => {
  const P = played().slice(0, 12), real = Array.from({length: N}, () => "~").join("."), list = [...P.map((p, i) => ({id: "g" + i, v: C.VERSION, g: p.text})), {id: "x1", v: C.VERSION, g: P[0].text}, {id: "x2", v: C.VERSION, g: "AAAA"}, {id: "x3", v: C.VERSION + 1, g: P[1].text}, {id: "x4", v: C.VERSION, g: real}, {id: "x5", v: C.VERSION, g: P[2].text.slice(0, -3) + "!!!"}];
  const {R, games} = study(list), own = P.filter(p => p.text.split(".").some(x => x[0] !== "~")).length;
  assert.equal(R.games, own); assert.equal(R.doubles, 1); assert.equal(R.refused, 3); assert.equal(R.empty, 1 + 12 - own);
  for (const [i, g] of games.entries()) { const r = E.result(P.find(p => p.text === g.g).s); assert.equal(g.out[0], r.deg); assert.equal(g.out[1], r.wel); assert.equal(g.out[2], r.net); assert.equal(g.row.length, FULL.length); assert.ok(g.row.every(Number.isFinite), "row " + i); }
  assert.equal(sum(R.warm.n), R.games); assert.equal(R.model, null); assert.equal(table(games).trim().split("\n").length, R.games + 1); assert.equal(table(games).split("\n")[0].split(",").length, 3 + OUT.length + FULL.length);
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
    const b = J[m].best, T = b.g.split("."), r = E.result(C.replay(b.g)), d = decades(s => C.decodeTurn(s, T[s.t]));
    assert.ok(Math.abs(r.deg - b.deg) < 1e-4 && Math.abs(r.wel - b.wel) < 1e-4 && r.cities === b.cities, m);
    for (const k in b.strip) b.strip[k].forEach((x, t) => assert.ok(x === null ? d[k][t] === null : Math.abs(x - d[k][t]) < 6e-4, `${m} ${k} ${t}`));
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
  assert.deepEqual([W.HEAT.length, W.WORK.length, W.TRAVEL.length, W.INSUL.length], [E.HEAT.length, E.WORK.length, E.TRAVEL.length, E.INSUL.length]);
  assert.ok(KINDS.every(k => W.PLANT[k]?.length === 3)); assert.ok(E.TECH.every(([id, a, b]) => W.TECHS[id] && a >= 0 && a <= b && b < N));
  for (const [t, l] of Object.entries(NEWS)) for (const [x, u] of l) assert.ok(+t < N && /^\S.*\.$/.test(x) && /^https:\/\//.test(u), x);
  const pic = n => fs.existsSync(new URL(`../assets/img/game/${n}`, import.meta.url)); for (const d of ["", "n"]) for (const e of ["avif", "webp"]) { for (let i = 0; i < 7; i++) assert.ok(pic(`town${i}${d}.${e}`)); for (const x of ["plants", "rotors", "towns"]) assert.ok(pic(`${x}${d}.${e}`)); for (const w of [1200, 2400]) assert.ok(pic(`map${d}-${w}.${e}`)); }
});
