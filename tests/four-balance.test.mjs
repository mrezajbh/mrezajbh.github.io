// The numbers on the fairness of the main game (tests/data/four-balance.json, written by tools/game/four-balance.mjs): a key over the files of the rules stands in it, so a change of the rules that is not followed by a new count is found.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {game, four, line, homes, key, FILE} from "../tools/game/four-balance.mjs";
import {VERSION, WHO, RULE} from "../assets/js/game/four/rules.js";

const B = JSON.parse(fs.readFileSync(FILE, "utf8"));

test("the count belongs to the rules of today", () => {
  assert.equal(B.version, VERSION);
  assert.equal(B.key, key(), "a file of the rules has changed: count again with tools/game/four-balance.mjs, or run it with the word same if no game changes");
});

test("nothing is thrown by dice while a game runs: the same game comes out twice", () => {
  const a = line(game(four(0))), b = line(game(four(0)));
  assert.deepEqual(a, b); assert.ok(a[1] || WHO.includes(a[0])); assert.equal(a.length, 6);
});

test("nobody is favoured, the warming is a danger and no fate, and care pays at every strength", () => {
  const w = WHO.map(s => B.four.wins[s]), sum = w.reduce((a, b) => a + b);
  assert.ok(B.four.games >= 600); assert.ok(Math.abs(sum + B.four.lost - 1) < 2e-3, "a game has one winner or none");
  assert.ok(Math.min(...w) >= .15 && Math.max(...w) <= .35, w.join(" ")); assert.ok(B.four.lost >= .05 && B.four.lost <= .2, "lost: " + B.four.lost);
  B.careful.forEach((x, l) => { assert.equal(x.level, l); assert.ok(x.games >= 100); assert.ok(x.wins > B.careless[l].wins + .05, `strength ${l}: ${x.wins} against ${B.careless[l].wins}`); });
  assert.ok(B.careful[0].wins > B.careful[1].wins && B.careful[1].wins > B.careful[2].wins, "calm rivals are easier than strong ones"); assert.equal(RULE.limit.length, 3);
});

test("the player's first town is never the island, and no two companies begin in the same town", () => {
  for (let s = 1; s < 60; s++) { const h = homes(s); assert.equal(new Set(h).size, 4); assert.ok(h[0] !== 12 && h.every(a => a >= 0 && a < 13)); }
});
