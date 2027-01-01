#!/usr/bin/env node
// What wins the main game, and what keeps Denmark cool? An experiment with the computer's own games. It leads a company with habits that are drawn at random (habits.js): many or few offices, much or little wind, a high or a low price, 17 habits in all.
//   node tools/game/four-learn.mjs part 2 20 h2.json     the second of twenty parts of the experiment, about two and a half minutes on four cores
//   node tools/game/four-learn.mjs search best.json h1.json … h20.json     the habits that should win most, those that should keep Denmark coolest, and those that should do both and keep the light on
//   node tools/game/four-learn.mjs again 1 10 best.json b1.json     those habits in new games, in ten parts
//   node tools/game/four-learn.mjs join best.json h1.json … h20.json b1.json … b10.json     all the sums, into assets/data/main-game-habits.json
//   node tools/game/four-learn.mjs works     afterwards: what all works for hydrogen, ammonia and fuel do to Denmark's CO2, in three times 60 games (about three minutes), into the same file
//   node tools/game/four-learn.mjs same     after a change that changes no game: plays five of the games again and writes the new key
// Two runs: in "you" the player's company has the drawn habits and the three rivals play as always; in "all" all four companies have them. "usual": the same company with the habits of the computer that plays for you.
import fs from "node:fs"; import {fileURLToPath} from "node:url"; import {VERSION} from "../../assets/js/game/four/rules.js"; import {key, play, pretty} from "./four-play.mjs"; import {HABITS, USUAL, units} from "../../assets/js/game/four/habits.js";

/** n rows with a number from 0 to 1 for each habit: the scale of each habit is cut into n equal steps, and each step is used exactly once (Latin hypercube sampling: McKay, Beckman and Conover 1979). */
export function design(n, seed = 1) { const o = Array.from({length: n}, () => []); HABITS.forEach((_, j) => { let s = (seed * 7919 + j * 104729) % 2147483647 || 1; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647, l = Array.from({length: n}, (_, i) => i); for (let i = 0; i < 20; i++) rnd(); for (let i = n - 1; i > 0; i--) { const q = Math.floor(rnd() * (i + 1)); [l[i], l[q]] = [l[q], l[i]]; } l.forEach((x, i) => o[i].push(+((x + .5) / n).toFixed(5))); }); return o; }

export const FILE = fileURLToPath(new URL("../../assets/data/main-game-habits.json", import.meta.url));
export const N = {you: 4000, all: 2000, usual: 600}, seed = {you: i => 300001 + 7 * i, all: i => 400003 + 7 * i, usual: i => 500009 + 7 * i};
/** The games of the experiment, in their order. */
export function plan() { const T = [], Y = design(N.you, 1), A = design(N.all, 2); for (let i = 0; i < N.you; i++) T.push({seed: seed.you(i), level: 1, how: "careful", habits: Y[i]}); for (let i = 0; i < N.all; i++) T.push({seed: seed.all(i), level: 1, how: "careful", habits: A[i], all: true}); for (let i = 0; i < N.usual; i++) T.push({seed: seed.usual(i), level: 1, how: "careful", habits: "usual"}); return T; }

// ---------- the sums
const sum = l => l.reduce((a, b) => a + b, 0), mean = l => sum(l) / l.length;
/** The mean of a list and the half width of its 95% interval. */
export const middle = l => { const m = mean(l); return [m, 1.96 * Math.sqrt(sum(l.map(x => (x - m) ** 2)) / (l.length - 1) / l.length)]; };
/** The games in five equal groups by one habit, from little to much: how often or how much, with the half width of the 95% interval, and what the company did there. */
export const fifths = (U, j, y, did) => [0, 1, 2, 3, 4].map(q => { const l = U.map((_, i) => i).filter(i => Math.min(4, Math.floor(U[i][j] * 5)) === q); return {n: l.length, y: middle(l.map(i => y[i])), did: mean(l.map(i => did[i][j]))}; });
/** Solves A x = b for every column of B; A is symmetric and positive (Cholesky). */
export function solve(A, B) {
  const n = A.length, L = A.map(r => r.slice()); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = L[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; if (i === j) { if (!(s > 0)) throw new Error("not positive"); L[i][i] = Math.sqrt(s); } else L[i][j] = s / L[j][j]; }
  return B.map(b => { const x = b.slice(); for (let i = 0; i < n; i++) { for (let k = 0; k < i; k++) x[i] -= L[i][k] * x[k]; x[i] /= L[i][i]; } for (let i = n - 1; i >= 0; i--) { for (let k = i + 1; k < n; k++) x[i] -= L[k][i] * x[k]; x[i] /= L[i][i]; } return x; });
}
const normal = (X, y) => { const n = X[0].length, A = Array.from({length: n}, () => new Array(n).fill(0)), b = new Array(n).fill(0); X.forEach((r, i) => { for (let j = 0; j < n; j++) { const v = r[j]; if (!v) continue; b[j] += v * y[i]; for (let k = 0; k <= j; k++) A[j][k] += v * r[k]; } }); for (let j = 0; j < n; j++) for (let k = 0; k < j; k++) A[k][j] = A[j][k]; return [A, b]; };
/** What each habit does by itself: all habits at once in one line of best fit with a bend for each (ordinary least squares). Answers the step from the middle of the lowest to the middle of the highest fifth, with its standard error. */
export function effects(U, y) {
  const X = U.map(u => [1, ...u.map(v => v - .5), ...u.map(v => (v - .5) ** 2 - 1 / 12)]), [A, b] = normal(X, y), n = b.length, h = U[0].length, x = solve(A, [b, ...U[0].map((_, j) => b.map((_, i) => +(i === j + 1)))]), s2 = sum(X.map((r, i) => (y[i] - sum(r.map((v, j) => v * x[0][j]))) ** 2)) / (y.length - n);
  return Array.from({length: h}, (_, j) => [.8 * x[0][j + 1], .8 * Math.sqrt(s2 * x[j + 1][j + 1])]);
}
/** The terms of a response surface (Box and Wilson 1951): every habit, its square, and the product of every two. */
export const terms = u => { const x = u.map(v => 2 * v - 1), o = [1, ...x]; for (let i = 0; i < x.length; i++) for (let j = i; j < x.length; j++) o.push(x[i] * x[j] - (i === j ? 1 / 3 : 0)); return o; };
/** The surface through the games: every habit with its square, and a product of two habits only where it stands out from chance, by more than 3.5 standard errors. (With all 136 products it did worse on games that it had not seen.) */
export function surface(U, y, least = 3.5) {
  const X = U.map(terms), h = U[0].length, n = X[0].length, K = []; for (let i = 0, q = h + 1; i < h; q += h - i++) K.push(q); const own = new Set(K); for (let i = 0; i <= h; i++) K.push(i);
  const fit = () => { const [A, b] = normal(X.map(r => K.map(k => r[k])), y), w = solve(A, [b])[0], o = new Array(n).fill(0); K.forEach((k, i) => o[k] = w[i]); return o; };
  const b = fit(), rest = y.map((v, i) => v - sum(K.map(k => X[i][k] * b[k]))), s = Math.sqrt(mean(rest.map(v => v * v))), had = K.length;
  for (let q = h + 1; q < n; q++) if (!own.has(q)) { let xx = 0, xy = 0; X.forEach((r, i) => { xx += r[q] * r[q]; xy += r[q] * rest[i]; }); if (Math.abs(xy) > least * s * Math.sqrt(xx)) K.push(q); }
  return K.length > had ? fit() : b;
}
/** The products of two habits that a surface holds: which two, and how strong. */
export const pairs = (b, h = HABITS.length) => { const o = []; for (let i = 0, q = h + 1; i < h; i++) for (let j = i; j < h; j++, q++) if (i !== j && b[q]) o.push([i, j, b[q]]); return o.sort((x, y) => Math.abs(y[2]) - Math.abs(x[2])); };
export const guess = (b, u) => sum(terms(u).map((v, i) => v * b[i]));
/** The part of the differences between games that the surface explains in games it has not seen. */
export const r2 = (b, U, y) => { const m = mean(y); return 1 - sum(U.map((u, i) => (y[i] - guess(b, u)) ** 2)) / sum(y.map(v => (v - m) ** 2)); };
/** What a surface promises for some habits; in place of a surface a sum of several can be given as a function. */
const worth = b => typeof b === "function" ? b : u => guess(b, u);
/** The habits for which the surface promises most, each at one of the five steps that a player can choose (the middle of a fifth): step by step uphill from many games. */
export function best(b, starts) { const G = [.1, .3, .5, .7, .9], at = worth(b); let top = null; for (const s of starts) { const u = s.map(v => G[Math.min(4, Math.floor(v * 5))]); let v = at(u), on = true; while (on) { on = false; for (let j = 0; j < u.length; j++) { const was = u[j]; let m = was; for (const g of G) { u[j] = g; const x = at(u); if (x > v + 1e-9) { v = x; m = g; on = true; } } u[j] = m; } } if (!top || v > top.v) top = {v, u: u.slice()}; } return top; }

// ---------- what a game is asked
/** first: the company came first; hot: Denmark became too warm and all lost together; lead: points ahead of the best rival; the company's own homes, tonnes of CO2 a year for each of its people, hours a year in the dark (when all four have the same habits, the mean of the four) and bill for a home in 2050; deg: the warming at the end (a game that becomes too warm ends at that moment); town: the year that the towns live in, on average. */
export const ASK = {first: x => +(x.win === "you"), hot: x => +(x.lost > 0), lead: x => x.points[0] - Math.max(...x.points.slice(1)), points: x => x.points[0], homes: x => x.homes[0], air: x => x.air, dark: x => x.dark[0], deg: x => x.deg, town: x => x.town};
export const SEEN = i => i % 4 !== 3; const FOUR = {...ASK, dark: x => mean(x.dark)}, col = (R, k, Q = ASK) => R.map(Q[k]), rd = (x, d = 4) => +x.toFixed(d), two = ([a, b], d) => [rd(a, d), rd(b, d)];
/** The surfaces over the 17 habits: learnt from three of four games, tried on the fourth, and for the search of the best habits learnt again from all. */
export function learn(U, y) { const a = U.filter((_, i) => SEEN(i)), b = U.filter((_, i) => !SEEN(i)), f = surface(a, y.filter((_, i) => SEEN(i))), yb = y.filter((_, i) => !SEEN(i)); return {n: [a.length, b.length], r2: r2(f, b, yb), rank: b.map((u, i) => [guess(f, u), i]).sort((p, q) => q[0] - p[0]).map(p => p[1]), rest: yb, b: surface(U, y)}; }
/** The same without what hardly matters: habits go back to the usual step, the least important first, as long as that costs less than a thirtieth of all that the change of habits promises. */
export function simple(b, u0) { const u = u0.slice(), mid = units(USUAL).map(x => +x.toFixed(1)), at = worth(b), least = (at(u) - at(mid)) / 30; for (;;) { const v = at(u), l = u.map((x, j) => x === mid[j] ? null : [v - at(u.map((y, i) => i === j ? mid[j] : y)), j]).filter(Boolean).sort((a, c) => a[0] - c[0]); if (!l.length || l[0][0] >= least) return u; u[l[0][1]] = mid[l[0][1]]; } }
/** The habits that the surfaces promise most of. win: the largest lead for one company; cool: the least warming when all four have them, whatever else it costs; both: both at once, each measured by how much it differs from game to game, and only habits with which the homes of Denmark sit in the dark no longer than with the usual ones (a surface through the logarithm of one plus those hours). */
export function search(R) {
  const P = plan(), Y = P.slice(0, N.you).map(t => t.habits), A = P.slice(N.you, N.you + N.all).map(t => t.habits), l = surface(Y, col(R.slice(0, N.you), "lead")), c = surface(A, col(R.slice(N.you, N.you + N.all), "deg").map(x => -x)), sd = (b, U) => { const g = U.map(u => guess(b, u)), m = mean(g); return Math.sqrt(mean(g.map(x => (x - m) ** 2))); }, sl = sd(l, Y), sc = sd(c, A), from = Y.slice(0, 200);
  const k = surface(A, R.slice(N.you, N.you + N.all).map(x => Math.log(1 + mean(x.dark)))), usual = guess(k, units(USUAL).map(x => +x.toFixed(1))), dark = u => 100 * Math.max(0, guess(k, u) - usual);
  const find = b => simple(b, best(b, from).u);
  return {win: find(l), both: find(u => guess(l, u) / sl + guess(c, u) / sc - dark(u)), cool: find(c)};
}
/** The second round: those habits in games that no surface has seen. In 600 games one company has them, in the same games as the usual habits; in 300 more all four have them, and in the same 300 games the usual ones. */
export const M = {you: 600, all: 300}, SETS = ["win", "both", "cool"];
export function round(B) { const T = [], all = h => { for (let i = 0; i < M.all; i++) T.push({seed: 600011 + 7 * i, level: 1, how: "careful", habits: h, all: true}); }; for (const k of SETS) { for (let i = 0; i < M.you; i++) T.push({seed: seed.usual(i), level: 1, how: "careful", habits: B[k]}); all(B[k]); } all("usual"); return T; }
/** All the sums of both rounds. R: the results of the experiment, S: those of the second round, B: the habits of the search. */
export function sums(R, S, B) {
  const P = plan(), cut = (a, n) => { const I = Array.from({length: n}, (_, i) => a + i); return {U: I.map(i => P[i].habits), R: I.map(i => R[i])}; }, Y = cut(0, N.you), A = cut(N.you, N.all), D = {first: 4, hot: 4, lead: 2, points: 2, homes: 4, air: 3, dark: 1, deg: 3, town: 1};
  const about = (L, ks, Q) => Object.fromEntries([["games", L.length], ...ks.map(k => [k, two(middle(col(L, k, Q)), D[k])])]), ef = (X, k, Q) => effects(X.U, col(X.R, k, Q)).map(([e, se]) => [rd(e, D[k] + 1), rd(1.96 * se, D[k] + 1)]);
  const one = ["first", "hot", "lead", "points", "homes", "air", "dark", "deg"], four = ["deg", "hot", "dark", "town", "homes", "air"], E = {you: Object.fromEntries(one.map(k => [k, ef(Y, k)])), all: Object.fromEntries(four.map(k => [k, ef(A, k, FOUR)]))};
  // what the four companies build more or less of when all of them have much of a habit: only what stands out clearly, by more than three standard errors, beside the mean of all games
  const built = HABITS.map((_, k) => A.R.map(x => x.did[k])), other = built.map(y => effects(A.U, y)), builds = j => HABITS.map(([id], k) => [id, other[k][j], mean(built[k])]).filter(([, [e, se]], k) => k !== j && Math.abs(e) > 3 * se).map(([id, [e, se], m]) => [id, rd(e, 2), rd(1.96 * se, 2), rd(m, 2)]);
  const habits = HABITS.map(([id, , low, high], j) => { const q = fifths(Y.U, j, col(Y.R, "first"), Y.R.map(x => x.did)), g = fifths(A.U, j, col(A.R, "deg"), A.R.map(x => x.did)), d = fifths(Y.U, j, col(Y.R, "deg"), Y.R.map(x => x.did)); return {id, low: rd(low), high: rd(high), did: q.map(f => rd(f.did, 3)), first: q.map(f => two(f.y, 4)), alone: d.map(f => two(f.y, 3)), all: g.map(f => two(f.y, 3)), you: Object.fromEntries(one.map(k => [k, E.you[k][j]])), four: Object.fromEntries(four.map(k => [k, E.all[k][j]])), builds: builds(j)}; });
  const l = learn(Y.U, col(Y.R, "lead")), c = learn(A.U, col(A.R, "deg")), un = Y.R.filter((_, i) => !SEEN(i)), tenth = Math.round(un.length / 10), won = I => rd(mean(I.map(i => ASK.first(un[i]))), 4), us = R.slice(N.you + N.all), step = M.you + M.all, ua = S.slice(SETS.length * step), gap = (X, Z, k, Q = ASK) => two(middle(X.map((x, i) => Q[k](x) - Q[k](Z[i]))), D[k] + 1);
  // two habits that act together: the games in four groups, little or much of the one and of the other
  const four4 = (L, X, ks) => pairs(L.b).map(([i, j, v]) => ({a: HABITS[i][0], b: HABITS[j][0], v: rd(v, 3), ...Object.fromEntries(ks.map(k => [k, [0, 1].map(p => [0, 1].map(q => two(middle(X.R.filter((_, g) => +(X.U[g][i] > .5) === p && +(X.U[g][j] > .5) === q).map(ASK[k])), D[k])))]))}));
  if (S.length !== round(B).length || S.some(x => !x)) throw new Error("rounds");
  // how much of the differences between games (the variance) is still there when all games have the same, usual habits
  const vary = l => { const m = mean(l); return sum(l.map(x => (x - m) ** 2)) / (l.length - 1); }, left = (Z, X, k) => rd(vary(col(Z, k)) / vary(col(X, k)), 3);
  const sets = SETS.map((id, n) => { const X = S.slice(n * step, n * step + M.you), Z = S.slice(n * step + M.you, (n + 1) * step); return {id, u: B[id], you: about(X, one), all: about(Z, four, FOUR), more: {you: Object.fromEntries(one.map(k => [k, gap(X, us, k)])), all: Object.fromEntries(four.map(k => [k, gap(Z, ua, k, FOUR)]))}}; });
  return {version: VERSION, key: key(), you: about(Y.R, one), all: about(A.R, four, FOUR), usual: {you: about(us, one), all: about(ua, four, FOUR)}, habits, model: {lead: {games: l.n, r2: rd(l.r2, 3), left: left(us, Y.R, "lead"), top: won(l.rank.slice(0, tenth)), low: won(l.rank.slice(-tenth)), each: tenth, pairs: four4(l, Y, ["first", "lead"])}, deg: {games: c.n, r2: rd(c.r2, 3), left: left(ua, A.R, "deg"), pairs: four4(c, A, ["deg", "hot"])}}, sets, probe: [0, 1, N.you, N.you + 1, N.you + N.all].map(i => [i, R[i]])};
}

/** What all works for hydrogen, ammonia and fuel together do to Denmark's gases: in the same whole games all four companies care little, as usual or much for them, and as usual for everything else, and in four years the game counts Denmark with and without all these works. */
export const WATCH = [2015, 2025, 2035, 2045], CARE = {little: .1, usual: .5, much: .9}, watch = (n = 60) => Object.values(CARE).flatMap(u => Array.from({length: n}, (_, i) => ({seed: 600011 + 7 * i, level: 1, how: "careful", habits: units(USUAL).map((x, j) => HABITS[j][0] === "molecules" ? u : x), all: true, watch: WATCH})));
/** The sums of those games, in million tonnes of CO2 a year. net: all of Denmark; change: what the works make of it; made: TWh of ammonia and fuel a year. */
export function works(S) { const n = S.length / 3; return {games: n, years: WATCH, ...Object.fromEntries(Object.keys(CARE).map((id, g) => { const R = S.slice(g * n, (g + 1) * n); return [id, {deg: two(middle(col(R, "deg")), 3), at: WATCH.map((_, k) => { const L = R.map(x => x.seen[k]).filter(Boolean); return {games: L.length, net: two(middle(L.map(x => x[0])), 2), change: two(middle(L.map(x => x[0] - x[1])), 3), made: two(middle(L.map(x => x[2])), 2)}; })}]; }))}; }

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , what, ...R] = process.argv, save = (f, o) => fs.writeFileSync(f, JSON.stringify(o)), read = l => { const o = []; for (const f of l) { const d = JSON.parse(fs.readFileSync(f, "utf8")); if (d.version !== VERSION || d.key !== key()) throw new Error("old: " + f); for (const [i, x] of d.rows) o[i] = x; } return o; };
  const some = async (T, i, n, file) => { const todo = T.map((_, j) => j).filter(j => j % n === i - 1), out = []; await play(T, todo, out); save(file, {version: VERSION, key: key(), of: T.length, rows: todo.map(j => [j, out[j]])}); console.log(`${todo.length} games of ${T.length}`); process.exit(0); };
  if (what === "part") await some(plan(), +R[0], +R[1], R[2]);
  else if (what === "search") { const B = search(read(R.slice(1))); save(R[0], B); console.log(JSON.stringify(B)); }
  else if (what === "join") { const B = JSON.parse(fs.readFileSync(R[0], "utf8")), h = R.slice(1), a = h.filter(f => /(^|\/)h[^/]*$/.test(f)), b = h.filter(f => !a.includes(f)), o = sums(read(a), read(b), B); fs.writeFileSync(FILE, pretty(o)); console.log(JSON.stringify({you: o.you, all: o.all, usual: o.usual, model: o.model, sets: o.sets}, null, 1)); }
  else if (what === "same") { const D = JSON.parse(fs.readFileSync(FILE, "utf8")), out = await play(plan(), D.probe.map(p => p[0])); for (const [i, x] of D.probe) if (JSON.stringify(out[i]) !== JSON.stringify(x)) throw new Error("another game: " + i); D.key = key(); fs.writeFileSync(FILE, pretty(D)); console.log(`${D.probe.length} games are the same, key ${D.key}`); process.exit(0); }
  else if (what === "works") { const D = JSON.parse(fs.readFileSync(FILE, "utf8")); if (D.key !== key()) throw new Error("old: " + FILE); D.works = works(await play(watch(+R[0] || 60))); fs.writeFileSync(FILE, pretty(D)); console.log(JSON.stringify(D.works, null, 1)); process.exit(0); }
  else if (what === "again") await some(round(JSON.parse(fs.readFileSync(R[2], "utf8"))), +R[0], +R[1], R[3]);
}
