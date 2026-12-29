// The gallery of the fourteen worlds and the page of one world, in the window over the map.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as Store from "./store.js";
import {WORLDS,LEARN,LESS,PACE} from "./worlds.js";
import {QUESTIONS} from "./missions.js";
import {split} from "./code.js";
import {sig,esc} from "./fmt.js";
import {listing,signed} from "./join.js";
const year=t=>1850+10*t,deg=x=>x.toFixed(2)+" °C";
export const nameOf=w=>WORLDS[w].name,indexOf=id=>WORLDS.findIndex(x=>x.id===id);
const pic=(w,big)=>`<picture><source type="image/avif" srcset="assets/img/game/worlds/${WORLDS[w].id}.avif"><img src="assets/img/game/worlds/${WORLDS[w].id}.webp" alt="" width="1000" height="750"${big?"":' loading="lazy"'} decoding="async"></picture>`;
// the best games of the computer players in each world, written by a private script and played again by the public tests
let J=null;export const best=()=>J=J||fetch(new URL("../../data/game-worlds.json",import.meta.url)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(x=>x.worlds);
const mine=w=>Store.mine().filter(x=>split(x.g).world===w).sort((a,b)=>a.deg-b.deg)[0];
export async function gallery(put){
  const card=(x,w,b)=>{const m=mine(w);return`<li><button type="button" data-do="world" data-v="${w}" data-f="w${w}">${pic(w)}<b>${x.name}</b><span>${esc(x.line)}</span>${b||m?`<em>${b?`Best: ${deg(b.deg)}`:""}${b&&m?" · ":""}${m?`You: ${deg(m.deg)}`:""}</em>`:""}</button></li>`};
  const list=(b,f)=>`<ul class="g-things g-wls">${WORLDS.map((x,w)=>f(x)?card(x,w,b&&b[w]):"").join("")}</ul>`;
  const page=b=>`<h2 tabindex="-1" data-f="head">Fourteen worlds</h2><p>In each world one thing is different, and all other rules stay. Nobody knows what would have happened: a world is a thought experiment, made from real numbers. A good plan holds in more than one of them.</p><h3 class="g-wlh">From research papers</h3>${list(b,x=>x.s)}<h3 class="g-wlh">As it was, and nine other ways</h3>${list(b,x=>!x.s)}${b?`<p class="g-hint">Best: the coolest end that the computer players found with 13 towns and a full living standard, from 1850.</p>`:""}`;
  put(page(null));try{put(page(await best()),true)}catch(e){}
}
// ---------- what is different, in numbers: read from the tables of both worlds
const read=(w,f)=>{const was=E.world();E.enter(w);try{return f()}finally{E.enter(was)}};
const all=id=>()=>{const r=E.TECH.find(x=>x[0]===id);return r[2]>=E.N?/*t*/"never":`from the ${year(r[2])}s`},fuel=(k,t)=>()=>sig(G.price[k][t],2)+" € a MWh",cap=(k,t)=>()=>Math.round(G.plant[k].cap[t]/10)*10+" € a kW",at=(v,t)=>Array.isArray(v)?v[t]:v;
const hours=(k,t)=>()=>Math.round(at(G.plant[k].flh,t)).toLocaleString("en-US")+" hours",folk=t=>()=>G.pop[t].toFixed(1)+" million";
const doubles=k=>`−${(100*(1-LEARN[k].left)).toFixed(1)}%`,share=x=>`${(100*x).toFixed(1)}% of all power`,less=k=>()=>{const v=G.less?Math.round(100*(LESS[k][2]-1)):0;return v?signed(v<0?"−":"+",Math.abs(v)+"%"):"as in 2020"};
const TIME=[["Wind turbines at sea for everyone",all("sea")],["Solar cells for everyone",all("sun")],["E-fuel for everyone",all("efuel")],["Solar cells in the 2010s",cap("sun",16)],["Wind turbines at sea in the 2020s",cap("sea",17)]];
const ROWS={cheap:[["Oil in the 1980s",fuel("oil",13)],["Gas in the 2020s",fuel("gas",17)],["Coal in the 2020s",fuel("coal",17)]],dear:[["Oil in the 2000s",fuel("oil",15)],["Gas in the 2040s",fuel("gas",19)],["Coal in the 2040s",fuel("coal",19)]],fast:TIME,slow:TIME,
  alone:[["Cables to the neighbours",()=>E.TECH.find(x=>x[0]==="cable")[2]>=E.N?/*t*/"none":`up to ${sig(E.POT.reduce((c,x)=>c+x.abroad,0),2)} GW`]],noatom:[["Reactors for everyone",all("nuclear")]],
  nostore:[["CO₂ into the ground, for each person",()=>G.nostore?/*t*/"none":`up to ${(2*E.REMOVE).toFixed(1)} tonnes a year`]],calm:[["A wind turbine on land runs at full power for",hours("wind",17)],["One at sea",hours("sea",17)],["A windmill of the 1850s",hours("windmill",0)]],
  learn:[["Solar cells, each time the world has twice as much",()=>G.learn?doubles("sun"):"by the calendar"],["Wind turbines",()=>G.learn?doubles("wind"):"by the calendar"],["Batteries",()=>G.learn?doubles("battery"):"by the calendar"],["Electrolysers",()=>G.learn?doubles("electro"):"by the calendar"],["Solar cells in the 2040s, if nobody builds any",cap("sun",19)]],
  limit:[["New wind power in a year, at most",()=>G.pace?share(PACE.wind):"no limit"],["New solar power in a year, at most",()=>G.pace?share(PACE.sun):"no limit"]],
  enough:[["By car in the 2040s",less("car")],["By train",less("rail")],["Flights abroad",less("fly")],["Goods on the road",less("goods")],["Hot water",less("tub")],["Machines at home",less("home")]],
  amoc:[["A winter",()=>G.chill?"−4.5 °C":"2.0 °C"],["A whole year",()=>G.chill?"4.0 °C":"8.7 °C"],["Need for heat in the homes",()=>G.chill?`+${Math.round(100*(G.chill.x-1))}%`:"as today"]],
  full:[["People in the 1900s",folk(5)],["People in the 1950s",folk(10)],["People in the 2020s",folk(17)],["People in the 2040s",folk(19)]]};
export async function page(w,put){
  const x=WORLDS[w],R=ROWS[x.id]||[],m=mine(w);
  const html=b=>`<button type="button" class="g-lnk" data-do="worlds" data-f="worlds">All fourteen worlds</button><figure class="g-obj">${pic(w,true)}<figcaption><b>${x.name}</b> Illustration</figcaption></figure><h2 class="vh" tabindex="-1" data-f="head">${x.name}</h2><p class="g-ld">${esc(x.line)}</p><p>${esc(x.rule)}${w?" All other rules stay the same.":""}</p>
${R.length?`<table class="g-cmpw"><caption class="vh">What is different in this world</caption><thead><tr><th scope="col">What is different</th><th scope="col">In this world</th><th scope="col">As it was</th></tr></thead><tbody>${R.map(([n,f])=>`<tr><th scope="row">${n}</th><td>${read(w,f)}</td><td>${read(0,f)}</td></tr>`).join("")}</tbody></table>`:""}
${b||m?`<ul class="g-ends">${b?`<li><b>${deg(b.deg)}</b><span>Best end of the computer players from 1850</span></li><li><b>${deg(b.real)}</b><span>With the real choices of Denmark</span></li>`:""}${m?`<li><b>${deg(m.deg)}</b><span>Your best end here</span></li>`:""}</ul>`:""}
${x.s?`<p class="g-hint">From ${listing(x.s.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`))}</p>`:""}
<div class="g-start">${x.ask?`<button type="button" class="btn" data-do="mission" data-v="${x.ask}" data-f="ask">${QUESTIONS.find(q=>q.id===x.ask).t}</button><p class="g-hint">A question of science for ten minutes, played in this world.</p>`:""}<h3>By the clock${w?" in this world":""}, from</h3><div class="r">${[[0,1850],[12,1970],[17,2020]].map(([t,y])=>`<button type="button" class="g-b" data-do="live" data-v="${t}" data-w="${w}">${y}</button>`).join("")}</div><h3>Decade by decade, with the letters of a family</h3><button type="button" class="${x.ask?"g-b":"btn"}" data-do="story" data-v="${w}" data-f="play">Open the chest${w?" in this world":""}</button><h3>With all controls and no letters, from</h3><div class="r">${[[0,1850],[5,1900],[10,1950],[14,1990],[17,2020]].map(([t,y])=>`<button type="button" class="g-b" data-do="start" data-v="${t}" data-w="${w}">${y}</button>`).join("")}</div><p class="g-hint">A later start takes over the choices of the real Denmark until that year.</p></div>`;
  put(html(null));try{const b=await best();put(html(b[w]),true)}catch(e){}
}
