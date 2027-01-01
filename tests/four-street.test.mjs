// The streets of the main game (assets/js/game/four/street.js), the list "What would win you homes here" (advice.js) and the signs of the owners on the map (src/world/owners.js): the look ahead follows the rule by which
// the homes of the game choose, the list names only what can be ordered and never a year after the end, people say only what is true in the state of the game, and every home has the company that the numbers give it.
// Nothing here compares numbers digit by digit: the last digits differ between versions of Node. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import {wish} from "../assets/js/game/four/chest.js";
import * as contest from "../assets/js/game/four/contest.js";
import * as machine from "../assets/js/game/four/machine.js";
import * as week from "../assets/js/game/four/week.js";
import * as flood from "../assets/js/game/four/flood.js";
import * as V from "../assets/js/game/four/advice.js";
import * as Y from "../assets/js/game/four/say.js";
import * as M from "../assets/js/game/four/market.js";
import {lines, places, createHomes} from "../assets/js/game/four/street.js";
import {shareOut, ownersOf, writeOwners} from "../src/world/owners.js";
import {gunzipSync} from "node:zlib";
import {makeWay, streetLens} from "../src/world/foot.js";
import {prepareTown} from "../src/world/districts.js";
import {RULE} from "../assets/js/game/four/rules.js";
import * as E from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url)), read = f => fs.readFileSync(ROOT + f, "utf8"), copy = x => JSON.parse(JSON.stringify(x)), ALL = [...Array(E.A).keys()], CO = [0, 1, 2, 3], sum = l => l.reduce((a, b) => a + b, 0);
const PARTS = {contest, machine, week, flood, era, auto: true};
// two games of the computer, written down in some years
let seen = null;
const games = () => { if (seen) return seen; seen = []; for (const [seed, years] of [[11, [1858, 1893, 1936, 1976]], [5, [1907, 2003, 2027, 2046]]]) { const L = createFour({...PARTS, seed, level: 1, homes: [8, 11, 4, 0], word: wish, minds: (api, c) => mind(api, c)}); for (const y of years) { let n = 0; while (L.year < y && !L.Z.over && n++ < 1e5) L.tick(.25); seen.push({g: copy(L.save()), y}); } } return seen; };
const open = (g, x) => createFour({...PARTS, save: copy(g), word: () => -1, minds() {}, ...x});
const late = (L, y) => { let n = 0; while (L.year < y - 1e-6 && !L.Z.over && n++ < 1e5) L.tick(Math.min(.25, y - L.year)); return L; };

test("asked on the last days of a year, the look ahead is what the homes then do, and looking changes nothing", () => {
  let n = 0; for (const {g, y} of games()) { const seen = [], L = open(g, {on: k => seen.push(k)}), end = Math.floor(L.year + 1e-9) + 1; late(L, end - .01); const was = JSON.stringify(L.save()), F = ALL.map(a => L.ahead(a, {}, 10)); assert.equal(JSON.stringify(L.save()), was, y + ": looking changes the game"); L.now();      // saving closes the books of the year; the page opens them again with its next picture
    for (const f of F) { assert.equal(f.length, 10); for (const o of f) assert.ok(o.s.every(x => x >= -1e-9 && x <= 1) && sum(o.s) <= 1 + 1e-9 && o.lead >= -1 && o.lead < 4); }
    seen.length = 0; late(L, end + .01); if (seen.some(k => !["year", "mark", "lead"].includes(k))) continue;      // a patent given away on that very day pleases the homes too
    n++; for (const a of ALL) { for (const c of CO) assert.ok(Math.abs(L.share[c][a] - F[a][0].s[c]) < 1e-5, `${end} ${Y.AREA[a]} ${c}: ${L.share[c][a]} and ${F[a][0].s[c]}`); assert.equal(L.lead[a], F[a][0].lead); } }
  assert.ok(n >= 5, n + " games");
});

test("the list names one order of a kind, each can be given, each brings homes, and no year lies after the end of the game", () => {
  let n = 0, turns = 0; for (const {g, y} of games()) { const L = open(g); for (const a of ALL) { const w = V.wins(L, a); assert.ok(w.till <= 2050 && w.till - L.year <= V.YEARS, `${y}: ${w.till}`); assert.ok(!w.turn || w.turn > L.year - 1 && w.turn <= w.till); assert.ok(!w.turn || w.who >= 0);
      assert.equal(new Set(w.L.map(o => o.p.k)).size, w.L.length); if (w.L.some(o => o.p.k === "n")) assert.ok(!L.co[0].orders.some(o => o.jobs.some(j => j.p.k === "n" && j.a === a && ["watermill", "windmill", "coal", "oilst", "gasst"].includes(E.KINDS[j.p.v]))), "a station is being built there already: " + a); assert.ok(w.L.every((o, i) => !i || w.L[i - 1].to >= o.to - 1e-9));
      for (const o of w.L) { n++; if (o.year) turns++; assert.ok(o.to >= w.stay + .01 - 1e-9 && o.to <= 1); assert.ok(!o.year || o.year <= w.till); assert.ok(!(o.year && o.keep)); if (o.p.k === "price") { assert.equal(V.keyOf(o.p), "price"); assert.ok(o.m.each > 0); continue; } const m = L.may(0, o.p, a); assert.ok(m.ok || m.why === "money", V.keyOf(o.p) + " " + m.why); assert.deepEqual(V.pieceOf(V.keyOf(o.p)), o.p); } } }
  assert.ok(n > 60 && turns > 3, n + " orders, " + turns + " of them win a town");
  const L = createFour({...PARTS, seed: 3, level: 1, homes: [8, 11, 4, 0], game: 1, word: wish, minds: (api, c) => mind(api, c)}); while (L.early) L.tick(5); const end = L.Z.game.till; late(L, end - 6); for (const a of ALL) { const w = V.wins(L, a); assert.ok(w.till <= end, `a short game until ${end}: ${w.till}`); }
});

test("an order from the list brings about the homes that it names, in the same game", () => {
  let n = 0; for (const {g, y} of games()) { const L = open(g); for (const a of ALL.filter(a => L.co[0].on[a]).slice(0, 5)) for (const o of V.wins(L, a).L) { if (o.p.k === "price" || o.p.k === "join") continue; const A = open(g), B = open(g); for (const q of [A, B]) { q.co[0].money += 1e6; q.co[0].orders = []; } if (!B.order(0, [{p: o.p, a}])) continue; const till = Math.min(L.year + 7, 2049.9); late(A, till); late(B, till); if (A.Z.over || B.Z.over) continue;
      const was = L.ahead(a, {}, 7)[6].s[0], more = B.share[0][a] - A.share[0][a]; n++; if (process.env.SHOW) console.log(y, Y.SHORT[a], V.keyOf(o.p), "says", ((o.to - V.wins(L, a).stay) * 100).toFixed(1), "after seven years", (more * 100).toFixed(1), "from", (was * 100).toFixed(0)); assert.ok(more > -.004, `${y} ${Y.AREA[a]} ${V.keyOf(o.p)}: ${more}`); } }
  assert.ok(n >= 15, n + " orders");
});

test("a key names its piece, and only what homes look at has a line about homes", () => {
  let n = 0; for (const {g} of games()) { const L = open(g); for (const o of V.all(L, 0)) { assert.deepEqual(V.pieceOf(V.keyOf(o.p)), o.p); n++; const h = V.homes(L, o.p, o.a, L.may(0, o.p, o.a)); if (h) assert.ok(h.till <= 2050 && h.to >= 0 && h.to <= 1); if (["h", "w", "r", "i", "f", "link", "land"].includes(o.p.k)) assert.equal(h, null, V.keyOf(o.p)); } } assert.ok(n > 300, n + " orders");
});

test("the people of a street have the companies of the homes, and keep them", () => {
  const who = createHomes(), S = [.31, .22, .18, .09], P = Array.from({length: 200}, () => ({})), got = [0, 0, 0, 0, 0]; for (const w of P) got[who(w, S) + (who(w, S) < 0 ? 5 : 0)]++;
  [...S, 1 - sum(S)].forEach((s, c) => assert.ok(Math.abs(got[c] - 200 * s) <= 3, `${c}: ${got[c]} of ${200 * s}`)); for (const n of [12, 30]) { const few = [0, 0, 0, 0, 0]; for (const w of P.slice(0, n)) few[(who(w, S) + 5) % 5]++; [...S, 1 - sum(S)].forEach((s, c) => assert.ok(Math.abs(few[c] - n * s) <= 2.2, `${n} people, ${c}: ${few[c]}`)); }
  const was = P.map(w => who(w, S)); assert.deepEqual(P.map(w => who(w, S)), was); const moved = P.filter((w, i) => who(w, [.33, .22, .18, .09]) !== was[i]).length; assert.ok(moved > 0 && moved <= 20, moved + " of 200 move when 2% of the homes do"); assert.ok(P.every(w => who(w, [0, 0, 1, 0]) === 2) && P.every(w => who(w, [0, 0, 0, 0]) === -1));
});

test("people say only what is true in the state of the game", () => {
  let n = 0; const met = new Set(); for (const {g} of games()) { const L = open(g), Z = L.Z, B = L.now(); for (const a of ALL) { const K = L.likes(a, B), firm = c => B.C[c].some((x, i) => i % E.A === a && x > 0 && (M.FIRM[Math.floor(i / E.A)] || i < 2 * E.A)), lot = v => Z.lots[a].some(z => z[0] === v), fire = c => ["coal", "oilst", "gasst", "woodst"].some(k => B.C[c][E.KINDS.indexOf(k) * E.A + a] > 0), price = c => L.co[c].price, woo = (c, x) => L.co[c].woo.some(w => w[0] === a && (x === undefined || (w[2] || 1) === x)), [, kind] = RULE.moment.hearts, gift = RULE.race.share[2];
      for (const c of [-1, ...CO.filter(c => L.share[c][a] > 0)]) for (const child of [false, true]) for (let k = 0; k < 4; k++) { const T = lines(L, a, c, child, k); n++; assert.ok(T.length >= 1 && T.every(t => typeof t === "string" && t.length > 12 && !/undefined|NaN|null/.test(t)), JSON.stringify(T)); const t = T.join(" "); T.forEach(x => met.add(x.replace(/the (engineer|treasurer|forester)|\d{4}/g, "…").replace(/(there\? |yet: ).*/, "$1")));
        const if1 = (re, ok) => { if (re.test(t)) assert.ok(ok, `${re} in ${Y.AREA[a]}, company ${c}: ${t}`); };
        if (c > 0) { assert.ok(t.includes(Y.NAME[["you", "engineer", "treasurer", "forester"][c]])); if1(/Their price is low/, price(c) < 0); if1(/Their station stands/, firm(c)); if1(/They built something/, Z.made[c][a] > 0); if1(/Since they lead/, L.lead[a] === c); if1(/cheaper than you/, price(c) < price(0)); if1(/no station in our town/, !firm(0) && firm(c)); if1(/What have you built/, !(Z.made[0][a] > 0) && Z.made[c][a] > 0); if1(/built more for our town than you/, Z.made[c][a] > Z.made[0][a] && Z.made[0][a] > 0); if1(/I trust them more/, L.co[c].trust > L.co[0].trust); if1(/lamps go out, people say/, L.co[0].mem[a] > L.co[c].mem[a]); if1(/has been here lately/, !woo(0) && woo(c)); if1(/They came to our door/, woo(c, 1)); if1(/made history, they/, woo(c, kind)); if1(/They gave what/, woo(c, gift)); if1(/You lead our town/, L.lead[a] === 0); if1(/no office here/, !L.co[0].on[a]); if1(/Their chimney/, fire(c)); }
        if (c === 0) { if1(/Your price is low/, price(0) < 0); if1(/Your station stands/, firm(0)); if1(/You built something/, Z.made[0][a] > 0); if1(/Since you lead/, L.lead[a] === 0); if1(/You lead it, so do something/, L.lead[a] === 0); if1(/dark again in the evening/, L.co[0].mem[a] > 0); if1(/has a station here, and you have none/, !firm(0)); if1(/I would pay less/, CO.some(r => r && L.co[r].on[a] && price(r) < price(0))); if1(/You came to our door/, woo(0, 1)); if1(/made history, you/, woo(0, kind)); if1(/You gave what/, woo(0, gift)); for (const [re, v] of [[/came to our door, and you did not/, 1], [/came, and you did not/, kind], [/gave away for nothing/, gift]]) if1(re, !woo(0) && CO.some(r => r && woo(r, v))); if1(/Your chimney/, fire(0)); if1(/But I also like/, CO.some(r => r && L.helped(r))); }
        if1(/I like the small one/, c >= 0 && L.helped(c));
        if (c < 0) assert.match(t, /no company yet/); if1(/new school/, lot(1)); if1(/new park/, lot(2)); if1(/treasure in our land/, Z.has[a] < 0); if1(/often dark/, c >= 0 && L.co[c].mem[a] > 0); if1(/Do you see the crew/, L.co.some(p => p.crews.some(w => w.state === "work" && w.at === a))); if (K[0].can) assert.ok(!/no office here/.test(t)); } } }
  assert.ok(n > 1500, n + " people"); assert.ok(met.size > 30, met.size + " different sentences"); if (process.env.SHOW) console.log([...met].sort().join("\n"));
});

test("housing, schools and parks are written down in their order with their builder, also for an older saved game", () => {
  let n = 0; for (const {g} of games()) { const L = open(g); for (const a of ALL) { assert.equal(L.Z.lots[a].length, sum(L.Z.dist[a])); for (const v of [0, 1, 2]) assert.equal(L.Z.lots[a].filter(z => z[0] === v).length, L.Z.dist[a][v]); for (const c of CO) { const built = sum(L.Z.lots[a].filter(z => z[1] === c).map(z => z[0] === 2 ? 1.5 : 1)); assert.ok(Math.abs(built - L.Z.made[c][a]) < 1e-9); } n += L.Z.lots[a].length; }
    const old = copy(g); delete old.lots; const O = open(old); for (const a of ALL) { assert.equal(O.Z.lots[a].length, sum(O.Z.dist[a])); const w = CO.filter(c => O.Z.made[c][a] > 0); assert.ok(O.Z.lots[a].every(z => z[1] === (w.length === 1 ? w[0] : -1))); } late(O, O.year + 2); }
  assert.ok(n > 20, n + " lots");
});

test("the places of a town are its own, each kind and company once, and a park belongs to whoever laid it out", () => {
  const L = open(games()[3].g), a = ALL.find(a => L.Z.lots[a].length > 1 && L.Z.lots[a].every(z => z[1] >= 0)), lots = L.Z.lots[a], KIND = ["homes", "services", "parks"], no = [0, 0, 0], at = {town: a, x: 1, y: 1, z: 1, d: 9, az: 0, el: 30}, built = lots.map(([v]) => ({...at, kind: KIND[v], key: `district${a}.${KIND[v]}${++no[v]}`, state: "built"}));
  const stops = [{...at, kind: "coal", key: "coal1", state: "built", co: 2}, {...at, kind: "coal", key: "coal2", state: "built", co: 2}, {...at, kind: "coal", key: "coal3", state: "built", co: 1}, {...at, kind: "sun", key: "pv", state: "planned"}, {...at, kind: "market", key: "market", state: "built"}, {...at, town: (a + 1) % 13, kind: "wind", key: "wt", state: "built", co: 0}, ...built], P = places(L, a, stops);
  assert.equal(P[0].kind, "streets"); assert.equal(P[1].kind, "market"); assert.equal(new Set(P.map(g => g.key)).size, P.length); assert.ok(!P.some(g => g.kind === "sun" || g.kind === "wind")); assert.equal(P.find(g => g.kind === "coal" && g.co === 2).L.length, 2); assert.equal(P.find(g => g.kind === "coal" && g.co === 1).L.length, 1);
  for (const v of [0, 1, 2]) for (const c of CO) { const k = lots.filter(z => z[0] === v && z[1] === c).length, g = P.find(g => g.kind === KIND[v] && g.co === c); assert.equal(g ? g.L.length : 0, k); } assert.ok(P.every(g => g.kind === "streets" || g.kind === "market" || Y.nameOf(g.p).length > 2));
});

test("the models of a kind are shared out among the companies by what each has there", () => {
  assert.deepEqual(shareOut(3, [0, 0, 0, 0, 0]), [-1, -1, -1]); assert.deepEqual(shareOut(1, [1, 3, 0, 0, 0]), [1]); assert.deepEqual(shareOut(2, [1, 3, 0, 0, 0]), [0, 1]); assert.deepEqual(shareOut(4, [0, 9, 0, 1, 0]), [1, 1, 1, 3]); assert.deepEqual(shareOut(2, [0, 0, 0, 0, 5]), [-1, -1]);
  for (const own of [[5, 3, 2, 0, 1], [.2, .2, .2, .2, .2], [7, 0, 0, 1, 0]]) for (let n = 1; n < 30; n++) { const l = shareOut(n, own), has = own.filter(x => x > 0).length; assert.equal(l.length, n); if (n >= has) own.forEach((x, c) => { const k = l.filter(z => z === (c < 4 ? c : -1)).length; assert.ok(x > 0 ? k >= 1 : k === 0); if (n >= 12) assert.ok(Math.abs(k - n * x / sum(own)) <= 1.6, `${own} ${n}: ${c} has ${k}`); }); }
  const site = (kind, no, t0 = 0) => ({kind, town: 4, id: kind + "4.", key: kind + "4." + no, plant: {x: no, y: 2, z: 1, s: 1, m: kind, t: 4, a: 0, t0}}), S = [site("coal", 1), site("coal", 0), site("wind", 0), site("wind", 1, 1e9)], asked = []; ownersOf(S, (k, a) => { asked.push(k + a); return k === "coal" ? [0, 0, 4, 1, 0] : [0, 0, 0, 0, 2]; });
  assert.deepEqual(S.map(s => s.co), [3, 2, -1, undefined]); assert.deepEqual(asked, ["coal4", "wind4"]); const P = new Float32Array(40), Q = new Float32Array(40); assert.equal(writeOwners(S, () => [1, .5], P, Q), 2); assert.deepEqual([Q[0], Q[4]], [3, 2]); assert.ok(P[3] > .5 && P[3] < 3.2);
});

test("the streets arrive when somebody goes there, the page knows the way, and the words of the map's places are those of the shelf", () => {
  const main = read("assets/js/game/four/main.js"), st = read("assets/js/game/four/street.js"), css = read("assets/css/four.css"), html = read("game-play.html"); assert.ok(main.includes('import("./street.js")') && !/^import .*street\.js/m.test(main)); assert.ok(!html.includes("four/street.js"), "not among the files that the page loads first"); assert.ok(read("game-files.json").includes("assets/js/game/four/street.js"), "but the installed game has it");
  for (const k of new Set([...st.matchAll(/data-sr="(\w+)"/g)].map(m => m[1]))) assert.ok(new RegExp(`k==="${k}"`).test(st), "the button " + k); assert.ok(/data-do="street"/.test(read("assets/js/game/four/shelf.js")) && /data-do="street"/.test(read("assets/js/game/four/sheets.js")) && /street\(v\)\{X\.street/.test(main));
  assert.ok(css.includes(".m4.down :is(.m4-top,.m4-news,.m4-an,.m4-dock")); assert.ok(read("assets/js/game/world.js").length > 1e5); for (const f of ["da/", "ar/"]) assert.ok(/site-visit\.js/.test(read(f + "assets/js/game/four/street.js")), f);
});

test("nothing drives or walks through the visitor in the street", () => {
  const near = (eye, [x, y, a], half, long) => { const c = Math.cos(a), n = Math.sin(a), u = eye[0] - x, v = eye[1] - y, f = Math.max(0, Math.abs(u * c + v * n) - long), s = Math.max(0, Math.abs(v * c - u * n) - half); return Math.hypot(f, s); };
  for (const a of [0, 1, 2.5, -2]) for (const s of [-.3, -.243 + .145, -.05, 0, .01, .03, .2, .6]) for (const [half, long] of [[.15, .56], [.15, .32], [.05, .18], [.06, .03]]) { const c = Math.cos(a), n = Math.sin(a), eye = [7, 3]; let was = null, least = 9;
    for (let f = -3; f <= 3; f += .02) { const x = eye[0] + c * f + n * s, y = eye[1] + n * f - c * s, q = makeWay(eye, x, y, a, half, long) || [x, y, a]; least = Math.min(least, near(eye, q, half, long)); assert.ok(Math.hypot(q[0] - x, q[1] - y) <= half + .0701); if (was) assert.ok(Math.hypot(q[0] - was[0], q[1] - was[1]) < .03 && Math.abs(q[2] - a) < .4, "no jump"); was = q; }
    assert.ok(least >= .035, `${s} ${half}: ${least}`); }
  const world = read("src/world/index.js"); assert.ok(/cur\.d<1\.6\?makeWay\(/.test(world) && !/(const|let|function) makeWay\b/.test(world), "the map asks this very helper");
});

test("a street never begins beside the foundation of an added plot", () => {
  const data = gunzipSync(fs.readFileSync(ROOT + "assets/models/denmark-2.bin")), {map} = JSON.parse(data.subarray(4, 4 + data.readUInt32LE(0))); let seen = 0, other = 0;
  for (const tw of map.towns) { const t = copy(tw); prepareTown(map, t, () => 1); assert.equal(t.core, tw.b.length);
    for (let n = 2; n <= t.b.length; n++) { const p = streetLens(t, n), {x, y} = p.deck, d = Math.hypot(p.x - x, p.y - y), f = [(p.x - x) / d, (p.y - y) / d];
      // where each plot that was added stands for the eye: how far to the side, how far ahead
      for (const b of t.b.slice(t.core, n)) { seen++; const u = b[0] / 100 - x, v = b[1] / 100 - y; assert.ok(Math.abs(u * f[1] - v * f[0]) > 2.3 || u * f[0] + v * f[1] < -.5 || u * f[0] + v * f[1] > 4.5, `${tw.id}, ${n} plots`); }
      const old = streetLens({...t, core: 0}, n).deck, same = Math.hypot(old.x - x, old.y - y) < .01; if (n <= t.core) assert.ok(same, tw.id + ": without added plots the street is the one it was"); else if (!same) other++; } }
  assert.ok(seen > 500 && other > 5, seen + " " + other);
});
