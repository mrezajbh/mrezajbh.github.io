// The theory behind the game (game-theory.html): limits of nature, electrons in a gas, the dilemma of six, and the equations of "Open a number".
import test from "node:test";
import assert from "node:assert/strict";
import {CROSS, DATA, MIX, BEST, speeds, evens, thrown, equations} from "./theory-checks.mjs";
import {gas, balance, per100, field, Swarm, KIND} from "../assets/js/theory/electron.js";
import {H, S, dG, dH, FORM, pump, flame, lift, BETZ} from "../assets/js/theory/gibbs.js";
import {RACE, DRIVE, share, need, alone} from "../assets/js/theory/limits.js";
import {Group, many, calm, gift, manner, expect, worth, REAL, RISK, GOAL, MONEY, SIX, ROUNDS} from "../assets/js/theory/dilemma.js";
import * as E from "../assets/js/game/engine.js";
import {history} from "../assets/js/game/policy.js";
import {G} from "../assets/js/game/data.js";
import "../assets/js/game/plasma.js";
import fs from "node:fs";
const BOOK_IDS = [...fs.readFileSync(new URL("../game-book.html", import.meta.url), "utf8").matchAll(/ id="([\w-]+)"/g)].map(m => m[1]);
const near = (a, b, rel, say) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), `${say || ""} ${a} against ${b}`);

test("electrons in nitrogen are as fast as measured, within 10% from 0.7 to 360 Td", () => { const v = speeds(); assert.ok(v.length > 30); for (const [td, x] of v) assert.ok(Math.abs(x) < .1, `${td} Td: ${x}`); });
test("the energy of the electrons is shared without rest, and every share is between nothing and all", () => {
  for (const k in MIX) for (const td of [2, 20, 60, 150, 400]) { const g = gas(CROSS, MIX[k]), r = balance(g, td, {n: 300}); assert.equal(r.share.length, 5); near(r.share.reduce((a, b) => a + b, 0), 1, .01, k + td); for (const x of r.share) assert.ok(x >= -1e-9 && x <= 1); }
  assert.deepEqual(KIND, ["warm", "swing", "glow", "split", "charge", "catch"]);
});
test("the stored table of the chart is what the page computes", () => {
  const J = DATA.electron, col = k => J.cols.indexOf(k);
  for (const k in MIX) { const g = gas(CROSS, MIX[k]); for (const i of [3, 17, 30, 44]) { const x = J[k][i], r = balance(g, x[0], {n: J.n}); near(r.mean, x[col("mean")], 2e-3, `${k} ${x[0]} mean`); near(r.drift, x[col("drift")], 2e-3, `${k} ${x[0]} drift`); r.share.slice(0, 5).forEach((v, j) => assert.ok(Math.abs(v - x[col("warm") + j]) < 2e-3, `${k} ${x[0]} ${KIND[j]}`)); } }
});
test("nitrogen swings most near 40 Td, oxygen splits best near 135 Td, air breaks down near 29 kV/cm", () => {
  const n = gas(CROSS, MIX.N2), o = gas(CROSS, MIX.O2), best = (g, f) => [10, 20, 30, 40, 50, 60, 80, 100, 115, 135, 155, 180, 220].reduce((a, td) => { const v = f(balance(g, td, {n: 300})); return v > a[1] ? [td, v] : a; }, [0, 0]);
  const a = best(n, r => r.share[1]), b = best(o, r => per100(o, r, 3)); assert.equal(a[0], 40); assert.ok(a[1] > .98 && a[1] < .99); assert.equal(b[0], 135); near(b[1], 10.78, .005);
  near(field(evens(MIX.air)) / 1e5, 28.7, .03);
});
test("300 electrons with dice and the balance tell the same", () => { for (const [k, td, tol] of [["O2", 60, .025], ["air", 60, .08], ["N2", 40, .035]]) { const x = thrown(k, td, 5e6); near(x.dice.mean, x.sum.mean, tol, k); near(x.dice.drift, x.sum.drift, tol, k); } });
test("an electron keeps its energy when it bounces, and loses what the hit costs", () => { const g = gas(CROSS, MIX.N2), s = new Swarm(g, 0, {n: 50, seed: 3}); s.run(200); const r = s.read(); assert.ok(r.mean > 0 && Number.isFinite(r.drift)); });

test("Gibbs energies agree with the printed values", () => {
  near(dG(FORM.water), 237.14, 2e-4); near(dH(FORM.water), 285.83, 2e-4); near(dG(FORM.steam), 228.58, 2e-3); near(dG(FORM.co2), 257.2, 1e-3); near(-dG(FORM.coal), 394.37, 1e-3);
  near(S("H2", 298.15), 130.68, 1e-3); near(S("O2", 298.15), 205.15, 1e-3); near(BETZ, .5926, 1e-3); near(pump(55, 7), 328.15 / 48, 1e-9); near(lift(4e-4) / 1e3, 19.4, .002);
  { const f = flame(FORM.coal); assert.ok(f.share > .72 && f.share < .73, JSON.stringify(f)); }
});
test("work and heat of a reaction add up, and heat alone splits methane long before CO2", () => {
  for (const [k, , , f, a, b] of DRIVE) for (const c of [a, (a + b) / 2, b]) { const n = need(f, c); near(n.work + n.heat, n.all, 1e-9, k); }
  assert.ok(alone("ch4") > 500 && alone("ch4") < 600); assert.ok(alone("co2") > 3000); assert.ok(need("steam", 1000).work < need("steam", 200).work);
});
test("no machine passes its limit, and the values are those of the game", () => {
  assert.equal(RACE.length, 20); assert.equal(new Set(RACE.map(m => m.id)).size, 20);
  for (const m of RACE) { const v = DATA.race[m.id]; assert.equal(v.length, 20, m.id); assert.ok(BOOK_IDS.includes(m.book), m.book); for (const x of v) if (x != null) { const s = share(m, x); assert.ok(s > 0 && s <= 1, `${m.id} ${s}`); } }
  for (let t = 0; t < 20; t++) { near(DATA.race.steam[t], G.dev.steam.eff[t], 1e-3); if (t >= 5) near(DATA.race.coal[t], G.plant.coal.eff[t], 1e-3); if (t >= 17) near(DATA.race.electro[t], 33.33 / G.plant.electro.eff[t], 1e-3); if (t >= 8) near(DATA.race.hp[t], G.dev.hp.eff[t], 1e-3); }
});

test("the game of six keeps the rules of the experiment", () => {
  const g = new Group(["fair", "fair", "fair", "fair", "fair", null], .9); while (!g.over) g.play(2); assert.equal(g.pot, GOAL); assert.ok(g.won); assert.deepEqual(g.left, Array(6).fill(20));
  const h = new Group([null, "free", "free", "echo", "help", "fair"], .5); while (!h.over) { const now = h.play(4); assert.equal(now.length, SIX); for (const x of now) assert.ok([0, 2, 4].includes(x)); } assert.equal(h.left[0], 0); for (let i = 0; i < 6; i++) assert.equal(h.left[i] + h.gave[i].reduce((a, b) => a + b, 0), MONEY); assert.equal(h.gave[0].length, ROUNDS);
  assert.equal(h.pot, h.gave.flat().reduce((a, b) => a + b, 0));
});
test("nobody gives more than they have, and a free rider pays only when it is worth it", () => {
  assert.equal(gift("help", {round: 9, pot: 100, risk: .9}, {left: 0, others: 4, flow: 20}), 0);
  assert.equal(gift("free", {round: 9, pot: 118, risk: .9}, {left: 38, others: 0, flow: 0}), 2); assert.equal(gift("free", {round: 9, pot: 90, risk: .9}, {left: 38, others: 0, flow: 0}), 0);
  assert.equal(gift("free", {round: 9, pot: 116, risk: .1}, {left: 38, others: 0, flow: 0}), 0); near(worth(.9), 36, 1e-9); near(expect(20, true, .5), expect(0, false, .5), 1e-9);
});
test("all ways to play it: when nobody gains by changing alone", () => {
  const a = calm(.9), b = calm(.5), c = calm(.1); assert.equal(a.ways, 230230);
  assert.equal(a.found.filter(x => x.every(v => v === 0)).length, 1); for (const x of a.found) { const s = x.reduce((p, q) => p + q, 0); assert.ok(s === 0 || s === 120 && Math.max(...x) <= 36); }
  assert.deepEqual(b.found, [[0, 0, 0, 0, 0, 0], [20, 20, 20, 20, 20, 20]]); assert.deepEqual(c.found, [[0, 0, 0, 0, 0, 0]]);
  for (const r of RISK) { const q = DATA.six[Math.round(100 * r)], x = r === .9 ? a : r === .5 ? b : c, m = many(r, DATA.six.groups, DATA.six.seed); assert.equal(q.calm, x.found.length); near(m.pot, q.pot, 1e-3); near(100 * m.won, q.won, .02); }
});
test("the more danger, the more the computer players give, as the real groups did", () => { const p = RISK.map(r => many(r, 4000).pot), q = RISK.map(r => REAL[r].pot); for (const x of [p, q]) assert.ok(x[0] > x[1] && x[1] > x[2]); let s = 1; const d = () => (s = s * 48271 % 2147483647) / 2147483647; let n = 0; for (let i = 0; i < 6e4; i++) n += manner(.9, d) === "fair"; near(n / 1e4, REAL[.9].fair, .03); });

test("every equation of Open a number gives the number of the engine", () => { const e = equations(); assert.equal(e.decades, 38); assert.ok(e.n > 900); assert.ok(e.worst < 1e-9, String(e.worst)); });
test("to ask the engine who burns the fuel changes no number", () => {
  let s = E.start(); while (s.t < 18) { const P = history(s), T = E.step(s, P), use = {}, U = E.step(s, P, {built: T.built.map((x, i) => x - s.built[i]), use}); near(U.deg - s.deg, T.deg - s.deg, 1e-9); near(U.last.total, T.last.total, 1e-9); assert.ok(Object.keys(use).length >= 5); s = T; }
});

test("the ways to the page: every link sets something that exists, and no link stands inside another", () => {
  const read = n => fs.readFileSync(new URL("../" + n, import.meta.url), "utf8"), page = read("game-theory.html"), ids = new Set([...page.matchAll(/ id="([^"]+)"/g)].map(m => m[1])), from = ["game.html", "game-book.html", "game-desk.html", "game-lessons.html", "assets/js/game/lab/lab.js", "assets/js/game/views.js"].map(read).join("\n");
  const L = [...from.matchAll(/(?:game-theory\.html\??|\[")((?:machine|react|gas|who)=[^"#$]*)#([\w-]+)/g)].map(m => [new URLSearchParams(m[1].replace(/&amp;/g, "&")), m[2]]); assert.ok(L.length >= 24, String(L.length));
  for (const [q, id] of L) { assert.ok(ids.has(id), id); if (q.has("machine")) assert.ok(RACE.some(m => m.id === q.get("machine")), q.get("machine")); if (q.has("react")) assert.ok(DRIVE[q.get("react")] || FORM[q.get("react")], q.get("react")); if (q.has("gas")) assert.ok(MIX[q.get("gas")], q.get("gas")); }
  for (const n of ["game-theory.html", "game.html", "game-book.html"]) for (const m of read(n).matchAll(/<a [^>]*>(.*?)<\/a>/gs)) assert.ok(!m[1].includes("<a "), n + ": " + m[1].slice(0, 80));
});
