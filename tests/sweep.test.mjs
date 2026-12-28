// The slider that can be played (src/sweep.js): the path of its value. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {valueAt} from "../src/sweep.js";
import {UNITS} from "../src/bench/units.js";

const SLIDERS = [   // min, max, step, start: the sliders that can be played on the tool pages
  ...UNITS.flatMap(u => u.groups.flatMap(g => g.inputs)).filter(i => i.play).map(i => [i.min, i.max, i.step, i.def]),
  [Math.log10(2), 3, 0.005, Math.log10(350)],   // outlet pressure of the gas compression, as a logarithm
  [400, 1500, 10, 1000],                         // temperature of the reaction equilibrium
  [0, 15, 0.1, 7]];                              // discount rate of the levelized cost

test("play: one slider of every unit of the bench can be played", () => {
  for (const u of UNITS) assert.equal(u.groups.flatMap(g => g.inputs).filter(i => i.play).length, 1, u.id);
  for (const i of UNITS.flatMap(u => u.groups.flatMap(g => g.inputs)).filter(i => i.play)) assert.ok(!i.opts && !i.when && i.max > i.min && i.step > 0, i.id);
});

test("play: the value begins and ends where the slider stood, and reaches both ends of the range", () => {
  for (const [min, max, step, start] of SLIDERS) {
    const on = x => Math.abs((x - min) / step - Math.round((x - min) / step)) < 1e-6, first = valueAt(min, max, step, start, 0);
    assert.ok(Math.abs(first - start) <= step / 2 + 1e-9, `starts at ${first}, not at ${start}`);
    assert.equal(valueAt(min, max, step, start, 1), first);   // the grid of a slider begins at its lowest value
    let top = -Infinity, low = Infinity, last = first;
    for (let k = 0; k <= 2000; k++) {
      const x = valueAt(min, max, step, start, k / 2000);
      assert.ok(x >= min - 1e-9 && x <= max + 1e-9 && on(x), `${x} is outside the slider ${min} to ${max} in steps of ${step}`);
      assert.ok(Math.abs(x - last) <= Math.max(step, 2 * (max - min) / 2000) + 1e-9, `jump from ${last} to ${x}`);
      top = Math.max(top, x); low = Math.min(low, x); last = x;
    }
    assert.ok(max - top < step && Math.abs(low - min) < 1e-9, `reached ${low} to ${top} of ${min} to ${max}`);
  }
});

test("play: up first, then down, then back up", () => {
  const v = f => valueAt(0, 10, 1, 4, f);   // 6 up, 10 down, 4 up: 20 steps
  assert.deepEqual([0, 0.1, 0.3, 0.5, 0.8, 0.9, 1].map(v), [4, 6, 10, 6, 0, 2, 4]);
  assert.equal(valueAt(0, 10, 1, 25, 0), 10);    // a start outside the range begins at its end
  assert.equal(valueAt(0, 10, 1, 4, 7), 4);      // a share beyond the play stays at its end
});
