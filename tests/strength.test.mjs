// Tests of how strong the three advisers play (assets/js/game/rivals.js): a rule of a round that the player chooses. Run with: npm test
// Calm (0): the advisers make no plan. Steady (1): they plan in the first quarter of the game's decades. Strong (2, and every game saved before the choice existed): a plan at every turn of ten years.
// Without a plan the rules of a player without orders go on: the crews mend what the towns lack, towns join, the library learns.
//
// Measured on 30 December 2026 in whole games from 1850, each of the 13 towns once as the first town (stars at the end, per adviser):
//   calm 10 to 22, steady 25 to 46, strong 33 to 59. The three advisers together: 38 to 61, 84 to 111, 120 to 150. Landmarks per adviser: 3 to 6, 4 to 8, 9 to 14.
//   Calm is below steady for every adviser and every first town. Steady is below strong except for the engineer with two first towns (44 against 39, and 43 against 36).
// The test plays the nine games that begin in Odense: treasurer 20, 27, 50 stars; engineer 17, 36, 44; forester 17, 28, 33.
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as E from "../assets/js/game/engine.js";
import {live, plans, span} from "../assets/js/game/rivals.js";
import {ROLES} from "../assets/js/game/council.js";
import * as D from "../assets/js/game/hud.js";

const read = f => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const decade = m => { const f = live(m); let r; do r = f.next(); while (!r.done); return r.value; };
const game = m => { let x; for (let t = m.from; t < E.N; t++) x = decade(m); return x; };

test("the rule: no level is strong, steady plans in the first quarter of the decades, calm never", () => {
  for (const who of ROLES) for (const from of [0, 5, 10, 13, 15, 17]) {
    const n = E.N - from, q = Math.ceil(n / 4);
    assert.equal(span({who, from}), q);
    for (let t = from; t < E.N; t++) {
      assert.equal(plans({who, from}, t), true, "a game without a level plans as it always did");
      assert.equal(plans({who, from, level: 2}, t), true);
      assert.equal(plans({who, from, level: 1}, t), t - from < q);
      assert.equal(plans({who, from, level: 0}, t), false);
    }
  }
  assert.equal(span({from: 0}), 5, "from 1850: the first fifty years");
  assert.equal(span({from: 17}), 1);
});

test("a game saved before the choice existed plays on as a strong one, and steady begins like strong", () => {
  const a = {who: "treasurer", home: 8, from: 0, id: 901}, b = {...a, id: 902, level: 2}, c = {...a, id: 903, level: 1}, d = {...a, id: 904, level: 0};
  const A = [], B = [], C = [], O = [];
  for (let t = 0; t < 3; t++) { A.push(decade(a)); B.push(decade(b)); C.push(decade(c)); O.push(decade(d)); }
  assert.deepEqual(A, B);
  assert.deepEqual(C.map(x => x.text), B.map(x => x.text), "in the first quarter the steady adviser gives the same orders");
  assert.notDeepEqual(O.map(x => x.text), B.map(x => x.text), "the calm adviser does not");
});

test("from Odense in 1850 every adviser ends with fewer stars when calm than when steady, and fewer when steady than when strong", () => {
  let id = 910; const end = {};
  for (const who of ROLES) end[who] = [0, 1, 2].map(level => game({who, home: 8, from: 0, id: ++id, level}));
  const marks = x => Object.values(x.marks).filter(y => y > 0).length, line = ROLES.map(w => `${w} ${end[w].map(x => `${x.stars} stars, ${marks(x)} landmarks`).join(" · ")}`).join(" | ");
  for (const who of ROLES) {
    const [calm, steady, strong] = end[who];
    assert.ok(calm.stars < steady.stars && steady.stars < strong.stars, line);
    assert.ok(marks(calm) <= marks(steady) && marks(steady) <= marks(strong), line);
    assert.equal(calm.t, E.N); assert.equal(strong.towns, 13); assert.equal(calm.towns, 13, "towns join without a plan too");
  }
});

test("the choice on the card of the first town, in the rank window and in its own window", () => {
  assert.equal(D.STRENGTH.length, 3);
  const pick = n => new RegExp(`data-v="level:${n}"[^>]*`), on = (h, n) => /aria-checked="true"/.test(h.match(new RegExp(`<button[^>]*data-v="level:${n}"[^>]*>`))[0]);
  for (const v of [0, 1, 2]) {
    const open = D.strength(v, true), shut = D.strength(v, false);
    for (const n of [0, 1, 2]) { assert.equal(on(open, n), n === v); assert.equal(on(shut, n), n === v); assert.ok(!/disabled/.test(open.match(pick(n))[0])); assert.equal(/disabled/.test(shut.match(pick(n))[0]), n !== v); }
    assert.ok(open.includes("until the first ten years")); assert.ok(shut.includes("The first ten years are over"));
    const card = D.first(8, v); assert.ok(card.includes('data-v="strength"') && card.includes(`<b>${D.STRENGTH[v][0]}</b>`)); assert.ok(card.indexOf('data-v="strength"') < card.indexOf('data-v="begin"'));
    const rows = [{k: "me", pts: 3, stars: 3, marks: 0, deg: 1.2}, ...ROLES.map(k => ({k, pts: 2, stars: 2, marks: 0, deg: 1.3}))];
    const run = D.ranking(rows, false, v), end = D.ranking(rows, true, v);
    assert.ok(run.includes('data-v="strength"') && run.includes(`<b>${D.STRENGTH[v][0]}</b>`));
    assert.ok(!end.includes('data-v="strength"') && end.includes(`<b>${D.STRENGTH[v][0]}</b>`), "after the end the strength is named, not offered");
    assert.ok(!D.ranking(rows, false).includes("lv-stb"), "a list without a strength has no such line");
  }
});

test("the page hands the strength to the advisers, keeps it with a game that is left, and drops answers of a game that began again", () => {
  const s = read("assets/js/game/play.js");
  assert.ok(s.includes("id:m.id,level:m.level})"), "every question to an adviser names the strength");
  assert.ok(s.includes("o.save({home:m.home,from:m.from,id:m.id,level:m.level,"), "the game that is left keeps it");
  assert.ok(s.includes("m={home:x.home,from:x.from,world,id:x.id,level:x.level}"), "and has it again when it is taken up");
  assert.ok(s.includes("if(q.id===m.id)got(q.who,r.value)") && s.includes("if(e.data.id===m.id)got(e.data.who,e.data.out)"), "an answer for a game that began again is dropped");
  assert.ok(/const canSet=\(\)=>!mis&&!over&&\(!L\|\|L\.S\.t===m\.from\)/.test(s), "the choice is open before the first town and in the first ten years");
  assert.ok(/level0=\(\)=>\{const v=get\(LEVEL,"1"\);return v==="0"\?0:v==="2"\?2:1\}/.test(s), "a new game is steady until the player chooses");
  for (const lang of ["da", "ar"]) { const h = read(`${lang}/assets/js/game/hud.js`); assert.ok(!h.includes("How strong the advisers play") && !h.includes("Advisers’ strength"), lang + ": the words of the choice are translated"); }
});
