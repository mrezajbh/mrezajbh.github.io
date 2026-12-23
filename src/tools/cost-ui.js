// The page "Levelized cost": what a MWh of electricity from wind or sun, or a kg of hydrogen from an electrolyzer,
// costs when the investment is spread over the lifetime of the plant.
// Costs, lifetimes, efficiencies and full-load hours are read from assets/data/levelized-cost.json (PyPSA technology-data
// 0.16.0 and the data sheets of the Danish Energy Agency in it). The visitor can change every one of them.
import {levelized, fromTable, LHV_H2} from "./cost.js";
import {chart, ticks, slider, setSlider, select, tiles, table, download, copyLink, readState, writeState, fix, esc} from "./ui.js";

const FIELD = {
  investment: {label: "Investment", unit: "EUR per kW", min: 100, max: 4000, step: 1, d: 0, key: "i"},
  fom: {label: "Fixed operation and maintenance", unit: "% a year", long: "% of the investment a year", min: 0, max: 8, step: 0.01, d: 2, key: "f"},
  vom: {label: "Variable operation and maintenance", unit: "EUR per MWh", min: 0, max: 10, step: 0.01, d: 2, key: "v"},
  lifetime: {label: "Lifetime", unit: "years", min: 5, max: 50, step: 0.5, d: 1, key: "n"},
  efficiency: {label: "Efficiency", unit: "%", long: "% of the electricity, lower heating value", min: 40, max: 90, step: 0.1, d: 2, key: "e"},
  hours: {label: "Full-load hours", unit: "hours a year", min: 500, max: 8760, step: 10, d: 0, key: "h"},
  price: {label: "Price of electricity", unit: "EUR per MWh", min: 0, max: 200, step: 0.1, d: 1, key: "p"},
  rate: {label: "Discount rate", unit: "% a year", min: 0, max: 15, step: 0.1, d: 1, key: "r"},
};
// a number with up to d digits after the point and no zeros at its end
const trim = (v, d) => (Number.isFinite(v) ? v.toLocaleString("en-US", {maximumFractionDigits: d}) : "–");
// round ticks from zero that reach the largest value
const axis = m => { const t = ticks(0, m, 5), step = t[1] - t[0]; if (t[t.length - 1] < m - 1e-9) t.push(+(t[t.length - 1] + step).toPrecision(12)); return t; };
const low = s => s[0].toLowerCase() + s.slice(1);
const ROW = {investment: "investment", fom: "FOM", vom: "VOM", lifetime: "lifetime", efficiency: "efficiency", hours: "hours"};
// the parts of the cost take the colours after those of the three sources of electricity, which the last chart uses
const PART = [["capital", "Investment, paid over the lifetime", "var(--s4)"], ["fixed", "Fixed operation and maintenance", "var(--s5)"], ["variable", "Variable operation and maintenance", "var(--s6)"], ["input", "Electricity", "var(--s7)"]];
const COLOUR = {wind: "var(--s1)", pv: "var(--s2)", "pv-tracking": "var(--s3)"}, SHORT = {wind: "Wind", pv: "Sun, fixed", "pv-tracking": "Sun, tracking"};
const SHADE = ["var(--q1)", "var(--q2)", "var(--q3)"], THREE = [2020, 2030, 2050], RATE = 7;   // 7% a year: the rate that PyPSA-Eur fills in where the cost table gives none
const SPAN = {wind: [1500, 5500], pv: [700, 2500], "pv-tracking": [700, 2500], electrolysis: [1000, 8760]};

export async function mount(el) {
  let D;
  try { const r = await fetch("assets/data/levelized-cost.json"); if (!r.ok) throw new Error(r.status); D = await r.json(); }
  catch { el.innerHTML = '<p class="tl-wait">The cost data could not be loaded. Please load the page again.</p>'; return; }
  const q = readState(), years = D.years, ids = Object.keys(D.tech), power = ids.filter(k => D.tech[k].makes === "electricity");
  let id = ids.includes(q.t) ? q.t : "wind", yi = Math.max(0, years.indexOf(+q.y)); if (q.y == null) yi = years.indexOf(2030);
  let from = power.includes(q.s) ? q.s : "wind";
  const val = {rate: RATE}, own = new Set();
  const T = () => D.tech[id], h2 = () => T().makes === "hydrogen", keys = () => ["investment", "fom", ...(T().VOM ? ["vom"] : []), "lifetime", ...(h2() ? ["efficiency", "price"] : []), "hours", "rate"];
  // what one plant costs with the values of the cost table for year i and the rate of the page
  const plain = (k, i, rate = val.rate) => levelized({...fromTable(D.tech[k], i), rate: rate / 100});
  // the value of the cost data for a field: for hydrogen, the price and the hours are those of the chosen source of electricity
  function data(k, i = yi) {
    const x = fromTable(T(), i);
    if (k === "rate") return RATE;
    if (k === "price") return plain(from, i).total;
    if (k === "hours") return h2() ? fromTable(D.tech[from], i).hours : x.hours;
    return {investment: x.investment, fom: 100 * x.fom, vom: x.vom, lifetime: x.lifetime, efficiency: 100 * x.efficiency}[k];
  }
  const inputs = (v = val) => ({investment: v.investment, fom: v.fom / 100, vom: v.vom ?? 0, lifetime: v.lifetime, rate: v.rate / 100, hours: v.hours, efficiency: h2() ? v.efficiency / 100 : 1, price: h2() ? v.price : 0});
  // the inputs of year i from the cost data, with the rate of the page (and, for hydrogen, the price of the page)
  const ofYear = (i, more = {}) => { const v = {rate: val.rate}; for (const k of keys()) if (k !== "rate") v[k] = data(k, i); return inputs({...v, ...more}); };
  const kg = c => c * LHV_H2 / 1000;   // EUR per MWh of hydrogen to EUR per kg

  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${select("lc-t", "Plant", [["Electricity", power.map(k => [k, D.tech[k].name])], ["Hydrogen", ids.filter(k => !power.includes(k)).map(k => [k, D.tech[k].name])]], id)}
 ${slider("lc-y", "Year of the cost data", {min: 0, max: years.length - 1, step: 1, at: yi})}
 <p class="tl-hint">A new year or plant sets the sliders below to its cost data.</p>
 <fieldset class="tl-f" id="lc-src"><legend>Electricity from</legend><div class="tl-opt">${power.map(k => `<label><input type="radio" name="lc-s" value="${k}"${k === from ? " checked" : ""}><span><b>${esc(D.tech[k].name)}</b><small id="lc-s-${k}"></small></span></label>`).join("")}</div>
  <p class="tl-hint">The price of electricity and the full-load hours start at those of this source in the same year: as if the electrolyzer were as large as the plant and took all its electricity.</p></fieldset>
 ${Object.entries(FIELD).map(([k, f]) => `<div id="lc-w-${k}">${slider("lc-" + k, f.label, f)}<p class="tl-hint" id="lc-x-${k}" hidden></p></div>`).join("")}
 <p class="btns tl-b"><button type="button" class="btn" id="lc-reset">Back to the cost data</button><button type="button" class="btn" id="lc-link">Copy link</button><button type="button" class="btn" id="lc-csv">Download CSV</button></p>
</form>
<div class="tl-out">
 <div class="tl-fig"><div class="tl-cap"><b id="lc-h0"></b><span id="lc-n0"></span></div><dl class="tl-k" id="lc-k"></dl></div>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>What it is made of</b><span id="lc-n1"></span></figcaption><div class="pl-bar" id="lc-bar" role="img"></div><div class="b-tv tl-tv" id="lc-t1"></div></figure>
  <figure class="tl-fig"><figcaption><b>Cost against full-load hours</b><span id="lc-n2"></span></figcaption><ul class="b-lg" id="lc-lg"></ul><div class="tl-ch" id="lc-c1"></div>
   <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="lc-t2"></div></details></figure>
 </div>
 <figure class="tl-fig"><figcaption><b>Cost by year of the cost data</b><span id="lc-n3"></span></figcaption><ul class="b-lg" id="lc-lg2"></ul><div class="tl-ch" id="lc-c2"></div>
  <details class="b-tv"><summary>Table of this chart</summary><div class="tw" id="lc-t3"></div></details></figure>
 <div class="tl-fig"><div class="tl-cap"><b>The cost data behind the sliders</b><span id="lc-n4"></span></div><div class="b-tv tl-tv"><div class="tw" id="lc-t4"></div></div></div>
</div>`;
  const $ = k => el.querySelector("#lc-" + k), field = k => $(k), unit = () => (h2() ? "EUR per kg" : "EUR per MWh"), show = c => (h2() ? fix(kg(c), 2) : fix(c, 1));

  // take the values of the cost data for every field that the visitor has not set, and drop the fields that this plant does not have
  function fill() {
    const now = keys();
    for (const k of Object.keys(FIELD)) if (!now.includes(k)) { delete val[k]; own.delete(k); }
    for (const k of now) if (k !== "rate" && !own.has(k)) val[k] = data(k);
  }
  function figures() {
    fill();
    const t = T(), year = years[yi], c = levelized(inputs()), f = FIELD;
    setSlider($("y"), `${year}`);
    $("src").hidden = !h2();
    if (h2()) for (const k of power) $("s-" + k).textContent = `${fix(plain(k, yi).total, 1)} EUR per MWh, ${fix(fromTable(D.tech[k], yi).hours)} full-load hours`;
    for (const k of Object.keys(f)) {
      const on = keys().includes(k); $("w-" + k).hidden = !on; if (!on) continue;
      const input = field(k), d = data(k); input.value = val[k];
      setSlider(input, `${trim(val[k], f[k].d)}<small> ${k === "investment" && h2() ? "EUR per kW of electricity" : f[k].unit}</small>`);
      const hint = $("x-" + k); hint.hidden = !own.has(k) || k === "rate";
      if (!hint.hidden) hint.textContent = `Your value. ${k === "price" ? "This page's result for the source" : "The cost data"}: ${trim(d, f[k].d)}.`;
    }
    $("h0").textContent = h2() ? "Hydrogen" : "Electricity";
    $("n0").textContent = `${t.name}, ${own.size ? "with your values" : "cost data for " + year}, discount rate ${trim(val.rate, 1)}%`;
    $("k").innerHTML = tiles(h2() ? [
      ["Levelized cost of hydrogen", fix(kg(c.total), 2), "EUR per kg", `${fix(c.total, 1)} EUR per MWh of hydrogen, lower heating value`],
      ["Fixed cost of a year", fix(c.yearly, 1), "EUR per kW", `${fix(100 * c.annuity, 2)}% of the investment for the annuity and ${trim(val.fom, 2)}% for operation`],
      ["Electricity per kg of hydrogen", fix(LHV_H2 / (val.efficiency / 100), 1), "kWh", `lower heating value ${fix(LHV_H2, 2)} kWh per kg`],
      ["Hydrogen in a year", fix(1000 * c.output / LHV_H2, 1), "kg per kW", `${fix(val.hours)} full-load hours`]] : [
      ["Levelized cost of electricity", fix(c.total, 1), "EUR per MWh"],
      ["Fixed cost of a year", fix(c.yearly, 1), "EUR per kW", `${fix(100 * c.annuity, 2)}% of the investment for the annuity and ${trim(val.fom, 2)}% for operation`],
      ["Electricity in a year", fix(1000 * c.output), "kWh per kW", `capacity factor ${fix(100 * val.hours / 8760, 1)}%`]]);
    const parts = PART.filter(([k]) => c[k] > 0 || k === "capital");
    $("n1").textContent = `${unit()}${h2() ? " of hydrogen" : ""}`;
    $("bar").setAttribute("aria-label", `Stacked bar: ${parts.map(([k, n]) => `${n} ${show(c[k])}`).join(", ")} ${unit()}`);
    $("bar").innerHTML = parts.map(([k, n, col]) => `<i style="--c:${col};flex:${c[k]} 0 0" title="${n}: ${show(c[k])} ${unit()}"></i>`).join("");
    $("t1").innerHTML = table("Parts of the levelized cost", ["Part", unit(), "Share"], [...parts.map(([k, n, col]) => [`<i class="sw" style="--c:${col}"></i>${n}`, show(c[k]), fix(100 * c[k] / c.total, 1) + "%"]), ["Sum", show(c.total), "100%"]], "pl-parts", true);
    $("n2").textContent = `${unit()}, with the cost data of three years and with your inputs${h2() ? ", at your price of electricity" : ""}`;
    $("lg").innerHTML = THREE.map((y, i) => `<li><i style="--c:${SHADE[i]}"></i>${y}</li>`).join("") + `<li><i class="you"></i>your inputs</li>`;
    $("n3").textContent = h2() ? `${unit()}, electrolyzer and source of electricity with the cost data of each year and the full-load hours of the source` : `${unit()}, with the cost data and the full-load hours of each year's data sheet`;
    $("lg2").innerHTML = power.map(k => `<li><i style="--c:${COLOUR[k]}"></i>${h2() ? "electricity from " + SHORT[k].toLowerCase() : esc(D.tech[k].name)}</li>`).join("") + (own.size ? `<li><i style="--c:var(--ink)"></i>your inputs</li>` : "");
    const G = curve(), B = byYear();
    $("t2").innerHTML = table(`Levelized cost against full-load hours, in ${unit()}`, ["Full-load hours", ...THREE.map(y => "cost data of " + y), "your inputs"], G.xs.filter((_, i) => i % 4 === 0).map((x, j) => [fix(x), ...G.lines.map(l => show(l[j * 4])), show(G.mine[j * 4])]));
    $("t3").innerHTML = table(`Levelized cost by year of the cost data, in ${unit()}, at a discount rate of ${trim(val.rate, 1)}%`, ["Year", ...power.map(k => (h2() ? "Electricity from " + SHORT[k].toLowerCase() : esc(D.tech[k].name)))], years.map((y, i) => [y, ...power.map(k => show(B[k][i]))]));
    $("n4").textContent = `${t.name}, ${year}; money in ${D.money}`;
    $("t4").innerHTML = table("Values of the cost data for this plant and year, with their sources", ["Value", "Cost data", "Used here", "Source as the cost data name it"],
      keys().filter(k => k !== "rate").map(k => {
        const f = FIELD[k], r = t[ROW[k]], d = data(k);
        const src = k === "price" ? `Result of this page for ${low(D.tech[from].name)} in ${year}`
          : k === "hours" && h2() ? `Full-load hours of ${low(D.tech[from].name)}: ${esc(D.tech[from].hours.source)}. ${esc(D.tech[from].hours.row)}`
          : r ? `${esc(r.source)}${r.row ? ". " + esc(r.row) : ""}` : "";
        return [`${f.label} (${k === "investment" && h2() ? "EUR per kW of electricity" : f.long || f.unit})`, trim(d, f.d), own.has(k) ? `<b>${trim(val[k], f.d)}</b>` : trim(val[k], f.d), src];
      }), "lc-data", true);
    const s = {t: id === "wind" ? "" : id, y: year === 2030 ? "" : year, s: h2() && from !== "wind" ? from : "", r: val.rate === RATE ? "" : val.rate};
    for (const k of own) if (k !== "rate") s[FIELD[k].key] = val[k];
    writeState(s);
  }
  // cost against full-load hours: the cost data of three years and the inputs of the page
  function curve() {
    const [a, b] = SPAN[id], lo = Math.min(a, Math.floor(val.hours / 100) * 100), hi = Math.max(b, Math.ceil(val.hours / 100) * 100), n = 60;
    const xs = Array.from({length: n + 1}, (_, i) => Math.round((lo + (hi - lo) * i / n) / 10) * 10);
    const lines = THREE.map(y => xs.map(x => levelized(ofYear(years.indexOf(y), {hours: x, ...(h2() ? {price: val.price} : {})})).total));
    return {xs, lo, hi, lines, mine: xs.map(x => levelized({...inputs(), hours: x}).total)};
  }
  // cost by year: every source of electricity (and, for hydrogen, the electrolyzer fed by it) with the cost data of that year
  function byYear() {
    const out = {};
    for (const k of power) out[k] = years.map((_, i) => (h2() ? levelized({...fromTable(T(), i), rate: val.rate / 100, hours: fromTable(D.tech[k], i).hours, price: plain(k, i).total}).total : plain(k, i).total));
    return out;
  }
  const scale = v => (h2() ? kg(v) : v);
  const chart1 = ({small}) => {
    const G = curve(), all = [...G.lines.flat(), ...G.mine].map(scale), top = axis(Math.max(...all)), max = top[top.length - 1];
    return {H: small ? 300 : 330, left: small ? 44 : 52, X: {min: G.lo, max: G.hi, ticks: ticks(G.lo, G.hi, small ? 4 : 6).filter(v => v >= G.lo && v <= G.hi), name: "Full-load hours a year", show: v => fix(v)},
      Y: {min: 0, max, ticks: top, name: `Cost (${unit()})`, show: v => trim(v, 1)}, now: val.hours, xs: G.xs, head: i => `${fix(G.xs[i])} full-load hours`,
      series: [...G.lines.map((l, j) => ({name: THREE[j], c: SHADE[j], d: G.xs.map((x, i) => [x, scale(l[i])])})), {name: "yours", c: "var(--ink)", dash: "5 4", d: G.xs.map((x, i) => [x, scale(G.mine[i])])}],
      at: i => [...G.lines.map((l, j) => [`cost data of ${THREE[j]}`, show(l[i]), SHADE[j], scale(l[i])]), ["your inputs", show(G.mine[i]), "var(--ink)", scale(G.mine[i])]]};
  };
  const chart2 = ({small}) => {
    const B = byYear(), mine = levelized(inputs()).total, all = [...power.flatMap(k => B[k]), mine].map(scale), top = axis(Math.max(...all)), max = top[top.length - 1];
    return {H: small ? 300 : 330, left: small ? 44 : 52, X: {min: years[0], max: years[years.length - 1], ticks: small ? [2020, 2030, 2040, 2050] : years, name: "Year of the cost data", show: v => String(v)},
      Y: {min: 0, max, ticks: top, name: `Cost (${unit()})`, show: v => trim(v, 1)}, now: years[yi], xs: years, head: i => `Cost data of ${years[i]}`,
      series: power.map(k => ({name: k, c: COLOUR[k], d: years.map((y, i) => [y, scale(B[k][i])])})),
      dots: [...power.flatMap(k => years.map((y, i) => [y, scale(B[k][i]), COLOUR[k]])), ...(own.size ? [[years[yi], scale(mine), "var(--ink)"]] : [])],
      at: i => [...power.map(k => [h2() ? "electricity from " + SHORT[k].toLowerCase() : D.tech[k].name, show(B[k][i]), COLOUR[k], scale(B[k][i])]), ...(own.size && i === yi ? [["your inputs", show(mine), "var(--ink)", scale(mine)]] : [])]};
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
  for (const r of el.querySelectorAll("[name=lc-s]")) r.addEventListener("change", ev => { from = ev.target.value; own.delete("price"); own.delete("hours"); update(); });
  for (const k of Object.keys(FIELD)) field(k).addEventListener("input", ev => { val[k] = +ev.target.value; if (k !== "rate") own.add(k); update(); });
  $("reset").addEventListener("click", () => { own.clear(); val.rate = RATE; update(); });
  copyLink($("link"));
  download($("csv"), () => `levelized-cost-${id}-${years[yi]}.csv`, () => { const G = curve(); return {head: ["full-load hours", ...THREE.map(y => `cost data of ${y} (${unit()})`), `your inputs (${unit()})`], rows: G.xs.map((x, i) => [x, ...G.lines.map(l => +scale(l[i]).toFixed(4)), +scale(G.mine[i]).toFixed(4)])}; });
}
