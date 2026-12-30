#!/usr/bin/env node
// How fair is level 2 of "One Denmark" ("Molecules")? The computer plays whole games and writes who won: tests/data/one-mol-balance.json.
//   node tools/game/one-mol-balance.mjs [games for each strength]        200 take about three minutes on four cores
//   node tools/game/one-mol-balance.mjs learn [level]                    does reading the sentence win a contest? Simple people against three rivals
//   node tools/game/one-mol-balance.mjs begins                           searches where each character makes its first trial in a contest: run it again when the maps (react-data.js) have changed
//   node tools/game/one-mol-balance.mjs starts [trials]                  searches the fair beginnings in 1890 (1500 trials for each home region take about a minute)
// The last two write assets/js/game/one/mol-start.js. Every game has a seed, so each of them can be played again: tests/one-mol.test.mjs does that with the first ones. After a change of the rules, the maps or the claims run this file again.
import {Worker, isMainThread, parentPort, workerData} from "node:worker_threads"; import fs from "node:fs"; import os from "node:os"; import {createHash} from "node:crypto"; import {fileURLToPath} from "node:url";
import * as R from "../../assets/js/game/one/rules.js"; import * as C from "../../assets/js/game/one/council.js"; import * as W from "../../assets/js/game/one/week.js"; import * as M from "../../assets/js/game/one/mol.js";
import * as G from "../../assets/js/game/one/game.js"; import * as N from "../../assets/js/game/one/minds.js"; import * as X from "../../assets/js/game/one/race.js"; import {RX} from "../../assets/js/game/one/react-data.js"; import {CLAIMS} from "../../assets/js/game/one/claim-data.js"; import {START, BEGIN, RING} from "../../assets/js/game/one/mol-start.js";

const at = p => fileURLToPath(new URL("../../" + p, import.meta.url));
export const WHO = ["you", "engineer", "treasurer", "forester"], FILE = at("tests/data/one-mol-balance.json"), HANDS = ["", "careful", "knows", "careless", "nowork", "onlywork"];
const dice = s => { s = (s * 48271 + 7) % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
/** A person in a contest, as simple as can be. All begin where the ring stands (m.start) and go at most one mark beyond what has held.
 *  reads: goes where the sentence after the best trial points, by feel 1, 2 or 3 marks far; numbers: sees only its own results and tries somewhere 1 to 3 marks beside the best; copies: stands where the rivals stood on average in the round before;
 *  knows: begins at the best tested point, because it knows the chemistry, then reads; random: anywhere. */
export function move(kind, m, rnd) {
  const id = m.id, r = RX[id], nx = r.x.at.length, ny = r.y.at.length, mine = m.trials[0], cut = (v, n) => Math.max(0, Math.min(n - 1, Math.round(v))), l = r.limit, ax = l && l.axis === "x" ? 0 : 1;
  if (kind === "random") return [Math.floor(rnd() * nx), Math.floor(rnd() * ny)];
  const held = p => { if (!l) return p; let lim = l.safe; const T = m.trials.flat(), v = t => ax ? t.j : t.i; for (const t of T) if (!t.burst && (v(t) - lim) * l.dir > 0) lim = v(t); lim += l.dir; for (const t of T) if (t.burst && (lim - v(t)) * l.dir >= 0) lim = v(t) - l.dir; p = [...p]; if ((p[ax] - lim) * l.dir > 0) p[ax] = lim; return p; };
  const b = X.best(mine); if (!b) { if (mine.length) return held(m.start); if (kind !== "knows") return m.start; let z = null; r.score.forEach((w, j) => w.forEach((v, i) => { if (X.risky(id, i, j) === 0 && (!z || v > z.v)) z = {v, i, j}; })); return [z.i, z.j]; }
  if (kind === "copies") { const t = [1, 2, 3].map(c => m.trials[c][Math.min(m.trials[c].length, mine.length) - 1]).filter(t => t && !t.burst); return t.length ? held([cut(sum(t.map(x => x.i)) / t.length, nx), cut(sum(t.map(x => x.j)) / t.length, ny)]) : [b.i, b.j]; }
  const k = 1 + Math.floor(rnd() * 3), a = rnd() * 6.283, w = X.wayOf(id, b.why);
  return held(kind === "numbers" ? [cut(b.i + k * Math.cos(a), nx), cut(b.j + k * Math.sin(a), ny)] : w[0] || w[1] ? [cut(b.i + k * w[0], nx), cut(b.j + k * w[1], ny)] : [cut(b.i + (rnd() - .5) * 2, nx), cut(b.j + (rnd() - .5) * 2, ny)]);
}
/** The person plays a whole contest: four rounds with the others, then the trial more for the right equation. */
export function contest(S, m, kind, rnd) { for (let n = 0; n < m.rounds; n++) X.step(S, m, 0, move(kind, m, rnd)); if (kind !== "random") X.extra(m, 0, move(kind, m, rnd)); }
/** n contests of one person against the three rivals: how often it wins or shares the patent, what it and the rivals reach, and how good the first trials of the rivals are, which everybody can see. */
export function learn(id, kind, level = 1, n = 400) {
  const o = {won: 0, alone: 0, me: 0, rivals: 0, best: 0, first: 0, bang: 0, by: [0, 0, 0, 0]};
  for (let g = 0; g < n; g++) {
    const S = {rnd: g * 7919 + 13, level, y: RX[id].year, co: WHO.map(style => ({style}))}, m = X.race(S, id); contest(S, m, kind, dice(g * 31 + 7)); const x = X.result(m), riv = x.score.slice(1);
    for (const c of [x.win, x.tie]) if (c >= 0) o.by[c] += 100 / n; if (x.win === 0 || x.tie === 0) { o.won += 100 / n; if (x.tie < 0) o.alone += 100 / n; } o.me += x.score[0] / n; o.rivals += sum(riv) / 3 / n; o.best += Math.max(...riv) / n; o.first += sum([1, 2, 3].map(c => m.trials[c][0].score)) / 3 / n; o.bang += m.trials.slice(1).flat().filter(t => t.burst).length / n;
  } return o;
}
/** One game. hand: "" all four play as the rivals do; "careful": company 0 thinks as eagerly as a good person, reads the sentences in the contests and has the equation right; "knows": the same, but knows the best place of each contest before; "careless": tries at random and judges at random;
 *  "nowork": careful, but never builds a works; "onlywork": careful, but builds nothing but works after 1913. seat: which style sits where. */
export function game({seed, styles = WHO, level = 2, hand = "", home}) {
  const S = G.begin({mol: true, seed, styles, homes: [home ?? (seed * 5) % 12], level}), rnd = dice(seed * 31 + 5), me = hand ? 0 : -1, plays = hand && hand !== "careless", kind = hand === "knows" ? "knows" : plays ? "reads" : "random", d = {seed, law: {}, race: {}, mid: {}, won: []};
  const skip = hand === "nowork" ? k => !!R.KIND[k].mol : hand === "onlywork" ? k => !R.KIND[k].mol && S.y > 1913 : null;
  for (;;) {
    const ms = G.tick(S, me);
    if (hand) { N.lever(S, 0, 2); N.tidy(S, 0); if (hand !== "nowork") R.HOOK.change(S, 0); if (hand !== "careless" || S.y % 2) { S.co[0].skip = 0; think(S, skip); } N.woo(S, 0, 2); }
    for (const m of ms) {
      if (m.claim) { const x = CLAIMS.find(x => x.id === m.claim), ok = rnd() < (plays ? .75 : .5); G.answerClaim(S, m, me, hand ? (ok ? +x.true : 1 - x.true) : null); }
      if (m.type === "sign") G.answerSign(S, m, me, hand ? C.way(S, 0, m.id) : 0);
      else if (m.type === "race") { if (hand) { X.bet(m, rnd() < (hand === "knows" ? 1 : plays ? .7 : .33) ? m.bet.right : m.bet.ask.find(k => k !== m.bet.right)); contest(S, m, kind, rnd); } const x = G.answerRace(S, m, me); d.race[m.id] = [x.win, ...x.score.map(Math.round), sum(x.bursts), x.tie]; }
      else if (m.type === "tender") { const x = G.answerTender(S, m, me, hand ? M.askOf(S, 0, m.cap) : null); d.tender = [x.c, x.help]; }
      else if (m.type === "lot") G.answerLot(S, m, me, hand ? C.bid(S, 0, m) : 0);
      else if (m.type === "law") d.law[m.id] = +G.answerLaw(S, m, me, m.think[0] > 0, 0, []).pass;
      else { const f = hand ? W.forecast(S) : null, x = G.answerWeek(S, m, me, hand ? W.reserveOf(S, 0, f) : 0); d.won.push([x.won.energy, x.won.tech, x.won.goods]); d.dark = (d.dark || 0) + Math.max(...x.dark); }
    }
    if ([1930, 1950, 1970, 1990, 2010, 2030, 2050].includes(S.y)) { const k = {}, B = S.last.mol; for (const id in B.works) { const w = B.works[id], n = w.k + (w.src ? "-" + w.src : ""); const z = (k[n] ||= [0, 0, 0, 0]); z[0]++; z[1] += w.hours || 0; z[2] += w.profit || 0; z[3] += w.keep / R.KIND[w.k].om; } d.mid[S.y] = {k, bread: sum(B.home.bread) / B.need.bread, fuel: sum(B.home.fuel) / B.need.fuel, used: Math.round(S.used), broke: sum(S.co.map(o => o.broke)), goods: S.last.acc.map(a => Math.round(a.goods)), homes: [0, 1, 2, 3].map(c => Math.round(100 * R.homesOf(S, c))), trust: S.co.map(o => Math.round(o.trust)), money: [0, 1, 2, 3].map(c => +(S.co[c].money / (S.last.acc[c].homes || 1)).toFixed(2)), cover: S.last.acc.map(a => +a.cover.toFixed(2)), n: [0, 1, 2, 3].map(c => [S.plants.filter(p => p.c === c && !R.KIND[p.k].mol).length, S.plants.filter(p => p.c === c && R.KIND[p.k].mol).length])}; }
    if (G.over(S) || S.y >= R.Y1) break;
  }
  const t = G.table(S), lost = G.over(S) === "lost"; return {...d, win: lost ? "" : styles[t[0].c], seat: lost ? -1 : t[0].c, lost, y: S.y, used: S.used, points: [0, 1, 2, 3].map(c => R.points(S, c)), kinds: [0, 1, 2, 3].map(c => S.co[c].crowns.map(x => x[1]).join(","))};
}
const sum = l => l.reduce((a, b) => a + b, 0);
function think(S, skip) { if (!skip) return N.think(S, 0, 2, true); const keep = {}; for (const k in R.KIND) if (skip(k)) { keep[k] = R.KIND[k].from; R.KIND[k].from = 9999; } try { N.think(S, 0, 2, true); } finally { for (const k in keep) R.KIND[k].from = keep[k]; } }
/** The games of the file, in their order: the four characters change seats; then a careful and a careless player against rivals of each strength. */
export const four = (i, level = 2) => ({seed: i + 1, level, styles: [0, 1, 2, 3].map(j => WHO[(i + j) % 4])}), alone = (i, level, hand = "careful") => ({seed: i + 1, level, hand, styles: ["you", ...[1, 2, 3].map(j => WHO[1 + (i + j) % 3])]});
export const row = d => [d.win, d.lost ? d.y : 0, ...d.points];
export async function many(T, n = Math.min(4, os.cpus().length)) { const out = []; let next = 0, done = 0; if (!T.length) return out; await new Promise((ok, no) => { for (let w = 0; w < n; w++) { const x = new Worker(fileURLToPath(import.meta.url), {workerData: "games"}), give = () => { const l = []; while (l.length < 4 && next < T.length) l.push([next, T[next++]]); if (l.length) x.postMessage(l); else x.terminate(); }; x.on("error", no); x.on("message", l => { for (const [i, d] of l) { out[i] = d; done++; } if (done === T.length) ok(); give(); }); give(); } }); return out; }
// In the games and contests of this file company 0 is as good as the others when the computer plays it; on the page the own team of a player who does not want to play a contest himself is only as good as a calm rival (race.js)
X.RIVALS.equal = true;
// The first place needs a clear reason, because the game asks for it before the first trial. AXIS: the step out of each reason, as tools/game/one-reactions.mjs finds the reason. The step out of the true one has to help at least 1.6 times as much as any other; where the balance is the reason, nine tenths of it have to be reached; and more methanol than carbon monoxide has to form
const AXIS = {water: {leak: [1, 0], cold: [0, 1], heat: [-1, 0]}, ammonia: {slow: [1, 0], far: [0, 1]}, gas: {far: [1, 0], steam: [0, -1], dry: [0, 1]}, cell: {leak: [1, 0], heat: [-1, 0], cold: [0, 1], steam: [0, -1]}, methanol: {slow: [1, 0], far: [0, 1], side: [-1, 0]}};
export function clear(id, i, j) {
  const r = RX[id], a = AXIS[id], w = r.why[j][i]; if (!a) return true; if (!a[w]) return false; const v = (x, y) => r.got[y]?.[x] === undefined ? 0 : r.goal === "most" ? r.got[y][x] : 1 / r.got[y][x], g = k => v(i + a[k][0], j + a[k][1]) / v(i, j) - 1, o = Math.max(0, ...Object.keys(a).filter(k => k !== w).map(g));
  if (g(w) < 1.6 * o || g(w) <= 0) return false; if (w === "far" && r.got[j][i] < .895 * r.can[j][i]) return false; return id !== "methanol" || r.mix[j][i][4] < r.mix[j][i][2]; }
// ---------- the file mol-start.js
/** What a computer company reaches on average in a contest when it makes its first trial at a point of the map (0 to 1 on both axes). */
export function reach(id, style, at, level = 1, n = 50) { let s = 0; X.RIVALS.at = at; for (let g = 0; g < n; g++) { const S = {rnd: g * 7919 + 13, level, co: [{style}]}, m = X.race(S, id); for (let i = 0; i < m.rounds; i++) { const [a, b] = X.rival(S, m, 0); m.trials[0].push(X.trial(m, a, b)); m.round++; } const b = X.best(m.trials[0]); s += (b ? b.score : 0) / n; } X.RIVALS.at = null; return s; }
// what the rivals say before the first round (race-words.js, talk), as the part of the map where their first trial has to be: from and to along the two axes. "I keep the flame small": the cooler half
const TALK = {water: {engineer: [.6, 1, 0, 1], treasurer: [0, .4, 0, 1], forester: [0, 1, .6, 1]}, arc: {engineer: [.55, 1, 0, 1], treasurer: [0, .45, 0, 1], forester: [0, 1, 0, .4]}, ammonia: {engineer: [.55, 1, .5, 1], treasurer: [0, 1, 0, .45], forester: [0, .45, 0, 1]},
  gas: {engineer: [.55, 1, 0, 1], treasurer: [0, 1, 0, .4], forester: [0, 1, .6, 1]}, cell: {engineer: [.6, 1, 0, 1], treasurer: [0, .5, 0, 1], forester: [0, 1, .4, .75]}, methanol: {engineer: [.55, 1, .55, 1], treasurer: [0, 1, 0, .45], forester: [0, .4, 0, 1]}, plasma: {engineer: [.5, 1, .55, 1], treasurer: [0, .5, 0, 1], forester: [0, 1, .5, 1]}};
/** Where the rivals make their first trial. Wanted against steady rivals (rule of the game): whoever reads the sentence wins or shares about half of the contests, clearly more than whoever copies the rivals or looks only at numbers; the rivals reach about nine tenths of what somebody reaches who knows the reaction, a bit more in their best ones; each of them wins at least about every sixth contest; their first marks do not give the best place away and stand where their talk says. When the place of the ring that the map proposes (RX.ring) is too easy or too hard, a place near by with the same reason is taken (RING). */
export function begins(id, tries = 400) {
  const r = RX[id], nx = r.x.at.length, ny = r.y.at.length, rnd = dice(id.length * 97 + 3), out = (v, a, b) => Math.max(0, a - v, v - b), top = learn(id, "knows", 1, 150).me, keep = [BEGIN[id], RING[id]], cells = [], own = r.ring || X.ring(id), rings = [own];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const v = r.score[j][i], d = Math.hypot(i - r.best[0], j - r.best[1]); if (X.risky(id, i, j) === 0 && v > 8 && v < .8 * top && d > 2) cells.push({at: [+(i / (nx - 1)).toFixed(3), +(j / (ny - 1)).toFixed(3)], v}); }
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const v = r.score[j][i], d = Math.hypot(i - own[0], j - own[1]); if (d > 0 && d <= 3.2 && X.risky(id, i, j) === 0 && r.why[j][i] === r.why[own[1]][own[0]] && clear(id, i, j) && v > .28 * top && v < .68 * top) rings.push([i, j]); }
  const set = (b, q) => { BEGIN[id] = b; if (q[0] === own[0] && q[1] === own[1]) delete RING[id]; else RING[id] = q; }, far = q => q === own ? 0 : 3 + Math.hypot(q[0] - own[0], q[1] - own[1]);
  const L = Object.fromEntries(WHO.map(w => [w, cells.map(c => { const z = reach(id, w, c.at), t = (TALK[id] || {})[w] || [0, 1, 0, 1]; return {...c, z, p: Math.abs(z - top * [.88, .9, .93][X.GOOD[w][id] || 0]) + 80 * (out(c.at[0], t[0], t[1]) + out(c.at[1], t[2], t[3])) + .15 * Math.max(0, c.v - .6 * top)}; })]));
  const judge = n => { const a = learn(id, "reads", 1, n), c = learn(id, "copies", 1, n), u = learn(id, "numbers", 1, n >> 1); return {loss: 2 * out(a.won, 47, 54) + Math.max(0, c.won - a.won + 22) + Math.max(0, u.won - 14) + 1.5 * out(a.rivals, .86 * top, .92 * top) + sum([1, 2, 3].map(c => out(a.by[c], X.GOOD[WHO[c]][id] === 2 ? 22 : 17, 36))), a, c, u}; }, all = [];
  for (let n = 0; n < tries; n++) { const pick = {}, wild = n % 3 === 0 ? 12 : 5; for (const w of WHO) pick[w] = L[w].reduce((b, c) => { const k = c.p + wild * rnd(); return !b || k < b.k ? {c, k} : b; }, null).c; const b = Object.fromEntries(WHO.map(w => [w, pick[w].at])), q = rnd() < .4 ? own : rings[Math.floor(rnd() * rings.length)]; set(b, q); all.push({b, q, loss: judge(100).loss + .5 * sum(WHO.map(w => pick[w].p)) + far(q)}); }
  const best = all.sort((a, b) => a.loss - b.loss).slice(0, 10).map(x => { set(x.b, x.q); const j = judge(500); return {b: x.b, q: x.q === own ? null : x.q, ...j, loss: j.loss + far(x.q)}; }).sort((a, b) => a.loss - b.loss)[0]; BEGIN[id] = keep[0]; if (keep[1]) RING[id] = keep[1]; else delete RING[id]; return best;
}
const START_TEXT = (start, begin, ring) => `// Level 2 of the mode One Denmark: how it begins. Written by tools/game/one-mol-balance.mjs (starts, begins)\n// START: level 2 begins in 1890, after forty years that the computer has played by the rules of level 1. For each home region of the player: seed and home regions of the three rivals after which the four companies are most alike.\nexport const START={${Object.keys(start).map(Number).sort((a, b) => a - b).map(h => h + ":" + JSON.stringify(start[h])).join(",\n")}};\n// BEGIN: where each character makes its first trial in a contest (part of the way along the two axes): near the best point for the reactions it is good at\nexport const BEGIN={${Object.keys(begin).map(id => id + ":" + JSON.stringify(begin[id]).replace(/"/g, "")).join(",\n")}};\n// RING: where the ring of the player stands first, when it is not the place that the map proposes (RX.ring in react-data.js)\nexport const RING=${JSON.stringify(ring).replace(/"/g, "")};\n`;
/** Beginnings in 1890 for one home region of the player: the computer plays the forty years before with rivals in regions chosen at random; the ones after which the four companies are most alike are kept. */
export function starts(h, trials = 1500, keep = 8) {
  const l = []; let s = (h * 7919 + 17) % 2147483647; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, span = a => Math.max(...a) - Math.min(...a);
  for (let i = 0; i < trials; i++) {
    const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(r => r !== h), o = [1 + Math.floor(rnd() * 99999)]; while (o.length < 4) o.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
    const S = M.prelude({seed: o[0], homes: [h, ...o.slice(1)]}), each = f => [0, 1, 2, 3].map(f);
    l.push({o, v: span(each(c => R.homesOf(S, c))) + .15 * span(each(c => S.last.acc[c].cover)) + .004 * span(each(c => S.plants.filter(p => p.c === c).length))});
  }
  return l.sort((a, b) => a.v - b.v).slice(0, keep);
}
const share = (l, f) => l.length ? +(l.filter(f).length / l.length).toFixed(3) : 0;
/** Which counted numbers of the contests and which claims the games were played with: when somebody has changed them since, the games of the file cannot be played again. */
export const data = () => createHash("sha1").update(JSON.stringify([Object.entries(RX).map(([id, r]) => [id, r.score, r.why, r.way, r.limit, r.ring, r.eq, r.got, r.can]), CLAIMS.map(c => [c.id, c.from, c.to, c.who, c.true, c.about, c.tag])])).digest("hex").slice(0, 12);
/** The games of the file: k for each strength with the computer alone, half as many for each kind of person in seat 0 (the kinds in "others" only against steady rivals); k for the careful person against steady rivals, the number that matters most. */
export async function balance(k) {
  const h = Math.ceil(k / 2), T = [], part = {}, add = (name, n, f) => { part[name] = [T.length, n]; for (let i = 0; i < n; i++) T.push(f(i)); };
  for (const l of [0, 1, 2]) { add("four" + l, k, i => four(i, l)); for (const hand of ["careful", "careless"]) add(hand + l, hand === "careful" && l === 1 ? k : h, i => alone(i, l, hand)); }
  for (const hand of ["knows", "nowork", "onlywork"]) add(hand, h, i => alone(i, 1, hand));
  const games = await many(T), cut = name => games.slice(part[name][0], part[name][0] + part[name][1]), seat = name => ({wins: share(cut(name), d => d.seat === 0), lost: share(cut(name), d => d.lost)});
  return {cut, file: {about: "Test games of level 2 of the mode One Denmark, written by tools/game/one-mol-balance.mjs. four: the computer plays all seats; careful, careless and others: a kind of person sits in seat 0. bread: part of the games in which fertiliser is still made in Denmark in 2050. A row of a game: the character that won (nobody when the CO2 account was empty), the year in which the account was empty (0: never), the points of the four seats.", games: k, person: h, data: data(),
    four: [0, 1, 2].map(l => ({level: l, wins: Object.fromEntries(WHO.map(s => [s, share(cut("four" + l), d => d.win === s)])), lost: share(cut("four" + l), d => d.lost), bread: share(cut("four" + l).filter(d => d.mid[2050]), d => d.mid[2050].bread > .03)})),
    careful: [0, 1, 2].map(l => ({level: l, ...seat("careful" + l)})), careless: [0, 1, 2].map(l => ({level: l, ...seat("careless" + l)})), others: Object.fromEntries(["knows", "nowork", "onlywork"].map(n => [n, {level: 1, ...seat(n)}])),
    first: {four: [0, 1, 2].map(l => cut("four" + l).slice(0, 4).map(row)), careful: [0, 1, 2].map(l => cut("careful" + l).slice(0, 3).map(row))}}};
}

if (!isMainThread && workerData === "games") parentPort.on("message", l => parentPort.postMessage(l.map(([i, t]) => [i, game(t)])));
/** Runs a list of jobs in workers: f names what the worker does with a job. */
async function spread(f, jobs, done, extra) { const out = {}; let next = 0; await Promise.all(Array.from({length: Math.min(4, jobs.length)}, () => new Promise((ok, no) => { const x = new Worker(fileURLToPath(import.meta.url), {workerData: {f, extra}}), give = () => next < jobs.length ? x.postMessage(jobs[next++]) : (x.terminate(), ok()); x.on("error", no); x.on("message", ([j, v]) => { out[j] = v; done(j, v); give(); }); give(); }))); return out; }
const JOBS = {starts: (h, trials) => starts(h, trials), begins: id => begins(id)}, START_FILE = at("assets/js/game/one/mol-start.js"), pc = v => String(Math.round(v)).padStart(3);
if (!isMainThread && workerData?.f) parentPort.on("message", j => parentPort.postMessage([j, JOBS[workerData.f](j, workerData.extra)]));
else if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2] === "starts") {
  const o = await spread("starts", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], (h, l) => console.log("home region", h, "difference between the companies", l.map(q => q.v.toFixed(3)).join(" ")), +process.argv[3] || 1500);
  fs.writeFileSync(START_FILE, START_TEXT(Object.fromEntries(Object.keys(o).map(h => [h, o[h].map(q => q.o)])), BEGIN, RING));
}
else if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2] === "begins") {
  const o = await spread("begins", X.IDS, (id, b) => console.log(id.padEnd(9), "won or shared in %: reads", pc(b.a.won), "copies", pc(b.c.won), "numbers", pc(b.u.won), "| the rivals reach", pc(b.a.rivals), "their first trials", pc(b.a.first), "| engineer, treasurer, forester win", b.a.by.slice(1).map(pc).join(""), "| ring", b.q ? "moved to " + b.q : "as in the map", "| loss", b.loss.toFixed(1)));
  fs.writeFileSync(START_FILE, START_TEXT(START, Object.fromEntries(X.IDS.map(id => [id, o[id].b])), Object.fromEntries(X.IDS.filter(id => o[id].q).map(id => [id, o[id].q]))));
}
else if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2] === "learn") {
  const level = +(process.argv[3] ?? 1); console.log("rivals:", ["calm", "steady", "strong"][level], "| won or shared (won alone) in %, five trials of the person, four of each rival");
  for (const id of X.IDS) { const l = ["numbers", "copies", "reads", "knows"].map(k => [k, learn(id, k, level)]), a = l[2][1]; console.log(id.padEnd(9), l.map(([k, x]) => `${k} ${pc(x.won)} (${pc(x.alone)})`).join("  "), "| the reader reaches", pc(a.me), "the rivals", pc(a.rivals), "their best", pc(a.best), "their first trials", pc(a.first), "bangs", a.bang.toFixed(2)); }
}
else if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
  const {file} = await balance(+process.argv[2] || 200); fs.writeFileSync(FILE, JSON.stringify(file, null, 1).replace(/\[\s+([^\[\]{}]*?)\s+\]/g, (m, x) => "[" + x.replace(/\s*\n\s*/g, " ") + "]") + "\n");
  for (const k of ["four", "careful", "careless", "others"]) console.log(k, JSON.stringify(file[k]));
}
