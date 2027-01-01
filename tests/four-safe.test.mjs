// Nothing is lost on the way: two events of the same moment, a window that the browser closes, a saved game that another one follows, and an advice that names what is really missing.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {createFour} from "../assets/js/game/four/live.js";
import * as V from "../assets/js/game/four/advice.js";
import * as Y from "../assets/js/game/four/say.js";
import {RULE} from "../assets/js/game/four/rules.js";
const ROOT = new URL("../", import.meta.url).pathname, read = f => fs.readFileSync(ROOT + "assets/js/game/four/" + f, "utf8"), main = read("main.js"), sheets = read("sheets.js");

test("events of the same moment wait for each other, and none is lost", () => {
  const first = JSON.parse(main.match(/const FIRST=(\[[\d,]+\]);/)[1]), called = new Set([...main.matchAll(/call\((\d)\)/g)].map(m => +m[1]));
  assert.deepEqual([...first].sort(), [1, 2, 3, 4, 5, 6, 7, 8, 9]); assert.ok(first.indexOf(4) < first.indexOf(2) && first.indexOf(2) < first.indexOf(1), "the end comes before the council, and saving comes last"); for (const c of called) assert.ok(first.includes(c), "" + c);
  for (const c of [1, 2, 3, 4, 5, 6, 7, 8, 9]) assert.ok(called.has(c), "nobody calls " + c); assert.doesNotMatch(main, /[ ,;{]busy=\d/, "one number for all events let the last one wipe out the others");
});

test("a window that waits for an answer comes back when the browser closes it, and a button does not count the tap before it", () => {
  const lock = sheets.match(/LOCK=\[([^\]]*)\]/)[1], asks = sheets.match(/ASKS=\[([^\]]*)\]/)[1]; for (const k of ["letter", "council", "contest", "patent", "made", "week", "weekend", "calm"]) { assert.ok(lock.includes(`"${k}"`) || k === "made" && /kind==="made"&&/.test(sheets), "locked: " + k); assert.ok(asks.includes(`"${k}"`), "asks: " + k); }
  assert.match(sheets, /isTrusted/); assert.match(main, /now-stuck>2500/, "and if all else fails the page opens the question again");
});

test("a new game puts the one before it aside, and a finished game keeps its result", () => {
  assert.match(main, /OLD="game-four-old"/); assert.match(main, /play\(\)\{aside\(\);begin\(\)\}/); assert.match(main, /go\(\)\{aside\(\);begin\(/); assert.match(main, /s\.id===X\.id&&s\.n>X\.n/, "an older window does not write over a newer one"); assert.match(sheets, /See the result/);
});

test("when power is missing, the advice does not ask for more electrolysers", () => {
  const L = createFour({seed: 4, auto: true, level: 1}); let low = 0, h2 = 0, seen = 0;
  for (let y = 2030; y <= 2050; y += 2) { while (L.year < y && !L.Z.over) L.tick(.05); if (L.year < y) break; const m = V.molecules(L), h = V.hours(L); seen++; assert.ok(h >= 0 && h <= 8784, h); if (m.lack === "power") { low++; assert.ok(h < 1500); } if (m.lack === "h2") { h2++; assert.ok(h >= 1500); } }
  assert.ok(seen > 3, "years looked at: " + seen); assert.match(Y.MISS.power, /More wind and sun/); assert.match(Y.TEACH.owners, new RegExp(Math.round(100 * RULE.owners) + "%")); assert.match(Y.TEACH.owners, new RegExp(String(RULE.purse)));
});
