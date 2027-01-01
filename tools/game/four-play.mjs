// The computer plays the main game (assets/js/game/four): one game to its end, and many at the same time on all cores. four-balance.mjs counts whole games with it, four-games.mjs the short games and the worlds.
// Every game has a seed, so each of them can be played again.
import {Worker, isMainThread, parentPort} from "node:worker_threads"; import fs from "node:fs"; import os from "node:os"; import {createHash} from "node:crypto"; import {fileURLToPath} from "node:url";
import {createFour} from "../../assets/js/game/four/live.js"; import {mind} from "../../assets/js/game/four/minds.js"; import {places} from "../../assets/js/game/four/games.js"; import {WHO} from "../../assets/js/game/four/rules.js"; import {era} from "../../assets/js/game/state.js"; import * as contest from "../../assets/js/game/four/contest.js"; import * as machine from "../../assets/js/game/four/machine.js"; import * as week from "../../assets/js/game/four/week.js"; import * as flood from "../../assets/js/game/four/flood.js"; import {wish} from "../../assets/js/game/four/chest.js";

const dice = s => { s = (s * 48271 + 7) % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
/** Where the four companies begin: the player in any town but the island of Bornholm, the three rivals in the large towns that are left, as the page does it. */
export const homes = seed => { const rnd = dice(seed * 7919), mine = Math.floor(rnd() * 12), rest = [11, 4, 8, 0].filter(a => a !== mine).slice(0, 3), l = [mine]; while (rest.length) l.push(rest.splice(Math.floor(rnd() * rest.length), 1)[0]); return l; };
/** One game to the end. how: "four": the computer leads all four companies with the same strength; "careful": it leads the company of the player as well as it can, in a short game also towards the two goals; "careless": it leads that company badly and only every second year, does nothing in the hardest weeks and the storm floods, and promises nothing in the letters.
 *  age: a short game of that age (games.js), without it the whole game; world: one of the fourteen worlds. In a short game the computer leads all four companies alike until its first year. */
const idle = {...week, whole: (L, y, level) => L.early ? week.whole(L, y, level) : week.whole(L, y, level, {reserve: 0, orders: []})}, dry = {...flood, whole: (L, id, skill) => L.early ? flood.whole(L, id, skill) : flood.whole(L, id, skill, false)};
export function game({seed, level = 1, how = "four", age = -1, world = 0}) {
  const own = how === "careful" ? 2 : how === "careless" ? 0 : level, short = age >= 0, o = {seed, level, homes: homes(seed), era, auto: true, contest, machine, week: how === "careless" ? idle : week, flood: how === "careless" ? dry : flood, skill: [short ? level : own, level, level, level], word: (api, c) => how === "careless" && !api.early ? -1 : wish(api, c), minds: (api, c) => { if (c || how === "four" || api.early) mind(api, c); else if (how === "careful") mind(api, 0, 2, "you"); else if (api.rnd() < .5) mind(api, 0, 0, "you"); }};
  if (world) o.world = world; if (short) o.game = age;
  const L = createFour(o); while (L.early) L.tick(5); o.skill[0] = own; while (L.t < 20 && !(short && L.Z.game.done)) L.tick(short ? 1 : 10);
  const p = L.co.map(x => x.points), h = L.co.map(x => x.acc.homes), lost = L.Z.over ? Math.floor(L.Z.over) : 0, t = short ? places(L) : [0, 1, 2, 3].sort((a, b) => p[b] - p[a] || h[b] - h[a]);
  return {seed, win: lost ? "" : WHO[t[0]], lost, points: p, deg: +L.S.deg.toFixed(2), broke: L.co.map(x => x.broke || 0), ...(short ? {got: L.Z.game.got.map(x => +(x > 0))} : {})};
}
/** The files that the rules are made of, and a key over their text. */
const PARTS = [..."rules live ways market council chem minds contest machine week flood chest games".split(" ").map(f => "four/" + f), ..."race react-data rules market mol-start".split(" ").map(f => "one/" + f), ..."data engine plasma worlds policy land live moments storms flood".split(" ")];
export const key = () => { const h = createHash("sha1"); for (const f of PARTS) h.update(f + "\n" + fs.readFileSync(new URL(`../../assets/js/game/${f}.js`, import.meta.url), "utf8")); return h.digest("hex").slice(0, 12); };
/** Plays the games T[i] for all i of todo on all cores and gives a list with the results in their places. */
export const play = (T, todo = T.map((_, i) => i), out = []) => new Promise((ok, no) => { let next = 0, done = 0; if (!todo.length) return ok(out);
  for (let w = 0; w < Math.min(4, os.cpus().length); w++) { const x = new Worker(fileURLToPath(import.meta.url)), give = () => { if (next < todo.length) { const i = todo[next++]; x.postMessage([i, T[i]]); } else x.terminate(); }; x.on("message", ([i, d]) => { out[i] = d; if (++done === todo.length) ok(out); give(); }); x.on("error", no); give(); } });
export const share = (l, f) => +(l.filter(f).length / l.length).toFixed(4);
/** JSON with short lists in one line. */
export const pretty = o => JSON.stringify(o, null, 1).replace(/\[\s+([^\[\]{}]*?)\s+\]/g, (m, x) => "[" + x.replace(/\s*\n\s*/g, " ") + "]") + "\n";
if (!isMainThread && parentPort) parentPort.on("message", ([i, t]) => parentPort.postMessage([i, game(t)]));
