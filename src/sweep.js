/* A slider that can be played. Its value swings once through the range of the slider: from the value it has up to the highest
   value, down to the lowest and back to where it began. Every value on the way is computed as if the reader had set it by
   hand: the slider gets the value and sends the event that a hand on it sends, so the calculator does not know the difference.
   Nothing is drawn between two values of the slider. "Stop here" ends the play and keeps the value that is shown; a hand on
   the slider takes over. The button is added only where motion is wanted. */

const onGrid = (min, max, step, x) => {   // the value of the slider next to x: on its steps, inside its range
  const s = step > 0 ? step : (max - min) / 200, n = Math.max(1, Math.floor((max - min) / s + 1e-9)), k = Math.round((Math.min(max, Math.max(min, x)) - min) / s);
  const d = (String(s).split(".")[1] || "").length + (String(min).split(".")[1] || "").length;
  return +(min + Math.min(n, Math.max(0, k)) * s).toFixed(Math.min(12, d));
};

/** The value of the slider at the share f (0 to 1) of the play that began at the value `start`: up to max, down to min, back to start. */
export function valueAt(min, max, step, start, f) {
  const a = Math.min(max, Math.max(min, start)), up = max - a, all = 2 * (max - min), s = Math.min(1, Math.max(0, f)) * all;
  return onGrid(min, max, step, s <= up ? a + s : s <= up + (max - min) ? max - (s - up) : min + (s - up - (max - min)));
}

const NS = "http://www.w3.org/2000/svg", TRIANGLE = "M4 2.2v11.6L13.5 8z", SQUARE = "M3.5 3.5h9v9h-9z";
function icon() {   // a triangle before the play, a square while it runs
  const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
  for (const [k, v] of [["viewBox", "0 0 16 16"], ["width", "12"], ["height", "12"], ["fill", "currentColor"], ["aria-hidden", "true"]]) s.setAttribute(k, v);
  s.append(p); return s;
}
const SECONDS = 14, APART = 45;   // length of a play in s; least time between two values in ms

/** The button that plays the slider `input`, or null where the reader asked for less motion.
    from: a function that gives the lowest value of the play, for a slider whose lowest values make no sense with the other inputs. */
export function playable(input, {seconds = SECONDS, from = null} = {}) {
  if (typeof matchMedia !== "function" || matchMedia("(prefers-reduced-motion:reduce)").matches) return null;
  const btn = document.createElement("button"), pic = icon(), txt = document.createElement("span"); btn.type = "button"; btn.className = "sl-play"; btn.append(pic, txt);
  let run = null;
  const say = () => { btn.setAttribute("aria-pressed", String(!!run)); pic.firstChild.setAttribute("d", run ? SQUARE : TRIANGLE); txt.textContent = run ? "Stop here" : "Play the range"; };
  const put = x => { const was = input.value; input.value = String(x); if (input.value !== was) input.dispatchEvent(new Event("input", {bubbles: true})); };
  function stop(back) {
    if (!run) return; cancelAnimationFrame(run.raf); const was = run.was; run = null;
    if (back && input.isConnected) put(was); say();
  }
  function start() {
    const max = +input.max, step = +input.step, low = +input.min, first = from ? +from() : low;
    const min = Number.isFinite(first) && first > low && first < max ? onGrid(low, max, step, first + (step > 0 ? step / 2 : 0)) : low, at = +input.value;
    run = {was: input.value, raf: 0, t0: 0, last: -1e9}; say();
    const tick = now => {
      if (!run) return; if (!input.isConnected) { run = null; return; }   // the form was built again
      if (!run.t0) run.t0 = now; const f = Math.min(1, (now - run.t0) / (seconds * 1000));
      if (f >= 1) { stop(true); return; }
      if (now - run.last >= APART) { run.last = now; put(valueAt(min, max, step, at, f)); }
      run.raf = requestAnimationFrame(tick);
    };
    run.raf = requestAnimationFrame(tick);
  }
  say();
  btn.addEventListener("click", () => (run ? stop(false) : start()));
  btn.addEventListener("keydown", ev => { if (ev.key === "Escape") stop(true); });
  for (const k of ["pointerdown", "keydown"]) input.addEventListener(k, () => stop(false));   // a hand on the slider takes over
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(true); });
  return btn;
}

/** Puts the button under its slider (the block .b-f that holds the slider). */
export function addPlay(input, how) {
  const b = input && playable(input, how), box = b && input.closest(".b-f");
  if (box) box.append(b);
  return b || null;
}
