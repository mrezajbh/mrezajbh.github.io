// Tests of the power market of the mode "One Denmark" (assets/js/game/one/market.js). Run with: npm test
// The small cases have answers that follow from arithmetic; the reason stands beside each. The large ones are proved by duality:
// whatever prices one names, the bill of the country can never be smaller than what they add up to (weak duality of linear programs), so if the
// market's own prices add up to exactly the bill that it paid, no other way of running the stations is cheaper.
// If HIGHS holds the path of the module "highs" (npm, MIT licence), the same 200 markets are also given to that solver.
import test from "node:test";
import assert from "node:assert/strict";
import {market} from "../assets/js/game/one/market.js";

const HOP = .01, near = (a, b, e = 1e-6, m = "") => assert.ok(Math.abs(a - b) <= e, `${m} ${a} is not ${b}`), sum = l => l.reduce((a, b) => a + b, 0);
// offers without numbers get their place in the list as number
const run = (of, need, links = [], lost = 1000) => market(of.map(l => l.map((o, i) => [...o, i])), need, links, lost);

test("one region: the cheapest stations run first and the last one sets the price", () => {
  const m = run([[[10, 5], [20, 5], [30, 5]]], [7]);
  assert.deepEqual([...m.used[0]], [5, 2, 0]);                       // 5 at 10 €, the missing 2 at 20 €
  near(m.price[0], 20); near(m.miss[0], 0);
  near(run([[[10, 5], [20, 5]]], [5]).price[0], 20);                 // the price is that of the next MW: the first station is just full
});
test("too little power: what is missing is missing, at the price of power that nobody can deliver", () => {
  const m = run([[[10, 5], [20, 5]]], [12], [], 300);
  near(m.miss[0], 2); near(m.price[0], 300); near(sum([...m.used[0]]), 10);
});
test("a line that is wide enough makes one market of two regions", () => {
  const m = run([[[10, 10]], [[50, 10]]], [4, 4], [[0, 1, 10]]);
  near(m.used[0][0], 8); near(m.used[1][0], 0); near(m.flow[0], 4);  // 10 € is cheaper than 50 € for all 8 MW
  near(m.price[0], 10); near(m.price[1], 10 + HOP);                  // and the line itself takes a hundredth of a euro
});
test("a line that is too thin: two prices, and the difference is worth the line's own limit", () => {
  const m = run([[[10, 10]], [[50, 10]]], [4, 4], [[0, 1, 3]]);
  near(m.used[0][0], 7); near(m.used[1][0], 1); near(m.flow[0], 3); near(m.price[0], 10); near(m.price[1], 50);
  const back = run([[[50, 10]], [[10, 10]]], [4, 4], [[0, 1, 3]]);   // the same country, seen from the other side
  near(back.flow[0], -3); near(back.price[0], 50); near(back.price[1], 10);
});
test("without a line nobody helps, with a line of no width neither", () => {
  for (const links of [[], [[0, 1, 0]]]) { const m = run([[[10, 10]], []], [4, 4], links, 200); near(m.miss[1], 4); near(m.price[1], 200); near(m.used[0][0], 4); }
});
test("a ring: power takes the short way first and the long way for the rest", () => {
  const m = run([[[10, 9]], [], [[99, 9]]], [0, 0, 5], [[0, 2, 2], [0, 1, 2], [1, 2, 2]]);
  near(m.flow[0], 2); near(m.flow[1], 2); near(m.flow[2], 2);        // 2 straight, 2 round the corner; the fifth MW has no way left
  near(m.used[0][0], 4); near(m.used[2][0], 1); near(m.price[2], 99);
});
test("through a middle region: its own dear station rests", () => {
  const m = run([[[5, 20]], [[40, 5]], []], [1, 5, 5], [[0, 1, 12], [1, 2, 6]]);
  near(m.used[0][0], 11); near(m.used[1][0], 0); near(m.flow[0], 10); near(m.flow[1], 5); near(m.price[2], 5 + 2 * HOP);
});

// markets of the size of the game, made with the rule x -> 16807 x mod (2^31 - 1), so that everybody gets the same
const some = seed => { let s = seed * 48271 % 2147483647 || 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) r();
  const n = 13, of = Array.from({length: n}, () => Array.from({length: Math.floor(r() * 7)}, () => [Math.round(r() * 1500) / 10, 5 + r() * 200]).sort((a, b) => a[0] - b[0]));
  const need = Array.from({length: n}, () => r() * 350), links = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (r() < .22) links.push([a, b, r() < .1 ? 0 : r() * 150]);
  return {of, need, links, lost: 400}; };
const paid = (x, m) => sum(x.of.map((l, a) => sum(l.map((o, i) => o[0] * m.used[a][i])))) + x.lost * sum([...m.miss]) + HOP * sum([...m.flow].map(Math.abs));

test("200 markets of the size of the game: books of power close, and the prices prove that no cheaper way exists", () => {
  for (let s = 1; s <= 200; s++) {
    const x = some(s), m = run(x.of, x.need, x.links, x.lost), P = m.price, got = x.need.map((_, a) => sum([...m.used[a]]) + m.miss[a]);
    x.links.forEach(([a, b, c], i) => { assert.ok(Math.abs(m.flow[i]) <= c + 1e-6); got[a] -= m.flow[i]; got[b] += m.flow[i]; });
    x.need.forEach((q, a) => near(got[a], q, 1e-5, `market ${s}, region ${a}: power`));
    x.of.forEach((l, a) => l.forEach((o, i) => assert.ok(m.used[a][i] >= -1e-9 && m.used[a][i] <= o[1] + 1e-6)));
    // the bill that these prices prove: need at its price, less what full stations and full lines earn
    const proved = sum(x.need.map((q, a) => q * Math.min(P[a], x.lost))) - sum(x.of.map((l, a) => sum(l.map(o => o[1] * Math.max(0, P[a] - o[0]))))) - sum(x.links.map(([a, b, c]) => c * Math.max(0, Math.abs(P[a] - P[b]) - HOP))), bill = paid(x, m);
    // the market does not count the hundredth of a euro back when it turns a line round: the bill may be too high by that, and never by more
    assert.ok(bill - proved > -1e-6 * bill && bill - proved <= 2 * HOP * sum([...m.flow].map(Math.abs)) + 1e-6 * bill, `market ${s}: ${bill} is paid, ${proved} is proved`);
  }
});

test("the solver HiGHS finds the same bills", {skip: !process.env.HIGHS && "set HIGHS to the path of the module to compare"}, async () => {
  const H = await (await import(process.env.HIGHS)).default(); let most = 0;
  for (let s = 1; s <= 200; s++) {
    const x = some(s), m = run(x.of, x.need, x.links, x.lost), bill = paid(x, m), cost = [], rows = x.need.map((q, a) => [`m${a}`]), bounds = [], f = v => v.toFixed(9);
    x.of.forEach((l, a) => l.forEach((o, i) => { cost.push(`${f(o[0])} u${a}_${i}`); rows[a].push(`u${a}_${i}`); bounds.push(`0 <= u${a}_${i} <= ${f(o[1])}`); }));
    x.need.forEach((q, a) => cost.push(`${x.lost} m${a}`)); x.links.forEach(([a, b, c], i) => { cost.push(`${HOP} p${i}`, `${HOP} n${i}`); rows[b].push(`p${i} - n${i}`); rows[a].push(`n${i} - p${i}`); bounds.push(`0 <= p${i} <= ${f(c)}`, `0 <= n${i} <= ${f(c)}`); });
    const r = H.solve(`Minimize\n o: ${cost.join(" + ")}\nSubject To\n${rows.map((l, a) => ` r${a}: ${l.join(" + ")} = ${f(x.need[a])}`).join("\n")}\nBounds\n${bounds.join("\n")}\nEnd`);
    assert.equal(r.Status, "Optimal"); most = Math.max(most, Math.abs(r.ObjectiveValue - bill) / bill); near(r.ObjectiveValue, bill, 1e-4 * bill, `market ${s}`);
  }
  console.log(`largest difference of a bill: ${(100 * most).toExponential(1)} percent`);
});
