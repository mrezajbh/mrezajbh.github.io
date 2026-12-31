#!/usr/bin/env node
// How fair is the main game (assets/js/game/four)? The computer plays whole games and writes who won: tests/data/four-balance.json. The page game.html prints these numbers.
//   node tools/game/four-balance.mjs [games] [games for each strength]        600 and 100 take about seven minutes on four cores
//   node tools/game/four-balance.mjs part 2 4 p2.json [games] [each]           only the second of four parts of the same count, for a machine that should not be busy for so long
//   node tools/game/four-balance.mjs join p1.json p2.json p3.json p4.json      puts the parts together
//   node tools/game/four-balance.mjs same                                      after a change that should not change any game: plays the first games again and ties the count to the files of today
// Every game has a seed, so each of them can be played again. After a change of the rules count VERSION in rules.js one up and run this file again.
// The count is tied to the rules by a key over their files (tests/four-balance.test.mjs). Whole games are no good for that: exp and pow differ in their last digits between versions of Node, and after two hundred years a game can end otherwise.
import {Worker, isMainThread, parentPort} from "node:worker_threads"; import fs from "node:fs"; import os from "node:os"; import {createHash} from "node:crypto"; import {fileURLToPath} from "node:url";
import {createFour} from "../../assets/js/game/four/live.js"; import {mind} from "../../assets/js/game/four/minds.js"; import {VERSION, WHO} from "../../assets/js/game/four/rules.js"; import {era} from "../../assets/js/game/state.js"; import * as contest from "../../assets/js/game/four/contest.js"; import * as week from "../../assets/js/game/four/week.js"; import * as flood from "../../assets/js/game/four/flood.js";

export const FILE = fileURLToPath(new URL("../../tests/data/four-balance.json", import.meta.url));
const dice = s => { s = (s * 48271 + 7) % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
/** Where the four companies begin: the player in any town but the island of Bornholm, the three rivals in the large towns that are left, as the page does it. */
export const homes = seed => { const rnd = dice(seed * 7919), mine = Math.floor(rnd() * 12), rest = [11, 4, 8, 0].filter(a => a !== mine).slice(0, 3), l = [mine]; while (rest.length) l.push(rest.splice(Math.floor(rnd() * rest.length), 1)[0]); return l; };
/** One game to the end. how: "four": the computer leads all four companies with the same strength; "careful": it leads the company of the player as well as it can; "careless": it leads that company badly and only every second year, and does nothing in the hardest weeks and the storm floods. */
const idle = {...week, whole: (L, y, level) => week.whole(L, y, level, {reserve: 0, orders: []})}, dry = {...flood, whole: (L, id, skill) => flood.whole(L, id, skill, false)};
export function game({seed, level = 1, how = "four"}) {
  const L = createFour({seed, level, homes: homes(seed), era, auto: true, contest, week: how === "careless" ? idle : week, flood: how === "careless" ? dry : flood, skill: [how === "careful" ? 2 : how === "careless" ? 0 : level, level, level, level], minds: (api, c) => { if (c || how === "four") mind(api, c); else if (how === "careful") mind(api, 0, 2, "you"); else if (api.rnd() < .5) mind(api, 0, 0, "you"); }});
  while (L.t < 20) L.tick(10);
  const p = L.co.map(x => x.points), h = L.co.map(x => x.acc.homes), lost = L.Z.over ? Math.floor(L.Z.over) : 0, t = [0, 1, 2, 3].sort((a, b) => p[b] - p[a] || h[b] - h[a]);
  return {seed, win: lost ? "" : WHO[t[0]], lost, points: p, deg: +L.S.deg.toFixed(2), broke: L.co.map(x => x.broke || 0)};
}
export const four = i => ({seed: 500 + 7 * i}), alone = (i, level, how) => ({seed: 90001 + 7 * i, level, how});
export const line = d => [d.win, d.lost, ...d.points];
/** The files that the rules are made of, and a key over their text. */
const PARTS = [..."rules live ways market council chem minds contest week flood".split(" ").map(f => "four/" + f), ..."race react-data rules market mol-start".split(" ").map(f => "one/" + f), ..."data engine plasma worlds policy land live moments storms flood".split(" ")];
export const key = () => { const h = createHash("sha1"); for (const f of PARTS) h.update(f + "\n" + fs.readFileSync(new URL(`../../assets/js/game/${f}.js`, import.meta.url), "utf8")); return h.digest("hex").slice(0, 12); };

if (!isMainThread) parentPort.on("message", ([i, t]) => parentPort.postMessage([i, game(t)]));
else if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2] === "same") {
  const text = fs.readFileSync(FILE, "utf8"), o = JSON.parse(text), all = [...o.first.four.map((r, i) => [four(i), r]), ...o.first.careful.map((r, i) => [alone(i, 1, "careful"), r])], other = all.filter(([g, r]) => JSON.stringify(line(game(g))) !== JSON.stringify(r));
  if (o.version !== VERSION || other.length) { console.log(`${other.length} of ${all.length} games come out otherwise with Node ${process.version} (counted with ${o.node}): count again`); process.exit(1); }
  fs.writeFileSync(FILE, text.replace(/"key": "\w*"/, `"key": "${key()}"`)); console.log(`${all.length} games come out the same, key ${key()}`); process.exit(0);
}
else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const join = process.argv[2] === "join", part1 = process.argv[2] === "part" ? process.argv.slice(3, 6) : null, at = part1 ? 6 : 2, old = join ? process.argv.slice(3).map(f => JSON.parse(fs.readFileSync(f, "utf8"))) : [];
  const n = join ? old[0].n : +process.argv[at] || 600, k = join ? old[0].k : +process.argv[at + 1] || 100, T = Array.from({length: n}, (_, i) => four(i)), out = [];
  for (const how of ["careful", "careless"]) for (const l of [0, 1, 2]) for (let i = 0; i < k; i++) T.push(alone(i, l, how));
  for (const p of old) { if (p.version !== VERSION || (p.key && p.key !== key()) || p.n !== n || p.k !== k) throw new Error("these parts do not belong together"); for (const [i, d] of p.rows) out[i] = d; }
  const todo = T.map((_, i) => i).filter(i => !join && (!part1 || i % +part1[1] === +part1[0] - 1)); let next = 0, done = 0;
  if (todo.length) await new Promise(ok => { for (let w = 0; w < Math.min(4, os.cpus().length); w++) { const x = new Worker(fileURLToPath(import.meta.url)), give = () => { if (next < todo.length) { const i = todo[next++]; x.postMessage([i, T[i]]); } else x.terminate(); }; x.on("message", ([i, d]) => { out[i] = d; if (++done === todo.length) ok(); give(); }); x.on("error", e => { throw e; }); give(); } });
  if (part1) { fs.writeFileSync(part1[2], JSON.stringify({version: VERSION, key: key(), n, k, rows: todo.map(i => [i, out[i]])})); console.log(`${todo.length} games of ${T.length}`); process.exit(0); }
  for (let i = 0; i < T.length; i++) if (!out[i]) throw new Error("game " + i + " is missing");
  const A = out.slice(0, n), share = (l, f) => +(l.filter(f).length / l.length).toFixed(4), part = q => [0, 1, 2].map(l => { const B = out.slice(n + (q * 3 + l) * k, n + (q * 3 + l + 1) * k); return {level: l, games: k, wins: share(B, d => d.win === "you"), lost: share(B, d => d.lost > 0)}; });
  const o = {about: "Test games of the main game, written by tools/game/four-balance.mjs. A row of a game: the character that won (nobody when it became too warm), the year in which it became too warm (0: never), the points of the four companies.", version: VERSION, key: key(), node: process.version,
    four: {games: n, wins: Object.fromEntries(WHO.map(s => [s, share(A, d => d.win === s)])), lost: share(A, d => d.lost > 0), broke: +(A.reduce((s, d) => s + d.broke.reduce((a, b) => a + b), 0) / n).toFixed(2), deg: [.1, .5, .9].map(q => A.map(d => d.deg).sort((a, b) => a - b)[Math.floor(q * n)])},
    careful: part(0), careless: part(1), first: {four: A.slice(0, 8).map(line), careful: out.slice(n + k, n + k + 4).map(line)}};
  fs.writeFileSync(process.env.OUT || FILE, JSON.stringify(o, null, 1).replace(/\[\s+([^\[\]{}]*?)\s+\]/g, (m, x) => "[" + x.replace(/\s*\n\s*/g, " ") + "]") + "\n"); console.log(JSON.stringify(o.four), JSON.stringify(o.careful), JSON.stringify(o.careless)); process.exit(0);
}
