#!/usr/bin/env node
// How fair is the mode "One Denmark"? The computer plays whole games and writes who won: tests/data/one-balance.json. The page game.html prints these numbers.
//   node tools/game/one-balance.mjs [games] [games for each strength]        1000 and 300 take about two minutes on four cores
// Every game has a seed, so each of them can be played again: tests/one-balance.test.mjs does that with the first ones. After a change of the rules run this file again.
import {Worker, isMainThread, parentPort} from "node:worker_threads"; import fs from "node:fs"; import os from "node:os"; import {fileURLToPath} from "node:url";
import * as R from "../../assets/js/game/one/rules.js"; import * as C from "../../assets/js/game/one/council.js"; import * as W from "../../assets/js/game/one/week.js";
import * as G from "../../assets/js/game/one/game.js"; import * as M from "../../assets/js/game/one/minds.js";

export const WHO = ["you", "engineer", "treasurer", "forester"], FILE = fileURLToPath(new URL("../../tests/data/one-balance.json", import.meta.url));
const dice = s => { s = (s * 48271 + 7) % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
/** Four different regions to begin in. */
export const homes = seed => { const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], rnd = dice(seed * 7919), l = []; while (l.length < 4) l.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]); return l; };
/** One game. A game that is lost has no winner. hand: company 0 is played by a careful player of the computer, who uses the same moves as a person; else all four play as the rivals do. */
export function game({seed, styles, level = 2, hand = false}) {
  const S = G.begin({seed, styles, homes: homes(seed), level}), rnd = dice(seed * 31 + 5), me = hand ? 0 : -1;
  for (;;) {
    const ms = G.tick(S, me);
    if (hand) { M.lever(S, 0, 2); M.tidy(S, 0); M.think(S, 0, 2, true); M.woo(S, 0, 2); }
    for (const m of ms) {
      if (m.type === "sign") G.answerSign(S, m, me, hand ? C.way(S, 0, m.id) : 0);
      else if (m.type === "draft") { if (!hand) G.draftStep(S, m, -1); else if (G.draftStep(S, m, 0) === 0) { let k = "money", v0 = .2; for (const q of m.cards.filter(k => !Object.values(m.took).includes(k))) { const v = C.like(S, 0, q) * (.85 + .3 * rnd()); if (v > v0) { v0 = v; k = q; } } G.draftStep(S, m, 0, k); } }
      else if (m.type === "lot") G.answerLot(S, m, me, hand ? C.bid(S, 0, m) : 0);
      else if (m.type === "law") G.answerLaw(S, m, me, m.think[0] > 0, 0, []);
      else { const f = hand ? W.forecast(S) : null; G.answerWeek(S, m, me, hand ? W.reserveOf(S, 0, f) : 0); }
    }
    if (G.over(S) || S.y >= R.Y1) break;
  }
  const t = G.table(S), lost = G.over(S) === "lost"; return {seed, win: lost ? "" : styles[t[0].c], seat: lost ? -1 : t[0].c, lost, y: S.y, points: [0, 1, 2, 3].map(c => R.points(S, c))};
}
/** The games of the file, in their order: the four characters change seats; then the careful player against rivals of each strength. */
export const four = i => ({seed: i + 1, styles: [0, 1, 2, 3].map(j => WHO[(i + j) % 4])}), alone = (i, level) => ({seed: i + 1, styles: ["you", ...[1, 2, 3].map(j => WHO[1 + (i + j) % 3])], level, hand: true});
const line = d => [d.win, d.lost ? d.y : 0, ...d.points];

if (!isMainThread) parentPort.on("message", l => parentPort.postMessage(l.map(([i, t]) => [i, game(t)])));
else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const n = +process.argv[2] || 1000, k = +process.argv[3] || 300, T = [...Array.from({length: n}, (_, i) => four(i)), ...[0, 1, 2].flatMap(l => Array.from({length: k}, (_, i) => alone(i, l)))], out = []; let next = 0, done = 0;
  await new Promise(ok => { for (let w = 0; w < Math.min(4, os.cpus().length); w++) { const x = new Worker(fileURLToPath(import.meta.url)), give = () => { const l = []; while (l.length < 4 && next < T.length) l.push([next, T[next++]]); if (l.length) x.postMessage(l); else x.terminate(); }; x.on("message", l => { for (const [i, d] of l) { out[i] = d; done++; } if (done === T.length) ok(); give(); }); give(); } });
  const A = out.slice(0, n), share = (l, f) => l.filter(f).length / l.length;
  const o = {about: "Test games of the mode One Denmark, written by tools/game/one-balance.mjs. A row of a game: the character that won (nobody when the CO2 account was empty), the year in which the account was empty (0: never), the points of the four seats.", version: R.VERSION,
    four: {games: n, wins: Object.fromEntries(WHO.map(s => [s, share(A, d => d.win === s)])), lost: share(A, d => d.lost)},
    careful: [0, 1, 2].map(l => { const B = out.slice(n + l * k, n + l * k + k); return {level: l, games: k, wins: share(B, d => d.seat === 0), lost: share(B, d => d.lost)}; }),
    first: {four: A.slice(0, 16).map(line), careful: [0, 1, 2].map(l => out.slice(n + l * k, n + l * k + 5).map(line))}};
  fs.writeFileSync(FILE, JSON.stringify(o, null, 1).replace(/\[\s+([^\[\]{}]*?)\s+\]/g, (m, x) => "[" + x.replace(/\s*\n\s*/g, " ") + "]") + "\n"); console.log(JSON.stringify(o.four), JSON.stringify(o.careful));
}
