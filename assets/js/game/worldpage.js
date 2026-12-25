// The gallery of the ten worlds and the page of one world, in the window over the map.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as Store from "./store.js";
import {WORLDS} from "./worlds.js";
import {split} from "./code.js";
import {sig,esc} from "./fmt.js";
const year=t=>1850+10*t,deg=x=>x.toFixed(2)+" °C";
export const nameOf=w=>WORLDS[w].name,indexOf=id=>WORLDS.findIndex(x=>x.id===id);
const pic=(w,big)=>`<picture><source type="image/avif" srcset="assets/img/game/worlds/${WORLDS[w].id}.avif"><img src="assets/img/game/worlds/${WORLDS[w].id}.webp" alt="" width="1000" height="750"${big?"":' loading="lazy"'} decoding="async"></picture>`;
// the best games of the computer players in each world, written by a private script and played again by the public tests
let J=null;export const best=()=>J=J||fetch(new URL("../../data/game-worlds.json",import.meta.url)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(x=>x.worlds);
const mine=w=>Store.mine().filter(x=>split(x.g).world===w).sort((a,b)=>a.deg-b.deg)[0];
export async function gallery(put){
  const card=(x,w,b)=>{const m=mine(w);return`<li><button type="button" data-do="world" data-v="${w}" data-f="w${w}">${pic(w)}<b>${x.name}</b><span>${esc(x.line)}</span>${b||m?`<em>${b?`Best: ${deg(b.deg)}`:""}${b&&m?" · ":""}${m?`You: ${deg(m.deg)}`:""}</em>`:""}</button></li>`};
  const page=b=>`<h2 tabindex="-1" data-f="head">Ten worlds</h2><p>In each world one thing is different, and all other rules stay. Nobody knows what would have happened: a world is a thought experiment, made from real numbers. A good plan holds in more than one of them.</p><ul class="g-things g-wls">${WORLDS.map((x,w)=>card(x,w,b&&b[w])).join("")}</ul>${b?`<p class="g-hint">Best: the coolest end that the computer players found with 13 towns and a full living standard, from 1850.</p>`:""}`;
  put(page(null));try{put(page(await best()),true)}catch(e){}
}
// ---------- what is different, in numbers: read from the tables of both worlds
const read=(w,f)=>{const was=E.world();E.enter(w);try{return f()}finally{E.enter(was)}};
const all=id=>()=>{const r=E.TECH.find(x=>x[0]===id);return r[2]>=E.N?"never":`from the ${year(r[2])}s`},fuel=(k,t)=>()=>sig(G.price[k][t],2)+" € a MWh",cap=(k,t)=>()=>Math.round(G.plant[k].cap[t]/10)*10+" € a kW",at=(v,t)=>Array.isArray(v)?v[t]:v;
const hours=(k,t)=>()=>Math.round(at(G.plant[k].flh,t)).toLocaleString("en-US")+" hours",folk=t=>()=>G.pop[t].toFixed(1)+" million";
const TIME=[["Wind turbines at sea for everyone",all("sea")],["Solar cells for everyone",all("sun")],["E-fuel for everyone",all("efuel")],["Solar cells in the 2010s",cap("sun",16)],["Wind turbines at sea in the 2020s",cap("sea",17)]];
const ROWS={cheap:[["Oil in the 1980s",fuel("oil",13)],["Gas in the 2020s",fuel("gas",17)],["Coal in the 2020s",fuel("coal",17)]],dear:[["Oil in the 2000s",fuel("oil",15)],["Gas in the 2040s",fuel("gas",19)],["Coal in the 2040s",fuel("coal",19)]],fast:TIME,slow:TIME,
  alone:[["Cables to the neighbours",()=>E.TECH.find(x=>x[0]==="cable")[2]>=E.N?"none":`up to ${sig(E.POT.reduce((c,x)=>c+x.abroad,0),2)} GW`]],noatom:[["Reactors for everyone",all("nuclear")]],
  nostore:[["CO₂ into the ground, for each person",()=>G.nostore?"none":`up to ${(2*E.REMOVE).toFixed(1)} tonnes a year`]],calm:[["A wind turbine on land runs at full power for",hours("wind",17)],["One at sea",hours("sea",17)],["A windmill of the 1850s",hours("windmill",0)]],
  full:[["People in the 1900s",folk(5)],["People in the 1950s",folk(10)],["People in the 2020s",folk(17)],["People in the 2040s",folk(19)]]};
export async function page(w,put){
  const x=WORLDS[w],R=ROWS[x.id]||[],m=mine(w);
  const html=b=>`<button type="button" class="g-lnk" data-do="worlds" data-f="worlds">All ten worlds</button><figure class="g-obj">${pic(w,true)}<figcaption><b>${x.name}</b> Illustration</figcaption></figure><h2 class="vh" tabindex="-1" data-f="head">${x.name}</h2><p class="g-ld">${esc(x.line)}</p><p>${esc(x.rule)}${w?" All other rules stay the same.":""}</p>
${R.length?`<table class="g-cmpw"><caption class="vh">What is different in this world</caption><thead><tr><th scope="col">What is different</th><th scope="col">In this world</th><th scope="col">As it was</th></tr></thead><tbody>${R.map(([n,f])=>`<tr><th scope="row">${n}</th><td>${read(w,f)}</td><td>${read(0,f)}</td></tr>`).join("")}</tbody></table>`:""}
${b||m?`<ul class="g-ends">${b?`<li><b>${deg(b.deg)}</b><span>Best end of the computer players from 1850</span></li><li><b>${deg(b.real)}</b><span>With the real choices of Denmark</span></li>`:""}${m?`<li><b>${deg(m.deg)}</b><span>Your best end here</span></li>`:""}</ul>`:""}
<div class="g-start"><button type="button" class="btn" data-do="story" data-v="${w}" data-f="play">Open the chest${w?" in this world":""}</button><h3>With all controls and no letters, from</h3><div class="r">${[[0,1850],[5,1900],[10,1950],[14,1990],[17,2020]].map(([t,y])=>`<button type="button" class="g-b" data-do="start" data-v="${t}" data-w="${w}">${y}</button>`).join("")}</div><p class="g-hint">A later start takes over the choices of the real Denmark until that year.</p></div>`;
  put(html(null));try{const b=await best();put(html(b[w]),true)}catch(e){}
}
