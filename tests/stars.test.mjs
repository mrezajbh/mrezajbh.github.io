// Tests of the three advisers: their goals, the stars they give, what they think of a move, and the figures of the game. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {ROLES, rate, rates} from "../assets/js/game/council.js";
import {LAW, limit, onTime, life, check, count, aims, likes} from "../assets/js/game/goals.js";
const {A, N} = E, at = f => new URL("../" + f, import.meta.url), read = f => fs.readFileSync(at(f), "utf8"), near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} is not ${b}`);
// the greenhouse gases of the real Denmark, decade by decade
const PATH = (() => { let s = E.start(); const p = []; while (s.t < N) { s = E.step(s, L.history(s)); p.push(s.last.co2.net); } return p; })();
const states = g => { let s = E.start(); return C.split(g).turns.map(x => s = E.step(s, C.decodeTurn(s, x))); }, stars = l => l.map(s => check(s, PATH)), total = l => l.reduce((n, c) => n + count(c), 0);
const real = t => { let s = E.start(); while (s.t < t) s = E.step(s, L.history(s)); return s; };

test("the forester's goal follows the real Denmark, and from the 2020s on the Climate Act", () => {
  for (let t = 0; t < 17; t++) assert.equal(limit(t, PATH), PATH[t]);
  assert.equal(LAW, .3);                                                 // 70% less than in 1990
  assert.equal(limit(17, PATH), .3 * PATH[14]); assert.equal(limit(18, PATH), .15 * PATH[14]); assert.equal(limit(19, PATH), 0);
  assert.equal(E.YEAR(14), 1990); assert.equal(E.YEAR(17), 2020);
});

test("a star is given when the goal is reached, and not when it is missed by a little", () => {
  const s = real(18), c = Float64Array.from(s.clock, () => 2020), S = o => ({...s, ref: 1, wel: 1, clock: c, ...o, last: {...s.last, co2: {...s.last.co2, net: 0, ...o.co2}}});
  assert.deepEqual(check(S({}), PATH), {treasurer: true, engineer: true, forester: true});
  assert.equal(check(S({wel: .99}), PATH).treasurer, true); assert.equal(check(S({wel: .9899}), PATH).treasurer, false);
  const late = c.slice(); late[4] = 2019.9; assert.equal(onTime(S({clock: late})), A - 1); assert.equal(check(S({clock: late}), PATH).engineer, false);
  const l = limit(17, PATH); assert.equal(check(S({co2: {net: l}}), PATH).forester, false); assert.equal(check(S({co2: {net: l - .001}}), PATH).forester, true);
});

test("the words of a goal say the same as its star", () => {
  for (const T of [real(5), real(12), real(18), real(20)]) { const a = aims(T, PATH), c = check(T, PATH); for (const w of ROLES) assert.equal(a[w].length, 3); assert.equal(a.engineer[2], `${onTime(T)} of 13`); assert.equal(c.engineer, a.engineer[2] === "13 of 13"); }
  assert.equal(aims(real(20), PATH).forester[1], "nothing left"); near(life(real(9)), 1, 1e-3);
});

test("the real Denmark has 40 stars, the best game of the computer players 43, and all 60 can be won", () => {
  let s = E.start(); const R = []; while (s.t < N) R.push(s = E.step(s, L.history(s))); const r = stars(R);
  assert.equal(total(r), 40); assert.ok(r.every(c => c.treasurer && c.engineer && !c.forester));      // the treasurer and the engineer measure with the real Danes
  assert.equal(total(stars(states(JSON.parse(read("assets/data/game-lessons.json")).best?.g || JSON.parse(read("assets/data/game-lessons.json")).full.best.g))), 43);
  const all = states(JSON.parse(read("tests/data/game-stars.json")).g); assert.equal(all.length, N); assert.equal(total(stars(all)), 60);
  for (const x of all) assert.ok(x.last.total <= x.last.purse * (1 + 1e-9)); const e = E.result(all.at(-1)); assert.equal(e.cities, A); assert.ok(e.wel >= .99 && e.net <= 0 && e.deg < 2);
});

test("the measure of all three at once is the measure of each of them", () => {
  for (const t of [0, 6, 13, 19]) { const s = real(t), P = L.history(s), o = rates(s, P); for (const w of ROLES) near(o[w], rate(s, P, w), 1e-12); assert.equal(o.then === null, t === 19); }
});

test("the advisers like what helps their goal, and do not like what harms it", () => {
  const s = real(17), P = E.plan(s), was = rates(s, P), k = E.KINDS.indexOf("wind"), Q = {...P, n: P.n.slice()}, B = {...P, n: P.n.slice()};
  Q.n[k * A + 0] = 100; B.n[E.KINDS.indexOf("coal") * A + 0] = 40;                                       // wind turbines; coal power stations
  const wind = likes(was, rates(s, Q)), coal = likes(was, rates(s, B)); assert.equal(wind.forester, 1); assert.ok(wind.net < 0);
  assert.equal(coal.treasurer, 1); assert.equal(coal.forester, -1); assert.ok(coal.ask < 0 && coal.net > 0);                                     // cheaper, and dirtier
  const same = likes(was, was); for (const w of ROLES) assert.equal(same[w], 0); assert.equal(same.ask, 0);
});

test("the pictures of the figures are there, in both formats", () => {
  const css = read("assets/css/game.css"), js = read("assets/js/game/cast.js"), html = read("game.html");
  const names = ["team", "teams", "you", "yous", "family", "stand", ...[0, 1, 2, 3].flatMap(n => ["mayor" + n, `mayor${n}s`]), ...js.match(/WRITERS=\[([^\]]+)\]/)[1].split(",").map(x => x.replace(/"/g, ""))];
  assert.equal(names.length, 34); for (const n of names) for (const e of ["avif", "webp"]) assert.ok(fs.statSync(at(`assets/img/game/cast/${n}.${e}`)).size > 2000, `${n}.${e}`);
  for (const m of [...css.matchAll(/url\("?\.\.\/img\/game\/cast\/([\w-]+\.\w+)/g), ...html.matchAll(/assets\/img\/game\/cast\/([\w-]+\.(?:avif|webp))/g)]) assert.ok(fs.existsSync(at("assets/img/game/cast/" + m[1])), m[1]);
});

test("the page says who is who, and that all of them are invented", () => {
  const html = read("game.html"), i = html.indexOf('id="who-is-who"'), part = html.slice(i, html.indexOf("</section>", i)); assert.ok(i > 0);
  assert.match(part, /All persons are invented/); for (const n of ["The treasurer", "The engineer", "The forester", "The foreman", "The mayors", "The swan", "The family of the mill"]) assert.ok(part.includes(n), n);
  assert.match(html, /The real Denmark has 40 of the 60 stars, and a search has found a game that wins all 60\./);      // tested above
  assert.match(part, /at least 99%/); assert.match(part, /Climate Act/); assert.match(html, /class="g-yous" role="radiogroup"/);
});

test("the page writes the figures to choose from as the game does", async () => {
  globalThis.matchMedia ??= () => ({matches: false, addEventListener() {}}); const {figures} = await import("../assets/js/game/views.js"), html = read("game.html"), i = html.indexOf('class="g-yous"'), j = html.indexOf(">", i) + 1;
  assert.ok(html.startsWith(figures(), j), "tools: _gfig in the page builder and figures() in views.js differ");
});
