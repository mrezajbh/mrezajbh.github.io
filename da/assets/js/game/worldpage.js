import{$D,$P,$Z}from"../i18n.js";// The gallery of the fourteen worlds and the page of one world, in the window over the map.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as Store from "./store.js";
import {WORLDS,LEARN,LESS,PACE} from "./worlds.js";
import {QUESTIONS} from "./missions.js";
import {split} from "./code.js";
import {sig,esc} from "./fmt.js";
import {listing,signed} from "./join.js";
const year=t=>1850+10*t,deg=x=>`${$D(x.toFixed(2))} °C`;
export const nameOf=w=>WORLDS[w].name,indexOf=id=>WORLDS.findIndex(x=>x.id===id);
const pic=(w,big)=>`<picture><source type="image/avif" srcset="../assets/img/game/worlds/${WORLDS[w].id}.avif"><img src="../assets/img/game/worlds/${WORLDS[w].id}.webp" alt="" width="1000" height="750"${big?"":' loading="lazy"'} decoding="async"></picture>`;
// the best games of the computer players in each world, written by a private script and played again by the public tests
let J=null;export const best=()=>J=J||fetch(new URL("../../../../assets/data/game-worlds.json",import.meta.url)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(x=>x.worlds);
const mine=w=>Store.mine().filter(x=>split(x.g).world===w).sort((a,b)=>a.deg-b.deg)[0];
export async function gallery(put){
  const card=(x,w,b)=>{const m=mine(w);return`<li><button type="button" data-do="world" data-v="${w}" data-f="w${w}">${$D(pic(w))}<b>${$D(x.name)}</b><span>${$D(esc(x.line))}</span>${b||m?`<em>${b?`Bedst: ${$D(deg(b.deg))}`:""}${b&&m?" · ":""}${m?`Du: ${$D(deg(m.deg))}`:""}</em>`:""}</button></li>`};
  const list=(b,f)=>`<ul class="g-things g-wls">${WORLDS.map((x,w)=>f(x)?card(x,w,b&&b[w]):"").join("")}</ul>`;
  const page=b=>`<h2 tabindex="-1" data-f="head">Fjorten verdener</h2><p>I hver verden er én ting anderledes, og alle andre regler bliver. Ingen ved, hvad der ville være sket: en verden er et tankeeksperiment, lavet af virkelige tal. En god plan holder i mere end én af dem.</p><h3 class="g-wlh">Fra forskningsartikler</h3>${$D(list(b,x=>x.s))}<h3 class="g-wlh">Som det var, og ni andre måder</h3>${$D(list(b,x=>!x.s))}${b?`<p class="g-hint">Bedst: den køligste slutning, som computerspillerne fandt med 13 byer og fuld levestandard, fra 1850.</p>`:""}`;
  put(page(null));try{put(page(await best()),true)}catch(e){}
}
// ---------- what is different, in numbers: read from the tables of both worlds
const read=(w,f)=>{const was=E.world();E.enter(w);try{return f()}finally{E.enter(was)}};
const all=id=>()=>{const r=E.TECH.find(x=>x[0]===id);return r[2]>=E.N?/*t*/"aldrig":`fra ${$D(year(r[2]))}'erne`},fuel=(k,t)=>()=>`${$D(sig(G.price[k][t],2))} € pr. MWh`,cap=(k,t)=>()=>`${$D(Math.round(G.plant[k].cap[t]/10)*10)} € pr. kW`,at=(v,t)=>Array.isArray(v)?v[t]:v;
const hours=(k,t)=>()=>`${$D(Math.round(at(G.plant[k].flh,t)).toLocaleString("en-US"))} timer`,folk=t=>()=>`${$D(G.pop[t].toFixed(1))} millioner`;
const doubles=k=>`−${(100*(1-LEARN[k].left)).toFixed(1)}%`,share=x=>`${$D((100*x).toFixed(1))}% af al strøm`,less=k=>()=>{const v=G.less?Math.round(100*(LESS[k][2]-1)):0;return v?signed(v<0?"−":"+",Math.abs(v)+"%"):"som i 2020"};
const TIME=[["Vindmøller til havs for alle",all("sea")],["Solceller for alle",all("sun")],["E-brændstof for alle",all("efuel")],["Solceller i 2010'erne",cap("sun",16)],["Vindmøller til havs i 2020'erne",cap("sea",17)]];
const ROWS={cheap:[["Olie i 1980'erne",fuel("oil",13)],["Gas i 2020'erne",fuel("gas",17)],["Kul i 2020'erne",fuel("coal",17)]],dear:[["Olie i 2000'erne",fuel("oil",15)],["Gas i 2040'erne",fuel("gas",19)],["Kul i 2040'erne",fuel("coal",19)]],fast:TIME,slow:TIME,
  alone:[["Kabler til nabolandene",()=>E.TECH.find(x=>x[0]==="cable")[2]>=E.N?/*t*/"ingen":`op til ${$D(sig(E.POT.reduce((c,x)=>c+x.abroad,0),2))} GW`]],noatom:[["Reaktorer for alle",all("nuclear")]],
  nostore:[["CO₂ ned i jorden, pr. person",()=>G.nostore?/*t*/"ingen":`op til ${$D((2*E.REMOVE).toFixed(1))} ton om året`]],calm:[["En vindmølle på land kører med fuld effekt i",hours("wind",17)],["En til havs",hours("sea",17)],["En vejrmølle fra 1850'erne",hours("windmill",0)]],
  learn:[["Solceller, hver gang verden har dobbelt så meget",()=>G.learn?doubles("sun"):"efter kalenderen"],["Vindmøller",()=>G.learn?doubles("wind"):"efter kalenderen"],["Batterier",()=>G.learn?doubles("battery"):"efter kalenderen"],["Elektrolysører",()=>G.learn?doubles("electro"):"efter kalenderen"],["Solceller i 2040'erne, hvis ingen bygger nogen",cap("sun",19)]],
  limit:[["Ny vindkraft på et år, højst",()=>G.pace?share(PACE.wind):"ingen grænse"],["Ny solkraft på et år, højst",()=>G.pace?share(PACE.sun):"ingen grænse"]],
  enough:[["I bil i 2040'erne",less("car")],["Med tog",less("rail")],["Flyrejser til udlandet",less("fly")],["Gods på vej",less("goods")],["Varmt vand",less("tub")],["Maskiner i hjemmet",less("home")]],
  amoc:[["En vinter",()=>G.chill?"−4,5 °C":"2,0 °C"],["Et helt år",()=>G.chill?"4,0 °C":"8,7 °C"],["Varmebehov i boligerne",()=>G.chill?`+${Math.round(100*(G.chill.x-1))}%`:"som i dag"]],
  full:[["Indbyggere i 1900'erne",folk(5)],["Indbyggere i 1950'erne",folk(10)],["Indbyggere i 2020'erne",folk(17)],["Indbyggere i 2040'erne",folk(19)]]};
export async function page(w,put){
  const x=WORLDS[w],R=ROWS[x.id]||[],m=mine(w);
  const html=b=>`<button type="button" class="g-lnk" data-do="worlds" data-f="worlds">Alle fjorten verdener</button><figure class="g-obj">${$D(pic(w,true))}<figcaption><b>${$D(x.name)}</b> Illustration</figcaption></figure><h2 class="vh" tabindex="-1" data-f="head">${$D(x.name)}</h2><p class="g-ld">${$D(esc(x.line))}</p><p>${$D(esc(x.rule))}${w?" Alle andre regler forbliver de samme.":""}</p>
${R.length?`<table class="g-cmpw"><caption class="vh">Hvad der er anderledes i denne verden</caption><thead><tr><th scope="col">Hvad der er anderledes</th><th scope="col">I denne verden</th><th scope="col">Som det var</th></tr></thead><tbody>${R.map(([n,f])=>`<tr><th scope="row">${$D(n)}</th><td>${$D(read(w,f))}</td><td>${$D(read(0,f))}</td></tr>`).join("")}</tbody></table>`:""}
${b||m?`<ul class="g-ends">${b?`<li><b>${$D(deg(b.deg))}</b><span>Computerspillernes bedste slutning fra 1850</span></li><li><b>${$D(deg(b.real))}</b><span>Med Danmarks virkelige valg</span></li>`:""}${m?`<li><b>${$D(deg(m.deg))}</b><span>Din bedste slutning her</span></li>`:""}</ul>`:""}
${x.s?`<p class="g-hint">Fra ${$D(listing(x.s.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`)))}</p>`:""}
<div class="g-start">${x.ask?`<button type="button" class="btn" data-do="mission" data-v="${x.ask}" data-f="ask">${$D(QUESTIONS.find(q=>q.id===x.ask).t)}</button><p class="g-hint">Et spørgsmål fra videnskaben til ti minutter, spillet i denne verden.</p>`:""}<h3>Efter uret${w?" i denne verden":""}, fra</h3><div class="r">${[[0,1850],[12,1970],[17,2020]].map(([t,y])=>`<button type="button" class="g-b" data-do="live" data-v="${t}" data-w="${w}">${$D(y)}</button>`).join("")}</div><h3>Årti for årti, med en families breve</h3><button type="button" class="${x.ask?"g-b":"btn"}" data-do="story" data-v="${w}" data-f="play">Åbn kisten${w?" i denne verden":""}</button><h3>Med alle betjeningselementer og ingen breve, fra</h3><div class="r">${[[0,1850],[5,1900],[10,1950],[14,1990],[17,2020]].map(([t,y])=>`<button type="button" class="g-b" data-do="start" data-v="${t}" data-w="${w}">${$D(y)}</button>`).join("")}</div><p class="g-hint">En senere start overtager det virkelige Danmarks valg indtil det år.</p></div>`;
  put(html(null));try{const b=await best();put(html(b[w]),true)}catch(e){}
}
/* made by a program from /assets/js/game/worldpage.js, sha256 45f3291934f81250 */
