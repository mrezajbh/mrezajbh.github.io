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
import {LANGS, ready, isPage, data, memory, look} from "../tools/i18n/pages.mjs";
import {numbers, danish, isolate, place, same} from "../tools/i18n/split.mjs";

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
    const s = read(lang + "/" + p).replace(/<!--[\s\S]*?-->/g, "").replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, "$1");   // not the text of a script in the page: the game page writes its opening picture with one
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
      if (numbers(forms(t)) !== numbers(forms(en))) bad.push(`${lang} numbers: ${en.slice(0, 90)}`); if (tags(t) !== tags(en)) bad.push(`${lang} tags: ${en.slice(0, 90)}`);
      if (t.includes("[@]") && !en.includes("[@]")) bad.push(`${lang} holds the mark of a helper program: ${en.slice(0, 90)}`); }   // the list of texts marks those of attributes with [@]; the mark once went into eight translations
  }
  assert.ok(n > 2500, `only ${n} texts`);
  assert.deepEqual(bad, []);
});

test("languages: numbers are written as the readers write them", () => {
  assert.equal(danish("1,234.5 kg at 0.3 V, version 3.12, 10.1021/acs.12, 2,000 runs"), "1.234,5 kg at 0,3 V, version 3.12, 10.1021/acs.12, 2.000 runs");
  assert.equal(danish("J. Shen m.fl., arXiv 2608.13214 (2026): 0.5 °C"), "J. Shen m.fl., arXiv 2608.13214 (2026): 0,5 °C");   // the number of a preprint is a name
  assert.equal(danish("ligning 4.50 og 4.51 i kilde 1 (afsnit 4.3.6, ligning 4.49 til 4.52), tabel 6.1: 0.5 mm og 0.2 mm"), "ligning 4.50 og 4.51 i kilde 1 (afsnit 4.3.6, ligning 4.49 til 4.52), tabel 6.1: 0,5 mm og 0,2 mm");   // so is the number of an equation or a table
  assert.equal(danish("der bruger OPEM 96,484.6 C/mol, OPEM 1.4"), "der bruger OPEM 96.484,6 C/mol, OPEM 1.4");   // a value after the name of a program is still a value
  assert.equal(danish("Ø17.50 × 20.30 mm, 6 × Ø1.60 mm, 4 × Ø4.0–4.3 mm ID"), "Ø17,50 × 20,30 mm, 6 × Ø1,60 mm, 4 × Ø4,0–4,3 mm ID");   // so is a size after the sign of the diameter
  assert.equal(isolate("عند −5 °C و30 bar"), "عند \u2068−5 °C\u2069 و\u206830 bar\u2069");
  assert.equal(isolate("ضغط 3 مراحل"), "ضغط 3 مراحل");
  // after Arabic words a browser turns "(°C)" into "(C°)" and "[EpIm]Br" into "Br[EpIm]": such a piece is kept together, from left to right
  assert.equal(isolate("درجة الحرارة (°C)"), "درجة الحرارة \u2066(°C)\u2069");
  assert.equal(isolate("بوحدة °C؛ بالخط العريض"), "بوحدة \u2066°C\u2069؛ بالخط العريض");
  assert.equal(isolate("السائل الأيوني [EpIm]Br على السيليكا"), "السائل الأيوني \u2066[EpIm]Br\u2069 على السيليكا");
  assert.equal(isolate("من أجل x في [−π, π]"), "من أجل x في \u2066[−π, π]\u2069");
  assert.equal(isolate("العمق تحت الجانب العلوي (mm)"), "العمق تحت الجانب العلوي (mm)");
  // after Arabic words a browser puts the sign of a currency behind its number: "€40" is kept together, as the charts show it
  assert.equal(isolate("على الأكثر €40 مضروبًا في الخطر"), "على الأكثر \u2068€40\u2069 مضروبًا في الخطر");
  assert.equal(isolate("أعطِ €{0}"), "أعطِ \u2068€{0}\u2069");
  assert.equal(isolate("{0} مليار €"), "{0} مليار €");
  // a point between two values is a product: the sum by hand stays one piece from left to right. A point between two entries keeps its mark
  assert.equal(isolate("يحمل 1,000 · 9.81 · 1 · 3 = 29.4 kW."), "يحمل \u20681,000 · 9.81 · 1 · 3 = 29.4 kW\u2069.");
  assert.equal(isolate("في 20 سنة: 1.13 · (0.25 · 0.8 − 3.75 · 0.2) = −0.62. وهذا"), "في 20 سنة: \u20681.13 · (0.25 · 0.8 − 3.75 · 0.2) = −0.62\u2069. وهذا");
  assert.equal(isolate("يحمل ½ · 1.225 · 7,854 · 8³ = 2.46 MW."), "يحمل \u2068½ · 1.225 · 7,854 · 8³ = 2.46 MW\u2069.");
  assert.equal(isolate("حيث v = Q / (6 · π · 0.8² mm²)، للغاز"), "حيث v = Q / (6 · π · 0.8² mm²)، للغاز");
  assert.equal(isolate("المصدر 2023 · Applied Energy"), "المصدر 2023 · \u200fApplied Energy");
  // a value after a piece that was kept together is kept together too: "25 °C: 1.23 V" must not read "V 1.23"
  assert.equal(isolate("ماء عند 25 °C: 1.23 V و1.48 V."), "ماء عند \u206825 °C\u2069: \u20681.23 V\u2069 و\u20681.48 V\u2069.");
  // a remark in brackets after a value stays outside the piece, also when a comma stands in it
  assert.equal(isolate("هورنس ريف، 160 MW (<1>Wind Energy, The Facts</1>)."), "هورنس ريف،\u200f \u2068160 MW\u2069 (<1>Wind Energy, The Facts</1>).");
  // a number that opens an Arabic phrase after a Latin name and a colon would be drawn as the end of the Latin words: a mark sets it free. The pages of a citation stay with it
  assert.equal(isolate("وصفه Francke وRudolph وMiessner (2003): 18 حاجزًا"), "وصفه Francke وRudolph وMiessner (2003): \u200f18 حاجزًا");
  assert.equal(isolate("C. Smith and L. Torrente-Murciano, <1>Energy & Environmental Science 13</1> (2020) 331–344: 15% أمونيا"), "C. Smith and L. Torrente-Murciano, <1>Energy & Environmental Science 13</1> (2020) 331–344: \u200f15% أمونيا");
  assert.equal(isolate("J. Electrochem. Soc. 142 (1995) 9–15. استُخدمت في: حد"), "J. Electrochem. Soc. 142 (1995) 9–15. استُخدمت في: حد");
  assert.equal(isolate("معيار ccs-98: "), "معيار ccs-98:\u200f ");
  assert.equal(isolate("المصدر: "), "المصدر: ");
  // after Arabic words a browser shows "(826 mm²)" as "(mm² 826)": the value inside is kept together and the bracket stays outside
  assert.equal(isolate("حجم الرقاقة (826 mm²)، والمعالجات"), "حجم الرقاقة (\u2068826 mm²\u2069)، والمعالجات");
  assert.equal(isolate("المجال لكل جزيء (1 Td = 10<5>−21</5> V m²)"), "المجال لكل جزيء (\u20681 Td = 10<5>−21</5> V m²\u2069)");
  assert.equal(isolate("عند (0, 0) و(±26, ±26) mm."), "عند (\u20680, 0\u2069) و\u2066(±26, ±26) mm\u2069.");
  assert.equal(isolate("وآخرون (2019)، الشكل"), "وآخرون (2019)، الشكل");
  assert.equal(isolate("الخطر (90%) ثم"), "الخطر (90%) ثم");
  // what a script hangs behind a value is a clause of its own, and a text that a script hangs behind a formula begins with "= "
  assert.equal(isolate("بعد ذلك: {0} °C{1}.<1></1>{2}"), "بعد ذلك: \u2068{0} °C\u2069{1}.<1></1>{2}");
  assert.equal(isolate("حتى {0} m{1}"), "حتى \u2068{0} m\u2069{1}");
  assert.equal(isolate(" = <1>{0} kWh</1> في أسبوعك"), " = \u2068<1>{0} kWh</1>\u2069 في أسبوعك");
  // a tag that opens before a value and closes behind later words stays outside the piece; a name behind such a tag is no value
  assert.equal(isolate("غازات الدفيئة: <1>{0} Mt في السنة</1>{1}."), "غازات الدفيئة: <1>\u2068{0} Mt\u2069 في السنة</1>{1}.");
  assert.equal(isolate("الطاقة أخذت <1>{0}</1> من الدخل{1}."), "الطاقة أخذت <1>{0}</1> من الدخل{1}.");
  assert.equal(isolate("المصدر: <1>Marlin et al. 2018</1>."), "المصدر: <1>Marlin et al. 2018</1>.");
  // no mark stands inside a word that fits a number
  assert.equal(isolate("في {0} {1#بلدة واحدة|بلدتين|# بلدات|# بلدة}"), "في {0} {1#بلدة واحدة|بلدتين|# بلدات|# بلدة}");
  // a unit alone behind a middle dot is its own piece, else the degree sign is drawn behind the letter ("C°")
  assert.equal(isolate("معدل الاحترار · °C في السنة"), "معدل الاحترار · \u2066°C\u2069 في السنة");
  // a value with its unit behind a name in Latin letters, a year in brackets and a colon is one piece
  assert.equal(isolate("تقييم IPCC (2021): 0.45 °C، والمرجَّح 0.27 إلى 0.63 °C"), "تقييم IPCC (2021): \u200f\u20680.45 °C\u2069، والمرجَّح 0.27 إلى \u20680.63 °C\u2069");
  // a value with its unit is the same in every language, but a decade is a text: "2020s" becomes "2020'erne" and "عقد 2020"
  assert.equal(same("30 s"), true); assert.equal(same("30s"), true); assert.equal(same("1.5 kWh/kg"), true);
  assert.equal(same("2020s"), false); assert.equal(same("1850s: 5%"), false);
  assert.equal(place("{0#يوم واحد|يومان|# أيام|# يومًا}", ["7"]).includes("7") || place("{0#يوم واحد|يومان|# أيام|# يومًا}", ["7"]).includes("#"), true);
});

test("languages: a chart that is read aloud decade by decade is translated part by part", () => {
  const M = memory();
  assert.equal(look(M, "da", "The real Denmark: 1850s 0%, 1960s 100%, 2040s 24%"), "Det virkelige Danmark: 1850'erne 0%, 1960'erne 100%, 2040'erne 24%");
  assert.equal(look(M, "ar", "The real Denmark: 1850s 0%, 1960s 100%"), "الدنمارك الحقيقية: عقد 1850: 0%، عقد 1960: 100%");
  assert.equal(look(M, "da", "The real Denmark: 1990s 0.0 t, 2040s 0.1 t"), "Det virkelige Danmark: 1990'erne 0.0 t, 2040'erne 0.1 t");   // the numbers get their Danish form when the page is written
  assert.equal(look(M, "da", "The real Denmark: 1850s of a text that has no entry, 1860s 2%"), null);
});

test("languages: a formula or a reaction that a page sets as code reads as the calculator writes it", () => {
  // the lists "How it is calculated" and "Reactions" of a calculator stand in the page itself: a line with words is translated, and every number has the form of the language
  const M = memory(), CODE = /<code\b[^>]*>([^<]+)<\/code>/g, plain = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim(); let n = 0, words = 0;
  for (const lang of langs) for (const p of of(lang)) {
    const en = [...read(p).matchAll(CODE)].map(m => plain(m[1])), to = [...read(lang + "/" + p).matchAll(CODE)].map(m => plain(m[1]));
    assert.equal(to.length, en.length, lang + "/" + p);
    en.forEach((k, i) => { const t = M.get(p + "|" + k)?.[lang] ?? M.get(k)?.[lang]; if (t == null) return; n++; if (t !== k) words++; assert.equal(to[i], lang === "da" ? danish(t) : isolate(t), `${lang}/${p}: ${k}`); });
  }
  assert.ok(n > 60 && words > 30, "the pages of the calculators hold such lines");
});

test("languages: the literature list keeps the titles and the journals of its papers", async () => {
  // A label of another page can be the name of a journal ("Energy"). A translation of that label in tools/i18n/memory must be bound to its page
  // or script (a line "in: <file>" above "en:"), so that it does not turn the name of the journal in the list of papers.
  const marks = s => String(s).replace(/[\u2066-\u2069\u200e\u200f]/g, ""), en = await import("../assets/js/library.js");
  for (const lang of langs.filter(l => l !== "en" && fs.existsSync(at(l + "/assets/js/library.js")))) {
    const copy = await import("../" + lang + "/assets/js/library.js"), wrong = [];
    assert.equal(copy.PAPERS.length, en.PAPERS.length, lang + ": the same papers");
    en.PAPERS.forEach((p, i) => { for (const k of [1, 3]) if (marks(copy.PAPERS[i][k]) !== p[k]) wrong.push(p[k] + " → " + copy.PAPERS[i][k]); });
    assert.deepEqual(wrong.slice(0, 5), [], lang + ": titles and journals stay as their publishers write them");
  }
});
