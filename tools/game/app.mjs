// The game as an app to install: writes the web app manifest of each language and the list of files that an installed game keeps on the device.
//
//   node tools/game/app.mjs --write    writes game.webmanifest, game-files.json and their Danish and Arabic versions (da/, ar/)
//   node tools/game/app.mjs --check    exit 1 when one of them is older than the files of the game (tests/game-app.test.mjs runs this)
//
// Run it with --write after every change of a script, style sheet, data file or picture of the game, and after the translation build.
//
// A list (game-files.json) names every file with a short checksum of its content:
//   "files"  the three pages (game.html, game-play.html and game-one.html) and the technology book (game-book.html), their style sheets and fonts, every script under assets/js/game (for Danish and Arabic: the copies of that language and
//            what they load from the shared folder), the scripts that the pages load beside them, the data and sound files that the scripts name,
//            the small pictures that the style sheets name, and the pictures of assets/img/game that exist in one format only
//   "avif", "webp"  the pictures of the game that exist in both formats; a device keeps one of the two
// "version" is a checksum over the whole list. assets/js/game/install.js compares the list with the one it saved last and fetches only the
// files whose checksum changed. "bytes" is what a device keeps with the AVIF pictures.
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto"; import {fileURLToPath} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."), mode = process.argv[2];
const read = f => fs.readFileSync(path.join(root, f)), has = f => { try { return fs.statSync(path.join(root, f)).isFile(); } catch { return false; } };
const LANGS = {
  en: {dir: "ltr", home: "", text: "Power-to-X strategy game on the map of Denmark"},
  da: {dir: "ltr", home: "da/", text: "Power-to-X-strategispil på Danmarkskortet"},
  ar: {dir: "rtl", home: "ar/", text: "لعبة استراتيجية عن Power-to-X على خريطة الدنمارك"},
};
const NAME = "Mill to Molecule";
// not listed: the list itself, files that a scheduled job rewrites, and the icons of a browser tab, which the game does not need to run.
// The service worker keeps them when the device first loads them.
const SKIP = [/(^|\/)game-files\.json$/, /(^|\/)(?:main-)?game-players\.json$/, /(^|\/)search\.json$/, /\.map$/, /(^|\/)favicon[-.\w]*\.(?:ico|png|svg)$/];
const SMALL = 150000;   // a picture outside assets/img/game that a style sheet names is listed only below this size, in bytes
const PICTURES = "assets/img/game", VIEWS = ["assets/img/one", "assets/img/four"];      // VIEWS: the pictures of One Denmark and of the main game in the text of game.html; the Danish and the Arabic page have their own
// not pictures of the game: the icons of the app (the device takes them from the manifest) and the pictures of the game on the home page
const NOT_GAME = [/^assets\/img\/game\/app\//, /^assets\/img\/game\/home-/];

const walk = d => fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d), {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(d + "/" + e.name) : [d + "/" + e.name]) : [];
const join = (from, to) => path.posix.normalize(path.posix.join(path.posix.dirname(from), to));

// the pages of the game that work without a connection: the start screen with the classic games, the main game and One Denmark
const PAGES = ["game.html", "game-play.html", "game-one.html"];
// the page that the game reads and shows in a window of its own: the technology book (how.js). Only the page itself is listed, its style sheet is named by how.js
const READ = ["game-book.html"];

/** The files of the game in one language, as paths from the root of the site. */
function files(lang) {
  const home = LANGS[lang].home, page = home + "game.html", seen = new Set(), todo = [];
  const add = f => { if (!f || f.startsWith("../") || seen.has(f) || SKIP.some(r => r.test(f)) || !has(f)) return; seen.add(f); if (/\.(m?js|css)$/.test(f)) todo.push(f); };
  for (const p of [...PAGES, ...READ]) add(home + p); add(home + "game.webmanifest");
  for (const p of PAGES) for (const m of String(read(home + p)).split("</head>")[0].matchAll(/\b(?:href|src)="([^"#?:]+\.(?:css|m?js|woff2|png|svg|ico|json))"/g)) if (!NOT_GAME.some(r => r.test(join(page, m[1])))) add(join(page, m[1]));
  for (const f of walk((home + "assets/js/game").replace(/\/$/, ""))) if (/\.m?js$/.test(f)) add(f);
  const drain = () => {
    while (todo.length) {
      const f = todo.pop(), s = String(read(f));
      if (f.endsWith(".css")) {
        for (const m of s.matchAll(/url\(\s*["']?([^"')#?]+)["']?\s*\)/g)) { const t = join(f, m[1]); if (/\.woff2$/.test(t) || has(t) && fs.statSync(path.join(root, t)).size <= SMALL && !t.startsWith(PICTURES + "/")) add(t); }
        for (const m of s.matchAll(/@import\s+(?:url\()?["']([^"']+)["']/g)) add(join(f, m[1]));
        continue;
      }
      // modules: import … from "x", import "x", export … from "x", import("x"), new URL("x", import.meta.url)
      for (const m of s.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*(["'])([^"'\n]+?\.m?js)\1/g)) add(join(f, m[2]));
      // a file named as a plain text: read from the script (new URL(x, import.meta.url)), from the page (fetch("assets/…")), or from the
      // assets folder (the 3D map names "models/denmark-2.bin"), or from the root of the site (the main game knows its own place: X.up + "assets/data/…")
      for (const m of s.matchAll(/(["'`])((?:\.{1,2}\/)*[\w./-]+\.(?:json|m?js|css|woff2|wasm|bin|mp3))\1/g)) { add(join(f, m[2])); add(join(page, m[2])); add(join("assets/x", m[2])); if (/^assets\/data\//.test(m[2])) add(m[2]); }
    }
  };
  drain();
  // an address in pieces, "assets/css/" + name + ".css" or `assets/css/${name}.css`: every file of that folder whose name stands as a text
  // of its own in one of the scripts
  const scripts = [...seen].filter(f => /\.m?js$/.test(f)), words = new Set();
  for (const f of scripts) for (const m of String(read(f)).matchAll(/(["'`])([\w-]{2,40})\1/g)) words.add(m[2]);
  for (const f of scripts) {
    const s = String(read(f)), pieces = [];
    for (const m of s.matchAll(/(["'])((?:\.{1,2}\/)*[\w./-]+\/)\1\s*\+\s*[^+;,)(\n]{1,40}\+\s*(["'])(\.(?:css|json|m?js|bin))\3/g)) pieces.push([m[2], m[4]]);
    for (const m of s.matchAll(/`((?:\.{1,2}\/)*[\w./-]+\/)\$\{[^}`]{1,60}\}(\.(?:css|json|m?js|bin))`/g)) pieces.push([m[1], m[2]]);
    for (const [dir, ext] of pieces) for (const from of [f, page, "assets/x"]) {
      const d = join(from, dir).replace(/\/$/, "");
      if (d.startsWith("..") || !fs.existsSync(path.join(root, d)) || !fs.statSync(path.join(root, d)).isDirectory()) continue;
      for (const e of fs.readdirSync(path.join(root, d))) if (e.endsWith(ext) && words.has(e.slice(0, -ext.length))) add(d + "/" + e);
    }
  }
  drain();
  // the pictures of the game: the scripts build most of their addresses from names, so the whole folder is taken
  for (const f of walk(PICTURES)) if (!NOT_GAME.some(r => r.test(f))) add(f);
  for (const v of VIEWS) for (const f of walk(home + v)) add(f);
  return [...seen].sort();
}

const sha = b => crypto.createHash("sha256").update(b).digest("hex");
let written = 0;
function outputs() {
  const out = {};
  for (const [lang, L] of Object.entries(LANGS)) {
    const up = L.home ? "../" : "";
    out[L.home + "game.webmanifest"] = JSON.stringify({
      name: NAME, short_name: NAME, description: L.text, lang, dir: L.dir,
      // the scope is matched as a plain beginning of addresses (MDN, https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/scope):
      // game.html and the other pages of the game (game-book.html, game-desk.html, …) are inside the app, every other page of the site is
      // outside it, where a browser shows its own bar again
      start_url: "game.html", scope: "game", display: "standalone", orientation: "any",
      background_color: "#061925", theme_color: "#061925", categories: ["games", "education"],
      icons: [
        {src: up + "assets/img/game/app/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any"},
        {src: up + "assets/img/game/app/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any"},
        {src: up + "assets/img/game/app/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable"},
      ],
    }, null, 1) + "\n";
  }
  // the manifests must exist before the lists are made, because each list names its manifest
  for (const [f, s] of Object.entries(out)) if (mode === "--write" && (!has(f) || String(read(f)) !== s)) { fs.writeFileSync(path.join(root, f), s); written++; }
  for (const [lang, L] of Object.entries(LANGS)) {
    const all = files(lang), set = new Set(all), list = {version: "", bytes: 0, files: {}, avif: {}, webp: {}}, h = crypto.createHash("sha256");
    for (const f of all) {
      const sum = (f.endsWith("game.webmanifest") ? sha(out[f]) : sha(read(f))).slice(0, 10), name = L.home ? (f.startsWith(L.home) ? f.slice(L.home.length) : "../" + f) : f;
      const twin = (f.startsWith(PICTURES + "/") || VIEWS.some(v => f.startsWith(L.home + v + "/"))) && /\.(avif|webp)$/.test(f) && set.has(f.replace(/\.(avif|webp)$/, (m, e) => e === "avif" ? ".webp" : ".avif"));
      const part = twin ? f.slice(-4) : "files";
      list[part][name] = sum; h.update(part + " " + name + " " + sum + "\n");
      if (part !== "webp") list.bytes += f.endsWith("game.webmanifest") ? Buffer.byteLength(out[f]) : fs.statSync(path.join(root, f)).size;
    }
    list.version = h.digest("hex").slice(0, 16);
    out[L.home + "game-files.json"] = JSON.stringify(list) + "\n";
  }
  return out;
}

const out = outputs(); let old = 0;
for (const [f, s] of Object.entries(out)) {
  const same = has(f) && String(read(f)) === s;
  if (!same) { old++; if (mode === "--write") { fs.writeFileSync(path.join(root, f), s); written++; } else console.log("older than the game: " + f); }
}
const n = o => Object.keys(o).length;
if (mode === "--write") console.log(Object.keys(out).filter(f => f.endsWith(".json")).map(f => { const j = JSON.parse(out[f]); return `${f}: ${n(j.files)} files and ${n(j.avif)} pictures in two formats, ${(j.bytes / 1e6).toFixed(2)} MB on a device, version ${j.version}`; }).join("\n") + `\n${written} files written`);
else if (mode === "--check") { if (old) { console.log("run: node tools/game/app.mjs --write"); process.exit(1); } console.log("the manifests and the file lists of the installed game are up to date"); }
else { console.log("usage: node tools/game/app.mjs --write | --check"); process.exit(2); }
