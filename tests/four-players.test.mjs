// The finished main games that players give (tools/game/four-players.mjs, assets/js/game/four/give.js): what is sent, when, and which texts are refused.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {wrong, study, table, MAIN, mine, ENOUGH} from "../tools/game/four-players.mjs";
import {HABITS} from "../assets/js/game/four/habits.js";
import {VERSION} from "../assets/js/game/four/rules.js";
import {homes} from "../assets/js/game/four/play.js";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import {wish} from "../assets/js/game/four/chest.js";
import {write, read} from "../assets/js/game/four/record.js";
import {kind, createGive, MARK} from "../assets/js/game/four/give.js";
import {era} from "../assets/js/game/state.js";
import * as contest from "../assets/js/game/four/contest.js";
import * as machine from "../assets/js/game/four/machine.js";
import * as week from "../assets/js/game/four/week.js";
import * as flood from "../assets/js/game/four/flood.js";

const text = f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), E = JSON.parse(text("assets/data/main-game-habits.json"));
// one whole game of the computer, with the rows that the page would have written down
const L = createFour({seed: 41, level: 1, homes: homes(41), era, auto: true, contest, machine, week, flood, skill: [2, 1, 1, 1], word: (api, c) => wish(api, c), minds: (api, c) => mind(api, c, c ? undefined : 2, c ? undefined : "you")}), hist = [];
for (let y = 1850; L.t < 20 && !L.Z.over;) { L.tick(5); while (y <= L.year && y <= 2050) { const B = L.now(); hist.push({y, homes: [0, 1, 2, 3].map(c => B.acc[c].homes), points: L.co.map(p => p.points), deg: L.deg}); y++; } }
const good = write(L, hist), P = good.split("."), put = (i, f) => P.map((p, j) => j === i ? f(p) : p).join(".");

test("a whole game is taken, and a text in which something cannot be is refused", () => {
  assert.equal(wrong(good), ""); assert.equal(wrong(good, MARK), ""); assert.equal(MARK, MAIN + VERSION); assert.ok(good.length < 9000 && /^[A-Za-z0-9_.~-]+$/.test(good), "fits into the rules of the database");
  assert.equal(wrong(good, MARK + 1), "version"); assert.equal(wrong("v2.~AjAB"), "form"); assert.equal(wrong(put(7, l => l.slice(5) + l.slice(0, 5))), "orders", "the years of the orders go back"); assert.equal(wrong(put(7, l => l.slice(0, 250))), "habits", "orders are missing");
  assert.equal(wrong(put(6, l => l.slice(20))), "rows"); assert.equal(wrong(put(6, l => l.slice(0, 2) + "____" + l.slice(6))), "rows", "more homes than there are"); assert.equal(wrong(put(3, l => "AA" + l.slice(2))), read(good).points[0] ? "points" : ""); assert.equal(wrong(put(2, l => "AA" + l.slice(2))), "end");
  const r = read(good); if (r.place) assert.equal(wrong(put(2, l => l.slice(0, 2) + "ABCDE"[r.place % 4 + 1] + l.slice(3))), "place");
});

test("only games of the main game are asked for, and the classic job leaves them alone", () => {
  assert.ok(mine(107) && !mine(2) && !mine(999) && !mine(100)); assert.match(text("tools/game/learn.mjs"), /read\(now=new Date\(\),mine=v=>v<100\)/); const w = text(".github/workflows/game-lessons.yml"); assert.match(w, /four-players\.mjs/); assert.equal(w.split("main-game-players.json").length, 4);
});

test("doubles, games of the team and refused texts are counted apart", () => {
  const a = {id: "1", v: MARK, g: good}, {R, games} = study([a, {...a, id: "2"}, {id: "3", v: MARK, g: put(7, l => l.slice(0, 250))}, {id: "4", v: MARK, g: put(2, l => l.slice(0, 5) + "DI")}], E);
  assert.equal(R.games, 1); assert.equal(R.doubles, 1); assert.equal(R.refused, 1); assert.deepEqual(R.why, {habits: 1}); assert.equal(R.team, 1); assert.equal(R.levels[1].games, 1); assert.equal(R.levels[1].first, +(read(good).place === 1)); assert.equal(R.habits, null); assert.equal(R.model, null); assert.ok(ENOUGH.habits >= 40 && ENOUGH.model >= 400);
  const t = table(games).trim().split("\n"); assert.equal(t.length, 2); assert.equal(t[0].split(",").length, t[1].split(",").length); assert.ok(HABITS.every(h => t[0].includes("," + h[0])));
});

test("with enough games the players stand on the scale of the experiment, and a model learns from them", () => {
  // made-up games: the same text with other habits, other points and another number, so that nobody takes them for real ones
  const B = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", p2 = (x, n) => { let s = "", v = Math.round(x); for (let i = 0; i < n; i++) { s = B[v % 64] + s; v = Math.floor(v / 64); } return s; }; let s = 5; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647;
  const did = read(good).did, list = Array.from({length: 420}, (_, i) => { const d = did.slice(), j = HABITS.findIndex(h => h[0] === "offices"); d[j] = Math.round(4 + 20 * rnd()); d[15] = Math.round(4000 * rnd()) / 100; const pts = Math.round(20 + 1.2 * d[j] + 6 * rnd()); return {id: String(i), v: MARK, g: P.map((p, k) => k === 2 ? p.slice(0, 2) + (pts > 40 ? "B" : pts === 40 ? "B" : "C") + p.slice(3) : k === 3 ? p2(pts, 2) + p2(40, 2) + "AFAF" : k === 4 ? "EADADADA" : k === 5 ? d.map(x => p2(x * 100 + 5000, 3)).join("") : k === 6 ? p.replace(/./g, (c, n) => n % 20 >= 10 && n % 20 < 18 ? "A" : c) : p).join(".")}; });
  const {R} = study(list, E); assert.ok(R.games > 400, JSON.stringify([R.games, R.why, R.doubles])); const o = R.habits.find(h => h.id === "offices"); assert.ok(o.won > o.lost && o.clear); assert.equal(o.groups.reduce((a, g) => a + g[0], 0), R.games); assert.ok(R.habits.filter(h => h.clear).length <= 2, "the habit that decides stands out, and at most the one that only chance moved (one of twenty does)"); assert.ok(R.model.r2 > .5); assert.deepEqual(R.model.uses, ["offices", "credit"], "what is the same in all games stays out"); assert.equal(R.model.best[0], .9);
});

test("nothing leaves the device before the player presses the button, and then only the choices", async () => {
  const sent = [], was = globalThis.fetch; globalThis.fetch = async (u, o) => { sent.push([u, o]); return {ok: sent.length > 1}; };
  try {
    assert.equal(kind(L), "yes"); const X = {L, hist, said: [], say(t) { this.said.push(t); }}, el = {innerHTML: "", isConnected: true, onclick: null}, press = async () => { el.onclick({target: {closest: () => ({})}}); await new Promise(f => setTimeout(f, 20)); };
    createGive(X).show(el); assert.match(el.innerHTML, /Give this game to the research/); assert.equal(sent.length, 0);
    await press(); assert.match(el.innerHTML, /Try again/); await press(); assert.match(el.innerHTML, /class="ok"/); assert.equal(sent.length, 2);
    const b = JSON.parse(sent[1][1].body); assert.deepEqual(Object.keys(b.fields).sort(), ["g", "v"]); assert.equal(b.fields.v.integerValue, String(MARK)); assert.equal(b.fields.g.stringValue, good); assert.match(sent[1][0], /documentId=\d{13}-[a-z0-9]{10}$/);
    L.Z.co[0].stat.team = 150; el.innerHTML = ""; createGive(X).show(el); assert.match(el.innerHTML, /does not count/); L.Z.co[0].stat.team = 0; L.Z.game = {i: 1}; el.innerHTML = ""; createGive(X).show(el); assert.equal(el.innerHTML, "", "a short game is not asked for"); L.Z.game = null;
  } finally { globalThis.fetch = was; }
});
