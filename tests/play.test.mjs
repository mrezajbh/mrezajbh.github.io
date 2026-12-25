// Tests of the game as it is played on the map: the crews of builders, the pieces of the build bar, the agents and the race. Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as E from "../assets/js/game/engine.js";
import * as L from "../assets/js/game/policy.js";
import * as C from "../assets/js/game/code.js";
import * as B from "../assets/js/game/pieces.js";
import * as Ag from "../assets/js/game/agents.js";
import {ROLES, rate, solve} from "../assets/js/game/council.js";
import {g, calc, copyP, ALL} from "../assets/js/game/state.js";
import {OUT} from "../tools/game/features.mjs";
import {study} from "../tools/game/learn.mjs";
const {A, N, NK, CREW} = E, sum = v => v.reduce((a, b) => a + b, 0), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const ones = () => new Uint8Array(A).fill(1), real = t => { let s = E.start(); while (s.t < t) s = E.step(s, L.history(s)); return s; };
const open = (s, P = E.plan(s)) => { g.S = s; g.P = P; g.at = -1; calc(); return P; }, answer = f => { let r; do r = f.next(); while (!r.done); return r.value; };
const key = s => JSON.stringify([s.deg, s.wel, [...s.clock], [...s.built], s.last.co2, s.last.ask]);

test("one crew of builders in every town changes no number of a game", () => {
  let a = E.start(), b = E.start();
  while (a.t < N) { const P = L.history(a); a = E.step(a, P); b = E.step(b, {...P, crew: ones()}); assert.equal(key(a), key(b), `decade ${a.t}`); }
});

test("what the builders make counts for 1 − 1/(2c) of the decade with c crews, and in full in the next one", () => {
  assert.deepEqual(CREW, [0, 1 / 2, 3 / 4, 5 / 6]);
  const s = real(17), k = E.KINDS.indexOf("wind"), a = 0, P = E.plan(s), made = c => { const Q = copyP(P); Q.n[k * A + a] = 300; Q.crew = ones(); Q.crew[a] = c; Q.crew[1] = 2 - c > 0 ? 2 - c : 0; Q.crew[2] = 13 - sum([...Q.crew]) + Q.crew[2]; const r = E.step(s, Q); return [r.last.power.wind, r]; };
  const base = E.step(s, {...P, crew: ones()}).last.power.wind, x = [0, 1, 2, 3].map(made), full = 2 * (x[1][0] - base);
  x.forEach(([w], c) => assert.ok(near((w - base) / full, CREW[c], 1e-6), `${c} crews: ${(w - base) / full}`));
  // after the decade the plants stand in every case, so the next decade is the same but for the money and the gas of the first
  for (const [, r] of x) { assert.deepEqual([...r.built], [...x[1][1].built]); assert.equal(E.step(r, E.plan(r)).last.power.wind, E.step(x[1][1], E.plan(x[1][1])).last.power.wind); }
});

test("a game text keeps the crews and refuses wrong ones", () => {
  const s = real(17), P = E.plan(s); P.crew = ones(); P.crew[5] = 3; P.crew[0] = P.crew[12] = 0;
  const x = C.encodeTurn(s, P); assert.match(x, /^[A-Za-z0-9_.~-]*$/); assert.deepEqual([...C.decodeTurn(s, x).crew], [...P.crew]);
  const plain = E.plan(s); assert.equal(C.encodeTurn(s, {...plain, crew: ones()}), C.encodeTurn(s, plain));
  const bad = E.plan(s); bad.crew = ones(); bad.crew[5] = 3; assert.throws(() => C.decodeTurn(s, C.encodeTurn(s, bad)), /crews/);
  // a whole game with crews, as a visitor saves it: the daily program plays it again and counts it
  const T = []; let y = E.start(); while (y.t < N) { const Q = L.history(y); if (y.t === 17) Q.crew = P.crew; T.push(C.encodeTurn(y, Q, y.t !== 17)); y = E.step(y, Q); }
  const {R, games} = study([{id: "1", v: C.VERSION, g: C.join(T, 0)}]); assert.equal(R.refused, 0); assert.equal(R.games, 1); assert.ok(near(games[0].out[OUT.indexOf("deg")], y.deg, 1e-6));
});

test("every piece of the build bar works in the rules wherever the bar lets it stand", () => {
  for (const t of [0, 5, 10, 14, 17, 19]) {
    const s = real(t); let n = 0; const Q = copyP(open(s));
    for (const tab of B.TABKEYS) for (const p of B.cards(tab)) {
      if (p.from) { assert.ok(p.from > 1850 + 10 * t, `${B.nameOf(p)} comes in ${p.from}`); continue; }
      assert.equal(B.parse(p.id).id, p.id);
      for (const a of [-1, 0, 4, 5, 11, 12]) {
        open(s, copyP(Q)); if (a < 0 ? !B.canAll(p) : !B.can(p, a)) { if (a >= 0) assert.equal(typeof B.why(p, a), "string"); continue; }
        const free = a < 0 || p.k !== "n" ? null : B.room(p.v, a); B.put(g.P, p, a);
        if (p.k !== "crew") assert.ok(B.list(-1).length > 0, `${B.nameOf(p)} in ${a} changes nothing in ${1850 + 10 * t}`);
        if (free !== null && free < 1e8) assert.ok(g.P.n[p.v * A + a] * E.unitOf(p.v, a, t) <= free * (1 + 1e-9) + 1e-9, `${B.nameOf(p)}: more than there is room for`);
        const x = C.encodeTurn(s, g.P); assert.equal(C.encodeTurn(s, C.decodeTurn(s, x)), x); assert.ok(Number.isFinite(E.step(s, g.P).deg)); n++;
        if (p.k !== "crew" && p.k !== "pio") { for (const y of B.list(-1)) B.takeBack(g.P, y.p.id, -1, y.gw < 0); assert.equal(B.list(-1).length, 0, `${B.nameOf(p)} cannot be taken back`); }
      }
    }
    assert.ok(n > 40, `only ${n} drops in ${1850 + 10 * t}`);
  }
});

test("the steps of an agent lead to its own plan, and each move helps its goal", () => {
  for (const [t, who] of [[0, "forester"], [6, "treasurer"], [12, "engineer"], [17, "forester"], [18, "engineer"]]) {
    const s = real(t), Q = solve(s, null, who, 700).plan, P = open(s); for (const x of Ag.steps(s, P, Q)) Ag.apply(P, x);
    assert.equal(C.encodeTurn(s, P), C.encodeTurn(s, Q), `${who} in ${1850 + 10 * t}`);
    const M = open(s); let v = rate(s, M, who); for (let i = 0; i < 4; i++) { const x = answer(Ag.move(s, M, Q, who)); if (!x) break; Ag.apply(M, x); const w = rate(s, M, who); if (x.gain) { assert.ok(w < v, "a move that does not help"); assert.ok(near(v - w, x.gain, 1e-6)); } v = w; }
  }
});

test("mayors ask for three different things at most, the foreman moves crews only when it helps", () => {
  for (const t of [4, 13, 17]) {
    const s = real(t), P = open(s), W = answer(Ag.wish(s, copyP(P))); assert.ok(W.length > 0 && W.length <= 3); assert.equal(new Set(W.map(x => x.a)).size, W.length); assert.equal(new Set(W.map(x => x.id)).size, W.length);
    open(s, P); for (const x of W) { assert.ok(B.can(B.parse(x.id), x.a)); B.put(P, B.parse(x.id), x.a); }
    const c = answer(Ag.crews(s, copyP(P))); if (!c) continue; assert.equal(sum([...c]), A); assert.ok(Math.max(...c) < CREW.length); assert.ok(rate(s, {...P, crew: c}, "engineer", false) < rate(s, P, "engineer", false));
    const busy = new Set(B.busy(P)); for (const a of ALL) if (!busy.has(a)) assert.ok(c[a] <= 1, "a crew was sent to a town with nothing to do");
  }
});

test("in the race each agent plays by the same rules: its text gives its game again", () => {
  for (const who of ROLES) { let s = real(18), r = real(18); while (s.t < N) { const y = answer(Ag.race(s, who)); s = y.S; r = E.step(r, C.decodeTurn(r, y.x)); assert.equal(key(r), key(s)); assert.ok(s.last.total <= s.last.purse * (1 + 1e-9)); } }
});

test("well-sent builders make even the best games of the computer players a little better", () => {
  const read = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), "utf8")), X = read("./data/game-crews.json"), J = read("../assets/data/game-lessons.json");
  for (const k of ["late", "full"]) {
    const was = E.result(C.replay(J[k].best.g)), now = E.result(C.replay(X[k].g)); assert.ok(near(was.deg, X[k].was, 1e-3) && near(now.deg, X[k].deg, 1e-3)); assert.ok(now.deg < was.deg); assert.equal(now.cities, A); assert.ok(now.wel >= .99);
    // the same plans: only the crews are other ones
    let s = E.start(), r = E.start(); const T = C.split(J[k].best.g).turns, U = C.split(X[k].g).turns, bare = P => { const Q = copyP(P); delete Q.crew; return Q; }; let sent = 0;
    for (let t = 0; t < N; t++) { const P = C.decodeTurn(s, T[t]), Q = C.decodeTurn(r, U[t]); assert.equal(C.encodeTurn(E.start(), bare(Q)), C.encodeTurn(E.start(), bare(P)), `another plan in ${1850 + 10 * t}`); if (Q.crew) sent++; s = E.step(s, P); r = E.step(r, Q); }
    assert.ok(sent > 0);
  }
});

test("the page holds the pictures and the words of how to play", () => {
  const html = fs.readFileSync(new URL("../game.html", import.meta.url), "utf8"); assert.ok(html.includes('id="how-to-play"'));
  for (const n of ["drag", "crew", "agent", "race"]) for (const t of ["", "-n"]) for (const e of ["avif", "webp"]) { const f = `assets/img/game/play/${n}${t}.${e}`; assert.ok(html.includes(f), f); assert.ok(fs.existsSync(new URL("../" + f, import.meta.url)), f); }
  assert.equal(NK, 26);
});

test("every button of the game has one action",()=>{
  const dir=new URL("../assets/js/game/",import.meta.url),read=f=>fs.readFileSync(new URL(f,dir),"utf8"),used=new Set;
  for(const f of fs.readdirSync(dir))if(/\.js$/.test(f)&&f!=="world.js")for(const m of read(f).matchAll(/data-do="(\w+)"|dataset\.do="(\w+)"/g))used.add(m[1]||m[2]);
  const ui=read("ui.js"),dock=read("dock.js"),A=ui.slice(ui.indexOf("const DO={"),ui.indexOf("for(const k in dock.DO)")),B=dock.slice(dock.indexOf("DO:{"));
  const has=(s,n)=>new RegExp("[{,\\s]"+n+"(:|\\(|,)").test(s);
  assert.ok(used.size>30);for(const n of used)assert.ok(has(A,n)||has(B,n),"no action for "+n);
  // the build bar and the page do not use one name for two things
  const bar=[...B.slice(0,B.indexOf("\n",B.indexOf("redo:"))).matchAll(/[{,](\w+):\(?[\w,]*\)?=>/g)].map(m=>m[1]);assert.ok(bar.includes("shelf")&&bar.includes("piece"));for(const n of bar)assert.ok(!new RegExp("[{,\\s]"+n+":").test(A),n+" is used twice");
});
