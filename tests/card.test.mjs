// Tests of the postcard at the end of the game "Mill to Molecule". Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import {WORLDS} from "../assets/js/game/worlds.js";
import {words} from "../assets/js/game/card.js";
const read = f => JSON.parse(fs.readFileSync(new URL("../assets/data/" + f, import.meta.url), "utf8")), J = read("game-lessons.json"), W = read("game-worlds.json").worlds;
const play = text => { const x = C.split(text); let s = E.start(x.world); for (const t of x.turns) s = E.step(s, C.decodeTurn(s, t, x.version)); return s; };
const past = w => { let s = E.start(w); while (s.t < E.N) s = E.step(s, L.history(s)); return s.deg; };

test("the postcard shows the numbers of the game", () => {
  for (const [text, from] of [[J.full.best.g, 0], [J.late.best.g, 17], ...W.slice(1).map(x => [x.g, 0])]) {
    const w = C.split(text).world, real = past(w), s = play(text), r = E.result(s), t = words({s, real, from});
    assert.equal(t.deg, `${r.deg.toFixed(2)} °C`); assert.ok(t.sub.includes(`${real.toFixed(2)} °C`)); assert.equal(t.sub.includes("in this world"), w > 0);
    assert.deepEqual(t.goals.map(x => x[0]), r.marks); assert.ok(t.goals[0][1].startsWith(`${r.cities} of ${E.A} `)); assert.ok(t.goals[1][1].includes((100 * r.wel).toFixed(1) + "%"));
    const net = +/: (−?[\d.,]+) Mt/.exec(t.goals[2][1])[1].replace("−", "-").replace(",", ""); assert.ok(Math.abs(net - r.net) <= .05 * Math.abs(r.net) + .001, t.goals[2][1]);
    assert.equal(t.world, w ? `World: ${WORLDS[w].name}` : "");
  }
  E.enter(0);
});
test("the postcard says whose choices they are and since when", () => {
  const s = play(J.late.best.g), a = words({s, real: 3, from: 17}), b = words({s, real: 3, from: 0, mine: false});
  assert.equal(a.title, "My Denmark, 2050"); assert.equal(a.from, "The real Denmark until 2019, then my choices"); assert.equal(b.title, "Denmark, 2050"); assert.equal(b.from, "Played from 1850 on");
});
