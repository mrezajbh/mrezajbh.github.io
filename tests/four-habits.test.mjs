// The experiment with the habits of a company (tools/game/four-learn.mjs), the window in which a player sets those of the team, and a finished game as a short text.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {design, effects, surface, pairs, best, guess, simple, r2, fifths, middle, plan, watch, WATCH, CARE, N, FILE} from "../tools/game/four-learn.mjs";
import {HABITS, USUAL, styleOf, units, usual, mindOf, did} from "../assets/js/game/four/habits.js";
import {STYLE} from "../assets/js/game/four/minds.js";
import {VERSION} from "../assets/js/game/four/rules.js";
import {key} from "../tools/game/four-play.mjs";
import {stamp, write, read} from "../assets/js/game/four/record.js";
import {createFour} from "../assets/js/game/four/live.js";
import {era} from "../assets/js/game/state.js";

const D = JSON.parse(fs.readFileSync(FILE, "utf8")), text = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);

test("the plan of the experiment uses every step of every scale once, and no habit goes with another", () => {
  const n = 500, U = design(n, 5); assert.equal(HABITS.length, 17);
  HABITS.forEach((_, j) => assert.equal(new Set(U.map(u => Math.floor(u[j] * n))).size, n));
  for (let a = 0; a < 17; a++) for (let b = 0; b < a; b++) { const r = U.reduce((s, u) => s + (u[a] - .5) * (u[b] - .5), 0) / n * 12; assert.ok(Math.abs(r) < .2, `${HABITS[a][0]} and ${HABITS[b][0]}: ${r}`); }
  assert.equal(plan().length, N.you + N.all + N.usual);
});

test("the sums find what was hidden in made-up games", () => {
  const U = design(1500, 3); let s = 7; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647, g = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  const y = U.map(u => 10 * u[0] - 5 * u[1] - 20 * (u[2] - .3) ** 2 + 8 * (u[3] - .5) * (u[4] - .5) + 2 * g()), e = effects(U, y); near(e[0][0], 8, .6); near(e[1][0], -4, .6); for (const j of [3, 4, 9, 16]) assert.ok(Math.abs(e[j][0]) < 4.5 * e[j][1], "nothing there: " + j);
  const b = surface(U.slice(0, 1100), y.slice(0, 1100)); assert.ok(r2(b, U.slice(1100), y.slice(1100)) > .7); const t = best(b, U.slice(0, 20)).u; assert.deepEqual(best(u => guess(b, u), U.slice(0, 20)).u, t, "a sum of surfaces can be given as a function"); assert.equal(t[0], .9); assert.equal(t[1], .1); near(t[2], .3, .01);
  assert.deepEqual(pairs(b).map(p => p.slice(0, 2)), [[3, 4]], "only the product that is there"); near(pairs(b)[0][2], 2, .6); assert.equal(t[3], t[4]);
  const q = simple(b, t); assert.deepEqual(q.slice(0, 5), t.slice(0, 5)); const mid = units(USUAL).map(x => +x.toFixed(1)); assert.ok(q.filter((v, j) => j > 4 && v !== mid[j]).length <= 1, "what does not matter stays as usual: " + q); assert.ok(t.filter((v, j) => j > 4 && v !== mid[j]).length > 6);
  const f = fifths(U, 2, y, U); assert.deepEqual(f.map(q => q.n), [300, 300, 300, 300, 300]); near(f[1].did, .3, .01); near(middle([1, 2, 3, 4])[0], 2.5, 1e-9);
});

test("the middle of all scales is how the computer thinks when nobody says anything", () => {
  const s = styleOf(units(USUAL)); for (const k of ["town", "woo", "dist", "way", "station"]) near(s[k], STYLE.you[k], .02); near(s.green, STYLE.you.green, 1); near(s.bold, STYLE.you.bold, .05); near(s.price, STYLE.you.price, 1e-9); for (const v of Object.values(s.taste)) near(v, 1, .01);
  assert.equal(mindOf(USUAL), "you"); assert.equal(mindOf(null), "you"); assert.equal(mindOf([1, 2]), "you"); assert.ok(usual(USUAL)); const h = USUAL.slice(); h[1] = 0; assert.ok(mindOf(h).woo < .5 && !usual(h)); assert.deepEqual(STYLE.you.taste, {}, "the usual way of thinking stays as it is");
});

test("the numbers of the experiment belong to the rules of today and fit together", () => {
  assert.equal(D.version, VERSION); assert.equal(D.key, key(), "a file of the rules has changed: play the experiment again (tools/game/four-learn.mjs), or run it with the word same if no game changes");
  assert.equal(D.you.games, 4000); assert.equal(D.all.games, 2000); assert.equal(D.usual.you.games, 600); assert.deepEqual(D.habits.map(h => h.id), HABITS.map(h => h[0]));
  for (const h of D.habits) { assert.equal(h.first.length, 5); near(h.first.reduce((a, x) => a + x[0], 0) / 5, D.you.first[0], .002); near(h.all.reduce((a, x) => a + x[0], 0) / 5, D.all.deg[0], .003); assert.ok(h.you.first[1] > .02 && h.you.first[1] < .08); }
  for (const s of D.sets) { assert.equal(s.u.length, 17); assert.ok(s.u.every(u => [.1, .3, .5, .7, .9].includes(u))); assert.equal(s.you.games, 600); assert.equal(s.all.games, 300); }
  const S = Object.fromEntries(D.sets.map(s => [s.id, s])); assert.ok(S.win.you.first[0] > D.usual.you.first[0], "the habits that win most win more than the usual ones"); assert.ok(S.cool.all.deg[0] < D.usual.all.deg[0] - .2, "who thinks only of CO2 keeps Denmark cooler"); assert.ok(S.cool.all.dark[0] > 10 * D.usual.all.dark[0], "but homes sit in the dark"); assert.ok(S.both.all.deg[0] < D.usual.all.deg[0] - .2 && S.both.all.dark[0] < 2 * D.usual.all.dark[0], "one can have both: cooler, and the light on"); assert.ok(D.model.lead.top > D.model.lead.low + .2, "the model tells good games from bad ones that it has not seen");
});

test("what else a habit changes, and the same years with and without the works for hydrogen, ammonia and fuel", () => {
  const ids = HABITS.map(h => h[0]); let all = 0; for (const h of D.habits) for (const [id, e, half, mean] of h.builds) { all++; assert.ok(ids.includes(id) && id !== h.id, h.id + ": " + id); assert.ok(Math.abs(e) > 1.5 * half && (mean > 0 || id === "price"), "only what stands out clearly: " + h.id + " " + id); } assert.ok(all > 10);
  const W = D.works, year = (g, y) => g.at[W.years.indexOf(y)]; assert.equal(W.games, 60); assert.deepEqual(W.years, WATCH); assert.equal(watch(2).length, 6); assert.ok(watch(2).every(t => t.all && t.watch === WATCH));
  for (const id of Object.keys(CARE)) { assert.equal(W[id].at.length, WATCH.length); const [a, b] = [year(W[id], 2015), year(W[id], 2045)]; assert.ok(a.games === 60 && b.games > 50 && b.games <= 60); assert.ok(b.made[0] > a.made[0] + 3, "fuel and ammonia come late"); assert.ok(Math.abs(a.change[0]) < .1); assert.ok(b.change[0] + b.change[1] < 0, "in 2045 the works save CO2: " + id); assert.ok(b.net[0] < a.net[0]); }
  near(W.usual.deg[0], D.usual.all.deg[0], .06);
});

test("a finished game goes into a short text and comes back", () => {
  assert.equal(stamp(1853.4, {k: "join"}, 6).length, 5);
  const L = createFour({seed: 9, level: 0, homes: [7, 11, 4, 8], era}), hist = []; L.order(0, [{p: {k: "woo"}, a: 7}]); for (let n = 0; L.year < 1861 && n < 900; n++) { if (L.Z.chest.open >= 0) L.word(-1); else if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else L.tick(1); } assert.ok(L.year >= 1861); hist.push({y: 1860, homes: [.1, .2, .3, .05], points: [0, 2, 1, 0], deg: .034});
  const t = write(L, hist), r = read(t); assert.match(t, /^[A-Za-z0-9_.~-]{20,9000}$/, "fits into the rules of the database"); assert.equal(r.version, VERSION); assert.equal(r.home, 7); assert.equal(r.level, 0); assert.equal(r.game, -1); assert.ok(r.year >= 1860 && r.year <= 1862); assert.equal(r.did.length, 17); near(r.did[0], did(L.co[0])[0], .01);
  assert.deepEqual(r.rows, [{y: 1860, homes: [.1, .2, .3, .05], points: [0, 2, 1, 0], deg: .03}]); assert.ok(r.orders.some(o => o.k === "woo" && o.a === 7)); for (const bad of ["", "4a", t.slice(0, -2), t.replace("4a", "4b"), t + "€"]) assert.equal(read(bad), null);
});

test("the page knows the window, the worker plays without it, and nothing is sent", () => {
  const main = text("assets/js/game/four/main.js"), sheets = text("assets/js/game/four/sheets.js"), team = text("assets/js/game/four/team.js"), trial = text("assets/js/game/four/trial.js"), shelf = text("assets/js/game/four/shelf.js");
  assert.match(main, /mindOf\(get\(TEAM\)\?\.h\)/); assert.match(main, /habits\(\)\{sheets\.go\("habits"\)\}/); assert.match(sheets, /data-do="habits"/); assert.match(shelf, /data-do="habits"/); assert.match(sheets, /import\("\.\/team\.js"\)/); assert.match(trial, /type:"module"/);
  for (const s of [team, trial, text("assets/js/game/four/record.js"), text("assets/js/game/four/habits.js")]) assert.doesNotMatch(s, /firestore|store\.js|XMLHttpRequest|sendBeacon|https?:/);
  for (const l of ["", "da/", "ar/"]) { const h = text(l + "game-lessons.html"); assert.match(h, /id="main-game"/); assert.match(h, /habits\.css/); assert.match(text(l + "game-play.html"), /habits\.css/); }
});
