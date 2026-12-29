// Run with: npm test
// The preview pictures that a shared link to the Tools page or to a tool page shows (assets/img/og/tools.jpg and
// tool-<id>.jpg), and their record assets/img/og/tool-cards.json, which says what stands in each picture.
// 1. Every tool page has a picture of its own, a JPEG of 1200 by 630 pixels, and names it with its size and a text.
// 2. A picture shows the title and the line of checks that the pages print today. A change of either makes this fail
//    until the picture is made again.
// 3. A picture that shows results of others names them, and assets/data/LICENSES.md holds their entry with the same
//    names and the same licence.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const root = new URL("../", import.meta.url), read = name => fs.readFileSync(new URL(name, root), "utf8");
const SITE = "https://mrezajbh.dk/", DIR = "assets/img/og/";
const rec = JSON.parse(read(DIR + "tool-cards.json"));
const plain = s => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#(?:39|x27);/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim();
const meta = (html, key) => { const m = html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`)); return m ? plain(m[1]) : undefined; };

// width and height of a JPEG file, from its first frame header
function jpegSize(b) {
  assert.equal(b.readUInt16BE(0), 0xffd8, "not a JPEG file");
  for (let i = 2; i + 9 < b.length;) {
    assert.equal(b[i], 0xff, "no marker at byte " + i);
    const m = b[i + 1];
    if (m === 0xff) { i++; continue; }                                                   // a fill byte
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  assert.fail("no frame header");
}

test("the homepages share the rendered CAD preview with localized descriptions", () => {
  const picture = "assets/img/studio/share.jpg";
  assert.deepEqual(jpegSize(fs.readFileSync(new URL(picture, root))), [1200, 630]);
  const descriptions = new Set();
  for (const prefix of ["", "da/", "ar/"]) {
    const page = prefix + "index.html", html = read(page);
    assert.equal(meta(html, "og:image"), SITE + picture, page);
    assert.equal(meta(html, "og:image:width"), "1200", page);
    assert.equal(meta(html, "og:image:height"), "630", page);
    const alt = meta(html, "og:image:alt");
    assert.match(alt, /MRGAP/, page);
    descriptions.add(alt);
  }
  assert.equal(descriptions.size, 3);
});

// the cards of the Tools page: address -> title and line of checks
const hub = read("tools.html"), cards = {};
for (const li of hub.match(/<li class="tcard[^"]*"[^>]*>[\s\S]*?<\/li>/g)) {
  const a = li.match(/<h3[^>]*>\s*<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/), k = li.match(/<p class="ck">([\s\S]*?)<\/p>/);
  cards[a[1]] = { title: plain(a[2]), checked: k ? plain(k[1]) : "" };
}
const toolPages = fs.readdirSync(root).filter(f => /^tool-[a-z0-9-]+\.html$/.test(f)).sort();

test("preview pictures: the Tools page and every tool page have one, and the record names no other page", () => {
  assert.ok(toolPages.length >= 11, "tool pages found: " + toolPages.length);
  assert.deepEqual(Object.keys(rec).sort(), [...toolPages, "tools.html"].sort());
  const files = Object.values(rec).map(r => r.picture);
  assert.equal(new Set(files).size, files.length, "two pages share a picture");
});

test("preview pictures: each is a JPEG file of 1200 by 630 pixels", () => {
  for (const [page, r] of Object.entries(rec)) {
    assert.match(r.picture, /^[a-z0-9-]+\.jpg$/, page);
    assert.deepEqual(jpegSize(fs.readFileSync(new URL(DIR + r.picture, root))), [1200, 630], r.picture);
  }
});

test("preview pictures: each page names its picture, the size and a text that says what the picture shows", () => {
  for (const [page, r] of Object.entries(rec)) {
    const html = read(page);
    assert.equal(meta(html, "og:image"), SITE + DIR + r.picture, page);
    assert.equal(meta(html, "og:image:width"), "1200", page);
    assert.equal(meta(html, "og:image:height"), "630", page);
    assert.equal(meta(html, "og:image:alt"), r.alt, page);
    assert.equal(meta(html, "twitter:card"), "summary_large_image", page);
    assert.ok(r.alt.includes(r.title), page + ": the text does not name the page");
    assert.equal((html.match(/property="og:image"/g) || []).length, 1, page + ": more than one picture named");
  }
});

test("preview pictures: each shows the title and the line of checks that the pages print today", () => {
  for (const page of toolPages) {
    const r = rec[page], html = read(page), h1 = plain(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
    assert.ok(cards[page], page + " has no card on the Tools page");
    assert.equal(r.title, cards[page].title, page + ": title of the card on the Tools page");
    assert.equal(r.title, h1, page + ": title of the page");
    assert.ok(cards[page].checked, page + ": the Tools page prints no line of checks");
    assert.equal(r.checked, cards[page].checked, page + ": line of checks. Make the picture again.");
    assert.ok(r.chart && r.alt.startsWith(r.chart), page + ": the text does not start with the title of the chart");
  }
  const r = rec["tools.html"];
  assert.equal(r.title, plain(hub.match(/<title>([\s\S]*?)<\/title>/)[1]).split(" · ")[0]);
  assert.deepEqual(r.fields, [...hub.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(m => plain(m[1])), "the fields of the Tools page. Make the picture again.");
  const titles = Object.values(cards).map(c => c.title);
  for (const c of r.charts) assert.ok(titles.includes(c), "the Tools page has no tool named " + c);
});

test("preview pictures: results of others are credited as the list of data sources has them", () => {
  const entries = read("assets/data/LICENSES.md").split(/\n## /);
  let n = 0;
  for (const [page, r] of Object.entries(rec)) {
    if (!r.credit) continue;
    n++;
    const { what, who, licence, entry } = r.credit;
    assert.ok(what && who && licence && entry, page);
    const sec = entries.find(e => e.startsWith(entry + "\n"));
    assert.ok(sec, `${page}: the list of data sources has no entry "${entry}"`);
    for (const w of [...who.match(/[A-Z][a-z]+|\d{4}/g), licence]) assert.ok(sec.includes(w), `${page}: the entry "${entry}" does not hold "${w}"`);
    assert.ok(sec.includes(DIR + r.picture), `${page}: the entry "${entry}" does not name the picture`);
  }
  assert.ok(n >= 1, "no picture carries a credit");
});
