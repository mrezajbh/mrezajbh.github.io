// Tests of the five questions of science (missions.js, QUESTIONS) and of the worlds in which four of them are played (worlds.js): a program plays them by their hints,
// and the laws behind them are compared with the numbers of the papers. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as B from "../assets/js/game/pieces.js";
import * as Q from "../assets/js/game/missions.js";
import * as QU from "../assets/js/game/quest.js";
import * as GA from "../assets/js/game/gauge.js";
import * as C from "../assets/js/game/code.js";
import {WORLDS, WID, LEARN, PACE, LESS, CHILL} from "../assets/js/game/worlds.js";
import {createLive} from "../assets/js/game/live.js";
import {start} from "../assets/js/game/begin.js";
import {history} from "../assets/js/game/policy.js";
import {g, past, era, ALL, K} from "../assets/js/game/state.js";
import {G} from "../assets/js/game/data.js";
const {TI, TECH} = E, X = Q.QUESTIONS, here = p => new URL("../" + p, import.meta.url), many = (n, f) => Array.from({length: n}, (_, i) => f(i)), near = (a, b, e, s) => assert.ok(Math.abs(a - b) <= e, `${s}: ${a} instead of ${b}`);
past(); Q.path(g.path);
const open = x => createLive({...start({home: x.home, from: x.from, world: x.world || 0}), towns: Q.towns(x), marks: x.more || 0, habit: 0, age: era});
const board = L => { g.S = L.S; g.P = L.P; g.R = L.all; g.last = L.all.last; g.join = L.joined; g.guest = a => L.canJoin(a) ? "" : "no"; };

// the hands of a player: "k7" is a piece for the whole country, "k7*5" the large one of the button "Size"; each is ordered once, as soon as it can be
function play(id, {learn = [], list = []}, {late = 0, each = null} = {}) {
  const x = Q.BY[id], L = open(x), was = Q.measure(x, L.view(), null, 0), did = new Set; let k = 0, y = 0, m = was;
  for (let i = 0; i <= x.years * 10; i++) {
    y = i / 10; m = Q.measure(x, L.view(), was, k); while (x.steps && k < 3 && m.done && y <= x.steps[k][0]) { k++; m = Q.measure(x, L.view(), was, k); }
    if (x.steps ? k === 3 || y >= x.steps[k][0] : m.done) break;
    if (y >= late) {
      if (L.library.i < 0 || L.library.auto) for (const t of learn) if (!L.now.last.known[TI[t]] && L.study(TI[t])) break;
      list.forEach((s, j) => { if (did.has(j)) return; board(L); const [p, size] = s.split("*"), q = B.parse(p); if (B.canAll(q) && L.change(P => B.put(P, q, -1, +size || 1), q)) did.add(j); });
    }
    if (each) each(L, y); L.tick(.1, 9);
  }
  return {x, L, was, m, years: y, stars: x.steps ? k : m.done ? Q.stars(x, y) : 0};
}
const HANDS = {
  learn: {list: ["k9", "k7", "k11", "k12", "k7"]},
  limit: {learn: ["sun"], list: [...many(9, () => "k7"), ...many(9, () => "k9")]},
  enough: {learn: ["ccs", "feed", "elorry", "char"], list: ["k15", "k25", "w5", "f4", "r5", "k15", "h4", "k8", "k25", "k24", "k24", "k8"]},
  amoc: {list: ["h4", "w5", "k8", "k7", "i3"]},
  steps: {learn: ["char", "elorry", "ccs", "feed", "dac"], list: ["w5", "h4", "k15", "k16*5", "k25*5", "r5", "k8*5", "r4", "k24*5", "f1"]}
};

test("five questions, each with everything that the page shows of it", () => {
  assert.deepEqual(X.map(x => x.id), Object.keys(HANDS)); assert.deepEqual(X.map(x => x.world), [WID.learn, WID.limit, WID.enough, WID.amoc, 0]); assert.equal(Object.keys(Q.BY).length, Q.MISSIONS.length + Q.PLASMAS.length + X.length);
  for (const x of X) {
    if (x.steps) assert.ok(x.steps.every(([y, p], i) => y <= x.years && (i === 0 || y > x.steps[i - 1][0] && p < x.steps[i - 1][1])), x.id); else assert.ok(x.y[0] < x.y[1] && x.y[1] < x.years && [...x.y, x.years].every(Number.isInteger), `${x.id}: years of the stars`);
    assert.ok(Q.ends(x) <= 2050, x.id); for (const k of ["t", "aim", "s", "says", "glad"]) assert.ok(x[k] && !/[<>&]|undefined|\s\s/.test(x[k]), `${x.id}.${k}`);
    assert.ok(x.t.endsWith("?") && x.s.length <= 27, x.id); assert.ok(x.help.length >= 3 && x.help.every(h => h[0].length < 170), x.id); assert.ok(B.TABKEYS.includes(x.shelf), x.id);
    const e = Q.event(x); assert.ok(e.x.length > 60 && e.s.length && e.s.every(([n, u]) => n && /^https:\/\/[a-z]/.test(u)), x.id); for (const f of ["avif", "webp"]) assert.ok(existsSync(here(`assets/img/game/moments/${e.id}.${f}`)), `${e.id}.${f}`);
  }
});

test("every hint points at a piece that is there in this world, or at a technology that comes first", () => {
  for (const x of X) {
    const L = open(x); board(L);
    for (const [, shelf, id, after] of x.help) {
      if (after) assert.ok(TI[after] !== undefined, `${x.id}: ${after}`); if (!shelf) continue;
      if (shelf === "library") { assert.ok(TI[id] !== undefined && !L.now.last.known[TI[id]], `${x.id}: ${id} is still to be learnt`); continue; }
      const c = B.cards(shelf).find(p => p.id === id); assert.ok(c, `${x.id}: ${id} on the shelf ${shelf}`); const need = B.wants(c).filter(i => !L.now.last.known[i]).map(i => TECH[i][0]); assert.ok(need.length === 0 || after && need.length === 1 && need[0] === after, `${x.id}: ${id} needs ${need}`);
    }
  }
});

for (const x of X) test(`${x.id}: who follows the hints gets three stars, also with a late beginning at least two, and nobody wins by waiting`, () => {
  const r = play(x.id, HANDS[x.id]); assert.ok(r.stars === 3, `${r.stars} stars after ${r.years} years, ${r.m.have} of ${r.m.need}`);
  const l = play(x.id, HANDS[x.id], {late: 1.5}); assert.ok(l.stars >= 2, `late: ${l.stars} stars after ${l.years} years, ${l.m.have} of ${l.m.need}`);
  const w = play(x.id, {}); assert.ok(!w.was.done && w.stars === 0 && w.was.f < .5 && w.m.f < 1, `waiting: ${w.stars} stars, ${w.was.f}, ${w.m.f}`);
});

test("learning by doing: with every doubling the price falls by the part that Glenk and others measured, and the pieces that are ordered count at once", () => {
  for (const [k, left] of [["sun", .792], ["wind", .908], ["battery", .804], ["electro", .901]]) assert.equal(LEARN[k].left, left, k);
  const x = Q.BY.learn, L = open(x), v = () => Object.fromEntries(Object.keys(Q.MARK).map(k => [k, Q.left(L, k)])), a = v(); for (const k in a) near(a[k], 1, .06, k);
  const tag = () => L.tag(K.sun, 1, 7), t0 = tag(); board(L); const q = B.parse("k9"); L.change(P => B.put(P, q, -1), q); assert.ok(tag() < .75 * t0, `the price tag of the sun: ${tag()} after ${t0}`);
  for (let i = 0; i < 120; i++) L.tick(.1, 9); const b = v(); assert.ok(b.sun < .7 && b.sun < a.sun - .2); for (const k of ["wind", "battery", "electro"]) near(b[k], a[k], .35, `${k} without an order`);
  near(LEARN.sun.left ** GA.twice(L, "sun"), b.sun, 1e-9, "doublings and price"); const M = open({...x, world: 0}); assert.equal(Q.left(M, "sun"), 1);
});

test("the speed limit: no ten years add more power than the fastest country would, however much is ordered", () => {
  near(PACE.wind, .026, 1e-12, "Ireland"); near(PACE.sun, .018, 1e-12, "Chile"); let top = {wind: 0, sun: 0}, n = 0;
  play("limit", HANDS.limit, {each(L) { for (const k of ["wind", "sun"]) { const o = L.pace(K[k]); assert.ok(o && o.used <= o.most * (1 + 1e-9), `${k} in ${L.year}: ${o.used} of ${o.most}`); if (o.most) top[k] = Math.max(top[k], o.used / o.most); n++; } }});
  assert.ok(n > 200 && top.wind > .97 && top.sun > .97, `the limit is used to the end: ${top.wind}, ${top.sun}`); assert.equal(open({...Q.BY.limit, world: 0}).pace(K.wind), null);
});

test("enough: the table of the window and the world have the same numbers, and the same orders end earlier than in the real world", () => {
  for (const [k, , , a, b] of GA.HABIT) { near(LESS[k].at(-1), b / a, .04, `${k}, the mean of the 2040s beside the year 2050`); assert.equal(LESS[k].length, 3); } const real = Q.BY.enough.world, a = play("enough", HANDS.enough); Q.BY.enough.world = 0; const b = play("enough", HANDS.enough); Q.BY.enough.world = real;
  assert.ok(a.stars === 3 && (b.stars < a.stars || b.years > a.years + 2), `${a.years} and ${b.years} years`);
});

test("the current has stopped: the winters of the world are those of the climate model", () => {
  const w = GA.ICE.find(r => r[0] === "Winter"); near(CHILL.winter[1], w[3], .05, "winter"); near(CHILL.summer[1], GA.ICE.find(r => r[0] === "Summer")[3], .06, "summer"); near(CHILL.year[1], GA.ICE.find(r => r[0] === "Whole year")[3], .06, "year"); E.enter(WID.amoc); assert.ok(G.chill && G.chill.x > 1.3 && G.chill.x < 2.2, `need for heat ${G.chill && G.chill.x}`); E.enter(0); assert.ok(!G.chill);
});

test("the instruments and their windows: values, laws, papers, and no holes", () => {
  for (const x of X) {
    const L = open(x), m = Q.measure(x, L.view(), null, 0), v = {x, m, a: m, was: m, years: 3, step: 0, log: [[0, 40], [2, 38]], begun: true}, C = GA.cells(L, v), plain = h => h.replace(/<[^>]*>/g, " ");
    assert.ok(GA.has(x) && C.length >= 2 && C.length <= 6, x.id); for (const h of [GA.row(L, v), GA.spoken(L, v), GA.paper(L, v)]) assert.ok(h.length > 40 && !/undefined|NaN|\[object|null/.test(h), `${x.id}: ${h.slice(0, 200)}`);
    for (const [, u] of GA.paper(L, v).matchAll(/href="([^"]*)"/g)) assert.ok(/^https:\/\/[a-z]/.test(u), u); assert.ok(plain(GA.paper(L, v)).includes("rule of this game"));
    for (const [e, s, st] of [["won", 3, 3], ["lost", 0, 0], ["won", 1, 1]]) { const h = QU.finish({...v, years: 10, end: e, stars: s, step: st}, {was: "a", now: "b", stars: 3, saved: false}); assert.ok(!/undefined|NaN|\[object/.test(h), x.id); assert.ok(h.includes(Q.event(x).s[0][1])); }
    assert.ok(!/undefined|NaN|\[object/.test(QU.brief({...v, begun: false})), x.id);
  }
  assert.ok(Q.MISSIONS.every(x => !GA.has(x)));
});

test("games of worlds with two digits are saved, read and played again", () => {
  for (const id of ["learn", "limit", "enough", "amoc"]) {
    const w = WID[id]; let s = E.start(w); const l = []; while (s.t < E.N) { const P = history(s); l.push(C.encodeTurn(s, P, true)); s = E.step(s, P); }
    const text = C.join(l, w); assert.ok(/^[A-Za-z0-9_.~-]+$/.test(text)); assert.equal(C.split(text).world, w); const r = C.replay(text); assert.equal(r.world, w); assert.equal(E.result(r).deg, E.result(s).deg); assert.equal(WORLDS[w].id, id);
  }
  E.enter(0);
});
