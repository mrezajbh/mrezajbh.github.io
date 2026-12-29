import{$D,$P,$Z}from"../i18n.js";// Up to four games side by side: the finished games of this browser, the best game of the computer players and the real Denmark.
import * as E from "./engine.js";
import * as L from "./policy.js";
import * as Store from "./store.js";
import * as W from "./names.js";
import {WORLDS} from "./worlds.js";
import {split,decodeTurn,encodeTurn,join} from "./code.js";
import {columns} from "./charts.js";
import {sig,mt,pct} from "./fmt.js";
import {listing} from "./join.js";
import {best} from "./worldpage.js";
const {A,N,TECH}=E,year=t=>1850+10*t,MOST=4,low=s=>s.replace(/^(?!Power-|CO)./,c=>c.toLowerCase());
const story=text=>{const x=split(text),gas=[],pio=[];let s=E.start(x.world);for(const t of x.turns){const P=decodeTurn(s,t,x.version);if(P.pio>=0)pio.push([s.t,P.pio]);s=E.step(s,P);gas.push(s.last.co2.net)}return{s,gas,pio,r:E.result(s),world:x.world}};
const past=()=>{let s=E.start(0);const T=[];while(s.t<N){const P=L.history(s);T.push(encodeTurn(s,P,true));s=E.step(s,P)}return join(T)};
// the way that most people live by, and what gives the power
const main=(s,k)=>{const c={};for(let a=0;a<A;a++)c[s[k][a]]=(c[s[k][a]]||0)+E.PEOPLE[a][N-1];return+Object.entries(c).sort((x,y)=>y[1]-x[1])[0][0]};
const power=R=>{const l=W.POWER.map(([k,n])=>[n,R.power[k]||0]),all=l.reduce((c,x)=>c+x[1],0)||1;return listing(l.sort((x,y)=>y[1]-x[1]).slice(0,3).filter(x=>x[1]>.02*all).map(([n,x])=>`${low(n)} ${pct(x/all)}`))};
const total=(s,k)=>L.total(s,E.KINDS.indexOf(k),N-1);
const ROWS=[["Verden",x=>WORLDS[x.world].name],["Opvarmning, hvis hele verden levede sådan",x=>`<strong>${$D(x.r.deg.toFixed(2))} °C</strong>`],["Levestandard, virkelige danskere = 100%",x=>pct(x.r.wel,1)],["Drivhusgasser i 2040'erne",x=>`${$D(mt(x.r.net))} Mt om året`],["Byer, der lever som i dag",x=>`${$D(x.r.cities)} af ${$D(A)}`],["År i stresstesten, der holder",x=>x.holds===undefined?"ikke testet":`${$D(x.holds)} af 256`],
  ["Strøm i 2040'erne",x=>power(x.s.last)],["Boliger",x=>low(W.HEAT[main(x.s,"h")])],["Mure",x=>low(W.INSUL[main(x.s,"i")])],["Arbejde",x=>low(W.WORK[main(x.s,"w")])],["Rejser",x=>low(W.TRAVEL[main(x.s,"r")])],["Landbrug",x=>low(W.FARM[main(x.s,"f")])],
  ["E-brændstof og grøn ammoniak",x=>`${$D(sig((x.s.last.fuel.efuel||0)+(x.s.last.fuel.ammonia||0),2))} TWh om året`],["CO₂ ned i jorden",x=>`${$D(mt(Math.max(0,-x.s.last.co2.stored||0)))} Mt om året`],["Ny skov",x=>`${$D(sig(total(x.s,"forest"),2))} km²`],["Pionerteknologier",x=>x.pio.length?listing(x.pio.slice(0,5).map(([t,i])=>`${$D(low(W.TECHS[TECH[i][0]]))} (${$D(year(t))}'erne)`))+(x.pio.length>5?` og ${$D(x.pio.length-5)} flere`:""):/*t*/"ingen"]];
export async function board(el,now){
  const own=Store.mine(),list=own.map((x,i)=>({id:"g"+i,name:`Spil ${$D(own.length-i)}`,g:x.g,deg:x.deg,holds:x.holds,at:x.at}));let refs=null;try{refs=await best()}catch(e){}
  if(refs)list.push({id:"best",name:"Computerspillernes bedste spil",g:refs[0].g,deg:refs[0].deg,holds:refs[0].holds});list.push({id:"real",name:"Det virkelige Danmark",g:null,deg:refs?refs[0].real:undefined,holds:refs?refs[0].realHolds:undefined});
  if(!el.isConnected)return;const mineNow=now&&list.find(x=>x.g===now),on=new Set([...(mineNow?[mineNow.id]:[]),...list.slice(0,own.length).map(x=>x.id)].slice(0,2));for(const id of["best","real"])if(list.some(x=>x.id===id))on.add(id);
  const kept={},was=E.world(),of=x=>kept[x.id]=kept[x.id]||{...story(x.g||past()),holds:x.holds},when=x=>x.at?new Date(x.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"";
  function draw(focus){
    let L1;try{L1=list.filter(x=>on.has(x.id)).map(x=>[x,of(x)])}finally{E.enter(was)}
    const lo=Math.min(0,...L1.flatMap(([,x])=>x.gas)),hi=Math.max(1,...L1.flatMap(([,x])=>x.gas));
    el.innerHTML=$Z(`<div class="g-chsn" role="group" aria-label="Spil til sammenligning, op til fire">${list.map(x=>`<button type="button" class="g-chip" data-g="${x.id}" aria-pressed="${on.has(x.id)}"${!on.has(x.id)&&on.size>=MOST?" disabled":""}>${$D(x.name)}${x.deg!==undefined?`<small>${$D(x.deg.toFixed(2))} °C</small>`:""}</button>`).join("")}</div>
${own.length?"":"<p class=\"g-hint\">Dine egne spil vises her, når du har afsluttet et i denne browser.</p>"}${on.size>=MOST?"<p class=\"g-hint\">Fire spil står side om side. Tag et væk for at se et andet.</p>":""}
<div class="g-brd"><table><caption class="vh">Spil side om side</caption><thead><tr><th scope="col"><span class="vh">Hvad</span></th>${L1.map(([x])=>`<th scope="col">${$D(x.name)}${when(x)?`<small>${$D(when(x))}</small>`:""}</th>`).join("")}</tr></thead><tbody><tr class="pl"><th scope="row">Drivhusgasser, Mt om året</th>${L1.map(()=>`<td><figure class="g-ch"><figcaption class="vh">Drivhusgasser efter årti</figcaption></figure></td>`).join("")}</tr>${ROWS.map(([n,f])=>`<tr><th scope="row">${$D(n)}</th>${L1.map(([,x])=>{E.enter(x.world);const v=f(x);E.enter(was);return`<td>${$D(v)}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`);
    el.querySelectorAll(".pl figure").forEach((f,i)=>columns(f,{x:Array.from({length:N},(_,t)=>year(t)),you:L1[i][1].gas,real:Array(N).fill(null),unit:"Mt om året, regnet som CO₂",f:mt,range:[lo,hi],mini:true,name:["Drivhusgasser",""]}));
    if(focus)el.querySelector(`[data-g="${focus}"]`)?.focus({preventScroll:true});
  }
  el.addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b||b.disabled)return;const id=b.dataset.g;if(on.has(id)){if(on.size>1)on.delete(id)}else on.add(id);draw(id)});draw();
}
/* made by a program from /assets/js/game/board.js, sha256 106cd73cde0fe59d */
