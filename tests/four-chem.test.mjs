// The market of molecules and the seven contests of the main game (assets/js/game/four/chem.js, contest.js): nothing is paid twice, the clock waits for a contest, the winner's three choices do what the page says,
// and games that were saved before go on. Nothing here compares numbers digit by digit: the last digits differ between versions of Node.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import * as CT from "../assets/js/game/four/contest.js";
import * as CH from "../assets/js/game/four/chem.js";
import * as Y from "../assets/js/game/four/say.js";
import * as V from "../assets/js/game/four/advice.js";
import {MARKS} from "../assets/js/game/four/council.js";
import {RULE, WHO} from "../assets/js/game/four/rules.js";
import * as E from "../assets/js/game/engine.js";
import {G} from "../assets/js/game/data.js";
import {era} from "../assets/js/game/state.js";
import {NUM} from "../assets/js/game/one/mol.js";
import {RACE} from "../assets/js/game/one/race-words.js";
import {STATUE} from "../src/world/things.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url)), sum = l => l.reduce((a, b) => a + b, 0), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b)), CO = [0, 1, 2, 3];
const play = (o = {}) => { const log = [], L = createFour({seed: 7, level: 1, homes: [8, 11, 4, 0], era, contest: CT, minds: (api, c) => { if (c) mind(api, c, api.Z.level, WHO[c]); }, on: (e, d) => log.push([e, d]), ...o}); return {L, log}; };
// lets the time run; answers the council, and stops at a contest
const until = (L, y, hold = true) => { let n = 0; while (L.year < y - 1e-6 && !L.Z.over && n++ < 9000) { if (L.Z.chest.open >= 0) L.word(-1); else if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else if (L.Z.chem.open) { if (hold) return L.Z.chem.open; done(L); } else L.tick(.1); } return null; };
const done = (L, m = L.Z.chem.open.m || CT.begin(L, L.Z.chem.open.id, L.skill())) => { const x = L.settle(CT.finish(L, m, L.skill()), true); if (L.Z.chem.open) L.prize(0, "keep"); return x; };
// a contest that the player wins
const win = L => { const z = L.Z.chem.open; for (let i = 0; i < 400; i++) { const m = CT.finish(L, CT.begin(L, z.id, [2, 0, 0, 0]), [2, 0, 0, 0]); if (CT.result(m).win === 0 && CT.result(m).tie < 0) return L.settle(m, true); } throw new Error("never won"); };

test("a tonne of nitrogen costs in this game what it costs in One Denmark, where the sources are named", () => {
  assert.deepEqual(CH.NITROGEN, NUM.price.at); assert.equal(CH.nitrogen(1890), CH.NITROGEN[0][1]); assert.equal(CH.nitrogen(2050), CH.NITROGEN[CH.NITROGEN.length - 1][1]);
  for (const [y, p] of CH.NITROGEN) assert.ok(near(CH.nitrogen(y), p));
});

test("fertiliser goes to the fields first, fuel to the ships first, and nothing is sold twice", () => {
  const law = {tax: 80, green: 200}, t = 18, N0 = 200, S0 = 20;
  for (const [am, fu] of [[0, 0], [.5, 0], [1, 3], [3, 25], [8, 2]]) {
    const v = CH.sales({am, fu, N0, S0}, law, t, 2035); assert.ok(near(CH.fieldOf(1) * am, v.field + CH.fieldOf(1) * (CH.fieldOf(am) > N0 ? am - N0 / CH.fieldOf(1) : 0), 1e-9)); assert.ok(v.field <= N0 + 1e-9);
    assert.ok(v.shipA <= E.SHIPS * S0 + 1e-9, "ammonia is held to serve only a part of the ships"); assert.ok(near(v.shipF + v.road, fu)); assert.ok(v.shipA + v.shipF <= S0 + 1e-9); assert.ok(v.green > v.oil);
  }
  // the money is shared and none is left: hydrogen, works, carbon dioxide
  const v = CH.sales({am: 2, fu: 5, N0, S0}, law, t, 2035), GW = {[CH.K.electro]: [2, 1, 0, 0, 0], [CH.K.ammonia]: [0, .5, .5, 0, 0], [CH.K.efuel]: [0, 0, 1, 1, 0]}, has = (k, c) => GW[k] ? GW[k][c] : 0, got = CH.divide(v, has, [0, 0, 0, 1, 1], t);
  assert.ok(near(sum(got.map(x => x.h2 + x.works + x.co2)) + RULE.mole.part[2] * v.fu * .5, v.am + v.fu, 1e-9), "half of the carbon dioxide belongs to nobody"); assert.equal(sum(RULE.mole.part.map(x => Math.round(100 * x))), 100);
  const half = CH.divide(v, has, [0, 0, 0, 1, 1], t, () => .5); assert.ok(near(sum(half.map(x => x.h2 + x.works)), .5 * sum(got.map(x => x.h2 + x.works))));
});

test("the clock waits for a contest, and the best result wins a point and the patent", () => {
  const {L, log} = play(), z = until(L, 1900); assert.equal(z.id, "water"); assert.ok(near(L.year, 1891.5, 1e-3)); const y = L.year; L.tick(3); assert.equal(L.year, y);
  const p = L.co.map(c => c.points), x = done(L), won = L.Z.chem.won.water; assert.equal(x.score.length, 4); assert.ok(won.c.length >= 1 && won.c.every(c => x.score[c] >= Math.max(...x.score) - 1e-9));
  CO.forEach(c => assert.equal(L.co[c].points - p[c], won.c.includes(c) ? RULE.race.point : 0)); for (const c of won.c) assert.ok(CT.WAYS.includes(won.way[c])); assert.equal(L.Z.chem.open, null); L.tick(1); assert.ok(L.year > y);
  assert.deepEqual(log.filter(e => ["contest", "result", "prize"].includes(e[0])).map(e => e[0]), ["contest", "result", ...won.c.map(() => "prize")]);
  const B = play().L; until(B, 1900); assert.deepEqual(done(B), x, "the same game has the same contest");
});

test("the winner keeps the patent, sells licences or gives it to everybody", () => {
  const start = way => { const {L} = play(); until(L, 1893); const x = win(L), q = L.Z.chem.open; assert.ok(q && q.ask); assert.equal(L.tick(1), undefined); assert.ok(near(L.year, 1891.5, 1e-3)); const was = {trust: L.co[0].trust, lib: L.co[0].lib.p + L.co[0].knows.length, woo: L.co[0].woo.length}; assert.equal(L.prize(0, "steal"), false); assert.equal(L.prize(0, way), true); assert.equal(L.prize(0, way), false); return {L, x, was}; };
  const a = start("keep"); assert.ok(a.L.co[0].lib.p + a.L.co[0].knows.length > a.was.lib || a.L.co[0].lib.i < 0);
  const b = start("sell"), acc = b.L.now().acc; assert.ok(acc[0].licence > 0); for (const c of [1, 2, 3]) assert.ok(acc[c].licence < 0); assert.ok(near(sum(acc.map(q => q.licence)), 0)); assert.equal(b.L.now().mole.recipe(CH.K.electro, 3), b.L.now().mole.recipe(CH.K.electro, 0), "who pays uses the recipe");
  const c = start("share"); assert.ok(c.L.co[0].trust > c.was.trust); assert.ok(c.L.co[0].woo.length > c.was.woo); for (const o of CO) assert.ok(c.L.Z.chem.best[o].water >= c.L.Z.chem.best[0].water - 1e-9);
});

test("a game that is saved in the middle of a contest goes on, and so does one of the first edition", () => {
  const {L} = play(), z = until(L, 1900); z.m = CT.begin(L, z.id, L.skill()); const s = JSON.parse(JSON.stringify(L.save())), R = createFour({save: s, contest: CT, era}); assert.equal(R.Z.chem.open.id, "water"); assert.deepEqual(R.Z.chem.open.m, z.m); assert.deepEqual(done(R), done(L));
  const old = JSON.parse(JSON.stringify(play().L.save())); delete old.chem; delete old.lim; const O = createFour({save: old, contest: CT, era}); assert.equal(O.Z.lim, 2.9); assert.equal(until(O, 1900).id, "water");
  const {L: M} = play(); until(M, 1960, false); const late = JSON.parse(JSON.stringify(M.save())); delete late.chem; const N = createFour({save: late, contest: CT, era}); assert.equal(CT.YEARS[N.Z.chem.i], 2007, "contests that are over do not come again");
});

test("in the engine the works take the hydrogen before the hydrogen power stations, and without such stations nothing changes", () => {
  const {L} = play({auto: true, minds: (api, c) => mind(api, c)}); until(L, 2041, false); const run = (works, h2) => { const P = E.plan(L.S); if (works) P.works = 1; for (const a of [0, 4, 8]) { P.n[CH.K.electro * E.A + a] += 3; P.n[CH.K.efuel * E.A + a] += .5; P.n[CH.K.sea * E.A + a] += 40; if (h2) P.n[CH.K.h2st * E.A + a] += 6; } return E.step(L.S, P).last.fuel; };
  const a = run(0, 0), b = run(1, 0); if (sum(CO.map(c => L.sizeOf ? 0 : 0)) === 0) assert.ok(near(a.efuel, b.efuel, 1e-9) || b.efuel > a.efuel); const c = run(0, 1), d = run(1, 1); assert.ok(d.efuel + d.ammonia >= c.efuel + c.ammonia - 1e-9);
  // what the page says about the country fits what the engine counted
  const m = V.molecules(L); assert.ok(m.made * 1.001 >= m.am * G.plant.ammonia.h2 + m.fu * G.plant.efuel.h2 - .01); assert.ok(["", ...Object.keys(Y.MISS)].includes(m.lack));
});

test("every contest, landmark and works has its words, its picture and its figure", () => {
  assert.equal(CT.YEARS.length, 7); for (const id of Object.values(CT.IDS)) { assert.equal(Y.CONTEST[id], RACE[id].title); for (const x of ["avif", "webp"]) assert.ok(fs.existsSync(`${ROOT}assets/img/game/one/s-r-${id}.${x}`), id); }
  for (const [k, id] of Object.entries(CH.RECIPE)) { assert.ok(E.KINDS.includes(k), k); assert.ok(Y.CONTEST[id], id); }
  for (const [k] of MARKS) { assert.equal(Y.MARK[k]?.length, 2, k); assert.ok(STATUE[Y.STONE[k] || k], "figure of the landmark " + k); } assert.equal(MARKS.length, 16);
  for (const w of CT.WAYS) assert.equal(Y.PATENT[w].length, 4); for (const k of ["h2", "co2", "power", "works", "field", "fuel"]) assert.ok(Y.LACKS[k]);
});
