// The page "Reaction equilibrium": inputs, key figures, two charts and two tables around src/tools/equilibrium.js.
import {SPECIES} from "./thermo.js";
import {equilibrium, reaction, T_MIN, T_MAX} from "./equilibrium.js";
import {chart, ticks, slider, setSlider, select, choice, tiles, table, download, copyLink, readState, writeState, sig, fix, chem, chemH, esc} from "./ui.js";
import {addPlay} from "../sweep.js";

// feed: [species, moles at the start, lowest, highest]; the first species is the basis, 1 mol. T: lowest, highest, start (K). p: start (bar).
// rx: the reaction that the key figures name, as stoichiometric numbers.
export const SYSTEMS = [
  ["CO2 and hydrogen", [
    {id: "rwgs", name: "Reverse water-gas shift", feed: [["CO2", 1], ["H2", 3, 0.5, 6]], species: ["CO2", "H2", "CO", "H2O"], T: [400, 1500, 1000], p: 1, rx: {CO2: -1, H2: -1, CO: 1, H2O: 1}},
    {id: "methanol", name: "Methanol from CO2", feed: [["CO2", 1], ["H2", 3, 1, 6]], species: ["CO2", "H2", "CH3OH", "H2O", "CO"], T: [400, 700, 520], p: 50, rx: {CO2: -1, H2: -3, CH3OH: 1, H2O: 1}},
    {id: "methanation", name: "CO2 methanation", feed: [["CO2", 1], ["H2", 4, 1, 6]], species: ["CO2", "H2", "CH4", "H2O", "CO"], T: [400, 1200, 600], p: 1, rx: {CO2: -1, H2: -4, CH4: 1, H2O: 2}},
    {id: "shift", name: "Water-gas shift", feed: [["CO", 1], ["H2O", 1, 0.5, 5]], species: ["CO", "H2O", "CO2", "H2"], T: [400, 1300, 600], p: 1, rx: {CO: -1, H2O: -1, CO2: 1, H2: 1}}]],
  ["Methane", [
    {id: "steam", name: "Steam reforming of methane", feed: [["CH4", 1], ["H2O", 3, 0.5, 5]], species: ["CH4", "H2O", "CO", "H2", "CO2", "C(gr)"], T: [500, 1500, 1100], p: 1, rx: {CH4: -1, H2O: -1, CO: 1, H2: 3}},
    {id: "dry", name: "Dry reforming of methane", feed: [["CH4", 1], ["CO2", 1, 0.3, 3]], species: ["CH4", "CO2", "CO", "H2", "H2O", "C(gr)"], T: [500, 1500, 1100], p: 1, rx: {CH4: -1, CO2: -1, CO: 2, H2: 2}},
    {id: "partial", name: "Partial oxidation of methane", feed: [["CH4", 1], ["O2", 0.5, 0.2, 2]], species: ["CH4", "O2", "CO", "H2", "CO2", "H2O", "C(gr)"], T: [500, 1800, 1200], p: 1, rx: {CH4: -1, O2: -0.5, CO: 1, H2: 2}},
    {id: "pyrolysis", name: "Methane pyrolysis", feed: [["CH4", 1]], species: ["CH4", "H2", "C(gr)", "C2H2", "C2H4", "C2H6"], T: [500, 2000, 1300], p: 1, rx: {CH4: -1, "C(gr)": 1, H2: 2}}]],
  ["Ammonia", [
    {id: "ammonia", name: "Ammonia synthesis", feed: [["N2", 1], ["H2", 3, 1, 6]], species: ["N2", "H2", "NH3"], T: [400, 1000, 700], p: 200, rx: {N2: -1, H2: -3, NH3: 2}},
    {id: "cracking", name: "Ammonia cracking", feed: [["NH3", 1]], species: ["NH3", "N2", "H2"], T: [300, 1100, 700], p: 1, rx: {NH3: -2, N2: 1, H2: 3}}]],
  ["Splitting at high temperature", [
    {id: "co2", name: "CO2 splitting", feed: [["CO2", 1]], species: ["CO2", "CO", "O2", "O"], T: [1000, 3000, 2500], p: 1, rx: {CO2: -1, CO: 1, O2: 0.5}},
    {id: "water", name: "Water splitting", feed: [["H2O", 1]], species: ["H2O", "H2", "O2", "OH", "H", "O"], T: [1000, 3000, 2500], p: 1, rx: {H2O: -1, H2: 1, O2: 0.5}}]]];
const ALL = Object.keys(SPECIES), FLAT = SYSTEMS.flatMap(g => g[1]), MOST = 8, STEPS = 60, BARS = [1, 10, 100];
const SHADE = ["var(--q1)", "var(--q2)", "var(--q3)"];
const side = (nu, s) => Object.entries(nu).filter(([, v]) => v * s > 0).map(([k, v]) => (Math.abs(v) === 1 ? "" : (Math.abs(v) === 0.5 ? "½" : Math.abs(v)) + " ") + chemH(k).replace(" (graphite)", "")).join(" + ");
export const equation = nu => `${side(nu, -1)} ⇌ ${side(nu, 1)}`;
const pressure = v => +(10 ** v).toPrecision(2), bar = p => (p >= 10 ? fix(p) : sig(p, 2));
const share = v => (v >= 1e-4 ? sig(100 * v, 3) + "%" : v > 1e-300 ? sig(v, 2) : "0"), amount = v => (v > 1e-300 ? sig(v, 3) : "0");

export function mount(el) {
  const q = readState(), first = FLAT.find(s => s.id === q.s) || FLAT[0];
  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${select("eq-s", "Reaction system", SYSTEMS.map(([g, list]) => [g, list.map(s => [s.id, s.name])]), first.id)}
 <p class="tl-rx" id="eq-rx"></p>
 ${slider("eq-T", "Temperature", {min: 0, max: 1, step: 1, at: 0})}
 ${slider("eq-p", "Pressure", {min: -2, max: 2.5, step: 0.05, at: 0})}
 <div id="eq-feed"></div>
 <fieldset class="tl-f"><legend>Species at equilibrium <small>up to ${MOST}</small></legend><div class="tl-chips" id="eq-sp">${ALL.map(k => `<label><input type="checkbox" value="${k}"><span>${chemH(k).replace(" (graphite)", "<small> graphite</small>")}</span></label>`).join("")}</div></fieldset>
 ${choice("eq-y", "Scale of the amounts", [["lin", "Linear"], ["log", "Logarithmic"]], q.y === "log" ? "log" : "lin")}
 <p class="btns tl-b"><button type="button" class="btn" id="eq-link">Copy link</button><button type="button" class="btn" id="eq-csv">Download CSV</button></p>
</form>
<div class="tl-out">
 <p class="tl-msg" id="eq-msg" role="status" hidden></p>
 <dl class="tl-k" id="eq-k"></dl>
 <figure class="tl-fig"><figcaption><b>Amounts at equilibrium</b><span id="eq-n1"></span></figcaption><ul class="b-lg" id="eq-lg"></ul><div class="tl-ch" id="eq-c1"></div>
  <details class="b-tv"><summary>Table of this chart</summary><div class="tw long" id="eq-t1"></div></details></figure>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b id="eq-h2"></b><span>at four pressures</span></figcaption><ul class="b-lg" id="eq-lg2"></ul><div class="tl-ch" id="eq-c2"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw long" id="eq-t2"></div></details></figure>
  <div class="tl-fig"><div class="tl-cap"><b>Mixture at your temperature</b><span id="eq-n3"></span></div><div class="b-tv tl-tv" id="eq-t3"></div>
   <dl class="tl-k two" id="eq-k2"></dl></div>
 </div>
</div>`;
  const $ = id => el.querySelector("#eq-" + id), sel = $("s"), iT = $("T"), ip = $("p"), boxes = [...$("sp").querySelectorAll("input")], msg = $("msg");
  let sys, feed, species, T, p, grid, main, refs, here, draw1, draw2;
  const slot = new Map();
  const COLOUR = k => `var(--s${slot.get(k) + 1})`;
  const feedOf = () => Object.fromEntries(sys.feed.map(([k], i) => [k, feed[i]]));
  const solve = (T, p) => { try { const r = equilibrium({T, p, feed: feedOf(), species}); return r.converged ? r : null; } catch { return null; } };
  const conv = r => (r ? 1 - r.n[sys.feed[0][0]] / feed[0] : NaN);

  function choose(id, from = {}) {                       // a reaction system with its start values, or the values of the address
    sys = FLAT.find(s => s.id === id); sel.value = sys.id;
    const num = (v, lo, hi, d) => (v != null && v !== "" && Number.isFinite(+v) ? Math.max(lo, Math.min(hi, +v)) : d);
    feed = sys.feed.map(([, at, lo, hi], i) => (i ? num(from["r" + i], lo, hi, at) : 1));
    iT.min = sys.T[0]; iT.max = sys.T[1]; iT.step = 10; iT.value = num(from.T, sys.T[0], sys.T[1], sys.T[2]);
    ip.value = Math.log10(num(from.p, 0.01, 300, sys.p));
    $("feed").innerHTML = sys.feed.slice(1).map(([k, , lo, hi], i) => slider("eq-r" + (i + 1), `${chemH(k)} in the feed`, {min: lo, max: hi, step: 0.1, at: feed[i + 1]})).join("");
    const elements = new Set(sys.feed.flatMap(([k]) => Object.keys(SPECIES[k].el))), fed = sys.feed.map(f => f[0]);
    const asked = from.sp ? from.sp.split(",").filter(k => SPECIES[k]) : sys.species;
    for (const b of boxes) {
      const ok = Object.keys(SPECIES[b.value].el).every(e => elements.has(e));
      b.checked = ok && (fed.includes(b.value) || asked.includes(b.value)); b.disabled = !ok || fed.includes(b.value); b.parentElement.hidden = !ok;
    }
    slot.clear(); limit(); $("rx").innerHTML = equation(sys.rx);
  }
  function limit() {                                     // at most eight species; the species of the feed stay
    const fed = sys.feed.map(f => f[0]), free = boxes.filter(b => b.checked && !fed.includes(b.value));
    free.slice(MOST - fed.length).forEach(b => { b.checked = false; });
    const full = boxes.filter(b => b.checked).length >= MOST;
    for (const b of boxes) if (!b.parentElement.hidden) b.disabled = fed.includes(b.value) || (!b.checked && full);
    // a species keeps its colour while it is ticked: it takes the first free place, and gives it back when it goes
    for (const k of [...slot.keys()]) if (!boxes.some(b => b.checked && b.value === k)) slot.delete(k);
    for (const k of [...sys.species, ...ALL]) if (!slot.has(k) && boxes.some(b => b.checked && b.value === k)) slot.set(k, Array.from({length: MOST}, (_, i) => i).find(i => ![...slot.values()].includes(i)));
  }

  function read(all) {                                    // the form into the state; all: feed, species or pressure changed, so the curves are computed again
    T = +iT.value; p = pressure(+ip.value); species = boxes.filter(b => b.checked).map(b => b.value).sort((a, b) => slot.get(a) - slot.get(b));
    sys.feed.slice(1).forEach((f, i) => { feed[i + 1] = +$("r" + (i + 1)).value; setSlider($("r" + (i + 1)), `${fix(feed[i + 1], 1)}<small> mol per mol of ${chemH(sys.feed[0][0])}</small>`); });
    setSlider(iT, `${fix(T)}<small> K · ${fix(T - 273.15)} °C</small>`); setSlider(ip, `${bar(p)}<small> bar</small>`);
    if (all !== "T") {
      grid = Array.from({length: STEPS + 1}, (_, i) => Math.round(sys.T[0] + (sys.T[1] - sys.T[0]) * i / STEPS));
      main = grid.map(t => solve(t, p));
      if (all !== "p" || !refs) refs = BARS.map(b => grid.map(t => conv(solve(t, b))));
    }
    here = solve(T, p);
    writeState({s: sys.id, T, p, ...Object.fromEntries(sys.feed.slice(1).map((f, i) => ["r" + (i + 1), feed[i + 1]])), sp: [...species].sort().join() === [...sys.species].sort().join() ? "" : species.join(","), y: el.querySelector("[name=eq-y]:checked").value === "log" ? "log" : ""});
  }

  const basis = () => `mol per mol of ${chem(sys.feed[0][0])} fed`;
  function figures() {
    msg.hidden = !!here; if (!here) msg.textContent = "No equilibrium could be computed for these inputs. Choose more species or another feed.";
    const base = sys.feed[0][0], r = reaction(sys.rx, T), gas = here ? here.gasMoles : NaN, solid = here ? species.filter(k => SPECIES[k].solid).reduce((t, k) => t + here.n[k], 0) : 0;
    $("k").innerHTML = tiles([
      ...sys.feed.map(([k], i) => [`Conversion of ${chemH(k)}`, here ? fix(100 * (1 - here.n[k] / feed[i]), 1) : "–", "%"]),
      ["Gas after the reaction", sig(gas, 4), `mol per mol of ${chemH(base)}`],
      ...(species.some(k => SPECIES[k].solid) ? [["Solid carbon", here ? amount(solid) : "–", `mol per mol of ${chemH(base)}`]] : [])]);
    $("k2").innerHTML = tiles([[`Δ<i>H</i>° of ${equation(sys.rx)}`, fix(r.dH, 1), "kJ/mol"], ["Δ<i>G</i>°", fix(r.dG, 1), "kJ/mol"], ["Equilibrium constant <i>K</i>", sig(r.K, 3), r.dn ? "pressures in atm" : ""]]);
    $("n3").textContent = `${fix(T)} K and ${bar(p)} bar`;
    $("t3").innerHTML = here ? table(`Amounts and gas composition at ${fix(T)} K and ${bar(p)} bar`, ["Species", `Amount, ${basis()}`, "Share of the gas"],
      species.map(k => [chemH(k), amount(here.n[k]), SPECIES[k].solid ? "solid" : share(here.x[k])]), "", true) : "";
    $("n1").textContent = `against temperature at ${bar(p)} bar, in ${basis()}`;
    $("h2").innerHTML = `Conversion of ${chemH(base)}`;
    $("lg").innerHTML = species.map(k => `<li><i style="--c:${COLOUR(k)}"></i><span>${chemH(k)}</span></li>`).join("");
    $("lg2").innerHTML = BARS.map((b, i) => `<li><i style="--c:${SHADE[i]}"></i>${b} bar</li>`).join("") + `<li><i class="you"></i>your pressure, ${bar(p)} bar</li>`;
    $("t1").innerHTML = table(`Amounts at equilibrium at ${bar(p)} bar, in ${basis()}`, ["Temperature (K)", ...species.map(chemH)], grid.filter((_, i) => i % 3 === 0).map((t, j) => [fix(t), ...species.map(k => (main[3 * j] ? amount(main[3 * j].n[k]) : "–"))]));
    $("t2").innerHTML = table(`Conversion of ${chem(base)} at equilibrium, in %`, ["Temperature (K)", ...BARS.map(b => b + " bar"), bar(p) + " bar"], grid.filter((_, i) => i % 3 === 0).map((t, j) => [fix(t), ...refs.map(c => fix(100 * c[3 * j], 2)), fix(100 * conv(main[3 * j]), 2)]));
  }
  const xAxis = () => ({min: sys.T[0], max: sys.T[1], ticks: ticks(sys.T[0], sys.T[1], 5), name: "Temperature (K)", show: v => fix(v)});
  function chart1({small}) {
    const log = el.querySelector("[name=eq-y]:checked").value === "log", top = Math.max(1e-9, ...main.flatMap(r => (r ? species.map(k => r.n[k]) : [])));
    const tk = ticks(0, top, 5), step = tk[1] - tk[0], max = Math.ceil(top / step - 1e-9) * step;
    const Y = log ? {log: true, min: 1e-6, max: 10 ** Math.ceil(Math.log10(top) - 1e-9), name: `Amount (${basis()}), logarithmic`, show: v => (v >= 1e-3 ? sig(v, 1) : sig(v, 1).replace("1 · ", ""))} : {min: 0, max, name: `Amount (${basis()})`, show: v => sig(v, 3)};
    Y.ticks = log ? Array.from({length: Math.round(Math.log10(Y.max)) + 7}, (_, i) => 10 ** (i - 6)) : Array.from({length: Math.round(max / step) + 1}, (_, i) => +(i * step).toPrecision(12));
    return {H: small ? 330 : 400, X: xAxis(), Y, now: T, xs: grid, head: i => `${fix(grid[i])} K · ${fix(grid[i] - 273.15)} °C`,
      series: species.map((k, i) => ({name: chem(k), c: COLOUR(k), d: grid.map((t, j) => [t, main[j] ? main[j].n[k] : NaN])})),
      at: i => species.map((k, j) => [chemH(k), main[i] ? amount(main[i].n[k]) : null, COLOUR(k), main[i] ? main[i].n[k] : NaN])};
  }
  function chart2({small}) {
    const own = main.map(conv);
    return {H: small ? 300 : 330, X: xAxis(), Y: {min: 0, max: 100, ticks: [0, 25, 50, 75, 100], name: `Conversion of ${chem(sys.feed[0][0])} (%)`, show: v => fix(v)}, now: T, xs: grid, head: i => `${fix(grid[i])} K`,
      series: [...refs.map((c, i) => ({name: BARS[i] + " bar", c: SHADE[i], d: grid.map((t, j) => [t, 100 * c[j]])})), {name: "your pressure", c: "var(--ink)", dash: "6 4", d: grid.map((t, j) => [t, 100 * own[j]])}],
      at: i => [...refs.map((c, j) => [BARS[j] + " bar", Number.isFinite(c[i]) ? fix(100 * c[i], 1) + "%" : null, SHADE[j], 100 * c[i]]), [`${bar(p)} bar`, Number.isFinite(own[i]) ? fix(100 * own[i], 1) + "%" : null, "var(--ink)", 100 * own[i]]]};
  }
  const setT = t => { iT.value = t; update("T"); };
  function update(what) { read(what); figures(); draw1 ? draw1() : (draw1 = chart($("c1"), "Line chart: amount of every species at equilibrium against the temperature", chart1, setT)); draw2 ? draw2() : (draw2 = chart($("c2"), "Line chart: conversion at equilibrium against the temperature at 1, 10 and 100 bar and at the chosen pressure", chart2, setT)); }

  choose(first.id, q); update();
  sel.addEventListener("change", () => { choose(sel.value); refs = null; update(); });
  el.querySelector("form").addEventListener("submit", ev => ev.preventDefault());
  el.querySelector("form").addEventListener("input", ev => { const t = ev.target; if (t === sel) return; if (t.type === "checkbox") limit(); if (t !== iT && t !== ip && t.name !== "eq-y") refs = null; update(t === iT || t.name === "eq-y" ? "T" : t === ip ? "p" : undefined); });
  addPlay(iT);   // the temperature can be played
  copyLink($("link"));
  download($("csv"), () => `equilibrium-${sys.id}-${bar(p).replace(/[^\d.]/g, "")}bar.csv`, () => ({head: ["T (K)", "p (bar)", ...species.map(k => `${k} (${`mol per mol of ${sys.feed[0][0]} fed`})`), ...species.filter(k => !SPECIES[k].solid).map(k => `x ${k}`)],
    rows: grid.map((t, i) => [t, p, ...species.map(k => (main[i] ? main[i].n[k] : "")), ...species.filter(k => !SPECIES[k].solid).map(k => (main[i] ? main[i].x[k] : ""))])}));
}
export const range = [T_MIN, T_MAX];
