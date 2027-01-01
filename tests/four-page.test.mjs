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

test("whoever plays for the first time sees the map and the crews before the first letter", () => {
  const main = read("assets/js/game/four/main.js"), hud = read("assets/js/game/four/hud.js");
  assert.match(main, /X\.novice=!save&&!g&&!L\.self&&!L\.wait&&Z\.chest\.open>=0&&!told\.has\("sent"\)/, "only a whole new game of somebody who has never sent a crew");
  assert.match(main, /else if\(X\.novice\)\{X\.run0=true;teach\("start",true\)/, "then the foreman speaks first, and no letter opens"); assert.match(main, /const letter=\(\)=>\{X\.novice=false/, "the letter ends the first steps, whoever opens it");
  assert.match(main, /speed\(v\)\{const q=open4\(\);if\(q\)\{q\(\);return\}/, "who sets the clock going gets the letter, and every other question that the game waits for"); assert.match(main, /Z\.chest\.open>=0\?letter:/); assert.match(hud, /if\(!showing\|\|showing\.o\.stay\)next\(\)/, "a message that stays gives way to the next one");
});

test("the answer to what the player has just done does not wait behind the news, and covers none of them", async t => {
  const el = () => ({classList: {add() {}, remove() {}}, className: "", innerHTML: "", setAttribute() {}, append() {}, querySelector: () => null}), before = globalThis.document;
  globalThis.document = {createElement: el}; t.after(() => { globalThis.document = before; }); let now = 0; t.mock.method(performance, "now", () => now); t.mock.timers.enable({apis: ["setTimeout"]});
  const {createHud} = await import("../assets/js/game/four/hud.js"), H = createHud({app: el()}), pass = ms => { for (let i = 0; i < ms; i += 100) { now += 100; t.mock.timers.tick(100); } }, text = e => (e.innerHTML.match(/<span>(.*?)<\/span><\/button>/) || [])[1] || "";
  H.tell("News one"); H.tell("News two"); pass(500); H.tell("A crew goes", {who: 0, undo: 7});
  assert.equal(text(H.said), "A crew goes", "an order is answered at once"); assert.match(H.said.innerHTML, /data-do="drop" data-v="7"/, "with the button that takes it back"); assert.equal(text(H.news), "News one", "and the news stay");
  pass(3500); assert.equal(text(H.news), "News two"); H.tell("Not enough money", {now: 1}); assert.equal(text(H.said), "Not enough money"); assert.doesNotMatch(H.said.innerHTML, /data-do="drop"/); pass(7000); assert.equal(text(H.said) + text(H.news), "", "each of them goes by itself");
  H.tell("Take one of my ideas", {stay: true}); pass(60000); assert.equal(text(H.news), "Take one of my ideas", "the first steps wait for the player"); H.tell("You cannot build that yet", {now: 1}); assert.equal(text(H.news), "Take one of my ideas");
  H.tell("A crew goes", {who: 0, undo: 8}); pass(400); assert.equal(text(H.news), "", "an order ends what they were asking for"); H.tell("Send the second one too", {stay: true}); assert.equal(text(H.news), "Send the second one too"); H.quiet(); pass(400); assert.equal(text(H.said), "");
  H.hush(); H.tell("Short news", {big: 1}); pass(3000); assert.equal(text(H.news), "Short news"); H.tell("The forester leads Viborg, and the homes there pay less than before"); pass(100); assert.equal(text(H.news).slice(0, 12), "The forester", "what has stood long enough gives way at once"); H.tell("More", {big: 1}); pass(2600); assert.equal(text(H.news).slice(0, 12), "The forester", "and a long sentence gets the time that it takes"); pass(2500); assert.equal(text(H.news), "More");
  H.hush(); for (const [n, o] of [["One", {}], ["Two", {big: 1}], ["Three", {}], ["A crew is wanted now", {soon: 1}], ["And here", {soon: 1}]]) H.tell(n, o); const seen = []; for (let i = 0; i < 200; i++) { const x = text(H.news); if (x && x !== seen.at(-1)) seen.push(x); pass(100); } assert.deepEqual(seen, ["One", "A crew is wanted now", "And here", "Two", "Three"], "what runs out comes first, in its own order");
});
