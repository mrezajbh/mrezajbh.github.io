// The engineer's desk: eight experiments with sliders, a chart, a table and a task. A page fills every box with data-exp; the game opens single ones in a window.
import {chart, ticks, slider, setSlider, choice, tiles, table, sig, fix, readState, writeState, chem, chemH} from "../tools/ui.js";
import * as M from "./math.js";
import {PUBLISHED} from "./published.js";
const range = (a, b, n) => Array.from({length: n + 1}, (_, i) => a + (b - a) * i / n), pc = (v, n = 0) => fix(100 * v, n) + "%", A = "var(--s1)", B = "var(--s2)", C = "var(--s3)", INK = "var(--ink)";
const nice = v => { const m = 10 ** Math.floor(Math.log10(v)); return [1, 1.5, 2, 3, 4, 5, 6, 8, 10].map(k => k * m).find(k => k >= v * 0.9999); };
const axis = (min, max, name, show, about = 5) => ({min, max, ticks: ticks(min, max, about), name, show});
export const EXP = {
  wind: {title: "Catch the wind", book: "wind", tool: ["tool-wind-solar-fuel.html", "Wind, sun and fuel"],
    task: "Get 3 MW from a wind of 8 m/s with a rotor no wider than 145 m.",
    inputs: [{k: "v", l: "Speed of the wind", min: 3, max: 20, step: 0.5, at: 12, f: x => [fix(x, 1), "m/s"]}, {k: "D", l: "Width of the rotor", min: 20, max: 220, step: 1, at: 90, f: x => [fix(x), "m"]}, {k: "a", l: "Speed that the air has lost at the rotor", min: 0, max: 50, step: 1, at: 12, f: x => [fix(x), "%"]}],
    run(v) {
      const r = M.wind({...v, a: v.a / 100}), xs = range(0, 25, 50), at = x => M.wind({v: x, D: v.D, a: v.a / 100}), top = nice(at(20).P0);
      return {ok: v.v <= 8 && v.D <= 145 && r.P >= 3, won: `The most comes out when the air has lost a third of its speed: ${pc(M.BETZ, 1)} of its energy, the limit of Betz. Real rotors stay below it.`,
        tiles: [["Power of the rotor", sig(r.P), "MW"], ["Share of the wind", pc(r.cp, 1), "", `at most ${pc(M.BETZ, 1)}`], ["Energy of the wind that passes", sig(r.P0), "MW"], ["Wind behind the rotor", fix(r.after, 1), "m/s"]],
        chart: {name: "Power against the speed of the wind", X: axis(0, 25, "Speed of the wind (m/s)", fix), Y: axis(0, top, "Megawatts", x => sig(x, 3)), xs, now: v.v, head: x => `${fix(x, 1)} m/s`, dots: [[v.v, r.P, C]],
          series: [["Limit of Betz", A, x => at(x).most], ["Your rotor", C, x => at(x).P]], show: y => sig(y) + " MW"}};
    }},
  engine: {title: "Heat into power", book: "station",
    task: "The town needs the waste heat at 90 °C. Find the steam with which an engine at full power still turns 35% of the heat into power.",
    inputs: [{k: "hot", l: "Temperature of the steam", min: 100, max: 700, step: 5, at: 300, f: x => [fix(x), "°C"]}, {k: "cold", l: "Temperature of the cold end", min: 5, max: 95, step: 5, at: 25, f: x => [fix(x), "°C"]}],
    run(v) {
      const r = M.engine(v), xs = range(100, 700, 60), real = [["West Thurrock, coal", 565, 25, .36], ["CANDU, nuclear", 300, 25, .30], ["Larderello, earth heat", 250, 80, .16]], sea = M.engine({hot: v.hot, cold: 25}).full;
      return {ok: v.cold >= 90 && r.full >= 0.35, won: `With sea water of 25 °C the same steam would give ${pc(sea)}. The town costs ${fix(100 * (sea - r.full))} points of power and gets the other ${pc(1 - r.full)} as heat.`,
        tiles: [["Limit of Carnot", pc(r.carnot, 1)], ["Ideal engine at full power", pc(r.full, 1)], ["Heat left for each kWh of power", fix(r.waste, 2), "kWh"]],
        chart: {name: "Share of the heat that becomes power", X: axis(100, 700, "Temperature of the steam (°C)", fix, 6), Y: axis(0, 80, "Share of the heat (%)", fix, 4), xs, now: v.hot, head: x => `${fix(x)} °C`,
          dots: [[v.hot, 100 * r.full, C], ...real.filter(s => Math.abs(s[2] - v.cold) < 1).map(s => [s[1], 100 * s[3], INK])], series: [["Limit of Carnot", A, x => 100 * M.engine({hot: x, cold: v.cold}).carnot], ["Ideal engine at full power", C, x => 100 * M.engine({hot: x, cold: v.cold}).full]], extra: ["Measured stations with this cold end", INK], show: y => fix(y, 1) + "%"},
        more: table("Three stations beside the two formulas", ["Station, steam and cold end", "Carnot", "Full power", "Measured"], real.map(([n, h, c, m]) => { const e = M.engine({hot: h, cold: c}); return [`${n}<small>${h} and ${c} °C</small>`, pc(e.carnot), pc(e.full), pc(m)]; }))};
    }},
  wall: {title: "Keep the heat inside", book: "insulation",
    task: "Let less than 10 kWh a year through each square metre, with a layer of at most 15 cm.",
    inputs: [{k: "d", l: "Thickness of the insulation", min: 1, max: 50, step: 1, at: 5, f: x => [fix(x), "cm"]}, {k: "l", l: "Heat conductivity", min: 13, max: 60, step: 1, at: 40, f: x => [fix(x / 1000, 3), "W/(m K)"]}],
    note: "Mineral wool 0.030 to 0.040, paper flakes 0.040 to 0.050, polyurethane 0.020 to 0.030, aerogel 0.012 to 0.014 W/(m K).",
    run(v) {
      const r = M.wall({d: v.d / 100, l: v.l / 1000}), xs = range(1, 50, 49);
      return {ok: v.d <= 15 && r.year < 10, won: `The next centimetre would save only ${sig(r.next, 2)} kWh a year. The first ones saved far more: that is why the last steps of insulation cost so much for each kilowatt-hour.`,
        tiles: [["Loss in a Danish year", sig(r.year), "kWh/m²"], ["Loss at 20 degrees of difference", sig(r.now), "W/m²"], ["Resistance", sig(r.res), "m² K/W"], ["The next centimetre saves", sig(r.next, 2), "kWh/m² a year"]],
        chart: {name: "Heat lost in a year against the thickness", X: axis(0, 50, "Thickness (cm)", fix), Y: axis(0, 100, "kWh for each square metre and year", fix, 5), xs, now: v.d, head: x => `${fix(x)} cm`, dots: [[v.d, r.year, C]], series: [["Your material", C, x => M.wall({d: x / 100, l: v.l / 1000}).year]], show: y => sig(y) + " kWh"}};
    }},
  heatpump: {title: "Pump heat uphill", book: "heatpump",
    task: "It is −5 °C outside. With a heat pump that reaches 45% of the ideal, find the warmest water for which one unit of power still gives 3.5 units of heat.",
    inputs: [{k: "out", l: "Air outside", min: -15, max: 15, step: 1, at: 5, f: x => [fix(x), "°C"]}, {k: "water", l: "Water for the radiators", min: 25, max: 80, step: 1, at: 55, f: x => [fix(x), "°C"]}, {k: "share", l: "Share of the ideal", min: 20, max: 70, step: 1, at: 45, f: x => [fix(x), "%"]}],
    run(v) {
      const o = {out: v.out, share: v.share / 100}, r = M.heatpump({...o, water: v.water}), xs = range(25, 80, 55);
      return {ok: v.out <= -5 && v.share <= 45 && v.water >= 34 && r.cop >= 3.5, won: `With water of 60 °C the same machine would give only ${fix(M.heatpump({...o, water: 60}).cop, 1)} units of heat. The lift decides: a house that stays warm with cooler water needs less power.`,
        tiles: [["Heat for each unit of power", fix(r.cop, 2)], ["Limit of Carnot", fix(r.carnot, 2)], ["Lift", fix(r.lift), "degrees"], ["Power for one kWh of heat", fix(1 / r.cop, 2), "kWh"]],
        chart: {name: "Heat for each unit of power", X: axis(25, 80, "Water for the radiators (°C)", fix, 6), Y: axis(0, nice(M.heatpump({...o, water: 25}).carnot), "Units of heat", x => sig(x, 2)), xs, now: v.water, head: x => `${fix(x)} °C`, dots: [[v.water, r.cop, C]], series: [["Limit of Carnot", A, x => M.heatpump({...o, water: x}).carnot], ["Your heat pump", C, x => M.heatpump({...o, water: x}).cop]], show: y => fix(y, 2)}};
    }},
  cell: {title: "Split water with less power", book: "electrolyser", tool: ["tool-pem-electrolyzer.html", "PEM electrolyser"],
    task: "Make hydrogen with less than 36 kWh of power for each kilogram, in a cell that needs no heat from outside.",
    inputs: [{k: "T", l: "Temperature of the cell", min: 25, max: 850, step: 5, at: 80, f: x => [fix(x), x < 100 ? "°C, water" : "°C, steam"]}, {k: "U", l: "Voltage of the cell", min: 0.8, max: 2.2, step: 0.01, at: 1.8, f: x => [fix(x, 2), "V"]}],
    run(v) {
      const r = M.cell(v), xs = [...range(25, 95, 14), ...range(100, 850, 75)], runs = v.U > r.least;
      return {ok: runs && r.power < 36 && r.heat >= 0, won: `Only steam allows this. Its heat of evaporation, ${fix(M.EVAPORATION, 1)} kWh for each kilogram of hydrogen, comes from outside the cell: from a plant that makes ammonia or methanol, for example.`,
        tiles: [["Power for a kilogram of hydrogen", runs ? fix(r.power, 1) : "–", "kWh", runs ? "" : "no hydrogen: the voltage is too low"], ["Share of the power in the hydrogen", runs ? pc(r.share) : "–"], [r.heat >= 0 ? "Heat given off" : "Heat needed from outside", runs ? fix(Math.abs(r.heat), 1) : "–", "kWh/kg"], ["Least and neutral voltage", `${fix(r.least, 2)} / ${fix(r.neutral, 2)}`, "V"]],
        chart: {name: "Voltage against the temperature", X: axis(0, 900, "Temperature (°C)", fix, 6), Y: axis(0.8, 2.2, "Volts", x => fix(x, 1), 7), xs, now: v.T, head: x => (x < 100 ? `${fix(x)} °C, water` : `${fix(x)} °C, steam`), dots: [[v.T, v.U, C]], gap: 100,
          series: [["Neutral: no heat in or out", A, x => M.cell({T: x, U: 1}).neutral], ["Least voltage", B, x => M.cell({T: x, U: 1}).least]], extra: ["Your cell", C], show: y => fix(y, 2) + " V"}};
    }},
  balance: {title: "Press the balance", book: "ammonia", tool: ["tool-reaction-equilibrium.html", "Reaction equilibrium"],
    task: "Reach 30% ammonia in the gas at 400 °C or more, where the iron catalyst works.",
    kinds: ["kind", "Reaction", [["nh3", "Ammonia"], ["meoh", "<span>Methanol from CO<sub>2</sub></span>"]], "nh3"],
    inputs: [{k: "T", l: "Temperature", min: 200, max: 600, step: 5, at: 500, f: x => [fix(x), "°C"]}, {k: "p", l: "Pressure", min: 1, max: 300, step: 1, at: 50, f: x => [fix(x), "bar"]}],
    run(v) {
      const n = v.kind === "nh3", T = n ? ["Share of ammonia in the gas", "Share of ammonia when all has come to rest", "Share of ammonia in the gas (%)"] : ["Share of methanol in the gas", "Share of methanol when all has come to rest", "Share of methanol in the gas (%)"], xs = range(200, 600, 40), r = M.balance(v), bars = [50, 100, 200], q = ["var(--q1)", "var(--q2)", "var(--q3)"];
      return {ok: n && v.T >= 400 && r.share >= 0.3, won: "In a real plant only about 15% react in one pass, at 150 to 250 bar. The ammonia is cooled out and the rest goes round again.",
        tiles: [[T[0], pc(r.share, 1)], [n ? "Nitrogen that has reacted" : "CO<sub>2</sub> that became methanol", pc(r.used, 1)]],
        chart: {name: T[1], X: axis(200, 600, "Temperature (°C)", fix, 4), Y: axis(0, n ? 100 : 40, T[2], fix, 4), xs, now: v.T, head: x => `${fix(x)} °C`, dots: [[v.T, 100 * r.share, C]],
          series: [...bars.map((p, i) => [`${p} bar`, q[i], x => 100 * M.balance({...v, T: x, p}).share]), ["Your pressure", C, x => 100 * M.balance({...v, T: x}).share, "6 4"]], show: y => fix(y, 1) + "%"}};
    }},
  air: {title: "CO2 out of thin air", book: "dac", tool: ["tool-co2-capture-minimum-work.html", "Least work of CO2 capture"],
    task: "Take CO2 from the air, 0.04%, with less than 1,000 kWh for each tonne. How good must the machine be?",
    inputs: [{k: "x", l: "CO<sub>2</sub> in the gas", min: -3.4, max: -0.4, step: 0.02, at: -0.92, f: x => { const y = 100 * 10 ** x; return [y < 1 ? sig(y, 2) : sig(y, 3), "%"]; }}, {k: "take", l: "Part of it that is taken out", min: 10, max: 95, step: 5, at: 90, f: x => [fix(x), "%"]}, {k: "good", l: "Share of the ideal", min: 2, max: 60, step: 1, at: 20, f: x => [fix(x), "%"]}],
    run(v) {
      const o = {take: v.take / 100, good: v.good / 100}, r = M.air({...o, x: 10 ** v.x}), xs = range(-3.4, -0.4, 60).map(e => 10 ** e);
      return {ok: v.x <= -3.36 && r.real < 1000, won: `For so thin a gas House and others expect less than 5% of the ideal. Then it would be more than ${fix(r.least / 0.05)} kWh.`,
        tiles: [["Work of your machine", sig(r.real), "kWh/t"], ["Least work", sig(r.least), "kWh/t", `${sig(r.mol)} kJ/mol`], ["Gas to be moved", sig(r.gas, 2), "m³ for each tonne"]],
        chart: {name: "Work for each tonne of CO2 against its share in the gas", X: {log: true, min: 10 ** -3.4, max: 10 ** -0.4, ticks: [0.001, 0.01, 0.1], name: "Share of CO2 in the gas, logarithmic", plain: "Share of CO2 in the gas", show: x => sig(100 * x, 1) + "%"}, Y: {log: true, min: 10, max: 10000, ticks: [10, 100, 1000, 10000], name: "kWh for each tonne, logarithmic", show: x => fix(x)}, left: 50, xs, now: 10 ** v.x, head: x => `${sig(100 * x, 2)}% CO<sub>2</sub>`, dots: [[10 ** v.x, r.real, C]],
          series: [["Least work", A, x => M.air({...o, x}).least], ["Your machine", C, x => M.air({...o, x}).real]], show: y => sig(y) + " kWh"}};
    }},
  plasma: {title: "Beat the electrolyser with plasma", book: "plasma", tool: ["tool-gliding-arc-co2.html", "Gliding arc in CO2"],
    task: "Make carbon monoxide with less power than an electrolyser of 70% needs together with the reverse shift reaction.",
    kinds: ["kind", "Kind of plasma, for the published results", [["gda", "Gliding arc"], ["mw", "Microwave"], ["dbd", "Dielectric barrier"]], "gda"],
    inputs: [{k: "X", l: "CO<sub>2</sub> that is split in the plasma", min: 1, max: 90, step: 1, at: 10, f: x => [fix(x), "%"]}, {k: "sei", l: "Energy that the gas takes up", min: 0.1, max: 6, step: 0.05, at: 1, f: x => [fix(x, 2), "eV for each molecule"]}, {k: "el", l: "Efficiency of the electrolyser", min: 50, max: 90, step: 1, at: 65, f: x => [fix(x), "%"]}],
    run(v) {
      const r = M.plasma({X: v.X / 100, sei: v.sei, el: v.el / 100}), xs = range(0, 100, 50), real = r.eta <= 1, line = x => 100 * M.plasma({X: Math.max(1e-9, x / 100), sei: v.sei, el: v.el / 100}).eta, points = PUBLISHED[v.kind], name = {gda: "a gliding arc", mw: "microwaves", dbd: "a dielectric barrier discharge"}[v.kind], over = points.filter(q => q[1] > 100 * r.even).length;
      return {ok: real && v.el >= 70 && r.own < r.other, won: over === 0 ? `In the chart none of the ${points.length} published results with ${name} lie above the line. They were measured at different pressures and flows.` : over === 1 ? `In the chart 1 of the ${points.length} published results with ${name} lies above the line. They were measured at different pressures and flows.` : `In the chart ${over} of the ${points.length} published results with ${name} lie above the line. They were measured at different pressures and flows.`,
        tiles: [["Efficiency of the plasma", real ? pc(r.eta, 1) : "–", "", real ? "" : "more than the energy that goes in: not possible"], ["Power for a kilogram of CO", real ? fix(r.own, 1) : "–", "kWh"], ["Electrolyser and reverse shift", fix(r.other, 1), "kWh/kg"], ["The plasma wins from", pc(r.even, 1)]],
        chart: {name: "Published results and your plasma", X: axis(0, 100, "CO2 that is split (%)", fix, 5), Y: axis(0, 100, "Energy efficiency (%)", fix, 5), xs, now: v.X, head: x => `${fix(x)}% split`, dots: [...points.map(q => [q[0], q[1], A, true]), ...(real ? [[v.X, 100 * r.eta, C]] : [])],
          series: [["Your energy input", C, x => (line(x) <= 100 ? line(x) : NaN)], ["The plasma wins above", INK, () => 100 * r.even, "6 4"]], marks: [[`Published results with ${name}, pure CO2`, A]], show: y => fix(y, 1) + "%"}};
    }}
};
export const ORDER = Object.keys(EXP), KEY = "game1-desk";
export const solved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const nb = s => s.replace(/(\d%?) (?=(°C|m\/s|MW|kWh|cm|bar|m\b|units))/g, "$1\u00a0");
const sign = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function mount(el, {address = false, links = true, blank = false} = {}) {
  const id = el.dataset.exp, E = EXP[id], q = address ? readState() : {}, mine = q.x === id, I = E.inputs, t = blank ? ' target="_blank" rel="noopener"' : "", n = x => `dk-${id}-${x}`;
  const num = (i, v) => (v != null && v !== "" && Number.isFinite(+v) ? Math.max(i.min, Math.min(i.max, +v)) : i.at);
  el.classList.add("dk");
  el.innerHTML = `<div class="dk-h"><h2 tabindex="-1" data-f="head">${chemH(E.title)}</h2><p class="dk-task"><b>Task</b> ${chemH(nb(E.task))}</p></div>
<div class="dk-b"><form class="dk-in" aria-label="Inputs of the experiment ${E.title}">${E.kinds ? choice(n("kind"), E.kinds[1], E.kinds[2], mine && E.kinds[2].some(k => k[0] === q.kind) ? q.kind : E.kinds[3]) : ""}${I.map(i => slider(n(i.k), i.l, {min: i.min, max: i.max, step: i.step, at: num(i, mine ? q[i.k] : null)})).join("")}${E.note ? `<p class="dk-n">${E.note}</p>` : ""}</form>
<div class="dk-out"><dl class="tl-k"></dl><div class="dk-win" role="status"></div><figure class="tl-fig"><figcaption><b></b></figcaption><ul class="b-lg"></ul><div class="tl-ch" id="${n("c")}"></div><details class="b-tv"><summary>Table of this chart</summary><div class="tw long"></div></details></figure><div class="b-tv dk-more"></div></div></div>
${links ? `<p class="dk-l"><a href="game-book.html#${E.book}"${t}>How it works</a>${E.tool ? `<a href="${E.tool[0]}"${t}>${chemH(E.tool[1])}, the full calculator</a>` : ""}</p>` : ""}`;
  const $ = s => el.querySelector(s), box = $(".tl-ch"), form = $("form"); let v = {}, r, draw, ever = !!solved()[id];
  const lines = c => c.series.map(([name, col, f, dash]) => ({name, c: col, dash, f, y: c.xs.map(f)}));
  function read(first) {
    v = {}; for (const i of I) { const b = el.querySelector("#" + n(i.k)); v[i.k] = +b.value; const [a, u] = i.f(v[i.k]); setSlider(b, `${a}<small> ${u}</small>`); }
    if (E.kinds) v.kind = el.querySelector(`[name="${n("kind")}"]:checked`).value;
    r = E.run(v); r.lines = lines(r.chart);
    const c = r.chart, L = r.lines;
    $(".tl-k").innerHTML = tiles(r.tiles); $("figcaption b").innerHTML = chemH(c.name);
    $(".b-lg").innerHTML = [...L.map(l => [l.name, l.c, l.dash]), ...(c.extra ? [[...c.extra, "o"]] : []), ...(c.marks || []).map(m => [...m, "h"])].map(([name, col, kind]) => `<li><i style="--c:${col}"${kind === "o" ? ' class="dk-o"' : kind === "h" ? ' class="dk-o h"' : kind ? ' class="dk-d"' : ""}></i><span>${chemH(name)}</span></li>`).join("");
    const step = Math.max(1, Math.round(c.xs.length / 14)), rows = c.xs.map((x, i) => [x, i]).filter(([, i]) => i % step === 0 || i === c.xs.length - 1);
    $(".tw").innerHTML = table(chemH(c.name), [chemH(c.X.plain || c.X.name), ...L.map(l => chemH(l.name))], rows.map(([x, i]) => [c.head(x), ...L.map(l => (Number.isFinite(l.y[i]) ? c.show(l.y[i]) : "–"))]), "", true);
    $(".dk-more").innerHTML = r.more || "";
    const won = $(".dk-win");
    if (r.ok) { if (!ever) { ever = true; try { localStorage.setItem(KEY, JSON.stringify({...solved(), [id]: 1})); } catch {} el.dispatchEvent(new CustomEvent("desk:solved", {bubbles: true, detail: id})); } won.innerHTML = `<p>${sign}<span><b>Solved.</b> ${chemH(nb(r.won))}</span></p>`; } else if (won.innerHTML) won.innerHTML = "";
    el.classList.toggle("done", ever); if (address && !first) writeState({x: id, ...v});
    draw ? draw() : (draw = chart(box, `Chart: ${c.name}`, make, null));
  }
  function make({small}) {
    const c = r.chart, L = r.lines;
    // left: room for a long number at the scale on a phone ("10,000")
    return {H: small ? 280 : 310, ...(small && c.left ? {left: c.left} : {}), X: {...c.X, name: chem(c.X.name)}, Y: {...c.Y, name: chem(c.Y.name)}, now: c.now, xs: c.xs, head: i => c.head(c.xs[i]), dots: c.dots,
      series: L.flatMap(l => { const d = c.xs.map((x, i) => [x, l.y[i]]); return c.gap ? [d.filter(p => p[0] < c.gap), d.filter(p => p[0] >= c.gap)].map(p => ({name: l.name, c: l.c, dash: l.dash, d: p})) : [{name: l.name, c: l.c, dash: l.dash, d}]; }),
      at: i => L.map(l => [chemH(l.name), Number.isFinite(l.y[i]) ? c.show(l.y[i]) : null, l.c, l.y[i]])};
  }
  form.addEventListener("submit", ev => ev.preventDefault()); form.addEventListener("input", () => read(false)); read(true);
}
// the page: every experiment is set up when it comes near the screen, and the seals of the solved ones stand at the top
if (typeof document !== "undefined" && document.querySelector("[data-exp]")) {
  const all = [...document.querySelectorAll("[data-exp]")], seals = document.querySelector(".dk-seals"), show = () => { const s = solved(), k = ORDER.filter(x => s[x]).length; if (!seals) return; seals.querySelectorAll("[data-s]").forEach(a => a.classList.toggle("on", !!s[a.dataset.s])); seals.querySelector(".n").textContent = k === ORDER.length ? "All eight solved" : `${k} of ${ORDER.length} solved`; };
  const go = e => { if (!e.dataset.on) { e.dataset.on = 1; mount(e, {address: true}); } }, asked = readState().x || location.hash.replace("#desk-", "");
  const io = new IntersectionObserver(L => { for (const x of L) if (x.isIntersecting) { io.unobserve(x.target); go(x.target); } }, {rootMargin: "600px 0px"});
  for (const e of all) e.dataset.exp === asked ? go(e) : io.observe(e);
  addEventListener("desk:solved", show); addEventListener("beforeprint", () => all.forEach(go)); show();
  if (asked && EXP[asked] && !location.hash) document.getElementById("desk-" + asked)?.scrollIntoView();
}
