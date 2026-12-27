// Tests of the plasma plants (plasma.js, engine.js): their numbers against the papers, their rules, the two games on the page and what the missions say. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import {G} from "../assets/js/game/data.js";
import * as E from "../assets/js/game/engine.js";
import * as C from "../assets/js/game/code.js";
import * as H from "../assets/js/game/policy.js";
import * as W from "../assets/js/game/names.js";
import * as Q from "../assets/js/game/missions.js";
import {PAPER, PLASMA, perN} from "../assets/js/game/plasma.js";
import {NAME, PLANT as BOOK, TEC, LAB} from "../assets/js/game/how.js";
import {LINES} from "../assets/js/game/hud.js";
const {A, N, KINDS, TI, K = Object.fromEntries(KINDS.map((k, i) => [k, i]))} = E, here = p => new URL("../" + p, import.meta.url), pl = G.plant, near = (x, y, tol, what) => assert.ok(Math.abs(x / y - 1) <= tol, `${what}: ${x}, not ${y}`);
const at = (v, year) => Array.isArray(v) ? v[(year - 1850) / 10] : v, game = JSON.parse(readFileSync(here("assets/data/game-plasma.json"), "utf8"));

test("the arc: 48 to 61 kWh for a kilogram of nitrogen until the 2010s, around the 55 that Norway needed in 1928, and 36 with the best arc of today", () => {
  const n = PAPER.arc.norway, norway = n.mw * 8760 / 1000 / n.kt;                                      // GWh for a thousand tonnes = kWh for a kilogram
  near(norway, 55, .001, "238.6 MW for 38,000 t of nitrogen a year"); assert.ok(at(pl.arc.kwh, 1920) < norway && norway < at(pl.arc.kwh, 1900));
  near(at(pl.arc.kwh, 1900), 3.1e6 / 3600 / 14.007, 1e-3, "3.1 MJ a mole"); near(at(pl.arc.kwh, 1920), 2.4e6 / 3600 / 14.007, 1e-3, "2.4 MJ a mole"); near(at(pl.arc.kwh, 2020), 1.8e6 / 3600 / 14.007, 1e-3, "1.8 MJ a mole"); near(perN(.7), 13.9, .005, "0.7 MJ a mole, where the paper sees it level with ammonia");
  assert.ok(pl.arc.cap.every(v => Math.abs(v - 900 / .6 * 1.1484) < 1), "the generator of 0.90 euros a watt is 60% of the plant");
});

test("methane plasma: hydrogen, power and carbon as in the plant of the US laboratory", () => {
  const p = PAPER.pyro, gas = p.gas * p.lhv / 3600;                                                    // MW of methane
  near(gas, 520.6, .001, "MW of gas"); near(pl.pyro.h2, 7800 * 119.96 / 3600 / gas, 1e-6, "hydrogen"); near(pl.pyro.el, 214 / gas, 1e-6, "power"); near(pl.pyro.el / pl.pyro.h2 * 119.96 / 3.6, 27.4, .01, "kWh for a kilogram of hydrogen");
  // the carbon: what is solid and what leaves through the stack is what came in
  const stack = 622; near(p.solid + stack, p.carbon, .001, "the balance of the carbon"); assert.ok(p.solid / p.carbon > .97 && p.solid / p.carbon < 1);
  // the energy: hydrogen and carbon hold less than what goes in
  const carbon = pl.pyro.solid * 12.011 / 44.009 * 32.79 / 3.6; assert.ok(pl.pyro.h2 + carbon < 1 + pl.pyro.el, `${pl.pyro.h2} + ${carbon}`);
  assert.ok(pl.pyro.solid < 3.6 / 50.01 * 44.009 / 16.043, "never more carbon than the methane has"); near(pl.pyro.flh, .85 * 8760, 1e-3, "85% of the year");
});

test("CO2 plasma: the part of the power in the CO, and where it would be level with electrolysis", () => {
  [[2020, .27, .67], [2030, .33, .73], [2040, .43, .77]].forEach(([y, eff, even]) => {
    near(at(pl.split.eff, y), eff, .02, `${y}`); near(at(pl.electro.eff, y) * pl.split.co / (pl.efuel.h2 - pl.split.h2), even, .01, `level in ${y}`); assert.ok(at(pl.split.eff, y) < even);
  });
  near(pl.split.h2 / pl.efuel.h2, 2 / 3, 1e-9, "CO + 2 H2 instead of CO2 + 3 H2");
  near(pl.split.co, pl.efuel.co2 / 44.009 * 28.01 * 10.103 / 3.6, 1e-3, "the CO holds the carbon of the CO2");
  // the sheet of the paper: 41, 34 and 20 GJ for a tonne of CO, 10.1 GJ of it in the CO
  assert.deepEqual(PAPER.split.power, [41, 34, 20]); assert.ok(pl.split.eff.every((v, t) => t === 0 || v >= pl.split.eff[t - 1]) && pl.split.cap.every((v, t) => t === 0 || v <= pl.split.cap[t - 1]));
});

test("the text of a game holds the three plants, and older games are read as before", () => {
  assert.deepEqual(KINDS.slice(26), ["arc", "pyro", "split"]); assert.deepEqual(KINDS.slice(26), PLASMA); assert.equal(E.TECH.length, 40); assert.deepEqual(E.TECH.slice(37).map(t => t[0]), PLASMA);
  let s = E.start(0), T = []; for (let t = 0; t < N; t++) { const P = H.history(s); if (t >= 6) P.n[K.arc * A + 8] = t % 3; if (t >= 18) { P.n[K.pyro * A + 2] = 4; P.n[K.split * A + 11] = 1; } T.push(C.encodeTurn(s, P)); const back = C.decodeTurn(s, T[t]); assert.deepEqual([...back.n], [...P.n]); s = E.step(s, back); }
  assert.match(C.join(T), /^[A-Za-z0-9_.~-]+$/); assert.equal(E.result(C.replay(C.join(T))).deg, E.result(s).deg);
});

test("rules: no biogas, no methane plasma; no CO2, no fuel from CO; and what is made is never more than what goes in", () => {
  const run = f => { let s = E.start(0); const R = []; for (let t = 0; t < N; t++) { const P = H.history(s); f(P, t); s = E.step(s, P); R.push(s.last); } return R; }, set = (P, k, a, n) => { P.n[K[k] * A + a] = n; };
  const none = run(() => {}); assert.ok(none.every(R => Object.values(R.plasma).every(v => !v)), "the real Denmark has no plasma plants");
  const dry = run((P, t) => { if (t === 18) for (let a = 0; a < A; a++) { set(P, "pyro", a, 20); P.n[K.biogas * A + a] = 0; } }), d = dry[18].plasma; assert.ok(d.fed > 0 && d.fed < .5 && d.gas <= none[18].fuel.bio + 1e-6, `${d.gas} of ${none[18].fuel.bio}`);
  const wet = run((P, t) => { if (t === 18) for (let a = 0; a < A; a++) { set(P, "biogas", a, 9); set(P, "pyro", a, 3); } }), p = wet[18].plasma;
  assert.ok(p.gas > 1 && p.fed <= 1); near(p.h2, p.gas * pl.pyro.h2, .02, "hydrogen"); near(p.solid, p.gas * pl.pyro.solid, 1e-9, "carbon"); assert.ok(p.kept <= p.solid + 1e-9 && p.co === 0);
  const chain = run((P, t) => { if (t === 19) { for (const a of [5, 1, 0, 3, 4]) set(P, "sea", a, 3); for (const a of [7, 5, 11]) { set(P, "split", a, 3); set(P, "electro", a, 4); set(P, "efuel", a, 5); } for (let a = 0; a < A; a++) set(P, "capture", a, 4); } }), c = chain[19];
  assert.ok(c.plasma.coFuel > 0 && c.plasma.coFuel <= c.fuel.efuel + 1e-9, `${c.plasma.coFuel} of ${c.fuel.efuel}`); near(c.plasma.co, c.plasma.coFuel * pl.split.co, 1e-9, "CO");
  const old = run((P, t) => { if (t === 6) set(P, "arc", 8, 1); })[6]; assert.ok(old.plasma.n > 0 && old.plasma.n <= E.unitOf(K.arc, 8, 6) * 8760 / at(pl.arc.kwh, 1910) + 1e-9); assert.ok(old.plasma.nUsed <= old.plasma.n + 1e-12);
});

test("ships, planes and machines never burn more new fuel than was made, nor more than they need", () => {
  const texts = [game.with.g, game.without.g, ...JSON.parse(readFileSync(here("assets/data/game-worlds.json"), "utf8")).worlds?.map?.(w => w.g ?? w.best?.g).filter(Boolean) ?? []]; assert.ok(texts.length >= 2); let seen = 0;
  for (const g of texts) C.replay(g, s => { const R = s.last, f = R.fuel, need = R.area.reduce((c, a) => c + a.need.ships, 0); assert.ok(f.ships <= f.efuel + f.ammonia + 1e-9 && f.ships <= need + 1e-9 && f.ships >= 0); if (f.ships > .1) seen++; });
  assert.ok(seen > 3);
});

test("the two Denmarks of the page: the same living standard, light in all towns, and plasma makes the cooler one", () => {
  const R = Object.fromEntries(["with", "without"].map(k => [k, E.result(C.replay(game[k].g))]));
  for (const k of ["with", "without"]) { near(R[k].deg, game[k].deg, 1e-4, k); near(R[k].net, game[k].net, 1e-3, k); assert.ok(R[k].wel >= .99 && R[k].cities === A); }
  assert.ok(R.with.deg < R.without.deg - .01); let built = 0; C.replay(game.without.g, s => { for (const k of PLASMA) for (let a = 0; a < A; a++) built += E.standing(s, K[k], a, s.t - 1); }); assert.equal(built, 0);
  assert.ok([game.with.g, game.without.g].every(g => g.length <= 9000 && /^[A-Za-z0-9_.~-]+$/.test(g)));
});

test("every plasma plant has its names, its page in the book, its place in the library and its large picture", () => {
  const book = readFileSync(here("game-book.html"), "utf8");
  for (const k of PLASMA) { assert.ok(W.PLANT[k] && W.PLANT[k].length >= 3 && W.TECHS[k], k); assert.ok(BOOK[k] && TEC[k] && NAME[BOOK[k]], k); assert.ok(book.includes(`id="${BOOK[k]}"`), BOOK[k]); assert.equal(LINES.flatMap(l => l[2]).filter(x => x === k).length, 1, k); for (const f of ["avif", "webp"]) assert.ok(existsSync(here(`assets/img/game/play/plasma-${k}.${f}`)), k); }
  assert.equal(LAB.plasma, "torch");
});

test("what the missions with plasma say at their end is what the papers and the engine say", () => {
  const [one, two, three] = Q.PLASMAS.map(x => x.why[0]); assert.ok(Q.PLASMAS.every(x => x.why[1].length && x.why[1].every(([n, u]) => n && u.startsWith("https://"))));
  let s = E.start(0); while (s.t < 6) s = E.step(s, H.history(s)); const el = E.step(s, H.history(s)).last.el, furnace = .01 * 8.76;                                             // TWh a year of 10 MW, one piece of the build bar
  assert.ok(2 * furnace > el && furnace < el, `${furnace} of ${el}`); assert.match(one, /about 61 kWh.*still takes 36/); assert.equal(Math.round(at(pl.arc.kwh, 1910)), 61); assert.equal(Math.round(at(pl.arc.kwh, 2020)), 36);
  assert.ok(pl.pyro.el / pl.pyro.h2 < .5 / at(pl.electro.eff, 2020)); assert.match(two, /less than half of the power/); near(pl.pyro.solid, G.co2.gas, .07, "biogas in a boiler, in place of bought gas"); assert.ok(pl.pyro.solid <= G.co2.gas);
  assert.match(three, /a third of the power.*three quarters.*90%/); near(at(pl.split.eff, 2030), 1 / 3, .02, "a third"); near(at(pl.electro.eff, 2030) * pl.split.co / (pl.efuel.h2 - pl.split.h2), .75, .03, "three quarters"); assert.equal(PAPER.record.plasma, .9);
});
