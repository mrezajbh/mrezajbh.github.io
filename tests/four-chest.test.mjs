// The letters of the chest in the main game (assets/js/game/four/chest.js and letters.js): every ten years a letter asks all four companies for their word. A kept word brings trust and seals, a broken one costs trust,
// the most seals of an age win a crown, and games that were saved before go on. Nothing here compares numbers digit by digit: the last digits differ between versions of Node.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import {createFour} from "../assets/js/game/four/live.js";
import {mind} from "../assets/js/game/four/minds.js";
import * as CX from "../assets/js/game/four/chest.js";
import * as C from "../assets/js/game/four/council.js";
import * as Y from "../assets/js/game/four/say.js";
import {createLetters} from "../assets/js/game/four/letters.js";
import {RULE, VERSION} from "../assets/js/game/four/rules.js";
import {STORY} from "../assets/js/game/story.js";
import {WORLDS} from "../assets/js/game/worlds.js";
import {KINDS, A} from "../assets/js/game/engine.js";
import {era} from "../assets/js/game/state.js";

const CO = [0, 1, 2, 3], sum = l => l.reduce((a, b) => a + b, 0), R = RULE.chest, HOMES = [8, 11, 4, 0];
// a game in which the computer leads the rivals, and the player's company too when auto is set. on(event, data) hears everything
const play = (o = {}) => { const log = []; return {log, L: createFour({seed: 7, level: 1, homes: HOMES, era, minds: (api, c) => mind(api, c, api.Z.level, c ? undefined : "you"), ...o, on: (e, d) => { log.push([e, d]); if (o.on) o.on(e, d); }})}; };
// goes on to a year. A letter is answered with say(L), a council with the first plan that is left
const until = (L, y, say = () => -1) => { let n = 0; while (L.year < y - 1e-9 && L.t < 20 && n++ < 9000) { if (L.Z.chest.open >= 0) L.word(say(L)); else if (L.wait) { if (L.wait.law && !L.wait.voted) L.vote(1); else L.pick(L.Z.deal.cards.find(k => L.Z.deal.taken[k] === undefined)); } else L.tick(Math.min(.5, y - L.year)); } return L; };
// one game of the computer up to 1900, which several tests read
let cache = null; const old = () => cache || (cache = (g => (until(g.L, 1900), g))(play({auto: true})));

test("every letter asks for two fair promises and a bold one, of kinds that the page has words for", () => {
  assert.equal(CX.LETTER.length, 20); assert.equal(STORY.length, 20); assert.ok(VERSION >= 5);
  for (const [t, l] of CX.LETTER.entries()) for (const q of l) if (q) { const [k, n, hope] = q; assert.ok(CX.WORD[k], k); assert.ok(Y.VOW[k], k); assert.ok(n >= 1 && n <= 10 && Number.isInteger(n)); assert.ok(hope > 0 && hope <= 1, `${1850 + 10 * t} ${k}: how often others kept it`); if (k === "low") assert.ok(n < 10); }
  for (const k in CX.WORD) { assert.ok(Y.VOW[k], "words for " + k); const [name, text, pic] = Y.VOW[k]; assert.ok(name && pic);
    for (const n of [1, 2, 4]) { const s = text(n); assert.ok(/^[A-Z].*\.$/.test(s) && !/undefined|NaN/.test(s), s); if (n > 1 && k !== "atom") assert.ok(s.includes(String(n)), s); } }
  for (const k in Y.VOW) assert.ok(CX.WORD[k], "a rule for " + k); assert.ok(C.CROWNS.includes("word")); assert.equal(Y.CROWN.word.length, 2);
  // in all worlds and at all times three different things are asked, the bold one last
  for (const [world] of WORLDS.entries()) { const {L} = play({world, auto: true}); for (let t = 0; t < 20; t++) { const q = CX.three(L, t); assert.equal(q.length, 3); assert.equal(new Set(q.map(x => x[0])).size, 3, `${1850 + 10 * t} ${q}`); assert.deepEqual(q.map(x => x[3]), [1, 1, 2]); } }
});

test("the clock waits for the word of the player; the rivals have given theirs, and the same seed gives the same words", () => {
  const {L, log} = play(), z = L.Z.chest; assert.equal(z.open, 0); assert.ok(log.some(([e, d]) => e === "letter" && d.t === 0)); assert.equal(z.now[0], null); for (const c of [1, 2, 3]) assert.ok(z.now[c] && z.now[c].i >= -1 && z.now[c].i < 3);
  const y = L.year; L.tick(1); assert.equal(L.year, y, "no time goes by"); assert.deepEqual(play().L.Z.chest, z);
  assert.equal(L.word(1), true); assert.equal(z.open, -1); assert.deepEqual({...z.now[0]}, {i: 1, k: z.q[1][0], n: z.q[1][1], p: 1, done: 0, kept: 0}); assert.equal(L.word(0), false, "one word is enough"); L.tick(.25); assert.ok(L.year > y);
  const M = play().L; M.word(-1); assert.equal(M.Z.chest.now[0].i, -1); M.tick(.25); assert.ok(M.year > 1850); assert.deepEqual(CX.open(M, 0), []);
});

test("a word is kept as soon as it is fulfilled: trust and seals at once, and only orders of its kind count", () => {
  const {L, log} = play({minds: undefined}), z = L.Z.chest, q = z.q.findIndex(x => x[0] === "people"); assert.ok(q >= 0, "the letter of 1850 asks for campaigns"); L.word(q); const w = z.now[0], p = L.co[0], home = p.home; p.money = 1e4;
  assert.ok(CX.keeps(L.Z, 0, {k: "woo"})); assert.ok(!CX.keeps(L.Z, 0, {k: "n", v: KINDS.indexOf("windmill")})); assert.equal(CX.did(L.Z, 0, {k: "n", v: KINDS.indexOf("windmill")}), null); assert.equal(w.done, 0);
  for (let i = 1; i <= w.n; i++) { assert.equal(w.kept, 0); let n = 0; while (!L.order(0, [{p: {k: "woo"}, a: home}]) && n++ < 400) L.tick(.05); n = 0; while (w.done < i && n++ < 400) L.tick(.05); assert.equal(w.done, i); assert.ok(L.year < 1860, "two campaigns fit into ten years"); }
  assert.equal(w.kept, 1); assert.equal(CX.seals(p), w.p); assert.ok(log.some(([e, d]) => e === "kept" && d.c === 0 && d.w === w)); assert.ok(!CX.keeps(L.Z, 0, {k: "woo"}), "a kept word wants nothing more");
  const t = p.trust; assert.equal(CX.did(L.Z, 0, {k: "woo"}), null); assert.equal(p.trust, t); assert.equal(CX.seals(p), w.p, "no seal twice");
  // trust and seals of a bold word, and the end of the ten years for a broken one
  const Z = {chest: {...CX.chest(), q: [["atom", 1, .9, 2], ["people", 2, .9, 1]]}, co: CO.map(c => ({c, trust: 50, points: 0}))}, M = {Z, co: Z.co};
  CX.give(M, 0, 0); CX.give(M, 1, 1); CX.give(M, 2, 1); CX.give(M, 3, -1); CX.did(Z, 0, {k: "n", v: KINDS.indexOf("nuclear")}); CX.did(Z, 1, {k: "woo"}); CX.did(Z, 1, {k: "woo"}); CX.did(Z, 2, {k: "woo"});
  assert.deepEqual(Z.co.map(p => p.trust), [50 + R.trust, 50 + R.trust, 50, 50]); assert.deepEqual(Z.co.map(CX.seals), [2, 1, 0, 0]); assert.equal(CX.first(Z), 0); assert.deepEqual(CX.judge(M, 1850).map(([c, w]) => [c, w.kept]), [[0, 1], [1, 1], [2, 0]]);
  assert.deepEqual(Z.co.map(p => p.trust), [50 + R.trust, 50 + R.trust, 50 - R.trust, 50]); assert.ok(Z.chest.now.every(w => w === null)); assert.deepEqual(CX.count(Z, 2), [0, 1]); assert.deepEqual(CX.count(Z, 3), [0, 0]); assert.deepEqual(CX.count(Z, 0, 1860), [0, 0], "only what came later");
  Z.co[1].age.seal = 2; Z.co[1].trust = 99; assert.equal(CX.first(Z), 1, "with the same number of seals trust decides"); for (const p of Z.co) p.age = null; assert.equal(CX.first(Z), -1, "no crown without a seal");
});

test("low prices and things that the library learns count too", () => {
  const Z = {chest: {...CX.chest(), q: [["low", 2, .9, 1], ["study", 2, .9, 1]]}, co: CO.map(c => ({c, trust: 50, price: -1}))}, M = {Z, co: Z.co};
  CX.give(M, 0, 0); CX.give(M, 1, 1); assert.ok(CX.low(M, 0)); assert.ok(!CX.low(M, 1)); CX.year(M, 0); Z.co[0].price = 0; CX.year(M, 0); assert.equal(Z.chest.now[0].done, 1, "a year at the usual price does not count"); Z.co[0].price = -1; assert.equal(CX.year(M, 0), Z.chest.now[0]); assert.equal(Z.chest.now[0].kept, 1);
  assert.equal(CX.learnt(Z, 0), null); assert.equal(CX.learnt(Z, 1), null); assert.equal(CX.learnt(Z, 1), Z.chest.now[1]); assert.deepEqual(CX.open(M, 0), []);
});

test("forty years by the computer: every letter gets four words, the seals win the crown, and the chest keeps them", () => {
  const {L, log} = old(), z = L.Z.chest; assert.deepEqual(Object.keys(z.log), ["1850", "1860", "1870", "1880", "1890"]); for (const l of Object.values(z.log)) { assert.equal(l.length, 4); for (const w of l) { assert.ok(w); if (w.i >= 0) assert.ok(w.kept ? w.done === w.n : w.done < w.n); } }
  const until90 = CO.map(c => sum(["1850", "1860", "1870", "1880"].map(y => z.log[y][c]).filter(w => w.i >= 0 && w.kept).map(w => w.p))), crowned = CO.filter(c => L.co[c].crowns.some(x => JSON.stringify(x).includes("word")));
  assert.ok(Math.max(...until90) > 0, "somebody has kept a word"); assert.equal(crowned.length, 1); assert.equal(until90[crowned[0]], Math.max(...until90), "the crown goes to the most seals");
  assert.equal(log.filter(([e]) => e === "letter").length, 6, "1850 to 1900"); const given = CO.map(c => CX.count(L.Z, c)); assert.ok(given.every(([k, n]) => k <= n && n <= 6)); assert.ok(sum(given.map(x => x[0])) >= .4 * sum(given.map(x => x[1])), "most words can be kept");
});

test("the letters change the game, and without them there is no seal", () => {
  const {L} = play({auto: true, chest: false}); until(L, 1900); assert.deepEqual(L.Z.chest.log, {}); assert.ok(L.co.every(p => !CX.seals(p) && !JSON.stringify(p.crowns).includes("word"))); assert.notDeepEqual(L.co.map(p => p.money), old().L.co.map(p => p.money));
  // a word that is still open is a wish for the computer that plans, and a kept one is not
  const M = play().L; M.word(0); const o = CX.open(M, 0); assert.equal(o.length, 1); assert.equal(o[0][0], "!" + M.Z.chest.now[0].k); assert.ok(o[0][3] > 0); M.Z.chest.now[0].kept = 1; assert.deepEqual(CX.open(M, 0), []);
});

test("a game goes on after saving, also in the middle of a letter, and a game from before the letters gets its first one from the next council", () => {
  const {L} = play(); const M = createFour({save: L.save(), era}); assert.equal(M.Z.chest.open, 0); M.word(1); assert.equal(M.Z.chest.now[0].i, 1); until(M, 1860.5); assert.ok(M.Z.chest.log[1850]);
  const s = JSON.parse(JSON.stringify(old().L.save())); let o = typeof s === "string" ? JSON.parse(s) : s; const g = o.Z || o.g || o; assert.ok(g.chest, "the saved game keeps the chest"); delete g.chest; const O = createFour({save: typeof s === "string" ? JSON.stringify(o) : o, era, minds: (api, c) => mind(api, c, 1)}); assert.equal(O.Z.chest.open, -1); assert.deepEqual(O.Z.chest.log, {});
  const log = []; until(O, 1911, L => { log.push(L.Z.chest.open); return 0; }); assert.ok(log.length >= 1 && log.every(t => t >= 5)); assert.ok(O.year > 1910);
});

test("the window of a letter: its thing, its writer, three promises with their seals, and what is true in it; the chest shows what has become of each word", () => {
  const {L} = play(), X = {L, up: ""}, T = createLetters(X), {title, body, foot} = T.letter(); assert.ok(title.startsWith("1850: ") && title.length > 8); assert.equal(body.match(/data-do="word"/g).length, 3); assert.equal(body.match(/class="m4-sl"/g).length, 4, "one, one and two seals"); assert.ok(foot.includes('data-v="-1"')); assert.ok(body.includes("The family is invented.")); assert.ok((body.match(/href="https?:/g) || []).length >= 1, "a source"); assert.ok(!/undefined|NaN|null/.test(title + body + foot));
  assert.equal(T.ring(), ""); L.word(0); assert.ok(T.ring().includes('data-do="said"')); X.L = old().L;
  for (let t = 0; t < 5; t++) { const o = T.old(t); assert.ok(o.title.startsWith(String(1850 + 10 * t))); assert.ok(!/undefined|NaN/.test(o.body)); assert.equal((o.body.match(/<li class="c\d"/g) || []).length, 4); }
  const c = T.chest(); assert.equal((c.match(/data-do="read"/g) || []).length, 6); assert.equal((c.match(/class="no"/g) || []).length, 14); assert.ok(!/undefined|NaN/.test(c)); assert.ok(/Words that you have kept: \d+ of \d+\./.test(T.sum())); assert.ok(A === 13);
});
