// A field on a rectangle drawn as a map of colours, for the two transport tools: the values at the nodes of a regular mesh
// become one hue from light to dark (on a dark page from dark to light), the lowest value next to the colour of the page.
// Over the map lies a grid of zones (the blocks of a chip, the parts of a surface) that can be pointed at, reached with the
// arrow keys and, if the tool allows it, switched.
import {S} from "./ui.js";

const gamma = x => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
// a colour given by lightness, chroma and hue (OKLCH) as red, green and blue from 0 to 255
function colour(L, C, h) {
  const a = C * Math.cos(h * Math.PI / 180), b = C * Math.sin(h * Math.PI / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map(x => Math.round(255 * gamma(Math.max(0, Math.min(1, x)))));
}
const STOPS = {light: [[0.972, 0.014, 78], [0.89, 0.07, 72], [0.79, 0.135, 60], [0.67, 0.185, 46], [0.55, 0.195, 36], [0.42, 0.16, 30]],
  dark: [[0.235, 0.018, 45], [0.36, 0.085, 36], [0.5, 0.15, 38], [0.65, 0.18, 48], [0.79, 0.16, 66], [0.93, 0.1, 92]]};
export const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
// 256 colours of the ramp, as bytes red, green, blue
export function ramp(dark) {
  const st = STOPS[dark ? "dark" : "light"], out = new Uint8Array(768);
  for (let i = 0; i < 256; i++) {
    const x = i / 255 * (st.length - 1), k = Math.min(st.length - 2, Math.floor(x)), f = x - k, c = colour(...st[k].map((v, j) => v + f * (st[k + 1][j] - v)));
    out.set(c, 3 * i);
  }
  return out;
}

/* box: an empty element. o: {label, cols, rows, ratio: width over height, tip(zone): HTML of the note for a zone, toggle(zone) or null, keys: text for screen readers}.
   Returns draw({nx, ny, u, lo, hi, on: marks of the zones or null, cut: height of a line as a share from the lower edge or null,
   cutx: place of an upright line as a share from the left edge or null, lid: for every column 1 if the upper edge is open there
   and 0 if it is covered (a bar is drawn over the covered parts) or null, front: pieces of a line [x1, y1, x2, y2] in shares of
   the rectangle, x from the left and y from the lower edge, or null, ends: [text, text]}). */
export function fieldMap(box, o) {
  box.innerHTML = `<div class="hm" style="aspect-ratio:${o.ratio}"><canvas aria-hidden="true"></canvas><svg class="hm-s" viewBox="0 0 ${1000 * o.ratio} 1000" preserveAspectRatio="none" tabindex="0" role="group"></svg><div class="b-tt" hidden></div></div>
<div class="hm-leg" dir="ltr" aria-hidden="true"><span></span><i></i><span></span></div><p class="vh" aria-live="polite"></p>`;
  const frame = box.firstChild, cv = frame.firstChild, svg = cv.nextSibling, tt = svg.nextSibling, leg = box.querySelector(".hm-leg"), live = box.lastChild;
  const small = document.createElement("canvas"), W = 1000 * o.ratio, cw = W / o.cols, ch = 1000 / o.rows;
  svg.setAttribute("aria-label", o.label + ". " + o.keys);
  let F = null, hot = null, colours = null, wasDark = null;
  function paint() {
    if (!F) return;
    const dark = isDark(); if (dark !== wasDark) { colours = ramp(dark); wasDark = dark; leg.children[1].style.background = `linear-gradient(90deg,${Array.from({length: 9}, (_, i) => { const k = 3 * Math.round(i * 255 / 8); return `rgb(${colours[k]},${colours[k + 1]},${colours[k + 2]})`; }).join(",")})`; }
    const {nx, ny, u, lo, hi} = F, w = nx + 1, h = ny + 1, span = hi - lo || 1;
    small.width = w; small.height = h;
    const c2 = small.getContext("2d"), img = c2.createImageData(w, h), d = img.data;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const k = 3 * Math.max(0, Math.min(255, Math.round(255 * (u[j * w + i] - lo) / span))), p = 4 * ((ny - j) * w + i);
      d[p] = colours[k]; d[p + 1] = colours[k + 1]; d[p + 2] = colours[k + 2]; d[p + 3] = 255;
    }
    c2.putImageData(img, 0, 0);
    const px = Math.min(2, devicePixelRatio || 1), cwid = Math.max(1, Math.round(frame.clientWidth * px)), chei = Math.max(1, Math.round(frame.clientHeight * px));
    if (cv.width !== cwid || cv.height !== chei) { cv.width = cwid; cv.height = chei; }
    const c = cv.getContext("2d"); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high";
    c.drawImage(small, 0.5, 0.5, nx, ny, 0, 0, cwid, chei);       // from the middle of the first to the middle of the last node
    leg.firstChild.textContent = F.ends[0]; leg.lastChild.textContent = F.ends[1];
  }
  function marks() {
    if (!F) return;
    const g = S("g", {class: "gr"});
    for (let c = 1; c < o.cols; c++) g.append(S("line", {x1: c * cw, x2: c * cw, y1: 0, y2: 1000}));
    for (let r = 1; r < o.rows; r++) g.append(S("line", {x1: 0, x2: W, y1: r * ch, y2: r * ch}));
    const dots = S("g", {class: "on"});
    if (F.on) for (let z = 0; z < o.cols * o.rows; z++) if (F.on[z]) dots.append(S("circle", {cx: (z % o.cols + 0.5) * cw, cy: (o.rows - 1 - Math.floor(z / o.cols) + 0.5) * ch, r: 16}));
    const cut = F.cut == null ? "" : S("line", {class: "cut", x1: 0, x2: W, y1: 1000 * (1 - F.cut), y2: 1000 * (1 - F.cut)});
    const cutx = F.cutx == null ? "" : S("line", {class: "cut", x1: W * F.cutx, x2: W * F.cutx, y1: 0, y2: 1000});
    const lid = S("g", {class: "lid"});
    if (F.lid) for (let c = 0; c < o.cols; c++) if (!F.lid[c]) lid.append(S("rect", {x: c * cw, y: 0, width: cw, height: 30}));
    const at = hot == null ? "" : S("rect", {class: "at", x: (hot % o.cols) * cw, y: (o.rows - 1 - Math.floor(hot / o.cols)) * ch, width: cw, height: ch});
    const d = F.front && F.front.length ? F.front.map(p => `M${(W * p[0]).toFixed(1)},${(1000 * (1 - p[1])).toFixed(1)}L${(W * p[2]).toFixed(1)},${(1000 * (1 - p[3])).toFixed(1)}`).join("") : null;
    const fr = d ? S("g", {class: "fr"}, S("path", {class: "u", d}), S("path", {d})) : "";
    svg.replaceChildren(g, dots, fr, cut, cutx, lid, at);
  }
  const off = () => { hot = null; tt.hidden = true; marks(); };
  function point(z, say) {
    hot = z; marks();
    tt.innerHTML = o.tip(z); tt.hidden = false; tt.style.left = "0px";
    const r = frame.getBoundingClientRect(), x = (z % o.cols + 0.5) / o.cols * r.width, y = (o.rows - 1 - Math.floor(z / o.cols) + 0.5) / o.rows * r.height, w = tt.offsetWidth, h = tt.offsetHeight;
    tt.style.left = Math.max(4, Math.min(r.width - w - 4, x + 18 + w <= r.width ? x + 18 : x - 18 - w)) + "px"; tt.style.top = Math.max(4, Math.min(r.height - h - 4, y - h / 2)) + "px";
    if (say) live.textContent = tt.textContent;
  }
  const zone = ev => { const r = svg.getBoundingClientRect(), c = Math.floor((ev.clientX - r.left) / r.width * o.cols), q = Math.floor((ev.clientY - r.top) / r.height * o.rows); return c < 0 || c >= o.cols || q < 0 || q >= o.rows ? null : (o.rows - 1 - q) * o.cols + c; };
  svg.addEventListener("pointermove", ev => { const z = zone(ev); z == null ? off() : z !== hot && point(z); });
  svg.addEventListener("pointerleave", ev => { if (ev.pointerType === "mouse") off(); });
  svg.addEventListener("blur", off);
  svg.addEventListener("click", ev => { const z = zone(ev); if (z == null) return; if (o.toggle) o.toggle(z); point(z); });
  svg.addEventListener("keydown", ev => {
    const z = hot ?? Math.floor(o.rows / 2) * o.cols + Math.floor(o.cols / 2), c = z % o.cols, r = Math.floor(z / o.cols);
    const to = {ArrowRight: [c + 1, r], ArrowLeft: [c - 1, r], ArrowUp: [c, r + 1], ArrowDown: [c, r - 1]}[ev.key];
    if (to) { ev.preventDefault(); point(Math.max(0, Math.min(o.rows - 1, to[1])) * o.cols + Math.max(0, Math.min(o.cols - 1, hot == null ? c : to[0])), true); }
    else if ((ev.key === "Enter" || ev.key === " ") && hot != null && o.toggle) { ev.preventDefault(); o.toggle(hot); point(hot, true); }
    else if (ev.key === "Escape") off();
  });
  new ResizeObserver(paint).observe(frame);
  addEventListener("themechange", paint);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint);
  return f => { F = f; paint(); marks(); if (hot != null && !tt.hidden) tt.innerHTML = o.tip(hot); };
}
