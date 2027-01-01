#!/usr/bin/env node
// Reads the finished main games that players gave, checks each of them, and writes what can be learned from them to assets/data/main-game-players.json.
// Runs once a day on GitHub (.github/workflows/game-lessons.yml), after learn.mjs, which does the same for the classic game. The pages read only this file, never the database.
//   node tools/game/four-players.mjs                    read the database and write the file, if anything changed
//   node tools/game/four-players.mjs --csv games.csv    also write every game as a row of a table, to train other models on
//   node tools/game/four-players.mjs --file games.txt   take the games from a file, one text in each line, and print the result
// A main game cannot be played again from its text, because the rivals think while the clock runs. So each text is checked against the rules of the game: what cannot happen there is refused, and so is a text whose habits do not belong to its orders.
import fs from "node:fs"; import {pathToFileURL} from "node:url"; import {read as base, TEST} from "./learn.mjs"; import {middle, surface, r2, best, SEEN} from "./four-learn.mjs"; import {HABITS} from "../../assets/js/game/four/habits.js"; import {read} from "../../assets/js/game/four/record.js"; import {RULE, VERSION} from "../../assets/js/game/four/rules.js"; import {KINDS} from "../../assets/js/game/engine.js"; import {WORLDS} from "../../assets/js/game/worlds.js";

const FILE = new URL("../../assets/data/main-game-players.json", import.meta.url), EXP = new URL("../../assets/data/main-game-habits.json", import.meta.url);
/** Games of the main game stand in the same collection as those of the classic one; the version in front of them is a hundred higher. */
export const MAIN = 100, mine = v => v > MAIN && v < TEST;
// how many games it takes until something is said about the habits of the players, and until a model learns from them alone: with fewer the numbers would only be chance
export const ENOUGH = {habits: 40, model: 400};
const sum = l => l.reduce((a, b) => a + b, 0), rd = (x, d = 3) => +x.toFixed(d), K = HABITS.map(h => h[0]);

/** Why a text is no game that somebody played to its end, or nothing. v: the number that stands beside the text. */
export function wrong(g, v) {
  const r = read(g); if (!r) return "form"; if (v !== undefined && v !== MAIN + r.version) return "version"; if (r.version < 7 || r.version > VERSION) return "version"; if (r.level > 2 || r.home > 11 || !WORLDS[r.world] || r.place > 4) return "begin"; if (r.game !== -1) return "short";
  const lost = r.place === 0, R = r.rows; if (lost ? r.year < 1900 || r.year > 2050 : r.year !== 2050) return "end"; if (R.length < (lost ? 5 : 20)) return "rows";
  for (let i = 0; i < R.length; i++) { const x = R[i]; if (sum(x.homes) > 1.003 || x.y > 2050 || x.deg > 9) return "rows"; if (i && (x.y <= R[i - 1].y || x.points.some((p, c) => p < R[i - 1].points[c]))) return "rows"; }
  if (sum(r.homes) > 1.003 || R[R.length - 1].points.some((p, c) => p > r.points[c])) return "points"; if (!lost && r.place !== 1 + [1, 2, 3].filter(c => r.points[c] > r.points[0] || (r.points[c] === r.points[0] && r.homes[c] > r.homes[0] + 5e-4)).length) { if (![1, 2, 3].some(c => r.points[c] === r.points[0] && Math.abs(r.homes[c] - r.homes[0]) <= 1e-3)) return "place"; }
  if (!r.orders.length) return "orders"; let y = 1850; for (const o of r.orders) { if (o.y < y || o.y > r.year + .05 || !o.k || o.a > 12 || (o.k === "n" && o.v >= KINDS.length)) return "orders"; y = o.y; }
  const n = f => r.orders.filter(f).length, d = k => r.did[K.indexOf(k)], works = ["electro", "soec", "split", "ammonia", "efuel"].map(k => KINDS.indexOf(k)), takes = ["capture", "dac", "forest", "wet"].map(k => KINDS.indexOf(k));
  if (Math.abs(n(o => o.k === "woo") - d("campaigns")) > .02 || Math.abs(n(o => o.k === "dist") - d("districts")) > .02 || Math.abs(n(o => ["h", "w", "r", "i", "f"].includes(o.k)) - d("ways")) > .02 || Math.abs(n(o => o.k === "n" && works.includes(o.v)) - d("molecules")) > .02 || Math.abs(n(o => o.k === "n" && takes.includes(o.v)) - d("catch")) > .02) return "habits";
  return "";
}
/** All the sums. list: {id, v, g}. E: the experiment of the computer (main-game-habits.json), for the scale on which the habits of the players are read. */
export function study(list, E) {
  const seen = new Set(), games = [], why = {}; let doubles = 0, team = 0; const no = w => { why[w] = (why[w] || 0) + 1; };
  for (const {id, v, g} of list) { const w = wrong(g, v); if (w) { no(w); continue; } if (seen.has(g)) { doubles++; continue; } seen.add(g); const r = read(g); if (2 * r.team > r.year - 1850) { team++; continue; } games.push({id, g, ...r}); }
  const G = games.filter(x => !x.world), first = x => +(x.place === 1), pc = l => l.length ? rd(sum(l) / l.length) : null, about = l => ({games: l.length, first: l.filter(first).length, hot: l.filter(x => !x.place).length, deg: pc(l.map(x => x.deg)), points: pc(l.map(x => x.points[0]))});
  const R = {v: VERSION, games: games.length, refused: sum(Object.values(why)), why, doubles, team, worlds: WORLDS.map((_, w) => games.filter(x => x.world === w).length), levels: [0, 1, 2].map(l => about(G.filter(x => x.level === l))), best: G.filter(first).sort((a, b) => a.deg - b.deg).slice(0, 5).map(x => ({level: x.level, points: x.points, homes: rd(x.homes[0]), deg: x.deg, home: x.home})), habits: null, model: null};
  // where the players stand on the scale of each habit: the group of the experiment (0 very little to 4 very much) that is nearest to what they did
  const at = (h, v) => h.did.reduce((b, x, i) => Math.abs(x - v) < Math.abs(h.did[b] - v) ? i : b, 0);
  if (G.length >= ENOUGH.habits) R.habits = E.habits.map((h, j) => { const l = G.map(x => [at(h, x.did[j]), first(x)]), w = G.filter(first).map(x => x.did[j]), o = G.filter(x => !first(x)).map(x => x.did[j]), q = w.length > 4 && o.length > 4 ? [middle(w), middle(o)] : null; return {id: h.id, groups: [0, 1, 2, 3, 4].map(g => [l.filter(x => x[0] === g).length, sum(l.filter(x => x[0] === g).map(x => x[1]))]), won: q && rd(q[0][0]), lost: q && rd(q[1][0]), clear: !!q && Math.abs(q[0][0] - q[1][0]) > Math.hypot(q[0][1], q[1][1]) + 1e-6}; });
  // a model of their own: how far ahead of the best rival, from the rank of each habit among the players (0 to 1, the same for equal numbers), learnt from three of four games and tried on the fourth. A habit that hardly differs from player to player stays out
  const S = G.filter(x => x.level === 1), n = S.length;
  if (n >= ENOUGH.model) {
    const rank = K.map((_, j) => { const v = S.map(x => x.did[j]), under = new Map(), many = new Map(); for (const x of v) many.set(x, (many.get(x) || 0) + 1); let c = 0; for (const x of [...many.keys()].sort((a, b) => a - b)) { under.set(x, c); c += many.get(x); } return v.map(x => (under.get(x) + many.get(x) / 2) / n); }), uses = rank.map((r, j) => j).filter(j => sum(rank[j].map(x => (x - .5) ** 2)) / n > 1 / 48), U = S.map((_, i) => uses.map(j => rank[j][i])), y = S.map(x => x.points[0] - Math.max(...x.points.slice(1))), old = l => l.filter((_, i) => SEEN(i)), fresh = l => l.filter((_, i) => !SEEN(i));
    R.model = {train: old(U).length, test: fresh(U).length, r2: rd(r2(surface(old(U), old(y)), fresh(U), fresh(y))), uses: uses.map(j => K[j]), best: best(surface(U, y), U.slice(0, 200)).u};
  }
  return {R, games};
}
export const table = games => [["id", "version", "rivals", "world", "home", "year", "place", "deg", "years_led_by_the_team", ...["you", "engineer", "treasurer", "forester"].flatMap(c => [`points_${c}`, `homes_${c}`]), ...K].join(","), ...games.map(x => [x.id, x.version, x.level, x.world, x.home, x.year, x.place, x.deg, x.team, ...x.points.flatMap((p, c) => [p, x.homes[c]]), ...x.did].join(","))].join("\n") + "\n";

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const arg = k => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; }, file = arg("--file"), E = JSON.parse(fs.readFileSync(EXP, "utf8")), {R, games} = study(file ? fs.readFileSync(file, "utf8").split("\n").filter(Boolean).map((g, i) => ({id: String(i), g})) : await base(new Date(), mine), E);
  if (arg("--csv")) fs.writeFileSync(arg("--csv"), table(games));
  if (file) console.log(JSON.stringify(R));
  else {
    let old = null; try { old = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) {}
    const same = old && JSON.stringify({...old, made: 0}) === JSON.stringify({made: 0, ...R}); if (!same) fs.writeFileSync(FILE, JSON.stringify({made: new Date().toISOString().slice(0, 10), ...R}) + "\n");
    console.log(`${R.games} games (${R.refused} refused ${JSON.stringify(R.why)}, ${R.doubles} doubles, ${R.team} led by the team for the most part): ${same ? "nothing new" : "file written"}`);
  }
}
