// The numbers of the page on the balance of "One Denmark" (tests/data/one-balance.json, written by tools/game/one-balance.mjs):
// the first games are played again, so a change of the rules that is not followed by a new count is found. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {game, four, alone, WHO, FILE} from "../tools/game/one-balance.mjs";
import {VERSION, RULE} from "../assets/js/game/one/rules.js";

const B = JSON.parse(fs.readFileSync(FILE, "utf8")), row = d => [d.win, d.lost ? d.y : 0, ...d.points];

test("the first test games of the balance file come out the same again", () => {
  assert.equal(B.version, VERSION);
  B.first.four.slice(0, 6).forEach((r, i) => assert.deepEqual(row(game(four(i))), r, "game " + (i + 1)));
  B.first.careful.forEach((l, level) => l.slice(0, 2).forEach((r, i) => assert.deepEqual(row(game(alone(i, level))), r, `strength ${level}, game ${i + 1}`)));
});

test("nobody is favoured: each character wins about as often as the others, and calm rivals are weaker than strong ones", () => {
  const w = WHO.map(s => B.four.wins[s]), sum = w.reduce((a, b) => a + b);
  assert.ok(Math.abs(sum + B.four.lost - 1) < 1e-9, "a game has one winner or none"); assert.ok(B.four.games >= 1000);
  assert.ok(Math.max(...w) < 2 * Math.min(...w), w.join(" ")); assert.ok(B.four.lost > .02 && B.four.lost < .35, "the CO2 account is a danger and no fate");
  const c = B.careful.map(x => x.wins); assert.ok(c[0] > c[1] + .1 && c[1] > c[2] + .1, c.join(" ")); assert.deepEqual(RULE.limits.length, 3);
});
