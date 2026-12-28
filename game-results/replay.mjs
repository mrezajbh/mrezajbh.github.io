// Node 22, no dependencies. Run from the repository root.
// node game-results/replay.mjs > rebuilt/masks.csv
// node game-results/replay.mjs --summary > rebuilt/summary.json
// Only the two public computer-plan catalogues are read. Mask 0 has no shock.
// Counts cover a factorial design, not a probability distribution.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VERSION, split, decodeTurn } from "../assets/js/game/code.js";
import { N, start, step, result } from "../assets/js/game/engine.js";
import { WORLDS } from "../assets/js/game/worlds.js";
import { EVENTS, YEARS, mix, sum } from "../assets/js/game/trials.js";

const args = process.argv.slice(2);
assert(!args.length || (args.length === 1 && args[0] === "--summary"), "Expected [--summary]");
const summary = args.length === 1;
const read = file => JSON.parse(readFileSync(new URL("../assets/data/" + file, import.meta.url), "utf8"));
const early = read("game-worlds.json"), late = read("game-robust.json");
const ids = WORLDS.map(w => w.id);
assert.equal(early.v, VERSION);
assert.equal(late.v, VERSION);
assert.deepEqual(early.worlds.map(w => w.id), ids);
assert.deepEqual([...late.ids, ...late.later.ids], ids);
assert.equal(ids.length, 14);
assert.equal(YEARS, 256);
const entries = {early:early.worlds, late:[...late.late.worlds, ...late.later.worlds]};
const events = EVENTS.map(({id, name}, i) => ({id, name, bit:1 << i}));
const fields = ["world","plan","mask","hold","goal_towns","goal_living","goal_net","goal_warming",
  "goals","minimum_coverage","living_ratio","net_mt_per_year","warming_c"];

function replay(entry, index, plan) {
  const x = split(entry.g), world = ids[index];
  assert.equal(x.world, index);
  assert.equal(x.turns.length, N);
  let before, choice, end = start(index);
  for (const turn of x.turns) {
    before = end;
    choice = decodeTurn(before, turn, x.version);
    end = step(before, choice);
  }
  const original = result(end);
  assert.equal(original.cities, entry.towns);
  assert(Math.abs(original.deg - entry.deg) < 0.0006 && Math.abs(original.net - entry.net) < 0.006);
  const runs = [];
  for (let mask = 0; mask < YEARS; mask++) {
    // Same final turn, build quantities and shock settings as trials.year().
    // Retain the complete state so we can independently rescore all four goals.
    const shocked = step(before, choice, {...mix(mask), built:end.built});
    const service = sum(shocked.last), score = result(shocked);
    const [goal_towns, goal_living, goal_net, goal_warming] = score.marks.map(Number);
    assert([service.low, score.wel, score.net, score.deg].every(Number.isFinite));
    assert.equal(service.holds, service.low > 0.995);
    assert.equal(score.net, service.net);
    if (!mask) assert.deepEqual(score.marks, original.marks);
    runs.push({world, plan, mask, hold:Number(service.holds),
      goal_towns, goal_living, goal_net, goal_warming, goals:score.stars,
      minimum_coverage:service.low, living_ratio:score.wel,
      net_mt_per_year:score.net, warming_c:score.deg});
  }
  return runs;
}

function counts(runs) {
  const count = test => runs.filter(test).length;
  return {masks:runs.length, hold:count(r => r.hold), towns:count(r => r.goal_towns),
    living:count(r => r.goal_living), net:count(r => r.goal_net), warming:count(r => r.goal_warming),
    all_four:count(r => r.goals === 4), hold_and_all_four:count(r => r.hold && r.goals === 4),
    hold_and_net:count(r => r.hold && r.goal_net)};
}

// A matched pair differs in just one bit. Other switches, plan and world stay fixed.
function toggles(blocks) {
  return events.map(({id, bit}) => {
    let pairs = 0, pass_to_fail = 0, fail_to_pass = 0, pass_off = 0, pass_on = 0;
    for (const runs of blocks) for (const r of runs) {
      if (r.mask & bit) continue;
      const on = runs[r.mask | bit];
      pairs++;
      pass_off += r.hold;
      pass_on += on.hold;
      if (r.hold && !on.hold) pass_to_fail++;
      if (!r.hold && on.hold) fail_to_pass++;
    }
    assert.equal(pass_on - pass_off, fail_to_pass - pass_to_fail);
    return {id, pairs, pass_off, pass_on, pass_to_fail, fail_to_pass};
  });
}

const plans = [], groups = {};
if (!summary) console.log(fields.join(","));
for (const [plan, list] of Object.entries(entries)) {
  assert.equal(list.length, ids.length);
  const blocks = list.map((entry, i) => {
    const runs = replay(entry, i, plan), record = counts(runs);
    if (entry.holds != null) assert.equal(record.hold, entry.holds);
    if (!summary) for (const r of runs) console.log(fields.map(k => r[k]).join(","));
    plans.push({world:ids[i], plan, ...record, baseline_hold:runs[0].hold,
      baseline_goals:runs[0].goals, minimum_coverage:Math.min(...runs.map(r => r.minimum_coverage)),
      single_failures:events.filter(e => !runs[e.bit].hold).map(e => e.id)});
    return runs;
  });
  groups[plan] = {...counts(blocks.flat()), toggles:toggles(blocks)};
}
if (summary) console.log(JSON.stringify({version:VERSION, events, plans, groups}, null, 2));
