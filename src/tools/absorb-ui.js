// The page "CO₂ into an ionic liquid": a square of liquid in cross-section, the gas on its upper side (src/tools/absorb.js).
// The page opens with the values of my notebook of 2024 and with the middle third of the surface open, so that the map shows
// how CO₂ spreads sideways under the covered parts. Where each slider starts and why is written on the page
// (tool-co2-ionic-liquid.html, section "Where the sliders start").
import {PARTS, NOTEBOOK, STEPS, PATTERNS, pattern, toText, fromText, layer, surface, absorb, saturation, zoneMeans, sheet, uptake, uptakeFree, timeTo} from "./absorb.js";
import {fieldMap} from "./field.js";
import {chart, ticks, slider, setSlider, select, tiles, table, download, copyLink, readState, writeState, fix, sig} from "./ui.js";

const START = {w: "middle", d: NOTEBOOK.D, k: NOTEBOOK.k, l: NOTEBOOK.side, t: NOTEBOOK.time, y: 6, f: -1};
const LIN = {d: [0.05, 4], l: [0.1, 2]}, K_RANGE = [0.1, 1000], T_RANGE = [1, 10000];
const NAMES = {middle: "The middle third (4 of 12 parts)", all: "The whole surface (12 parts)", left: "The left half (6)", alternate: "Every second part (6)", one: "One part"};
const EVERY = 5, FRAMES = STEPS / EVERY;                    // steps between two stored fields, stored fields after the start
const round2 = x => +x.toPrecision(2), clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

export function mount(el) {
  const q = readState(), v = {...START};
  for (const [k, [lo, hi]] of Object.entries(LIN)) if (q[k] != null && q[k] !== "" && Number.isFinite(+q[k])) v[k] = clamp(Math.round(20 * +q[k]) / 20, lo, hi);
  if (q.k && Number.isFinite(+q.k)) v.k = clamp(round2(+q.k), ...K_RANGE);
  if (q.t && Number.isFinite(+q.t)) v.t = clamp(round2(+q.t), ...T_RANGE);
  if (q.y && Number.isFinite(+q.y)) v.y = clamp(Math.round(+q.y), 1, PARTS);
  if (q.f && Number.isFinite(+q.f)) v.f = clamp(Math.round(+q.f), 0, FRAMES - 1);
  let open = fromText(q.w) || pattern(START.w);

  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${select("ab-w", "Surface open to the gas", [["Patterns", [...Object.keys(PATTERNS).map(k => [k, NAMES[k]]), ["own", "Your own choice on the map"]]]], "middle")}
 <p class="tl-hint">Press a part in the top row of the map to open or cover the surface there.</p>
 ${slider("ab-d", "Diffusivity of CO₂ in the liquid", {min: 0.05, max: 4, step: 0.05, at: v.d})}
 <p class="tl-hint">Measured in four ionic liquids: 0.06 to 3.8 × 10⁻⁹ m² per s (source 2).</p>
 ${slider("ab-k", "Mass transfer coefficient at the surface", {min: -1, max: 3, step: 0.01, at: 0})}
 ${slider("ab-l", "Side of the square of liquid", {min: 0.1, max: 2, step: 0.05, at: v.l})}
 ${slider("ab-t", "Time shown", {min: 0, max: 4, step: 0.01, at: 0})}
 <p class="btns tl-b"><button type="button" class="btn" id="ab-reset">Back to the opening case</button><button type="button" class="btn" id="ab-link">Copy link</button><button type="button" class="btn" id="ab-csv">Download CSV</button></p>
</form>
<div class="tl-out">
 <div class="tl-fig"><div class="tl-cap"><b>The liquid at the end of the time shown</b><span id="ab-n0"></span></div><dl class="tl-k" id="ab-kk"></dl></div>
 <figure class="tl-fig hm-fig"><figcaption><b>Saturation of the liquid with CO₂</b><span id="ab-n1"></span></figcaption>
  <div class="hm-two"><div id="ab-map"></div>
   <div class="hm-side"><p class="hm-key"><span><i class="l"></i>covered part of the surface</span><span><i class="c"></i>line of the cut below</span></p>
    <div class="b-f"><label for="ab-f">Time after the gas arrives</label><output class="b-val" for="ab-f"></output><input type="range" id="ab-f" min="0" max="${FRAMES}" step="1" value="${FRAMES}"></div>
    <p class="btns"><button type="button" class="btn" id="ab-play" disabled>Let the gas in and watch</button></p></div></div>
  <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="ab-x1"></div></details></figure>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>A cut through the depth</b><span id="ab-n2"></span></figcaption>
   <div class="b-f hm-row"><label for="ab-y">Part of the surface above the cut</label><output class="b-val" for="ab-y"></output><input type="range" id="ab-y" min="1" max="${PARTS}" step="1" value="${v.y}"></div>
   <ul class="b-lg"><li><i style="--c:var(--s1)"></i>finite elements</li><li><i class="hm-o"></i>exact series, whole surface open</li></ul><div class="tl-ch" id="ab-c1"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="ab-x2"></div></details></figure>
  <figure class="tl-fig"><figcaption><b>Uptake over time</b><span id="ab-n3"></span></figcaption>
   <ul class="b-lg"><li><i style="--c:var(--s1)"></i>finite elements, the surface of the map</li><li><i class="hm-o"></i>exact series, whole surface open</li><li><i style="--c:var(--s3)"></i>whole surface open, no resistance at the surface</li></ul><div class="tl-ch" id="ab-c2"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="ab-x3"></div></details></figure>
 </div>
</div>`;
  const $ = k => el.querySelector("#ab-" + k), pct = (x, n = 1) => fix(100 * x, n), sec = t => `${sig(t, 3)} s`;
  let L, key = "", S, run = null, job = 0, wait = 0, playing = 0, draw1, draw2, first = true;
  const last = () => (run ? run.frames.length - 1 : -1);
  const at = () => (run ? Math.min(v.f < 0 ? FRAMES : v.f, last()) : -1);          // the stored field that is shown
  const time = i => i * EVERY * run.dt, fourier = t => L.D * t / (L.side * L.side);
  const allOpen = () => open.every(x => x), depth = r => (PARTS - 1 - r) * v.l / PARTS;   // depth of the upper edge of a row of zones

  const map = fieldMap($("map"), {label: "Map of the saturation of the liquid with CO₂", cols: PARTS, rows: PARTS, ratio: 1,
    keys: "The arrow keys choose a zone. In the top row, Enter opens or covers the surface there.",
    tip: z => {
      const r = Math.floor(z / PARTS), c = z % PARTS, i = at(), m = i < 0 ? null : zoneMeans(L, run.frames[i])[z];
      return `<p class="x">Part ${c + 1} from the left, ${fix(depth(r), 2)} to ${fix(depth(r) + v.l / PARTS, 2)} mm deep</p><div class="r"><b>${m == null ? "–" : pct(m)}%</b><span>mean saturation of this zone</span></div>`
        + (r === PARTS - 1 ? `<div class="r"><span>${open[c] ? "The surface is open here. Press to cover it." : "The surface is covered here. Press to open it."}</span></div>` : "");
    },
    toggle: z => { if (Math.floor(z / PARTS) !== PARTS - 1) return; open[z % PARTS] ^= 1; stop(); v.f = -1; update(); }});

  const when = () => { const i = at(); return i < 0 ? "" : !run.done ? "is being computed" : v.f < 0 ? `after ${sec(v.t)}` : `${sec(time(i))} after the gas arrives`; };
  function paintMap(quick) {
    const i = at(); if (i < 0) return;
    const u = run.frames[i];
    map({nx: L.m.nx, ny: L.m.ny, u, lo: 0, hi: 1, on: null, lid: open, cutx: (v.y - 0.5) / PARTS, ends: ["0%", "100%"]});
    if (quick) return;
    const f = $("f"); f.value = v.f < 0 ? FRAMES : v.f; setSlider(f, run.done ? sec(time(i)) : "");
    $("n1").textContent = when();
    const m = zoneMeans(L, u), cell = (r, c) => (r === PARTS - 1 && open[c] ? `<b>${pct(m[r * PARTS + c])}</b>` : pct(m[r * PARTS + c]));
    $("x1").innerHTML = table("Mean saturation of every zone in % of the equilibrium; bold in the first row: the surface is open there", ["Depth (mm)", ...Array.from({length: PARTS}, (_, c) => `Part ${c + 1}`)],
      Array.from({length: PARTS}, (_, k) => { const r = PARTS - 1 - k; return [`${fix(depth(r), 2)} to ${fix(depth(r) + v.l / PARTS, 2)}`, ...Array.from({length: PARTS}, (_, c) => cell(r, c))]; }), "hm-t");
  }
  // the cut under the middle of a part of the surface: the finite elements and, for a surface that is open everywhere, the exact series
  function cutNow() {
    const i = at(); if (i < 0) return null;
    const {nx, ny} = L.m, col = (v.y - 1) * L.cells + L.cells / 2, u = run.frames[i], s = Array.from({length: ny + 1}, (_, j) => 1 - j / ny), ex = sheet(L.biot, fourier(time(i)), s);
    const c = {xs: s.map(x => (1 - x) * v.l), fem: s.map((_, j) => u[(ny - j) * (nx + 1) + col]), exact: Array.from(ex)};
    c.worst = Math.max(...c.fem.map((x, j) => Math.abs(x - c.exact[j])));
    return c;
  }
  function numbers() {
    const done = run?.done, bi = L.biot, x50 = timeTo(bi, 0.5) * L.time, end = done ? run.frames.length - 1 : -1, soon = "…";
    // the run finds this time as the end of the time step in which the mean passes one half, so the tile names the step
    const half = !done ? `with the whole surface open after ${sec(x50)} by the exact series`
      : run.t50 == null ? `not within the time shown; with the whole surface open after ${sec(x50)} by the exact series`
      : `in time steps of ${sec(run.dt)}; with the whole surface open after ${sec(x50)} by the exact series`;
    const n = open.reduce((t, x) => t + x, 0);
    $("n0").textContent = `${n} of ${PARTS} parts of the surface open; ${STEPS} time steps of ${sec(v.t / STEPS)}`;
    $("kk").innerHTML = tiles([
      ["Mean saturation", done ? pct(run.mean[end]) : soon, "%", done ? `after ${sec(v.t)}; with the ${NOTEBOOK.ceq} mol per m³ of my notebook this is ${sig(NOTEBOOK.ceq * run.mean[end], 2)} mol per m³` : "is being computed"],
      ["Whole surface open", pct(uptake(bi, fourier(v.t))), "%", `by the exact series after ${sec(v.t)}`],
      ["Half saturated after", done && run.t50 != null ? sig(run.t50, 3) : done ? "–" : soon, done && run.t50 != null ? "s" : "", half],
      ["Lowest saturation", done ? pct(run.lo[end], run.lo[end] < 0.0995 ? 2 : 1) : soon, "%", done ? `highest ${pct(run.hi[end])}%` : "is being computed"],
      ["Biot number", sig(bi, 3), "", "the resistance of the diffusion through the liquid, side ÷ D, over the resistance at the surface, 1 ÷ k"],
      ["Diffusion time", sig(L.time, 3), "s", "side² ÷ D"]]);
  }
  function tables() {
    const c = cutNow();
    if (c) {
      $("n2").textContent = `under part ${v.y} of the surface, ${when()}` + (allOpen() ? `; largest difference between the two ${c.worst < 0.00005 ? "below 0.01" : pct(c.worst, 2)}% of the equilibrium` : "");
      $("x2").innerHTML = table(`Saturation under part ${v.y} of the surface in % of the equilibrium`, ["Depth (mm)", "Finite elements", "Exact series, whole surface open"],
        c.xs.filter((_, j) => j % 3 === 0).map((x, k) => [fix(x, 3), pct(c.fem[3 * k], 2), pct(c.exact[3 * k], 2)]));
    }
    if (run?.done) {
      $("n3").textContent = `mean saturation of the liquid from the arrival of the gas to ${sec(v.t)}`;
      $("x3").innerHTML = table("Mean saturation of the liquid in % of the equilibrium", ["Time (s)", "Finite elements, the surface of the map", "Exact series, whole surface open", "Whole surface open, no resistance at the surface"],
        run.mean.map((_, i) => i).filter(i => i % 10 === 0).map(i => [sig(time(i), 3), pct(run.mean[i], 2), pct(uptake(L.biot, fourier(time(i))), 2), pct(uptakeFree(fourier(time(i))), 2)]));
    }
  }
  function figures() {
    const k2 = [v.d, v.k, v.l].join();
    if (k2 !== key) { L = layer({D: v.d, k: v.k, side: v.l}); key = k2; }
    S = surface(L, open);
    const name = toText(open), sel = $("w"); sel.value = Object.hasOwn(PATTERNS, name) ? name : "own";
    for (const k of Object.keys(LIN)) $(k).value = v[k];
    $("k").value = Math.log10(v.k); $("t").value = Math.log10(v.t);
    setSlider($("d"), `${fix(v.d, 2)}<small> × 10⁻⁹ m² per s</small>`); setSlider($("k"), `${sig(v.k, 2)}<small> µm per s</small>`);
    setSlider($("l"), `${fix(v.l, 2)}<small> mm</small>`); setSlider($("t"), `${sig(v.t, 2)}<small> s</small>`); setSlider($("y"), `${v.y}`);
    writeState(state());
    // the uptake is computed in the background once the inputs have rested; the map follows it
    clearTimeout(wait); cancel(); run = null; $("play").disabled = true; $("n1").textContent = $("n2").textContent = $("n3").textContent = "is being computed"; $("x2").innerHTML = $("x3").innerHTML = "";
    numbers();
    wait = setTimeout(start, first ? 0 : 250); first = false;
  }
  const cancel = () => { clearTimeout(job); job = 0; };
  function start() {
    const dt = v.t / STEPS, step = absorb(L, S, dt), mine = run = {dt, frames: [], mean: [], lo: [], hi: [], t50: null, done: false};
    let u = new Float64Array(L.m.n), n = 0;
    const keep = () => { let hi = -Infinity, lo = Infinity; for (const x of u) { if (x > hi) hi = x; if (x < lo) lo = x; } mine.frames.push(Float32Array.from(u)); mine.hi.push(hi); mine.lo.push(lo); mine.mean.push(saturation(L, u)); };
    keep();
    const some = () => {
      if (run !== mine) return;
      const until = performance.now() + 14;
      while (n < STEPS && performance.now() < until) {
        u = step(u); n++;
        if (mine.t50 == null && saturation(L, u) >= 0.5) mine.t50 = n * dt;
        if (n % EVERY === 0) keep();
      }
      if (n < STEPS) { paintMap(true); job = setTimeout(some, 0); return; }
      mine.done = true; $("play").disabled = false;
      numbers(); paintMap(); tables(); draw1(); draw2();
    };
    some();
  }
  const axis = hi => { const t = ticks(0, hi, 5), step = t[1] - t[0]; while (t[t.length - 1] < hi - 1e-9) t.push(+(t[t.length - 1] + step).toPrecision(12)); return t; };
  const chart1 = ({small}) => {
    const c = cutNow() || {xs: [0, v.l], fem: [], exact: []}, show = x => `${pct(x, 2)}%`;
    return {H: small ? 300 : 330, X: {min: 0, max: v.l, ticks: ticks(0, v.l, small ? 4 : 6).filter(x => x <= v.l * 1.0000001), name: "Depth below the surface (mm)", show: x => fix(x, 2)},
      Y: {min: 0, max: 1, ticks: [0, 0.25, 0.5, 0.75, 1], name: "Saturation (% of the equilibrium)", show: x => pct(x, 0)}, xs: c.xs, head: i => `${fix(c.xs[i], 3)} mm below the surface`,
      series: [{name: "finite elements", c: "var(--s1)", d: c.fem.map((y, i) => [c.xs[i], y])}],
      dots: c.exact.map((y, i) => [c.xs[i], y, "var(--ink)", true]).filter((_, i) => i % 3 === 0),
      at: i => (c.fem.length ? [["finite elements", show(c.fem[i]), "var(--s1)", c.fem[i]], ["exact series, whole surface open", show(c.exact[i]), "var(--ink)", c.exact[i]]] : [])};
  };
  const chart2 = ({small}) => {
    const ok = run?.done, xs = Array.from({length: FRAMES + 1}, (_, i) => i * v.t / FRAMES), ex = xs.map(t => uptake(L.biot, fourier(t))), free = xs.map(t => uptakeFree(fourier(t)));
    const top = Math.min(1, Math.max(0.05, ...free)), t = axis(top), show = x => `${pct(x, 2)}%`, n = top <= 0.1 ? 1 : 0;
    return {H: small ? 300 : 330, X: {min: 0, max: v.t, ticks: ticks(0, v.t, small ? 4 : 5).filter(x => x <= v.t * 1.0000001), name: "Time after the gas arrives (s)", show: x => sig(x, 3)},
      Y: {min: 0, max: t[t.length - 1], ticks: t, name: "Mean saturation (% of the equilibrium)", show: x => pct(x, n)}, xs, head: i => `${sec(xs[i])} after the gas arrives`, now: ok && v.f >= 0 ? time(v.f) : null,
      series: [{name: "whole surface open, no resistance at the surface", c: "var(--s3)", d: xs.map((x, i) => [x, free[i]])}, {name: "finite elements, the surface of the map", c: "var(--s1)", d: ok ? xs.map((x, i) => [x, run.mean[i]]) : []}],
      dots: xs.map((x, i) => [x, ex[i], "var(--ink)", true]).filter((_, i) => i % 6 === 0),
      at: i => [["whole surface open, no resistance at the surface", show(free[i]), "var(--s3)", free[i]], ["exact series, whole surface open", show(ex[i]), "var(--ink)", ex[i]], ...(ok ? [["finite elements, the surface of the map", show(run.mean[i]), "var(--s1)", run.mean[i]]] : [])]};
  };
  function stop() { cancelAnimationFrame(playing); playing = 0; $("play").textContent = "Let the gas in and watch"; }
  const shown = () => { paintMap(); tables(); draw1(); draw2(); };
  function play() {
    if (playing) { stop(); return; }
    if (!run?.done) return;
    const t0 = performance.now(); $("play").textContent = "Stop";
    const tick = now => {
      const i = Math.floor((now - t0) / 50);
      if (i >= FRAMES) { stop(); v.f = -1; shown(); writeState(state()); return; }
      if (i !== v.f) { v.f = i; shown(); }
      playing = requestAnimationFrame(tick);
    };
    playing = requestAnimationFrame(tick);
  }
  const state = () => { const s = {}; for (const k of Object.keys(START)) if (k !== "w" && v[k] !== START[k]) s[k] = v[k]; const name = toText(open); if (name !== START.w) s.w = name; return s; };
  const update = () => { figures(); draw1(); draw2(); };
  figures();
  draw1 = chart($("c1"), "Line chart: saturation along the depth under a part of the surface, finite elements and exact series", chart1);
  draw2 = chart($("c2"), "Line chart: mean saturation of the liquid against the time after the gas arrives", chart2, x => { if (run?.done) { stop(); const i = clamp(Math.round(x / (EVERY * run.dt)), 0, FRAMES); v.f = i === FRAMES ? -1 : i; shown(); writeState(state()); } });
  $("w").addEventListener("change", ev => { if (Object.hasOwn(PATTERNS, ev.target.value)) { open = pattern(ev.target.value); stop(); v.f = -1; update(); } else ev.target.value = Object.hasOwn(PATTERNS, toText(open)) ? toText(open) : "own"; });
  for (const k of Object.keys(LIN)) $(k).addEventListener("input", ev => { v[k] = +ev.target.value; stop(); v.f = -1; update(); });
  $("k").addEventListener("input", ev => { v.k = clamp(round2(10 ** +ev.target.value), ...K_RANGE); stop(); v.f = -1; update(); });
  $("t").addEventListener("input", ev => { v.t = clamp(round2(10 ** +ev.target.value), ...T_RANGE); stop(); v.f = -1; update(); });
  $("y").addEventListener("input", ev => { v.y = +ev.target.value; setSlider($("y"), `${v.y}`); writeState(state()); if (run?.done) shown(); else paintMap(true); });
  $("f").addEventListener("input", ev => { if (!run?.done) return; stop(); const i = +ev.target.value; v.f = i >= FRAMES ? -1 : i; shown(); writeState(state()); });
  $("play").addEventListener("click", play);
  $("reset").addEventListener("click", () => { Object.assign(v, START); open = pattern(START.w); stop(); update(); });
  copyLink($("link"));
  download($("csv"), () => `co2-ionic-liquid-${toText(open)}-${sig(at() < 0 ? v.t : time(at()), 3).replace(/,/g, "")}-s.csv`, () => {
    const i = at(), u = i < 0 ? new Float32Array(L.m.n) : run.frames[i], {nx, ny, hx, hy} = L.m;
    return {head: ["x from the left wall (mm)", "depth below the surface (mm)", "saturation C / C*"],
      rows: Array.from(u, (x, n) => [+(1000 * (n % (nx + 1)) * hx).toFixed(5), +(1000 * (ny - Math.floor(n / (nx + 1))) * hy).toFixed(5), +x.toFixed(6)])};
  });
}
