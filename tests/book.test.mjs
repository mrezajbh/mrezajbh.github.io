// Tests of the technology book (game-book.html) and of the engineer's desk (src/desk): every plant and technology of the game has its entry,
// every entry has a drawing, its numbers and sources, and every task of the desk can be solved with the sliders. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {KINDS, TECH} from "../assets/js/game/engine.js";
import {NAME, PLANT, TEC} from "../assets/js/game/how.js";
import * as M from "../src/desk/math.js";
import {EXP, ORDER} from "../src/desk/index.js";
import {PUBLISHED} from "../src/desk/published.js";
const file = n => fs.readFileSync(new URL("../" + n, import.meta.url), "utf8"), page = file("game-book.html"), text = h => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
const entries = Object.fromEntries(page.split('<article class="bk').slice(1).map(x => { const h = '<article class="bk' + x.slice(0, x.indexOf("</article>")); return [h.match(/id="([a-z0-9]+)"/)[1], h]; }));

test("every plant and every technology of the game has an entry in the book", () => {
  assert.deepEqual(Object.keys(PLANT).sort(), [...KINDS].sort());
  assert.deepEqual(Object.keys(TEC).sort(), TECH.map(t => t[0]).sort());
  for (const id of [...Object.values(PLANT), ...Object.values(TEC)]) assert.ok(entries[id], id);
  assert.deepEqual(Object.keys(NAME).sort(), Object.keys(entries).sort());
  for (const [id, h] of Object.entries(entries)) assert.equal(text(h.match(/<h3[^>]*>(.*?)<\/h3>/)[1]), NAME[id], id);
});
test("every entry has a drawing with a description, numbers and sources", () => {
  for (const [id, h] of Object.entries(entries)) {
    assert.match(h, /<svg[^>]*role="img"[^>]*aria-label="[^"]{12,}"/, id + ": no described drawing");
    assert.ok(h.includes("In the game"), id + ": nothing about the game");
    assert.ok((h.match(/<a [^>]*href="(https:|tool-|game|assets)[^"]*"/g) || []).length >= 1, id + ": no source");
    assert.ok(!/undefined|NaN|None\b/.test(text(h)), id + ": broken text");
  }
});
const SOLUTION = {wind: {v: 8, D: 145, a: 33}, engine: {hot: 590, cold: 90}, wall: {d: 15, l: 21}, heatpump: {out: -5, water: 34, share: 45}, cell: {T: 800, U: 1.33}, balance: {T: 400, p: 200, kind: "nh3"}, air: {x: -3.4, take: 50, good: 14}, plasma: {X: 30, sei: 1.1, el: 70, kind: "gda"}};
test("every task of the desk is open at the start and can be solved with the sliders", () => {
  assert.deepEqual(ORDER.sort(), Object.keys(SOLUTION).sort());
  for (const [id, E] of Object.entries(EXP)) {
    const start = Object.fromEntries(E.inputs.map(i => [i.k, i.at])); if (E.kinds) start.kind = E.kinds[3];
    assert.equal(!!E.run(start).ok, false, id + " is solved before anybody does anything");
    for (const i of E.inputs) { const v = SOLUTION[id][i.k]; assert.ok(v >= i.min && v <= i.max && Math.abs((v - i.min) / i.step - Math.round((v - i.min) / i.step)) < 1e-6, `${id}: ${i.k} = ${v} is not on the slider`); }
    const r = E.run(SOLUTION[id]); assert.equal(!!r.ok, true, id + " cannot be solved");
    assert.ok(r.won.length > 40 && !/undefined|NaN/.test(r.won + JSON.stringify(r.tiles)), id + ": broken text");
    assert.ok(entries[E.book] && entries[E.book].includes(`data-desk="${id}"`), id + ": the book does not lead to it");
    assert.ok(!E.tool || fs.existsSync(new URL("../" + E.tool[0], import.meta.url)), id + ": no such tool");
  }
});
test("no slider of the desk gives a broken number", () => {
  for (const [id, E] of Object.entries(EXP)) for (const kind of E.kinds ? E.kinds[2].map(k => k[0]) : [undefined]) for (const pick of [i => i.min, i => i.max, i => i.at]) for (const one of E.inputs) for (const end of ["min", "max"]) {
    const v = {...Object.fromEntries(E.inputs.map(i => [i.k, pick(i)])), kind, [one.k]: one[end]}, r = E.run(v);
    assert.ok(!/undefined|NaN|Infinity/.test(JSON.stringify(r.tiles) + r.won), `${id} at ${JSON.stringify(v)}`);
    assert.ok(r.chart.series.every(s => r.chart.xs.some(x => Number.isFinite(s[2](x)))), `${id}: an empty line at ${JSON.stringify(v)}`);
  }
});
test("the published results on the desk are those of the plasma page", () => {
  const all = JSON.parse(file("assets/data/co2-plasma.json"));
  for (const [k, points] of Object.entries(PUBLISHED)) assert.deepEqual(points.map(p => p.join()).sort(), all[k].p.map(p => p.slice(0, 2).join()).sort().filter((x, i, a) => points.length === a.length || points.some(p => p.join() === x)), k);
});
test("the desk agrees with the calculators of the website", () => {
  assert.ok(Math.abs(M.wind({v: 8, D: 100, a: 1 / 3}).cp - 16 / 27) < 1e-12);
  assert.ok(Math.abs(M.heatpump({out: 0, water: 50, share: 1}).cop - 323.15 / 50) < 1e-9);
  assert.ok(file("assets/js/game/desk.js").includes("The most comes out when the air has lost a third of its speed"), "assets/js/game/desk.js is older than src/desk");
});
