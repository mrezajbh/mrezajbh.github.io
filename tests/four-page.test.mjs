// The page of the main game and the start page, in three languages: every file that the page names is there, the start screen has one card for the main game, and every older way to play is still behind it.
// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url)), LANGS = ["", "da/", "ar/"], read = f => fs.readFileSync(ROOT + f, "utf8");
const own = (h, re) => [...h.matchAll(re)].map(m => m[1]).filter(x => !/^(?:https?:|#|data:|mailto:)/.test(x)).map(x => x.replace(/[?#].*$/, "")), there = (l, x) => fs.existsSync(path.join(ROOT, l, x));

test("the page of the main game names only files that exist, and all it needs", () => {
  for (const l of LANGS) {
    const h = read(l + "game-play.html"), css = own(h, /<link rel="stylesheet" href="([^"]+)"/g), mod = own(h, /<link rel="modulepreload" href="([^"]+)"/g), run = own(h, /<script type="module" src="([^"]+)"/g);
    for (const x of [...css, ...mod, ...run, ...own(h, /<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*? href="([^"]+)"/g), ...own(h, /\bhref="([^"]+)" rel="/g)]) assert.ok(there(l, x), l + "game-play.html names " + x);
    for (const s of ["site", "game", "live", "four"]) assert.ok(css.some(x => x.endsWith("/css/" + s + ".css")), l + s + ".css");
    assert.equal(run.length, 1); assert.match(run[0], /js\/game\/four\/main\.js$/); assert.ok(mod.length > 20);
    assert.match(h, /<h1\b/); assert.match(h, /<div id="m4"/); assert.match(h, /<noscript>/); assert.match(h, new RegExp('<link rel="canonical" href="https://mrezajbh\\.dk/' + l + 'game-play\\.html">'));
  }
});

test("every module that a script of the main game asks for exists, in the copies too", () => {
  for (const l of LANGS) {
    const seen = new Set, go = f => { if (seen.has(f)) return; seen.add(f); assert.ok(fs.existsSync(f), path.relative(ROOT, f)); const s = fs.readFileSync(f, "utf8");
      for (const m of s.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)"(\.{1,2}\/[^"]+\.js)"/g)) go(path.resolve(path.dirname(f), m[1])); };
    go(path.join(ROOT, l, own(read(l + "game-play.html"), /<script type="module" src="([^"]+)"/g)[0])); assert.ok(seen.size > 30, l + ": " + seen.size + " modules");
  }
});

test("the start page has one card for the main game, and every older way to play is still there", () => {
  for (const l of LANGS) {
    const h = read(l + "game.html"), hero = h.slice(h.indexOf('class="g-hero'), h.indexOf('id="main-game"'));
    assert.equal((h.match(/<a class="g-one"/g) || []).length, 1); assert.match(h, /<a class="g-one" data-go href="game-play\.html"/); assert.match(h, /<a class="g-nq g-od" href="game-one\.html"/);
    for (const k of ["live", "mission", "missions", "control", "lab", "earth", "story", "start", "worlds", "watch", "demo", "resume"]) assert.ok(hero.includes(`data-do="${k}"`), l + "game.html: " + k);
    assert.match(h, /id="classic"/);
  }
  const launch = read("assets/js/game/launch.js"); for (const t of ["Classic games", "Klassiske spil", "الألعاب الكلاسيكية", "#classic"]) assert.ok(launch.includes(t), t);
});

test("the pictures of the main game's section are there for every language", () => {
  for (const l of LANGS) { const h = read(l + "game.html"), p = own(h, /(?:srcset|src)="([^"]*\/img\/four\/[^"]+)"/g); assert.equal(p.length, 16); for (const x of p) assert.ok(there(l, x), l + x); }
});
