// Run with: npm test
// The search box of the site (assets/js/search.js) and its index (assets/data/search.json, written by
// tools/search_index.py from the pages).
// 1. The index is the one that the pages give today, and it is whole: every page of sitemap.xml has an entry, every
//    entry opens a file that exists, every anchor is an id of that file, and every entry has a small picture.
// 2. The comparison of words behaves as it must: marks, low numbers, spelling, plurals, numbers.
// 3. Known queries find the page they must find, and every word of a query must be found.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {plain, words, stem, prepare, find, marks, piece, quote} from "../assets/js/search.js";

const root = new URL("../", import.meta.url), read = name => fs.readFileSync(new URL(name, root), "utf8");
const data = JSON.parse(read("assets/data/search.json")), index = prepare(data);
const first = (query, n = 1) => find(index, query).results.slice(0, n).map(r => r.url);
const pagesOf = () => [...read("sitemap.xml").matchAll(/<loc>https:\/\/mrezajbh\.dk\/([^<]*)<\/loc>/g)].map(m => m[1] || "./").filter(p => !/^(?:da|ar)\//.test(p));

test("search index: it is the index that the pages give today", () => {
  let out;
  try { out = execFileSync("python3", ["-I", "-B", fileURLToPath(new URL("tools/search_index.py", root)), "--check"], {encoding: "utf8"}); }
  catch (e) { assert.fail((e.stdout || "") + (e.stderr || e.message) + " Run: python3 tools/search_index.py"); }
  assert.match(out, /up to date/);
});

test("search index: every page of sitemap.xml has an entry, once", () => {
  const urls = data.entries.map(e => e.u);
  for (const p of pagesOf()) assert.equal(urls.filter(u => u === p).length, 1, p);
  assert.equal(new Set(urls).size, urls.length, "an address stands twice");
});

test("search index: every entry opens a file that exists, and every anchor is an id of that file", () => {
  const html = {}, page = name => html[name] ??= read(name);
  let anchors = 0;
  for (const e of data.entries) {
    const [path, hash] = e.u.split("#"), name = path.split("?")[0].replace(/^\.\/$/, "index.html");
    assert.ok(fs.existsSync(new URL(name, root)), `${e.u}: no file ${name}`);
    for (const a of [hash, ...e.s.map(s => s[0])].filter(Boolean)) { anchors++; assert.ok(page(name).includes(` id="${a}"`), `${name} has no id "${a}"`); }
    assert.ok(e.t && e.k, `${e.u}: title and kind`);
    for (const s of e.s) assert.equal(s.length, 3);
  }
  assert.ok(anchors > 100, `only ${anchors} anchors`);
});

test("search index: the collections are whole, and the resume is found by its title only", () => {
  const n = k => data.entries.filter(e => e.k === k).length;
  const topics = [...read("literature.html").matchAll(/<section class="tp" id="/g)].length, cards = [...read("tools.html").matchAll(/<li class="tcard/g)].length;
  assert.ok(topics > 0 && cards > 0);
  assert.equal(n("Papers"), topics, "topics of the literature page");
  assert.equal(n("Tool"), cards, "tools of the Tools page");
  const cv = data.entries.find(e => e.u === "cv.html");
  assert.deepEqual([cv.d, cv.s], ["", []]);
  for (const e of data.entries) if (/^(project|design|post|tool)-[^#?]*$/.test(e.u)) assert.ok(e.s.some(s => s[2].length > 40), `${e.u}: no text`);
});

test("search index: every entry names the small picture of its page, and the picture is there", () => {
  for (const e of data.entries) {
    assert.match(e.p || "", /^(pj|cad|tl|page)-[a-z0-9-]+$/, `${e.u}: no picture`);
    for (const t of ["avif", "webp"]) assert.ok(fs.existsSync(new URL(`assets/img/xs/${e.p}.${t}`, root)), `${e.u}: no file ${e.p}.${t}`);
  }
  const is = (u, p) => assert.equal(data.entries.find(e => e.u === u)?.p, p);
  is("project-hydrogen-tank-explosion.html", "pj-hydrogen-tank-explosion"); is("design-three-pass-mw.html", "cad-three-pass-mw"); is("tool-gas-compression.html", "tl-gas-compression"); is("./", "page-home");
});

test("search: text is compared without marks, case and low numbers, and keeps its length", () => {
  assert.equal(plain("CO₂ in Sønderborg, Koç"), "co2 in sonderborg  koc");
  assert.equal(plain("Power-to-X"), "power to x");
  assert.equal(plain("2.45 GHz, 1,134 EUR."), "2.45 ghs  1,134 eur ");
  for (const s of ["Heyrovsky–Volmer ½ ﬁ 😀 É\u0301", "", "a", "CeO₂–TiC/Nafion®"]) assert.equal(plain(s).length, s.length, s);
  assert.equal(plain("electrolyzer"), plain("electrolyser"));
  assert.deepEqual(words("  The the PEM  a "), ["the", "pem"]);
  assert.deepEqual(words("x"), ["x"]);
  assert.equal(stem("datasets"), "dataset"); assert.equal(stem("gas"), "gas"); assert.equal(stem("process"), "process");
});

test("search: words are found at the start of a word only, and the places are those of the text", () => {
  const text = "Gliding arc plasma\nSearch the arcs of Mars", p = plain(text);
  assert.deepEqual(marks(p, ["arc"]).map(([a, b]) => text.slice(a, b)), ["arc", "arcs"]);       // not the arc of "Search" or "Mars"
  const c = piece(text, p, ["mars"]);
  assert.equal(text.slice(c.at, c.at + 4), "Mars");
  assert.equal(quote(text, p, p.indexOf("gliding")), "Gliding arc plasma");                     // a quote stays on its line
  assert.equal(quote("cost of ammonia (LCOA), per tonne", plain("cost of ammonia (LCOA), per tonne"), 0), "cost of ammonia");
});

test("search: known queries find their page first", () => {
  for (const [query, url] of [
    ["levelized cost", "tool-levelized-cost.html"], ["LCOE", "tool-levelized-cost.html"], ["reaction equilibrium", "tool-reaction-equilibrium.html"],
    ["ammonia plant", "tool-ammonia-plant.html"], ["e-methanol plant", "tool-e-methanol-plant.html"], ["neutron imaging", "project-neutron-imaging-psi.html"], ["PEM electrolyser", "tool-pem-electrolyzer.html"], ["fuel cell", "tool-pem-fuel-cell.html"], ["gliding arc", "tool-gliding-arc-co2.html"], ["microwave plasma", "tool-microwave-plasma-co2.html"],
    ["minimum work", "tool-co2-capture-minimum-work.html"], ["reduced electric field", "tool-dbd-plasma-ammonia.html"], ["Betz limit", "tool-wind-solar-fuel.html#method"],
    ["2.45 GHz", "design-mw-co2-plasma.html"], ["Fridman", "literature.html#gliding-arc"], ["publications", "publications.html"], ["resume", "cv.html"],
  ]) assert.equal(first(query)[0], url, query);
  const lasting = find(index, "gliding arc").results.map(r => r.url).filter(u => !u.startsWith("post-"));   // without the posts: their number grows every day
  assert.ok(lasting.slice(0, 6).includes("literature.html#gliding-arc"), "the key papers on gliding arcs");
  assert.ok(first("gliding arc", 6).some(u => u.startsWith("design-")), "a gliding arc design");
  assert.ok(first("exchange current density", 3).includes("project-pem-fuel-cell-model.html#hydrogen-oxidation"), "a section with an anchor");
});

test("search: every word must be found; where no page holds all, those that hold some are given and marked as such", () => {
  const index0 = find(index, "methanol"), both = find(index, "methanol synthesis"), none = find(index, "qqqqzz"), some = find(index, "methanol qqqqzz");
  assert.ok(index0.all && index0.results.length > 5);
  assert.ok(both.all && both.results.length > 0 && both.results.length <= index0.results.length);
  for (const r of both.results) { const t = [r.entry.pt, r.entry.pd, r.entry.pc, ...r.entry.secs.flatMap(s => [s.ph, s.px])].join(" "); for (const w of ["methanol", "synthes"]) assert.ok((" " + t).includes(" " + w), `${r.url} lacks ${w}`); }
  assert.deepEqual([none.all, none.results.length], [false, 0]);
  assert.ok(!some.all && some.results.length === index0.results.length);
  assert.deepEqual(find(index, "   ").results, []);
  const urls = find(index, "plasma").results.map(r => r.url);
  assert.equal(new Set(urls).size, urls.length, "an address stands twice in the results");
});

test("search index: the translated pages have indexes of their own, whole like the English one", () => {
  for (const lang of ["da", "ar"]) {
    const d = JSON.parse(read(`${lang}/assets/data/search.json`));
    assert.deepEqual(d.entries.map(e => e.u.replace(/^\.\.\//, "") + " " + e.k), data.entries.map(e => e.u + " " + e.k), lang);
    let own = 0;
    for (const e of d.entries) {
      const name = e.u.split(/[?#]/)[0].replace(/\.\/$/, "index.html"), up = name.startsWith("../");
      assert.ok(fs.existsSync(new URL(`${lang}/${name}`, root)), `${lang}: no file for ${e.u}`);
      assert.equal(fs.existsSync(new URL(`${lang}/${name.replace("../", "")}`, root)), !up, `${lang}: ${e.u} has a translation, and the index does not lead to it`);
      if (!up) own++;
    }
    assert.ok(own > 80, `${lang}: only ${own} translated entries`);
  }
});

test("search: Danish and Arabic words", () => {
  assert.equal(plain("Brændselscelle på SDU"), "brandselscelle pa sdu");
  for (const t of ["الميثانول والهيدروجين", "محلّل كهربائي", "سنة ٢٠٢٦"]) assert.equal(plain(t).length, t.length);
  assert.deepEqual(words("الميثانول والهيدروجين"), ["ميثانول", "هيدروجين"]);                    // without "the" and "and the"
  assert.deepEqual(words("محلّل"), ["محلل"]);                                                    // without the mark of a doubled letter
  assert.deepEqual(words("٢٠٢٦"), ["2026"]);
  const top = (lang, q, n = 3) => find(prepare(JSON.parse(read(`${lang}/assets/data/search.json`))), q).results.slice(0, n).map(r => r.url.split("#")[0]);
  assert.ok(top("da", "brændselscelle", 6).includes("project-pem-fuel-cell-model.html"));
  assert.ok(top("da", "neutronbilleder").includes("project-neutron-imaging-psi.html"));
  assert.ok(top("ar", "ميثانول", 6).includes("project-plasma-co2-methanol.html"));               // behind the three tools on methanol, as in English
  assert.ok(top("ar", "الميثانول", 6).includes("project-plasma-co2-methanol.html"));
  assert.ok(top("ar", "methanol", 40).includes("project-plasma-co2-methanol.html"), "the English title is searched too");
});
