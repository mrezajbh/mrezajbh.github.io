// The page "E-methanol plant explorer": stored runs of my corrected sizing program for a wind and solar e-methanol plant in Denmark,
// in which electrolyzers make the hydrogen and plasma units make the CO. The first set of runs is the program as it is. The other
// sets are a what-if: the same program with less electricity per tonne of CO in the plasma units. Nothing is computed here:
// the runs are read from assets/data/e-methanol-plant.json, and the year of one run from its own file.
import {S, chart, yearChart, MONTH, START, dayName, area, band, steps, slider, setSlider, tiles, table, download, copyLink, readState, writeState, sig, fix} from "./ui.js";

// The parts of the plant. ORDER is the order of the page; the colours follow it, so that neighbours in a bar are the neighbours
// of the palette, and wind, sun, electrolyzers, battery, hydrogen tank and synthesis keep the colours of the ammonia plant explorer.
export const NAME = {wind: "Wind turbines", pv: "Solar PV", electrolyzer: "Electrolyzers", battery: "Battery", h2tank: "Hydrogen tank", synthesis: "Methanol synthesis", plasma: "Plasma units", cotank: "CO tank"};
const UNIT = {wind: "MW", pv: "MW", electrolyzer: "MW", battery: "MWh", h2tank: "t", synthesis: "MW", plasma: "MW", cotank: "t"};
const ORDER = Object.keys(NAME), COLOUR = Object.fromEntries(ORDER.map((k, i) => [k, `var(--s${i + 1})`]));
// where the electricity of the year goes; the order keeps colours apart that are hard to tell apart side by side
export const USE = [["electrolyzer", "Electrolyzers", COLOUR.electrolyzer], ["plasma", "Plasma units", COLOUR.plasma], ["synthesis", "Synthesis and compression", COLOUR.synthesis], ["unused", "Not used", "var(--axis)"]];
const date = d => dayName(d, 2018), nDays = n => (n === 1 ? "1 day" : `${fix(n)} days`), nPeriods = n => (n === 1 ? "1 period" : `${fix(n)} periods`), cap = t => t[0].toUpperCase() + t.slice(1), BLUE = "var(--s1)";

export async function mount(el) {
  let A;
  try { const r = await fetch("assets/data/e-methanol-plant.json"); if (!r.ok) throw new Error(r.status); A = await r.json(); }
  catch { el.innerHTML = '<p class="tl-wait">The results could not be loaded. Please load the page again.</p>'; return; }
  const q = readState(), days = A.days, sets = A.sets, own = sets[0], years = new Map(), ix = Object.fromEntries(A.parts.map((k, i) => [k, i]));
  // the energy efficiency of a set, if the CO is made from CO2: the heat of the reaction over the electricity, both per tonne of CO
  const eff = s => 100 * A.split.energy / s.energy, pct = s => fix(eff(s), s === own ? 1 : 0) + "%", mwh = s => sig(s.energy, 3);
  let set = sets.find(s => s.id === q.e) || own, at = q.d ? days.indexOf(+q.d) : -1; if (at < 0) at = days.indexOf(30);
  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 ${slider("mp-e", "Energy efficiency of the plasma units", {min: 0, max: sets.length - 1, step: 1, at: sets.indexOf(set)})}
 <p class="tl-hint">My model takes ${mwh(own)} MWh of electricity for a tonne of CO. If the CO is made from CO2, this is an energy efficiency of ${pct(own)}. The other settings are a what-if: the same program with ${sets.slice(1).map(s => fix(eff(s))).join(", ")}%.</p>
 ${slider("mp-d", "Days below full output", {min: 0, max: days.length - 1, step: 1, at})}
 <p class="tl-hint">Full output is ${fix(A.full)} t of methanol a day. For each day that you allow, the plant may run below it in 24 hours, anywhere in the year, and ${fix(A.full)} t less methanol is asked of the year. Every setting is one run of the program: ${days.join(", ")} days.</p>
 <p class="btns tl-b"><button type="button" class="btn" id="mp-link">Copy link</button><button type="button" class="btn" id="mp-csv">Download the year (CSV)</button><button type="button" class="btn" id="mp-all">Download all ${sets.length * days.length} runs (CSV)</button></p>
</form>
<div class="tl-out">
 <p class="tl-wi" id="mp-wi" hidden></p>
 <div class="tl-fig"><div class="tl-cap"><b>Cost of methanol</b><span id="mp-n0"></span></div><dl class="tl-k tl-u" id="mp-cost"></dl></div>
 <div class="tl-fig"><div class="tl-cap"><b>The plant</b><span id="mp-n1"></span></div><dl class="tl-k tl-u" id="mp-size"></dl></div>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>Cost against the efficiency of the plasma units</b><span id="mp-n6"></span></figcaption><ul class="b-lg" id="mp-lg0"></ul><div class="tl-ch" id="mp-c0"></div>
   <details class="b-tv"><summary>Table of this chart, with the sizes of every run</summary><div class="tw" id="mp-t0"></div></details></figure>
  <figure class="tl-fig"><figcaption><b>What a tonne costs</b><span id="mp-n3"></span></figcaption><div class="pl-bar" id="mp-bar" role="img"></div><div class="b-tv tl-tv" id="mp-t2"></div></figure>
 </div>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>Cost against the days below full output</b><span id="mp-n2"></span></figcaption><div class="tl-ch" id="mp-c1"></div>
   <details class="b-tv"><summary>Table of this chart, with the sizes of every run</summary><div class="tw" id="mp-t1"></div></details></figure>
  <figure class="tl-fig"><figcaption><b>Where the electricity of the year goes</b><span id="mp-n5"></span></figcaption><div class="pl-bar" id="mp-use" role="img"></div><div class="b-tv tl-tv" id="mp-t4"></div></figure>
 </div>
 <figure class="tl-fig tl-yr"><figcaption><b>The year, day by day</b><span id="mp-n4"></span></figcaption><ul class="b-lg" id="mp-lg2"></ul><div class="tl-ch" id="mp-yr"></div>
  <details class="b-tv"><summary>Table by month</summary><div class="tw" id="mp-t3"></div></details></figure>
</div>`;
  const $ = id => el.querySelector("#mp-" + id), iD = $("d"), iE = $("e"), run = (s = set, i = at) => A.runs[s.id][days[i]];
  const year = async (s, d) => { const k = `${s.id}-${d}`; if (!years.has(k)) years.set(k, fetch(`assets/data/e-methanol-plant/${k}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })); return years.get(k); };
  // how far the plant found lies above the cost that no plant of the model can go below
  const gap = r => Math.max(0, r.cost - r.bound), least = r => (gap(r) < 0.005 ? "the least cost under these rules" : `at most ${fix(gap(r), 2)} EUR above the least cost under these rules`);
  const which = s => (s === own ? "my model" : `what-if with ${pct(s)} efficiency of the plasma units`), sizes = r => ORDER.map(k => fix(r.sizes[ix[k]], 1)), sizeHead = ORDER.map(k => `${NAME[k]} (${UNIT[k]})`);
  let Y = null;

  function figures() {
    const r = run(), d = days[at], power = r.wind + r.sun, mine = set === own, when = `${which(set)}, ${nDays(d)} below full output`;
    setSlider(iE, `${pct(set)}<small> · ${mwh(set)} MWh per t of CO</small>`);
    setSlider(iD, `${d}<small> ${d === 1 ? "day" : "days"} · ${fix(24 * d)} hours</small>`);
    $("wi").hidden = mine;
    $("wi").innerHTML = mine ? "" : `<b>What-if.</b> The plasma units take ${mwh(set)} MWh of electricity for a tonne of CO instead of the ${mwh(own)} MWh of my model. If the CO is made from CO2, that is an energy efficiency of ${pct(set)} instead of ${pct(own)}. Everything else is the program as it is, and the plasma units cost the same per MW.`;
    $("n0").textContent = when;
    $("cost").innerHTML = tiles([["Cost of methanol", fix(r.cost), "EUR per tonne", least(r)], ["Investment", fix(r.capex), "million EUR"], ["Cost of a year", fix(r.yearly), "million EUR", "annuity of the investment and upkeep"],
      ["Methanol in the year", fix(r.methanol), "t", `at least ${fix(r.minimum)} t asked`]]);
    $("n1").textContent = when;
    $("size").innerHTML = tiles([
      ...ORDER.map(k => [NAME[k], fix(r.sizes[ix[k]], r.sizes[ix[k]] < 100 ? 1 : 0), UNIT[k], k === "synthesis" ? "set by the full output" : r.lowest.includes(ix[k]) ? "lowest size allowed" : ""]),
      ["Hours below full output", fix(r.below), "", r.below ? `of ${fix(r.allowed)} allowed, in ${nPeriods(r.periods)}` : ""], ["Power not used", fix(100 * r.use.unused / power, 1), "%", `of ${sig(power / 1000, 3)} TWh from wind and sun`]]);
    $("n6").textContent = `${nDays(d)} below full output, in EUR per tonne. Each dot is one run of the program; the line only joins them.`;
    $("lg0").innerHTML = `<li><i class="ap" style="--spot:${BLUE}"></i>My model, ${pct(own)}</li><li><i class="ap h" style="--spot:${BLUE}"></i>What-if</li>`;
    $("t0").innerHTML = table(`Cost of methanol per tonne and the sizes of the plant for every setting of the plasma units, with ${nDays(d)} below full output`,
      ["Energy efficiency of the plasma units", "Electricity (MWh per tonne of CO)", "Cost (EUR per tonne)", "No plant can cost less than", ...sizeHead, "Investment (million EUR)"],
      sets.map(s => { const x = run(s); return [`${pct(s)}${s === own ? ", my model" : ""}`, mwh(s), fix(x.cost, 1), fix(x.bound, 1), ...sizes(x), fix(x.capex)]; }));
    const worst = Math.max(...days.map((_, i) => gap(run(set, i))));
    $("n2").textContent = `${cap(which(set))}, in EUR per tonne. The plant found has the least cost under these rules${worst < 0.005 ? "" : `, or at most ${fix(worst, 2)} EUR more`}.`;
    $("t1").innerHTML = table(`Cost of methanol per tonne and the sizes of the plant for every number of days below full output, ${which(set)}`, ["Days below full output", "Cost (EUR per tonne)", "No plant can cost less than", ...sizeHead, "Methanol (t)", "Hours below full output"],
      days.map((x, i) => { const s = run(set, i); return [x, fix(s.cost, 1), fix(s.bound, 1), ...sizes(s), fix(s.methanol), fix(s.below)]; }));
    const per = ORDER.map(k => 1e6 * r.parts[ix[k]] / r.methanol), total = per.reduce((a, b) => a + b, 0);
    $("n3").textContent = "EUR per tonne: the yearly cost of each part divided by the methanol made";
    $("bar").setAttribute("aria-label", `Stacked bar: ${per.map((v, i) => `${NAME[ORDER[i]]} ${fix(v)}`).join(", ")} EUR per tonne`);
    $("bar").innerHTML = per.map((v, i) => `<i style="--c:${COLOUR[ORDER[i]]};flex:${v} 0 0" title="${NAME[ORDER[i]]}: ${fix(v)} EUR per tonne"></i>`).join("");
    $("t2").innerHTML = table("Investment and cost per tonne of methanol by part of the plant", ["Part", "Investment (million EUR)", "EUR per tonne", "Share"],
      [...per.map((v, i) => [`<i class="sw" style="--c:${COLOUR[ORDER[i]]}"></i>${NAME[ORDER[i]]}`, fix(r.invest[ix[ORDER[i]]]), fix(v, 1), fix(100 * v / total, 1) + "%"]), ["Sum", fix(r.capex), fix(total, 1), "100%"]], "pl-parts pl-hang pl-4", true);
    const twh = v => sig(v / 1000, 3), share = (v, n = 1) => fix(100 * v / power, n) + "%";
    $("n5").textContent = `${twh(power)} TWh: ${twh(r.wind)} from wind and ${twh(r.sun)} from sun`;
    $("use").setAttribute("aria-label", `Stacked bar: ${USE.map(([k, n]) => `${n} ${share(r.use[k])}`).join(", ")}`);
    $("use").innerHTML = USE.map(([k, n, c]) => `<i style="--c:${c};flex:${r.use[k]} 0 0" title="${n}: ${twh(r.use[k])} TWh"></i>`).join("");
    $("t4").innerHTML = table("Electricity of the year by use", ["Use", "GWh", "Share"], [...USE.map(([k, n, c]) => [`<i class="sw" style="--c:${c}"></i>${n}`, fix(r.use[k]), share(r.use[k])]),
      [`<i class="sw" style="--c:transparent"></i>Lost in the battery`, fix(r.use.battery, 1), share(r.use.battery, 2)], ["Sum: wind and sun", fix(power), "100%"]], "pl-parts pl-hang", true);
    writeState({e: mine ? "" : set.id, d: d === 30 ? "" : d});
  }
  const axis = (lo, hi) => { const step = hi - lo > 3000 ? 1000 : hi - lo > 1500 ? 500 : hi - lo > 300 ? 100 : 50, min = Math.floor(lo / step) * step, max = Math.ceil(hi / step) * step; return {min, max, ticks: Array.from({length: Math.round((max - min) / step) + 1}, (_, i) => min + i * step), name: "Cost (EUR per tonne)", show: v => fix(v)}; };
  const rows = r => [["cost of the plant found", fix(r.cost, 1), BLUE, r.cost], ["no plant can cost less than", fix(r.bound, 1), "var(--axis)"]];
  // cost against the efficiency of the plasma units, for the days of the page: a filled dot for my model, open dots for the what-if
  const chart0 = ({small}) => {
    const runs = sets.map(s => run(s)), xs = sets.map(eff);
    return {H: small ? 300 : 330, left: small ? 48 : 56, X: {min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], name: "Energy efficiency of the plasma units (%)", show: v => fix(v)}, Y: axis(0, Math.max(...runs.map(r => r.cost))),
      now: eff(set), xs, head: i => `${pct(sets[i])}, ${mwh(sets[i])} MWh per tonne of CO: ${sets[i] === own ? "my model" : "what-if"}`,
      series: [{name: "Cost of the plant found", c: BLUE, thin: true, d: runs.map((r, i) => [xs[i], r.cost])}], dots: runs.map((r, i) => [xs[i], r.cost, BLUE, sets[i] !== own]), at: i => rows(runs[i])};
  };
  const draw0 = chart($("c0"), "Line chart: cost of methanol per tonne against the energy efficiency of the plasma units, for my model and six what-if settings", chart0, x => { set = sets.find(s => eff(s) === x); iE.value = sets.indexOf(set); update(); });
  const chart1 = ({small}) => {
    const runs = days.map((_, i) => run(set, i));
    return {H: small ? 300 : 330, left: small ? 48 : 56, X: {min: 0, max: 90, ticks: [0, 15, 30, 45, 60, 75, 90], name: "Days below full output", show: v => fix(v)}, Y: axis(Math.min(...runs.map(r => r.bound)), Math.max(...runs.map(r => r.cost))),
      now: days[at], xs: days, head: i => `${nDays(days[i])} below full output`,
      series: [{name: "Cost of the plant found", c: BLUE, d: runs.map((r, i) => [days[i], r.cost])}], dots: runs.map((r, i) => [days[i], r.cost, BLUE, set !== own]), at: i => rows(runs[i])};
  };
  const draw1 = chart($("c1"), "Line chart: cost of methanol per tonne against the days below full output", chart1, x => { at = days.indexOf(x); iD.value = at; update(); });

  /* the year in four panels over the same days: power, methanol, hydrogen in its tank, CO in its tank */
  const used = d => Y.electrolyzer[d] + Y.plasma[d] + Y.synthesis[d];
  const drawYear = yearChart($("yr"), "Four charts over the 365 days of 2018: power from wind and sun and power used by the plant, methanol made, hydrogen in its tank, and CO in its tank", 2018, ({sx, day}) => {
    if (!Y) return null;
    const r = run(), up = Y.wind.map((v, i) => (v + Y.sun[i]) / 1000), w = Y.wind.map(v => v / 1000), level = (a, c) => (sy, G) => G.append(S("path", {d: band(a.map((v, i) => [sx(i), sy(v[1])]), a.map((v, i) => [sx(i), sy(v[0])])), style: `fill:${c}`}));
    return {panels: [
      {name: "Power per day (GWh)", top: Math.max(...up), draw: (sy, G) => G.append(S("path", {d: area(w.map((v, i) => [sx(i), sy(v)]), sy(0)), style: "fill:var(--s1)"}), S("path", {d: band(up.map((v, i) => [sx(i), sy(v)]), w.map((v, i) => [sx(i), sy(v)])), style: "fill:var(--s2)"}),
        S("path", {class: "ln thin", style: "stroke:var(--ink)", d: "M" + Y.wind.map((_, i) => sx(i).toFixed(1) + "," + sy(used(i) / 1000).toFixed(1)).join("L")}))},
      {name: "Methanol per day (t)", top: A.full, draw: (sy, G) => G.append(S("path", {d: steps(Y.methanol.map((v, i) => [sx(i), sy(v)]), sy(0), day), style: "fill:var(--ink);opacity:.82"}))},
      {name: "Hydrogen in the tank (t)", top: r.sizes[ix.h2tank], draw: level(Y.h2tank, COLOUR.h2tank)},
      {name: "CO in the tank (t)", top: r.sizes[ix.cotank], draw: level(Y.cotank, COLOUR.cotank)}],
      tip: d => [["var(--s1)", sig(Y.wind[d] / 1000, 3) + " GWh", "wind"], ["var(--s2)", sig(Y.sun[d] / 1000, 3) + " GWh", "sun"], ["var(--ink)", sig(used(d) / 1000, 3) + " GWh", "used by the plant"],
        Y.unused[d] ? ["var(--axis)", sig(Y.unused[d] / 1000, 3) + " GWh", "not used"] : null, ["var(--ink)", fix(Y.methanol[d], Number.isInteger(Y.methanol[d]) ? 0 : 1) + " t", "methanol"],
        [COLOUR.h2tank, `${fix(Y.h2tank[d][0])}–${fix(Y.h2tank[d][1])} t`, "hydrogen in the tank"], [COLOUR.cotank, `${fix(Y.cotank[d][0])}–${fix(Y.cotank[d][1])} t`, "CO in the tank"]]};
  });

  async function showYear() {
    const s = set, d = days[at]; $("n4").textContent = "loading";
    try { const y = await year(s, d); if (s !== set || d !== days[at]) return; Y = y; } catch { $("n4").textContent = "the year of this run could not be loaded"; return; }
    $("n4").textContent = `${cap(which(s))}, ${nDays(d)} below full output, weather of 2018. Tanks: from the lowest to the highest level of each day.`;
    $("lg2").innerHTML = `<li><i style="--c:var(--s1)"></i>Wind</li><li><i style="--c:var(--s2)"></i>Sun</li><li><i style="--c:var(--ink)"></i>Used by the plant</li>`;
    drawYear();
    const sum = (a, m) => a.slice(START[m], START[m + 1]).reduce((t, v) => t + v, 0), all = a => a.reduce((t, v) => t + v, 0), cols = ["wind", "sun", "plasma", "electrolyzer", "unused"];
    $("t3").innerHTML = table("The year of the run by month", ["Month", "Wind (GWh)", "Sun (GWh)", "Plasma units (GWh)", "Electrolyzers (GWh)", "Not used (GWh)", "Methanol (t)", "Hours below full output"],
      [...MONTH.map((n, m) => [n, ...cols.map(k => fix(sum(Y[k], m) / 1000)), fix(sum(Y.methanol, m)), sum(Y.below, m)]), ["Year", ...cols.map(k => fix(all(Y[k]) / 1000)), fix(all(Y.methanol)), fix(all(Y.below))]]);
  }
  function update() { figures(); draw0(); draw1(); showYear(); }
  el.querySelector("form").addEventListener("submit", ev => ev.preventDefault());
  el.querySelector("form").addEventListener("input", () => { set = sets[+iE.value]; at = +iD.value; update(); });
  copyLink($("link"));
  download($("csv"), () => `e-methanol-plant-${set === own ? "model" : set.id.slice(1) + "-percent"}-${days[at]}-days.csv`, () => ({head: ["date (UTC)", "wind (MWh)", "sun (MWh)", "plasma units (MWh)", "electrolyzers (MWh)", "synthesis and compression (MWh)", "battery charging (MWh)", "battery discharging (MWh)", "not used (MWh)",
    "methanol (t)", "hours below full output", "hydrogen tank lowest (t)", "hydrogen tank highest (t)", "CO tank lowest (t)", "CO tank highest (t)", "battery lowest (MWh)", "battery highest (MWh)"],
    rows: Y ? Y.wind.map((_, d) => [date(d), Y.wind[d], Y.sun[d], Y.plasma[d], Y.electrolyzer[d], Y.synthesis[d], Y.charge[d], Y.discharge[d], Y.unused[d], Y.methanol[d], Y.below[d], ...Y.h2tank[d], ...Y.cotank[d], ...Y.battery[d]]) : []}));
  download($("all"), () => "e-methanol-plant-all-runs.csv", () => ({head: ["run", "electricity of the plasma units (MWh per t of CO)", "energy efficiency of the plasma units (%)", "days below full output", "cost (EUR per t)", "no plant can cost less than (EUR per t)", "investment (million EUR)", "cost of a year (million EUR)",
    ...sizeHead, "methanol (t)", "methanol asked (t)", "hydrogen (t)", "CO (t)", "hours below full output", "hours allowed", "wind (GWh)", "sun (GWh)", ...USE.map(u => `${u[1].toLowerCase()} (GWh)`), "lost in the battery (GWh)"],
    rows: sets.flatMap(s => days.map((d, i) => { const r = run(s, i); return [s === own ? "my model" : "what-if", s.energy, +eff(s).toFixed(2), d, r.cost, r.bound, r.capex, r.yearly, ...ORDER.map(k => r.sizes[ix[k]]), r.methanol, r.minimum, r.hydrogen, r.co, r.below, r.allowed, r.wind, r.sun, ...USE.map(u => r.use[u[0]]), r.use.battery]; }))}));
  figures(); showYear();
}
