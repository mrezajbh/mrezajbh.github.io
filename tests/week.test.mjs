// Tests of the control room (assets/js/game/week.js, lands.js): the hours of 2025, the balance of every hour, the autopilot, the best that anybody could do, the stars, and that a hand can win. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as W from "../assets/js/game/week.js";
import * as N from "../assets/js/game/lands.js";
import * as E from "../assets/js/game/engine.js";
import {G} from "../assets/js/game/data.js";
import {split, decodeTurn} from "../assets/js/game/code.js";
const near = (a, b, e = 1e-6, w = "") => assert.ok(Math.abs(a - b) <= e, `${w} ${a} is not ${b}`), read = f => JSON.parse(readFileSync(new URL("../assets/data/" + f, import.meta.url), "utf8"));
const J = read("game-hours.json"), D = W.unpack(J), H = W.HOURS, val = (n, i) => D[n].v[D[n].l[i]], mean = f => { let s = 0; for (let i = 0; i < H; i++) s += f(i); return s / H; };
const LANDS = {best: N.played(N.BEST), real: N.real()}, C = Object.fromEntries(Object.entries(LANDS).map(([k, x]) => [k, W.country(D, x.p, x.t, N.G)])), K = Object.fromEntries(Object.entries(C).map(([k, c]) => [k, W.weeks(c)]));
// the same country with a store of power
const stored = {...C.best, bat: 1.2, full: 4.8}, ALL = [["best", C.best, K.best], ["real", C.real, K.real], ["stored", stored, K.best]];

test("the hours: 8,760 of each kind, and in steps of three hours they are the series of the engine", () => {
  for (const n in J.series) { assert.equal(atob(J.series[n].d).length, H, n); assert.ok(J.series[n].hi > J.series[n].lo); }
  const b = n => { const s = atob(G.series[n].b64), o = []; for (let i = 0; i < 2920; i++) o.push(s.charCodeAt(i)); return o; }, m = a => a.reduce((x, y) => x + y, 0) / a.length;
  for (const n of ["landW", "landE", "seaW", "seaE", "sun", "use"]) { const e = b(n), q = Array.from({length: 2920}, (_, i) => (val(n, 3 * i) + val(n, 3 * i + 1) + val(n, 3 * i + 2)) / 3), k = m(q) / m(e); let far = 0; for (let i = 0; i < 2920; i++) far = Math.max(far, Math.abs(q[i] - k * e[i])); assert.ok(far < .02 * Math.max(...q) + .006, `${n} ${far}`); }
  near(mean(i => val("use", i)), 1, 1e-9); near(mean(i => val("heat", i)), 1, 1e-9);
});
test("the forecast gives in the year as much as really came, and it is a forecast: often near, never the same", () => {
  for (const [f, r] of [["fLandW", "landW"], ["fLandE", "landE"], ["fSeaW", "seaW"], ["fSeaE", "seaE"], ["fSun", "sun"]]) {
    near(mean(i => val(f, i)), mean(i => val(r, i)), .004, f); let e = 0; for (let i = 0; i < H; i++) e += (val(f, i) - val(r, i)) ** 2; e = Math.sqrt(e / H); assert.ok(e > .01 && e < .18, `${f} ${e}`); }
});
test("dark calms: more than a day, wind and sun low in all of them, eleven in 2025, the longest 80 hours in November", () => {
  assert.equal(J.calms.length, 11); for (const [a, n] of J.calms) { assert.ok(n > W.CALM.hours && a + n <= H); for (let i = a; i < a + n; i++) { assert.ok(val("sun", i) < W.CALM.part + .003); assert.ok((val("landW", i) + val("seaW", i) + val("landE", i) + val("seaE", i)) / 4 < .33); } }
  const [a, n] = J.calms.reduce((x, y) => y[1] > x[1] ? y : x); assert.equal(n, 80); assert.equal(W.clock(a).toISOString().slice(0, 13), "2025-11-07T13");
});
test("the engine plays the same when the control room looks into its grids", () => {
  let s = E.start(); const x = split(N.BEST); x.turns.slice(0, 19).forEach(t => { s = E.step(s, decodeTurn(s, t, x.version)); }); const P = decodeTurn(s, x.turns[19], x.version), a = JSON.stringify(E.step(s, P).last); N.grid(s, P); assert.equal(JSON.stringify(E.step(s, P).last), a);
  assert.equal(LANDS.best.t, 19); assert.equal(LANDS.best.S.t, 20); assert.equal(LANDS.real.t, N.TODAY); assert.ok(N.fit(LANDS.best) && N.fit(LANDS.real)); assert.ok(!N.fit(N.real(9)) && !N.fit(null));
  assert.equal(N.BEST, read("game-robust.json").late.worlds[0].g);
});
test("a year in hours has the energy of the engine: wind, sun and need", () => {
  for (const [k, c] of Object.entries(C)) { const p = LANDS[k].p; let gen = 0; for (const m of p.mix) gen += m.gw * m.flh; near(mean(i => c.wind[i] + c.sun[i]) * H / gen, 1, .004, k); near(mean(i => c.need[i]), p.q.base + p.q.warm + p.q.flat, .01, k); assert.ok(c.units.every((u, i) => !i || u.eur >= c.units[i - 1].eur)); near(c.S, c.units.reduce((a, u) => a + u.gw, 0)); }
  assert.ok(C.best.E > 10 && C.real.E === 0); near(C.best.worth, W.GREY.kg / W.LHV * 1000 * LANDS.best.p.he, 1e-9); assert.ok(C.best.worth > 50 && C.best.worth < 90);
});
test("in every hour as much power comes in as goes out, and the cables carry no more than they can", () => {
  for (const [, c, k] of ALL) for (const f of [k.hard, k.wild]) for (let i = 0; i < 400; i++) { const h = f + i * .42, L = -c.S + (c.E + c.S) * ((i * 37) % 101) / 100, x = c.bat ? c.bat * (((i * 53) % 101) / 50 - 1) : 0, R = W.gap(c, h), o = W.hour(c, R, W.priceAt(c, h), L, x); near(R - L - x + o.got + o.short - o.sold - o.lost, 0, 1e-9); assert.ok(o.got <= c.X + 1e-9 && o.sold <= c.X + 1e-9 && o.got * o.sold === 0 && o.lost >= 0 && o.short >= 0); if (W.priceAt(c, h) <= 0) assert.equal(o.sold, 0); }
});
test("the autopilot keeps the light on, and nobody does better than the one who knows every hour", () => {
  for (const [n, c, k] of ALL) for (const id of ["hard", "wild"]) {
    const a = W.autopilot(c, k[id]), b = W.best(c, k[id]); assert.equal(a.dark, 0, n); assert.equal(a.h, W.WEEK); assert.equal(a.log.length, W.WEEK); assert.ok(b.bill < a.bill - .5, `${n} ${id} ${b.bill} ${a.bill}`); near(b.dark, 0); assert.equal(b.L.length, W.WEEK);
    // the best levers, played by hand, bring almost the same bill (without a store)
    if (!c.bat) { const w = W.createWeek(c, k[id]); while (!w.end()) { let e = 1e9, l = 0; const R = W.gap(c, k[id] + w.h + .025), p = W.priceAt(c, k[id] + w.h + .025); for (const y of [0, c.E, -c.S, R, R + c.X, R - c.X, ...c.units.map((_, i) => -c.units.slice(0, i + 1).reduce((s, u) => s + u.gw, 0))]) { const L = Math.max(-c.S, Math.min(c.E, y)), v = W.hour(c, R, p, L).e; if (v < e) { e = v; l = L; } } w.want = l; w.tick(.05); } assert.equal(w.stops, 0); near(w.bill, b.bill, .02 * (a.bill - b.bill) + .1, n + id); assert.equal(W.stars(w, a, b), 3); }
    else for (const s of b.soc) assert.ok(s >= -1e-9 && s <= c.full + 1e-9);
    assert.equal(W.stars(a, a, b), 2); near(W.share(a, a, b), 0);
  }
});
test("a hand that looks no farther than half an hour and keeps away from the edge wins three stars in both weeks", () => {
  const c = C.best; for (const id of ["hard", "wild"]) { const f = K.best[id], w = W.simple(c, f); const a = W.autopilot(c, f), b = W.best(c, f); assert.equal(w.dark, 0, id); assert.equal(W.stars(w, a, b), 3, id); assert.ok(W.share(w, a, b) < 1); }
});
test("too much on the lever: first the electrolysers stop, and they need 1.5 hours; only then towns go dark, and that costs all stars", () => {
  const c = C.best, f = K.best.hard, w = W.createWeek(c, f), said = []; while (!w.end()) { w.want = c.E; said.push(...w.tick(.25)); } assert.ok(w.stops > 5); assert.ok(said.includes("stop")); const a = W.autopilot(c, f), b = W.best(c, f);
  const d = W.createWeek(c, f); let first = ""; while (!d.end()) { d.want = 0; for (const x of d.tick(.25)) first = first || x; } assert.equal(first, "dark"); assert.ok(d.dark > 10); assert.equal(W.stars(d, a, b), 0); near(d.stops, 0);
  const s = W.createWeek(c, f); s.want = c.E; while (!s.stops) s.tick(.05); const h = s.h; assert.equal(s.L, 0); s.want = 2; while (s.L === 0) s.tick(.05); near(s.h - h, W.COLD, .06);
});
test("buy or sell: the worth of a MWh at home against the price abroad", () => {
  const c = C.best, u = c.units; near(W.value(c, 5), c.worth); near(W.value(c, -.01), u[0].eur); near(W.value(c, -c.S), u.at(-1).eur); near(W.value(c, -(u[0].gw + .1)), u[1].eur);
  for (let i = 0; i < 200; i++) { const h = K.best.wild + i * .8, R = W.gap(c, h), p = W.priceAt(c, h), g = W.pull(c, h), e = L => W.hour(c, R, p, L).e; if (Math.abs(R) < .3 || R > c.E - .2 || R < -c.S + .2 || Math.abs(g) < 3 || p <= 0) continue; assert.ok(g > 0 ? e(R + .05) < e(R) : e(R - .05) < e(R), `hour ${h}`); }
});
test("the clock of Denmark, the light of the day, and what a week was like", () => {
  const at = h => W.clock(h).toISOString().slice(0, 16); assert.equal(at(0), "2025-01-01T00:00"); assert.equal(at(88 * 24 + 1), "2025-03-30T01:00"); assert.equal(at(88 * 24 + 2), "2025-03-30T03:00"); assert.equal(at(180 * 24), "2025-06-30T01:00");
  for (const k of Object.values(K)) for (const f of Object.values(k)) assert.equal(W.clock(f).getUTCHours(), 0);
  for (const d of [10, 100, 172, 300]) { near(W.light(d * 24), 0, .02); near(W.light(d * 24 + 12), 1, .06); } const day = d => { let s = 0; for (let h = 0; h < 24; h += .25) s += W.light(d * 24 + h) / 4; return s; }; assert.ok(day(355) > 6 && day(355) < 9 && day(171) > 16 && day(171) < 19.5);
  const x = W.facts(C.best, K.best.wild, J); assert.ok(x.lo < 0 && x.hi > 100 && x.part > 1 && Math.abs(x.move) > 15 && x.off > .5 && x.off < 6); const y = W.facts(C.best, K.best.hard, J); assert.ok(y.hi > 200 && y.at >= K.best.hard && y.at < K.best.hard + W.WEEK);
});
test("wind farms at sea stood still when power was worth nothing: the forecast had said much more, and only then", () => {
  const m = (n, ok) => { let s = 0, k = 0; for (let i = 0; i < H; i++) if (ok(i)) { s += val(n, i); k++; } return s / k; }, free = i => val("south", i) <= 0, dear = i => val("south", i) > 60; let n = 0; for (let i = 0; i < H; i++) if (free(i)) n++; assert.equal(n, 426);
  assert.ok(m("seaW", free) < .12 && m("fSeaW", free) > .42 && m("seaE", free) < .16 && m("fSeaE", free) > .35); near(m("seaW", dear), m("fSeaW", dear), .05); near(m("landW", free), m("fLandW", free), .04);
  const c = C.best, all = c.idle.reduce((a, b) => a + b, 0); assert.ok(all > 400 && all < 700, all); for (let i = 0; i < H; i++) if (c.idle[i]) assert.ok(val("south", i) < 2 && (val("fSeaW", i) - val("seaW", i) >= .2 || val("fSeaE", i) - val("seaE", i) >= .2));
  assert.equal(W.facts(c, K.best.hard, J).idle, 0); assert.ok(W.facts(c, K.best.wild, J).idle > 5);
});
test("a year: knowing every hour before is worth about a billion euros to the best Denmark, and a simple hand gets about half of it", () => {
  const c = C.best; let a = 0, b = 0, q = 0, dark = 0; for (let n = 0; n < 52; n++) { const f = n * 168, r = W.simple(c, f); a += W.autopilot(c, f).bill; b += W.best(c, f).bill; q += r.bill; dark += r.dark; } near(a - b, 1000, 60); assert.ok((a - q) / (a - b) > .45 && (a - q) / (a - b) < .56); assert.equal(dark, 0);
});
test("every number of the rules names its source", () => { for (const s of [W.LOST.s, W.GREY.s, W.CARBON.s, W.CALM.s, W.IDLE.s]) { assert.ok(s[0].length > 20); assert.match(s[1], /^https:\/\//); } near(W.LOST.eur, 23591, 1); assert.equal(W.GREY.kg, 3.33); assert.equal(W.CARBON.eur, 74); });
