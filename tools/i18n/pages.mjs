#!/usr/bin/env node
// Writes the Danish pages (da/) and the Arabic pages (ar/) of the site from the English pages and the memory of translations.
//
//   node tools/i18n/pages.mjs                 writes every page that languages.json names, prints what is not translated yet
//   node tools/i18n/pages.mjs --check         writes nothing; fails when a page on disk is out of date or a piece has no translation
//   node tools/i18n/pages.mjs post-x.html …   only these pages
//
// The English page is the original. Each piece of its text is looked up in memory/*.txt (blocks of three lines: en, da, ar); a "="
// stands for "the same as in English". Texts that scripts render when a page opens are kept between <!--pre--> marks: a translated
// page keeps the ones it has, because the build bakes them with the translated scripts. Only Node's own library is used.
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
import {pieces, words, fill, same, danish, isolate, hard, decode, quote, encode, counted} from "./split.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), SITE = "https://mrezajbh.dk/";
export const LANGS = {da: {locale: "da_DK", dir: "", name: "Dansk"}, ar: {locale: "ar", dir: " dir=\"rtl\"", name: "العربية"}};
const LETTER = /\p{L}/u, letters = k => LETTER.test(k.replace(/<\/?\d+\/?>|\{\d+\}/g, ""));

/* ---------- the memory ---------- */
/** All translations: Map of English text -> {da, ar}. A block may name the file it is meant for ("in: site.js"); its key is then "site.js|text". */
export function memory(dir = path.join(HERE, "memory")) {
  const M = new Map();
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".txt")).sort()) for (const block of fs.readFileSync(path.join(dir, f), "utf8").split(/\n\n+/)) {
    const o = {}; for (const l of block.split("\n")) { const m = /^(en|da|ar|in): (.*)$/.exec(l); if (m) o[m[1]] = m[2]; }
    if (!o.en) continue; const e = {da: o.da === "=" ? o.en : o.da, ar: o.ar === "=" ? o.en : o.ar}; M.set((o.in ? o.in + "|" : "") + o.en, e);
    const [k, N] = counted(o.en); if (N.length && !o.in) M.set("#" + k, {...e, N});                       // the same text with other numbers
  }
  return M;
}
const line = s => s.replace(/[\s\u00a0]+/g, " ");
const MONTHS = {en: "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "), da: "jan. feb. marts april maj juni juli aug. sept. okt. nov. dec.".split(" "), ar: "يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر".split(" ")};
const FULL = {en: "January February March April May June July August September October November December".split(" "), da: "januar februar marts april maj juni juli august september oktober november december".split(" "), ar: MONTHS.ar};
const DATE = new RegExp(`\\b(?:(\\d{1,2}) )?(${MONTHS.en.join("|")}|${FULL.en.join("|")}) (\\d{4})\\b`, "g");
/** A text in which every date ("27 Dec 2026", "Dec 2026") is a place {d1}, {d2} …: one entry of the memory serves all days. */
export const undated = (key, D = []) => key.replace(DATE, (m, d, mon, y) => `{d${D.push([d, MONTHS.en.indexOf(mon.slice(0, 3)), y, mon.length > 3])}}`);
const day = (lang, [d, m, y, full]) => (d ? d + (lang === "da" ? ". " : " ") : "") + (full ? FULL : MONTHS)[lang][m] + " " + y;
/** The translation of a text that the memory holds with other numbers. */
function other(M, lang, key) {
  const [k, N] = counted(key), e = N.length && M.get("#" + k); if (!e || !e[lang]) return null; const to = new Map(); for (const [i, a] of e.N.entries()) { if (to.has(a) && to.get(a) !== N[i]) return null; to.set(a, N[i]); }
  return e[lang].replace(/(^|[^A-Za-zΑ-ω\d.,<\/{])(\d+(?:[.,]\d+)*)(?![\d}>])/g, (m, a, n) => a + (to.get(n) ?? n));
}
/** The translation of a text, or null. where: the file that holds the text. */
export function look(M, lang, key, where = "") {
  const one = k => M.get(where + "|" + k)?.[lang] ?? M.get(k)?.[lang], L = line(key).trim(), t = one(key) ?? one(L) ?? other(M, lang, L); if (t != null) return t;
  const al = NAMES.exec(L); if (al) return al[1] + {da: " m.fl.", ar: " وآخرون"}[lang];
  const D = [], k = undated(L, D); if (D.length) { const u = k.replace(/\{d\d+\}/g, "").match(LETTER) ? one(k) ?? other(M, lang, k) : k; if (u != null) return u.replace(/\{d(\d+)\}/g, (m, n) => day(lang, D[n - 1])); }
  return joined(M, lang, L, where);
}
/** The first author of a paper: "Keith et al." */
const NAMES = /^((?:(?:van|de|den|der|von|la|le|di|da|dos) )*\p{Lu}[^\d<>{}:;,()“”]*) et al\.$/u;
/** Texts that a program puts together from others: titles of pages ("… · Mohammadreza Jahanbakhsh"), labels of pictures, summaries with key figures, rows of a chart by decade. */
const KINDS = new Set(["SSRN", "Code", "Grant", "Calculator", "Tool", "Project"]);
const FRONT = ["Illustration: ", "Rendering of my CAD model: ", "CAD model of "], FIGURES = " Key figures: ";
function joined(M, lang, key, where) {
  const part = k => !letters(k) || same(k) ? k : look(M, lang, k, where), all = (L, by) => { const T = L.map(part); return T.some(t => t == null) ? null : T.join(by); };
  if (key.includes(" · ") && !/<\/?\d/.test(key)) return all(key.split(" · "), " · ");
  const row = /^([^:<>{}]+): ((?:1[5-9]|20)\d0s [^,<>{}]+(?:, (?:1[5-9]|20)\d0s [^,<>{}]+)+)$/.exec(key);                       // a chart read aloud, decade by decade: "The real Denmark: 1850s 0%, 1860s 37%"
  if (row) { const h = part(row[1]), T = row[2].split(", ").map(part); return h == null || T.some(t => t == null) ? null : h + ": " + T.join(lang === "ar" ? "، " : ", "); }
  const c = /^(SSRN|Code|Grant|Calculator|Tool|Project|(?:[A-Z&][\w&]*|of|and|for)(?: (?:[A-Z&][\w&]*|of|and|for|in|the))*): (.+)$/.exec(key); if (c && KINDS.has(c[1]) || c && M.get(c[1])?.[lang] === c[1]) { const a = part(c[1]), t = part(c[2]); if (a != null && t != null) return a + ": " + t; }
  const f = FRONT.find(x => key.startsWith(x)); if (f) { const a = M.get(f.trim())?.[lang], t = part(key.slice(f.length)); return a == null || t == null ? null : a + " " + t; }
  const i = key.indexOf(FIGURES); if (i < 0 || !key.endsWith(".")) return null;
  const S = part(key.slice(0, i)), F = M.get(FIGURES.trim())?.[lang], L = key.slice(i + FIGURES.length, -1).split("; "), out = []; if (S == null || F == null) return null;
  for (let a = 0; a < L.length;) { let b = L.length, t = null; for (; b > a; b--) if ((t = part(L.slice(a, b).join("; "))) != null) break; if (t == null) return null; out.push(t); a = b; }
  return S + " " + F + " " + out.join(lang === "ar" ? "؛ " : "; ") + ".";
}

/* ---------- markup that is set again after the translation ---------- */
const FORMULA = /\b(CO|CeO|HCO|CH|CuCl|NH|H|O|N)([2-4])(?=(?:OH?)?(?!\w))/g;                        // H2, H2O, CH3OH
/** Chemical formulas and short words with hyphens without the tags that only set them. */
export const html = s => s.replace(/\b(CO|CeO|HCO|CH|CuCl|NH|H|O|N)<sub>([2-4])<\/sub>/g, "$1$2").replace(/<span class="nb">([^<]*)<\/span>/g, "$1");
const formulas = s => s.replace(/<(script|style|svg|code|pre|sub|title|math|option|textarea)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g, m => m[0] === "<" ? m : m.replace(FORMULA, "$1<sub>$2</sub>"));
/** Texts that stay as they are: names of works and of persons stand in the memory with "="; nothing is left out by rule. */
export const skipText = () => false;
const LD = /^(name|headline|description|alternativeHeadline|jobTitle|articleSection|about|text|caption|abstract|featureList|knowsAbout|keywords|disambiguatingDescription|applicationCategory|genre|award|credentialCategory|educationalLevel|measurementTechnique|variableMeasured|learningResourceType|teaches|gamePlatform)$/;
/** Works, persons, places and programs keep their names. */
export const keepLd = o => /^(Person|ScholarlyArticle|Organization|CollegeOrUniversity|Periodical|SoftwareApplication|SoftwareSourceCode|Place|PostalAddress|Language)$/.test([o["@type"]].flat()[0]) && !/mrezajbh\.dk\/(tool|game)/.test(o.url || o["@id"] || "");
export const skipLd = (key, v) => !LD.test(key) || /^https?:/.test(v);

/** The links of the switch between the languages (class lng-m in the header, nav-l in the menu), the same markup as in assets/js/site.js. */
const switcher = (name, lang, have, more) => [["en", "English"], ...Object.entries(LANGS).map(([l, o]) => [l, o.name])].filter(([l]) => l === "en" || have.includes(l))
  .map(([l, n]) => `<a href="${lang === "en" ? "" : "../"}${l === "en" ? "" : l + "/"}${name}" hreflang="${l}" lang="${l}"${l === lang ? " aria-current=\"true\"" : ""}${more}>${n}</a>`).join("");
const SWITCH = /(<(span|div) class="(?:nav-l|lng-m)">)([\s\S]*?)(<\/\2>)/g, CODE = /(<details class="lng">[\s\S]*?<span>)[A-Z]{2}(?=<\/span><\/summary>)/g;

/* ---------- one page ---------- */
const BAKED = /<(\w+)\b([^>]*?\bid="([\w-]+)"[^>]*)><!--pre-->([\s\S]*?)<!--\/pre--><\/\1>/g;
/** o: {lang, M, has(asset) -> bool: a translated copy of the file exists, ready(page) -> bool, old: the page as it stands, missing: Set} */
export function translate(src, name, o) {
  const {lang, M} = o, da = lang === "da", home = SITE + lang + "/", own = n => home + (n === "index.html" ? "" : n);
  const num = (s, body) => da ? danish(s) : body ? isolate(s) : s, miss = k => o.missing?.add(k);
  const get = (k, body) => { if (!letters(k) || same(k)) return num(k, body); const t = look(M, lang, k, name); if (t == null) { miss(k); return null; } return num(t, body); };
  const text = s => {
    const L = [...pieces(s).map(p => ({...p, body: 1})), ...words(s)].sort((x, y) => y.a - x.a);
    for (const p of L) { const t = get(p.key, true); if (t == null) continue; const x = hard(s.slice(p.a, p.b), fill(t, p, !p.body)); if (decode(x) !== decode(s.slice(p.a, p.b))) s = s.slice(0, p.a) + x + s.slice(p.b); }
    return math(code(s));
  };
  // a formula or a reaction that a page sets as code (the lists "How it is calculated" and "Reactions" of a calculator) is a text for the reader:
  // the memory holds such a line as a whole, as the calculator writes it. Program text has no entry and stays as it is.
  const code = s => s.replace(/(<code\b[^>]*>)([^<]+)(<\/code>)/g, (x, a, t, z, at) => {
    const k = decode(t).trim(), to = M.get(name + "|" + k)?.[lang] ?? M.get(k)?.[lang] ?? (same(k) ? k : null); if (to != null) return a + encode(num(to, true)) + z;
    if (/\p{Ll}{3}/u.test(k) && (/\bclass="e"/.test(a) || s.lastIndexOf('<ul class="b-rx">', at) > s.lastIndexOf("</ul>", at))) miss(k); return x; });
  // an equation: a word in it (<mtext>) is a text for the reader, and a number (<mn>) gets the decimal sign of the language
  const math = s => s.replace(/<math\b[\s\S]*?<\/math>/g, m => rtl(m
    .replace(/<mtext>([^<]*)<\/mtext>/g, (x, t) => { const k = t.trim(); if (!/\p{L}{2}/u.test(k) || same(k)) return x; const to = look(M, lang, k, name); return to == null ? x : "<mtext>" + t.replace(k, to) + "</mtext>"; })
    .replace(/<mn>([^<]*)<\/mn>/g, (x, n) => da ? "<mn>" + danish(n) + "</mn>" : x)));
  // an equation of Arabic words alone ("net = given off − taken out") is read from the right like the words; one with symbols stays as it is
  const rtl = m => lang === "ar" && !/<m[in]\b/.test(m) && /<mtext>[^<]*[\u0600-\u06ff]/.test(m) && !/<mtext>[^<]*[A-Za-z]/.test(m) ? m.replace(/^<math\b(?![^>]*\bdir=)/, '<math dir="rtl"') : m;
  const paths = s => s.replace(/(["'(\s,])(?:\.\/)?assets\/([\w./-]*)/g, (m, a, p) => o.has("assets/" + p) ? m : a + "../assets/" + p)
    .replace(/(\bhref=")((?:feed\.xml|favicon\.ico|sitemap\.xml|robots\.txt|assets\/[^"]*\.(?:csv|md|pdf))")/g, (m, a, b) => a + "../" + b.replace(/^\.\.\//, ""))
    .replace(/(\bhref=")([a-z0-9-]+\.html)(?=["#?])/g, (m, a, p) => o.ready(p) ? m : a + "../" + p);

  // the links to the other languages stay out of the translation: they are written for this page and this language
  const have = Object.keys(LANGS).filter(l => new RegExp(`<link rel="alternate" hreflang="${l}"`).test(src)), hold = s => s.replace(SWITCH, "$1$4").replace(CODE, "$1"), langs = s => s.replace(SWITCH, (m, a, t, b, z) => a + switcher(name, lang, have, "") + z).replace(/(<details class="lng">[\s\S]*?<span>)(?:[A-Z]{2})?(?=<\/span><\/summary>)/g, "$1" + lang.toUpperCase());
  // the texts that scripts render: kept from the translated page, else translated like the rest
  const kept = {}; if (o.old) for (const m of o.old.matchAll(BAKED)) kept[m[3]] = m[4];
  const slots = []; let s = html(src).replace(BAKED, (m, tag, attrs, id, body) => { slots.push(langs(id in kept ? kept[id] : paths(formulas(text(hold(body)))))); return `<${tag}${attrs}><!--slot ${slots.length - 1}--></${tag}>`; });

  const at = s.indexOf("<body"); let head = s.slice(0, at), body = s.slice(at);
  head = head.replace(/<html lang="en"/, `<html lang="${lang}"${LANGS[lang].dir}`)
    .replace(/<title>([\s\S]*?)<\/title>/, (m, t) => `<title>${encode(get(line(decode(t)).trim()) ?? decode(t))}</title>`)
    .replace(/(<meta (?:name|property)="(?:description|og:title|og:description|og:image:alt)" content=")([^"]*)"/g, (m, a, t) => a + quote(get(line(decode(t)).trim()) ?? decode(t)) + "\"")
    .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")https:\/\/mrezajbh\.dk\/([^"]*)"/g, (m, a, p) => a + home + p + "\"")
    .replace(/(<meta property="og:type"[^>]*>)/, `$1\n<meta property="og:locale" content="${LANGS[lang].locale}">`)
    .replace(/(<link rel="alternate" type="application\/atom\+xml") /, "$1 hreflang=\"en\" ")
    .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, j, z) => a + JSON.stringify(ld(JSON.parse(j)), null, /\n/.test(j.trim()) ? 1 : 0).replace(/<\//g, "<\\/") + z);
  function ld(v, key = "", kept = false) {
    if (Array.isArray(v)) return v.map(x => ld(x, key, kept));
    if (v && typeof v === "object") { const r = {}, own = keepLd(v); for (const k in v) r[k] = k === "inLanguage" ? lang : ld(v[k], k, own); return r; }
    if (typeof v !== "string") return v;
    const u = /^https:\/\/mrezajbh\.dk\/([\w-]+\.html)?(#[\w-]+)?$/.exec(v); if (u) return u[1] && o.ready(u[1]) ? home + v.slice(SITE.length) : !u[1] && !u[2] && /^(item|mainEntityOfPage)$/.test(key) ? home : v;
    return key === "name" && kept || skipLd(key, v) || !letters(v) || same(v) ? v : get(line(v).trim()) ?? v;
  }
  if (lang === "ar") head = head.replace(/(<link rel="preload" href=")assets\/fonts\/archivo-var\.woff2("[^>]*>)/, "$1assets/fonts/arabic-var.woff2$2\n$&").replace(/([\s\S]*<link rel="stylesheet"[^>]*>)/, `$1\n<link rel="stylesheet" href="assets/css/ar.css">\n<script src="assets/js/rtl.js"></script>`);
  s = langs(paths(head + formulas(text(hold(body)))));
  return s.replace(/<!--slot (\d+)-->/g, (m, n) => `<!--pre-->${slots[n]}<!--/pre-->`);
}

/* ---------- data files with words ---------- */
/** A copy of a data file in which every text that the memory knows is translated. */
export function data(src, lang, M, where = "") {
  // Arabic: in a sentence a value keeps its unit beside it, as in the pages. A text without Arabic letters stays as it is: it may be a name that a script compares.
  const da = lang === "da", ar = t => lang === "ar" && /[\u0600-\u06ff]/.test(t) ? isolate(t) : t; const go = v => {
    if (Array.isArray(v)) return v.map(go); if (v && typeof v === "object") { const r = {}; for (const k in v) r[k] = go(v[k]); return r; } if (typeof v !== "string" || !letters(v) || /^[a-z][a-z0-9_-]*$/.test(v)) return v;   // one small word is a name for the program
    if (/<[a-z]/.test(v)) { let s = v; for (const p of [...pieces(v).map(p => ({...p, body: 1})), ...words(v)].sort((x, y) => y.a - x.a)) { const t = look(M, lang, p.key, where); if (t != null) s = s.slice(0, p.a) + fill(da ? danish(t) : p.body ? ar(t) : t, p, !p.body) + s.slice(p.b); } return s; }
    const t = look(M, lang, v, where); return t == null ? v : da ? danish(t) : ar(t); };
  return JSON.stringify(go(JSON.parse(src)));
}

/* ---------- the site ---------- */
export const isPage = f => /^[\w-]+\.html$/.test(f) && !/^(project|design|404|google[0-9a-f]+)\.html$/.test(f) && !f.startsWith("zz-");
/** languages.json: {"da": ["index.html", "project-*.html", …], "ar": […]}: the pages that exist in a language. */
export function ready(root, lang) {
  const L = JSON.parse(fs.readFileSync(path.join(root, "tools/i18n/languages.json"), "utf8"))[lang] || [], R = L.map(x => new RegExp("^" + x.replace(/\./g, "\\.").replace(/\*/g, ".*") + "$"));
  return n => isPage(n.replace(/\*/g, "x")) && R.some(r => r.test(n.replace(/\*/g, "x")));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), check = args.includes("--check"), only = args.filter(a => a.endsWith(".html")), root = path.resolve(args.find(a => a.startsWith("--root="))?.slice(7) || path.join(HERE, "../..")), M = memory(); let bad = 0, wrote = 0, n = 0; const missing = new Set();
  const all = fs.readdirSync(root).filter(isPage).sort();
  for (const lang of Object.keys(LANGS)) {
    const is = ready(root, lang), dir = path.join(root, lang), list = all.filter(is); if (!list.length) continue; fs.mkdirSync(dir, {recursive: true});
    for (const f of list) {
      if (only.length && !only.includes(f)) continue; const to = path.join(dir, f), old = fs.existsSync(to) ? fs.readFileSync(to, "utf8") : ""; n++;
      const s = translate(fs.readFileSync(path.join(root, f), "utf8"), f, {lang, M, old, missing, ready: is, has: p => fs.existsSync(path.join(dir, p)) && !p.endsWith("/")});
      if (s !== old) { if (check) { bad++; console.log("out of date: " + lang + "/" + f); } else { fs.writeFileSync(to, s); wrote++; } }
    }
    if (!only.length) for (const f of fs.readdirSync(dir)) if (f.endsWith(".html") && !list.includes(f)) { if (check) { bad++; console.log("no page any more: " + lang + "/" + f); } else fs.rmSync(path.join(dir, f)); }
  }
  // the map of the site: a translated page has the date of its English page
  const map = path.join(root, "sitemap.xml"); if (!only.length && fs.existsSync(map)) {
    const s = fs.readFileSync(map, "utf8"), rows = [...s.matchAll(/<url><loc>https:\/\/mrezajbh\.dk\/([\w-]*(?:\.html)?)<\/loc><lastmod>([^<]*)<\/lastmod><\/url>/g)].map(m => [m[1], m[2]]);
    const more = Object.keys(LANGS).flatMap(l => { const is = ready(root, l); return rows.filter(([f]) => is(f || "index.html")).map(([f, d]) => `  <url><loc>${SITE}${l}/${f}</loc><lastmod>${d}</lastmod></url>`); });
    const x = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...rows.map(([f, d]) => `  <url><loc>${SITE}${f}</loc><lastmod>${d}</lastmod></url>`), ...more].join("\n")}\n</urlset>\n`;
    if (x !== s) { if (check) { bad++; console.log("out of date: sitemap.xml"); } else { fs.writeFileSync(map, x); wrote++; } }
  }
  if (missing.size) { console.log(missing.size + " pieces without a translation, for example:"); for (const k of [...missing].slice(0, 12)) console.log("  " + k.slice(0, 140)); if (check) bad += missing.size; }
  console.log(`${n} pages read, ${check ? bad + " faults" : wrote + " files written"}`); if (check && bad) process.exit(1);
}
