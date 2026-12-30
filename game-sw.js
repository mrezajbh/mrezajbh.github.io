// Service worker of the game. assets/js/game/install.js registers it when the game runs as an installed app, for the pages of the game only
// (addresses that begin with game, da/game or ar/game) and for the folder of the game's scripts (its web workers). No other page of the site
// is ever answered by it, and a visitor who has not installed the game has no service worker at all.
//
// It asks the network first, always. Only when the network gives no answer (no connection) it answers from what is kept on the device:
//   "game-core-<language>"  the files of the game, kept by install.js (the list is game-files.json, written by tools/game/app.mjs)
//   "game-seen-1"           everything else that the pages of the game loaded from this site while they were connected
// Requests to other sites (the players' database), requests that are not GET, and the requests of install.js for the set are not touched.
const SEEN = "game-seen-1", CORE = "game-core-";
let core = null;   // the addresses that the sets hold; they are never written to "game-seen-1", so a set stays the only copy of its files
const sets = async () => (await caches.keys()).filter(n => n.startsWith(CORE));
const inCore = async u => { if (!core) { const s = new Set(); for (const n of await sets()) for (const q of await (await caches.open(n)).keys()) s.add(q.url); core = s; } return core.has(u); };
// what the device keeps for a request: the sets first, then the rest
const kept = async (q, how) => { for (const n of [...await sets(), SEEN]) { const hit = await (await caches.open(n)).match(q, how); if (hit) return hit; } };
// a picture that exists in two formats is kept in one of them: that one answers for the other
const twin = u => u.replace(/\.(avif|webp)$/, (m, x) => x === "avif" ? ".webp" : ".avif");

// the answer to a page of the game that is not kept, when there is no connection
const WORDS = {
  en: ["No connection", "This page opens when you are connected again.", "Back to the game"],
  da: ["Ingen forbindelse", "Denne side åbner, når du har forbindelse igen.", "Tilbage til spillet"],
  ar: ["لا يوجد اتصال", "تُفتح هذه الصفحة عندما تتصل من جديد.", "العودة إلى اللعبة"],
};
const away = url => {
  const m = /^\/(da|ar)\//.exec(new URL(url).pathname), lang = m ? m[1] : "en", w = WORDS[lang];
  return new Response(`<!doctype html><html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${w[0]}</title>
<style>html{background:#061925;color:#e8eef2;font:1rem/1.5 system-ui,sans-serif}body{margin:0;min-height:100vh;display:grid;place-content:center;padding:24px;text-align:center}h1{font-size:1.5rem;margin:0 0 8px}p{margin:0 0 20px}a{display:inline-block;padding:12px 20px;border-radius:999px;background:#ff4f22;color:#fff;text-decoration:none;font-weight:600}</style>
<h1>${w[0]}</h1><p>${w[1]}</p><a href="${m ? "/" + lang : ""}/game.html">${w[2]}</a>`, {status: 503, headers: {"content-type": "text/html; charset=utf-8"}});
};

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("message", e => { if (e.data === "core") core = null; });   // install.js has changed the set

self.addEventListener("fetch", e => {
  const q = e.request;
  if (q.method !== "GET" || new URL(q.url).origin !== self.location.origin || q.headers.has("x-game-set")) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(q);
      if (r.status === 200 && r.type === "basic" && !(await inCore(q.url))) { const copy = r.clone(); e.waitUntil(caches.open(SEEN).then(c => c.put(q, copy)).catch(() => {})); }
      return r;
    } catch (err) {
      const hit = await kept(q, {ignoreSearch: q.mode === "navigate"}) || await kept(q, {ignoreSearch: true}) || await kept(twin(q.url));
      if (hit) return hit;
      if (q.mode === "navigate") return away(q.url);
      throw err;
    }
  })());
});
