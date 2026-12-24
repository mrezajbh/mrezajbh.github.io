// Run with: npm test
// Pictures and other files that the pages ask for.
// 1. Every file of assets/ that a page names (pictures in all their sizes, styles, scripts, fonts, share pictures) exists.
// 2. A picture that is offered in several widths (srcset) really has the width that the page states, so that the browser
//    picks the right one for the screen. The widths are read from the files themselves.
// 3. The home page's model: its viewer finds its geometry and its maps.
// 4. Posts about a CAD design: posts/pictures.json names a close-up that the design has, and the post shows it with the caption of the design page.
// 5. Second pictures of the projects: the script fetches some of them only when they are needed (a card under the pointer), so no page names them. Every project in the table NEAR has all its files.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import zlib from "node:zlib";

const root = new URL("../", import.meta.url), at = f => new URL(f, root), read = f => fs.readFileSync(at(f), "utf8"), SITE = "https://mrezajbh.dk/";
const pages = fs.readdirSync(root).filter(f => f.endsWith(".html"));
const attrs = (html, name) => [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, "g"))].map(m => m[1].replace(/&amp;/g, "&"));
const sets = html => ["srcset", "imagesrcset"].flatMap(a => attrs(html, a)).flatMap(s => s.split(",").map(x => x.trim().split(/\s+/)).filter(x => x[0]));

// width in pixels of a WebP or AVIF file, from its header
function width(f) {
  const b = fs.readFileSync(at(f));
  if (b.toString("latin1", 0, 4) === "RIFF") {
    const kind = b.toString("latin1", 12, 16);
    if (kind === "VP8 ") return b.readUInt16LE(26) & 0x3fff;
    if (kind === "VP8L") return (b.readUInt32LE(21) & 0x3fff) + 1;
    if (kind === "VP8X") return b.readUIntLE(24, 3) + 1;
  }
  const i = b.indexOf("ispe");                                                           // the size box of an AVIF picture
  if (b.toString("latin1", 4, 12) === "ftypavif" && i > 0) return b.readUInt32BE(i + 8);
  assert.fail(f + ": neither WebP nor AVIF");
}

test("pictures: every file of assets/ that a page names exists", () => {
  const missing = [];
  for (const p of pages) {
    const html = read(p), names = [...attrs(html, "src"), ...attrs(html, "href"), ...attrs(html, "data-full"), ...attrs(html, "poster"), ...attrs(html, "content"), ...sets(html).map(x => x[0])]
      .map(u => u.startsWith(SITE) ? u.slice(SITE.length) : u).filter(u => u.startsWith("assets/")).map(u => u.split(/[?#]/)[0]);
    for (const f of new Set(names)) if (!fs.existsSync(at(f))) missing.push(p + ": " + f);
  }
  assert.deepEqual(missing, []);
});

test("pictures: a file in a set of widths is as wide as the page says", () => {
  const seen = new Map(), wrong = [];
  for (const p of pages) for (const [f, d] of sets(read(p))) if (/^\d+w$/.test(d || "") && fs.existsSync(at(f))) seen.set(f, +d.slice(0, -1));
  assert.ok(seen.size > 100, "only " + seen.size + " pictures in sets");
  for (const [f, w] of seen) { const is = width(f); if (is !== w) wrong.push(`${f}: ${is} pixels, the page says ${w}`); }
  assert.deepEqual(wrong, []);
});

test("home page model: the geometry can be read and the maps are there", () => {
  const src = read("src/plant.js"), names = [...src.matchAll(/asset\("(models\/[^"]+)"\)|tex\("([^"]+)"\)/g)].map(m => m[1] ? "assets/" + m[1] : "assets/img/plant/" + m[2]);
  assert.equal(names.length, 5);
  for (const f of names) assert.ok(fs.existsSync(at(f)), f);
  const raw = zlib.gunzipSync(fs.readFileSync(at(names.find(f => f.endsWith(".bin"))))), head = JSON.parse(raw.toString("utf8", 4, 4 + raw.readUInt32LE(0)));
  const stops = [...src.matchAll(/\{k:"([a-z]+)",n:/g)].map(m => m[1]);
  assert.equal(stops.length, 12);
  for (const k of stops) assert.ok(k === "site" || head.anch[k], "no pin for the stop " + k);
});

test("posts about a CAD design: the second picture is a close-up of that design, with the caption of its design page", async () => {
  const { DESIGNS } = await import("../assets/js/designs.js"), json = JSON.parse(read("posts/posts.json")), views = JSON.parse(read("posts/pictures.json"));
  const posts = (Array.isArray(json) ? json : json.posts).filter(p => p.image), esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  assert.ok(posts.length > 0);
  for (const p of posts) {
    const id = p.image.match(/([a-z0-9-]+)\.webp$/)[1], view = views[p.slug]?.detail, found = DESIGNS.find(d => d.id === id)?.details.find(d => d[0] === view);
    assert.ok(found, `${p.slug}: the design ${id} has no close-up "${view}"`);
    const page = `post-${p.slug}.html`;
    if (!fs.existsSync(at(page))) continue;                                              // not published yet
    const m = read(page).match(/<figure class="near cad[^"]*"[^>]*><a href="([^"]+)".*?<figcaption>(.*?)<\/figcaption>/s);
    assert.ok(m, page + ": no second picture");
    assert.equal(m[1], `assets/img/cad/c/${id}-${view}.webp`);
    assert.equal(m[2].replace(/<\/?sub>/g, ""), esc(found[1]));
  }
});

test("second pictures: every project in the table has its files, and the bands of the research page have one", async () => {
  const { NEAR } = await import("../assets/js/pics.js"), names = Object.keys(NEAR), dir = "assets/img/pj/n/";
  assert.ok(names.length > 0);
  for (const id of names) {
    assert.ok(fs.existsSync(at(`project-${id}.html`)), id + ": no such project page");
    assert.equal(width(`${dir}${id}.webp`), 1200);
    for (const w of [700, 1200, 1800, 2560]) assert.equal(width(`${dir}${id}-${w}.avif`), w, `${id}, ${w}`);
  }
  const band = read("assets/js/site.js").match(/const BAND=\{(.*?)\}/)[1].match(/"[^"]+"/g).map(s => s.slice(1, -1));
  assert.equal(new Set(band).size, 5);
  for (const id of band) assert.ok(NEAR[id], id + ": the band of a theme has no second picture");
});
