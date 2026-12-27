// Tests of the missions (missions.js): a program plays the twelve and the three with plasma, only with the pieces of the build bar and only as the hints of the characters say. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as B from "../assets/js/game/pieces.js";
import * as Q from "../assets/js/game/missions.js";
import * as QU from "../assets/js/game/quest.js";
import {createLive} from "../assets/js/game/live.js";
import {start} from "../assets/js/game/begin.js";
import {g, past, era, ALL, KINDS} from "../assets/js/game/state.js";
import {NEWS} from "../assets/js/game/news.js";
const {TI, TECH} = E, M = [...Q.PLASMAS, ...Q.MISSIONS], here = p => new URL("../" + p, import.meta.url), many = (n, f) => Array.from({length: n}, (_, i) => f(i));
past(); Q.path(g.path);

// the hands of a player: a piece is dropped on a town (a) or on all of them (-1) when there is a place for it, and each drop is done once
function play(id, hands, {late = 0} = {}) {
  const x = Q.BY[id], L = createLive({...start({home: x.home, from: x.from}), towns: Q.towns(x), marks: x.more || 0, habit: 0, age: era}), was = Q.measure(x, L.view()), did = new Set;
  const p = {L, know: k => L.now.last.known[TI[k]], learn(k) { if (!did.has(k) && L.study(TI[k])) did.add(k); }, drop(id, a = -1, n = 1, key = id + "@" + a) {
    for (let i = 0; i < n; i++) {
      const k = key + "#" + i; if (did.has(k)) continue;
      g.S = L.S; g.P = L.P; g.R = L.all; g.last = L.all.last; g.join = L.joined; g.guest = a => L.canJoin(a) ? "" : "no";
      const q = B.parse(id); if (q.k !== "join" && !(a < 0 ? B.canAll(q) : B.can(q, a))) return;
      if (!(q.k === "join" ? L.join(a) : L.change(P => B.put(P, q, a), q))) return; did.add(k);
    }
  }};
  let m = was, y = 0;
  for (let i = 0; i <= x.years * 10; i++) { y = i / 10; m = Q.measure(x, L.view(), was); if (m.done) break; if (hands && y >= late) hands(p); L.tick(.1, 9); }
  return {x, L, was, m, years: y, stars: m.done ? Q.stars(x, y) : 0};
}
const guests = p => { for (const a of ALL) if (p.L.canJoin(a) && p.L.room() > 0) p.drop("join", a); };
const HANDS = {
  lightning(p) { p.drop("k26", 8); p.drop("k26", 11); p.drop("link"); p.drop("k3", -1, 2); },
  soot(p) { p.learn("pyro"); for (const a of [2, 1, 3, 0, 4, 5, 6]) p.drop("k10", a); if (p.know("pyro")) for (const a of [2, 1, 3, 0, 4, 5, 6]) p.drop("k27", a); for (const a of [2, 5, 0]) p.drop("k13", a); },
  ghent(p) { for (const a of [5, 1, 0, 3, 4]) p.drop("k8", a); p.drop("k15"); p.learn("split"); if (p.know("split")) for (const a of [7, 5, 11, 4, 8, 6]) p.drop("k28", a); for (const a of [7, 5, 11, 4, 8]) p.drop("k13", a); for (const a of [7, 5, 11]) p.drop("k12", a); },
  mills(p) { guests(p); for (const a of ALL) if (p.L.joined[a]) p.drop("k1", a); },
  rails(p) { guests(p); if (p.know("rail") && p.L.count === 5) p.drop("r1"); },
  heath(p) { for (const a of [2, 1, 3, 4, 0, 6]) p.drop("k18", a); },
  askov(p) { p.learn("wind"); if (p.know("wind")) p.drop("k7"); },
  grid(p) { p.drop("link"); for (const a of [5, 1, 4, 0, 8, 11, 2]) p.drop("k7", a); },
  war(p) { p.drop("h6"); p.drop("w5"); },
  sunday(p) { p.drop("h6"); p.drop("w5"); p.drop("k7", -1, 2); p.drop("i1"); },
  vindeby(p) { p.learn("sea"); if (p.know("sea")) for (const a of [5, 1, 0, 3, 4]) p.drop("k8", a); },
  half(p) { for (const a of [5, 1, 2, 0, 6, 7]) p.drop("k7", a); for (const a of [5, 1, 3]) p.drop("k8", a); },
  law(p) { for (const q of ["k8", "f1", "r4", "h4", "w5", "k25"]) p.drop(q); },
  kasso(p) { for (const a of [5, 1, 0, 3, 4]) p.drop("k8", a); for (const a of [7, 5, 11, 4, 8, 6, 0, 10]) p.drop("k12", a); for (const a of [7, 5, 11, 4, 8, 6, 0, 10, 3, 1]) p.drop("k14", a); },
  tenth(p) { p.learn("ccs"); ["k15", "k25", "w5", "f4", "r5", "k15", "h4", "k8", "k25", "k24", "k24", "k8"].forEach((q, i) => p.drop(q, -1, 1, q + "!" + i)); }
};

test("twelve missions and three with plasma, each with everything that the page shows of it", () => {
  assert.equal(Q.MISSIONS.length, 12); assert.equal(Q.PLASMAS.length, 3); assert.equal(new Set(M.map(x => x.id)).size, 15); assert.equal(new Set(M.map(x => x.t)).size, 15); assert.deepEqual(Object.keys(HANDS), M.map(x => x.id));
  M.forEach((x, i) => {
    assert.ok(x.i === 0 || x.from >= M[i - 1].from, `${x.id}: the missions stand in the order of their years`);
    assert.ok(x.y[0] < x.y[1] && x.y[1] < x.years && [...x.y, x.years].every(Number.isInteger), `${x.id}: years of the stars`); assert.ok(Q.ends(x) <= 2050, x.id);
    for (const k of ["t", "aim", "s", "says", "glad"]) assert.ok(x[k] && !/[<>&]|undefined|\s\s/.test(x[k]), `${x.id}.${k}`);
    assert.ok(x.s.length <= 27, `${x.id}: the short name fits into the strip of a phone`); assert.ok(["mayor", "engineer", "treasurer", "forester"].includes(x.who), x.id); assert.ok(QU.giver(x).length > 5);
    assert.ok(x.help.length >= 3 && x.help.every(h => h[0].length < 150), x.id); assert.ok(B.TABKEYS.includes(x.shelf), x.id);
  });
});

test("beside every mission stands something that really happened, with its source and its picture", () => {
  for (const x of M) {
    const e = Q.event(x); assert.ok(e && e.t && e.x.length > 30, x.id); assert.ok(e.s.length && e.s.every(([n, u]) => n && /^https:\/\/[a-z]/.test(u)), x.id);
    assert.ok(e.y >= Q.start(x) - 10 && e.y <= Q.ends(x) + 10, `${x.id}: ${e.y} is near ${QU.span(x)}`);
    for (const f of ["avif", "webp"]) assert.ok(existsSync(here(`assets/img/game/moments/${e.id}.${f}`)), `${e.id}.${f}`);
    if (x.n) { const n = NEWS[x.n[0]][x.n[1]]; assert.ok(n[0] && /^https:\/\//.test(n[1]), x.id); }
  }
});

test("every hint points at a piece of the build bar that is there, or at a technology that comes first", () => {
  for (const x of M) {
    const L = createLive({...start({home: x.home, from: x.from}), towns: Q.towns(x), habit: 0, age: era}); g.S = L.S; g.P = L.P; g.R = L.all; g.last = L.all.last; g.join = L.joined; g.guest = () => "";
    for (const [, shelf, id, after] of x.help) {
      if (after) assert.ok(TI[after] !== undefined, `${x.id}: ${after}`); if (!shelf) continue;
      if (shelf === "library") { if (id) assert.ok(TI[id] !== undefined && !L.now.last.known[TI[id]], `${x.id}: ${id} is still to be learnt`); continue; }
      assert.ok(B.TABKEYS.includes(shelf), shelf); const c = B.cards(shelf).find(p => p.id === id); assert.ok(c, `${x.id}: ${id} on the shelf ${shelf}`);
      if (id === "join") continue; const need = B.wants(c).filter(i => !L.now.last.known[i]).map(i => TECH[i][0]); assert.ok(need.length === 0 || after && need.includes(after) && need.length === 1, `${x.id}: ${id} needs ${need}`);
    }
  }
});

test("who follows the hints wins every mission with all three stars", () => {
  for (const x of M) { const r = play(x.id, HANDS[x.id]); assert.ok(r.m.done, `${x.id}: ${r.m.have} of ${r.m.need}`); assert.equal(r.stars, 3, `${x.id}: ${r.years} years`); }
});

test("who begins a year and a half late still wins", () => {
  for (const x of M) { const r = play(x.id, HANDS[x.id], {late: 1.5}); assert.ok(r.m.done && r.stars >= 2, `${x.id}: ${r.m.have} of ${r.m.need} after ${r.years} years`); }
});

test("nobody wins by waiting, and no mission is done at its beginning", () => {
  for (const x of M) { const r = play(x.id, null); assert.ok(!r.was.done && !r.m.done, x.id); assert.equal(r.stars, 0); assert.ok(r.was.f < .5 && r.m.f < 1, `${x.id}: ${r.was.f}, ${r.m.f}`); }
});

test("the strip shows what stands and what is ordered: an order fills the second bar at once, the first one when it is built", () => {
  const x = Q.BY.war, L = createLive({...start({home: x.home, from: x.from}), towns: null, habit: 0, age: era}), was = Q.measure(x, L.view()), one = () => Q.measure(x, L.view(), was), two = () => Q.measure(x, L.view(true), was);
  assert.equal(one().have, was.have); assert.equal(two().have, was.have);
  for (const id of ["h6", "w5"]) { g.S = L.S; g.P = L.P; g.R = L.all; g.last = L.all.last; g.join = L.joined; const q = B.parse(id); L.change(P => B.put(P, q, -1), q); }
  assert.equal(two().have, 13); assert.ok(one().have < 13); let f = one().f; for (let i = 0; i < 60; i++) { L.tick(.1, 9); const v = one().f; assert.ok(v >= f - 1e-9); f = v; } assert.equal(one().have, 13);
});

test("stars go with the years, and a year that is named as the last one is still in time", () => {
  for (const x of M) {
    const s = many(x.years + 2, y => Q.stars(x, y)); assert.equal(s[0], 3); assert.equal(s[x.y[0]], 3); assert.equal(s[x.y[0] + 1], x.y[1] > x.y[0] ? 2 : 1); assert.equal(s[x.y[1]], 2); assert.equal(s[x.years], 1); assert.equal(s[x.years + 1], 0); assert.ok(s.every((v, i) => i === 0 || v <= s[i - 1]));
    assert.equal(Q.until(x, 0), Q.start(x) + x.y[0]); assert.equal(Q.until(x, x.y[0] + .5), Q.start(x) + x.y[1]); assert.equal(Q.until(x, x.y[1] + .5), Q.ends(x));
  }
});

test("a title for the stars: it only rises, and the last one takes them all", () => {
  assert.equal(Q.RANKS[0][0], 0); assert.equal(Q.RANKS.at(-1)[0], 3 * (M.length + Q.QUESTIONS.length)); assert.ok(Q.RANKS.every((r, i) => i === 0 || r[0] > Q.RANKS[i - 1][0])); assert.equal(Q.rank(0), Q.RANKS[0][1]); assert.equal(Q.rank(60), Q.RANKS.at(-1)[1]); assert.equal(Q.rank(59), Q.RANKS.at(-2)[1]);
});

test("the aims on the greenhouse gases come from the Climate Act and from the real Denmark of the 1990s", () => {
  const nineties = g.path[14], law = Q.goal(Q.BY.law); assert.ok(Math.abs(law / nineties - .3) < .002, `${law} of ${nineties}`); assert.ok(Math.abs(Q.goal(Q.BY.tenth) / nineties - .1) < .001);
});

test("the windows: the brief, the strip and the end name the giver, the aim, the years and the source", () => {
  for (const x of M) {
    const L = createLive({...start({home: x.home, from: x.from}), towns: Q.towns(x), habit: 0, age: era}), m = Q.measure(x, L.view()), v = {x, m, a: m, years: 0, begun: false}, plain = h => h.replace(/<[^>]*>/g, " ");
    const one = QU.brief(v), end = QU.finish({...v, years: x.y[0], end: "won", stars: 3}, {was: "a", now: "b", stars: 3, saved: false}), no = QU.finish({...v, years: x.years, end: "lost", stars: 0}, {was: "", now: "", stars: 0, saved: false}), e = Q.event(x);
    for (const h of [one, end, no]) { assert.ok(!/undefined|NaN|\[object/.test(h), x.id); assert.ok(plain(h).includes(QU.giver(x)), x.id); }
    assert.ok(plain(one).includes(x.aim) && plain(one).includes(`before ${Q.start(x) + x.y[0]}`)); assert.ok(end.includes(e.s[0][1]) && plain(end).includes(String(e.y))); assert.ok(plain(no).includes("Not this time") && no.includes(e.s[0][1]));
  }
});
