// Cuts the markup of a page into the pieces of text that a translator works on, and puts the translated pieces back.
//
// A piece is what a reader takes in as one unit: a paragraph, a label, a cell of a table. The tags inside a piece are written as
// <1>…</1> or <2/>, numbered in the order in which they open, so that a translation can put them in another order. Values that a
// script fills in are written as {0}, {1} … in the same way. The text of a piece in English is its key in the memory (memory/*.txt).

const INLINE = new Set("a abbr b bdi bdo cite data del dfn em i ins mark q s samp small span strong sub sup time tspan u var".split(" "));
const ATTRS = new Set(["alt", "title", "aria-label", "placeholder", "data-cap", "data-l", "data-go", "aria-valuetext", "aria-description", "aria-roledescription", "label"]);
const TOKEN = /<!--[\s\S]*?-->|<(script|style|textarea|pre|code|kbd|template|iframe)\b[^>]*>[\s\S]*?<\/\1\s*>|<math\b[\s\S]*?<\/math>|<svg\b(?:(?!<\/svg)[\s\S])*<\/svg>|<!doctype[^>]*>|<\/?[a-zA-Z][\w:-]*(?:"[^"]*"|'[^']*'|[^'">])*>/gi;
const NAMED = {amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: "\u00a0", ndash: "–", mdash: "—", middot: "·", times: "×", minus: "−", deg: "°", rarr: "→", larr: "←", hellip: "…", thinsp: "\u2009", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", shy: "\u00ad", copy: "©", euro: "€"};
export const P0 = "\uE000", P1 = "\uE001";                    // around the number of a value in a template of a script
const VALUE = /\uE000(\d+)\uE001/g, LETTER = /\p{L}/u;

export const decode = s => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, n) => n[0] === "#" ? String.fromCodePoint(/^#x/i.test(n) ? parseInt(n.slice(2), 16) : +n.slice(1)) : NAMED[n] ?? m);
export const encode = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const quote = s => encode(s).replace(/"/g, "&quot;");
const bare = s => decode(s).replace(VALUE, "");
const line = s => s.replace(/[\s\u00a0]+/g, " ");

/** A number and its unit stay on one line: where the English page has a hard space between them, the translation gets one before the same unit. */
export const hard = (en, to) => { for (const u of new Set([...decode(en).matchAll(/\d\u00a0([^\s<\u00a0]+)/g)].map(m => m[1].replace(/[.,;:)\]]+$/, "")))) if (u) to = to.replace(new RegExp(`(\\d) (?=${u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\d]))`, "gu"), "$1\u00a0"); return to; };

/* ---------- what needs no translator: numbers with units, formulas, addresses, signs ---------- */
const UNIT = "k?Wh?|[MGT]Wh?|Wh|kVA?|V|m?A|A|K|°C|bar|[kM]?Pa|mbar|atm|k?mol|mmol|k?J|MJ|GJ|TJ|PJ|EJ|k?m|cm|mm|µm|nm|[mµn]?s|min|h|[kMG]?Hz|k?g|mg|t|Mt|kt|Gt|L|mL|ha|ppm|ppb|EUR|USD|DKK|€|\\$|%|pp|rpm|eV|meV|Td|sccm|slm|g?CO2e?|CO2|CO|H2O?|O2|N2|NH3|CH4|CH3OH|NOx|NO|O3|LHV|HHV|kB|MB|GB|px|MW_?[eH]?|cal|kcal|m2|m3|cm2|cm3|Nm3|Nm|N";
const SAME = new RegExp(`^(?:${UNIT}|e|x|y|z|n|i|j|k|p|q|r|T|P|R|S|U|I|F|E|ΔT|ΔH|ΔG|η|α|β|γ|σ|π|Δ)$`, "u");
const plain = k => k.replace(/<\/?\d+\/?>/g, " ").replace(/\{\d+\}/g, " ");
/** true for a key that reads the same in every language (its numbers may still be written in another way) */
const DECADE = /(?:^|[^\d.,\p{L}])(?:1[5-9]|20)\d0s(?![\p{L}\d])/u;          // "1850s", "2020s: 5%": a decade, which other languages write with a word; not seconds
export function same(key) {
  if (DECADE.test(plain(key))) return false;
  const w = plain(key).replace(/[²³⁰¹⁴-⁹⁻⁺₀-₉]/g, "").split(/[\s\d.,;:()[\]{}/·×*+\-−–—=<>≈≤≥±~'"“”‘’…|°%€$&#@?!^_⁄→←↑↓•†]+/u).filter(Boolean);
  return w.every(x => SAME.test(x)) || /^(?:https?:\/\/|doi:|10\.\d{4,}\/)\S+$/.test(key) || /^[\w.-]+@[\w.-]+$/.test(key) || /^(?:[a-z0-9-]+\.)+(?:com|org|net|dk|eu|gov|edu|io|ai|uk|de|int|fr|nl|se|no|info)(?:\/\S*)?$/.test(key);
}

/* ---------- tokens of the markup ---------- */
function tokens(s) {
  const out = []; let at = 0; TOKEN.lastIndex = 0;
  const text = (a, b) => { if (b > a) out.push({k: "text", a, b}); };
  for (let m; (m = TOKEN.exec(s));) {
    text(at, m.index); const t = m[0], a = m.index, b = a + t.length; at = b;
    if (t.startsWith("<!--") || /^<!doctype/i.test(t)) { out.push({k: "cut", a, b}); continue; }
    const name = /^<\/?([a-zA-Z][\w:-]*)/.exec(t)[1].toLowerCase();
    if (name === "svg" && /<(text|title|desc)\b/i.test(t)) { at = TOKEN.lastIndex = a + /^<svg\b(?:"[^"]*"|'[^']*'|[^'">])*>/i.exec(t)[0].length; out.push({k: "cut", a, b: at}); continue; }   // a drawing with words: look inside
    if (/^<(script|style|textarea|pre|template|iframe)\b/i.test(t)) { out.push({k: "cut", a, b}); continue; }
    if (/^(math|svg|code|kbd)$/.test(name)) { out.push({k: "void", a, b}); continue; }
    if (name === "wbr") { out.push({k: "skip", a, b}); continue; }
    if (!INLINE.has(name)) { out.push({k: "cut", a, b}); continue; }
    out.push({k: t[1] === "/" ? "close" : t.endsWith("/>") ? "void" : "open", a, b, name});
  }
  text(at, s.length); return out;
}

/** The pieces of a text with markup: [{a, b, key, tags, vals}]; s.slice(a, b) is the place of a piece, tags its tags, vals the numbers of its values. */
export function pieces(s) {
  const out = []; let run = [];
  const flush = () => { if (run.length) halves(run); run = []; };
  for (const t of tokens(s)) if (t.k === "cut") flush(); else if (t.k !== "skip") run.push(t);
  flush(); return out.sort((x, y) => x.a - y.a);

  function halves(R) {                                          // a tag that does not close or open inside the run cuts it
    const st = [], cut = new Set(), mate = new Map();
    R.forEach((t, i) => { if (t.k === "open") st.push(i); else if (t.k === "close") { const o = st.at(-1); if (o !== undefined && R[o].name === t.name) { st.pop(); mate.set(o, i); } else cut.add(i); } });
    st.forEach(i => cut.add(i)); let part = []; const go = () => { if (part.length) level(part); part = []; };
    R.forEach((t, i) => { if (cut.has(i)) go(); else part.push({...t, i, m: mate.get(i)}); }); go();
  }
  function level(P) {
    const top = []; for (let i = 0; i < P.length; i++) { if (P[i].k === "open") { let j = i; while (P[j].i !== P[i].m) j++; top.push(P.slice(i, j + 1)); i = j; } else top.push([P[i]]); }
    const word = x => x.length === 1 && x[0].k === "text" && LETTER.test(bare(s.slice(x[0].a, x[0].b)));
    if (!top.some(word)) { for (const x of top) if (x.length > 1) level(x.slice(1, -1)); else if (x[0].k === "text" && bare(s.slice(x[0].a, x[0].b)).trim()) add(x); return; }
    const idle = x => x.every(t => t.k !== "text" || !s.slice(t.a, t.b).trim());                  // icons, dots and blanks at both ends
    let L = top; while (idle(L[0])) L = L.slice(1); while (idle(L.at(-1))) L = L.slice(0, -1);
    add(L.flat());
  }
  function add(P) {
    let key = "", n = 0, a = P[0].a, b = P.at(-1).b; const tags = [], vals = [], num = new Map();
    P.forEach((t, j) => {
      if (t.k === "text") { let x = s.slice(t.a, t.b); if (!j) { const w = /^\s*/.exec(x)[0].length; a += w; x = x.slice(w); } if (j === P.length - 1) { const w = /\s*$/.exec(x)[0].length; b -= w; if (w) x = x.slice(0, x.length - w); } key += decode(x); }
      else if (t.k === "void") { tags.push([s.slice(t.a, t.b)]); key += `<${++n}/>`; }
      else if (t.k === "open") { tags.push([s.slice(t.a, t.b), ""]); num.set(t.m, ++n); key += `<${n}>`; }
      else { const o = num.get(t.i); tags[o - 1][1] = s.slice(t.a, t.b); key += `</${o}>`; }
    });
    if (a < b) out.push({a, b, key: values(line(key), vals), tags, vals});
  }
}
function values(key, vals) { return key.replace(VALUE, (m, x) => { let i = vals.indexOf(+x); if (i < 0) i = vals.push(+x) - 1; return `{${i}}`; }); }

/** The attributes that hold words for a reader: [{a, b, key, vals, attr}], a and b inside the quotes. */
export function words(s) {
  const out = [];
  for (const m of s.matchAll(/<[a-zA-Z][\w:-]*((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) for (const x of m[1].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    const v = x[2] ?? x[3]; if (!ATTRS.has(x[1].toLowerCase()) || !LETTER.test(bare(v))) continue;
    const a = m.index + m[0].length - 1 - m[1].length + x.index + x[0].length - 1 - v.length, vals = [];
    out.push({a, b: a + v.length, attr: x[1].toLowerCase(), key: values(line(decode(v)).trim(), vals), vals});
  }
  return out;
}

/** Puts the values of a script where the translation has their numbers. {0#one|other} is the word that fits the number of the value 0 (Arabic:
    one|two|three to ten|more); a # in it stands for the number itself, and {0#{1}} takes the words from the value 1. */
export const place = (text, vals) => text.replace(/\{(\d+)#((?:[^{}]|\{\d+\})*)\}/g, (m, n, f) => n in vals ? P0 + vals[n] + "#" + f.replace(/\{(\d+)\}/g, (x, k) => "@" + vals[k]) + P1 : m)
  .replace(/\{(\d+)\}/g, (m, n) => n in vals ? P0 + vals[n] + P1 : m);
/** Puts a translation in the place of a piece: tags and values stand where the translation has their numbers. attr: true inside quotes. */
export function fill(text, p, attr = false) {
  return place((attr ? quote : encode)(text).replace(/&lt;(\/?)(\d+)(\/?)&gt;/g, (m, c, n) => (p.tags[n - 1] || [])[c ? 1 : 0] ?? m), p.vals);
}

/* ---------- Arabic: a number with its unit, a range or a number with a sign reads from left to right ---------- */
const FSI = "\u2068", LRI = "\u2066", PDI = "\u2069", RLM = "\u200f", SIGN = "[+−±≈~<>≤≥-]", TAG = /^<\/?\d+\/?>/;
/** Sets the marks of the Unicode standard around such parts of an Arabic text (first strong isolate), and a mark after a comma between Latin words. */
export function isolate(s) {
  if (s.includes(FSI)) return s;
  if (!/[\u0600-\u06ff]/.test(s)) {                              // a name, a title or an entry of a list in Latin letters: one piece from left to right
    const t = s.replace(/<\/?\d+\/?>/g, "").trim(); if (/\p{L}/u.test(t.replace(/\{\d+\}/g, ""))) return /^[\p{L}\d]+(?:[ -][\p{L}]+)*$/u.test(t) && !/^\d/.test(t) ? s : s.replace(/^(\s*)([\s\S]*?)(\s*)$/, "$1\u2066$2\u2069$3");
    if (!/[\d}]/.test(s)) return s;
  }
  let out = "", at = 0, last = "", next = false;                                 // last: the last letter before, Arabic (r) or another one (l)
  const RUN = /(?:<\/?\d+\/?>|[^\u0600-\u06ff\u2068\u2069\n])+/g, letters = t => { for (const c of t.replace(/<\/?\d+\/?>|\{\d+\}/g, "")) if (/\p{L}/u.test(c)) last = /[\u0600-\u06ff]/.test(c) ? "r" : "l"; };
  for (const m of s.matchAll(RUN)) { letters(s.slice(at, m.index)); if (/[،؛؟]/.test(s[m.index - 1] || "")) last = "r"; next = /[\u0600-\u06ff]/.test(s[m.index + m[0].length] || ""); out += s.slice(at, m.index) + lead(m[0]); at = m.index + m[0].length; }
  letters(s.slice(at));
  // a label that ends with a Latin name and a colon ("معيار ccs-98: "): what follows it in the page would be drawn as the end of the Latin words. A mark after the colon sets it free
  return (out + s.slice(at)).replace(/([،؛])(?= ?(?:<\d+>)*[\dA-Za-zΑ-ω{\u2068])/g, "$1" + RLM).replace(/:((?:<\/\d+>)*\s*)$/, (m, e) => last === "l" ? ":" + RLM + e : m);
  function lead(run) {                                           // after Arabic words, a unit or a name that begins with a bracket or a sign is turned round by the browser: "(°C)" reads "(C°)", "[EpIm]Br" reads "Br[EpIm]". It becomes one piece from left to right
    const g = last !== "l" && /^((?:[\s.,:;!?·]|<\d+>)*)(?:([(\[])([^()\[\]<>]*)([)\]])([\p{L}\d]*)|(°[CFK])(?![\p{L}\d]))/u.exec(run); if (!g) return parts(run);
    const piece = g[6] || ((g[2] === "(") === (g[4] === ")") && (g[5] || /^[^\p{L}\d\s]/u.test(g[3])) && /[A-Za-zΑ-ω]/.test(g[3] + g[5]) ? g[2] + g[3] + g[4] + g[5] : "");
    if (!piece) return parts(run);
    const rest = run.slice(g[0].length); return g[1] + LRI + piece + PDI + (rest ? parts(rest) : "");
  }
  function parts(run) {                                          // a run without Arabic letters: cut at the marks between sentences and entries
    // a number that opens an Arabic phrase after a name and a colon ("Miessner (2003): 18 حاجزًا") would be drawn as the end of the Latin words, away from its phrase: a mark sets it free
    // a point between two values is a product ("24 · 2,906 / 1,000 = 69.7"), not a mark between entries: the sum stays one piece
    return run.split(/((?:\. |, (?!\d|[±−+]\d)| \((?=[^)]*$)|: | – | ← | · (?!10(?:[⁻⁺⁰-⁹]|<\d+>[−+-]?\d))(?!(?<=(?:[\d)½²³]|[(\/=·−+>] ?[A-Za-zΑ-ω])(?:<\/\d+>)* · )(?:<\d+>)*(?:\d|[(√]|ln\b|[A-Za-zΑ-ω](?=<\/\d+>|\s*[\/=·)]))))+)/).map((x, i, all) => { if (i % 2) { if (next && i === all.length - 2 && last === "l" && /: $/.test(x) && /^(?:<\d+>)*\d/.test(all[i + 1])) { last = "r"; return x + RLM; } return x.replace(" · ", " · " + RLM); } const r = one(x); letters(r === x ? x : r.slice(r.lastIndexOf(PDI) + 1)); return r; }).join("");   // letters inside a piece of its own do not carry their direction on
  }
  function one(x) {
    const br = last !== "l" && new RegExp(`^((?:\\s|<\\d+>(?=\\s))*)\\((?=(?:<\\d+>)*(?:${SIGN} ?)?[€$£]?\\d)`).exec(x);   // a bracket that opens with a number, after Arabic words: the browser would show "(826 mm²)" as "(mm² 826)"
    if (br) {
      const y = x.slice(br[1].length), tail = /[\s.,:;·…]*$/.exec(y)[0], body = y.slice(0, y.length - tail.length), even = s => (s.match(/<\d+>/g) || []).length === (s.match(/<\/\d+>/g) || []).length;
      let d = 0, close = -1; for (let i = 0; i < body.length; i++) { if (body[i] === "(") d++; else if (body[i] === ")" && --d === 0) { close = i; break; } }
      if (close === body.length - 1) { const inner = body.slice(1, -1); if (/^(?:\d[\d.,]*|\{\d+\})[%٪]?$/.test(inner.replace(/<\/?\d+\/?>/g, "")) || !even(inner)) return x; return br[1] + "(" + FSI + inner + PDI + ")" + tail; }   // the bracket itself stays outside
      if (close > 0 && even(body)) return br[1] + LRI + body + PDI + tail;                                                           // "(±26, ±26) mm", "(2023) 842 EUR": one piece from left to right
    }
    let head = new RegExp(`^(?:\\s|\\((?=[^)]*$)|<\\d+>(?=\\s))*`).exec(x)[0], t = x.slice(head.length), rest = "";
    const op = (last ? /^[−+–—×=\/-] / : /^= /).exec(t); if (op) { head += op[0]; t = t.slice(2); }                       // a sign between two values, not the sign of a number (a text that a script hangs behind a formula begins with "= ")
    if (!new RegExp(`^(?:<\\d+>)*(?:${SIGN} ?)?[€$£]?(?:[\\d½¼¾]|\\{\\d+\\})`).test(t) || TAG.test(t) && /^(?:<\d+>)*$/.test(t)) return x;   // "€40" is one piece too: after Arabic words the browser would put the sign behind the number
    // what a script puts in directly behind a unit, a closing tag or a full stop ("{0} °C{1}.", "{0} m{1}") is a clause of its own (" in this world"),
    // not a part of the value: the piece ends before it, else the clause would be drawn on the wrong side of the value
    const cl = /(?<=[\p{L}°%٪²³⁰-⁹₀-₉](?:<\/\d+>)*|<\/\d+>|[.,،])\{\d+\}/u.exec(t); if (cl && cl.index > 0) { rest = t.slice(cl.index); t = t.slice(0, cl.index); }
    { const pf = /\{\d+#$/.exec(t); if (pf) { rest = pf[0] + rest; t = t.slice(0, -pf[0].length); } }   // the opening of a word that fits a number ("{1#one|two|…}") is not a value: no mark may stand inside it
    const open = () => (t.match(/<\d+>/g) || []).length - (t.match(/<\/\d+>/g) || []).length, more = c => (t.match(/\(/g) || []).length < (t.match(/\)/g) || []).length;
    for (let q; (q = /[\s.,:·…]$|\s[−+–—×=\/→←↑↓-]$/.exec(t)) || open() < 0 && (q = /<\/\d+>$/.exec(t)) || open() > 0 && (q = /<\d+>$/.exec(t)) || more() && (q = /\)$/.exec(t));) { rest = q[0] + rest; t = t.slice(0, -q[0].length); }
    // a tag that opens before the value and closes behind later words ("<1>{0} Mt في السنة</1>") stays outside the piece: the value and its unit are still one piece
    { const n = open(), lt = n > 0 && new RegExp(`^(?:<\\d+>){${n}}`).exec(t); if (lt && /^(?:<\d+>)*(?:[−+±≈~-] ?)?[€$£]?(?:[\d½¼¾]|\{\d+\})/.test(t.slice(lt[0].length))) { head += lt[0]; t = t.slice(lt[0].length); } }
    // a bracket that opens here and closes in a later part ("160 MW (Wind Energy, The Facts)"): the value before it is the piece, the remark stays outside
    if (last !== "l" && (open() > 0 || (t.match(/\(/g) || []).length > (t.match(/\)/g) || []).length)) { const i = t.lastIndexOf(" ("); if (i > 0) { rest = t.slice(i) + rest; t = t.slice(0, i); } }
    if (last === "l" || !t || open() || /^(?:\d[\d.,]*|[½¼¾]|\{\d+\})[%٪]?$/.test(t.replace(/<\/?\d+\/?>/g, ""))) return x;
    return head + FSI + t + PDI + rest;
  }
}

/* ---------- numbers ---------- */
/** 1,234.5 becomes 1.234,5 (Danish). Left as they are: DOIs, arXiv numbers, versions, licences, numbers of sections, equations and tables ("ligning 4.50 og 4.51"), file names. */
const LABEL = /\b(?:[Ll]igning(?:erne)?|[Tt]abel(?:lerne)?|[Aa]fsnit|[Ff]igur|Fig\.|Section)[\s\u00a0](?:\d+(?:\.\d+)+[\s\u00a0](?:og|til)[\s\u00a0])?$/;
export const danish = s => s.replace(/(^|[^\p{L}\d_./:#-]|(?<=\d)-|(?<=[\s(])-|(?<![\p{L}\d])Ø)(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+)(?![\d\p{L}_/]|\.\d|,\d)/gu, (m, before, n, at) => {
  const head = s.slice(0, at + before.length);   // a number with a comma for the thousands is a value, whatever stands before it
  if (!n.includes(",") && (/(?:\b(?:BY|BY-NC|BY-SA|BY-NC-ND|BY-NC-SA|Python|Python 3\.\d+ og|[Rr]ev\.|[Rr]evision|[Vv]ersion|[Vv]|Node|Cantera|Blender|CoolProp|Keras|OPEM|GRI-Mech|HIAD|Aspen Plus|HYSYS|Section|[Aa]fsnit|three\.js|Fig\.|figur|GPL-|Apache|MIT|PyPSA|numpy|Julia|RC|arXiv)[\s\u00a0]?)$/.test(head) || LABEL.test(head)) || /^10\.\d{4,}$/.test(n) && s[at + m.length] === "/") return m;
  return before + n.replace(/[.,]/g, c => c === "," ? "." : ",");
});
/** The numbers of a text, sorted: a translation must have the same ones. */
export const numbers = s => (plain(s).replace(/(\d)[\s\u00a0\u2009](?=\d{3}\b)/g, "$1").replace(/[A-Za-zΑ-ω]\d+/g, " ").match(/\d+(?:[.,]\d+)*/g) || []).sort().join(" ");
/** A text with every number that stands for itself as a place (#), and the numbers: one entry of the memory serves "All 9 posts" and "All 10 posts". */
export function counted(key) { const N = []; return [key.replace(/(^|[^A-Za-zΑ-ω\d.,<\/{])(\d+(?:[.,]\d+)*)(?![\d}>])/g, (m, a, n) => { N.push(n); return a + "#"; }), N]; }
