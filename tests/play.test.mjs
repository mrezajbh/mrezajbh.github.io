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
import {g, calc, copyP, ALL, KINDS, TECH, TI, REQ} from "../assets/js/game/state.js";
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
  const T = []; let y = E.start(); while (y.t < N) { const Q = L.history(y); if (y.t === 17) Q.crew = P.crew; T.push(C.encodeTurn(y, Q, y.t < 17)); y = E.step(y, Q); }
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
  for (const n of ["drag", "crew", "layers", "agent", "auto", "tree", "race", "visit"]) for (const t of ["", "-n"]) for (const e of ["avif", "webp"]) { const f = `assets/img/game/play/${n}${t}.${e}`; assert.ok(html.includes(f), f); assert.ok(fs.existsSync(new URL("../" + f, import.meta.url)), f); }
  assert.equal(NK, 29);
});

test("leaving the game focuses the first visible start button, skipping a hidden resume", () => {
  const html = fs.readFileSync(new URL("../game.html", import.meta.url), "utf8");
  const ui = fs.readFileSync(new URL("../assets/js/game/ui.js", import.meta.url), "utf8");
  const hero = html.slice(html.indexOf('class="g-hero"'), html.indexOf('class="g-bar"'));
  const buttons = [...hero.matchAll(/<button\b[^>]*class="btn\b[^>]*>/g)].map(m => m[0]);
  assert.match(buttons[0], /data-do="resume"/);
  assert.match(buttons.find(b => !/\bhidden\b/.test(b)), /data-do="live"/);
  const leave = ui.split("function leave()")[1].split("\n}")[0];
  assert.ok(leave.split("hero();")[1].includes('q(".g-hero .btn:not([hidden])")?.focus('));
});

test("a planned piece can be carried from town to town, and off the plan again", () => {
  for (const [t, who] of [[3, "treasurer"], [9, "engineer"], [14, "engineer"], [17, "forester"], [18, "engineer"]]) {
    const s = real(t), plan = solve(s, null, who, 300).plan, year = 1850 + 10 * t; open(s, copyP(plan)); const quiet = E.plan(s); let moves = 0, off = 0;
    const all = (P, k) => sum(ALL.map(a => Math.max(0, P.n[k * A + a]) * E.unitOf(k, a, t))), told = P => C.encodeTurn(s, P);
    for (const a of ALL) for (const x of B.list(a)) {
      if (x.p.k === "crew") continue; const p = B.lifted(x.p.id, a, x.gw < 0), name = `${B.nameOf(p)} in ${a}, ${year}`; open(s, copyP(plan));
      assert.equal(B.can(p, a), false); assert.equal(typeof B.why(p, a), "string"); assert.ok(B.canAll(p));
      B.put(g.P, p, -1); assert.ok(!B.list(a).some(y => y.p.id === p.id && y.gw < 0 === x.gw < 0), name + " is still planned"); off++;
      if (p.k !== "link") { const back = copyP(plan); p.k === "n" ? back.n[p.v * A + a] = 0 : back[p.k][a] = quiet[p.k][a]; assert.equal(told(g.P), told(back), name + ": something else has changed"); }
      for (const b of ALL) {
        if (b !== a && (a + b) % 2) continue; open(s, copyP(plan)); if (!B.can(p, b)) continue; assert.ok(b !== a && !p.shut && p.k !== "link"); B.put(g.P, p, b); moves++;
        assert.equal(told(C.decodeTurn(s, told(g.P))), told(g.P)); const P = copyP(plan);
        if (p.k === "n") {
          const k = p.v, u = Math.max(E.unitOf(k, a, t), E.unitOf(k, b, t)), cap = E.POT[b][KINDS[k]]; assert.ok(Math.abs(all(g.P, k) - all(plan, k)) <= u * (1 + 1e-9), `${name} to ${b}: ${all(plan, k)} became ${all(g.P, k)}`);
          if (cap !== undefined && KINDS[k] !== "windmill") assert.ok(E.standing(s, k, b, t) + g.P.n[k * A + b] * E.unitOf(k, b, t) <= cap * (1 + 1e-9) + 1e-9, name + ": more than there is room for");
          for (const c of [a, b]) P.n[k * A + c] = g.P.n[k * A + c];
        } else { assert.equal(g.P[p.k][b], p.v); assert.equal(g.P[p.k][a], quiet[p.k][a]); for (const c of [a, b]) P[p.k][c] = g.P[p.k][c]; }
        assert.equal(told(g.P), told(P), `${name} to ${b}: something else has changed`);
      }
    }
    assert.ok(off > 12 && moves > 40, `only ${off} pieces and ${moves} moves in ${year}`);
  }
});

test("the technology tree shows every technology once, with what the rules ask for", async () => {
  const T = await import("../assets/js/game/tree.js"), ids = T.LANES.flatMap(l => l[2]), seen = new Set; assert.equal(new Set(ids).size, TECH.length); assert.equal(ids.length, TECH.length);
  for (const id of ids) {
    const i = TI[id]; assert.ok(i >= 0, id); const O = T.opens(i); assert.ok(O.length > 0, id + " opens nothing"); assert.ok(O.some(p => p.id === B.sign(i).id), id + ": its picture shows a piece that it does not open"); O.forEach(p => seen.add(p.id));
    // what it needs comes earlier, for pioneers and for everybody, so there is no circle; and the tree shows both directions of the same line
    for (const n of T.needs(i)) { assert.ok(TECH[n][1] <= TECH[i][1] && TECH[n][2] <= TECH[i][2] && n !== i, `${id} needs ${TECH[n][0]}`); assert.ok(T.leads(n).includes(i)); }
    // a piece that needs this technology needs all that the tree names as well
    if (id !== "hvdc") for (const p of O) for (const n of T.needs(i)) assert.ok(B.wants(p).includes(n), `${p.id} does not need ${TECH[n][0]}`);
  }
  // pieces that no technology opens need none
  for (const k of KINDS.keys()) if (!seen.has("k" + k)) assert.equal(B.wants(B.parse("k" + k)).length, 0, KINDS[k]);
  for (const k of ["h", "w", "r", "i", "f"]) REQ[k].forEach((_, v) => { if (!seen.has(k + v)) assert.equal(B.wants(B.parse(k + v)).length, 0, k + v); });
});

test("a visit shows the numbers of the Denmark that is visited", async () => {
  const V = await import("../assets/js/game/views.js"), from = real(17), S = {}, was = {}; g.race = {from: 17};
  for (const who of ROLES) { const y = answer(Ag.race(from, who)); S[who] = {S: y.S, was: from, x: y.x}; g.race[who] = {S: y.S, was: from, T: [y.x], log: [[y.S.deg, y.S.wel / y.S.ref]]}; }
  S.real = {S: real(18), was: from}; const mine = E.step(from, E.plan(from)); g.S = mine; g.P = null; g.phase = "report"; g.turns = [C.encodeTurn(from, E.plan(from))]; g.gas = [mine.last.co2];
  for (const w of [...ROLES, "real"]) {
    g.seen = w; const text = V.report(false, S[w]).replace(/<[^>]+>/g, " "), top = V.bar(S[w]).replace(/<[^>]+>/g, " ");
    assert.ok(text.includes(V.whose(w).replace("The real Denmark", "real Denmark")), w); assert.ok(top.includes(V.whose(w)), w); const n = Math.abs(S[w].S.last.co2.net), has = x => [3, 2].some(d => x.includes(String(Number(n.toPrecision(d))))); assert.ok(has(top) && has(text), `${w}: ${n} is not shown`);
  }
  g.seen = ""; g.race = null; g.phase = "plan"; g.turns = []; g.gas = [];
});

test("a game that an agent has played for the most part does not count among the games of players", () => {
  // three games from 1950 with the real choices until the 2020s: the player plays all ten decades, seven of them, or four
  const game = own => { const T = []; let s = E.start(); while (s.t < N) { const P = L.history(s); if (s.t >= 10) P.d.fill(1); T.push(C.encodeTurn(s, P, s.t < 10 || s.t >= 10 + own)); s = E.step(s, P); } return {id: String(own), v: C.VERSION, g: C.join(T, 0)}; };
  const {R, games} = study([10, 7, 4].map(game)); assert.equal(R.refused, 0); assert.equal(R.games, 2); assert.equal(R.aided, 1); assert.deepEqual(games.map(x => x.own).sort(), [10, 7]);
});

test("the layers of the map show the numbers of the rules", async () => {
  const {LAYERS, layer} = await import("../assets/js/game/layers.js"), K = k => KINDS.indexOf(k), at = t => ({now: g.S, S: g.R, R: g.last, t});
  for (const t of [0, 3, 10, 17, 19]) {
    const s = real(t); open(s, t > 2 ? L.history(s) : E.plan(s)); const x = at(t), get = id => layer(id, x);
    for (const [id] of LAYERS) { const y = get(id), hi = Math.max(...y.v); assert.equal(y.v.length, A); assert.ok(y.say.every(w => typeof w === "string" && w.length > 0 && !/NaN|undefined/.test(w)), id + ": " + y.say); assert.ok(y.tint.every(v => v === -1 || v >= 0 && v <= 1), id); if (y.ends[0] !== y.ends[1]) assert.ok(near(y.tint[y.v.indexOf(hi)], 1)); }
    assert.ok(near(sum(get("people").v), 1e6 * sum(E.PEOPLE.map(p => p[t])))); assert.deepEqual(get("life").v, [...s.clock]);
    // the room that is left is the room of the build bar, also with a plan on the map
    for (const k of ["sea", "forest"]) get(k).v.forEach((v, a) => assert.ok(Math.abs(v - B.room(K(k), a)) <= 1e-6 * Math.max(1, v), `${k} in ${a}, ${1850 + 10 * t}: ${v}, ${B.room(K(k), a)}`));
    get("chimneys").v.forEach((v, a) => assert.equal(v, g.last.area[a].stack));
    assert.equal(/technology comes by 2000/.test(get("sea").text), !g.last.known[TI.sea]);
  }
});

test("an agent that plays on by itself plays the game that it plays in the race, marks its decades, and stops when it is told", async () => {
  const {createPilot} = await import("../assets/js/game/pilot.js"), was = {doc: globalThis.document, time: globalThis.setTimeout}, el = () => ({classList: {toggle() {}}, dataset: {}, setAttribute() {}, append() {}, contains: () => false, querySelector: () => null, parentNode: {classList: {toggle() {}}}});
  globalThis.document = {createElement: el, hidden: false, activeElement: null}; globalThis.setTimeout = f => was.time(f, 0);
  try {
    const who = "forester"; let turns = [], over = null, done, calls = 0; const end = new Promise(r => { done = r; });
    const o = {panel: el(), on: () => g.phase === "plan", calm: () => false, small: () => false, say() {}, draw() {}, land() {}, stopped: w => { over = w; }, mates: {talk() {}, hurry() {}, stop() {}, lay: async goal => { g.P = copyP(goal); }, foreman: async () => {}},
      own: async w => { calls++; return solve(g.S, null, w); }, next() { g.P = E.plan(g.S); g.helped = false; g.phase = "plan"; calc(); pilot.turn(); }, play() { turns.push(C.encodeTurn(g.S, g.P, g.helped)); g.S = E.step(g.S, g.P); g.phase = "report"; g.S.t < N ? pilot.landed() : done(); }};
    const pilot = createPilot(o); g.S = real(17); g.phase = "plan"; g.P = E.plan(g.S); g.undo = []; g.hand = {}; g.auto = ""; calc(); pilot.go(who); await end;
    assert.equal(turns.length, 3); assert.ok(turns.every(x => x[0] === "~"), "a decade is not marked"); assert.deepEqual(g.hand, {17: who, 18: who, 19: who});
    let r = real(17); while (r.t < N) r = answer(Ag.race(r, who)).S; assert.equal(key(g.S), key(r));
    // it is told to stop while it thinks: nothing more is played, and the plan of the player is one step back
    turns = []; calls = 0; g.S = real(18); g.phase = "plan"; g.P = E.plan(g.S); B.put(g.P, B.parse("k" + KINDS.indexOf("wind")), 5); const mine = C.encodeTurn(g.S, g.P); g.undo = []; g.hand = {}; g.auto = ""; calc(); pilot.go(who); assert.equal(C.encodeTurn(g.S, g.undo[0][0]), mine); pilot.stop();
    await new Promise(f => was.time(f, 60)); assert.equal(calls, 1); assert.equal(turns.length, 0); assert.equal(over, who); assert.equal(g.auto, "");
  } finally { globalThis.document = was.doc; globalThis.setTimeout = was.time; Object.assign(g, {auto: "", hand: {}, undo: [], phase: "plan"}); }
});

test("every button of the game has one action", () => {
  const dir = new URL("../assets/js/game/", import.meta.url), read = f => fs.readFileSync(new URL(f, dir), "utf8"), used = new Set;
  for (const f of fs.readdirSync(dir)) if (/\.js$/.test(f) && f !== "world.js") for (const m of read(f).matchAll(/data-do="(\w+)"|dataset\.do="(\w+)"/g)) used.add(m[1] || m[2]);
  const ui = read("ui.js"), dock = read("dock.js"), page = ui.slice(ui.indexOf("const DO={"), ui.indexOf("for(const k in dock.DO)")), bar = dock.slice(dock.indexOf("DO:{")), has = (x, n) => new RegExp("[{,\\s]" + n + "(:|\\(|,)").test(x);
  assert.ok(used.size > 30); for (const n of used) assert.ok(has(page, n) || has(bar, n), "no action for " + n);
  // the build bar and the page do not use one name for two things
  const names = [...bar.slice(0, bar.indexOf("\n", bar.indexOf("redo:"))).matchAll(/[{,](\w+):\(?[\w,]*\)?=>/g)].map(m => m[1]); assert.ok(names.includes("shelf") && names.includes("piece")); for (const n of names) assert.ok(!new RegExp("[{,\\s]" + n + ":").test(page), n + " is used twice");
});
