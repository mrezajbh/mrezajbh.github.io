// "How it works" in the main game (four/explain.js): every card of the shelf, every technology of the library and every machine opens an entry that the technology book has, in each language.
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
import {entryOf, techOf, MACHINE, sign, more} from "../assets/js/game/four/explain.js";
import {KINDS, TECH, REQ} from "../assets/js/game/engine.js";
import {MACHINES} from "../assets/js/game/four/machine.js";
import {LAB, NAME, PLANT} from "../assets/js/game/how.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), read = f => fs.readFileSync(path.join(root, f), "utf8");
const BOOK = Object.fromEntries(["", "da/", "ar/"].map(d => [d, new Map([...read(d + "game-book.html").matchAll(/<article class="bk" id="([a-z0-9]+)"[\s\S]*?<\/article>/g)].map(m => [m[1], m[0]]))]));
const there = (id, what) => { assert.ok(id, what + " has an entry"); for (const d in BOOK) assert.ok(BOOK[d].has(id), `${what}: "${id}" stands in ${d}game-book.html`); };

test("how it works: every station, every way of a town and every line opens an entry of the book", () => {
  KINDS.forEach((k, v) => there(entryOf({k: "n", v}), k));
  for (const k of ["h", "w", "r", "i", "f"]) for (let v = 1; v < REQ[k].length; v++) there(entryOf({k, v}), k + v);
  there(entryOf({k: "link", i: 0}), "a line");
  // what has nothing to explain gets no button
  for (const k of ["dist", "join", "woo", "land"]) { assert.equal(entryOf({k, v: 0}), "", k); assert.equal(sign({k, v: 0}), "", k); }
  assert.match(sign({k: "n", v: KINDS.indexOf("wind")}), /data-do="how" data-v="wind"[^>]*aria-label="How it works"/);
});

test("how it works: every technology of the library opens an entry of the book", () => TECH.forEach((t, i) => there(techOf(i), t[0])));

test("how it works: every machine opens the entry that leads to its own experiment", () => {
  assert.deepEqual(Object.keys(MACHINE).sort(), MACHINES.map(m => m[0]).sort());
  for (const [id, , kinds] of MACHINES) {
    there(MACHINE[id], id); assert.match(more(MACHINE[id]), new RegExp(`data-v="${MACHINE[id]}"`));
    assert.equal(LAB[MACHINE[id]], id, id + ": the entry belongs to this experiment");
    for (const d in BOOK) assert.match(BOOK[d].get(MACHINE[id]), new RegExp(`data-lab="${id}"`), d + id);
    for (const k of kinds) assert.ok(NAME[PLANT[k]], k);
  }
});

test("how it works: an experiment that an entry offers is one of the laboratory", () => {
  for (const d in BOOK) for (const [id, text] of BOOK[d]) for (const [, x] of text.matchAll(/data-lab="([a-z]+)"/g)) assert.equal(LAB[id], x, d + id);
});
