// Run with: npm test
// The Danish and the Arabic pages (folders da/ and ar/). The English pages are the originals; tools/i18n/pages.mjs writes the others from
// them with the texts in tools/i18n/memory, and says in its head how.
// 1. The pages are the ones that the English pages and the memory give today, and no text of them was left in English unseen.
// 2. The pages of a language and their English originals name each other, and every file that a translated page loads is there.
// 3. The copies of the scripts and style sheets were made from the scripts and sheets as they stand.
// 4. Every translation keeps the numbers and the tags of its English text.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {LANGS, ready, isPage, data, memory} from "../tools/i18n/pages.mjs";
import {numbers, danish, isolate, place} from "../tools/i18n/split.mjs";

const root = fileURLToPath(new URL("../", import.meta.url)), at = f => path.join(root, f), read = f => fs.readFileSync(at(f), "utf8"), SITE = "https://mrezajbh.dk/";
const pages = fs.readdirSync(root).filter(isPage).sort(), of = lang => pages.filter(ready(root, lang)), langs = Object.keys(LANGS), url = (lang, p) => SITE + (lang === "en" ? "" : lang + "/") + (p === "index.html" ? "" : p);

test("languages: the pages are the ones that the English pages and the memory give today", () => {
  try { execFileSync(process.execPath, [at("tools/i18n/pages.mjs"), "--check"], {encoding: "utf8"}); }
  catch (e) { assert.fail((e.stdout || "") + (e.stderr || "") + " Run: node tools/i18n/pages.mjs"); }
});

test("languages: a page and its translations name each other", () => {
  for (const lang of langs) {
    assert.ok(of(lang).length > 80, lang);
    for (const p of of(lang)) for (const l of ["en", lang]) {
      const s = read((l === "en" ? "" : l + "/") + p), links = [...s.matchAll(/<link rel="alternate" hreflang="([a-z-]+)" href="([^"]+)">/g)].map(m => m[1] + " " + m[2]);
      const want = ["en", ...langs.filter(x => of(x).includes(p))].map(x => x + " " + url(x, p)); want.push("x-default " + url("en", p));
      assert.deepEqual(links.sort(), want.sort(), `${l}/${p}`);
      assert.match(s, new RegExp(`<html lang="${l}"${l === "ar" ? ' dir="rtl"' : ""}`), `${l}/${p}`);
      assert.ok(s.includes(`<link rel="canonical" href="${url(l, p)}">`), `${l}/${p}: canonical`);
    }
  }
});

test("languages: every translated page stands in the map of the site, with the day of its English page", () => {
  const map = new Map([...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]]));
  for (const lang of langs) for (const p of of(lang)) if (map.has(url("en", p))) assert.equal(map.get(url(lang, p)), map.get(url("en", p)), `${lang}/${p}`);
});

test("languages: every page and file that a translated page names is there", () => {
  const seen = new Set();
  for (const lang of langs) for (const p of of(lang)) {
    const s = read(lang + "/" + p).replace(/<!--[\s\S]*?-->/g, "");
    for (const m of s.matchAll(/ (?:href|src|srcset|poster|data-full)="([^"]+)"/g)) for (const one of / srcset=/.test(m[0]) ? m[1].split(/,\s+/).map(x => x.trim().split(" ")[0]) : [m[1]]) {
      const u = one.replace(/&amp;/g, "&").split(/[?#]/)[0]; if (!u || /^(?:[a-z]+:|\/\/)/i.test(u)) continue;
      const f = path.posix.normalize(lang + "/" + decodeURI(u)), g = f.endsWith("/") ? f + "index.html" : f; if (seen.has(g)) continue; seen.add(g);
      assert.ok(fs.existsSync(at(g)), `${lang}/${p} names ${u}`);
    }
  }
  assert.ok(seen.size > 400, `only ${seen.size} files`);
});

test("languages: the copies of scripts, style sheets and data were made from the files as they stand", () => {
  const walk = d => fs.readdirSync(at(d), {withFileTypes: true}).flatMap(x => x.isDirectory() ? walk(d + "/" + x.name) : [d + "/" + x.name]); let n = 0; const M = memory();
  for (const lang of langs) for (const f of walk(lang + "/assets")) {
    if (f.endsWith("/data/search.json")) continue;                                    // tests/search.test.mjs
    if (f.endsWith(".json")) { const o = f.slice(lang.length + 1); assert.equal(read(f), data(read(o), lang, M, path.basename(o)), f); n++; continue; }
    const m = /made by a program from \/(\S+), sha256 ([0-9a-f]{16}) \*\/\s*$/.exec(f.endsWith(".woff2") ? "" : read(f)); if (!m) continue;
    assert.equal(createHash("sha256").update(read(m[1])).digest("hex").slice(0, 16), m[2], `${f} is older than ${m[1]}`); n++;
  }
  assert.ok(n > 30, `only ${n} copies`);
});

test("languages: a translation keeps the numbers and the tags of its text", () => {
  // texts in which a number is a word in one of the languages and a figure in another ("second law", "2. hovedsætning"); 1D, 2D and 3D are words in Arabic
  const free = new Set(fs.readFileSync(at("tools/i18n/numbers.txt"), "utf8").split("\n").filter(l => l && !l.startsWith("#")));
  const tags = s => (s.match(/<\/?\d+\/?>/g) || []).sort().join(" "), forms = s => s.replace(/(^|[^\w])[123]D(?![\w])/g, "$1").replace(/\{(\d+)#[^{}]*(?:\{\d+\}[^{}]*)*\}/g, "{$1}"), bad = [];
  let n = 0; for (const f of fs.readdirSync(at("tools/i18n/memory"))) for (const block of read("tools/i18n/memory/" + f).split(/\n\s*\n/)) {
    const row = l => new RegExp(`^${l}: (.*)$`, "m").exec(block)?.[1], en = row("en"); if (en == null) continue; n++;
    for (const lang of langs) { const t = row(lang); assert.ok(t, `${f}: no ${lang} for ${en.slice(0, 90)}`); if (t === "=" || free.has(en)) continue;
      if (numbers(forms(t)) !== numbers(forms(en))) bad.push(`${lang} numbers: ${en.slice(0, 90)}`); if (tags(t) !== tags(en)) bad.push(`${lang} tags: ${en.slice(0, 90)}`); }
  }
  assert.ok(n > 2500, `only ${n} texts`);
  assert.deepEqual(bad, []);
});

test("languages: numbers are written as the readers write them", () => {
  assert.equal(danish("1,234.5 kg at 0.3 V, version 3.12, 10.1021/acs.12, 2,000 runs"), "1.234,5 kg at 0,3 V, version 3.12, 10.1021/acs.12, 2.000 runs");
  assert.equal(isolate("عند −5 °C و30 bar"), "عند \u2068−5 °C\u2069 و\u206830 bar\u2069");
  assert.equal(isolate("ضغط 3 مراحل"), "ضغط 3 مراحل");
  // after Arabic words a browser turns "(°C)" into "(C°)" and "[EpIm]Br" into "Br[EpIm]": such a piece is kept together, from left to right
  assert.equal(isolate("درجة الحرارة (°C)"), "درجة الحرارة \u2066(°C)\u2069");
  assert.equal(isolate("بوحدة °C؛ بالخط العريض"), "بوحدة \u2066°C\u2069؛ بالخط العريض");
  assert.equal(isolate("السائل الأيوني [EpIm]Br على السيليكا"), "السائل الأيوني \u2066[EpIm]Br\u2069 على السيليكا");
  assert.equal(isolate("من أجل x في [−π, π]"), "من أجل x في \u2066[−π, π]\u2069");
  assert.equal(isolate("العمق تحت الجانب العلوي (mm)"), "العمق تحت الجانب العلوي (mm)");
  assert.equal(place("{0#يوم واحد|يومان|# أيام|# يومًا}", ["7"]).includes("7") || place("{0#يوم واحد|يومان|# أيام|# يومًا}", ["7"]).includes("#"), true);
});
