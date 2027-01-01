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
  for (const l of LANGS) { const h = read(l + "game.html"), p = own(h, /(?:srcset|src)="([^"]*\/img\/four\/[^"]+)"/g); assert.equal(p.length, 18); for (const x of p) assert.ok(there(l, x), l + x); }
});

// the main game takes colour, line and room away from every button before its own rules give them back; the buttons of the laboratory must keep theirs
test("the buttons of the laboratory keep their own look in the main game", () => {
  for (const l of ["", "ar/"]) { const s = read(l + "assets/css/four.css").replace(/\/\*[\s\S]*?\*\//g, ""), m = [...s.matchAll(/([^{}]*)\{([^{}]*)\}/g)].filter(([, k, v]) => /\.m4 button(?![-\w])(?!\.)/.test(k) && /background:none/.test(v)); assert.ok(m.length, l + "the rule is there");
    for (const [, k] of m) assert.match(k, /:where\(:not\(\.d-lab \*/, l + k.trim()); }
});

// the commands of the buttons stand in three tables that are joined in main.js: a name that stands in two of them would switch one button off without any error
test("every button of the main game has a command, and no command hides another", () => {
  const names = s => { const o = []; let i = s.indexOf("const DO={"), d = 1, q = "", w = ""; assert.ok(i >= 0);
    for (i += 10; d && i < s.length; i++) { const c = s[i];
      if (q) { if (c === "\\") i++; else if (c === q) q = ""; continue; }
      if (c === '"' || c === "'" || c === "`") { q = c; continue; }
      if (c === "/" && s[i + 1] === "/") { i = s.indexOf("\n", i); continue; }      // a remark between two commands
      if ("{([".includes(c)) { if (d === 1 && w.trim()) { o.push(w.trim()); w = ""; } d++; continue; }
      if ("})]".includes(c)) { d--; continue; }
      if (d === 1) w = c === "," ? "" : w + c; }
    return o.filter(x => /^\w+$/.test(x)); };
  for (const l of LANGS) {
    const D = l + "assets/js/game/four/", S = Object.fromEntries(fs.readdirSync(ROOT + D).filter(f => f.endsWith(".js")).map(f => [f, read(D + f)])), T = ["shelf.js", "weekroom.js", "main.js"].map(f => names(S[f])), all = T.flat();
    assert.ok(T[0].includes("send") && T[1].includes("wkgo") && T[2].includes("onward") && all.length > 40, l + all.length);
    assert.deepEqual(all.filter((x, i) => all.indexOf(x) !== i), [], l + "a command that stands twice");
    const inputs = new Set([...S["main.js"].matchAll(/\bk==="(\w+)"/g)].map(m => m[1])), used = new Set(Object.values(S).flatMap(s => [...s.matchAll(/data-do="(\w+)"/g), ...s.matchAll(/\bact:\["(\w+)"/g)].map(m => m[1])));
    for (const x of used) assert.ok(all.includes(x) || inputs.has(x), l + "no command for the button " + x);
  }
});
