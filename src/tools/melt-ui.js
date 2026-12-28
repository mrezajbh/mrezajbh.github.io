// The page "Melting a phase change material in the sun": a square block in cross-section, the sun on its upper side
// (src/tools/melt.js). The page opens with the values of my notebook "pcm solar" for paraffin wax and with the middle two thirds
// of the upper side lit, so that the map shows a melt whose front is curved. Where each slider starts and why is written on
// the page (tool-pcm-solar-melting.html, section "Where the sliders start").
import {PARTS, NOTEBOOK, FRAMES, CAP, PATTERNS, pattern, toText, fromText, block, melting, runAll, zoneMeans, front, meltStart} from "./melt.js";
import {sheet} from "./absorb.js";
import {fieldMap} from "./field.js";
import {chart, ticks, slider, setSlider, select, tiles, table, download, copyLink, readState, writeState, fix, sig} from "./ui.js";

const START = {w: "wide", q: 1000, h: NOTEBOOK.loss, l: NOTEBOOK.side, t: 5, m: NOTEBOOK.tm, s: NOTEBOOK.lf, y: 6, f: -1};
const LIN = {q: [100, 2000, 50], h: [2, 50, 1], l: [5, 40, 1], m: [305, 345, 1], s: [100, 260, 5]}, T_RANGE = [0.1, 24];
const NAMES = {wide: "The middle two thirds (8 of 12 parts)", all: "The whole side (12 parts)", left: "The left half (6)", alternate: "Every second part (6)", middle: "The middle third (4)"};
const HOT = 353.15;                                         // 80 °C: the highest temperature at which the data sheet of RT44HC gives a value (source 5 of the page, Table 2)
const round2 = x => +x.toPrecision(2), clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x)), C = k => k - 273.15;

export function mount(el) {
  const q = readState(), v = {...START};
  for (const [k, [lo, hi, step]] of Object.entries(LIN)) if (q[k] != null && q[k] !== "" && Number.isFinite(+q[k])) v[k] = clamp(Math.round(+q[k] / step) * step, lo, hi);
  if (q.t && Number.isFinite(+q.t)) v.t = clamp(round2(+q.t), ...T_RANGE);
  if (q.y && Number.isFinite(+q.y)) v.y = clamp(Math.round(+q.y), 1, PARTS);
  if (q.f && Number.isFinite(+q.f)) v.f = clamp(Math.round(+q.f), 0, FRAMES - 1);
  let lit = fromText(q.w) || pattern(START.w);

  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${select("mt-w", "Upper side lit by the sun", [["Patterns", [...Object.keys(PATTERNS).map(k => [k, NAMES[k]]), ["own", "Your own choice on the map"]]]], "wide")}
 <p class="tl-hint">Press a part in the top row of the map to light or shade the upper side there.</p>
 ${slider("mt-q", "Sunlight taken up by a lit part", {min: 100, max: 2000, step: 50, at: v.q})}
 <p class="tl-hint">Solar modules are tested with 1,000 W per m² (source 7).</p>
 ${slider("mt-h", "Heat loss coefficient of the upper side", {min: 2, max: 50, step: 1, at: v.h})}
 ${slider("mt-l", "Side of the block", {min: 5, max: 40, step: 1, at: v.l})}
 ${slider("mt-t", "Time shown", {min: -1, max: 1.3803, step: 0.0001, at: 0})}
 <p class="tl-hint" id="mt-cap" hidden></p>
 ${slider("mt-m", "Melting temperature", {min: 305, max: 345, step: 1, at: v.m})}
 ${slider("mt-s", "Heat of melting", {min: 100, max: 260, step: 5, at: v.s})}
 <p class="btns tl-b"><button type="button" class="btn" id="mt-reset">Back to the opening case</button><button type="button" class="btn" id="mt-link">Copy link</button><button type="button" class="btn" id="mt-csv">Download CSV</button></p>
</form>
<div class="tl-out">
 <div class="tl-fig"><div class="tl-cap"><b>The block at the end of the time shown</b><span id="mt-n0"></span></div><dl class="tl-k" id="mt-kk"></dl><p class="tl-hint" id="mt-hot" hidden>The hottest place is above 80 °C, the highest temperature at which the data sheet quoted on this page gives a value (source 5). Nothing but melting happens to the material in this model: it has no boiling and no decomposition.</p></div>
 <figure class="tl-fig hm-fig"><figcaption><b>Temperature in the block</b><span id="mt-n1"></span></figcaption>
  <div class="hm-two"><div id="mt-map"></div>
   <div class="hm-side"><p class="hm-key"><span><i class="l"></i>shaded part of the upper side</span><span><i class="f"></i>melting front, the melt above it</span><span><i class="c"></i>line of the cut below</span></p>
    <div class="b-f"><label for="mt-f">Time after the sun comes out</label><output class="b-val" for="mt-f"></output><input type="range" id="mt-f" min="0" max="${FRAMES}" step="1" value="${FRAMES}"></div>
    <p class="btns"><button type="button" class="btn" id="mt-play" disabled>Let the sun shine and watch</button></p></div></div>
  <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="mt-x1"></div></details></figure>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>A cut through the depth</b><span id="mt-n2"></span></figcaption>
   <div class="b-f hm-row"><label for="mt-y">Part of the upper side above the cut</label><output class="b-val" for="mt-y"></output><input type="range" id="mt-y" min="1" max="${PARTS}" step="1" value="${v.y}"></div>
   <ul class="b-lg"><li><i style="--c:var(--s1)"></i>this model</li><li><i style="--c:var(--s3)"></i>melting temperature</li><li><i class="hm-o"></i>exact series before the melting begins, whole side lit</li></ul><div class="tl-ch" id="mt-c1"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="mt-x2"></div></details></figure>
  <figure class="tl-fig"><figcaption><b>Where the sunlight goes</b><span id="mt-n3"></span></figcaption>
   <ul class="b-lg"><li><i style="--c:var(--s4)"></i>sunlight taken up</li><li><i style="--c:var(--s3)"></i>given back to the surroundings</li><li><i style="--c:var(--s1)"></i>stored in the block</li><li><i style="--c:var(--s2)"></i>of it as heat of melting</li></ul><div class="tl-ch" id="mt-c2"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="mt-x3"></div></details></figure>
 </div>
</div>`;
  const $ = k => el.querySelector("#mt-" + k), pct = (x, n = 1) => fix(100 * x, n), deg = (k, n = 1) => `${fix(C(k), n)} °C`;
  const dur = t => (t < 120 ? `${sig(t, 3)} s` : t < 7200 ? `${sig(t / 60, 3)} min` : `${sig(t / 3600, 3)} h`);
  let B, key = "", run = null, whole = null, job = 0, wait = 0, playing = 0, draw1, draw2, first = true;
  const seconds = () => 3600 * v.t, last = () => (run ? run.frames.length - 1 : -1);
  const at = () => (run ? Math.min(v.f < 0 ? FRAMES : v.f, last()) : -1);          // the stored field that is shown
  const allLit = () => lit.every(x => x), depth = r => (PARTS - 1 - r) * v.l / PARTS;   // depth of the upper edge of a row of zones
  const perArea = j => j / B.side / 1e6;                                          // J per metre of the third direction → MJ per m² of the upper side

  const map = fieldMap($("map"), {label: "Map of the temperature in the block", cols: PARTS, rows: PARTS, ratio: 1,
    keys: "The arrow keys choose a zone. In the top row, Enter lights or shades the upper side there.",
    tip: z => {
      const r = Math.floor(z / PARTS), c = z % PARTS, i = at(), m = i < 0 ? null : zoneMeans(B, run.frames[i]);
      return `<p class="x">Part ${c + 1} from the left, ${fix(depth(r), 1)} to ${fix(depth(r) + v.l / PARTS, 1)} mm deep</p><div class="r"><b>${m ? deg(m.temp[z]) : "–"}</b><span>mean temperature of this zone</span></div><div class="r"><b>${m ? pct(m.melted[z], 0) : "–"}%</b><span>of this zone is melted</span></div>`
        + (r === PARTS - 1 ? `<div class="r"><span>${lit[c] ? "The sun shines here. Press to shade it." : "This part is shaded. Press to let the sun in."}</span></div>` : "");
    },
    toggle: z => { if (Math.floor(z / PARTS) !== PARTS - 1) return; lit[z % PARTS] ^= 1; stop(); v.f = -1; update(); }});

  const when = () => { const i = at(); return i < 0 ? "" : !run.done ? "is being computed" : v.f < 0 ? `after ${dur(seconds())}` : `${dur(run.frames[i].t)} after the sun comes out`; };
  function paintMap(quick) {
    const i = at(); if (i < 0) return;
    const f = run.frames[i];
    const hot = Math.max(run.frames[last()].hi, B.ta + 1);                         // the colours run from the surroundings to the hottest place of the run
    map({nx: B.nx, ny: B.nz, u: f.temp, lo: B.ta, hi: hot, on: null, lid: lit, cutx: (v.y - 0.5) / PARTS, front: front(B, f.share), ends: [deg(B.ta), deg(hot)]});
    if (quick) return;
    const s = $("f"); s.value = v.f < 0 ? FRAMES : v.f; setSlider(s, run.done ? dur(f.t) : "");
    $("n1").textContent = when();
    const m = zoneMeans(B, f), cell = z => (m.melted[z] > 0.5 ? `<b>${fix(C(m.temp[z]), 1)}</b>` : fix(C(m.temp[z]), 1));
    $("x1").innerHTML = table("Mean temperature of every zone in °C; bold: more than half of the zone is melted", ["Depth (mm)", ...Array.from({length: PARTS}, (_, c) => `Part ${c + 1}`)],
      Array.from({length: PARTS}, (_, k) => { const r = PARTS - 1 - k; return [`${fix(depth(r), 1)} to ${fix(depth(r) + v.l / PARTS, 1)}`, ...Array.from({length: PARTS}, (_, c) => cell(r * PARTS + c))]; }), "hm-t");
  }
  // the cut under the middle of a part of the upper side; for a side that is lit everywhere, and before anything has melted,
  // the exact series of the conduction lies on it
  function cutNow() {
    const i = at(); if (i < 0) return null;
    const {nx, nz, w} = B, f = run.frames[i], col = Math.round((v.y - 0.5) * nx / PARTS), s = Array.from({length: nz + 1}, (_, j) => 1 - j / nz);
    const c = {xs: s.map(x => (1 - x) * v.l), fem: s.map((_, j) => f.temp[(nz - j) * w + col]), exact: null};
    if (allLit() && f.t > 0 && whole && (whole.first == null || f.t < whole.first)) c.exact = Array.from(sheet(B.biot, B.alpha * f.t / B.side ** 2, s), x => B.ta + (B.top - B.ta) * x);
    return c;
  }
  function numbers() {
    const done = run?.done, end = done ? run.frames[last()] : null, soon = "…", n = lit.reduce((t, x) => t + x, 0), exact = meltStart(B), wf = whole ? whole.frames.at(-1) : null;
    $("n0").textContent = `${n} of ${PARTS} parts of the upper side lit` + (done ? `; ${fix(run.steps)} time steps of ${dur(run.dt)}` : "");
    const startNote = exact == null ? "with the whole side lit the surface cannot reach the melting temperature" : `with the whole side lit after ${dur(exact)} by the exact series of the conduction`;
    $("hot").hidden = !(done && end.hi > HOT);
    $("kk").innerHTML = tiles([
      ["Melted", done ? pct(end.melted) : soon, "%", done ? `of the material after ${dur(seconds())}; with the whole side lit ${pct(wf.melted)}%` : "is being computed"],
      ["All melted after", done && run.all != null ? dur(run.all) : done ? "–" : soon, "", !done ? "is being computed" : (run.all == null ? "not within the time shown; " : "") + (whole.all != null ? `with the whole side lit after ${dur(whole.all)}` : "with the whole side lit not within the time shown either")],
      ["Melting begins after", done && run.first != null ? dur(run.first) : done ? "–" : soon, "", !done ? "is being computed" : (run.first == null ? "not within the time shown; " : "") + startNote],
      ["Hottest place", done ? fix(C(end.hi), 1) : soon, "°C", `a lit surface gives back all it takes up at ${deg(B.top)}: the surroundings plus the sunlight ÷ the loss coefficient`],
      ["Heat stored", done ? sig(perArea(end.stored), 3) : soon, "MJ per m²", done && end.stored > 0 ? `of the upper side; ${pct(end.latent / end.stored, 0)}% of it as heat of melting. It is ${pct(end.stored / end.taken, 0)}% of the sunlight taken up` : done ? "of the upper side" : "is being computed"],
      ["Stefan number", B.stefan > 0 ? sig(B.stefan, 2) : "–", "", B.stefan > 0 ? `the heat that warms the melt from the melting temperature to ${deg(B.top)}, over the heat of melting. Biot number ${sig(B.biot, 2)}` : `the block cannot melt: a lit surface stays below ${deg(B.top)}. Biot number ${sig(B.biot, 2)}`]]);
  }
  function tables() {
    const c = cutNow();
    if (c) {
      $("n2").textContent = `under part ${v.y} of the upper side, ${when()}`;
      $("x2").innerHTML = table(`Temperature under part ${v.y} of the upper side in °C`, ["Depth (mm)", "This model", ...(c.exact ? ["Exact series of the conduction"] : [])],
        c.xs.filter((_, j) => j % 2 === 0).map((x, k) => [fix(x, 2), fix(C(c.fem[2 * k]), 2), ...(c.exact ? [fix(C(c.exact[2 * k]), 2)] : [])]));
    }
    if (run?.done) {
      $("n3").textContent = `heat per m² of the upper side, from the first sunlight to ${dur(seconds())}`;
      $("x3").innerHTML = table("Heat in MJ per m² of the upper side, and the melted share of the material", ["Time", "Sunlight taken up", "Given back to the surroundings", "Stored in the block", "Of it as heat of melting", "Melted (%)"],
        run.frames.filter((_, i) => i % 10 === 0).map(f => [dur(f.t), sig(perArea(f.taken), 3), sig(perArea(f.lost), 3), sig(perArea(f.stored), 3), sig(perArea(f.latent), 3), pct(f.melted, 1)]));
    }
  }
  function figures() {
    const k2 = [v.q, v.h, v.l, v.m, v.s].join();
    if (k2 !== key) { B = block({sun: v.q, loss: v.h, side: v.l, tm: v.m, lf: v.s}); key = k2; }
    const most = round2(CAP * B.time / 3600), capped = v.t > most;
    if (capped) v.t = Math.max(T_RANGE[0], most > CAP * B.time / 3600 ? +(most * 0.95).toPrecision(2) : most);
    const cap = $("cap"); cap.hidden = !(CAP * B.time / 3600 < T_RANGE[1]); cap.textContent = `For a block of ${fix(v.l)} mm the page computes up to ${dur(3600 * most)}.`;
    const name = toText(lit), sel = $("w"); sel.value = Object.hasOwn(PATTERNS, name) ? name : "own";
    for (const k of Object.keys(LIN)) $(k).value = v[k];
    $("t").value = Math.log10(v.t);
    setSlider($("q"), `${fix(v.q)}<small> W per m²</small>`); setSlider($("h"), `${fix(v.h)}<small> W per m² and K</small>`);
    setSlider($("l"), `${fix(v.l)}<small> mm</small>`); setSlider($("t"), v.t < 2 ? `${sig(60 * v.t, 2)}<small> min</small>` : `${sig(v.t, 2)}<small> h</small>`);
    setSlider($("m"), `${fix(v.m)}<small> K, ${fix(C(v.m), 2)} °C</small>`); setSlider($("s"), `${fix(v.s)}<small> kJ per kg</small>`); setSlider($("y"), `${v.y}`);
    writeState(state());
    // the run is computed in the background once the inputs have rested; the map follows it
    clearTimeout(wait); cancel(); run = null; whole = null; $("play").disabled = true; $("n1").textContent = $("n2").textContent = $("n3").textContent = "is being computed"; $("x2").innerHTML = $("x3").innerHTML = "";
    numbers();
    wait = setTimeout(start, first ? 0 : 250); first = false;
  }
  const cancel = () => { clearTimeout(job); job = 0; };
  function start() {
    // the same block lit everywhere needs one column only
    whole = runAll(block({sun: v.q, loss: v.h, side: v.l, tm: v.m, lf: v.s}, {wide: 1}), null, seconds());
    const r = melting(B, lit, seconds()), mine = run = {dt: r.dt, steps: r.steps, frames: [r.frame()], first: null, all: null, done: false};
    const some = () => {
      if (run !== mine) return;
      const until = performance.now() + 14;
      while (r.done < r.steps && performance.now() < until) { r.advance(Math.min(r.per, 200, r.per - r.done % r.per)); if (r.done % r.per === 0) mine.frames.push(r.frame()); }
      if (r.done < r.steps) { paintMap(true); job = setTimeout(some, 0); return; }
      mine.first = r.first; mine.all = r.all; mine.done = true; $("play").disabled = false;
      numbers(); paintMap(); tables(); draw1(); draw2();
    };
    some();
  }
  const axis = (lo, hi, about = 5) => { const t = ticks(lo, hi, about), step = t[1] - t[0]; while (t[t.length - 1] < hi - 1e-9) t.push(+(t[t.length - 1] + step).toPrecision(12)); while (t[0] > lo + 1e-9) t.unshift(+(t[0] - step).toPrecision(12)); return t; };
  const chart1 = ({small}) => {
    const c = cutNow() || {xs: [0, v.l], fem: [], exact: null}, show = x => `${fix(x, 2)} °C`, t = axis(C(B.ta), C(Math.max(B.top, v.m) + 0.5), small ? 4 : 5), tm = C(v.m);
    return {H: small ? 300 : 330, X: {min: 0, max: v.l, ticks: ticks(0, v.l, small ? 4 : 6).filter(x => x <= v.l * 1.0000001), name: "Depth below the upper side (mm)", show: x => fix(x, x % 1 ? 1 : 0)},
      Y: {min: t[0], max: t[t.length - 1], ticks: t, name: "Temperature (°C)", show: x => fix(x, 0)}, xs: c.xs, head: i => `${fix(c.xs[i], 2)} mm below the upper side`,
      series: [{name: "melting temperature", c: "var(--s3)", thin: true, d: [[0, tm], [v.l, tm]]}, {name: "this model", c: "var(--s1)", d: c.fem.map((y, i) => [c.xs[i], C(y)])}],
      dots: c.exact ? c.exact.map((y, i) => [c.xs[i], C(y), "var(--ink)", true]).filter((_, i) => i % 3 === 0) : [],
      at: i => (c.fem.length ? [["this model", show(C(c.fem[i])), "var(--s1)", C(c.fem[i])], ...(c.exact ? [["exact series before the melting begins, whole side lit", show(C(c.exact[i])), "var(--ink)", C(c.exact[i])]] : []), ["melting temperature", show(tm), "var(--s3)", tm]] : [])};
  };
  const chart2 = ({small}) => {
    const ok = run?.done, fr = ok ? run.frames : [], unit = v.t < 2 ? 60 : 3600, xs = fr.length ? fr.map(f => f.t / unit) : [0, seconds() / unit];
    const top = Math.max(0.001, perArea(melting(B, lit, seconds()).power * seconds())), t = axis(0, top), show = x => `${sig(x, 3)} MJ per m²`, step = t[1] - t[0];
    const col = k => fr.map(f => [f.t / unit, perArea(f[k])]);
    return {H: small ? 300 : 330, X: {min: 0, max: seconds() / unit, ticks: ticks(0, seconds() / unit, small ? 4 : 5).filter(x => x <= seconds() / unit * 1.0000001), name: `Time after the sun comes out (${unit === 60 ? "min" : "h"})`, show: x => sig(x, 3)},
      Y: {min: 0, max: t[t.length - 1], ticks: t, name: "Heat (MJ per m² of the upper side)", show: x => fix(x, step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3)}, xs, head: i => (fr.length ? `${dur(fr[i].t)} after the sun comes out` : ""), now: ok && v.f >= 0 ? fr[v.f].t / unit : null,
      series: [{name: "sunlight taken up", c: "var(--s4)", d: col("taken")}, {name: "given back to the surroundings", c: "var(--s3)", d: col("lost")}, {name: "stored in the block", c: "var(--s1)", d: col("stored")}, {name: "of it as heat of melting", c: "var(--s2)", d: col("latent")}],
      at: i => (fr.length ? [["sunlight taken up", show(perArea(fr[i].taken)), "var(--s4)", perArea(fr[i].taken)], ["given back to the surroundings", show(perArea(fr[i].lost)), "var(--s3)", perArea(fr[i].lost)],
        ["stored in the block", show(perArea(fr[i].stored)), "var(--s1)", perArea(fr[i].stored)], ["of it as heat of melting", show(perArea(fr[i].latent)), "var(--s2)", perArea(fr[i].latent)]] : [])};
  };
  function stop() { cancelAnimationFrame(playing); playing = 0; $("play").textContent = "Let the sun shine and watch"; }
  const shown = () => { paintMap(); tables(); draw1(); draw2(); };
  function play() {
    if (playing) { stop(); return; }
    if (!run?.done) return;
    const t0 = performance.now(); $("play").textContent = "Stop";
    const tick = now => {
      const i = Math.floor((now - t0) / 60);
      if (i >= FRAMES) { stop(); v.f = -1; shown(); writeState(state()); return; }
      if (i !== v.f) { v.f = i; shown(); }
      playing = requestAnimationFrame(tick);
    };
    playing = requestAnimationFrame(tick);
  }
  const state = () => { const s = {}; for (const k of Object.keys(START)) if (k !== "w" && v[k] !== START[k]) s[k] = v[k]; const name = toText(lit); if (name !== START.w) s.w = name; return s; };
  const update = () => { figures(); draw1(); draw2(); };
  figures();
  draw1 = chart($("c1"), "Line chart: temperature along the depth under a part of the upper side, with the melting temperature", chart1);
  draw2 = chart($("c2"), "Line chart: the sunlight taken up, the heat given back to the surroundings and the heat stored in the block against the time", chart2, x => {
    if (run?.done) { stop(); const unit = v.t < 2 ? 60 : 3600, i = clamp(Math.round(x * unit / (run.dt * run.steps / FRAMES)), 0, FRAMES); v.f = i === FRAMES ? -1 : i; shown(); writeState(state()); } });
  $("w").addEventListener("change", ev => { if (Object.hasOwn(PATTERNS, ev.target.value)) { lit = pattern(ev.target.value); stop(); v.f = -1; update(); } else ev.target.value = Object.hasOwn(PATTERNS, toText(lit)) ? toText(lit) : "own"; });
  for (const k of Object.keys(LIN)) $(k).addEventListener("input", ev => { v[k] = +ev.target.value; stop(); v.f = -1; update(); });
  $("t").addEventListener("input", ev => { v.t = clamp(round2(10 ** +ev.target.value), ...T_RANGE); stop(); v.f = -1; update(); });
  $("y").addEventListener("input", ev => { v.y = +ev.target.value; setSlider($("y"), `${v.y}`); writeState(state()); if (run?.done) shown(); else paintMap(true); });
  $("f").addEventListener("input", ev => { if (!run?.done) return; stop(); const i = +ev.target.value; v.f = i >= FRAMES ? -1 : i; shown(); writeState(state()); });
  $("play").addEventListener("click", play);
  $("reset").addEventListener("click", () => { Object.assign(v, START); lit = pattern(START.w); stop(); update(); });
  copyLink($("link"));
  download($("csv"), () => `pcm-solar-melting-${toText(lit)}-${sig(at() < 0 ? seconds() : run.frames[at()].t, 3).replace(/,/g, "")}-s.csv`, () => {
    const i = at(), f = i < 0 ? null : run.frames[i], {nx, nz, w, h} = B;
    return {head: ["x from the left side (mm)", "depth below the upper side (mm)", "temperature (K)", "heat of melting taken up (share)"],
      rows: Array.from({length: B.n}, (_, n) => [+(1000 * (n % w) * h).toFixed(4), +(1000 * (nz - Math.floor(n / w)) * h).toFixed(4), f ? +f.temp[n].toFixed(3) : B.ta, f ? +Math.max(0, Math.min(1, f.share[n])).toFixed(4) : 0])};
  });
}
