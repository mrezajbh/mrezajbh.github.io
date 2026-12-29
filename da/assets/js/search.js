import{$D,$P,$Z}from"./i18n.js";import {scopeControls, scopedResults, catalogueTotals, editionRoot} from "../../../assets/js/search-scope.js";

/* Search of this website.
   It runs in the browser: the index is one file of this site (assets/data/search.json, written by
   tools/search_index.py from the pages themselves) and is loaded when the search is first opened. What is typed
   stays in the browser. Opened by any element with the attribute data-search, by the key "/" and by Ctrl+K. */

/* ---------- matching: plain functions, also run by the tests without a browser ---------- */

const PLAIN = {"ø": "o", "æ": "a", "œ": "o", "ß": "s", "đ": "d", "ł": "l", "ı": "i", "þ": "t"};   // letters that do not come apart into a letter and a mark
const ARABIC = {"ى": "ي", "ة": "ه", "ک": "ك", "ی": "ي"};   // written either way, or with a Persian keyboard
const THE = /(^| )([وفبك]?ال|لل)(?=[\u0621-\u064a]{2})/g;   // "the" is joined to an Arabic word, also with "and", "in" or "as" before it

/** The text as it is compared: lower case, letters without their marks, the low 2 of CO₂ as 2, every other sign a
    blank. A point or comma between two digits stays, so 2.45 and 1,134 are one word each. A z counts as an s, so
    "electrolyser" finds "electrolyzer" and "optimisation" finds "optimization". Arabic without "the" before a word.
    The result has the length of the text, so a place found in it is the same place in the text. */
export function plain(text) {
  const out = new Array(text.length);
  for (let i = 0; i < text.length; i++) {
    const n = text.charCodeAt(i);
    let c;
    if (n < 128) c = (n > 47 && n < 58) || (n > 96 && n < 123) ? text[i] : n > 64 && n < 91 ? String.fromCharCode(n + 32) : " ";
    else { c = text[i].normalize("NFKD")[0].toLowerCase()[0]; c = PLAIN[c] || ARABIC[c] || c; if (!((c >= "a" && c <= "z") || (c >= "0" && c <= "9") || (c >= "ء" && c <= "ي"))) c = n >= 0x660 && n <= 0x669 ? String(n - 0x660) : n >= 0x6f0 && n <= 0x6f9 ? String(n - 0x6f0) : " "; }
    out[i] = c === "z" ? "s" : c;
  }
  const digit = c => c >= "0" && c <= "9";
  for (let i = 1; i < text.length - 1; i++) if ((text[i] === "." || text[i] === ",") && digit(out[i - 1]) && digit(out[i + 1])) out[i] = text[i];
  const p = out.join("");
  return /[ء-ي]/.test(p) ? p.replace(THE, (m, a, b, at) => text[at + a.length + b.length - 2] === "أ" ? m : a + " ".repeat(b.length)) : p;
}

/** The words of a query, each once: at most eight, and without single letters where longer words stand beside them. */
export function words(query) {
  const all = [...new Set(plain(String(query).replace(/[\u0640\u064b-\u0652\u0670]/g, "")).split(" ").filter(Boolean))], long = all.filter(w => w.length > 1);
  return (long.length ? long : all).slice(0, 8);
}

/** The first place at or after `from` where a word of the plain text p starts with w; -1 where none does. */
function starts(p, w, from = 0) {
  for (let i = p.indexOf(w, from); i >= 0; i = p.indexOf(w, i + 1)) if (i === 0 || p[i - 1] === " ") return i;
  return -1;
}
const ends = (p, i) => { while (i < p.length && p[i] !== " ") i++; return i; };
/** What is looked for in place of a word: a plural without its s, so "datasets" also finds "dataset". */
export const stem = w => w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w;
/** 2: the word w, or its form without the plural s, stands in p. 1: a longer word starts with that form. 0: neither. */
function hit(p, w) {
  const s = stem(w);
  let found = 0;
  for (let i = starts(p, s); i >= 0; i = starts(p, s, i + 1)) { const n = ends(p, i) - i; if (n === s.length || (n === w.length && p.startsWith(w, i))) return 2; found = 1; }
  return found;
}

/** The index as the search uses it: every text also in its plain form. */
export function prepare(data) {
  return data.entries.map((e, i) => ({
    i, url: e.u, kind: e.k, title: e.t, crumb: e.c || "", desc: e.d || "", pic: e.p || "",
    pt: plain(e.t), pc: plain(e.c || ""), pd: plain((e.d || "") + (e.x ? " " + e.x : "")),
    nt: plain(e.t).split(" ").filter(Boolean).length,
    secs: e.s.map(([anchor, heading, text]) => ({anchor, heading, text, ph: plain(heading), px: plain(text)})),
  }));
}

// what a word counts where it is found: [not found, a longer word starts with it, the word itself]
const WEIGHT = {title: [0, 9, 12], heading: [0, 5, 7], desc: [0, 3, 4], crumb: [0, 2, 3], text: [0, 1, 2]};
const PHRASE = {title: 10, heading: 5, desc: 3, text: 2};   // the words side by side, in the order they were typed
const OWN = {Tool: 4, Papers: 0}, OTHER = 3;               // pages of this site's own work come before lists of papers, a tool first

/** The entries that hold the words of the query, best first.
    An entry counts when every word is found in it; where no entry holds all words, those that hold some are
    given, and `all` is false. Each result names the section that fits best, the one to open and to quote. */
export function find(index, query, limit = 40) {
  const q = words(query), typed = plain(String(query)).split(" ").filter(Boolean), phrase = typed.length > 1 ? typed.join(" ") : "";
  if (!q.length) return {words: q, all: true, results: []};
  const rated = [];
  for (const e of index) {
    const per = e.secs.map(() => 0), head = e.secs.map(() => 0);   // what each section holds, and what its heading holds
    let score = 0, found = 0, exact = 0, named = 0;
    for (const w of q) {
      const t = hit(e.pt, w);
      let best = Math.max(WEIGHT.title[t], WEIGHT.desc[hit(e.pd, w)], WEIGHT.crumb[hit(e.pc, w)]);
      e.secs.forEach((s, k) => { const h = WEIGHT.heading[hit(s.ph, w)], v = Math.max(h, WEIGHT.text[hit(s.px, w)]); head[k] += h; per[k] += v; if (v > best) best = v; });
      if (best) found++;
      if (t) named++;
      if (t === 2) exact++;
      score += best;
    }
    if (!found) continue;
    if (phrase) {
      if (starts(e.pt, phrase) >= 0) score += PHRASE.title; else if (starts(e.pd, phrase) >= 0) score += PHRASE.desc;
      let extra = 0;
      e.secs.forEach((s, k) => { const h = starts(s.ph, phrase) >= 0 ? PHRASE.heading : 0, v = h || (starts(s.px, phrase) >= 0 ? PHRASE.text : 0); head[k] += h; per[k] += v; if (v > extra) extra = v; });
      score += extra;
    }
    score += 4 * exact / Math.max(e.nt, 1);                 // a title that says little else than the query comes first
    score += OWN[e.kind] ?? OTHER;
    // the section to open: the one that holds most. Where the title holds every word, the page opens at its top,
    // unless the heading of a section holds one of the words too
    const by = named === q.length ? head : per;
    let k = -1;
    by.forEach((v, j) => { if (v > 0 && (k < 0 || v > by[k])) k = j; });
    const sec = k > 0 || (k === 0 && by === per) ? e.secs[k] : null;
    rated.push({entry: e, sec, score, found, url: e.url + (sec && sec.anchor ? "#" + sec.anchor : "")});
  }
  const all = rated.some(r => r.found === q.length);
  const list = rated.filter(r => !all || r.found === q.length).sort((a, b) => b.found - a.found || b.score - a.score || a.entry.i - b.entry.i);
  const seen = new Set(), results = [];
  for (const r of list) { if (seen.has(r.url)) continue; seen.add(r.url); results.push(r); if (results.length === limit) break; }
  return {words: q, all, results};
}

/** The places in a text where the words of the query are found: [from, to] of every word that starts with one of them, in order. */
export function marks(p, q) {
  const out = [];
  for (const w of q.map(stem)) for (let i = starts(p, w); i >= 0; i = starts(p, w, i + 1)) out.push([i, ends(p, i)]);
  out.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  return out.filter((m, i) => !i || m[0] >= out[i - 1][1]);
}

/** A piece of at most about `size` signs of a text, around the first word of the query in it: {from, to, at}.
    `at` is the place of that word, or -1 where the text holds none; then the piece is the start of the text. */
export function piece(text, p, q, phrase = "", size = 170) {
  let at = phrase ? starts(p, phrase) : -1;
  if (at < 0) for (const w of q.map(stem)) { const i = starts(p, w); if (i >= 0 && (at < 0 || i < at)) at = i; }
  let from = Math.max(0, (at < 0 ? 0 : at) - 48);
  if (from > 0) { const line = text.lastIndexOf("\n", at); from = line >= from ? line + 1 : ends(p, from) + 1; if (from > at) from = at; }
  let to = Math.min(text.length, from + size);
  if (to < text.length) { while (to > from && p[to - 1] !== " ") to--; while (to > from && p[to - 1] === " ") to--; if (to <= (at < 0 ? from : at)) to = Math.min(text.length, from + size); }
  return {from, to, at};
}

/** A few words of a text from the place `at`, on one line: what a browser can look for in the page that opens. */
export function quote(text, p, at, most = 4) {
  if (at < 0) return "";
  const stop = text.indexOf("\n", at) < 0 ? text.length : text.indexOf("\n", at);
  let to = ends(p, at), n = 1;
  while (n < most && to < stop) {
    let next = to; while (next < stop && p[next] === " ") next++;
    const gap = text.slice(to, next);
    if (next >= stop || (gap !== " " && gap !== ", ") || ends(p, next) - at > 70) break;   // only words with a blank or a comma between them
    to = ends(p, next); n++;
  }
  return text.slice(at, to);
}

/* ---------- the dialog ---------- */

const KIND = {"Page": "Side", "Project": "Projekt", "CAD design": "CAD-design", "Post": "Indlæg", "Tool": "Værktøj", "Game": "Spil", "Papers": "Nøgleartikler"};
const EXAMPLES = ["methanol", "PEM-elektrolysør", "glidende lysbue", "udjævnet omkostning", "ammoniak"];
const ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.7" cy="8.7" r="5.5"/><path d="m12.8 12.8 4.6 4.6"/></svg>';
let scope = "", dlg, box, list, note, index = null, failed = false, sheet = null, loading = null;

const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = $Z($D(text)); return x; };
const home = () => editionRoot(import.meta.url);
/** The small picture beside a result: the one that its page opens with. It says nothing that the text beside it does not say. */
const picture = key => { const s = el("span", "sr-p"), p = document.createElement("picture"), a = document.createElement("source"), i = new Image(336, 252), f = new URL("../img/xs/" + key, new URL("../../../assets/js/search.js",import.meta.url)).href;
  a.type = "image/avif"; a.srcset = f + ".avif"; i.loading = "lazy"; i.decoding = "async"; i.alt = ""; p.append($Z($D(a)), $Z($D(i))); i.src = f + ".webp"; s.append($Z($D(p))); return s; };

function styles() {
  return sheet || (sheet = new Promise(done => {
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = new URL("../../../assets/css/search.css", import.meta.url);
    l.onload = l.onerror = done; document.head.append($Z($D(l))); setTimeout(done, 2500);
  }));
}
function load() {
  return loading || (loading = fetch(new URL("../data/search.json", import.meta.url)).then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(d => { index = prepare(d); failed = false; }).catch(() => { loading = null; failed = true; }));
}

/** The text of a piece with the found words marked; a line feed of the index shows as a dot between two lines. */
function shown(text, p, q, from = 0, to = text.length) {
  const out = [], put = (a, b, mark) => { if (b <= a) return; const s = text.slice(a, b).replace(/\n/g, " · "); out.push(mark ? el("mark", "", s) : document.createTextNode($Z($D(s)))); };
  let at = from;
  for (const [a, b] of marks(p, q)) { if (b <= from || a >= to) continue; put(at, Math.max(a, from), false); put(Math.max(a, from), Math.min(b, to), true); at = Math.min(b, to); }
  put(at, to, false);
  return out;
}

/** The 2 of CO2 stands low, as on the pages; the text itself stays "CO2". */
const FORMULA = /\b(CO|CeO|HCO|CH|CuCl|NH|H|O|N)([2-4])(?=O?(?!\w))/;
function formulas(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (walk.nextNode()) if (FORMULA.test(walk.currentNode.data)) nodes.push(walk.currentNode);
  for (let n of nodes) for (let m; (m = FORMULA.exec(n.data));) { const d = n.splitText(m.index + m[1].length), sub = document.createElement("sub"); n = d.splitText(1); sub.textContent = $Z($D(d.data)); d.replaceWith(sub); }
}

function row(r, q, phrase) {
  const e = r.entry, a = el("a", "sr-r"), s = r.sec || (!e.desc && e.secs[0]) || null;   // a topic has no description: its first papers are shown
  let url = new URL(r.url, home()).href, said = null;
  if (e.pic) { a.classList.add("sr-wp"); a.append(picture(e.pic)); }
  a.append(el("span", "sr-kd", (KIND[e.kind] || e.kind) + (e.crumb ? " · " + e.crumb : "")));
  const t = el("span", "sr-t"); t.append(...[...shown(e.title, e.pt, q)].map(v=>$Z($D(v)))); a.append($Z($D(t)));
  const line = el("span", "sr-s");
  if (s && (s.heading || s.text)) {
    const inText = marks(s.px, q).length > 0, c = inText ? piece(s.text, s.px, q, phrase) : {from: 0, to: Math.min(s.text.length, 150), at: -1};
    if (s.heading && s !== e.secs[0]) { const h = el("b"); h.append(...[...shown(s.heading, s.ph, q)].map(v=>$Z($D(v)))); line.append($Z($D(h)), $Z($D(s.text ? ": " : ""))); }
    if (c.from > 0) line.append("… ");
    line.append(...[...shown(s.text, s.px, q, c.from, c.to)].map(v=>$Z($D(v))));
    if (c.to < s.text.length) line.append(" …");
    said = s === e.secs[0] && e.secs.length > 1 ? null : inText ? quote(s.text, s.px, c.at) : s.heading && !s.anchor ? s.heading : null;   // the first section is the top of the page
  } else if (e.desc) {
    const p = plain(e.desc), c = piece(e.desc, p, q, phrase);
    line.append($Z($D(c.from > 0 ? "… " : "")), ...[...shown(e.desc, p, q, c.from, c.to)].map(v=>$Z($D(v))), $Z($D(c.to < e.desc.length ? " …" : "")));
  }
  if (line.childNodes.length) a.append($Z($D(line)));
  formulas(a);
  // the browser scrolls to the words quoted and marks them (text fragments); one that cannot opens the page or its anchor
  if (said && "fragmentDirective" in document) url += (url.includes("#") ? "" : "#") + ":~:text=" + encodeURIComponent(said).replace(/-/g, "%2D");
  a.href = url;
  const li = el("li"); li.append($Z($D(a))); return li;
}

function render() {
  if (!dlg) return;
  const query = box.value, q = words(query);
  list.textContent = "";
  dlg.classList.toggle("has-q", !!scope || q.length > 0);
  if (failed) { note.textContent = "Søgeindekset kunne ikke hentes. Kontrollér forbindelsen, og skriv igen."; return; }
  if (!index) { note.textContent = "Henter indekset …"; return; }
  if (!q.length && !scope) {
    const {pages, topics, tools} = catalogueTotals(index);
    note.textContent = $Z(`${$D(pages)} sider, ${$D(topics)} emner med deres nøgleartikler og ${$D(tools)} værktøjer.`);
    return;
  }
  const typed = plain(query).split(" ").filter(Boolean), phrase = typed.length > 1 ? typed.join(" ") : "";
  const {all, results} = scopedResults(index, scope, query, q.length, find);
  note.textContent = $Z(!results.length?"Intet fundet. Prøv et andet ord eller færre ord.":(all?(results.length === 1?"1 resultat":`${$D(results.length)}${results.length === 40?" bedste":""} resultater`):`Ingen side rummer alle ordene. ${results.length === 1?"Én rummer":"Disse rummer"} nogle af dem:`));
  list.append(...[...results.map(r => row(r, q, phrase))].map(v=>$Z($D(v))));
  list.parentNode.scrollTop = 0;
}

function build() {
  dlg = el("dialog", "sr"); dlg.setAttribute("aria-label", "Søg på dette websted");
  dlg.innerHTML = $Z(`<form class="sr-f" role="search">${$D(ICON)}
 <input class="sr-q" type="search" name="q" aria-label="Søg på dette websted" placeholder="Søg i projekter, værktøjer, artikler og indlæg" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-controls="sr-l" aria-describedby="sr-n">
 <button class="sr-x" type="button" aria-label="Luk søgningen"><kbd>Esc</kbd><span>Luk</span></button></form>
<p class="sr-n" id="sr-n" role="status"></p>
<div class="sr-b"><ul class="sr-l" id="sr-l" aria-label="Resultater"></ul>
 <div class="sr-e"><p>For eksempel</p><div></div></div></div>
<p class="sr-k" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> flyt</span><span><kbd>Enter</kbd> åbn</span><span><kbd>Esc</kbd> luk</span><span class="sr-i">Billeder: illustrationer og renderinger af mine CAD-modeller</span></p>`);
  box = dlg.querySelector(".sr-q"); list = dlg.querySelector(".sr-l"); note = dlg.querySelector(".sr-n");
  if (matchMedia("(max-width:480px)").matches) box.placeholder = "Søg på dette websted";   // the long line does not fit a phone
  scopeControls(dlg, kind => { scope = kind; if (failed) load().then(render); render(); });
  const ex = dlg.querySelector(".sr-e div");
  for (const x of EXAMPLES) { const b = el("button", "sr-c", x); b.type = "button"; ex.append($Z($D(b))); }
  ex.addEventListener("click", ev => { const b = ev.target.closest(".sr-c"); if (!b) return; box.value = b.textContent; render(); box.focus(); });
  box.addEventListener("input", () => { if (failed) load().then(render); render(); });
  dlg.querySelector("form").addEventListener("submit", ev => { ev.preventDefault(); const a = list.querySelector("a"); if (a) a.click(); });
  dlg.querySelector(".sr-x").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", ev => { if (ev.target === dlg) dlg.close(); else if (ev.target.closest(".sr-r") && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) dlg.close(); });   // a click beside the box closes it; a result closes it and opens its page
  dlg.addEventListener("keydown", ev => {
    const rows = [...list.querySelectorAll("a")], at = rows.indexOf(document.activeElement);
    if (ev.key === "Escape") { ev.preventDefault(); dlg.close(); }   // at once: a search field would empty itself first
    else if (ev.key === "ArrowDown" && rows.length) { ev.preventDefault(); rows[Math.min(at + 1, rows.length - 1)].focus(); }
    else if (ev.key === "ArrowUp" && at >= 0) { ev.preventDefault(); (at ? rows[at - 1] : box).focus(); }
    else if (at >= 0 && !ev.metaKey && !ev.ctrlKey && !ev.altKey && (ev.key.length === 1 && ev.key !== " " || ev.key === "Backspace")) box.focus();   // typing goes on in the box
  });
  document.body.append($Z($D(dlg)));
}

/** Opens the search, or puts the cursor back into it. */
export async function open() {
  if (dlg && dlg.open) { box.focus(); return; }
  if (!window.HTMLDialogElement || document.querySelector("dialog[open]")) return;
  load().then(render);
  await styles();
  if (!dlg) build();
  if (dlg.open) return;
  dlg.showModal(); box.focus(); box.select(); render();
}

if (typeof document !== "undefined") {
  document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("[data-search]"); if (b) { ev.preventDefault(); open(); } });
  document.addEventListener("pointerover", ev => { if (ev.target.closest && ev.target.closest("[data-search]")) { styles(); load(); } }, {passive: true});
  document.addEventListener("keydown", ev => {
    if (ev.defaultPrevented || ev.altKey) return;
    const t = ev.target, typing = t instanceof Element && t.closest("input,textarea,select,[contenteditable]:not([contenteditable=false])");
    if ((ev.key === "k" || ev.key === "K") && (ev.metaKey || ev.ctrlKey) && !ev.shiftKey) { ev.preventDefault(); open(); }
    else if (ev.key === "/" && !typing && !ev.metaKey && !ev.ctrlKey) { ev.preventDefault(); open(); }
  });
}
/* made by a program from /assets/js/search.js, sha256 bc41989c75ec612f */
