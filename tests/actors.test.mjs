// Tests of the figures that move: their files, the people of the streets, the places of the page that show them, and that every ordered piece can be seen on the map. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as A from "../assets/js/game/actor.js";
import {POSES} from "../assets/js/game/poses.js";
import {look, many, UNIT} from "../assets/js/game/look.js";
import {g, K, KINDS, copyP, era} from "../assets/js/game/state.js";
import {createLive} from "../assets/js/game/live.js";
import {start} from "../assets/js/game/begin.js";
import * as B from "../assets/js/game/pieces.js";
import * as E from "../assets/js/game/engine.js";
const at = f => new URL("../" + f, import.meta.url), read = f => fs.readFileSync(at(f), "utf8"), DIR = "assets/img/game/actors/", size = f => fs.statSync(at(DIR + f)).size;
// the files as the browser gets them
globalThis.fetch = async f => new Response(fs.readFileSync(at(f)));
const MOUTHS = ["calm", "smile", "glad", "talk", "oh", "sad"], sum = l => l.reduce((x, y) => x + y, 0);

test("the twelve persons who move: each file is small, unpacks, and holds the whole figure", async () => {
  assert.equal(A.PEOPLE.length, 12);
  for (const n of A.PEOPLE) {
    assert.ok(size(n + ".bin") < 360e3, n + " is too large"); const H = await A.figure(n);
    assert.equal(H.name, n); assert.equal(H.points.length, 16 * H.n); assert.equal(H.idx.length, H.m); assert.ok(H.n > 15000 && H.n < 65536, n + ": " + H.n);
    assert.ok(H.idx.every(i => i < H.n), n + ": a triangle asks for a point that is not there");
    const N = H.bones.length; for (let i = 0; i < H.n; i++) if (H.points[i * 16 + 12] >= N || H.points[i * 16 + 13] >= N) assert.fail(n + ": a point without a bone");
    assert.equal(sum(H.chunks.map(c => c[2])), H.m, n + ": the parts are the whole"); for (const m of MOUTHS) assert.ok(Object.keys(H.at).some(k => k.includes(m)), `${n} has no mouth for ${m}`);
  }
  assert.ok(sum(A.PEOPLE.map(n => size(n + ".bin"))) < 3.6e6);
});

test("a person breathes, talks and walks: every pose gives whole numbers for all bones", async () => {
  const H = await A.figure("engineer"), P = new A.Person(H, {mood: "calm", seed: 3}), ok = when => { const M = P.matrices(false); assert.ok(M.length >= H.bones.length); for (const m of M) assert.ok([...m].every(Number.isFinite), when); };
  for (const n of Object.keys(POSES)) { P.to(n); for (let i = 0; i < 6; i++) P.run(.05, false); ok(n); }
  P.talk(900); for (let i = 0; i < 30; i++) P.run(.05, false); ok("talks"); P.walk = 7; for (let i = 0; i < 30; i++) { P.run(.05, false); ok("walks"); }
  for (const m of ["glad", "sad", "cross", "think", "smile"]) { P.feel(m); for (let i = 0; i < 9; i++) P.run(.05, false); ok(m); }
});

test("the people of the streets: every kind that the map asks for is in the file, and the file is small", async () => {
  const F = await A.figure("folk"), src = read("src/world/folk.js"), names = new Set([...src.match(/const WHO=(\[\[.*?\]\]),time/)[1].matchAll(/"([a-z]+\d?)"/g), ...src.match(/export const HANDS=([^;]*);/)[1].matchAll(/"([a-z]+\d?)"/g)].map(m => m[1]));
  assert.ok(names.size >= 14, [...names].join()); for (const n of names) assert.ok(F.at[n] && F.at[n][1] > 900, n + " is missing"); assert.ok(size("folk.bin") < 150e3); assert.ok(F.n < 65536);
});

test("no wooden pegs are left: the places of the page name persons who exist, with a picture for those who cannot see them move", () => {
  const page = read("game.html"), W = [...page.matchAll(/data-act="([^"]+)"/g)].flatMap(m => m[1].split(",")); assert.ok(W.length > 0);
  for (const w of W) assert.ok(w === "you" || A.PEOPLE.includes(w), w);
  for (const n of ["group", "group-s", "group-all"]) for (const x of [".avif", ".webp"]) assert.ok(fs.existsSync(at("assets/img/game/cast/" + n + x)), n + x);
  assert.doesNotMatch(read("src/world/folk.js"), /make\("(man|pawn|builder)/);
});

test("every ordered piece stands on the map as a thing of its own, however small it is", () => {
  for (const [from, home, kinds] of [[0, 8, ["windmill", "watermill"]], [10, 7, ["wind", "coal"]], [17, 5, ["wind", "sea", "sun", "electro"]]]) {
    const L = createLive({S: start({from}).S, home, age: era}); g.S = L.S; g.P = L.P; g.R = L.all; g.last = L.all.last; g.join = L.joined; g.guest = () => "";
    for (const kind of kinds) {
      const p = B.parse("k" + K[kind]), Q = copyP(g.P); B.put(Q, p, home, 1); assert.ok(Q.n[K[kind] * E.A + home] > g.P.n[K[kind] * E.A + home], kind + " cannot stand there");
      const R = E.step(L.S, Q), s = {...R, clock: L.S.clock}, had = many(look({...L.all, clock: L.S.clock}, from, L.all.last), home, kind), now = many(look(s, from, R.last, (k, a) => k === K[kind] && a === home ? had + 1 : 0), home, kind);
      assert.ok(now > had || now >= {watermill: 3, coal: 2, electro: 2}[kind], `${kind} in ${1850 + 10 * from}: ${had} and ${now}`);
      assert.equal(many(look(s, from, R.last), home, KINDS[K[kind]]) <= now, true);
    }
  }
  assert.ok(UNIT.windmill <= .002 && UNIT.watermill <= .0005);
});
