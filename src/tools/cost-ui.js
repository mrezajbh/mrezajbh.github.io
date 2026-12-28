// The page "Levelized cost": what a MWh of electricity from wind or sun, a kg of hydrogen from an electrolyzer, or a tonne
// of ammonia or of methanol made from that hydrogen costs when the investment is spread over the lifetime of the plant.
// Costs, lifetimes, efficiencies and full-load hours are read from assets/data/levelized-cost.json (PyPSA technology-data
// 0.16.0 and the data sheets of the Danish Energy Agency in it). The visitor can change every one of them.
import {levelized, synthesis, ammoniaNeeds, methanolNeeds, boilerHeat, capture, chain, methanolChain, fromTable, hoursAxis, SPAN, LHV_H2} from "./cost.js";
import {chart, ticks, slider, setSlider, select, choice, tiles, table, download, copyLink, readState, writeState, fix, esc} from "./ui.js";
import {addPlay} from "../sweep.js";

const FIELD = {
  investment: {label: "Investment", unit: "EUR per kW", min: 100, max: 4000, step: 1, d: 0, key: "i"},
  fom: {label: "Fixed operation and maintenance", unit: "% a year", long: "% of the investment a year", min: 0, max: 8, step: 0.01, d: 2, key: "f"},
  vom: {label: "Variable operation and maintenance", unit: "EUR per MWh", min: 0, max: 10, step: 0.01, d: 2, key: "v"},
  lifetime: {label: "Lifetime", unit: "years", min: 5, max: 50, step: 0.5, d: 1, key: "n"},
  efficiency: {label: "Efficiency", unit: "%", long: "% of the electricity, lower heating value", min: 40, max: 90, step: 0.1, d: 2, key: "e"},
  hours: {label: "Full-load hours", unit: "hours a year", min: 500, max: 8760, step: 10, d: 0, key: "h"},
  h2price: {label: "Price of hydrogen", unit: "EUR per kg", min: 0, max: 30, step: 0.01, d: 2, key: "g"},
  co2price: {label: "Price of CO₂", unit: "EUR per tonne", min: 0, max: 3000, step: 1, d: 0, key: "c"},
  price: {label: "Price of electricity", unit: "EUR per MWh", min: 0, max: 200, step: 0.1, d: 1, key: "p"},
  rate: {label: "Discount rate", unit: "% a year", min: 0, max: 15, step: 0.1, d: 1, key: "r"},
};
// a number with up to d digits after the point and no zeros at its end
const trim = (v, d) => (Number.isFinite(v) ? v.toLocaleString("en-US", {maximumFractionDigits: d}) : "–");
// round ticks from zero that reach the largest value
const axis = m => { const t = ticks(0, m, 5), step = t[1] - t[0]; if (t[t.length - 1] < m - 1e-9) t.push(+(t[t.length - 1] + step).toPrecision(12)); return t; };
const low = s => s[0].toLowerCase() + s.slice(1);
// a source as the cost data name it: its file names may break after an underscore or a slash, not in the middle of a word
const soft = s => esc(s).replace(/([_/])/g, "$1<wbr>");
const ROW = {investment: "investment", fom: "FOM", vom: "VOM", lifetime: "lifetime", efficiency: "efficiency", hours: "hours"};
// the parts of the cost take the colours after those of the sources of electricity, which the last chart uses
const PART = {
  electricity: [["capital", "Investment, paid over the lifetime", "var(--s4)"], ["fixed", "Fixed operation and maintenance", "var(--s5)"], ["variable", "Variable operation and maintenance", "var(--s6)"]],
  hydrogen: [["capital", "Investment, paid over the lifetime", "var(--s4)"], ["fixed", "Fixed operation and maintenance", "var(--s5)"], ["variable", "Variable operation and maintenance", "var(--s6)"], ["input", "Electricity", "var(--s7)"]],
  ammonia: [["capital", "Investment, paid over the lifetime", "var(--s4)"], ["fixed", "Fixed operation and maintenance", "var(--s5)"], ["variable", "Variable operation and maintenance", "var(--s6)"], ["hydrogen", "Hydrogen", "var(--s8)"], ["electricity", "Electricity for the plant", "var(--s7)"]],
  // the methanol plant has no variable cost in its data sheet, and the CO2 takes that colour; electricity and steam of the plant are one part
  methanol: [["capital", "Investment, paid over the lifetime", "var(--s4)"], ["fixed", "Fixed operation and maintenance", "var(--s5)"], ["hydrogen", "Hydrogen", "var(--s8)"], ["co2", "CO₂", "var(--s6)"], ["energy", "Electricity and steam for the plant", "var(--s7)"]],
};
const GROUP = [["Electricity", "electricity"], ["Hydrogen", "hydrogen"], ["Ammonia", "ammonia"], ["Methanol", "methanol"]];   // the plants of the list; the cost data hold more (the boiler, the capture unit)
// wind at sea shares the colour of wind on land and is told apart by its dashes and its open dots
const COLOUR = {wind: "var(--s1)", offshore: "var(--s1)", pv: "var(--s2)", "pv-tracking": "var(--s3)"}, DASH = {offshore: "2 6"};
const SHORT = {wind: "Wind on land", offshore: "Wind at sea", pv: "Sun, fixed", "pv-tracking": "Sun, tracking"};
const SHADE = ["var(--q1)", "var(--q2)", "var(--q3)"], THREE = [2020, 2030, 2050], RATE = 7;   // 7% a year: the rate that PyPSA-Eur fills in where the cost table gives none
const UNIT = {electricity: "EUR per MWh", hydrogen: "EUR per kg", ammonia: "EUR per tonne", methanol: "EUR per tonne"}, DIGITS = {electricity: 1, hydrogen: 2, ammonia: 0, methanol: 0};
const PER = {electricity: "EUR per kW", hydrogen: "EUR per kW of electricity", ammonia: "EUR per kW of ammonia", methanol: "EUR per kW of methanol"};

export async function mount(el) {
  let D;
  try { const r = await fetch("assets/data/levelized-cost.json"); if (!r.ok) throw new Error(r.status); D = await r.json(); }
  catch { el.innerHTML = '<p class="tl-wait">The cost data could not be loaded. Please load the page again.</p>'; return; }
  const q = readState(), years = D.years, ids = Object.keys(D.tech).filter(k => GROUP.some(g => g[1] === D.tech[k].makes)), power = ids.filter(k => D.tech[k].makes === "electricity");
  let id = ids.includes(q.t) ? q.t : "wind", yi = Math.max(0, years.indexOf(+q.y)); if (q.y == null) yi = years.indexOf(2030);
  let from = power.includes(q.s) ? q.s : "wind", asu = q.a !== "0";
  const val = {rate: RATE}, own = new Set();
  // `made`: a plant that makes its product from hydrogen (ammonia, methanol); `fed`: a plant that takes electricity
  const T = () => D.tech[id], kind = () => T().makes, h2 = () => kind() === "hydrogen", nh3 = () => kind() === "ammonia", meoh = () => kind() === "methanol", made = () => nh3() || meoh(), fed = () => h2() || made();
  const keys = () => ["investment", "fom", ...(T().VOM ? ["vom"] : []), "lifetime", ...(h2() ? ["efficiency"] : []), ...(made() ? ["h2price"] : []), ...(meoh() ? ["co2price"] : []), ...(fed() ? ["price"] : []), "hours", "rate"];
  const needs = (i = yi) => (meoh() ? methanolNeeds(D.tech.methanol, i) : ammoniaNeeds(D.tech.ammonia, i, asu));
  const kg = c => c * LHV_H2 / 1000;   // EUR per MWh of hydrogen to EUR per kg
  // what one plant costs with the values of the cost table for year i and the rate of the page
  const plain = (k, i, rate = val.rate) => levelized({...fromTable(D.tech[k], i), rate: rate / 100});
  // hydrogen in EUR per kg from the electrolyzer of year i, at a price of electricity and a number of full-load hours
  const h2of = (i, hours, price) => kg(levelized({...fromTable(D.tech.electrolysis, i), rate: val.rate / 100, hours, price}).total);
  // CO2 in EUR per tonne from the capture unit of year i, and steam in EUR per MWh from the boiler of year i, at a price of electricity and a number of full-load hours
  const dac = (i, hours, price) => capture(D, i, val.rate / 100, hours, price), co2of = (i, hours, price) => dac(i, hours, price).total;
  const steam = (i, hours, price) => boilerHeat(D.tech.boiler, i, val.rate / 100, hours, price);
  // The value of the cost data for a field. For hydrogen, ammonia and methanol, the price of electricity and the hours are those
  // of the chosen source; for ammonia and methanol, the price of hydrogen is this page's result for the electricity and the hours
  // in use, and so is the price of CO2 for methanol.
  function data(k, i = yi) {
    const x = fromTable(T(), i);
    if (k === "rate") return RATE;
    if (k === "price") return plain(from, i).total;
    if (k === "hours") return fed() ? fromTable(D.tech[from], i).hours : x.hours;
    if (k === "h2price" || k === "co2price") return (k === "h2price" ? h2of : co2of)(i, i === yi && val.hours != null ? val.hours : data("hours", i), i === yi && val.price != null ? val.price : data("price", i));
    return {investment: x.investment, fom: 100 * x.fom, vom: x.vom, lifetime: x.lifetime, efficiency: 100 * x.efficiency}[k];
  }
  // the arguments of the cost function from the values of the fields, with the amounts of year i for ammonia and methanol
  function inputs(v = val, i = yi) {
    const plant = {investment: v.investment, fom: v.fom / 100, vom: v.vom ?? 0, lifetime: v.lifetime, rate: v.rate / 100, hours: v.hours};
    if (!made()) return {...plant, efficiency: h2() ? v.efficiency / 100 : 1, price: h2() ? v.price : 0};
    const n = needs(i);
    if (meoh()) return {...plant, inputs: {hydrogen: {amount: n.hydrogen, price: 1000 * v.h2price / LHV_H2}, co2: {amount: n.co2, price: v.co2price}, electricity: {amount: n.electricity, price: v.price},
      steam: {amount: n.steam, price: steam(i, v.hours, v.price).total}}};
    return {...plant, investment: v.investment * n.markup, inputs: {hydrogen: {amount: n.hydrogen, price: 1000 * v.h2price / LHV_H2}, electricity: {amount: n.electricity, price: v.price}}};
  }
  const cost = a => (a.inputs ? synthesis(a) : levelized(a));
  // The inputs of year i from the cost data, with the rate of the page; `more` replaces single values. The prices of
  // hydrogen and of CO2 follow the price of electricity and the hours unless `more` sets them.
  const FOLLOW = ["h2price", "co2price"];
  function ofYear(i, more = {}) {
    const v = {rate: val.rate};
    for (const k of keys()) if (k !== "rate" && !FOLLOW.includes(k)) v[k] = data(k, i);
    Object.assign(v, more);
    if (made() && v.h2price == null) v.h2price = h2of(i, v.hours, v.price);
    if (meoh() && v.co2price == null) v.co2price = co2of(i, v.hours, v.price);
    return inputs(v, i);
  }
  const tonne = () => needs().tonne, scale = v => (h2() ? kg(v) : made() ? v * tonne() : v);
  const unit = () => UNIT[kind()], show = c => fix(scale(c), DIGITS[kind()]);
  const part = (c, k) => (k === "energy" ? c.inputs.electricity + c.inputs.steam : c[k] ?? c.inputs?.[k] ?? 0);
  const lead = k => (fed() ? "electricity from " + SHORT[k].toLowerCase() : esc(D.tech[k].name));

  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${select("lc-t", "Plant", GROUP.map(([name, makes]) => [name, ids.filter(k => D.tech[k].makes === makes).map(k => [k, D.tech[k].name])]), id)}
 ${slider("lc-y", "Year of the cost data", {min: 0, max: years.length - 1, step: 1, at: yi})}
 <p class="tl-hint">A new year or plant sets the sliders below to its cost data.</p>
 <fieldset class="tl-f" id="lc-src"><legend>Electricity from</legend><div class="tl-opt">${power.map(k => `<label><input type="radio" name="lc-s" value="${k}"${k === from ? " checked" : ""}><span><b>${esc(D.tech[k].name)}</b><small id="lc-s-${k}"></small></span></label>`).join("")}</div>
  <p class="tl-hint" id="lc-x-src"></p></fieldset>
 <div id="lc-w-asu">${choice("lc-a", "Nitrogen from an air separation unit", [["1", "Counted"], ["0", "Left out"]], asu ? "1" : "0")}<p class="tl-hint" id="lc-x-asu"></p></div>
 ${Object.entries(FIELD).map(([k, f]) => `<div id="lc-w-${k}">${slider("lc-" + k, f.label, f)}<p class="tl-hint" id="lc-x-${k}" hidden></p></div>`).join("")}
 <p class="btns tl-b"><button type="button" class="btn" id="lc-reset">Back to the cost data</button><button type="button" class="btn" id="lc-link">Copy link</button><button type="button" class="btn" id="lc-csv">Download CSV</button></p>
</form>
<div class="tl-out">
 <div class="tl-fig"><div class="tl-cap"><b id="lc-h0"></b><span id="lc-n0"></span></div><dl class="tl-k" id="lc-k"></dl></div>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>What it is made of</b><span id="lc-n1"></span></figcaption><div class="pl-bar" id="lc-bar" role="img"></div><div class="b-tv tl-tv" id="lc-t1"></div><p class="tl-hint lc-way" id="lc-x1" hidden></p></figure>
  <figure class="tl-fig"><figcaption><b>Cost against full-load hours</b><span id="lc-n2"></span></figcaption><ul class="b-lg" id="lc-lg"></ul><div class="tl-ch" id="lc-c1"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="lc-t2"></div></details></figure>
 </div>
 <figure class="tl-fig"><figcaption><b>Cost by year of the cost data</b><span id="lc-n3"></span></figcaption><ul class="b-lg" id="lc-lg2"></ul><div class="tl-ch" id="lc-c2"></div>
  <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="lc-t3"></div></details></figure>
 <div class="tl-fig"><div class="tl-cap"><b>The cost data behind the sliders</b><span id="lc-n4"></span></div><div class="b-tv tl-tv"><div class="tw" id="lc-t4"></div></div></div>
</div>`;
  const $ = k => el.querySelector("#lc-" + k), field = k => $(k);

  // take the values of the cost data for every field that the visitor has not set, and drop the fields that this plant does not have
  function fill() {
    const now = keys();
    for (const k of Object.keys(FIELD)) if (!now.includes(k)) { delete val[k]; own.delete(k); }
    for (const k of now) if (k !== "rate" && !FOLLOW.includes(k) && !own.has(k)) val[k] = data(k);
    for (const k of FOLLOW) if (now.includes(k) && !own.has(k)) val[k] = data(k);       // after the price of electricity and the hours, which they follow
  }
  function figures() {
    fill();
    const t = T(), year = years[yi], c = cost(inputs()), f = FIELD, n = made() ? needs() : null;
    setSlider($("y"), `${year}`);
    $("src").hidden = !fed(); $("w-asu").hidden = !nh3();
    if (fed()) {
      for (const k of power) $("s-" + k).textContent = `${fix(plain(k, yi).total, 1)} EUR per MWh, ${fix(fromTable(D.tech[k], yi).hours)} full-load hours`;
      $("x-src").textContent = h2() ? "The price of electricity and the full-load hours start at those of this source in the same year: as if the electrolyzer were as large as the plant and took all its electricity."
        : nh3() ? "The price of electricity and the full-load hours start at those of this source in the same year, and the price of hydrogen follows them: as if every step took all that the step before it makes. Nothing is stored on the way."
        : "The price of electricity and the full-load hours start at those of this source in the same year, and the prices of hydrogen and of CO₂ follow them: as if every step took all that the step before it makes. Nothing is stored on the way. The CO₂ comes from the air, with heat from an electric boiler.";
    }
    if (nh3()) { const N = t.needs, i = yi;
      $("x-asu").textContent = asu ? `The data sheet of the plant leaves the unit out and gives a factor for it: the investment is ${trim(100 * (N.markup.values[i] - 1), 1)}% higher, and the unit takes ${trim(N.asu.values[i], 2)} MWh of electricity per tonne of nitrogen.`
        : "As the data sheet of the plant counts: the nitrogen costs nothing and takes no electricity."; }
    for (const k of Object.keys(f)) {
      const on = keys().includes(k); $("w-" + k).hidden = !on; if (!on) continue;
      const input = field(k), d = data(k); input.value = val[k];
      setSlider(input, `${trim(val[k], f[k].d)}<small> ${k === "investment" ? PER[kind()] : f[k].unit}</small>`);
      const hint = $("x-" + k); hint.hidden = !own.has(k) || k === "rate";
      if (!hint.hidden) hint.textContent = `Your value. ${k === "price" ? "This page's result for the source" : k === "h2price" ? "This page's result for the electrolyzer at this price of electricity and these hours"
        : k === "co2price" ? "This page's result for direct air capture at this price of electricity and these hours" : "The cost data"}: ${trim(d, f[k].d)}.`;
    }
    $("h0").textContent = meoh() ? "Methanol" : nh3() ? "Ammonia" : h2() ? "Hydrogen" : "Electricity";
    $("n0").textContent = `${t.name}, ${own.size ? "with your values" : "cost data for " + year}, discount rate ${trim(val.rate, 1)}%`;
    const yearly = ["Fixed cost of a year", fix(c.yearly, 1), "EUR per kW", `${nh3() ? "per kW of ammonia: " : meoh() ? "per kW of methanol: " : ""}${fix(100 * c.annuity, 2)}% of the investment for the annuity and ${trim(val.fom, 2)}% for operation`];
    // electricity of the whole chain per MWh of ammonia or methanol: known when the hydrogen (and the CO2) come from the plants of the page
    const eff = made() ? fromTable(D.tech.electrolysis, yi).efficiency : null, boil = meoh() ? steam(yi, val.hours, val.price) : null, capt = meoh() ? dac(yi, val.hours, val.price) : null;
    const whole = nh3() && !own.has("h2price") ? n.hydrogen / eff + n.electricity : meoh() && !own.has("h2price") && !own.has("co2price") ? n.hydrogen / eff + n.electricity + n.steam * boil.electricity + n.co2 * capt.power : null;
    $("k").innerHTML = tiles(meoh() ? [
      ["Levelized cost of methanol", fix(c.total * n.tonne), "EUR per tonne", `${fix(c.total, 1)} EUR per MWh of methanol, at ${trim(n.tonne, 2)} MWh per tonne as the data sheet counts`],
      ["Hydrogen per tonne of methanol", fix(1000 * n.hydrogen * n.tonne / LHV_H2), "kg", `${fix(n.hydrogen * n.tonne, 2)} MWh, lower heating value, at ${fix(val.h2price, 2)} EUR per kg`],
      ["CO₂ per tonne of methanol", fix(n.co2 * n.tonne, 2), "tonnes", `at ${fix(val.co2price)} EUR per tonne`],
      whole != null ? ["Electricity per tonne of methanol", fix(whole * n.tonne, 2), "MWh", `${fix(n.hydrogen / eff * n.tonne, 2)} for the electrolyzer, ${fix(n.co2 * capt.power * n.tonne, 2)} for the capture of the CO₂ with its heat, ${fix(n.steam * boil.electricity * n.tonne, 2)} for the steam and ${fix(n.electricity * n.tonne, 2)} for the plant`]
        : ["Electricity per tonne of methanol", fix((n.electricity + n.steam * boil.electricity) * n.tonne, 2), "MWh", `at the plant: ${fix(n.steam * boil.electricity * n.tonne, 2)} for the steam and ${fix(n.electricity * n.tonne, 2)} for pumps and cooling; ${own.has("h2price") && own.has("co2price") ? "the hydrogen and the CO₂ are bought" : own.has("h2price") ? "the hydrogen is bought" : "the CO₂ is bought"}`]] : nh3() ? [
      ["Levelized cost of ammonia", fix(c.total * n.tonne), "EUR per tonne", `${fix(c.total, 1)} EUR per MWh of ammonia, at ${trim(n.tonne, 2)} MWh per tonne as the data sheet counts`],
      ["Hydrogen per tonne of ammonia", fix(1000 * n.hydrogen * n.tonne / LHV_H2), "kg", `${fix(n.hydrogen * n.tonne, 2)} MWh, lower heating value, at ${fix(val.h2price, 2)} EUR per kg`],
      whole != null ? ["Electricity per tonne of ammonia", fix(whole * n.tonne, 2), "MWh", `${fix(n.hydrogen / eff * n.tonne, 2)} for the electrolyzer, ${fix(n.synthesis * n.tonne, 2)} for the synthesis${asu ? ` and ${fix(n.air * n.tonne, 2)} for the air separation unit` : ""}`]
        : ["Electricity per tonne of ammonia", fix(n.electricity * n.tonne, 2), "MWh", `at the plant: ${fix(n.synthesis * n.tonne, 2)} for the synthesis${asu ? ` and ${fix(n.air * n.tonne, 2)} for the air separation unit` : ""}; the hydrogen is bought`],
      yearly] : h2() ? [
      ["Levelized cost of hydrogen", fix(kg(c.total), 2), "EUR per kg", `${fix(c.total, 1)} EUR per MWh of hydrogen, lower heating value`],
      yearly,
      ["Electricity per kg of hydrogen", fix(LHV_H2 / (val.efficiency / 100), 1), "kWh", `lower heating value ${fix(LHV_H2, 2)} kWh per kg`],
      ["Hydrogen in a year", fix(1000 * c.output / LHV_H2, 1), "kg per kW", `${fix(val.hours)} full-load hours`]] : [
      ["Levelized cost of electricity", fix(c.total, 1), "EUR per MWh"],
      yearly,
      ["Electricity in a year", fix(1000 * c.output), "kWh per kW", `capacity factor ${fix(100 * val.hours / 8760, 1)}%`]]);
    const parts = PART[kind()].filter(([k]) => part(c, k) > 0 || k === "capital");
    $("n1").textContent = `${unit()}${{ammonia: " of ammonia", methanol: " of methanol", hydrogen: " of hydrogen"}[kind()] || ""}`;
    $("bar").setAttribute("aria-label", `Stacked bar: ${parts.map(([k, name]) => `${name} ${show(part(c, k))}`).join(", ")} ${unit()}`);
    $("bar").innerHTML = parts.map(([k, name, col]) => `<i style="--c:${col};flex:${part(c, k)} 0 0" title="${name}: ${show(part(c, k))} ${unit()}"></i>`).join("");
    const share = v => fix(100 * v / c.total, 1) + "%", rows1 = [];
    for (const [k, name, col] of parts) {
      rows1.push([`<i class="sw" style="--c:${col}"></i>${name}`, show(part(c, k)), share(part(c, k))]);
      const of = (name, v) => rows1.push([`<span class="lc-of">of which ${name}</span>`, show(v), share(v)]);
      // the hydrogen of the page is itself electricity and an electrolyzer
      if (k === "hydrogen" && !own.has("h2price")) { const power = n.hydrogen * val.price / eff; of("electricity for the electrolyzer", power); of("the electrolyzer itself", c.inputs.hydrogen - power); }
      // the CO2 of the page is electricity, a capture unit and a boiler; the steam of the plant is electricity and a boiler
      if (k === "co2" && !own.has("co2price")) { const power = n.co2 * capt.power * val.price; of("electricity for the capture unit and its heat", power); of("the capture unit and its boiler", c.inputs.co2 - power); }
      if (k === "energy") { of("electricity for pumps and cooling", c.inputs.electricity); of("steam from the electric boiler", c.inputs.steam); }
    }
    $("t1").innerHTML = table("Parts of the levelized cost", ["Part", unit(), "Share"], [...rows1, ["Sum", show(c.total), "100%"]], "pl-parts", true);
    $("x1").hidden = !made();
    if (nh3()) $("x1").textContent = whole != null ? `Electricity makes up ${share(whole * val.price)} of the cost, the electrolyzer ${share(c.inputs.hydrogen - n.hydrogen * val.price / eff)} and the ammonia plant${asu ? " with its air separation unit" : ""} ${share(c.capital + c.fixed + c.variable)}.`
      : "With a price of hydrogen of your own, the page cannot tell how much of it is electricity.";
    if (meoh()) { const cell = c.inputs.hydrogen - n.hydrogen * val.price / eff, plant = c.capital + c.fixed + c.variable;
      $("x1").textContent = whole != null ? `Electricity makes up ${share(whole * val.price)} of the cost, the electrolyzer ${share(cell)}, the capture unit and the boiler ${share(c.total - whole * val.price - cell - plant)} and the methanol plant ${share(plant)}.`
        : `With a price of ${own.has("h2price") && own.has("co2price") ? "hydrogen and of CO₂" : own.has("h2price") ? "hydrogen" : "CO₂"} of your own, the page cannot tell how much of the cost is electricity.`; }
    const bought = FOLLOW.filter(k => own.has(k)).map(k => (k === "h2price" ? " and of hydrogen" : " and of CO₂")), runs = meoh() && own.has("h2price") ? "; the capture unit runs the same hours" : meoh() && !own.has("co2price") ? "; the electrolyzer and the capture unit run the same hours" : "; the electrolyzer runs the same hours";
    $("n2").textContent = `${unit()}, with the cost data of three years and with your inputs${made() ? `, at your price of electricity${bought.join("")}${bought.length < (meoh() ? 2 : 1) ? runs : ""}` : h2() ? ", at your price of electricity" : ""}`;
    $("lg").innerHTML = THREE.map((y, i) => `<li><i style="--c:${SHADE[i]}"></i>${y}</li>`).join("") + `<li><i class="you"></i>your inputs</li>`;
    $("n3").textContent = meoh() ? `${unit()}, source of electricity, electrolyzer, capture unit, boiler and methanol plant with the cost data of each year and the full-load hours of the source`
      : nh3() ? `${unit()}, source of electricity, electrolyzer and ammonia plant with the cost data of each year and the full-load hours of the source`
      : h2() ? `${unit()}, electrolyzer and source of electricity with the cost data of each year and the full-load hours of the source` : `${unit()}, with the cost data and the full-load hours of each year's data sheet`;
    $("lg2").innerHTML = power.map(k => `<li><i${DASH[k] ? ' class="dsh"' : ""} style="--c:${COLOUR[k]}"></i>${lead(k)}</li>`).join("") + (own.size ? `<li><i class="o"></i>your inputs</li>` : "");
    const G = curve(), B = byYear();
    $("t2").innerHTML = table(`Levelized cost against full-load hours, in ${unit()}`, ["Full-load hours", ...THREE.map(y => "cost data of " + y), "your inputs"], G.xs.filter((_, i) => i % 4 === 0).map((x, j) => [fix(x), ...G.lines.map(l => show(l[j * 4])), show(G.mine[j * 4])]));
    $("t3").innerHTML = table(`Levelized cost by year of the cost data, in ${unit()}, at a discount rate of ${trim(val.rate, 1)}%`, ["Year", ...power.map(k => { const s = lead(k); return s[0].toUpperCase() + s.slice(1); })], years.map((y, i) => [y, ...power.map(k => show(B[k][i]))]));
    $("n4").textContent = `${t.name}, ${year}; money in ${D.money}`;
    const rows4 = keys().filter(k => k !== "rate").map(k => {
      const r = t[ROW[k]], d = data(k);
      const src = k === "price" ? `Result of this page for ${low(D.tech[from].name)} in ${year}`
        : k === "h2price" ? `Result of this page for the electrolyzer with the cost data of ${year}, at the price of electricity and the full-load hours of this table`
        : k === "co2price" ? `Result of this page for direct air capture with the cost data of ${year}, at the price of electricity and the full-load hours of this table; the values of the capture unit and of its boiler follow below`
        : k === "hours" && fed() ? `Full-load hours of ${low(D.tech[from].name)}: ${soft(D.tech[from].hours.source)}. ${esc(D.tech[from].hours.row)}`
        : r ? `${soft(r.source)}${r.row ? ". " + esc(r.row) : ""}` : "";
      return [`${f[k].label} (${k === "investment" ? PER[kind()] : f[k].long || f[k].unit})`, trim(d, f[k].d), own.has(k) ? `<b>${trim(val[k], f[k].d)}</b>` : trim(val[k], f[k].d), src];
    });
    const src = r => `${soft(r.source.replace(/\.$/, ""))}${r.row ? ". " + esc(r.row) : ""}`, same = (name, v, d, s) => [name, trim(v, d), trim(v, d), s];
    if (meoh()) { const N = t.needs, at = r => r.values[yi], Bo = D.tech.boiler, Da = D.tech.dac;
      rows4.push(same("Hydrogen (MWh per tonne of methanol, lower heating value)", at(N.hydrogen), 2, src(N.hydrogen)), same("CO₂ (tonnes per tonne of methanol)", at(N.co2), 2, src(N.co2)),
        same("Electricity of the plant (MWh per tonne of methanol)", at(N.electricity), 2, src(N.electricity)), same("Net steam (MWh per tonne of methanol)", at(N.steam), 2, src(N.steam)),
        same("Energy in a tonne of methanol (GJ)", at(N.energy), 1, src(N.energy)),
        same("Steam from the electric boiler (EUR per MWh)", boil.total, 1, `Result of this page for the boiler with the cost data of ${year}, at the price of electricity and the full-load hours of this table`),
        same("Boiler: investment (EUR per kW of heat)", at(Bo.investment), 1, src(Bo.investment)), same("Boiler: fixed operation and maintenance (% of the investment a year)", at(Bo.FOM), 2, src(Bo.FOM)),
        same("Boiler: variable operation and maintenance (EUR per MWh)", at(Bo.VOM), 2, src(Bo.VOM)), same("Boiler: lifetime (years)", at(Bo.lifetime), 1, src(Bo.lifetime)), same("Boiler: efficiency (%)", 100 * at(Bo.efficiency), 1, src(Bo.efficiency)),
        ...(own.has("co2price") ? [] : [same("Capture unit: investment (EUR per tonne of CO₂ an hour)", at(Da.investment), 0, src(Da.investment)), same("Capture unit: fixed operation and maintenance (% of the investment a year)", at(Da.FOM), 2, src(Da.FOM)),
          same("Capture unit: lifetime (years)", at(Da.lifetime), 1, src(Da.lifetime)), same("Capture unit: electricity (MWh per tonne of CO₂)", at(Da.needs.electricity), 2, src(Da.needs.electricity)),
          same("Capture unit: electricity of its compressor (MWh per tonne of CO₂)", at(Da.needs.compression), 2, src(Da.needs.compression)), same("Capture unit: heat (MWh per tonne of CO₂)", at(Da.needs.heat), 2, src(Da.needs.heat))])); }
    if (nh3()) { const N = t.needs;
      rows4.push(same("Hydrogen (MWh per MWh of ammonia, lower heating value)", n.hydrogen, 4, `${src(N.hydrogen)}, divided by the row ${esc(N.ammonia.row.split(": ")[1])}`),
        same("Electricity of the synthesis (MWh per MWh of ammonia)", n.synthesis, 4, `${src(N.electricity)}, divided by the same row`),
        ...(asu ? [same("Investment with the air separation unit (factor)", n.markup, 2, src(N.markup)), same("Nitrogen (tonnes per tonne of ammonia)", n.nitrogen, 3, src(N.nitrogen)),
          same("Electricity of the air separation unit (MWh per tonne of nitrogen)", N.asu.values[yi], 2, `Row "air separation unit" of the cost data. ${src(N.asu)}`)] : []),
        same("Energy in a tonne of ammonia (GJ)", 3.6 * n.tonne, 1, src(N.energy))); }
    $("t4").innerHTML = table("Values of the cost data for this plant and year, with their sources", ["Value", "Cost data", "Used here", "Source as the cost data name it"], rows4, "lc-data", true);
    const s = {t: id === "wind" ? "" : id, y: year === 2030 ? "" : year, s: fed() && from !== "wind" ? from : "", a: nh3() && !asu ? 0 : "", r: val.rate === RATE ? "" : val.rate};
    for (const k of own) if (k !== "rate") s[FIELD[k].key] = val[k];
    writeState(s);
  }
  // cost against full-load hours: the cost data of three years and the inputs of the page
  function curve() {
    const {lo, hi, xs} = hoursAxis(SPAN[id], val.hours);
    const kept = fed() ? {price: val.price, ...Object.fromEntries(FOLLOW.filter(k => own.has(k)).map(k => [k, val[k]]))} : {};
    const lines = THREE.map(y => xs.map(x => cost(ofYear(years.indexOf(y), {hours: x, ...kept})).total));
    // along the line of the page's inputs, the prices that follow the hours are worked out for each number of hours
    const follow = x => ({...(made() && !own.has("h2price") ? {h2price: h2of(yi, x, val.price)} : {}), ...(meoh() && !own.has("co2price") ? {co2price: co2of(yi, x, val.price)} : {})});
    return {xs, lo, hi, lines, mine: xs.map(x => cost(inputs({...val, hours: x, ...follow(x)})).total)};
  }
  // cost by year: every source of electricity (and, for hydrogen and ammonia, the plants fed by it) with the cost data of that year
  function byYear() {
    const out = {};
    for (const k of power) out[k] = years.map((_, i) => (meoh() ? methanolChain(D, k, i, val.rate / 100).methanol.total : nh3() ? chain(D, k, i, val.rate / 100, asu).ammonia.total
      : h2() ? levelized({...fromTable(T(), i), rate: val.rate / 100, hours: fromTable(D.tech[k], i).hours, price: plain(k, i).total}).total : plain(k, i).total));
    return out;
  }
  const chart1 = ({small}) => {
    const G = curve(), all = [...G.lines.flat(), ...G.mine].map(scale), top = axis(Math.max(...all)), max = top[top.length - 1];
    return {H: small ? 300 : 330, left: small ? 44 : 52, X: {min: G.lo, max: G.hi, ticks: ticks(G.lo, G.hi, small ? 4 : 6).filter(v => v >= G.lo && v <= G.hi), name: "Full-load hours a year", show: v => fix(v)},
      Y: {min: 0, max, ticks: top, name: `Cost (${unit()})`, show: v => trim(v, 1)}, now: val.hours, xs: G.xs, head: i => `${fix(G.xs[i])} full-load hours`,
      series: [...G.lines.map((l, j) => ({name: THREE[j], c: SHADE[j], d: G.xs.map((x, i) => [x, scale(l[i])])})), {name: "your inputs", c: "var(--ink)", dash: "5 4", d: G.xs.map((x, i) => [x, scale(G.mine[i])])}],
      at: i => [...G.lines.map((l, j) => [`cost data of ${THREE[j]}`, show(l[i]), SHADE[j], scale(l[i])]), ["your inputs", show(G.mine[i]), "var(--ink)", scale(G.mine[i])]]};
  };
  const chart2 = ({small}) => {
    const B = byYear(), mine = cost(inputs()).total, all = [...power.flatMap(k => B[k]), mine].map(scale), top = axis(Math.max(...all)), max = top[top.length - 1];
    return {H: small ? 300 : 330, left: small ? 44 : 52, X: {min: years[0], max: years[years.length - 1], ticks: small ? [2020, 2030, 2040, 2050] : years, name: "Year of the cost data", show: v => String(v)},
      Y: {min: 0, max, ticks: top, name: `Cost (${unit()})`, show: v => trim(v, 1)}, now: years[yi], xs: years, head: i => `Cost data of ${years[i]}`,
      series: power.map(k => ({name: k, c: COLOUR[k], dash: DASH[k], d: years.map((y, i) => [y, scale(B[k][i])])})),
      dots: [...power.flatMap(k => years.map((y, i) => [y, scale(B[k][i]), COLOUR[k], !!DASH[k]])), ...(own.size ? [[years[yi], scale(mine), "var(--ink)"]] : [])],
      at: i => [...power.map(k => [lead(k), show(B[k][i]), COLOUR[k], scale(B[k][i]), DASH[k] ? "dsh" : ""]), ...(own.size && i === yi ? [["your inputs", show(mine), "var(--ink)", scale(mine)]] : [])]};
  };
  let draw1, draw2;
  const update = () => { figures(); draw1(); draw2(); };
  // a value set through the address of the page counts as the visitor's
  for (const [k, f] of Object.entries(FIELD)) { const v = q[f.key]; if (v != null && v !== "" && Number.isFinite(+v) && +v >= f.min && +v <= f.max) { val[k] = +v; if (k !== "rate") own.add(k); } }
  for (const k of [...own]) if (!keys().includes(k)) own.delete(k);
  figures();
  draw1 = chart($("c1"), "Line chart: levelized cost against full-load hours", chart1, x => { val.hours = x; own.add("hours"); update(); });
  draw2 = chart($("c2"), "Line chart: levelized cost by year of the cost data", chart2, y => { yi = years.indexOf(y); own.clear(); update(); });
  $("t").addEventListener("change", ev => { id = ev.target.value; own.clear(); update(); });
  $("y").addEventListener("input", ev => { yi = +ev.target.value; own.clear(); update(); });
  for (const r of el.querySelectorAll("[name=lc-s]")) r.addEventListener("change", ev => { from = ev.target.value; for (const k of ["price", "hours", ...FOLLOW]) own.delete(k); update(); });
  for (const r of el.querySelectorAll("[name=lc-a]")) r.addEventListener("change", ev => { asu = ev.target.value === "1"; update(); });
  for (const k of Object.keys(FIELD)) field(k).addEventListener("input", ev => { val[k] = +ev.target.value; if (k !== "rate") own.add(k); update(); });
  $("reset").addEventListener("click", () => { own.clear(); val.rate = RATE; update(); });
  addPlay(field("rate"));   // the discount rate can be played: it is the one slider that does not turn a value of the cost data into an input of the reader
  copyLink($("link"));
  download($("csv"), () => `levelized-cost-${id}-${years[yi]}.csv`, () => { const G = curve(); return {head: ["full-load hours", ...THREE.map(y => `cost data of ${y} (${unit()})`), `your inputs (${unit()})`], rows: G.xs.map((x, i) => [x, ...G.lines.map(l => +scale(l[i]).toFixed(4)), +scale(G.mine[i]).toFixed(4)])}; });
}
