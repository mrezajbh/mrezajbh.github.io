// What the tool pages share: numbers as text, form fields, a line chart with a guide, a tooltip and a table, the chart of a year
// in panels, the link that keeps the inputs, and the download of a table. No model lives here.
const NS = "http://www.w3.org/2000/svg";
export const S = (t, a = {}, ...k) => { const x = document.createElementNS(NS, t); for (const n in a) if (a[n] != null) x.setAttribute(n, a[n]); x.append(...k); return x; };
export const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
export const minus = s => String(s).replace(/-/g, "−");
const UP = {"-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹"};
const DOWN = "₀₁₂₃₄₅₆₇₈₉";
export const fix = (v, n = 0) => (Number.isFinite(v) ? minus(v.toLocaleString("en-US", {minimumFractionDigits: n, maximumFractionDigits: n})) : "–");
// n significant digits; very small and very large numbers as a power of ten
export function sig(v, n = 3) {
  if (!Number.isFinite(v)) return "–";
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a < 1e-4 || a >= 1e9) { let e = Math.floor(Math.log10(a)), m = (v / 10 ** e).toFixed(n - 1); if (Math.abs(+m) >= 10) { e++; m = (v / 10 ** e).toFixed(n - 1); } return minus(m) + " · 10" + [...String(e)].map(c => UP[c]).join(""); }
  return minus((+v.toPrecision(n)).toLocaleString("en-US", {maximumFractionDigits: Math.max(0, Math.min(8, n - 1 - Math.floor(Math.log10(a))))}));
}
// chemical formulas: "CO2" as text with low numbers, for charts (chem) and for HTML (chemH)
export const chem = s => s.replace("C(gr)", "C (graphite)").replace(/([A-Za-z)])(\d)/g, (_, a, d) => a + DOWN[d]);
export const chemH = s => esc(s.replace("C(gr)", "C (graphite)")).replace(/([A-Za-z)])(\d)/g, "$1<sub>$2</sub>");

/* ---------- form fields ---------- */
export const slider = (id, label, o) => `<div class="b-f"><label for="${id}">${label}</label><output class="b-val" for="${id}"></output><input type="range" id="${id}" min="${o.min}" max="${o.max}" step="${o.step}" value="${o.at}"></div>`;
export function setSlider(input, html) {
  input.style.setProperty("--p", 100 * (input.value - input.min) / (input.max - input.min) + "%");
  const out = input.previousElementSibling; out.innerHTML = html; input.setAttribute("aria-valuetext", out.textContent);
}
export const select = (id, label, groups, at) => `<div class="tl-f"><label for="${id}">${label}</label><select id="${id}">${groups.map(([g, items]) => `<optgroup label="${esc(g)}">${items.map(([v, n]) => `<option value="${v}"${v === at ? " selected" : ""}>${esc(n)}</option>`).join("")}</optgroup>`).join("")}</select></div>`;
export const choice = (name, label, items, at) => `<fieldset class="tl-f"><legend>${label}</legend><div class="b-seg tl-seg">${items.map(([v, n]) => `<input type="radio" name="${name}" id="${name}-${v}" value="${v}"${v === at ? " checked" : ""}><label for="${name}-${v}">${n}</label>`).join("")}</div></fieldset>`;
export const tiles = list => list.map(([name, value, unit, note]) => `<div><dt>${name}</dt><dd>${value}${unit ? `<small> ${unit}</small>` : ""}</dd>${note ? `<dd class="n">${note}</dd>` : ""}</div>`).join("");

/* ---------- the inputs in the address of the page ---------- */
export const readState = () => Object.fromEntries(new URLSearchParams(location.search));
// The address is written when the inputs have rested for a moment: Safari refuses more than 100 changes of the address in 30 seconds, and a slider makes more than that.
let pending = null, timer = 0;
function flush() {
  clearTimeout(timer); timer = 0; if (pending == null) return;
  const s = pending; pending = null;
  try { history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash); } catch {}
}
if (typeof window !== "undefined") window.addEventListener("pagehide", flush);   // the tests load this file without a window
export function writeState(o) {
  const q = new URLSearchParams(); for (const [k, v] of Object.entries(o)) if (v !== "" && v != null) q.set(k, v);
  pending = q.toString(); clearTimeout(timer); timer = setTimeout(flush, 300);
}
export function copyLink(button) {
  button.addEventListener("click", async () => {
    const said = button.textContent; flush();
    try { await navigator.clipboard.writeText(location.href); button.textContent = "Link copied"; } catch { button.textContent = "Copy the address of this page"; }
    setTimeout(() => { button.textContent = said; }, 2400);
  });
}

/* ---------- a table under a chart, and its download ---------- */
// a table whose title already stands above it keeps its caption for screen readers only (hide = true)
export function table(caption, head, rows, cls = "", hide = false) {
  return `<table${cls ? ` class="${cls}"` : ""}><caption${hide ? ' class="vh"' : ""}>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
// A table that is wider or longer than its box scrolls inside it. The box then takes the keyboard focus and carries the
// name of its table, and it shades the side behind which columns wait (data-more: "l", "r" or "lr").
export function wideTables(root) {
  const seen = new WeakSet();
  const look = box => {
    const more = box.scrollWidth - box.clientWidth, down = box.scrollHeight - box.clientHeight;
    if (more > 1 || down > 1) {
      const name = box.querySelector("caption")?.textContent.trim();
      box.tabIndex = 0;
      box.setAttribute("role", "region");
      if (name) box.setAttribute("aria-label", name);
    } else if (box.hasAttribute("tabindex")) for (const a of ["tabindex", "role", "aria-label"]) box.removeAttribute(a);
    const side = more > 1 ? (box.scrollLeft > 1 ? "l" : "") + (box.scrollLeft < more - 1 ? "r" : "") : "";
    if (side) box.dataset.more = side; else box.removeAttribute("data-more");
  };
  let due = 0;
  const all = () => {
    due ||= requestAnimationFrame(() => {
      due = 0;
      for (const box of root.querySelectorAll(".tw")) {
        if (!seen.has(box)) { seen.add(box); box.addEventListener("scroll", () => look(box), {passive: true}); }
        look(box);
      }
    });
  };
  if (typeof ResizeObserver === "function") new ResizeObserver(all).observe(root);
  new MutationObserver(all).observe(root, {childList: true, subtree: true});
  addEventListener("resize", all);
  all();
}
export function download(button, name, make) {
  button.addEventListener("click", () => {
    const {head, rows} = make(), cell = c => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c);
    const url = URL.createObjectURL(new Blob([[head, ...rows].map(r => r.map(cell).join(",")).join("\n") + "\n"], {type: "text/csv"}));
    const a = Object.assign(document.createElement("a"), {href: url, download: name()}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

/* ---------- a chart of lines over one axis ----------
 make({W, small}) returns {H, X and Y: {min, max, ticks, name, show(v), log}, series: [{name, c: colour, d: [[x, y]], dash, thin}], dots: [[x, y, colour]],
 xs: the places the pointer stops at, at(i): [[name, value as text, colour, y]] for the tooltip and the marks on the guide,
 head(i): first line of the tooltip, now: x of the choice, bands: [[from, to]]}. pick(x) is called when a place is chosen.
 Lines that lie on each other at every point, to less than a pixel, would hide each other: they are drawn as one striped line,
 each stripe in the colour of its line, and a note under the chart names them. */
// tells the page that a chart is new, so that the site's script can draw it in from the left when it first comes into view
const newChart = box => box.dispatchEvent(new CustomEvent("chart:new", {bubbles: true}));
const STRIPE = 8;                                        // length of a stripe in pixels
export function chart(box, label, make, pick) {
  box.innerHTML = `<svg class="lc-svg" role="img" tabindex="0" aria-label="${esc(label)}"></svg><div class="b-tt" hidden></div><p class="lc-same" hidden></p>`;
  newChart(box);
  const svg = box.firstChild, tt = svg.nextSibling, note = box.lastChild, id = box.id; let P, q, hot = null, over;
  const pos = (a, v) => (a.log ? Math.log(v / a.min) / Math.log(a.max / a.min) : (v - a.min) / (a.max - a.min));
  function draw() {
    const W = Math.round(box.clientWidth); if (W < 160) return;
    const small = W < 460; P = make({W, small});
    const {X, Y, H} = P, x0 = P.left ?? (small ? 44 : 52), x1 = W - (P.right ?? 14), y1 = 30, y0 = H - 44;
    const sx = v => x0 + pos(X, v) * (x1 - x0), sy = v => y0 - Math.max(-0.02, Math.min(1.02, pos(Y, v))) * (y0 - y1), show = (a, v) => (a.show ? a.show(v) : sig(v));
    q = {W, H, x0, x1, y0, y1, sx, sy}; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    const g = S("g", {class: "gr"}), D = S("g", {"clip-path": `url(#${id}-c)`});
    for (const [a, b] of P.bands || []) g.append(S("rect", {class: "bd", x: sx(a), y: y1, width: sx(b) - sx(a), height: y0 - y1}));
    for (const v of Y.ticks) g.append(S("line", {x1: x0, x2: x1, y1: sy(v), y2: sy(v), class: v === Y.min ? "ax" : null}), S("text", {x: x0 - 9, y: sy(v), dy: ".32em", "text-anchor": "end"}, show(Y, v)));
    for (const v of X.ticks) g.append(S("line", {x1: sx(v), x2: sx(v), y1: y0, y2: y0 + 5}), S("text", {x: sx(v), y: y0 + 19, "text-anchor": v === X.max ? "end" : v === X.min ? "start" : "middle"}, show(X, v)));
    if (!Y.ticks.includes(Y.min)) g.append(S("line", {x1: x0, x2: x1, y1: y0, y2: y0, class: "ax"}));
    g.append(S("text", {class: "at", x: 0, y: 14}, Y.name), S("text", {class: "at", x: (x0 + x1) / 2, y: H - 4, "text-anchor": "middle"}, X.name));
    const lines = P.series.map(s => ({s, pts: s.d.filter(p => Number.isFinite(p[1]) && (!Y.log || p[1] > 0)).map(([x, y]) => [sx(x), sy(y)])}));
    const on = (a, b) => a.pts.length === b.pts.length && a.pts.every((p, i) => Math.abs(p[0] - b.pts[i][0]) < 0.5 && Math.abs(p[1] - b.pts[i][1]) < 0.75), groups = [];
    for (const l of lines) if (!l.s.dash && l.pts.length > 1) { const g = groups.find(g => on(g[0], l)); g ? g.push(l) : groups.push([l]); }
    const same = groups.filter(g => g.length > 1);
    // a dashed line is meant to lie on another line; it becomes a stripe only where it lies on lines that are striped already
    for (const l of lines) if (l.s.dash && l.pts.length > 1) same.find(g => on(g[0], l))?.push(l);
    for (const g of same) g.forEach((l, j) => { l.stripe = `${STRIPE} ${(g.length - 1) * STRIPE}`; l.shift = -j * STRIPE; });
    for (const {s, pts, stripe, shift} of lines) {
      if (pts.length > 1) D.append(S("path", {class: "ln" + (s.thin ? " thin" : "") + (stripe ? " str" : ""), style: `stroke:${s.c}`, "stroke-dasharray": stripe || s.dash, "stroke-dashoffset": stripe ? shift : null, d: "M" + pts.map(([x, y]) => x.toFixed(1) + "," + y.toFixed(1)).join("L")}));
      else for (const [x, y] of pts) D.append(S("circle", {cx: x, cy: y, r: 3.5, style: `fill:${s.c}`}));
    }
    note.textContent = same.map(g => g.map(l => l.s.name)).map(n => `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]} lie on each other in this chart and are drawn as one striped line.`).join(" "); note.hidden = !same.length;
    // a dot is [x, y, colour]; a fourth entry that is true draws it open, for a series that is told apart by its dashes
    for (const [x, y, c, open] of P.dots || []) D.append(S("circle", {class: open ? "dot open" : "dot", cx: sx(x).toFixed(1), cy: sy(y).toFixed(1), r: open ? 3.5 : 4.5, style: open ? `stroke:${c}` : `fill:${c}`}));
    const now = S("g", {class: "now"});
    if (P.now != null) now.append(S("line", {x1: sx(P.now), x2: sx(P.now), y1, y2: y0}));
    over = S("g", {class: "hov", visibility: "hidden"});
    svg.replaceChildren(S("clipPath", {id: id + "-c"}, S("rect", {x: x0 - 3, y: y1 - 6, width: x1 - x0 + 6, height: y0 - y1 + 9})), g, D, now, over);
    if (hot != null) point(Math.min(hot, P.xs.length - 1));
  }
  const off = () => { hot = null; tt.hidden = true; over?.setAttribute("visibility", "hidden"); };
  function point(i) {
    hot = i; const x = q.sx(P.xs[i]), rows = P.at(i).filter(r => r[1] != null);
    over.replaceChildren(S("line", {x1: x, x2: x, y1: q.y1, y2: q.y0}), ...rows.filter(r => Number.isFinite(r[3]) && r[3] >= P.Y.min && r[3] <= P.Y.max).map(r => S("circle", {cx: x, cy: q.sy(r[3]), r: 4.5, style: `fill:${r[2]}`})));
    over.setAttribute("visibility", "visible");
    tt.innerHTML = `<p class="x">${P.head(i)}</p>` + rows.map(([n, v, c, , mark]) => `<div class="r"><i${mark ? ` class="${mark}"` : ""} style="--c:${c}"></i><b>${v}</b><span>${n}</span></div>`).join("");
    tt.hidden = false; tt.style.left = "0px";
    const k = svg.getBoundingClientRect().width / q.W, w = tt.offsetWidth, h = tt.offsetHeight, X = x * k, ys = rows.map(r => r[3]).filter(Number.isFinite), Y = ys.length ? q.sy(Math.max(...ys)) * k : q.y1;
    tt.style.left = Math.max(4, X + 16 + w <= box.clientWidth - 4 ? X + 16 : X - 16 - w) + "px"; tt.style.top = Math.max(4, Math.min(box.clientHeight - h - 4, Y - h / 2)) + "px";
  }
  const where = ev => { const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * q.W, y = (ev.clientY - r.top) / r.height * q.H; if (x < q.x0 - 12 || x > q.x1 + 12 || y < q.y1 - 12 || y > q.y0 + 30) return null; let b = 0; P.xs.forEach((v, i) => { if (Math.abs(q.sx(v) - x) < Math.abs(q.sx(P.xs[b]) - x)) b = i; }); return b; };
  const near = ev => { const i = where(ev); i == null ? off() : i !== hot && point(i); };
  svg.addEventListener("pointermove", near); svg.addEventListener("pointerdown", near);
  svg.addEventListener("pointerleave", ev => { if (ev.pointerType === "mouse") off(); }); svg.addEventListener("blur", off);
  if (pick) { svg.classList.add("pick"); svg.addEventListener("click", ev => { const i = where(ev); if (i != null) pick(P.xs[i]); }); }
  svg.addEventListener("keydown", ev => {
    const n = P.xs.length - 1, start = P.now == null ? 0 : P.xs.reduce((b, v, i) => (Math.abs(v - P.now) < Math.abs(P.xs[b] - P.now) ? i : b), 0), i = hot ?? start, d = hot == null ? 0 : 1;
    const to = {ArrowRight: i + d, ArrowUp: i + d, ArrowLeft: i - d, ArrowDown: i - d, PageDown: i + 10, PageUp: i - 10, Home: 0, End: n}[ev.key];
    if (to != null) { ev.preventDefault(); point(Math.max(0, Math.min(n, to))); } else if (ev.key === "Enter" && hot != null) pick?.(P.xs[hot]); else if (ev.key === "Escape") off();
  });
  draw(); let w = box.clientWidth;
  new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; off(); draw(); } }).observe(box);
  addEventListener("beforeprint", () => { off(); draw(); });
  return draw;
}
/* ---------- a year in panels over the same 365 days ----------
 make({W, small, sx, day}) returns nothing while there is no year to draw, or {panels: [{name, top, draw(sy, G)}], tip(d): [[colour, value as text, name]]}.
 Every panel has its own axis from 0 to a round number at or above top. sx(d) is the middle of day d (0 to 364), day the width of a day,
 and draw adds the marks of its panel to the group G. The pointer and the keys stop at days; the tooltip names the day and the rows of tip. */
export const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365];
export const dayName = (d, year) => { const m = START.findIndex(s => s > d) - 1; return `${d - START[m] + 1} ${MONTH[m]} ${year}`; };
const niceTop = v => { const m = 10 ** Math.floor(Math.log10(v)), f = v / m; return (f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 6 ? 6 : f <= 8 ? 8 : 10) * m; };
// paths of the marks: a line through points, the area under them down to base, the band between two lines, and one bar of width w per point
export const line = pts => pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L");
export const area = (pts, base) => `M${pts[0][0].toFixed(1)},${base}L${line(pts)}L${pts.at(-1)[0].toFixed(1)},${base}Z`;
export const band = (up, low) => `M${line(up)}L${line([...low].reverse())}Z`;
export const steps = (pts, base, w) => pts.map(([x, y]) => `M${(x - w / 2).toFixed(2)},${base}V${y.toFixed(1)}h${w.toFixed(2)}V${base}Z`).join("");
export function yearChart(box, label, year, make) {
  box.innerHTML = `<svg class="lc-svg" role="img" tabindex="0" aria-label="${esc(label)}"></svg><div class="b-tt" hidden></div>`;
  newChart(box);
  const svg = box.firstChild, tt = box.lastChild; let g, P, hot = null, over;
  function draw() {
    const W = Math.round(box.clientWidth); if (W < 160) return;
    const small = W < 520, x0 = small ? 44 : 54, x1 = W - 8, ph = small ? 92 : 108, gap = 44, sx = d => x0 + (d + 0.5) / 365 * (x1 - x0);
    const made = make({W, small, sx, day: (x1 - x0) / 365}); if (!made) return;
    P = made; const n = P.panels.length;
    const H = n * (ph + gap) + 8; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    const grid = S("g", {class: "gr"}), marks = S("g"); g = {W, H, x0, x1, sx, rows: []};
    P.panels.forEach((p, k) => {
      const y1 = k * (ph + gap) + 24, y0 = y1 + ph, nice = niceTop(p.top), sy = v => y0 - v / nice * ph; g.rows.push({y0, y1});
      for (const v of [0, nice / 2, nice]) grid.append(S("line", {x1: x0, x2: x1, y1: sy(v), y2: sy(v), class: v ? null : "ax"}), S("text", {x: x0 - 8, y: sy(v), dy: ".32em", "text-anchor": "end"}, sig(v, 3)));
      grid.append(S("text", {class: "at", x: 0, y: y1 - 10}, p.name));
      START.slice(0, 12).forEach((d, m) => grid.append(S("line", {x1: sx(d - 0.5), x2: sx(d - 0.5), y1: y0, y2: y0 + 4}), ...(k === n - 1 || !small ? [S("text", {x: sx(d + 14), y: y0 + 17, "text-anchor": "middle"}, small ? MONTH[m][0] : MONTH[m])] : [])));
      p.draw(sy, marks);
    });
    over = S("g", {class: "hov", visibility: "hidden"}); svg.replaceChildren(grid, marks, over); if (hot != null) point(hot);
  }
  const off = () => { hot = null; tt.hidden = true; over?.setAttribute("visibility", "hidden"); };
  /* The year can be played: a veil over the days to come is drawn back from the first day to the last, its edge is the pointer,
     and the tooltip names each day as it passes. Nothing is computed for it: every value is the one the pointer shows on that day.
     The browser moves the veil by itself (one animation per chart of the four); the script only changes the tooltip, twelve times
     a second. The button is added only where motion is wanted. */
  const SECS = 30, calm = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion:reduce)") : {matches: true};
  const cap = box.closest("figure")?.querySelector("figcaption"), btn = cap && !calm.matches ? document.createElement("button") : null;
  let play = null;
  const say = () => { if (!btn) return; btn.setAttribute("aria-pressed", !!play); btn.setAttribute("aria-label", play ? "Stop the play of the year" : "Play the year, day by day");
    btn.innerHTML = `<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">${play ? '<path d="M3.5 3.5h9v9h-9z"/>' : '<path d="M4 2.2v11.6L13.5 8z"/>'}</svg>${play ? "Stop" : "Play<i> the year</i>"}`; };
  const stop = () => { if (!play) return; cancelAnimationFrame(play.raf); play.el.remove(); play = null; box.classList.remove("playing"); say(); off(); };
  function start() {
    stop(); if (!g || calm.matches) return;
    const k = svg.getBoundingClientRect().width / g.W, w = (g.x1 - g.x0) * k, from = hot != null && hot < 364 ? hot : 0, el = document.createElement("div"); el.className = "yr-veil";
    const runs = g.rows.map(r => { const c = document.createElement("i"), v = document.createElement("i"); c.style.cssText = `left:${g.x0 * k}px;top:${r.y1 * k}px;width:${w}px;height:${(r.y0 - r.y1) * k}px`; c.append(v); el.append(c);
      return v.animate([{transform: `translateX(${(from / 365 * w).toFixed(2)}px)`}, {transform: `translateX(${w.toFixed(2)}px)`}], {duration: (365 - from) / 365 * SECS * 1000, easing: "linear", fill: "forwards"}); });
    box.insertBefore(el, tt); box.classList.add("playing"); play = {el, raf: 0}; say();
    const step = () => { if (!play) return; const t = runs[0].currentTime ?? 0, d = Math.min(364, Math.floor(from + t / 1000 * 365 / SECS));
      if (runs[0].playState === "finished") { stop(); return; }
      if (d !== hot) point(d); play.raf = requestAnimationFrame(step); };
    step();
  }
  if (btn) {
    btn.type = "button"; btn.className = "yplay"; say(); cap.append(btn);
    btn.addEventListener("click", () => (play ? stop() : start()));
    btn.addEventListener("keydown", ev => { if (ev.key === "Escape") stop(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    new IntersectionObserver(es => { if (!es[es.length - 1].isIntersecting) stop(); }).observe(box);
  }
  function point(d) {
    hot = d; const x = g.sx(d); over.replaceChildren(...g.rows.map(r => S("line", {x1: x, x2: x, y1: r.y1, y2: r.y0}))); over.setAttribute("visibility", "visible");
    tt.innerHTML = `<p class="x">${dayName(d, year)}</p>` + P.tip(d).filter(Boolean).map(([c, b, t]) => `<div class="r"><i style="--c:${c}"></i><b>${b}</b><span>${t}</span></div>`).join("");
    tt.hidden = false; tt.style.left = "0px"; const k = svg.getBoundingClientRect().width / g.W, w = tt.offsetWidth, X = x * k;
    tt.style.left = Math.max(4, X + 16 + w <= box.clientWidth - 4 ? X + 16 : X - 16 - w) + "px"; tt.style.top = "28px";
  }
  const where = ev => { const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * g.W; return x < g.x0 - 10 || x > g.x1 + 10 ? null : Math.max(0, Math.min(364, Math.floor((x - g.x0) / (g.x1 - g.x0) * 365))); };
  const near = ev => { if (!g) return; const d = where(ev); d == null ? off() : d !== hot && point(d); };
  svg.addEventListener("pointermove", ev => { if (!play) near(ev); }); svg.addEventListener("pointerdown", ev => { stop(); near(ev); });
  svg.addEventListener("pointerleave", ev => { if (ev.pointerType === "mouse" && !play) off(); }); svg.addEventListener("blur", () => { if (!play) off(); });
  svg.addEventListener("keydown", ev => { if (!g) return; if (play) { const d = hot; stop(); if (d != null && ev.key !== "Escape") point(d); } const i = hot ?? 0, d = hot == null ? 0 : 1, to = {ArrowRight: i + d, ArrowLeft: i - d, PageDown: i + 30, PageUp: i - 30, Home: 0, End: 364}[ev.key]; if (to != null) { ev.preventDefault(); point(Math.max(0, Math.min(364, to))); } else if (ev.key === "Escape") off(); });
  let w = box.clientWidth; new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; stop(); off(); draw(); } }).observe(box);
  return () => { stop(); off(); draw(); };
}
// round ticks for a linear axis from 0 or min to max
export function ticks(min, max, about = 5) {
  const span = max - min, raw = span / about, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => span / s <= about + 1) || 10 * mag;
  const out = []; for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-9; v += step) out.push(+v.toPrecision(12)); return out;
}
