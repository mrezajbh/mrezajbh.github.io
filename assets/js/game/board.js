// Up to four games side by side: the finished games of this browser, the best game of the computer players and the real Denmark.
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
const ROWS=[["World",x=>WORLDS[x.world].name],["Warming if the whole world lived so",x=>`<strong>${x.r.deg.toFixed(2)} °C</strong>`],["Living standard, real Danes = 100%",x=>pct(x.r.wel,1)],["Greenhouse gases in the 2040s",x=>mt(x.r.net)+" Mt a year"],["Towns that live as today",x=>`${x.r.cities} of ${A}`],["Years of the stress test that hold",x=>x.holds===undefined?"not tested":`${x.holds} of 256`],
  ["Power in the 2040s",x=>power(x.s.last)],["Homes",x=>low(W.HEAT[main(x.s,"h")])],["Walls",x=>low(W.INSUL[main(x.s,"i")])],["Work",x=>low(W.WORK[main(x.s,"w")])],["Travel",x=>low(W.TRAVEL[main(x.s,"r")])],["Farms",x=>low(W.FARM[main(x.s,"f")])],
  ["E-fuel and green ammonia",x=>sig((x.s.last.fuel.efuel||0)+(x.s.last.fuel.ammonia||0),2)+" TWh a year"],["CO₂ into the ground",x=>mt(Math.max(0,-x.s.last.co2.stored||0))+" Mt a year"],["New forest",x=>sig(total(x.s,"forest"),2)+" km²"],["Pioneers",x=>x.pio.length?listing(x.pio.slice(0,5).map(([t,i])=>`${low(W.TECHS[TECH[i][0]])} (${year(t)}s)`))+(x.pio.length>5?` and ${x.pio.length-5} more`:""):/*t*/"none"]];
export async function board(el,now){
  const own=Store.mine(),list=own.map((x,i)=>({id:"g"+i,name:`Game ${own.length-i}`,g:x.g,deg:x.deg,holds:x.holds,at:x.at}));let refs=null;try{refs=await best()}catch(e){}
  if(refs)list.push({id:"best",name:"Best game of the computer players",g:refs[0].g,deg:refs[0].deg,holds:refs[0].holds});list.push({id:"real",name:"The real Denmark",g:null,deg:refs?refs[0].real:undefined,holds:refs?refs[0].realHolds:undefined});
  if(!el.isConnected)return;const mineNow=now&&list.find(x=>x.g===now),on=new Set([...(mineNow?[mineNow.id]:[]),...list.slice(0,own.length).map(x=>x.id)].slice(0,2));for(const id of["best","real"])if(list.some(x=>x.id===id))on.add(id);
  const kept={},was=E.world(),of=x=>kept[x.id]=kept[x.id]||{...story(x.g||past()),holds:x.holds},when=x=>x.at?new Date(x.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"";
  function draw(focus){
    let L1;try{L1=list.filter(x=>on.has(x.id)).map(x=>[x,of(x)])}finally{E.enter(was)}
    const lo=Math.min(0,...L1.flatMap(([,x])=>x.gas)),hi=Math.max(1,...L1.flatMap(([,x])=>x.gas));
    el.innerHTML=`<div class="g-chsn" role="group" aria-label="Games to compare, up to four">${list.map(x=>`<button type="button" class="g-chip" data-g="${x.id}" aria-pressed="${on.has(x.id)}"${!on.has(x.id)&&on.size>=MOST?" disabled":""}>${x.name}${x.deg!==undefined?`<small>${x.deg.toFixed(2)} °C</small>`:""}</button>`).join("")}</div>
${own.length?"":'<p class="g-hint">Your own games appear here when you have finished one in this browser.</p>'}${on.size>=MOST?'<p class="g-hint">Four games stand side by side. Take one away to see another one.</p>':""}
<div class="g-brd"><table><caption class="vh">Games side by side</caption><thead><tr><th scope="col"><span class="vh">What</span></th>${L1.map(([x])=>`<th scope="col">${x.name}${when(x)?`<small>${when(x)}</small>`:""}</th>`).join("")}</tr></thead><tbody><tr class="pl"><th scope="row">Greenhouse gases, Mt a year</th>${L1.map(()=>`<td><figure class="g-ch"><figcaption class="vh">Greenhouse gases by decade</figcaption></figure></td>`).join("")}</tr>${ROWS.map(([n,f])=>`<tr><th scope="row">${n}</th>${L1.map(([,x])=>{E.enter(x.world);const v=f(x);E.enter(was);return`<td>${v}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`;
    el.querySelectorAll(".pl figure").forEach((f,i)=>columns(f,{x:Array.from({length:N},(_,t)=>year(t)),you:L1[i][1].gas,real:Array(N).fill(null),unit:"Mt a year, counted as CO₂",f:mt,range:[lo,hi],mini:true,name:["Greenhouse gases",""]}));
    if(focus)el.querySelector(`[data-g="${focus}"]`)?.focus({preventScroll:true});
  }
  el.addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b||b.disabled)return;const id=b.dataset.g;if(on.has(id)){if(on.size>1)on.delete(id)}else on.add(id);draw(id)});draw();
}
