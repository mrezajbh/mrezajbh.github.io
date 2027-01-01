// The computer plays the main game (assets/js/game/four/play.js): many games at the same time on all cores. four-balance.mjs counts whole games with it, four-games.mjs the short games and the worlds.
// Every game has a seed, so each of them can be played again.
import {Worker, isMainThread, parentPort} from "node:worker_threads"; import fs from "node:fs"; import os from "node:os"; import {createHash} from "node:crypto"; import {fileURLToPath} from "node:url";
import {game, homes} from "../../assets/js/game/four/play.js"; export {game, homes};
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
