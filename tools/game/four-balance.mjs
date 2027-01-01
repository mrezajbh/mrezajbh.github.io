#!/usr/bin/env node
// How fair is the main game (assets/js/game/four)? The computer plays whole games and writes who won: tests/data/four-balance.json. The page game.html prints these numbers.
//   node tools/game/four-balance.mjs [games] [games for each strength]        600 and 100 take about seven minutes on four cores
//   node tools/game/four-balance.mjs part 2 4 p2.json [games] [each]           only the second of four parts of the same count, for a machine that should not be busy for so long
//   node tools/game/four-balance.mjs join p1.json p2.json p3.json p4.json      puts the parts together
//   node tools/game/four-balance.mjs same                                      after a change that should not change any game: plays the first games again and ties the count to the files of today
// Every game has a seed, so each of them can be played again. After a change of the rules count VERSION in rules.js one up and run this file again.
// The count is tied to the rules by a key over their files (tests/four-balance.test.mjs). Whole games are no good for that: exp and pow differ in their last digits between versions of Node, and after two hundred years a game can end otherwise.
import fs from "node:fs"; import {fileURLToPath} from "node:url"; import {VERSION, WHO} from "../../assets/js/game/four/rules.js"; import {homes, game, key, play, share, pretty} from "./four-play.mjs";

export {homes, game, key};
export const FILE = fileURLToPath(new URL("../../tests/data/four-balance.json", import.meta.url));
export const four = i => ({seed: 500 + 7 * i}), alone = (i, level, how) => ({seed: 90001 + 7 * i, level, how});
export const line = d => [d.win, d.lost, ...d.points];

if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2] === "same") {
  const text = fs.readFileSync(FILE, "utf8"), o = JSON.parse(text), all = [...o.first.four.map((r, i) => [four(i), r]), ...o.first.careful.map((r, i) => [alone(i, 1, "careful"), r])], other = all.filter(([g, r]) => JSON.stringify(line(game(g))) !== JSON.stringify(r));
  if (o.version !== VERSION || other.length) { console.log(`${other.length} of ${all.length} games come out otherwise with Node ${process.version} (counted with ${o.node}): count again`); process.exit(1); }
  fs.writeFileSync(FILE, text.replace(/"key": "\w*"/, `"key": "${key()}"`)); console.log(`${all.length} games come out the same, key ${key()}`); process.exit(0);
}
else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const join = process.argv[2] === "join", part1 = process.argv[2] === "part" ? process.argv.slice(3, 6) : null, at = part1 ? 6 : 2, old = join ? process.argv.slice(3).map(f => JSON.parse(fs.readFileSync(f, "utf8"))) : [];
  const n = join ? old[0].n : +process.argv[at] || 600, k = join ? old[0].k : +process.argv[at + 1] || 100, T = Array.from({length: n}, (_, i) => four(i)), out = [];
  for (const how of ["careful", "careless"]) for (const l of [0, 1, 2]) for (let i = 0; i < k; i++) T.push(alone(i, l, how));
  for (const p of old) { if (p.version !== VERSION || (p.key && p.key !== key()) || p.n !== n || p.k !== k) throw new Error("these parts do not belong together"); for (const [i, d] of p.rows) out[i] = d; }
  const todo = T.map((_, i) => i).filter(i => !join && (!part1 || i % +part1[1] === +part1[0] - 1)); await play(T, todo, out);
  if (part1) { fs.writeFileSync(part1[2], JSON.stringify({version: VERSION, key: key(), n, k, rows: todo.map(i => [i, out[i]])})); console.log(`${todo.length} games of ${T.length}`); process.exit(0); }
  for (let i = 0; i < T.length; i++) if (!out[i]) throw new Error("game " + i + " is missing");
  const A = out.slice(0, n), part = q => [0, 1, 2].map(l => { const B = out.slice(n + (q * 3 + l) * k, n + (q * 3 + l + 1) * k); return {level: l, games: k, wins: share(B, d => d.win === "you"), lost: share(B, d => d.lost > 0)}; });
  const o = {about: "Test games of the main game, written by tools/game/four-balance.mjs. A row of a game: the character that won (nobody when it became too warm), the year in which it became too warm (0: never), the points of the four companies.", version: VERSION, key: key(), node: process.version,
    four: {games: n, wins: Object.fromEntries(WHO.map(s => [s, share(A, d => d.win === s)])), lost: share(A, d => d.lost > 0), broke: +(A.reduce((s, d) => s + d.broke.reduce((a, b) => a + b), 0) / n).toFixed(2), deg: [.1, .5, .9].map(q => A.map(d => d.deg).sort((a, b) => a - b)[Math.floor(q * n)])},
    careful: part(0), careless: part(1), first: {four: A.slice(0, 8).map(line), careful: out.slice(n + k, n + k + 4).map(line)}};
  fs.writeFileSync(process.env.OUT || FILE, pretty(o)); console.log(JSON.stringify(o.four), JSON.stringify(o.careful), JSON.stringify(o.careless)); process.exit(0);
}
