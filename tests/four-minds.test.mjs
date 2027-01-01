// The computer companies of the main game (assets/js/game/four/minds.js): a company whose homes sit in the dark looks after the light first, whatever it has promised, and an order that it can never pay does not stop it for good.
// Nothing here compares numbers digit by digit: the last digits differ between versions of Node.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {createFour} from "../assets/js/game/four/live.js";
import {mind, options, STYLE} from "../assets/js/game/four/minds.js";
import {FIRM} from "../assets/js/game/four/market.js";
import {KINDS, A} from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";

const ENGINEER = 1, near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a));
// a game that the computer plays for all four up to a year. Letters stay without a promise
const played = (y, o = {}) => { const L = createFour({seed: 11, level: 1, homes: [8, 11, 4, 0], era, auto: true, minds: (api, c) => mind(api, c, api.Z.level, c ? undefined : "you"), ...o}); let n = 0;
  while (L.year < y - 1e-9 && L.t < 20 && n++ < 9000) { if (L.Z.chest.open >= 0) L.word(-1); else if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else L.tick(Math.min(.5, y - L.year)); } return L; };
// the same Denmark with a part of one company's homes in the dark
const dim = (B, c, part) => ({...B, P: B.P.map(g => ({...g, dark: g.dark.map((x, i) => i === c ? part : 0)}))});

test("homes in the dark: a station that gives firm power counts for more, and it has a place of its own among the orders of the year", () => {
  const L = played(1966), B = L.now(), st = STYLE[L.co[ENGINEER].who], key = o => o.p.k + "." + o.p.v + "." + o.a;
  const lit = options(L, ENGINEER, st, dim(B, ENGINEER, 0)), dark = options(L, ENGINEER, st, dim(B, ENGINEER, .05)), was = new Map(lit.map(o => [key(o), o]));
  assert.ok(lit.length > 3); assert.equal(lit.filter(o => o.light).length, 0, "nobody cares for light where no home is dark");
  const care = dark.filter(o => o.light); assert.ok(care.length > 0, "a station for light");
  for (const o of care) { assert.equal(o.p.k, "n"); const k = KINDS[o.p.v]; assert.ok(FIRM[o.p.v] || o.p.v < 2, k + " gives power when it is needed"); const b = was.get(key(o)); if (b) assert.ok(o.v > b.v, `${k}: ${o.v} over ${b.v}`); }
  for (const o of dark) if (!o.light && was.has(key(o))) assert.ok(near(o.v, was.get(key(o)).v), "everything else counts as before: " + key(o));
  // a darker evening counts for more, up to a fiftieth of the need
  const best = p => Math.max(...options(L, ENGINEER, st, dim(B, ENGINEER, p)).filter(o => o.light).map(o => o.v)); assert.ok(best(.02) > best(.005)); assert.ok(near(best(.02), best(.2)));
});

test("an order that waits for money which the company will not have is given up, and one that it can pay stays", () => {
  const coal = KINDS.indexOf("coal"), L = played(1966), q = L.co[ENGINEER], own = [...Array(A).keys()].filter(a => q.on[a]); for (const o of q.orders.slice()) for (const j of o.jobs.slice()) L.drop(j);
  const rich = q.money, put = () => { for (const a of own) { const o = L.order(ENGINEER, [{p: {k: "n", v: coal}, a}]); if (o) return o.jobs[0]; } return null; };
  q.money = -3 * L.credit(ENGINEER); const far = put(); assert.ok(far, "the order is written down"); assert.equal(far.state, "wait"); assert.ok(far.cost > 0);
  mind(L, ENGINEER, 2); assert.ok(!q.orders.some(o => o.jobs.includes(far)), "given up"); assert.equal(far.state, "wait");
  // the same order of a company that only waits for a free crew
  for (const o of q.orders.slice()) for (const j of o.jobs.slice()) L.drop(j); q.money = Math.max(rich, 40 * far.cost); for (const w of q.crews) if (w.state === "idle") w.state = "rest"; const soon = put(); assert.ok(soon); assert.equal(soon.state, "wait");
  mind(L, ENGINEER, 2); assert.ok(q.orders.some(o => o.jobs.includes(soon)), "stays");
});
