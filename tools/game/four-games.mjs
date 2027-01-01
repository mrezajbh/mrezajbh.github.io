#!/usr/bin/env node
// How hard are the short games of the main game (assets/js/game/four/games.js), and what does each of the fourteen worlds do with the whole game? The computer plays them and writes what came out: tests/data/four-games.json.
//   node tools/game/four-games.mjs part 2 10 g2.json     the second of ten parts of the count, about two minutes on four cores
//   node tools/game/four-games.mjs join g1.json … g10.json
//   node tools/game/four-games.mjs same                  after a change that should not change any game: plays the first games again and ties the count to the files of today
// The fairness of the whole game in the real world stands in tests/data/four-balance.json (four-balance.mjs). How the computer plays: four-play.mjs.
import fs from "node:fs"; import {fileURLToPath} from "node:url"; import {VERSION, WHO} from "../../assets/js/game/four/rules.js"; import {FROM, TILL, SHORT} from "../../assets/js/game/four/games.js"; import {WORLDS} from "../../assets/js/game/worlds.js"; import {game, key, play, share, pretty} from "./four-play.mjs";

export {key};
export const FILE = fileURLToPath(new URL("../../tests/data/four-games.json", import.meta.url)), N = {four: 200, each: 60, world: 60};
export const seed = i => 70001 + 17 * i;
const T = [], add = (n, o) => { for (let i = 0; i < n; i++) T.push({seed: seed(i), ...o}); };
FROM.forEach((_, age) => { add(N.four, {age, level: 1, how: "four"}); for (const level of [0, 1, 2]) add(N.each, {age, level, how: "careful"}); add(N.each, {age, level: 1, how: "careless"}); });
WORLDS.forEach((_, world) => { if (world) for (const how of ["four", "careful"]) add(N.world, {world, level: 1, how}); });
/** A row of a game: the character that won (nobody when it became too warm), the year in which it became too warm, the points of the four companies, and in a short game which of the three stars the player's company has. */
export const line = d => [d.win, d.lost, ...d.points, ...(d.got || [])];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , what, ...R] = process.argv, out = [];
  if (what === "same") {
    const text = fs.readFileSync(FILE, "utf8"), o = JSON.parse(text), other = o.first.filter(([t, r]) => JSON.stringify(line(game(t))) !== JSON.stringify(r));
    if (o.version !== VERSION || other.length) { console.log(`${other.length} of ${o.first.length} games come out otherwise with Node ${process.version} (counted with ${o.node}): count again`); process.exit(1); }
    fs.writeFileSync(FILE, text.replace(/"key": "\w*"/, `"key": "${key()}"`)); console.log(`${o.first.length} games come out the same, key ${key()}`); process.exit(0);
  }
  if (what === "part") { const todo = T.map((_, i) => i).filter(i => i % +R[1] === +R[0] - 1); await play(T, todo, out); fs.writeFileSync(R[2], JSON.stringify({version: VERSION, key: key(), of: T.length, rows: todo.map(i => [i, out[i]])})); console.log(`${todo.length} games of ${T.length}`); process.exit(0); }
  if (what !== "join") { console.log(`${T.length} games: part <i> <n> <file>, join <files>, or same`); process.exit(1); }
  for (const f of R) { const p = JSON.parse(fs.readFileSync(f, "utf8")); if (p.version !== VERSION || p.key !== key() || p.of !== T.length) throw new Error("these parts do not belong together"); for (const [i, d] of p.rows) out[i] = d; }
  for (let i = 0; i < T.length; i++) if (!out[i]) throw new Error("game " + i + " is missing");
  const of = f => out.filter((_, i) => f(T[i])), wins = l => Object.fromEntries(WHO.map(s => [s, share(l, d => d.win === s)])), lost = l => share(l, d => d.lost > 0), goals = l => [1, 2].map(j => share(l, d => d.got[j] > 0)), all = l => share(l, d => d.win === "you" && d.got[1] && d.got[2]);
  const o = {about: "Test games of the main game, written by tools/game/four-games.mjs. ages: the five short games; goals: how often the player's company reached the first and the second goal; stars: how often it got all three. worlds: whole games in the worlds other than the real one, whose numbers stand in four-balance.json. first: some games (what was played, and the row: winner, year in which it became too warm, points, stars).", version: VERSION, key: key(), node: process.version,
    ages: FROM.map((from, a) => { const F = of(t => t.age === a && t.how === "four"), C = l => of(t => t.age === a && t.how === "careful" && t.level === l), Z = of(t => t.age === a && t.how === "careless"); return {from, till: TILL[a], goal: SHORT[a], games: F.length, wins: wins(F), lost: lost(F), careful: [0, 1, 2].map(l => ({level: l, games: C(l).length, wins: share(C(l), d => d.win === "you"), lost: lost(C(l)), goals: goals(C(l)), stars: all(C(l))})), careless: {games: Z.length, wins: share(Z, d => d.win === "you"), goals: goals(Z)}}; }),
    worlds: WORLDS.slice(1).map((w, i) => { const F = of(t => t.world === i + 1 && t.how === "four"), C = of(t => t.world === i + 1 && t.how === "careful"); return {id: w.id, games: F.length, wins: wins(F), lost: lost(F), careful: {games: C.length, wins: share(C, d => d.win === "you"), lost: lost(C)}}; }),
    first: T.map((t, i) => [t, out[i]]).filter(([t]) => t.seed === seed(0) && (t.age >= 0 ? t.level === 1 : t.how === "four" && t.world % 4 === 3)).map(([t, d]) => [t, line(d)])};
  fs.writeFileSync(process.env.OUT || FILE, pretty(o));
  for (const a of o.ages) console.log(a.from, JSON.stringify(a.wins), a.lost, a.careful.map(c => [c.wins, c.lost, ...c.goals, c.stars].join("/")).join(" "), JSON.stringify(a.careless)); for (const w of o.worlds) console.log(w.id, JSON.stringify(w.wins), w.lost, JSON.stringify(w.careful)); process.exit(0);
}
