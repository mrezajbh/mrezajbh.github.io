// Tests of the window that shows an adviser's Denmark while a game by the clock runs (assets/js/game/denmarks.js). Run with: npm test
// Each adviser plays a Denmark of its own (rivals.js). The window plays the adviser's choices again in the engine, decade by decade, and shows what the adviser did in the last
// ten years and where its Denmark stands by the three aims, beside the player's own at the same turn of ten years. Nothing in it is a rule: it reads what the engine gives.
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as E from "../assets/js/game/engine.js";
import {live} from "../assets/js/game/rivals.js";
import {g, past} from "../assets/js/game/state.js";
import {aims, beside, check, limit, ROLES} from "../assets/js/game/goals.js";
import {whose, WHO} from "../assets/js/game/views.js";
import * as RV from "../assets/js/game/denmarks.js";
import * as D from "../assets/js/game/hud.js";

const read = f => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const decade = m => { const f = live(m); let r; do r = f.next(); while (!r.done); return r.value; };
const plain = h => h.replace(/<svg[\s\S]*?<\/svg>/g, "★").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
past();
// two advisers play forty years from Odense: the treasurer stands for the adviser whose Denmark is opened, the forester's Denmark stands for the player's own
const N = 4, m = {home: 8, from: 0}, logs = {};
for (const [who, id] of [["treasurer", 951], ["forester", 952]]) { logs[who] = []; for (let t = 0; t < N; t++) logs[who].push(decade({...m, who, id, level: 1})); }

test("playing an adviser's choices again gives the Denmark that the adviser reported, decade by decade", () => {
  for (const who of Object.keys(logs)) for (let n = 1; n <= N; n++) {
    const {S, was, x} = RV.replay(m, logs[who], n), out = logs[who][n - 1];
    assert.equal(S.t, n); assert.equal(was.t, n - 1); assert.equal(x, out.text);
    assert.ok(Math.abs(S.deg - out.deg) < 1e-12, `${who} ${n}: warming`);
    assert.ok(Math.abs(S.wel / S.ref - out.wel) < 1e-12, `${who} ${n}: living standard`);
    assert.ok(Math.abs(S.last.co2.net - out.net) < 1e-9, `${who} ${n}: gases`);
  }
  assert.equal(RV.replay(m, logs.treasurer, 0).S.t, 0, "before the first turn: the start");
});

test("the three doors are closed until an adviser has played the player's last ten years", () => {
  const tags = h => h.match(/<button[^>]*>/g), shut = RV.doors(() => false), open = RV.doors(w => w !== "engineer", "forester");
  assert.equal(tags(shut).length, 3); assert.ok(tags(shut).every(b => / disabled/.test(b)));
  assert.deepEqual(tags(open).map(b => / disabled/.test(b)), [false, true, false]);
  assert.deepEqual(tags(open).map(b => /aria-pressed="true"/.test(b)), ROLES.map(w => w === "forester"));
  ROLES.forEach((w, i) => { assert.ok(tags(open)[i].includes(`data-v="denmark:${w}"`)); assert.ok(tags(open)[i].includes(`aria-label="${whose(w)}"`)); });
  assert.ok(shut.includes("See their Denmarks"));
});

test("the window: what the adviser did, and its Denmark beside the player's by the three aims, warming and towns", () => {
  const o = RV.replay(m, logs.treasurer, N), mine = RV.replay(m, logs.forester, N).S, year = 1850 + 10 * N;
  const h = RV.view({w: "treasurer", year, ...o, mine, path: g.path, towns: [logs.treasurer[N - 1].towns, 4], ready: () => true}), t = plain(h);
  assert.ok(t.startsWith(`${whose("treasurer")} in ${year}`)); assert.ok(t.includes(WHO.treasurer[1]));
  assert.ok(/New in these ten years/.test(t)); assert.ok((h.match(/class="g-gist">(.*?)<\/div>/s)[1].match(/<span>/g) || []).length >= 1);
  const rows = [...h.matchAll(/<tr>(.*?)<\/tr>/gs)].map(r => [...r[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gs)].map(c => c[1]));
  assert.equal(rows.length, 6, "a head, the three aims, warming, towns");
  assert.deepEqual(rows[0].map(plain), ["", "Treasurer", "You"]);
  const a = aims(o.S, g.path), b = aims(mine, g.path), c = check(o.S, g.path), d = check(mine, g.path);
  ROLES.forEach((k, i) => {
    const r = rows[i + 1]; assert.ok(plain(r[0]).startsWith(a[k][0]));
    assert.equal(/<svg/.test(r[1]), c[k], `${k}: the adviser's star follows the rule of the stars`); assert.equal(/<svg/.test(r[2]), d[k], `${k}: the player's star too`);
    if (k !== "forester") { assert.ok(plain(r[1]).startsWith(a[k][2])); assert.ok(plain(r[2]).startsWith(b[k][2])); }
  });
  assert.equal(plain(rows[4][0]), "Warming"); assert.equal(plain(rows[4][1]), `${o.S.deg.toFixed(o.S.deg < .1 ? 3 : 2)} °C`); assert.equal(plain(rows[4][2]), `${mine.deg.toFixed(mine.deg < .1 ? 3 : 2)} °C`);
  assert.deepEqual(rows[5].map(plain), ["Towns", String(logs.treasurer[N - 1].towns), "4"]);
  assert.ok(t.includes(`Both columns show the year ${year}.`)); assert.ok(/data-v="rank"/.test(h), "a way back to the ranking");
  const none = RV.view({w: "treasurer", year, ...o, mine, path: g.path, towns: null, ready: () => true});
  assert.equal([...none.matchAll(/<tr>/g)].length, 5, "a game that was taken up again: no row of towns until the page knows the player's");
});

test("the gases of both Denmarks and their goal read with the same number of digits", () => {
  const digits = s => (s.match(/\d+(?:\.(\d+))?/)[1] || "").length, o = RV.replay(m, logs.treasurer, N).S, mine = RV.replay(m, logs.forester, N).S;
  const f = beside(o, mine, g.path); assert.equal(f.length, 3); assert.ok(/^below [\d.]+ Mt$/.test(f[0])); assert.ok(f.slice(1).every(x => /^[\d.]+ Mt$/.test(x)));
  assert.equal(new Set(f.map(digits)).size, 1);
  // a made-up state a little below the goal: more digits, for all three
  const l = limit(o.last.t, g.path), near = {last: {...o.last, co2: {...o.last.co2, net: l - .004}}}, n = beside(near, mine, g.path);
  assert.equal(new Set(n.map(digits)).size, 1); assert.ok(digits(n[0]) >= 2); assert.notEqual(n[0].replace("below ", ""), n[1], "a state that differs from the goal reads differently");
  // the same state twice, exactly at the goal: nothing to tell apart
  const at = {last: {...o.last, co2: {...o.last.co2, net: l}}}, e = beside(at, at, g.path);
  assert.equal(e[0].replace("below ", ""), e[1]);
});

test("the rank window carries the doors above its list while the game runs, and the play script opens the window only then", () => {
  const rows = [{k: "engineer", pts: 3, stars: 3, marks: 0, deg: .033}, {k: "me", pts: 2, stars: 2, marks: 0, deg: .033}, {k: "treasurer", pts: 2, stars: 2, marks: 0, deg: .033}, {k: "forester", pts: 1, stars: 1, marks: 0, deg: .033}];
  const h = D.ranking(rows, false, 1, RV.doors(() => true));
  assert.ok(h.indexOf('class="lv-dk"') > 0 && h.indexOf('class="lv-dk"') < h.indexOf('<ol class="lv-ra">'));
  assert.ok(!D.ranking(rows, true, 1).includes("lv-dk"), "not at the end of a game");
  const p = read("assets/js/game/play.js");
  for (const x of ['import * as RV from "./denmarks.js"', 'over||mis?"":RV.doors(played)', "denmark(w){if(!mis&&!over&&played(w))", "mineT=[m.id,d.S.t,L.count]", "rival[w].log.length>=L.S.t-m.from", "RV.replay(m,rival[denW].log,L.S.t-m.from)"])
    assert.ok(p.includes(x), `play.js: ${x}`);
});

test("the Danish and the Arabic window hold no English words of it", () => {
  for (const l of ["da", "ar"]) {
    const s = read(`${l}/assets/js/game/denmarks.js`);
    for (const x of ["See their Denmarks", "Back to the ranking", ">Each adviser plays", "Both columns show", "New in these ten years", ">Warming<", ">Towns<", "} in ${"]) assert.ok(!s.includes(x), `${l}: ${x}`);
    const q = read(`${l}/assets/js/game/goals.js`); assert.ok(!/`below \$\{x\[2\]\} Mt`/.test(q), `${l}: the goal of the gases`);
  }
});
