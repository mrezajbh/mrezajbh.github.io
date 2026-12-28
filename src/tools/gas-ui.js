// The page "Gas compression": the electricity that a compressor of several stages needs for a kg of a pure gas,
// with the gas described by its reference equation of state (src/tools/gas.js).
// The page opens with the case of record 9013 of the hydrogen program of the US Department of Energy: hydrogen from 20 to 350 bar
// at 300 K, an isentropic efficiency of 56%, a motor efficiency of 92% and a station of 1,000 kg a day. The record does not give
// the number of stages: three is the choice of this page.
import {gas, compressor} from "./gas.js";
import {LHV_H2} from "./cost.js";
import {chart, ticks, slider, setSlider, select, tiles, table, download, copyLink, readState, writeState, fix, sig, esc, chem} from "./ui.js";
import {addPlay} from "../sweep.js";

const BAR = 1e5, ZERO = 273.15, KWH = 3.6e6, TOP = 1000;                 // Pa in a bar, K at 0 °C, J in a kWh, highest pressure of the page in bar
const START = {g: "hydrogen", p1: 20, p2: 350, t1: 27, tc: 27, n: 3, e: 56, m: 92, f: 42};
const NAME = {hydrogen: "Hydrogen", nitrogen: "Nitrogen", methane: "Methane", "carbon-monoxide": "Carbon monoxide", argon: "Argon", "carbon-dioxide": "Carbon dioxide"};
const round2 = v => +(10 ** v).toPrecision(2), bar = p => (p >= 10 ? fix(p) : sig(p, 2));
const LOG = {p1: [1, 500], p2: [2, TOP], f: [1, 10000]};                 // sliders on a logarithmic scale: lowest and highest value
const LIN = {t1: [0, 100], tc: [0, 100], n: [1, 8], e: [40, 100], m: [70, 100]};
const axis = m => { const t = ticks(0, m, 5), step = t[1] - t[0]; if (t[t.length - 1] < m - 1e-9) t.push(+(t[t.length - 1] + step).toPrecision(12)); return t; };
const DECADE = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];

export async function mount(el) {
  let D;
  try { const r = await fetch("assets/data/gas-eos.json"); if (!r.ok) throw new Error(r.status); D = (await r.json()).gases; }
  catch { el.innerHTML = '<p class="tl-wait">The equations of state could not be loaded. Please load the page again.</p>'; return; }
  const q = readState(), v = {...START}, made = {};
  if (D[q.g]) v.g = q.g;
  for (const [k, [lo, hi]] of Object.entries({...LOG, ...LIN})) if (q[k] != null && q[k] !== "" && Number.isFinite(+q[k])) v[k] = Math.max(lo, Math.min(hi, +q[k]));
  v.n = Math.round(v.n);
  const model = (k, ideal) => (made[k + ideal] ||= gas(D[k], ideal));

  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${select("gc-g", "Gas", [["Pure gases", Object.keys(D).map(k => [k, `${NAME[k]} (${chem(D[k].formula)})`])]], v.g)}
 <p class="tl-hint" id="gc-eos"></p>
 ${slider("gc-p1", "Inlet pressure", {min: 0, max: Math.log10(LOG.p1[1]), step: 0.005, at: 0})}
 ${slider("gc-p2", "Outlet pressure", {min: Math.log10(LOG.p2[0]), max: 3, step: 0.005, at: 0})}
 ${slider("gc-t1", "Inlet temperature", {min: 0, max: 100, step: 1, at: v.t1})}
 ${slider("gc-n", "Stages", {min: 1, max: 8, step: 1, at: v.n})}
 <p class="tl-hint">Every stage has the same pressure ratio. A cooler follows every stage.</p>
 ${slider("gc-tc", "Temperature after each cooler", {min: 0, max: 100, step: 1, at: v.tc})}
 ${slider("gc-e", "Isentropic efficiency of a stage", {min: 40, max: 100, step: 1, at: v.e})}
 ${slider("gc-m", "Efficiency of the motor", {min: 70, max: 100, step: 1, at: v.m})}
 ${slider("gc-f", "Mass flow", {min: 0, max: 4, step: 0.01, at: 0})}
 <p class="btns tl-b"><button type="button" class="btn" id="gc-reset">Back to the opening case</button><button type="button" class="btn" id="gc-link">Copy link</button><button type="button" class="btn" id="gc-csv">Download CSV</button></p>
</form>
<div class="tl-out">
 <p class="tl-msg" id="gc-msg" role="status" hidden></p>
 <div class="tl-fig"><div class="tl-cap"><b id="gc-h0"></b><span id="gc-n0"></span></div><dl class="tl-k" id="gc-k"></dl></div>
 <div class="tl-fig"><div class="tl-cap"><b>The stages</b><span id="gc-n1"></span></div><div class="b-tv tl-tv"><div class="tw" id="gc-x1"></div></div></div>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>Energy against the outlet pressure</b><span id="gc-n2"></span></figcaption><ul class="b-lg" id="gc-lg1"></ul><div class="tl-ch" id="gc-c1"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="gc-x2"></div></details></figure>
  <figure class="tl-fig"><figcaption><b>Energy against the number of stages</b><span id="gc-n3"></span></figcaption><ul class="b-lg" id="gc-lg2"></ul><div class="tl-ch" id="gc-c2"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="gc-x3"></div></details></figure>
 </div>
</div>`;
  const $ = k => el.querySelector("#gc-" + k), C = T => T - ZERO, kwh = j => j / KWH;
  const nStages = n => (n === 1 ? "1 stage" : `${n} stages`);
  const name = () => NAME[v.g], low = () => name().toLowerCase();
  const inputs = (more = {}) => ({p1: v.p1 * BAR, p2: v.p2 * BAR, T1: v.t1 + ZERO, Tcool: v.tc + ZERO, stages: v.n, eta: v.e / 100, ...more});
  const run = (ideal, more) => (inputs(more).p2 > inputs(more).p1 ? compressor(model(v.g, ideal), inputs(more)) : {error: "order"});
  const hottest = c => c.rows.reduce((a, r, i) => (r.out.T > a[0] ? [r.out.T, i + 1] : a), [0, 0]);
  let R, sweep, steps, draw1, draw2;

  // why there is no result, in words
  function reason(c) {
    const g = D[v.g], crit = `${fix(C(g.Tc), 1)} °C`;
    if (c.error === "order") return "The outlet pressure must be above the inlet pressure.";
    if (c.error === "hot") return `Stage ${c.stage} would end above ${fix(C(c.limit))} °C, the upper limit of the equation of state for ${low()}. Use more stages, a higher efficiency or a lower outlet pressure.`;
    const ps = c.vapourPressure / BAR, where = `At ${fix(C(c.T))} °C ${low()} is a liquid at ${bar(c.p / BAR)} bar: its vapour pressure there is ${fix(ps, 1)} bar.`;
    return c.stage ? `${where} The cooler after stage ${c.stage} would reach that state. This page computes gases only: set the coolers above ${crit}, the critical temperature, or change the pressures or the number of stages.`
      : `${where} This page computes gases only: lower the inlet pressure or set the inlet above ${crit}, the critical temperature.`;
  }
  function figures() {
    const g = D[v.g], per = v.m / 100, flow = v.f;
    for (const k of ["p1", "p2", "f"]) $(k).value = Math.log10(v[k]);
    for (const k of Object.keys(LIN)) $(k).value = v[k];
    setSlider($("p1"), `${bar(v.p1)}<small> bar</small>`); setSlider($("p2"), `${bar(v.p2)}<small> bar</small>`);
    setSlider($("t1"), `${v.t1}<small> °C</small>`); setSlider($("tc"), `${v.tc}<small> °C</small>`); setSlider($("n"), `${v.n}`);
    setSlider($("e"), `${v.e}<small>%</small>`); setSlider($("m"), `${v.m}<small>%</small>`); setSlider($("f"), `${fix(flow)}<small> kg per hour</small>`);
    $("eos").innerHTML = `Equation of state of ${esc(g.paper)}, used here up to ${fix(C(g.Tmax))} °C and ${fix(TOP)} bar.`;
    R = run(false);
    const msg = $("msg"); msg.hidden = !R.error; msg.textContent = R.error ? reason(R) : "";
    $("h0").textContent = `${name()} from ${bar(v.p1)} to ${bar(v.p2)} bar`;
    $("n0").textContent = `${nStages(v.n)}, isentropic efficiency ${v.e}%, motor ${v.m}%`;
    if (R.error) { $("k").innerHTML = ""; $("x1").innerHTML = ""; $("n1").textContent = ""; }
    else {
      const I = run(true), e = kwh(R.work) / per, [hot, at] = hottest(R), kW = e * flow, heat = kwh(R.heat) * flow, same = v.t1 === v.tc && R.last.T === R.first.T;
      const power = x => (x >= 1000 ? [fix(x / 1000, 2), "MW"] : [sig(x, 3), "kW"]);
      $("k").innerHTML = tiles([
        ["Electricity", sig(e, 3), "kWh per kg", `${fix(R.work / 1000, 1)} kJ per kg at the shaft, divided by the efficiency of the motor${v.g === "hydrogen" ? `; ${fix(100 * e / LHV_H2, 1)}% of the lower heating value of hydrogen, ${fix(LHV_H2, 1)} kWh per kg` : ""}`],
        ["Power of the motor", ...power(kW), `for ${fix(flow)} kg per hour, ${fix(24 * flow)} kg a day`],
        ["Hottest gas", fix(C(hot)), "°C", v.n > 1 ? `at the outlet of stage ${at} of ${v.n}; pressure ratio of a stage ${sig(R.ratio, 3)}` : `at the outlet of stage ${at}; pressure ratio of a stage ${sig(R.ratio, 3)}`],
        ["Heat to take away", ...power(heat), `${fix(R.heat / 1000, 1)} kJ per kg of gas ${R.rows.filter(r => r.heat > 0).length === 1 ? "in the cooler" : "in the coolers"}`],
        ["Least work by the second law", sig(kwh(R.least), 3), "kWh per kg", `${same ? `compression at a constant ${v.t1} °C without losses` : `between the same inlet and delivered gas, heat given off at ${v.tc} °C`}; ${fix(100 * R.least / R.work, 1)}% of the work at the shaft`],
        ["Real gas against ideal gas", I.error ? "–" : (R.work >= I.work ? "+" : "−") + fix(100 * Math.abs(R.work / I.work - 1), 1), "%", I.error ? "" : `the same stages would need ${sig(kwh(I.work) / per, 3)} kWh per kg if ${low()} were an ideal gas`]]);
      $("n1").textContent = `pressure ratio ${sig(R.ratio, 3)} each; the volume flow for ${fix(flow)} kg per hour`;
      $("x1").innerHTML = table(`The stages of the compressor for ${low()}`, ["Stage", "Inlet (bar)", "Inlet (°C)", "Compressibility factor at the inlet", "Volume flow at the inlet (m³ per hour)", "Outlet (bar)", "Outlet without losses (°C)", "Outlet (°C)", "Work (kJ per kg)", "Heat taken away after it (kJ per kg)"],
        [...R.rows.map((r, i) => [i + 1, sig(r.inlet.p / BAR, 3), fix(C(r.inlet.T), 1), fix(r.inlet.Z, 3), sig(flow / (r.inlet.rho * g.M), 3), sig(r.out.p / BAR, 3), fix(C(r.isentropic.T), 1), fix(C(r.out.T), 1), fix(r.work / 1000, 1), fix(r.heat / 1000, 1)]),
          ["Sum", "", "", "", "", "", "", "", fix(R.work / 1000, 1), fix(R.heat / 1000, 1)]], "gc-st", true);
    }
    // the two charts: the outlet pressure and the number of stages are varied, everything else stays
    const lo = v.p1 * 1.05, n = 36, xs = Array.from({length: n + 1}, (_, i) => +(lo * (TOP / lo) ** (i / n)).toPrecision(3));
    const one = (ideal, more) => { const c = run(ideal, more); return c.error ? null : c; };
    const real = xs.map(p => one(false, {p2: p * BAR})), ideal = xs.map(p => one(true, {p2: p * BAR}));
    sweep = {xs, real: real.map(c => (c ? kwh(c.work) / per : NaN)), ideal: ideal.map(c => (c ? kwh(c.work) / per : NaN)), least: real.map(c => (c ? kwh(c.least) : NaN))};
    const ns = [1, 2, 3, 4, 5, 6, 7, 8], each = ns.map(N => one(false, {stages: N}));
    steps = {ns, el: each.map(c => (c ? kwh(c.work) / per : NaN)), least: each.map(c => (c ? kwh(c.least) : NaN)), hot: each.map(c => (c ? C(hottest(c)[0]) : NaN))};
    const num = x => (Number.isFinite(x) ? sig(x, 3) : "–");
    $("n2").textContent = `kWh per kg of ${low()}, ${nStages(v.n)} from ${bar(v.p1)} bar`;
    $("lg1").innerHTML = `<li><i style="--c:var(--s1)"></i>electricity, this compressor</li><li><i style="--c:var(--s2)"></i>electricity, if the gas were ideal</li><li><i class="you"></i>least work by the second law</li>`;
    $("x2").innerHTML = table(`Energy against the outlet pressure, in kWh per kg of ${low()}`, ["Outlet pressure (bar)", "Electricity, this compressor", "Electricity, if the gas were ideal", "Least work by the second law"],
      xs.filter((_, i) => i % 3 === 0).map((p, j) => [bar(p), num(sweep.real[3 * j]), num(sweep.ideal[3 * j]), num(sweep.least[3 * j])]));
    $("n3").textContent = `kWh per kg of ${low()}, from ${bar(v.p1)} to ${bar(v.p2)} bar`;
    $("lg2").innerHTML = `<li><i style="--c:var(--s1)"></i>electricity, this compressor</li><li><i class="you"></i>least work by the second law</li>`;
    $("x3").innerHTML = table(`Energy against the number of stages, in kWh per kg of ${low()}`, ["Stages", "Electricity, this compressor", "Least work by the second law", "Hottest gas (°C)"],
      ns.map((N, i) => [N, num(steps.el[i]), num(steps.least[i]), Number.isFinite(steps.hot[i]) ? fix(steps.hot[i]) : "above the limit or a liquid"]));
    const s = {}; for (const k of Object.keys(START)) if (v[k] !== START[k]) s[k] = v[k];
    writeState(s);
  }
  const top = list => { const m = Math.max(0, ...list.flat().filter(Number.isFinite)); return axis(m > 0 ? m : 1); };
  const chart1 = ({small}) => {
    const S = sweep, t = top([S.real, S.ideal, S.least]), lo = S.xs[0], show = x => (Number.isFinite(x) ? sig(x, 3) + " kWh per kg" : null);
    return {H: small ? 300 : 330, left: small ? 44 : 52, X: {min: lo, max: TOP, log: true, ticks: DECADE.filter(x => x >= lo && x <= TOP && (!small || String(x)[0] !== "2")), name: "Outlet pressure (bar)", show: x => fix(x)},
      Y: {min: 0, max: t[t.length - 1], ticks: t, name: "Energy (kWh per kg)", show: x => sig(x, 3)}, now: v.p2 > lo ? v.p2 : null, xs: S.xs, head: i => `${bar(S.xs[i])} bar at the outlet`,
      series: [{name: "the ideal gas", c: "var(--s2)", d: S.xs.map((x, i) => [x, S.ideal[i]])}, {name: "the least work", c: "var(--ink)", dash: "5 4", d: S.xs.map((x, i) => [x, S.least[i]])}, {name: "this compressor", c: "var(--s1)", d: S.xs.map((x, i) => [x, S.real[i]])}],
      at: i => [["electricity, this compressor", show(S.real[i]), "var(--s1)", S.real[i]], ["electricity, if the gas were ideal", show(S.ideal[i]), "var(--s2)", S.ideal[i]], ["least work by the second law", show(S.least[i]), "var(--ink)", S.least[i]]]};
  };
  const chart2 = ({small}) => {
    const S = steps, t = top([S.el, S.least]), show = x => (Number.isFinite(x) ? sig(x, 3) + " kWh per kg" : null);
    return {H: small ? 300 : 330, left: small ? 44 : 52, X: {min: 1, max: 8, ticks: S.ns, name: "Number of stages", show: x => String(x)},
      Y: {min: 0, max: t[t.length - 1], ticks: t, name: "Energy (kWh per kg)", show: x => sig(x, 3)}, now: v.n, xs: S.ns, head: i => `${nStages(S.ns[i])}${Number.isFinite(S.hot[i]) ? `, hottest gas ${fix(S.hot[i])} °C` : ": above the limit of the equation of state, or a liquid"}`,
      series: [{name: "the least work", c: "var(--ink)", dash: "5 4", d: S.ns.map((x, i) => [x, S.least[i]])}, {name: "this compressor", c: "var(--s1)", d: S.ns.map((x, i) => [x, S.el[i]])}],
      dots: S.ns.map((x, i) => [x, S.el[i], "var(--s1)"]).filter(d => Number.isFinite(d[1])),
      at: i => [["electricity, this compressor", show(S.el[i]), "var(--s1)", S.el[i]], ["least work by the second law", show(S.least[i]), "var(--ink)", S.least[i]]]};
  };
  const update = () => { figures(); draw1(); draw2(); };
  figures();
  draw1 = chart($("c1"), "Line chart: energy for a kg of gas against the outlet pressure", chart1, x => { v.p2 = Math.max(LOG.p2[0], Math.min(TOP, round2(Math.log10(x)))); update(); });
  draw2 = chart($("c2"), "Line chart: energy for a kg of gas against the number of stages", chart2, N => { v.n = N; update(); });
  $("g").addEventListener("change", ev => { v.g = ev.target.value; update(); });
  for (const k of Object.keys(LOG)) $(k).addEventListener("input", ev => { v[k] = Math.max(LOG[k][0], Math.min(LOG[k][1], round2(+ev.target.value))); update(); });
  for (const k of Object.keys(LIN)) $(k).addEventListener("input", ev => { v[k] = +ev.target.value; update(); });
  $("reset").addEventListener("click", () => { Object.assign(v, START); $("g").value = v.g; update(); });
  addPlay($("p2"), {from: () => Math.log10(v.p1) + 0.03});   // the outlet pressure can be played, from just above the inlet pressure (the sliders of the pressures hold the logarithm)
  copyLink($("link"));
  download($("csv"), () => `gas-compression-${v.g}-${v.p1}-to-${v.p2}-bar.csv`, () => ({
    head: ["stage", "inlet pressure (bar)", "inlet temperature (°C)", "compressibility factor at the inlet", "density at the inlet (kg/m3)", "outlet pressure (bar)", "outlet temperature without losses (°C)", "outlet temperature (°C)", "work (kJ/kg)", "heat taken away after the stage (kJ/kg)"],
    rows: R.error ? [] : R.rows.map((r, i) => [i + 1, +(r.inlet.p / BAR).toPrecision(6), +C(r.inlet.T).toFixed(3), +r.inlet.Z.toFixed(5), +(r.inlet.rho * D[v.g].M).toPrecision(6), +(r.out.p / BAR).toPrecision(6), +C(r.isentropic.T).toFixed(3), +C(r.out.T).toFixed(3), +(r.work / 1000).toFixed(3), +(r.heat / 1000).toFixed(3)])}));
}
