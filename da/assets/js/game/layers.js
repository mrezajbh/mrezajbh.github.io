import{$D,$P,$Z}from"../i18n.js";// The layers of the map: one number of every town, as a tint of its area and in figures under its name. The numbers are those that the rules use (engine.js); nothing is estimated here.
import {G} from "./data.js";
import * as E from "./engine.js";
import {K,KINDS,TECH,TI,ALL,AREA} from "./state.js";
import {sig,pow,mt,sum} from "./fmt.js";
import {signed} from "./join.js";
const NONE=/*t*/"ingen";                                                         // shown where a layer has nothing, and asked for below: one constant, so that both stay the same text in every language
const STATIONS=["watermill","windmill","turbine","wind","sea","sun","nuclear","coal","oilst","gasst","woodst","h2st"].filter(k=>K[k]!==undefined&&!/mill$/.test(k)).map(k=>K[k]);
const people=x=>(+x.toPrecision(2)).toLocaleString("en-US"),beside=x=>{const p=Math.round(100*(x-1));return signed(p>0?"+":p<0?"−":"",Math.abs(p)+"%")};
const NEED=["useful","light","work","boil","travel","ships"];                 // terawatt hours a year of useful energy (engine.js, step)
// id, name, what it says, the number of area a in x = {now: the state, S: what stands when the plan is played, R: the decade that is shown, t: which one it is}, its words, whether the scale begins at zero, and the technology that uses it
export const LAYERS=[
  ["people","Mennesker","Hvor mange mennesker bor, er der brug for meget energi.",(a,x)=>E.PEOPLE[a][x.t]*1e6,people,1],
  ["life","Liv",`Det år, hvis liv en by har nået. Målet overalt: ${$D(E.LAST)}.`,(a,x)=>x.now.clock[a],v=>String(Math.floor(v+1e-9)),0],
  ["need","Energibehov","Nyttig energi til varme, lys, arbejde, rejser og skibe, om året.",(a,x)=>x.R?sum(NEED.map(k=>x.R.area[a].need[k]||0)):0,v=>`${$D(sig(v,2))} TWh`,1],
  ["plants","Kraftværker","Alle anlæg, der laver strøm her, med dem, der er planlagt.",(a,x)=>sum(STATIONS.map(k=>E.standing(x.S,k,a,x.t))),v=>v>1e-9?pow(v):NONE,1],
  ["chimneys","Skorstene","CO₂ fra skorstenene på kraftværker og fjernvarme, om året. Kun dér kan CO₂-fangst stå.",(a,x)=>x.R?x.R.area[a].stack:0,v=>v>5e-4?`${$D(mt(v))} Mt`:NONE,1,"ccs"],
  ["wind","Vind på land","En mølles strøm her ved siden af gennemsnittet for Danmark.",a=>G.areas[a].wind,beside,0],
  ["sea","Vind til havs","Plads, der er tilbage til møller på havet.",(a,x)=>left("sea",a,x),v=>v>1e-6?pow(v):NONE,1,"sea"],
  ["forest","Ny skov","Jord, der er tilbage til ny skov.",(a,x)=>left("forest",a,x),v=>v>1e-6?`${$D(sig(v,2))} km²`:NONE,1]];
const left=(k,a,x)=>Math.max(0,E.POT[a][k]-E.standing(x.S,K[k],a,x.t));
// the numbers of a layer, their words, and a tint from 0 (least) to 1 (most); below zero: nothing here
export function layer(id,x){
  const[,name,words,f,say,zero,tec]=LAYERS.find(l=>l[0]===id),late=tec&&x.R&&!x.R.known[TI[tec]],text=words+(late?` Teknologien kommer senest i ${$D(1850+10*TECH[TI[tec]][2])}.`:""),v=ALL.map(a=>f(a,x)),hi=Math.max(...v),lo=zero?0:Math.min(...v);
  return{id,name,text,v,say:v.map(say),tint:v.map(y=>hi<=lo?.5:zero&&y<=hi*1e-6?-1:(y-lo)/(hi-lo)),ends:[say(lo===0&&zero?0:lo),say(hi)],top:v.indexOf(hi),low:v.indexOf(Math.min(...v))};
}
export function createLayers(o){                                        // o: words and hush (the bubble), stage, signs, x (whose numbers), moved (the bubble needs room), say, close
  let on="";
  const html=L=>`<button type="button" class="g-bx" data-do="hush" data-f="hush" aria-label="Luk lagene">${$D(o.close)}</button><b>Kortets lag</b><div class="g-ly" role="group" aria-label="Lag">${LAYERS.map(([k,n])=>`<button type="button" class="g-chip" data-do="layer" data-v="${k}" data-f="ly${k}" aria-pressed="${k===on}">${$D(n)}</button>`).join("")}</div>${L?`<span class="wy">${$D(L.text)}</span><span class="g-lgd">${L.ends[0]===L.ends[1]?`<span>${L.ends[1]===NONE?"ingen indtil nu":`overalt ${$D(L.ends[1])}`}</span>`:`<span>${$D(L.ends[0])}</span><i></i><span>${$D(L.ends[1])}</span>`}</span>`:""}`;
  function show(id){
    const was=on;on=id;const L=layer(id,o.x()),h=html(L),row=()=>document.querySelector(".g-bub .g-ly"),x=was?row()?.scrollLeft||0:0;on="";o.words(h,0,end);on=id;put(L);row().scrollLeft=x;if(!was)o.moved();o.say(`${$D(L.name)}. Mest: ${$D(AREA[L.top])}, ${$D(L.say[L.top])}. Mindst: ${$D(AREA[L.low])}, ${$D(L.say[L.low])}.`);
  }
  const put=L=>{o.stage.paint(L.tint.map(v=>v<0?-2:2+v));o.stage.below(L.say.map(s=>`<i class="g-vl">${$D(s)}</i>`))};
  function end(){if(!on)return;on="";o.stage.paint(null);o.signs();o.moved()}
  return{get on(){return on},show,toggle(){on?o.hush():show("people")},again(){if(on)put(layer(on,o.x()))}};
}
/* made by a program from /assets/js/game/layers.js, sha256 7084497598dba1af */
