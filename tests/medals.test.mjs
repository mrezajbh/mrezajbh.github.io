// Tests of the fifteen medals and of the foreman who shows a new player the first steps. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {MEDALS, KEYS, FINAL, facts, won, finals, before, cabinet, keep} from "../assets/js/game/medals.js";
const {N} = E, at = f => new URL("../" + f, import.meta.url), read = f => fs.readFileSync(at(f), "utf8"), all = () => true, none = () => false;
// the real Denmark: its greenhouse gases, and what the medals look at
const PATH = [], REAL = []; { let s = E.start(); while (s.t < N) { s = E.step(s, L.history(s)); PATH.push(s.last.co2.net); REAL.push(facts(s, PATH)); } }
const game = (g, each) => { let s = E.start(); return C.split(g).turns.map(x => { const P = C.decodeTurn(s, x); s = E.step(s, P); each?.(s, P); return facts(s, PATH); }); };
const STARS = game(JSON.parse(read("tests/data/game-stars.json")).g), BEST = JSON.parse(read("tests/data/game-crews.json")), FULL = game(BEST.full.g || BEST.full), LATE = game(BEST.late.g || BEST.late), year = t => 1850 + 10 * t;
const page = read("game.html");

test("fifteen medals, five of each metal, each with a name, a rule and a picture", () => {
  assert.equal(MEDALS.length, 15); assert.equal(new Set(KEYS).size, 15); assert.equal(new Set(MEDALS.map(x => x[2])).size, 15);
  assert.deepEqual(MEDALS.map(x => x[1]), [..."bbbbbsssssggggg"].map(x => ({b: "bronze", s: "silver", g: "gold"})[x])); for (const [, , name, rule] of MEDALS) { assert.match(name, /^[A-Z].+/); assert.match(rule, /^[A-Z].+\.$/); }
  for (const k of FINAL) assert.ok(KEYS.includes(k)); for (const e of ["avif", "webp"]) assert.ok(fs.statSync(at(`assets/img/game/cast/medals.${e}`)).size > 50000);
});

test("the real Denmark wins no medal that is measured against it", () => {
  assert.deepEqual(won(REAL, all, REAL), {});                            // two stars in every decade, cables, wind and towns at their own time, coal to the end, gases left over
  assert.deepEqual(Object.values(before(REAL)).map(year), [1930, 2020, 2020]);
  assert.match(page, /cables between all towns in the 1930s, half of its power from the wind in the 2020s, and all towns at the life of 2024 in the 2020s/);
  const deg = 3.44; assert.deepEqual(Object.keys(finals({F: REAL, own: all, mode: "engineer", world: 0, deg, real: deg, rivals: [3, 2, 1]})), []);
});

test("every medal can be won: by the game with all 60 stars, by the best games, and by sending crews", () => {
  const S = won(STARS, all, REAL), F = won(FULL, all, REAL), T = won(LATE, t => t >= 17, REAL);
  assert.equal(S.decade, 0); assert.equal(S.ten, 9); assert.ok(S.net < 8 && STARS[S.net].joined && !STARS[S.net - 1].joined);
  assert.ok(F.wind < 17 && FULL[F.wind].wind >= .5 && FULL.slice(0, F.wind).every(x => x.wind < .5)); assert.ok(F.towns < 17); assert.ok(F.coal >= 5 && FULL[F.coal].coal < .05); assert.ok(FULL[F.zero].net <= 0 && FULL[F.zero - 1].net > 0); assert.ok(F.molecule > 0);
  assert.ok(T.zero >= 17 && T.molecule >= 17 && T.coal >= 17 && T.wind === undefined && T.net === undefined);              // who starts in 2020 cannot be earlier than the real Denmark
  const end = finals({F: STARS, own: all, mode: "story", world: 3, deg: 1.4, real: 3.44, rivals: [2.9, 1.8, 1.41]}); assert.deepEqual(new Set(Object.keys(end)), new Set(FINAL)); for (const t of Object.values(end)) assert.equal(t, N - 1);
  const got = new Set([...Object.keys(S), ...Object.keys(F), ...Object.keys(end), ...Object.keys(won([{...REAL[0], hands: true}], all, REAL))]); assert.deepEqual(got, new Set(KEYS));
});

test("what an agent or history has played wins nothing, and the end needs a game that is half the player's own", () => {
  assert.deepEqual(won(FULL, none, REAL), {}); const F = won(FULL, all, REAL), G = won(FULL, t => t !== F.zero, REAL); assert.equal(G.zero, F.zero + 1);      // the next decade of one's own
  const end = own => Object.keys(finals({F: STARS, own, mode: "story", world: 0, deg: 1.2, real: 3.4, rivals: [2, 2, 2]}));
  assert.deepEqual(end(none), []); assert.deepEqual(end(t => t % 2 === 0).sort(), ["letters", "race", "swan", "under"]); assert.deepEqual(end(t => t % 3 === 0), []); assert.deepEqual(end(t => t >= 10).sort(), ["race", "swan", "under"]);
  const f = o => Object.keys(finals({F: STARS, own: all, mode: "engineer", world: 0, deg: 2, real: 3, rivals: [3, 3, 3], ...o})).sort(); assert.deepEqual(f({}), ["race", "sixty", "swan"]); assert.deepEqual(f({rivals: [3, 3, undefined]}), ["sixty", "swan"]);
  assert.deepEqual(f({rivals: [3, 2, 3]}), ["sixty", "swan"]); assert.deepEqual(f({deg: 3}), ["sixty"]); assert.deepEqual(f({F: STARS.slice(0, 19)}), []);
});

test("the cabinet keeps what was won first and lets nothing else in", () => {
  const box = new Map; globalThis.localStorage = {getItem: k => box.get(k) ?? null, setItem: (k, v) => box.set(k, String(v))};
  assert.deepEqual(cabinet(), {}); assert.deepEqual(keep({zero: 18, decade: 4}), ["decade", "zero"]); assert.deepEqual(keep({decade: 9, race: 19}, 1.234), ["race"]); assert.deepEqual(cabinet(), {zero: [18, null], decade: [4, null], race: [19, 1.234]});
  assert.deepEqual(keep({decade: 2}), []); box.set("game1-medals", '{"decade":[1,null],"other":[2,null],"swan":7}'); assert.deepEqual(cabinet(), {decade: [1, null]}); box.set("game1-medals", "{"); assert.deepEqual(cabinet(), {}); delete globalThis.localStorage; assert.deepEqual(cabinet(), {});
});

test("the page shows the same medals and rules as the game", () => {
  const i = page.indexOf('id="medals"'), part = page.slice(i, page.indexOf("</section>", i)); assert.ok(i > 0); let last = 0;
  for (const [, , name, rule] of MEDALS) { const j = part.indexOf(`<b>${name}</b><span>${rule}</span>`); assert.ok(j > last, name); last = j; } assert.equal(part.split('class="g-mdl"').length, 16);
  assert.match(page, /no coal means less than 0\.05 TWh in a year/); assert.match(read("assets/js/game/medals.js"), /NONE=\.05;/); assert.match(page, /your figure, your medals and the speed of the clock are kept there/);
});

test("the foreman's steps come one after the other, wait while something is under way, and end for good", async () => {
  globalThis.matchMedia ??= () => ({matches: false, addEventListener() {}}); const box = new Map, D = globalThis.document, T = [globalThis.setTimeout, globalThis.clearTimeout, globalThis.setInterval, globalThis.clearInterval]; let now = 0, id = 0, jobs = [];
  const {createCoach, STEPS} = await import("../assets/js/game/coach.js"), tick = ms => { for (const end = now + ms; ;) { const j = jobs.filter(x => x.at <= end).sort((a, b) => a.at - b.at)[0]; if (!j) { now = end; return; } now = j.at; jobs = jobs.filter(x => x !== j); j.f(); } };
  try {
    globalThis.localStorage = {getItem: k => box.get(k) ?? null, setItem: (k, v) => box.set(k, String(v))}; globalThis.document = {createElement: () => ({setAttribute() {}, style: {}})};
    globalThis.setTimeout = (f, ms) => (jobs.push({at: now + ms, f, id: ++id}), id); globalThis.clearTimeout = n => { jobs = jobs.filter(x => x.id !== n); }; globalThis.setInterval = () => ++id; globalThis.clearInterval = () => {};
    const said = [], free = {on: true, idle: false}, o = {app: {append() {}, querySelector: () => null, querySelectorAll: () => []}, dock: {teach: h => said.push(h), words: h => said.push(h), gone: () => said.push("gone")}, say() {}, t: () => 3, on: () => free.on, known: () => false, idle: () => free.idle, people: () => said.push("people")};
    let c = createCoach(o); c.see("plan"); free.on = false; tick(5000); assert.equal(said.length, 0); free.on = true; tick(2000); assert.match(said.at(-1), /plan for the 1880s/); assert.equal(said.length, 1);
    c.see("change"); assert.equal(c.step, 1); tick(4000); assert.match(said.at(-1), /Look at your advisers/); c.go("on"); assert.match(said.at(-1), /Above 100%/); c.see("change"); tick(4000); assert.match(said.at(-1), /Press this button/); c.see("change"); tick(9000); assert.equal(said.length, 4);
    c = createCoach(o); assert.equal(c.step, 3); c.see("play"); assert.equal(c.step, 4); c.see("plan"); tick(9000); assert.equal(said.length, 4); free.idle = true; c.see("plan"); tick(2000); assert.equal(said.at(-2), "people"); assert.match(said.at(-1), /orange ring/); c.see("crew"); assert.equal(c.step, 9); assert.equal(box.get("game1-coach"), "9");
    c = createCoach(o); const n = said.length; c.see("plan"); c.see("change"); tick(9000); assert.equal(said.length, n); box.clear(); c = createCoach(o); c.go("off"); assert.equal(c.step, 9);
    const words = STEPS.map(f => f(3)), code = ["views", "ui", "dock"].map(f => read(`assets/js/game/${f}.js`)).join("") + page; assert.equal(words.length, 5); assert.ok(words.every(x => x.text.length > 40 && x.text.length < 160));
    for (const x of words) for (const k of (x.ring || "").match(/\.[\w-]+/g) || []) assert.ok(new RegExp(`["\` ]${k.slice(1)}["\` $]`).test(code), "no " + k); assert.deepEqual(words.map(x => !!x.on), [false, true, true, true, true]);
  } finally { [globalThis.setTimeout, globalThis.clearTimeout, globalThis.setInterval, globalThis.clearInterval] = T; if (D) globalThis.document = D; else delete globalThis.document; delete globalThis.localStorage; }
});
