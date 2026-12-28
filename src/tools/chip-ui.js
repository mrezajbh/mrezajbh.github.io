// The page "Heat in a GPU chip": the die of an NVIDIA A100 as a thin plate of silicon in plan view (src/tools/chip.js).
// The page opens with the multiprocessors of the left half working, so that the map shows how far heat spreads inside the die.
// Where each slider starts and why is written on the page (tool-gpu-chip-heat.html, section "Where the sliders start").
import {A100, COLS, ROWS, BLOCKS, PATTERNS, pattern, toText, fromText, plate, powerMap, load, steady, blockMeans, dieMean, series} from "./chip.js";
import {stepper} from "./fem.js";
import {fieldMap} from "./field.js";
import {chart, ticks, slider, setSlider, select, tiles, table, download, copyLink, readState, writeState, fix, sig} from "./ui.js";

const START = {w: "half", p: A100.power, s: A100.share, r: A100.resistance, tc: A100.coolant, d: A100.thickness, k: A100.k, y: 5, t: -1};
const LIN = {p: [50, 500], s: [0, 100], tc: [0, 60], d: [0.1, 0.8], k: [80, 160]}, R_RANGE = [0.01, 1];
const NAMES = {half: "The left half (54)", all: "All 108", checker: "Every second one, like a chessboard (54)", centre: "A group of 12 in the middle", none: "None"};
const PER = 100, SPAN = 6, EVERY = 5, FRAMES = PER * SPAN / EVERY;    // time steps in a time constant, time constants shown, steps between two stored states
const round2 = x => +x.toPrecision(2), clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

export function mount(el) {
  const q = readState(), v = {...START};
  for (const [k, [lo, hi]] of Object.entries(LIN)) if (q[k] != null && q[k] !== "" && Number.isFinite(+q[k])) v[k] = clamp(+q[k], lo, hi);
  if (q.r && Number.isFinite(+q.r)) v.r = clamp(round2(+q.r), ...R_RANGE);
  if (q.y && Number.isFinite(+q.y)) v.y = clamp(Math.round(+q.y), 1, ROWS);
  if (q.t && Number.isFinite(+q.t)) v.t = clamp(Math.round(+q.t), 0, FRAMES);
  let working = fromText(q.w) || pattern(START.w);

  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${select("ch-w", "Multiprocessors that work", [["Patterns", [...Object.keys(PATTERNS).map(k => [k, NAMES[k]]), ["own", "Your own choice on the map"]]]], "half")}
 <p class="tl-hint">Press a block of the map to switch its multiprocessor on or off.</p>
 ${slider("ch-p", "Power of the die at full load", {min: 50, max: 500, step: 10, at: v.p})}
 ${slider("ch-s", "Share of it released in the multiprocessors", {min: 0, max: 100, step: 5, at: v.s})}
 <p class="tl-hint">The rest is spread evenly over the die and stays on.</p>
 ${slider("ch-r", "Thermal resistance from the die to the coolant", {min: -2, max: 0, step: 0.01, at: 0})}
 <p class="tl-hint" id="ch-h"></p>
 ${slider("ch-tc", "Temperature of the coolant", {min: 0, max: 60, step: 1, at: v.tc})}
 ${slider("ch-d", "Thickness of the die", {min: 0.1, max: 0.8, step: 0.05, at: v.d})}
 ${slider("ch-k", "Thermal conductivity of silicon", {min: 80, max: 160, step: 5, at: v.k})}
 <p class="btns tl-b"><button type="button" class="btn" id="ch-reset">Back to the opening case</button><button type="button" class="btn" id="ch-link">Copy link</button><button type="button" class="btn" id="ch-csv">Download CSV</button></p>
</form>
<div class="tl-out">
 <div class="tl-fig"><div class="tl-cap"><b>The die in steady state</b><span id="ch-n0"></span></div><dl class="tl-k" id="ch-kk"></dl></div>
 <figure class="tl-fig hm-fig"><figcaption><b>Temperature of the die</b><span id="ch-n1"></span></figcaption>
  <div class="hm-two"><div id="ch-map"></div>
   <div class="hm-side"><p class="hm-key"><span><i></i>a multiprocessor that works</span><span><i class="c"></i>line of the cut below</span></p>
    <div class="b-f"><label for="ch-t">Time after the power is switched on</label><output class="b-val" for="ch-t"></output><input type="range" id="ch-t" min="0" max="${FRAMES + 1}" step="1" value="${FRAMES + 1}"></div>
    <p class="btns"><button type="button" class="btn" id="ch-play" disabled>Switch the power on and watch</button></p></div></div>
  <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="ch-x1"></div></details></figure>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>A cut through the die</b><span id="ch-n2"></span></figcaption>
   <div class="b-f hm-row"><label for="ch-y">Row of the cut</label><output class="b-val" for="ch-y"></output><input type="range" id="ch-y" min="1" max="${ROWS}" step="1" value="${v.y}"></div>
   <ul class="b-lg"><li><i style="--c:var(--s1)"></i>finite elements</li><li><i class="hm-o"></i>exact series</li></ul><div class="tl-ch" id="ch-c1"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="ch-x2"></div></details></figure>
  <figure class="tl-fig"><figcaption><b>Warming up after the power is switched on</b><span id="ch-n3"></span></figcaption>
   <ul class="b-lg"><li><i style="--c:var(--s2)"></i>hottest point</li><li><i style="--c:var(--s1)"></i>mean of the die</li><li><i style="--c:var(--s3)"></i>coolest point</li><li><i class="hm-o"></i>mean by the exact formula</li></ul><div class="tl-ch" id="ch-c2"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="ch-x3"></div></details></figure>
 </div>
</div>`;
  const $ = k => el.querySelector("#ch-" + k), deg = (x, n = 1) => fix(v.tc + x, n);
  let P, key = "", PM, U, means, cut, run = null, job = 0, wait = 0, playing = 0, draw1, draw2;
  const rowOf = z => ROWS - Math.floor(z / COLS), colOf = z => z % COLS + 1;      // rows are counted from the top on the page
  const shown = () => (v.t >= 0 && run?.done ? run.frames[v.t] : U);
  const time = i => i * EVERY * run.dt;
  const sec = t => (t < 0.0995 ? `${fix(1000 * t, t < 0.00995 ? 1 : 0)} ms` : `${sig(t, 3)} s`), watts = () => fix(PM.now, Number.isInteger(+PM.now.toFixed(6)) ? 0 : 1);

  const map = fieldMap($("map"), {label: "Map of the temperature of the die", cols: COLS, rows: ROWS, ratio: 1,
    keys: "The arrow keys choose a block, Enter switches its multiprocessor on or off.",
    tip: z => { const m = blockMeans(P, shown())[z]; return `<p class="x">Column ${colOf(z)}, row ${rowOf(z)}: ${working[z] ? "the multiprocessor works" : "the multiprocessor is off"}</p><div class="r"><b>${deg(m)} °C</b><span>mean of the block</span></div><div class="r"><b>${fix(PM.block[z] / 1e4, 1)} W per cm²</b><span>heat released</span></div>`; },
    toggle: z => { working[z] ^= 1; stop(); v.t = -1; update(); }});

  function paintMap() {
    const u = shown(), hi = Math.max(...U);
    map({nx: P.m.nx, ny: P.m.ny, u, lo: 0, hi: hi > 0 ? hi : 1, on: working, cut: (ROWS - v.y + 0.5) / ROWS, ends: [`${fix(v.tc)} °C`, `${deg(hi > 0 ? hi : 1)} °C`]});
    const t = $("t"); t.value = v.t < 0 || !run?.done ? FRAMES + 1 : v.t;
    setSlider(t, v.t < 0 || !run?.done ? "steady state" : sec(time(v.t)));
    $("n1").textContent = v.t < 0 || !run?.done ? "steady state" : `${sec(time(v.t))} after the power is switched on, with the die at the temperature of the coolant before`;
    const m = blockMeans(P, u), cell = z => (working[z] ? `<b>${deg(m[z])}</b>` : deg(m[z]));
    $("x1").innerHTML = table("Mean temperature of every block in °C; bold: its multiprocessor works", ["Row", ...Array.from({length: COLS}, (_, c) => `Column ${c + 1}`)],
      Array.from({length: ROWS}, (_, r) => [r + 1, ...Array.from({length: COLS}, (_, c) => cell((ROWS - 1 - r) * COLS + c))]), "hm-t");
  }
  function figures() {
    const k2 = [v.d, v.k, v.r].join();
    if (k2 !== key) { P = plate({...A100, thickness: v.d, k: v.k, resistance: v.r}); key = k2; }
    PM = powerMap(P, v.p, v.s / 100, working); U = steady(P, PM.block); means = blockMeans(P, U);
    const name = toText(working), sel = $("w"); sel.value = Object.hasOwn(PATTERNS, name) ? name : "own";
    for (const k of Object.keys(LIN)) $(k).value = v[k];
    $("r").value = Math.log10(v.r);
    setSlider($("p"), `${fix(v.p)}<small> W</small>`); setSlider($("s"), `${fix(v.s)}<small>%</small>`); setSlider($("r"), `${sig(v.r, 2)}<small> K per W</small>`);
    setSlider($("tc"), `${fix(v.tc)}<small> °C</small>`); setSlider($("d"), `${fix(v.d, 2)}<small> mm</small>`); setSlider($("k"), `${fix(v.k)}<small> W per m and K</small>`);
    setSlider($("y"), `${v.y}`);
    $("h").textContent = `On the face of the die this is a heat transfer coefficient of ${fix(round2(P.h) >= 1000 ? +P.h.toPrecision(3) : P.h)} W per m² and K.`;
    let hi = -Infinity, lo = Infinity, at = 0; U.forEach((x, i) => { if (x > hi) { hi = x; at = i; } if (x < lo) lo = x; });
    const mean = dieMean(P, U), block = P.area / BLOCKS, side = 1000 * P.a;
    $("n0").textContent = `${PM.on} of ${BLOCKS} multiprocessors work; die ${fix(side, 1)} mm square, ${fix(A100.area)} mm²`;
    $("kk").innerHTML = tiles([
      ["Hottest point", deg(hi), "°C", `${fix(hi, 1)} K above the coolant`],
      ["Mean of the die", deg(mean), "°C", `the coolant plus power times resistance: ${fix(v.tc)} + ${watts()} × ${sig(v.r, 2)}`],
      ["Coolest point", deg(lo), "°C", `${fix(hi - lo, 1)} K below the hottest point`],
      ["Power released now", watts(), "W", `${fix(PM.now / P.area / 1e4, 1)} W per cm² on average, ${fix(Math.max(...PM.block) / 1e4, 1)} W per cm² at most`],
      ["Spreading length", fix(1000 * P.length, 2), "mm", `a difference of temperature inside the die fades over this length; a block is ${fix(side / COLS, 1)} mm wide and ${fix(side / ROWS, 1)} mm high`],
      ["Time constant of the die", ...(P.time < 0.0995 ? [fix(1000 * P.time, 0), "ms"] : [sig(P.time, 3), "s"]), "heat capacity over heat transfer coefficient, for the die alone"]]);
    // the cut through the middle of a row of blocks: the finite elements and the exact series at the same points
    const {nx} = P.m, j = (ROWS - v.y) * P.cells[1] + P.cells[1] / 2, xs = Array.from({length: nx + 1}, (_, i) => i * P.m.hx), ex = series(P, PM.block, xs, [j * P.m.hy]);
    cut = {xs: xs.map(x => 1000 * x), fem: xs.map((_, i) => v.tc + U[j * (nx + 1) + i]), exact: Array.from(ex, x => v.tc + x)};
    cut.worst = Math.max(...cut.fem.map((x, i) => Math.abs(x - cut.exact[i])));
    $("n2").textContent = `through the middle of row ${v.y}, steady state; largest difference between the two ${cut.worst < 0.0005 ? "below 0.001" : fix(cut.worst, 3)} K`;
    $("x2").innerHTML = table(`Temperature along the cut through row ${v.y} in °C`, ["Place from the left edge (mm)", "Finite elements", "Exact series", "Difference (K)"],
      cut.xs.filter((_, i) => i % 3 === 0).map((x, n) => [fix(x, 2), fix(cut.fem[3 * n], 2), fix(cut.exact[3 * n], 2), fix(cut.fem[3 * n] - cut.exact[3 * n], 3)]));
    paintMap();
    const s = {}; for (const k of Object.keys(START)) if (k !== "w" && v[k] !== START[k]) s[k] = v[k];
    if (name !== START.w) s.w = name;
    writeState(s);
    // the warming of the die is computed in the background once the inputs have rested
    clearTimeout(wait); cancel(); run = null; $("play").disabled = true; $("n3").textContent = "is being computed"; $("x3").innerHTML = "";
    wait = setTimeout(warm, 250);
  }
  const cancel = () => { clearTimeout(job); job = 0; };
  function warm() {
    const dt = P.time / PER, f = load(P, PM.block), step = stepper(P.m, P.K, P.sink, P.capacity, dt), mine = run = {dt, frames: [], hi: [], mean: [], lo: [], done: false};
    let u = new Float64Array(P.m.n), n = 0;
    const keep = () => { let hi = -Infinity, lo = Infinity; for (const x of u) { if (x > hi) hi = x; if (x < lo) lo = x; } mine.frames.push(Float32Array.from(u)); mine.hi.push(hi); mine.lo.push(lo); mine.mean.push(dieMean(P, u)); };
    keep();
    const some = () => {
      if (run !== mine) return;
      const until = performance.now() + 14;
      while (n < PER * SPAN && performance.now() < until) { u = step(u, f); if (++n % EVERY === 0) keep(); }
      if (n < PER * SPAN) { job = setTimeout(some, 0); return; }
      mine.done = true; $("play").disabled = false;
      $("n3").textContent = `from the temperature of the coolant, ${watts()} W switched on at once; ${PER * SPAN} time steps of ${sec(dt)}`;
      const exact = i => PM.now * v.r * (1 - Math.exp(-time(i) / P.time));
      $("x3").innerHTML = table("Temperature of the die after the power is switched on, in °C", ["Time", "Hottest point", "Mean of the die", "Coolest point", "Mean by the exact formula"],
        mine.frames.map((_, i) => i).filter(i => i % 10 === 0).map(i => [sec(time(i)), deg(mine.hi[i], 2), deg(mine.mean[i], 2), deg(mine.lo[i], 2), deg(exact(i), 2)]));
      draw2(); if (v.t >= 0) paintMap();
    };
    some();
  }
  const axis = (lo, hi) => { const t = ticks(lo, hi > lo ? hi : lo + 1, 5), step = t[1] - t[0]; while (t[0] > lo + 1e-9) t.unshift(+(t[0] - step).toPrecision(12)); while (t[t.length - 1] < hi - 1e-9) t.push(+(t[t.length - 1] + step).toPrecision(12)); return t; };
  const chart1 = ({small}) => {
    const t = axis(Math.min(v.tc, ...cut.fem), Math.max(...cut.fem, v.tc + 1)), side = cut.xs[cut.xs.length - 1], show = x => `${fix(x, 2)} °C`;
    return {H: small ? 300 : 330, X: {min: 0, max: side, ticks: ticks(0, side, small ? 4 : 6).filter(x => x <= side), name: "Place from the left edge (mm)", show: x => fix(x, x % 1 ? 1 : 0)},
      Y: {min: t[0], max: t[t.length - 1], ticks: t, name: "Temperature (°C)", show: x => fix(x)}, xs: cut.xs, head: i => `${fix(cut.xs[i], 2)} mm from the left edge`,
      series: [{name: "finite elements", c: "var(--s1)", d: cut.xs.map((x, i) => [x, cut.fem[i]])}],
      dots: cut.xs.map((x, i) => [x, cut.exact[i], "var(--ink)", true]).filter((_, i) => i % 3 === 0),
      at: i => [["finite elements", show(cut.fem[i]), "var(--s1)", cut.fem[i]], ["exact series", show(cut.exact[i]), "var(--ink)", cut.exact[i]]]};
  };
  const chart2 = ({small}) => {
    const ok = run?.done, n = ok ? run.frames.length : 2, end = SPAN * P.time, xs = Array.from({length: n}, (_, i) => (ok ? time(i) : i * end));
    const top = Math.max(...U, 1), t = axis(v.tc, v.tc + top), exact = x => v.tc + PM.now * v.r * (1 - Math.exp(-x / P.time)), show = x => `${fix(x, 2)} °C`;
    const of = k => (ok ? xs.map((x, i) => [x, v.tc + run[k][i]]) : []);
    const ms = end < 1, tx = ticks(0, ms ? 1000 * end : end, small ? 4 : 5).map(x => (ms ? x / 1000 : x)).filter(x => x <= end * 1.0000001);
    return {H: small ? 300 : 330, X: {min: 0, max: end, ticks: tx, name: ms ? "Time after the power is switched on (ms)" : "Time after the power is switched on (s)", show: x => fix(ms ? 1000 * x : x, ms || Number.isInteger(x) ? 0 : 1)},
      Y: {min: t[0], max: t[t.length - 1], ticks: t, name: "Temperature (°C)", show: x => fix(x)}, xs, head: i => `${sec(xs[i])} after the power is switched on`, now: ok && v.t >= 0 ? time(v.t) : null,
      series: [{name: "coolest point", c: "var(--s3)", d: of("lo")}, {name: "mean of the die", c: "var(--s1)", d: of("mean")}, {name: "hottest point", c: "var(--s2)", d: of("hi")}],
      dots: ok ? xs.map(x => [x, exact(x), "var(--ink)", true]).filter((_, i) => i % 6 === 0) : [],
      at: i => (ok ? [["hottest point", show(v.tc + run.hi[i]), "var(--s2)", v.tc + run.hi[i]], ["mean of the die", show(v.tc + run.mean[i]), "var(--s1)", v.tc + run.mean[i]], ["coolest point", show(v.tc + run.lo[i]), "var(--s3)", v.tc + run.lo[i]],
        ["mean by the exact formula", show(exact(xs[i])), "var(--ink)", exact(xs[i])]] : [])};
  };
  function stop() { cancelAnimationFrame(playing); playing = 0; $("play").textContent = "Switch the power on and watch"; }
  function play() {
    if (playing) { stop(); return; }
    if (!run?.done) return;
    const t0 = performance.now(); $("play").textContent = "Stop";
    const tick = now => {
      const i = Math.floor((now - t0) / 50);
      if (i > FRAMES) { stop(); v.t = -1; paintMap(); draw2(); writeState(state()); return; }
      if (i !== v.t) { v.t = i; paintMap(); draw2(); }
      playing = requestAnimationFrame(tick);
    };
    playing = requestAnimationFrame(tick);
  }
  const state = () => { const s = {}; for (const k of Object.keys(START)) if (k !== "w" && v[k] !== START[k]) s[k] = v[k]; const name = toText(working); if (name !== START.w) s.w = name; return s; };
  const update = () => { figures(); draw1(); draw2(); };
  figures();
  draw1 = chart($("c1"), "Line chart: temperature along a cut through the die, finite elements and exact series", chart1);
  draw2 = chart($("c2"), "Line chart: hottest point, mean and coolest point of the die against the time after the power is switched on", chart2, x => { if (run?.done) { stop(); v.t = clamp(Math.round(x / (EVERY * run.dt)), 0, FRAMES); paintMap(); draw2(); writeState(state()); } });
  $("w").addEventListener("change", ev => { if (Object.hasOwn(PATTERNS, ev.target.value)) { working = pattern(ev.target.value); stop(); v.t = -1; update(); } else ev.target.value = Object.hasOwn(PATTERNS, toText(working)) ? toText(working) : "own"; });
  for (const k of Object.keys(LIN)) $(k).addEventListener("input", ev => { v[k] = +ev.target.value; stop(); v.t = -1; update(); });
  $("r").addEventListener("input", ev => { v.r = clamp(round2(10 ** +ev.target.value), ...R_RANGE); stop(); v.t = -1; update(); });
  $("y").addEventListener("input", ev => { v.y = +ev.target.value; const keep = run; figures(); if (keep) { clearTimeout(wait); run = keep; $("play").disabled = !keep.done; } draw1(); draw2(); });
  $("t").addEventListener("input", ev => { if (!run?.done) return; stop(); const i = +ev.target.value; v.t = i > FRAMES ? -1 : i; paintMap(); draw2(); writeState(state()); });
  $("play").addEventListener("click", play);
  $("reset").addEventListener("click", () => { Object.assign(v, START); working = pattern(START.w); stop(); update(); });
  copyLink($("link"));
  download($("csv"), () => `gpu-chip-heat-${toText(working)}-${v.p}-W.csv`, () => ({
    head: ["x (mm)", "y (mm)", "temperature in steady state (°C)"],
    rows: Array.from(U, (x, i) => [+(1000 * (i % (P.m.nx + 1)) * P.m.hx).toFixed(4), +(1000 * Math.floor(i / (P.m.nx + 1)) * P.m.hy).toFixed(4), +(v.tc + x).toFixed(4)])}));
}
