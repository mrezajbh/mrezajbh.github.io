// The game as an app to install: manifests, icons, the list of files that the installed game keeps, the install script and the service worker.
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path";
import {fileURLToPath} from "node:url"; import {execFileSync} from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), read = f => fs.readFileSync(path.join(root, f), "utf8");
const HOMES = {en: "", da: "da/", ar: "ar/"};
const size = f => { const b = fs.readFileSync(path.join(root, f)); assert.equal(b.toString("latin1", 1, 4), "PNG", f + " is a PNG file"); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

test("game app: each language has a manifest that a browser can install", () => {
  for (const [lang, home] of Object.entries(HOMES)) {
    const m = JSON.parse(read(home + "game.webmanifest"));
    assert.equal(m.lang, lang); assert.equal(m.dir, lang === "ar" ? "rtl" : "ltr");
    assert.ok(m.name && m.short_name && m.description, "name, short name and description");
    assert.equal(m.display, "standalone");
    assert.ok(fs.existsSync(path.join(root, home, m.start_url)), "the start page exists");
    // the scope is a beginning of addresses: the pages of the game open inside the app, the rest of the site in the browser
    const scope = path.posix.join("/", home, m.scope);
    for (const page of [m.start_url, "game-play.html", "game-one.html", "game-book.html", "game-desk.html", "game-theory.html", "game-lessons.html"]) assert.ok(("/" + home + page).startsWith(scope), page + " is inside the app");
    for (const page of ["index.html", "cv.html", "tools.html"]) assert.ok(!("/" + home + page).startsWith(scope), page + " is outside the app");
    const sizes = m.icons.map(i => i.sizes + " " + i.purpose);
    for (const need of ["192x192 any", "512x512 any", "512x512 maskable"]) assert.ok(sizes.includes(need), "an icon " + need);
    for (const i of m.icons) assert.deepEqual(size(path.posix.join(home, i.src)), i.sizes.split("x").map(Number), i.src + " has the size that the manifest states");
  }
});

test("game app: the game page of each language names its manifest, its app icon and the install script", () => {
  for (const home of Object.values(HOMES)) {
    const page = read(home + "game.html"), head = page.split("</head>")[0];
    assert.match(head, /<link rel="manifest" href="game\.webmanifest">/);
    const icon = /<link rel="apple-touch-icon" href="([^"]+)">/.exec(head);
    assert.ok(icon, "an icon for the home screen of the iPhone"); assert.deepEqual(size(path.posix.join(home, icon[1])), [180, 180]);
    assert.match(head, /<meta name="mobile-web-app-capable" content="yes">/); assert.match(head, /<meta name="apple-mobile-web-app-capable" content="yes">/);
    assert.match(page, /<script type="module" src="assets\/js\/game\/install\.js"><\/script>/);
  }
  assert.ok(!/rel="manifest"/.test(read("index.html")), "only the game is an app; the other pages name no manifest");
});

test("game app: the manifests and the file lists are as tools/game/app.mjs writes them from the present files", () => {
  assert.doesNotThrow(() => execFileSync(process.execPath, [path.join(root, "tools/game/app.mjs"), "--check"], {stdio: "pipe"}), "run: node tools/game/app.mjs --write");
});

test("game app: the list of each language holds the whole game, and every listed file exists", () => {
  for (const [lang, home] of Object.entries(HOMES)) {
    const list = JSON.parse(read(home + "game-files.json")), names = [...Object.keys(list.files), ...Object.keys(list.avif), ...Object.keys(list.webp)];
    assert.match(list.version, /^[0-9a-f]{16}$/);
    assert.equal(new Set(names).size, names.length, "no file is listed twice");
    for (const f of names) { assert.ok(fs.existsSync(path.join(root, home, f)), home + f); assert.match(list.files[f] || list.avif[f] || list.webp[f], /^[0-9a-f]{10}$/); }
    assert.ok(list.bytes > 5e6 && list.bytes < 40e6, "between 5 and 40 MB on a device");
    // own copy or shared file
    const has = f => f in list.files || "../" + f in list.files;
    for (const need of ["game.html", "game.webmanifest", "assets/js/game/ui.js", "assets/js/game/engine.js", "assets/js/game/install.js", "assets/js/game/world.js",
      "assets/js/game/rivals-worker.js", "assets/css/game.css", "assets/css/live.css", "assets/data/game-worlds.json", "assets/models/denmark-2.bin", "assets/fonts/archivo-var.woff2",
      "assets/js/game/four/main.js", "assets/js/game/four/team.js", "assets/js/game/four/trial.js", "assets/css/habits.css", "assets/data/main-game-habits.json"]) assert.ok(has(need), lang + ": " + need);
    if (home) assert.ok("assets/js/game/ui.js" in list.files && !("../assets/js/game/ui.js" in list.files), "the Danish and the Arabic game keep their own copy of a translated script");
    // each picture in two formats is named once per format, and a device keeps one of the two
    assert.ok(Object.keys(list.avif).length > 100, "the pictures of the game");
    assert.deepEqual(Object.keys(list.avif).map(f => f.replace(/\.avif$/, ".webp")).sort(), Object.keys(list.webp).sort(), "the two picture lists name the same pictures");
    assert.ok(!names.some(f => /game-players\.json$|search\.json$|game-files\.json$/.test(f)), "the list itself and files that a scheduled job rewrites stay out, else every run of the job would make the list old");
    assert.deepEqual(names.filter(f => /\.html$/.test(f)).sort(), ["game-book.html", "game-one.html", "game-play.html", "game.html"], "the three pages of the game, the technology book that opens over the map, and no other page");
    // the main game: its scripts, its style sheet and its pictures
    for (const need of ["assets/js/game/four/main.js", "assets/js/game/four/live.js", "assets/js/game/four/rules.js", "assets/js/game/moments.js", "assets/js/game/four/storm.js", "assets/js/game/four/games.js", "assets/js/game/four/chest.js", "assets/js/game/four/letters.js", "assets/js/game/four/machine.js", "assets/js/game/four/workshop.js", "assets/js/game/four/explain.js", "assets/js/game/how.js", "assets/css/book.css", "assets/js/game/story.js", "assets/js/game/worlds.js", "assets/js/game/flood.js", "assets/css/four.css", "assets/css/earth.css"]) assert.ok(has(need), lang + ": " + need);
    for (const need of ["lead", "pull", "council", "letter", "contest", "mole", "week", "flood", "lab"]) assert.ok(`assets/img/four/${need}.avif` in list.avif, lang + ": view " + need);
    assert.ok((home ? "../" : "") + "assets/img/game/four/title.avif" in list.avif, lang + ": the card of the main game");
    for (const f of ["four/seal", "chest/scoop", "chest/acorn"]) assert.ok((home ? "../" : "") + `assets/img/game/${f}.avif` in list.avif, lang + ": a picture of the letters: " + f);
    // One Denmark: its scripts, its style sheets, its sounds and its pictures
    for (const need of ["assets/js/game/one/main.js", "assets/js/game/one/board.js", "assets/js/game/one/rules.js", "assets/css/game-one.css", "assets/css/game-one-scenes.css", "assets/audio/game-one/notes.mp3", "assets/audio/game-one/fx.mp3"]) assert.ok(has(need), lang + ": " + need);
    for (const need of ["homes", "places", "matter", "signs", "week", "crowns"]) assert.ok(`assets/img/one/${need}.avif` in list.avif, lang + ": view " + need);
    for (const need of ["board", "board-s", "pieces", "pieces-n", "cards", "winter", "lights", "s-title", "s-won", "s-lost"]) assert.ok((home ? "../" : "") + `assets/img/game/one/${need}.avif` in list.avif, lang + ": picture " + need);
    assert.ok(!names.some(f => /\/img\/game\/(?:app\/|home-)/.test(f)), "not the icons of the app and not the pictures of the home page");
  }
});

test("game app: the service worker answers from the device only without a connection, and only for the game", () => {
  const sw = read("game-sw.js");
  assert.ok(sw.indexOf("await fetch(q)") > 0 && sw.indexOf("await fetch(q)") < sw.indexOf("await kept("), "the network is asked first");
  assert.match(sw, /q\.method !== "GET" \|\| new URL\(q\.url\)\.origin !== self\.location\.origin \|\| q\.headers\.has\("x-game-set"\)\) return;/, "other sites, requests that send data and the requests for the set are not touched");
  assert.match(sw, /await kept\(twin\(q\.url\)\)/, "a picture that is kept in one format answers for the other format");
  assert.ok(!/^\s*await /m.test(sw) && !/^\s*import\b/m.test(sw), "a classic script without imports");
  for (const lang of ["en", "da", "ar"]) assert.match(sw, new RegExp("\\b" + lang + ": \\[\""), "the page without a connection has its words in " + lang);
  for (const home of Object.values(HOMES)) {
    const ins = read(home + "assets/js/game/install.js"), app = ins.indexOf("if(asApp()){");
    assert.ok(app > 0 && app < ins.indexOf(".register(") && ins.indexOf(".register(") === ins.lastIndexOf(".register("), home + "install.js: a visitor in a browser tab gets no service worker");
    assert.match(ins, /scopes=\[\.\.\.new Set\(\[new URL\("game",page\)\.pathname,here,/, home + "install.js: the scopes are the pages of the game and the folders of its scripts");
    assert.ok(!/scope:\s*["']\/["']/.test(ins), "never the whole site");
    assert.match(ins, /headers:\{"x-game-set":"1"\}/, "the requests for the set carry the mark that the service worker looks for");
  }
});
