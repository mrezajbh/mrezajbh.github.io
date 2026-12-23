// The page "Ammonia plant explorer": 24 runs of my corrected sizing model for a wind and solar ammonia plant in Denmark.
// Nothing is computed here: the runs are read from assets/data/ammonia-plant.json, and the year of one run from its own file.
import {S, chart, slider, setSlider, tiles, table, download, copyLink, readState, writeState, sig, fix, esc} from "./ui.js";

const PART = ["Wind turbines", "Solar PV", "Electrolyzers", "Battery", "Hydrogen tank", "Ammonia synthesis", "Air separation"];
const UNIT = ["MW", "MW", "MW", "MWh", "t"], COLOUR = i => `var(--s${i + 1})`;
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365];
const date = d => { const m = START.findIndex(s => s > d) - 1; return `${d - START[m] + 1} ${MONTH[m]} 2018`; };

export async function mount(el) {
  let A;
  try { const r = await fetch("assets/data/ammonia-plant.json"); if (!r.ok) throw new Error(r.status); A = await r.json(); }
  catch { el.innerHTML = '<p class="tl-wait">The results could not be loaded. Please load the page again.</p>'; return; }
  const q = readState(), sets = A.sets, days = A.days, years = new Map();
  let set = sets.find(s => s.id === q.c) || sets[0], at = Math.max(0, days.indexOf(+q.d)); if (q.d == null) at = days.indexOf(30);
  el.innerHTML = `<form class="tl-in" aria-label="Inputs">
 <fieldset class="tl-f"><legend>Unit costs</legend><div class="tl-opt">${sets.map(s => `<label><input type="radio" name="pl-c" value="${s.id}"${s === set ? " checked" : ""}><span><b>${esc(s.name)}</b><small>${esc(s.note)}</small></span></label>`).join("")}</div></fieldset>
 ${slider("pl-d", "Days below full output", {min: 0, max: days.length - 1, step: 1, at})}
 <p class="tl-hint">Full output is 1,500 t of ammonia a day. The plant may run below it on this many days of the year. Every setting is one run of the model: ${days.join(", ")} days.</p>
 <p class="btns tl-b"><button type="button" class="btn" id="pl-link">Copy link</button><button type="button" class="btn" id="pl-csv">Download the year (CSV)</button></p>
</form>
<div class="tl-out">
 <div class="tl-fig"><div class="tl-cap"><b>Cost of ammonia</b><span id="pl-n0"></span></div><dl class="tl-k tl-3" id="pl-cost"></dl></div>
 <div class="tl-fig"><div class="tl-cap"><b>The plant</b><span id="pl-n1"></span></div><dl class="tl-k" id="pl-size"></dl></div>
 <div class="tl-two">
  <figure class="tl-fig"><figcaption><b>Cost against the days below full output</b><span id="pl-n2"></span></figcaption><ul class="b-lg" id="pl-lg"></ul><div class="tl-ch" id="pl-c1"></div>
   <details class="b-tv"><summary>Table of this chart, with all three sets of costs</summary><div class="tw" id="pl-t1"></div></details></figure>
  <figure class="tl-fig"><figcaption><b>What a tonne costs</b><span id="pl-n3"></span></figcaption><div class="pl-bar" id="pl-bar" role="img"></div><div class="b-tv tl-tv" id="pl-t2"></div></figure>
 </div>
 <figure class="tl-fig"><figcaption><b>The year, day by day</b><span id="pl-n4"></span></figcaption><ul class="b-lg" id="pl-lg2"></ul><div class="tl-ch" id="pl-yr"></div>
  <details class="b-tv"><summary>Table by month</summary><div class="tw" id="pl-t3"></div></details></figure>
</div>`;
  const $ = id => el.querySelector("#pl-" + id), iD = $("d"), run = (s = set, i = at) => A.runs[s.id][days[i]], money = s => s.currency;
  // a plant found with fewer days below full output keeps the rules of this run too: the cheapest of them, if it costs less
  const cheaper = (s, i) => { let b = null; for (let j = 0; j < i; j++) if (run(s, j).cost < run(s, i).cost && (b == null || run(s, j).cost < run(s, b).cost)) b = j; return b; };
  const year = async (s, d) => { const k = `${s.id}-${d}`; if (!years.has(k)) years.set(k, fetch(`assets/data/ammonia-plant/${k}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })); return years.get(k); };
  let Y = null, drawYear;

  function figures() {
    const r = run(), d = days[at], cur = money(set);
    setSlider(iD, `${d}<small> ${d === 1 ? "day" : "days"} · ${fix(24 * d)} hours</small>`);
    $("n0").textContent = `with ${d} days below full output, for all three sets of costs`;
    $("cost").innerHTML = sets.map(s => { const x = run(s); return `<div${s === set ? ' class="on"' : ""}><dt>${esc(s.name)}<br>${esc(s.note)}</dt><dd>${fix(x.cost)}<small> ${money(s)} per tonne</small></dd><dd class="n">no plant can cost less than ${fix(x.bound)}</dd>${cheaper(s, at) == null ? "" : `<dd class="n w">The plant found for ${days[cheaper(s, at)]} days costs less, ${fix(run(s, cheaper(s, at)).cost)}, and keeps these rules too.</dd>`}</div>`; }).join("");
    $("n1").textContent = `${set.name}, ${set.note}`;
    $("size").innerHTML = tiles([
      ...r.sizes.map((v, i) => [PART[i], fix(v), UNIT[i], r.lowest.includes(i) ? "lowest size the model allows" : ""]),
      ["Ammonia in the year", fix(r.ammonia), "t", `at least ${fix(r.minimum)} t asked`], ["Investment", fix(r.capex), `million ${cur}`],
      ["Hours below full output", fix(r.below), "", `in ${fix(r.periods)} ${r.periods === 1 ? "period" : "periods"}`], ["Power not used", fix(100 * r.curtailed / r.power, 1), "%", `of ${sig(r.power, 3)} TWh from wind and sun`]]);
    $("n2").textContent = `${set.note}, in ${cur} per tonne`;
    $("lg").innerHTML = `<li><i style="--c:var(--s1)"></i>Cost of the plant found</li><li><i style="--c:var(--axis)"></i>No plant can cost less</li>`;
    $("t1").innerHTML = table("Cost of ammonia per tonne for every run, and the cost that no plant can go below", ["Days below full output", ...sets.flatMap(s => [`${esc(s.note)}, ${money(s)}`, "lower bound"])], days.map((x, i) => [x, ...sets.flatMap(s => [fix(run(s, i).cost, 1), fix(run(s, i).bound, 1)])]));
    const per = r.parts.map(v => 1e6 * v / r.ammonia), total = per.reduce((a, b) => a + b, 0);
    $("n3").textContent = `${cur} per tonne, yearly cost of each part divided by the ammonia made`;
    $("bar").setAttribute("aria-label", `Stacked bar: ${per.map((v, i) => `${PART[i]} ${fix(v)}`).join(", ")} ${cur} per tonne`);
    $("bar").innerHTML = per.map((v, i) => `<i style="--c:${COLOUR(i)};flex:${v} 0 0" title="${PART[i]}: ${fix(v)} ${cur} per tonne"></i>`).join("");
    $("t2").innerHTML = table("Cost per tonne of ammonia by part of the plant", ["Part", `${cur} per tonne`, "Share"], [...per.map((v, i) => [`<i class="sw" style="--c:${COLOUR(i)}"></i>${PART[i]}`, fix(v, 1), fix(100 * v / total, 1) + "%"]), ["Sum", fix(total, 1), "100%"]], "pl-parts", true);
    writeState({c: set.id === sets[0].id ? "" : set.id, d: d === 30 ? "" : d});
  }
  const chart1 = ({small}) => {
    const runs = days.map((_, i) => run(set, i)), lo = Math.min(...runs.map(r => r.bound)), hi = Math.max(...runs.map(r => r.cost)), step = hi - lo > 300 ? 100 : 50, min = Math.floor(lo / step) * step, max = Math.ceil(hi / step) * step;
    return {H: small ? 300 : 330, left: small ? 48 : 56, X: {min: 0, max: 90, ticks: [0, 15, 30, 45, 60, 75, 90], name: "Days below full output", show: v => fix(v)},
      Y: {min, max, ticks: Array.from({length: Math.round((max - min) / step) + 1}, (_, i) => min + i * step), name: `Cost (${money(set)} per tonne)`, show: v => fix(v)}, now: days[at], xs: days, head: i => `${days[i]} days below full output`,
      series: [{name: "bound", c: "var(--axis)", d: runs.map((r, i) => [days[i], r.bound])}, {name: "cost", c: "var(--s1)", d: runs.map((r, i) => [days[i], r.cost])}],
      dots: [...runs.map((r, i) => [days[i], r.bound, "var(--axis)"]), ...runs.map((r, i) => [days[i], r.cost, "var(--s1)"])],
      at: i => [["cost of the plant found", fix(runs[i].cost, 1), "var(--s1)", runs[i].cost], ["no plant can cost less", fix(runs[i].bound, 1), "var(--axis)", runs[i].bound]]};
  };
  const draw1 = chart($("c1"), "Line chart: cost of ammonia per tonne against the days below full output, with the lower bound", chart1, x => { at = days.indexOf(x); iD.value = at; update(); });

  /* the year in four panels over the same days: power, ammonia, hydrogen in the tank, charge of the battery */
  function yearChart(box) {
    box.innerHTML = '<svg class="lc-svg" role="img" tabindex="0" aria-label="Four charts over the 365 days of 2018: power from wind and sun and power used by the electrolyzers, ammonia made, hydrogen in the tank, and charge of the battery"></svg><div class="b-tt" hidden></div>';
    const svg = box.firstChild, tt = box.lastChild; let g, hot = null, over;
    function draw() {
      const W = Math.round(box.clientWidth); if (W < 160 || !Y) return;
      const small = W < 520, x0 = small ? 44 : 54, x1 = W - 8, ph = small ? 92 : 108, gap = 44, sx = d => x0 + (d + 0.5) / 365 * (x1 - x0), r = run();
      const P = [
        {name: "Power per day (GWh)", top: Math.max(...Y.wind.map((v, i) => v + Y.solar[i])) / 1000, draw: (sy, G) => { const up = Y.wind.map((v, i) => (v + Y.solar[i]) / 1000), w = Y.wind.map(v => v / 1000);
          G.append(S("path", {d: area(w.map((v, i) => [sx(i), sy(v)]), sy(0)), style: "fill:var(--s1)"}), S("path", {d: band(up.map((v, i) => [sx(i), sy(v)]), w.map((v, i) => [sx(i), sy(v)])), style: "fill:var(--s2)"}),
            S("path", {class: "ln thin", style: "stroke:var(--ink)", d: "M" + Y.electrolyzer.map((v, i) => sx(i).toFixed(1) + "," + sy(v / 1000).toFixed(1)).join("L")})); }},
        {name: "Ammonia per day (t)", top: 1500, draw: (sy, G) => G.append(S("path", {d: steps(Y.ammonia.map((v, i) => [sx(i), sy(v)]), sy(0), (x1 - x0) / 365), style: "fill:var(--ink);opacity:.82"}))},
        {name: "Hydrogen in the tank (t)", top: r.sizes[4], draw: (sy, G) => G.append(S("path", {d: band(Y.tank.map((v, i) => [sx(i), sy(v[1])]), Y.tank.map((v, i) => [sx(i), sy(v[0])])), style: "fill:var(--s5)"}))},
        {name: "Charge of the battery (MWh)", top: r.sizes[3], draw: (sy, G) => G.append(S("path", {d: band(Y.battery.map((v, i) => [sx(i), sy(v[1])]), Y.battery.map((v, i) => [sx(i), sy(v[0])])), style: "fill:var(--s4)"}))}];
      const H = P.length * (ph + gap) + 8; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
      const grid = S("g", {class: "gr"}), marks = S("g"); g = {W, H, x0, x1, sx, rows: []};
      P.forEach((p, k) => {
        const y1 = k * (ph + gap) + 24, y0 = y1 + ph, nice = niceTop(p.top), sy = v => y0 - v / nice * ph; g.rows.push({y0, y1});
        for (const v of [0, nice / 2, nice]) grid.append(S("line", {x1: x0, x2: x1, y1: sy(v), y2: sy(v), class: v ? null : "ax"}), S("text", {x: x0 - 8, y: sy(v), dy: ".32em", "text-anchor": "end"}, sig(v, 3)));
        grid.append(S("text", {class: "at", x: 0, y: y1 - 10}, p.name));
        START.slice(0, 12).forEach((d, m) => grid.append(S("line", {x1: sx(d - 0.5), x2: sx(d - 0.5), y1: y0, y2: y0 + 4}), ...(k === P.length - 1 || !small ? [S("text", {x: sx(d + 14), y: y0 + 17, "text-anchor": "middle"}, small ? MONTH[m][0] : MONTH[m])] : [])));
        p.draw(sy, marks);
      });
      over = S("g", {class: "hov", visibility: "hidden"}); svg.replaceChildren(grid, marks, over); if (hot != null) point(hot);
    }
    const off = () => { hot = null; tt.hidden = true; over?.setAttribute("visibility", "hidden"); };
    function point(d) {
      hot = d; const x = g.sx(d); over.replaceChildren(...g.rows.map(r => S("line", {x1: x, x2: x, y1: r.y1, y2: r.y0}))); over.setAttribute("visibility", "visible");
      const row = (c, b, t) => `<div class="r"><i style="--c:${c}"></i><b>${b}</b><span>${t}</span></div>`;
      tt.innerHTML = `<p class="x">${date(d)}</p>${row("var(--s1)", sig(Y.wind[d] / 1000, 3) + " GWh", "wind")}${row("var(--s2)", sig(Y.solar[d] / 1000, 3) + " GWh", "sun")}${row("var(--ink)", sig(Y.electrolyzer[d] / 1000, 3) + " GWh", "used by the electrolyzers")}${Y.curtailed[d] ? row("var(--axis)", sig(Y.curtailed[d] / 1000, 3) + " GWh", "not used") : ""}${row("var(--ink)", fix(Y.ammonia[d]) + " t", "ammonia")}${row("var(--s5)", `${fix(Y.tank[d][0])}–${fix(Y.tank[d][1])} t`, "hydrogen in the tank")}${row("var(--s4)", `${fix(Y.battery[d][0])}–${fix(Y.battery[d][1])} MWh`, "in the battery")}`;
      tt.hidden = false; tt.style.left = "0px"; const k = svg.getBoundingClientRect().width / g.W, w = tt.offsetWidth, X = x * k;
      tt.style.left = Math.max(4, X + 16 + w <= box.clientWidth - 4 ? X + 16 : X - 16 - w) + "px"; tt.style.top = "28px";
    }
    const where = ev => { const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * g.W; return x < g.x0 - 10 || x > g.x1 + 10 ? null : Math.max(0, Math.min(364, Math.floor((x - g.x0) / (g.x1 - g.x0) * 365))); };
    const near = ev => { if (!g) return; const d = where(ev); d == null ? off() : d !== hot && point(d); };
    svg.addEventListener("pointermove", near); svg.addEventListener("pointerdown", near); svg.addEventListener("pointerleave", ev => { if (ev.pointerType === "mouse") off(); }); svg.addEventListener("blur", off);
    svg.addEventListener("keydown", ev => { if (!g) return; const i = hot ?? 0, d = hot == null ? 0 : 1, to = {ArrowRight: i + d, ArrowLeft: i - d, PageDown: i + 30, PageUp: i - 30, Home: 0, End: 364}[ev.key]; if (to != null) { ev.preventDefault(); point(Math.max(0, Math.min(364, to))); } else if (ev.key === "Escape") off(); });
    let w = box.clientWidth; new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; off(); draw(); } }).observe(box);
    return () => { off(); draw(); };
  }
  const niceTop = v => { const m = 10 ** Math.floor(Math.log10(v)), f = v / m; return (f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 6 ? 6 : f <= 8 ? 8 : 10) * m; };
  const line = pts => pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L");
  const area = (pts, base) => `M${pts[0][0].toFixed(1)},${base}L${line(pts)}L${pts.at(-1)[0].toFixed(1)},${base}Z`;
  const band = (up, low) => `M${line(up)}L${line([...low].reverse())}Z`;
  const steps = (pts, base, w) => pts.map(([x, y]) => `M${(x - w / 2).toFixed(2)},${base}V${y.toFixed(1)}h${w.toFixed(2)}V${base}Z`).join("");
  drawYear = yearChart($("yr"));

  async function showYear() {
    const s = set, d = days[at]; $("n4").textContent = "loading";
    try { const y = await year(s, d); if (s !== set || d !== days[at]) return; Y = y; } catch { $("n4").textContent = "the year of this run could not be loaded"; return; }
    $("n4").textContent = `${set.note}, ${d} days below full output, weather of 2018. Tank and battery: from the lowest to the highest level of each day.`;
    $("lg2").innerHTML = `<li><i style="--c:var(--s1)"></i>Wind</li><li><i style="--c:var(--s2)"></i>Sun</li><li><i style="--c:var(--ink)"></i>Used by the electrolyzers</li>`;
    drawYear();
    const sum = (a, m) => a.slice(START[m], START[m + 1]).reduce((t, v) => t + v, 0);
    $("t3").innerHTML = table(`The year of the run by month`, ["Month", "Wind (GWh)", "Sun (GWh)", "Electrolyzers (GWh)", "Not used (GWh)", "Ammonia (t)", "Days below 1,500 t"],
      [...MONTH.map((n, m) => [n, fix(sum(Y.wind, m) / 1000), fix(sum(Y.solar, m) / 1000), fix(sum(Y.electrolyzer, m) / 1000), fix(sum(Y.curtailed, m) / 1000), fix(sum(Y.ammonia, m)), Y.ammonia.slice(START[m], START[m + 1]).filter(v => v < 1500).length]),
        ["Year", ...["wind", "solar", "electrolyzer", "curtailed"].map(k => fix(Y[k].reduce((t, v) => t + v, 0) / 1000)), fix(Y.ammonia.reduce((t, v) => t + v, 0)), Y.ammonia.filter(v => v < 1500).length]]);
  }
  function update() { figures(); draw1(); showYear(); }
  el.querySelector("form").addEventListener("submit", ev => ev.preventDefault());
  el.querySelector("form").addEventListener("input", () => { set = sets.find(s => s.id === el.querySelector("[name=pl-c]:checked").value); at = +iD.value; update(); });
  copyLink($("link"));
  download($("csv"), () => `ammonia-plant-${set.id}-${days[at]}-days.csv`, () => ({head: ["date", "wind (MWh)", "sun (MWh)", "electrolyzers (MWh)", "not used (MWh)", "ammonia (t)", "tank lowest (t)", "tank highest (t)", "battery lowest (MWh)", "battery highest (MWh)"],
    rows: Y ? Y.wind.map((_, d) => [date(d), Y.wind[d], Y.solar[d], Y.electrolyzer[d], Y.curtailed[d], Y.ammonia[d], ...Y.tank[d], ...Y.battery[d]]) : []}));
  figures(); showYear();
}
