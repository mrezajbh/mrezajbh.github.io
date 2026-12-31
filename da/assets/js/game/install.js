import{$D,$P,$Z}from"../i18n.js";// The game as an app (asked for by the owner on 29 December 2026).
// In a browser this script offers to install the game: with the browser's own prompt where there is one, else with the steps for the Home Screen.
// When the game runs as an installed app, it registers the service worker (game-sw.js) for the pages of the game and keeps the files of the
// game on the device (the list is game-files.json, written by tools/game/app.mjs), so that the game also runs without a connection.
// Nothing is sent anywhere, and the players' database is not touched. A visitor who only opens the page in a browser gets no service worker.
import "./door.js";
const doc=document,lang=doc.documentElement.lang||"en",page=new URL(location.pathname,location.href),up=lang==="en"?"":"../";
const asApp=()=>["standalone","fullscreen","minimal-ui"].some(m=>matchMedia(`(display-mode: ${m})`).matches)||navigator.standalone===true;
const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;
const CORE="game-core-"+lang,NEXT="game-next-"+lang,SEEN="game-seen-1",LIST=new URL("game-files.json",page);
const ICON='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/></svg>';
const el=(tag,cls,html)=>{const e=doc.createElement(tag);e.className=cls;if(html)e.innerHTML=$Z($D(html));return e};
const place=box=>{const go=doc.querySelector(".g-hero .g-go");if(!go)return false;doc.querySelector(".g-app-i")?.remove();go.insertAdjacentElement("afterend",box);return true};
// a request for the set: fresh from the server, and the service worker leaves it alone (it sees the mark)
const get=u=>fetch(u,{cache:"no-cache",headers:{"x-game-set":"1"}});

/** Keeps the files of the game on the device. Only the files that are new or changed since the last time are fetched. `say` gets "saving", "kept" or "failed". */
async function keep(say){
  const core=await caches.open(CORE),was=await core.match(LIST).then(r=>r?r.json():null).catch(()=>null);
  try{
    const answer=await get(LIST);if(answer.status!==200)throw new Error("list");
    const copy=answer.clone(),list=await answer.json();
    if(was&&was.version===list.version){say("kept");return}
    say("saving");
    // each picture in one format: AVIF where this device can show it, else WebP
    const first=Object.keys(list.avif||{})[0];
    const avif=!!first&&await get(new URL(first,page)).then(r=>r.blob()).then(b=>createImageBitmap(b)).then(b=>(b.close?.(),true),()=>false);
    const want={...list.files,...(avif?list.avif:list.webp)},had=was?{...was.files,...was.avif,...was.webp}:{};
    const have=new Set((await core.keys()).map(q=>q.url)),todo=Object.keys(want).filter(f=>had[f]!==want[f]||!have.has(new URL(f,page).href));
    // the new files wait in a set of their own until all of them are there; a start that was cut short goes on where it stopped
    let next=await caches.open(NEXT);
    if((await next.match(LIST).then(r=>r?r.json():null).catch(()=>null))?.version!==list.version){await caches.delete(NEXT);next=await caches.open(NEXT);await next.put(LIST,copy.clone())}
    const there=new Set((await next.keys()).map(q=>q.url));let bad=0;
    await Promise.all(Array.from({length:6},async()=>{for(let f;(f=todo.pop());){const u=new URL(f,page);if(there.has(u.href))continue;try{const r=await get(u);if(r.status!==200)throw new Error(f);await next.put(u,r)}catch(e){bad++}}}));
    if(bad){say(was?"kept":"failed");return}
    for(const q of await next.keys())if(q.url!==LIST.href)await core.put(q,await next.match(q));
    const all=new Set(Object.keys(want).map(f=>new URL(f,page).href));
    for(const q of await core.keys())if(!all.has(q.url))await core.delete(q);
    await core.put(LIST,copy);await caches.delete(NEXT);
    // the service worker keeps what the game loads beside the set; what is in the set now needs no second copy
    const seen=await caches.open(SEEN);for(const q of await seen.keys())if(all.has(q.url))await seen.delete(q);
    for(const r of await navigator.serviceWorker.getRegistrations())r.active?.postMessage("core");
    say("kept");
  }catch(e){say(was?"kept":"failed")}
}

if(asApp()){
  if("serviceWorker" in navigator&&"caches" in window){
    const box=el("div","g-app-i"),words={saving:"Gemmer spillet på denne enhed …",kept:"Gemt på denne enhed. Spillet kører også uden forbindelse.",failed:"Spillet kunne ikke gemmes på denne enhed. Det kører, mens du har forbindelse."};
    box.setAttribute("role","status");
    const say=k=>{box.dataset.state=k;box.textContent=$Z($D(words[k]));place(box)};
    // the one service worker gets the pages of the game as its scope (addresses that begin with "game"), and the folders of the game's
    // scripts, because a browser chooses the service worker of a web worker by the address of the worker's own script (Chromium, "Intent to
    // ship: Dedicated workers as service worker clients", https://groups.google.com/a/chromium.org/g/blink-dev/c/FhGd1AqB3ng/m/f0_yXSGNCAAJ)
    const sw=new URL(up+"game-sw.js",page),here=new URL(import.meta.url).pathname.replace(/[^/]*$/,""),scopes=[...new Set([new URL("game",page).pathname,here,new URL(up+"assets/js/game/",page).pathname])];
    Promise.all(scopes.map(scope=>navigator.serviceWorker.register(sw,{scope}))).then(()=>navigator.onLine===false?0:keep(say)).catch(()=>say("failed"));
  }
}else{
  let ask=null;
  const how=apple?"På iPhone eller iPad: åbn denne side i Safari, tryk på deleknappen, og vælg at føje siden til hjemmeskærmen. Lad valget om at åbne den som webapp være slået til, og bekræft.":"Åbn browserens menu, og vælg det punkt, der installerer denne side som app eller føjer den til hjemmeskærmen.";
  const show=()=>{
    if(ask){const b=el("button","g-app-i",`${$D(ICON)}<span>Installér som app</span>`);b.type="button";b.onclick=async()=>{const p=ask;ask=null;try{p.prompt();await p.userChoice}catch(e){}show()};place(b);return}
    const d=el("details","g-app-i",`<summary>${$D(ICON)}<span>Installér som app</span></summary><p>${$D(how)}</p><p>Appen er gratis og kræver ingen konto. Efter den første start kører den også uden forbindelse.</p>`);place(d);
  };
  addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e;show()});
  addEventListener("appinstalled",()=>{ask=null;doc.querySelector(".g-app-i")?.remove()});
  if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",show);else show();
}
/* made by a program from /assets/js/game/install.js, sha256 4afab5b75f51cde4 */
