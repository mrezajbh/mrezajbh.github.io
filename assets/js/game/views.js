// What the panel of the game shows in each phase: letter, council, plan, report, end. Only words and buttons; the actions stand in ui.js.
import {sound} from "./sound.js";
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import * as W from "./names.js";
import {NEWS,war} from "./news.js";
import {STORY,LAST,options,letterOf} from "./story.js";
import {WORLDS} from "./worlds.js";
import {ic} from "./icons.js";
import {ageOf,green} from "./look.js";
import * as H from "./how.js";
import * as B from "./pieces.js";
import {pic as small} from "./dock.js";
import {decodeTurn} from "./code.js";
import {said} from "./mates.js";
import * as F from "./cast.js";
import * as M from "./faces.js";
import {check,count,aims,ROLES} from "./goals.js";
import {MEDALS,KEYS,FINAL,cabinet,before} from "./medals.js";
import {esc,sig,eur,pow,mt,pct,plus,dec,sum,amount,nice} from "./fmt.js";
import {listing,signed} from "./join.js";
import {g,N,A,KINDS,NK,TECH,TI,REQ,K,ALL,AREA,copyP,people,trial,open,scope,may,effect,stops,grows,halts,REAL,bill,AGES,era} from "./state.js";
const LAWS=NEWS[18][0][1],year=t=>1850+10*t,low=s=>s.replace(/^(?!Power-|CO)./,c=>c.toLowerCase());
const shot=(n,alt,cls="")=>`<picture class="${cls}"><source type="image/avif" srcset="assets/img/game/chest/${n}.avif"><img src="assets/img/game/chest/${n}.webp" alt="${esc(alt)}" width="1120" height="840" decoding="async"></picture>`;
// ---------- the bar: decade and the state of the country
export const MEAN={money:"Money for energy in these ten years. A country can spend 11% of its income on energy and still grow. What is left stays with the people.",co2:"All greenhouse gases of a year, counted as CO₂: fuels, cement, farms, waste and soils, less what new forests take up and what is stored in the ground. The goal: nothing left in the 2040s.",heat:"The warming of the Earth since 1850 if every person of the world gave off what a person in your Denmark does. The goal: less than 1.5 °C.",life:"The income that is left after the energy bill, beside that of the real Danes, since 1850. The goal: 99% or more.",town:"Towns that live as well as their time allows. The goal: all 13 reach the life of today."};
export function bar(o){                                                // o: the Denmark that is visited (below)
  const own=!o,S=own?g.S:o.S,plan=g.phase==="plan"||(g.phase==="council"&&g.R),R=plan?g.last:S.last,s=plan?g.R:S,t=Math.min(N-1,g.phase==="report"||g.phase==="run"||g.phase==="end"?g.S.t-1:g.S.t),behind=[...S.clock].filter(c=>c<Math.min(2020,1850+10*S.t)-.05).length;
  const m=(k,n,v,bad,part)=>`<button type="button" class="g-m${bad?" bad":""}" data-do="why" data-v="${k}" data-f="m${k}"${own?"":" disabled"}>${ic(k,18)}<span>${n}</span><b>${v}</b>${part===undefined?"":`<i class="g-ln"><i style="width:${(100*Math.min(1,Math.max(0,part))).toFixed(1)}%"></i></i>`}</button>`,w=s.ref?s.wel/s.ref:1;
  const know=plan||["report","run","end"].includes(g.phase)?R.known:E.knows(g.S,g.S.t),tl=M.tally();
  return`<button type="button" class="g-ib" data-do="close" data-f="close" aria-label="Leave the game. It stays as it is.">${ic("close")}</button>
${own?`<span class="g-me" aria-hidden="true">${F.face("",tl.of&&g.phase==="report"?count(g.stars.at(-1)||{})>1?"glad":"sad":"calm")}</span>`:""}<div class="g-now"><b>${year(t)}s</b><span>${o?whose(g.seen):s.world?WORLDS[s.world].name:AGES[era(t,know)]}</span></div>
${own&&tl.of?`<button type="button" class="g-stb" data-do="stars" data-f="stars" aria-label="${tl.n} of ${tl.of} stars so far. What are they?" title="Stars">${M.star(1)}<b>${tl.n}</b></button>`:""}
<div class="g-ms" role="group" aria-label="State of the country">${m("money",METER.money,R?pct(R.ask/R.purse):"0%",R&&R.ask>R.purse*1.0001,R?R.ask/R.purse:0)}${m("co2",METER.co2,R?mt(R.co2.net)+" Mt":"0 Mt")}${m("heat",METER.heat,sig(s.deg,2)+" °C",s.deg>1.5,s.deg/1.5)}${m("life",METER.life,pct(w,w>.995&&w<1.005?0:1),w<.99)}${m("town",METER.town,`${A-behind} of ${A}`,behind)}</div>
<button type="button" class="g-ib" data-do="chest" data-f="chest" aria-label="Open the chest: the letters so far" title="The chest"${g.mode==="story"?"":" hidden"}>${ic("chest")}</button><button type="button" class="g-ib" data-do="menu" data-f="menu" aria-label="Menu" title="Menu">${ic("menu")}</button>`;
}
const counts=t=>g.watch||g.shown||!!g.turns[t]&&g.turns[t][0]!=="~";
export const time=()=>Array.from({length:N},(_,i)=>`<li class="${i<g.S.t?"done":i===g.S.t&&g.phase!=="end"?"now":""}"${i===g.S.t&&g.phase!=="end"?' aria-current="step"':""}><span>${i%5===0?year(i):""}</span>${i<g.S.t&&counts(i)?`<i class="g-dts">${ROLES.map(w=>`<i class="${w}${g.stars[i]&&g.stars[i][w]?" on":""}"></i>`).join("")}</i>`:""}<i class="vh">${dec(i)}${i<g.S.t?", played"+(counts(i)&&g.stars[i]?`, ${count(g.stars[i])} of 3 stars`:""):""}</i></li>`).join("")+`<li class="e" aria-hidden="true"><span>2050</span></li>`;
const METER={money:"Budget used",co2:"Greenhouse gases a year",heat:"Warming",life:"Living standard",town:"Towns on time"};
// a result of the own game, opened equation by equation on the page of the theory (what: warm, bill or wel there)
const opened=(what,say="Open this number, equation by equation")=>what&&g.turns.length&&!g.watch&&!g.shown?`<a class="g-b g-opn" href="game-theory.html?who=own${what==="warm"?"":"&amp;what="+what}&amp;decade=${1850+10*(Math.min(g.turns.length,N)-1)}#open" target="_blank" rel="noopener">${say}</a>`:"";
export const why=k=>`<h2 tabindex="-1" data-f="head">${METER[k]}</h2><p>${MEAN[k]}</p><div class="g-chs"></div>${opened({money:"bill",heat:"warm",co2:"warm",life:"wel"}[k])}${k==="co2"?H.chips(()=>1,"co2","methane","out"):""}${k==="heat"?`<button type="button" class="g-b g-erb" data-do="earth" data-f="earth1">${ic("world",20)}<span>See the Earth of this game</span></button><p class="g-hint">This number counts the CO₂ in a straight line. The Earth of the game is computed with a climate model: how the oceans and the forests take up CO₂, how methane fades away, and how sure one can be.</p>`:""}`;
// the year whose life each town has reached
export const clocks=()=>`<table class="g-clk"><thead><tr><th scope="col">Town</th><th scope="col">Lives like Denmark in</th></tr></thead><tbody>${ALL.map(a=>[AREA[a],g.S.clock[a]]).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0])).map(([n,c])=>`<tr><th scope="row">${n}</th><td><i style="width:${((c-1850)/(E.LAST-1850)*100).toFixed(1)}%"></i><b>${Math.floor(c)}</b></td></tr>`).join("")}</tbody></table>`;
// a town that was clicked while no plan is open
export function tip(a,s=g.S){const t=Math.min(N-1,s.t);return`<b>${esc(AREA[a])}</b> lives like Denmark in <b>${Math.floor(s.clock[a])}</b>. ${(+(E.PEOPLE[a][t]*1e6).toPrecision(2)).toLocaleString("en-US")} people. Homes: ${low(W.HEAT[s.h[a]])}. Work: ${low(W.WORK[s.w[a]])}. Travel: ${low(W.TRAVEL[s.r[a]])}. Farms: ${low(W.FARM[s.f[a]])}.`}
// ---------- the letter of the decade
const written=(t,s)=>{const x=letterOf(s,t);return`<div class="g-txt">${x.opened&&t?`<p>${esc(x.opened)}</p>`:""}<p>${esc(x.said)}</p><p class="g-sig">${x.who}</p></div>`};
// the thing from the chest, and in front of it the person who has put it there
const thing=(t,x)=>`<figure class="g-obj g-wr">${shot(x.pic,x.thing)}${F.writer(t)}<figcaption><b>${x.who}</b><span>${x.role}, ${year(t)}s</span><small>${x.thing} · Illustration</small></figcaption></figure>`;
const truth=(t,s)=>{const x=letterOf(s,t);return`<details class="g-true"><summary>${x.dream?"An imagined letter. What is known today":x.other?"A letter from another world. What really happened":"What is true in it"}</summary><ul>${x.true.map(([a,u])=>`<li>${esc(a)} <a href="${u}" rel="noopener" target="_blank">Source</a></li>`).join("")}</ul><p>The family is invented.</p></details>`};
// the picture of the next letter, loaded while the ten years pass
export const early=t=>{const d=document.createElement("div");d.innerHTML=shot((t<N?STORY[t]:LAST).pic,"");return d};
export function letter(){
  const t=g.S.t,x=letterOf(g.S),O=options(g.S);
  return`<div class="g-body g-let"><h2 class="vh" tabindex="-1" data-f="head">The letter of the ${year(t)}s</h2>${thing(t,x)}
${written(t,g.S)}${truth(t,g.S)}
<h3 class="g-ask">${esc(x.ask)}</h3><div class="g-picks">${O.map((o,i)=>o.no?`<div class="g-pick no"><b>${esc(o.n)}</b><span>${esc(o.no)}</span></div>`:`<button type="button" class="g-pick" data-do="pick" data-v="${i}" data-f="pick${i}"><b>${esc(o.n)}</b><span>${esc(o.s)}</span>${ic("next",20)}</button>`).join("")}</div></div>`;
}
// ---------- what a plan does, in a few lines
const PRE={h:"Homes",w:"Work",r:"Travel",i:"Walls",f:"Farms"},IC={h:"homes",w:"work",r:"travel",i:"walls",f:"land"},NAME={h:W.HEAT,w:W.WORK,r:W.TRAVEL,f:W.FARM,i:W.INSUL.map((x,i)=>i?`insulation, ${low(x)}`:"as built")};
const where=L1=>L1.length===A?"":L1.length>2?` in ${L1.length} areas`:` in ${listing(L1.map(a=>AREA[a]),"&")}`;
export function gist(S,P,most=5){
  const o=[],t=S.t,p=people(t),all=sum(p);
  for(const k of["h","w","r","i","f"]){const c={};for(const a of ALL)if(P[k][a]!==S[k][a])(c[P[k][a]]=c[P[k][a]]||[]).push(a);
    const l=Object.entries(c).map(([v,L1])=>[+v,L1,sum(L1.map(a=>p[a]))/all]).sort((x,y)=>y[2]-x[2]);if(l.length)o.push([IC[k],`${PRE[k]}: ${low(NAME[k][l[0][0]])}${where(l[0][1])}`,.5+l[0][2]])}
  const L1=[...P.link].filter(Boolean).length,L0=[...S.link].filter(Boolean).length;if(L1!==L0)o.push(["power",L1>L0?`${L1-L0} new cables between the areas`:`${L0-L1} cables fewer`,.8]);
  const B=[];for(let k=0;k<NK;k++){let gw=0,shut=0,eu=0;for(const a of ALL){const x=P.n[k*A+a]*E.unitOf(k,a,t);if(x>0){gw+=x;eu+=E.price(k,t,x,a)+10*(k===K.wet?E.upkeep(k,t,x,a):0)}else shut-=x}if(gw>1e-9)B.push([k,gw,eu]);if(shut>1e-9&&!gw)B.push([k,-shut,0])}
  const cost=sum(B.map(x=>x[2]))||1;B.sort((x,y)=>y[2]-x[2]);for(const[k,gw,c]of B.slice(0,3)){const n=KINDS[k],m=W.PLANT[n][0].toLowerCase().replace("co₂","CO₂");o.push([["forest","wet","char","biogas"].includes(n)?"land":["solheat","geo"].includes(n)?"homes":["electro","soec","efuel","ammonia","h2st","capture","dac"].includes(n)?"ptx":["arc","pyro","split"].includes(n)?"plasma":"power",gw<0?`${amount(k,-gw)} of ${m} close`:n==="forest"?`${amount(k,gw)} of new forest`:`${amount(k,gw)} of ${m}`,.35+1.2*c/cost])}
  o.sort((x,y)=>y[2]-x[2]);const r=o.slice(0,P.pio>=0?most-1:most);if(P.pio>=0)r.push(["research",`Pioneer: ${low(W.TECHS[TECH[P.pio][0]])}`]);
  if(!r.length)r.push(["check","Everything stays as it is"]);return r;
}
// ---------- the council
export const WHO={treasurer:["Treasurer","The smallest energy bill of twenty years."],engineer:["Engineer","Less greenhouse gas, and a life as good as that of the real Danes."],forester:["Forester","The least greenhouse gas of twenty years, whatever it costs."],own:["Your own plan","Changed by you."]};
// whole texts about the three advisers, so that every language can write them in its own way. STARS: who gives a star, by treasurer 1 + engineer 2 + forester 4
const STARS=["","Stars from the treasurer","Stars from the engineer","Stars from the treasurer and engineer","Stars from the forester","Stars from the treasurer and forester","Stars from the engineer and forester","Stars from the treasurer, engineer and forester"],
  SAME={treasurer:"Proposes the same plan as the treasurer.",engineer:"Proposes the same plan as the engineer.",forester:"Proposes the same plan as the forester."},
  LETPLAY={treasurer:"Let the treasurer play on by itself",engineer:"Let the engineer play on by itself",forester:"Let the forester play on by itself"},
  PLAYS={treasurer:y=>`The treasurer plays the ${y}s`,engineer:y=>`The engineer plays the ${y}s`,forester:y=>`The forester plays the ${y}s`},
  WHOSE={treasurer:"The treasurer’s Denmark",engineer:"The engineer’s Denmark",forester:"The forester’s Denmark"},
  WATCH={treasurer:"Watch the treasurer",engineer:"Watch the engineer",forester:"Watch the forester"},
  PLAYED={treasurer:y=>`The treasurer, one of the three AI agents, has played this game from ${y} to 2050.`,engineer:y=>`The engineer, one of the three AI agents, has played this game from ${y} to 2050.`,forester:y=>`The forester, one of the three AI agents, has played this game from ${y} to 2050.`},
  TIER={bronze:"Bronze",silver:"Silver",gold:"Gold"};
// towns that stop growing, as whole sentences. l: the towns, need: what is missing, more: a sentence behind it
const stopsL=(l,need,more)=>l.length===A?`All towns stop growing: there is not enough ${need}.${more}`:l.length>3?`${l.length} towns stop growing: there is not enough ${need}.${more}`:l.length>1?`${listing(l.map(a=>AREA[a]))} stop growing: there is not enough ${need}.${more}`:`${AREA[l[0]]} stops growing: there is not enough ${need}.${more}`,
  stopsS=l=>l.length===A?"All towns stop growing":l.length>1?`${l.length} towns stop growing`:`${AREA[l[0]]} stops growing`;
const met=c=>STARS[ROLES.reduce((n,w,i)=>n+(c[w]?1<<i:0),0)];
// what a plan wins: a star for each goal that it reaches, and how the three look at it
const wins=c=>`<span class="g-wins" role="img" aria-label="${count(c)?met(c):"No star"}">${ROLES.map(w=>`<i class="g-win">${F.face(w,c[w]?"glad":"sad")}${M.star(c[w])}</i>`).join("")}<b>${count(c)} of 3 stars</b></span>`;
export function council(){
  const t=g.S.t,o=g.mode==="story"&&g.opt>=0?options(g.S)[g.opt]:null,seen=[];
  const card=who=>{
    const x=who==="own"?{plan:g.mine,fine:true,done:true}:g.adv[g.opt]&&g.adv[g.opt][who],on=g.who===who,[n,say]=WHO[who];
    if(!x||(!x.done&&!(g.ready&&x.fine)))return`<div class="g-plan wait" aria-busy="true"><span class="g-who2">${F.face(who==="own"?"":who,"think","","fg-big")}</span><div class="t"><b>${n}</b><i>${say}</i></div><p class="g-think">is calculating</p></div>`;
    const Z=x.Z||(x.Z=trial(x.plan)),R=x.R||(x.R=Z.last),c=x.c||(x.c=check(Z,g.path)),S=g.S.last,co=S?R.co2.net-S.co2.net:0,gr=A-stops(R),key=JSON.stringify([R.ask.toFixed(1),R.co2.net.toFixed(3)]),same=seen.find(y=>y[1]===key);seen.push([who,key]);
    return`<button type="button" class="g-plan${on?" on":""}" aria-pressed="${on}" data-do="take" data-v="${who}" data-f="w${who}"><span class="g-who2">${F.face(who==="own"?"":who,on?"glad":"calm","","fg-big")}</span><span class="t"><b>${n}</b><i>${same?SAME[same[0]]:say}</i></span>
${same?"":`<span class="g-gist">${gist(g.S,x.plan).map(([i,s])=>`<span>${ic(i,17)}${esc(s)}</span>`).join("")}</span>`}
<span class="g-num"><span><em>Budget</em><b class="${R.ask>R.purse*1.0001?"dn":""}">${pct(R.ask/R.purse)}</b></span><span><em>Gases a year</em><b>${mt(R.co2.net)} Mt</b>${S&&Math.abs(co)>.0005?`<u class="${co>0?"up":"do"}">${plus(co,mt)}</u>`:""}</span><span><em>Towns that grow</em><b class="${gr<A?"dn":""}">${gr} of ${A}</b></span></span>${same?"":wins(c)}</button>`;
  };
  return`<div class="g-body g-cou">${o?`<div class="g-chosen"><span>${esc(letterOf(g.S).ask)}</span><b>${esc(o.n)}</b><button type="button" class="g-lnk" data-do="unpick" data-f="unpick">Change</button></div>`:""}
<h2 tabindex="-1" data-f="head">${o?"Three plans for it":`Three plans for the ${year(t)}s`}</h2>${war(t)?`<p class="g-warn">${war(t)}</p>`:""}
${g.view==="map"?`<p class="g-hint">Choose one, and its pieces land on your map. There you can still change everything.</p>`:""}<div class="g-plans">${["treasurer","engineer","forester"].map(card).join("")}${g.mine?card("own"):""}</div>
<button type="button" class="g-b g-wide" data-do="detail" data-f="detail">${ic("own",19)}${g.who?"Change this plan yourself":"Make your own plan"}</button></div>
${g.who||g.view==="list"?`<div class="g-foot"><button type="button" class="btn g-play" data-do="play" data-f="play"${g.who?"":" disabled"}>${g.who?`Play the ${year(t)}s`:"Choose a plan"}</button></div>`:""}`;
}
// ---------- the plan in detail
const TABS=[["homes","Homes"],["work","Work"],["travel","Travel"],["land","Land"],["power","Power"],["ptx","Power-to-X"],["plasma","Plasma"],["research","Research"],["grow","Growth"]];
const MILLS=["windmill","watermill"].map(k=>K[k]),FIRES=["coal","gasst","oilst","woodst"].map(k=>K[k]),CLEAN=["wind","sea","sun","nuclear","turbine"].map(k=>K[k]),CALM=["battery","abroad"].map(k=>K[k]),
  PTX=["electro","soec","efuel","ammonia","h2st","capture","dac"].map(k=>K[k]),TORCH=["split","pyro","arc"].map(k=>K[k]),LAND=["biogas","forest","wet","char"].map(k=>K[k]),PIPES=["solheat","geo"].map(k=>K[k]);
const WAY={h:0,w:9,r:16,i:22,f:27},way=(k,i)=>`<i class="g-way" style="--x:${(WAY[k]+i)%8};--y:${WAY[k]+i>>3}"></i>`;
const most=k=>{const c={};for(const a of scope())c[g.P[k][a]]=(c[g.P[k][a]]||0)+1;return c};
function choice(key,names){
  const know=g.last.known,c=most(key),n=scope().length,o=[],later=[];
  names.forEach((x,i)=>{
    if(key==="i"&&scope().some(a=>i<g.S.i[a]))return;
    const need=REQ[key][i].filter(j=>!know[j]);if(need.length){later.push([x,need]);return}
    const on=c[i]===n,P=copyP(g.P);for(const a of scope())P[key][a]=i;const part=c[i]&&!on?`<em>${c[i]} of ${n} towns</em>`:"";
    o.push(`<button type="button" role="radio" aria-checked="${on}" class="g-opt wy${on?" on":c[i]?" part":""}" data-do="set" data-k="${key}" data-v="${i}" data-f="${key}${i}">${way(key,i)}<span class="n">${x}${part}</span><span class="fx">${on?key==="i"&&i?pct(1-G.ins[i])+" less heat needed":/*t*/"chosen":effect(P)}</span></button>`);
  });
  return`<div class="g-opts" role="radiogroup">${o.join("")}</div>${soon(later)}`;
}
// what is not known yet, by the decade in which it becomes common; pioneers can have most of it earlier (tab Research)
const soon=L1=>!L1.length?"":`<p class="g-later">Comes later: ${listing(L1.map(([x,l])=>[x,Math.max(...l.map(j=>TECH[j][2]))]).sort((a,b)=>a[1]-b[1]).map(([x,c])=>`${x} (${year(c)}s)`))}. Pioneers can be earlier.</p>`;
export function stepOf(k){
  const t=g.S.t;if(g.at>=0)return E.unitOf(k,g.at,t);
  const U=(k===K.abroad?ALL.filter(a=>may(k,a)):ALL).map(a=>E.unitOf(k,a,t)),u=Math.min(...U),big=sum(U);return k===K.nuclear?Math.max(u,.2):Math.max(u,nice(big));       // one reactor at a time, in the 1950s four small ones
}
function plant(k){
  const n=KINDS[k],t=g.S.t,L0=scope(),stands=sum(L0.map(a=>E.standing(g.S,k,a,t))),adds=sum(L0.map(a=>E.standing(g.R,k,a,t)-E.standing(g.S,k,a,t))),asked=sum(L0.map(a=>g.P.n[k*A+a]*E.unitOf(k,a,t)));
  const lim=E.POT[0][n]!==undefined&&n!=="windmill"?sum(L0.map(a=>may(k,a)?E.POT[a][n]:0)):null,room=lim===null?null:Math.max(0,lim-stands-Math.max(0,adds)),st=stepOf(k),P=copyP(g.P);
  if((lim!==null&&lim<=1e-9)||L0.every(a=>E.unitOf(k,a,t)<=0))return"";
  L.change(g.S,P,k,L0,st);const can=room===null||room>1e-9;
  return`<li class="g-pl"><i class="g-tok k-${n}" style="--i:${k}" aria-hidden="true"></i><div class="t"><b>${W.PLANT[n][0]}</b><span>${stands>1e-9?"Standing: "+amount(k,stands):"None yet"}${room!==null?" · room for "+amount(k,room):""}</span><span class="fx">${can?`${amount(k,st)} more: ${effect(P)}`:"No room for more"}</span><details><summary>What it does</summary>${W.PLANT[n][2]} <button type="button" class="g-how" data-do="how" data-v="${H.PLANT[n]}" data-f="how${k}">How it works</button></details></div>
<div class="s"><button type="button" data-do="less" data-k="${k}" data-f="l${k}" aria-label="Less: ${W.PLANT[n][0]}"${stands<=1e-9&&asked<=1e-9?" disabled":""}>−</button><output class="${asked>1e-9?"up":asked<-1e-9?"dn":""}">${asked>1e-9?signed("+",amount(k,asked)):asked<-1e-9?signed("−",amount(k,-asked)):"0"}</output><button type="button" data-do="more" data-k="${k}" data-f="m${k}" aria-label="More: ${W.PLANT[n][0]}"${can?"":" disabled"}>+</button></div></li>`;
}
// lists of plants, each under its heading, and below them what comes later
function plants(...groups){
  const know=g.last.known,later=[],html=groups.map(([head,list])=>{const on=[];for(const k of list){if(open(k,know)||sum(scope().map(a=>E.standing(g.S,k,a,g.S.t)))>1e-9)on.push(plant(k));else if(scope().some(a=>E.unitOf(k,a,g.S.t)>0)){const m=scope().map(a=>E.NEEDOF(k,a).filter(i=>!know[i])).sort((x,y)=>x.length-y.length)[0];if(m.length)later.push([W.PLANT[KINDS[k]][0],m])}}return on.length?`${head?`<h3>${head}</h3>`:""}<ul class="g-pls">${on.join("")}</ul>`:""});
  return html.join("")+soon(later);
}
function cables(){
  if(!g.last.known[TI.power])return"";
  const on=[...g.P.link].filter(Boolean).length;
  if(g.at<0){const P=copyP(g.P);P.link.fill(on===P.link.length?0:1);return`<div class="g-cab"><div><b>Cables between the areas</b><span>${on} of ${g.P.link.length} built. Joined areas share their power.</span><span class="fx">${on===P.link.length?"without cables":"all cables"}: ${effect(P)}</span></div><button type="button" class="g-b" data-do="cables" data-f="cab">${on===P.link.length?"Take away":"Join all"}</button></div>`}
  const l=G.links.map((x,i)=>[x,i]).filter(([x])=>x[0]===g.at||x[1]===g.at);
  return`<div class="g-cab col"><b>Cables from ${AREA[g.at]}</b><div class="g-lk">${l.map(([x,i])=>{const to=AREA[x[0]===g.at?x[1]:x[0]];return`<button type="button" class="g-chip" aria-pressed="${!!g.P.link[i]}" data-do="link" data-v="${i}" data-f="k${i}">${to}<small>${x[2]} km</small></button>`}).join("")}</div></div>`;
}
// what a technology opens: every choice and plant that needs it
const gives=i=>{const l=[...KINDS.map((k,n)=>E.PNEED[n].includes(i)?W.PLANT[k][0]:""),...[["h",W.HEAT],["w",W.WORK],["r",W.TRAVEL],["i",W.INSUL],["f",W.FARM]].flatMap(([k,names])=>names.map((x,j)=>REQ[k][j].includes(i)?x:""))].filter(Boolean);if(i===TI.hvdc)l.unshift("Long cables to Norway, Germany and Great Britain");return listing(l.slice(0,3))+(l.length>3?" and more":"")};
function research(){
  const t=g.S.t,l=E.pioneers(g.S,t);
  return`<p class="g-hint">One pioneer technology in each decade. Pioneers pay the price of the first plants; without them the technology comes when it became common. <button type="button" class="g-lnk" data-do="tree" data-v="" data-f="tree">Technology tree</button></p><div class="g-opts" role="radiogroup"><button type="button" role="radio" aria-checked="${g.P.pio<0}" class="g-opt${g.P.pio<0?" on":""}" data-do="pio" data-v="-1" data-f="p-1"><span class="n">None</span></button>${l.map(i=>`<button type="button" role="radio" aria-checked="${g.P.pio===i}" class="g-opt${g.P.pio===i?" on":""}" data-do="pio" data-v="${i}" data-f="p${i}"><span class="n">${W.TECHS[TECH[i][0]]}</span><span class="fx">${gives(i)}. For everyone from the ${year(TECH[i][2])}s</span></button>`).join("")}</div>`;
}
function growth(){
  const c=most("d"),n=scope().length,mean=sum(scope().map(a=>g.S.clock[a]))/n;
  return`<p class="g-hint">A step takes a town ten years ahead in life: more light, warmth, work and travel, and more energy needed. The first step is paid by the town. Every year more than that costs energy money, and no town can be more than ten years ahead of its time.</p><div class="g-opts" role="radiogroup">${W.GROW.map((x,i)=>{if(i===3&&!c[3]&&scope().every(a=>g.S.clock[a]>year(g.S.t)-.1))return"";const on=c[i]===n,P=copyP(g.P);for(const a of scope())P.d[a]=i;const r=trial(P).last,to=sum(scope().map(a=>r.area[a].to))/n;return`<button type="button" role="radio" aria-checked="${on}" class="g-opt${on?" on":c[i]?" part":""}" data-do="set" data-k="d" data-v="${i}" data-f="d${i}"><span class="n">${x}${c[i]&&!on?`<em>${c[i]} of ${n} towns</em>`:""}</span><span class="fx">life of ${Math.floor(mean)} becomes ${Math.floor(to)}${on?"":" · "+effect(P)}</span></button>`}).join("")}</div>`;
}
// what goes wrong with this plan: [weight, words, buttons, the same in a few words]
function troubles(){
  const R=g.last,o=[],miss=sum(R.grid.map(x=>x.miss)),need=sum(R.grid.map(x=>x.need)),t=g.S.t,w=R.war;
  if(w&&w.cov<.995)o.push(["bad",`Fuel is short. The plan needs ${sig(w.want,2)} TWh a year, ships bring ${sig(w.allow,2)}, and wood, peat and brown coal add ${sig(w.extra,2)}. ${pct(1-w.cov)} is missing. Wind turbines, insulation and wood save fuel from abroad.`,"",`Fuel is short: ${pct(1-w.cov)} missing`]);
  if(R.ask>R.purse*1.0001)o.push(["bad",`This plan costs ${eur(R.ask)}, but there are only ${eur(R.purse)}. A part of the needs will not be covered.`,"",`Too dear: ${pct(R.ask/R.purse)} of the budget`]);
  if(need>0&&miss>need*5e-4){const know=R.known,f=[["coal","Coal"],["oilst","Oil"],["gasst","Gas"],["woodst","Wood"]].filter(([k])=>open(K[k],know));o.push(["bad",`Power is missing: ${pct(miss/need,miss/need<.1?1:0)} of the need. Cover the rest with stations that burn`,f.map(([k,x])=>`<button type="button" class="g-chip" data-do="fill" data-v="${k}" data-f="f${k}">${x}</button>`).join(""),`Power is missing: ${pct(miss/need,miss/need<.1?1:0)}`])}
  if(R.wood<.97)o.push(["warn",`There is not enough wood and straw. The stations that burn it run at ${pct(R.wood)} of their power, and other stations take over.`,"","Too little wood and straw"]);
  const by={};R.area.forEach((r,a)=>{if(r.asked>r.from+.01&&r.to<r.asked-.05&&!(miss>need*5e-4&&["light","work","boil","heat"].includes(r.stop)&&R.ask<=R.purse))(by[r.stop]=by[r.stop]||[]).push(a)});
  const milled=(by.work||[]).filter(a=>g.P.w[a]===0),more=milled.some(a=>R.area[a].need.mill<E.MILL*E.PEOPLE[a][t]*.999);   // can more mills help, or is the work too much for mills?
  for(const k in by)o.push(["warn",stopsL(by[k],W.NEED[k],k==="work"&&milled.length&&!more?" Mills cannot do more. Take steam engines or electric motors.":""),k==="work"&&more?`<button type="button" class="g-chip" data-do="mills" data-f="mills">Build windmills for it</button>`:`<button type="button" class="g-chip" data-do="tab" data-v="${{heat:"homes",light:"power",work:"work",boil:"work",travel:"travel",ships:"ptx"}[k]}">Look at it</button>`,stopsS(by[k])]);
  if(war(t)&&!(w&&w.cov<.995))o.push(["info",war(t)]);
  if(war(t+1))o.push(["info",`You know what comes in the ${year(t+1)}s. ${war(t+1)}`]);
  if(t<N-1&&g.P.pio<0){                      // the next decade needs travel that horses cannot give: which pioneer opens a way?
    const k=E.knows(g.R,t+1);if(!REQ.r.some((l,i)=>i&&l.every(j=>k[j])))for(const j of E.pioneers(g.S,t))if(REQ.r.some((l,i)=>i&&l.every(x=>k[x]||x===j))){o.unshift(["info",`In the ${year(t+1)}s horses alone will not be enough for travel, and the towns will stop. A pioneer can change that.`,`<button type="button" class="g-chip" data-do="pio" data-v="${j}" data-f="hp">Pioneer: ${W.TECHS[TECH[j][0]]}</button>`]);break}
  }
  if(!o.length)o.push(["ok","All needs are covered. You can play the decade, or make it cheaper or cleaner first."]);
  return o;
}
// on small screens the map says in a few words what is wrong; a tap opens the sheet
export const note=()=>{const x=troubles().find(x=>x[3]);return x?`<i class="${x[0]}"></i>${x[3]}`:""};
function advice(){
  const o=troubles();return`<div class="g-adv">${o.slice(0,3).map(([c,x,b])=>`<div class="${c}"><p>${x}</p>${b?`<div class="r">${b}</div>`:""}</div>`).join("")}</div>`;
}
// how many different plans the decade allows: every known choice in 13 areas, plants in whole units as far as the money reaches, cables and pioneers
function plansCount(){
  const know=g.last.known,t=g.S.t,ok=k=>REQ[k].filter(l=>l.every(i=>know[i])).length;let e=A*Math.log10(ok("h")*ok("w")*ok("r")*ok("i")*ok("f")*3);
  for(let k=0;k<NK;k++)if(open(k,know))for(const a of ALL){const u=E.unitOf(k,a,t),l=E.POT[a][KINDS[k]];if(u>0&&l!==0&&E.NEEDOF(k,a).every(i=>know[i]))e+=Math.log10(1+Math.floor(Math.min(g.last.purse/Math.max(1e-9,E.price(k,t,u,a)),l===undefined?1e9:l/u)))}
  if(know[TI.power])e+=G.links.length*Math.log10(2);return Math.floor(e+Math.log10(1+E.pioneers(g.S,t).length));
}
// what the mayor of a town thinks of the plan: [mood, words]
function chief(a){
  const r=g.last.area[a],w=(g.wish||[]).find(x=>x.a===a);if(halts(a))return["sad",`“We cannot grow: there is not enough ${W.NEED[r.stop]}.”`];
  if(w)return["calm",`“We would like ${/^\d/.test(w.text)?esc(w.text):low(esc(w.text))}.”`];return r.to-r.from>=9.95?["glad","“Ten years ahead in life. That is good for us.”"]:r.to>=E.LAST-.05?["glad","“We live like today.”"]:["calm",r.to>r.from+.01?`“We grow, from ${Math.floor(r.from)} to ${Math.floor(r.to)}.”`:"“We wait in these ten years.”"];
}
function town(){
  const a=g.at,ma=a<0||g.view!=="map"?"":chief(a);if(a<0)return g.view==="map"?"":`<p class="g-hint">Your choices go to all 13 areas. Click a town on the map to plan it alone.</p>`;
  const s=g.S,p=E.POT[a],x=G.areas[a],res=[["Wind on land",pow(p.wind)],p.sea>0&&["Wind at sea",pow(p.sea)],["Sun",pow(p.sun)],["Biogas",pow(p.biogas)],["Streams",pow(p.turbine)],p.abroad>0&&["Cables abroad",pow(p.abroad)],["Land for forest",sig(p.forest,2)+" km²"],["Drained peat soils",sig(p.wet,2)+" km²"],["Straw for biochar",amount(K.char,p.char)],["Warm rock below",x.geo?/*t*/"yes":"not known"]].filter(Boolean);
  return`<div class="g-place${ma?" g-md":""}">${ma?F.face([a,s.t],ma[0],"","big"):""}<h2>${esc(AREA[a])}</h2>${ma?`<p class="g-q">${ma[1]}</p>`:""}<p>Lives like Denmark in <b>${Math.floor(s.clock[a])}</b>. ${(+(E.PEOPLE[a][Math.min(N-1,s.t)]*1e6).toPrecision(2)).toLocaleString("en-US")} people, ${x.km2.toLocaleString("en-US")} km².</p><details class="g-res"><summary>Natural resources</summary><dl>${res.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></details></div>`;
}
export const plan=()=>g.view==="list"?lists():table();
// ---------- the plan on the map: what goes wrong, who helps, and what is planned. The pieces lie in the build bar (dock.js)
const amt=x=>x.p.k==="n"?signed(x.gw<0?"−":"+",amount(x.p.v,Math.abs(x.gw))):x.links?signed(x.off?"−":"+",String(x.links.length)):"";
const placed=x=>{const n=x.areas.length;return x.p.k==="link"?"":x.p.k==="crew"?`to ${listing(x.areas.map(a=>AREA[a]))}`:!n?"":g.at>=0?"":n===A?"in all towns":n>3?`in ${n} towns`:`in ${listing(x.areas.map(a=>AREA[a]))}`};
function planned(){
  const L1=B.list(g.at),h=g.at<0?`Planned for the ${year(g.S.t)}s`:`Planned in ${esc(AREA[g.at])}`;
  return`<section class="g-got"><h3>${h}</h3>${L1.length?`<ul>${L1.map(x=>{const shut=x.gw<0,n=x.p.k==="n",nm=x.p.k==="crew"?"Builders sent":x.p.k==="link"?"Cables between towns":B.nameOf(x.p);return`<li>${small(x.p)}<div><b>${shut?"Close: ":""}${esc(nm)}</b><span>${[amt(x),placed(x)].filter(Boolean).join(" ")||"&nbsp;"}</span></div>${n&&!shut?`<button type="button" class="g-sq" data-do="less" data-k="${x.p.v}" data-f="gl${x.p.id}" aria-label="Less: ${esc(nm)}">${ic("minus",17)}</button><button type="button" class="g-sq" data-do="more" data-k="${x.p.v}" data-f="gm${x.p.id}" aria-label="More: ${esc(nm)}">${ic("plus",17)}</button>`:""}<button type="button" class="g-sq x" data-do="drop" data-v="${x.p.id}" data-s="${shut?1:0}" data-f="gx${x.p.id}${shut?"s":""}" aria-label="Take back: ${esc(nm)}">${ic("close",17)}</button></li>`}).join("")}</ul>`:`<p class="g-hint">${g.at<0?"Nothing yet. Old plants close when their life ends, everything else stays as it is.":"Nothing yet in this town."}</p>`}</section>`;
}
function builders(){
  const l=B.idle(),b=B.busy();if(!b.length||g.at>=0)return"";
  return`<section class="g-crew"><h3>Builders</h3><p class="g-hint">${l.length?`${l.length} of ${A} crews have nothing new to make: ${listing([...new Set(l)].slice(0,4).map(a=>AREA[a]))}${new Set(l).size>4?" and more":""}. Two crews have the new things of a town ready in half the time.`:"All 13 crews have new things to make."}</p>${l.length?`<button type="button" class="g-b" data-do="foreman" data-f="foreman">${ic("crew",18)}Send them where they help most</button>`:""}</section>`;
}
function table(){
  const t=g.S.t,story=g.mode==="story",n=B.count(g.P);
  return`<div class="g-body g-mp"><h2 class="vh" tabindex="-1" data-f="head">The plan of the ${year(t)}s</h2>${g.at>=0?town():""}${g.auto?"":advice()}${help()}${planned()}${g.auto?"":builders()}
${g.auto?"":`<p class="g-links"><button type="button" class="g-lnk" data-do="view" data-v="list" data-f="list">All controls as a list</button>${n?`<button type="button" class="g-lnk" data-do="reset" data-f="reset">Clear the plan</button>`:""}${t<=L.LASTREAL?`<button type="button" class="g-lnk" data-do="real" data-f="real">Plan it as Denmark did</button>`:""}<button type="button" class="g-lnk" data-do="ask" data-f="council">${story?"Back to the council":"Ask the council"}</button></p>`}</div>
<div class="g-foot"><button type="button" class="g-b sq" data-do="undo" data-f="undo" aria-label="Undo" title="Undo"${g.undo.length?"":" disabled"}>${ic("undo",20)}</button><button type="button" class="g-b sq ph" data-do="mates" data-f="mates" aria-label="AI agents: let one of them make a move">${ic("agent",22)}</button><button type="button" class="g-b sq ph" data-do="sheet" data-f="sheet" aria-label="The plan: ${n} change${n===1?"":"s"}">${ic("list",20)}${n?`<i>${n}</i>`:""}</button><button type="button" class="btn g-play" data-do="play" data-f="play">Play the ${year(t)}s</button></div>`;
}
// the agents: each makes one move on the map when it is asked; the mayors say what would help their towns
const AIM={treasurer:"smallest bill",engineer:"less gas, good life",forester:"least gas"};
export const wanted=()=>(g.wish||[]).filter(x=>g.at<0||x.a===g.at).map(x=>`<li>${F.face([x.a,g.S.t])}<div><b>${esc(AREA[x.a])}</b><span>${esc(x.text)}</span><span>${said(x)}</span></div><button type="button" class="g-b" data-do="wish" data-v="${x.a}" data-f="wish${x.a}">Do it</button></li>`).join("");
// one of the three: its goal, where the plan stands, and a star when the goal is reached
const goal=(w,f)=>{const x=M.goals(),l=M.liked(w);return`<div class="g-mt" data-w="${w}"><button type="button" class="g-agb" data-do="agent" data-v="${w}" data-f="ag${f}${w}"><span class="g-hd">${F.face(w,M.mood(w))}${x?M.star(x.met[w]):""}${M.thumb(l)}</span><b>${WHO[w][0]}</b>${x?`<span>${x.aims[w][0]}</span><em class="${x.met[w]?"ok":"no"}">${x.aims[w][2]}</em><span>${x.aims[w][1]}</span>`:`<span>${AIM[w]}</span>`}</button><button type="button" class="g-lp" data-do="auto" data-v="${w}" data-f="lp${f}${w}" aria-label="${LETPLAY[w]}">${ic("play",14)}Let it play</button></div>`};
const team=(f="")=>`<div class="r">${ROLES.map(w=>goal(w,f)).join("")}</div>`;
export const mates=()=>`<button type="button" class="g-bx" data-do="hush" data-f="hush" aria-label="Close">${ic("close",18)}</button><b>Your advisers, three AI agents</b><span class="wy">Tap one, and it makes a move.</span><div class="g-ag">${team("p")}</div>`;
// on small screens their faces stand on the map; a tap opens all three
export const heads=()=>{const x=M.goals();return x?`<button type="button" data-do="mates" data-f="heads" aria-label="Your three advisers: ${count(x.met)} of 3 goals reached. Open them">${ROLES.map(w=>`<i class="g-hd" data-w="${w}">${F.face(w,M.mood(w))}${M.star(x.met[w])}${M.thumb(M.liked(w))}</i>`).join("")}</button>`:""};
// while one of them plays on by itself: what it looks for
const mind=()=>`<section class="g-ag"><h3>${PLAYS[g.auto](year(g.S.t))}</h3>${team("m")}<p class="g-hint"><b>Its goal:</b> ${low(WHO[g.auto][1])} The towns must go on growing, and the plan must stay inside the budget. The foreman sends the builders.</p></section>`;
const help=()=>g.auto?mind():`<section class="g-ag"><h3>Your advisers, three AI agents</h3>${team()}<p class="g-hint">Each of them gives a star when its goal is reached. Tap one, and it makes a move. “Let it play” hands the game over until you take over again.</p><h3 class="g-wh"${wanted()?"":" hidden"}>The mayors ask for</h3><ul class="g-wish">${wanted()}</ul></section>`;
function lists(){
  const how=(...l)=>H.chips(x=>g.last.known[TI[x]],...l);
  const t=g.S.t,slow="Homes, engines and cars change one after the other over the ten years. So half of the effect shows in this decade and all of it in the next one.",story=g.mode==="story";
  const bodies={homes:()=>`<h3>Heat</h3>${choice("h",W.HEAT)}<h3>Insulation</h3>${choice("i",W.INSUL)}${plants(["Heat for the pipes",PIPES])}<p class="g-hint">Solar heat and earth heat reach only homes with district heating. ${slow}</p>${how("stove","insulation ins1","heatpump hp","network net","chp net")}`,land:()=>`<h3>Cows, pigs and fields</h3>${choice("f",W.FARM)}<p class="g-hint">Animals give off methane, fertilised fields nitrous oxide. Acid in the slurry store takes ${pct(G.farm.acid)} off the gases of the slurry, feed ${pct(G.farm.feed)} off the methane of the animals, careful fertiliser ${pct(G.farm.field)} off the nitrous oxide of the fields.</p>${plants(["What the land gives",LAND])}${how("cow","slurry","field")}`,work:()=>`<h3>Farms and factories</h3>${choice("w",W.WORK)}<p class="g-hint">${slow}</p>${how("engine steam","motor power")}`,travel:()=>`<h3>Travel and transport</h3>${choice("r",W.TRAVEL)}<p class="g-hint">${slow}</p>${how("train rail","motorcar cars","ecar ecar","ships efuel")}`,power:()=>{const M=["Mills",MILLS],F=["Stations that burn",FIRES],C=["Power without fire",CLEAN],D=["For hours without wind and sun",CALM];return plants(...(t<5?[M,F,C,D]:t<12?[F,C,D,M]:[C,F,D,M]))+cables()+`<p class="g-hint">Plants are built one after the other. In their first decade half of the new ones run, later all of them.</p>${how("cables power","dc cable","chp net")}`},ptx:()=>`<p class="g-hint">Power-to-X makes hydrogen from power, and fuels and fertiliser from hydrogen. In their first decade half of the new plants run.</p>${plants(["",PTX])}${how("storage ccs","plasma efuel")}`,plasma:()=>`<p class="g-hint">An electric flame breaks molecules that hardly anything else breaks: the nitrogen of the air, methane, CO₂. Each CO saves the fuel plants one hydrogen. A CO₂ plasma of today takes more power for it than an electrolyser.</p>${plants(["",TORCH])}${how("plasma split","pyro pyro","arc arc")}`,research,grow:growth};
  return`<div class="g-top"><label class="g-sel"><span class="vh">Plan for</span><select data-do="scope" data-f="scope"><option value="-1">All of Denmark</option>${AREA.map((n,i)=>`<option value="${i}"${g.at===i?" selected":""}>${esc(n)}</option>`).join("")}</select></label><button type="button" class="g-b sq" data-do="undo" data-f="undo" aria-label="Undo" title="Undo"${g.undo.length?"":" disabled"}>${ic("undo")}</button><button type="button" class="g-b" data-do="reset" data-f="reset" title="Take back everything planned for this decade">Clear</button>${t<=L.LASTREAL?`<button type="button" class="g-b" data-do="real" data-f="real" title="Plan this decade as the real Denmark did">As Denmark did</button>`:""}<button type="button" class="g-b" data-do="ask" data-f="council">${story?"Back to the council":"Ask the council"}</button><button type="button" class="g-b" data-do="view" data-v="map" data-f="map">${ic("hand",17)}Pieces on the map</button></div>
<div class="g-body">${town()}${advice()}<div class="g-tabs" role="tablist" aria-label="Parts of the plan">${TABS.map(([k,n])=>`<button type="button" role="tab" id="tab-${k}" aria-selected="${g.tab===k}" aria-controls="g-tabp" tabindex="${g.tab===k?0:-1}" data-do="tab" data-v="${k}" data-f="tab${k}"${k==="research"&&g.P.pio<0&&E.pioneers(g.S,t).length?' class="dot"':""}>${ic(k)}<span>${n}</span></button>`).join("")}</div>
<div class="g-tabp" id="g-tabp" role="tabpanel" aria-labelledby="tab-${g.tab}">${bodies[g.tab]()}</div><p class="g-count">About 10<sup>${plansCount()}</sup> different plans are possible in this decade.</p></div>
<div class="g-foot"><button type="button" class="btn g-play" data-do="play" data-f="play">Play the ${year(t)}s</button></div>`;
}
export const TABKEYS=TABS.map(x=>x[0]);
// ---------- a visit: while a report is open the page can show the Denmark of an agent in the race, or the real one, in place of the player's
export const whose=w=>w==="real"?g.S.t>18?"Denmark with the real choices":"The real Denmark":w?WHOSE[w]:"Your Denmark";
// the players whose Denmark can be visited; ready(w): has this one played the decade?
export const doors=ready=>["","treasurer","engineer","forester",...(g.S.world?[]:["real"])].map(k=>`<button type="button" data-do="see" data-v="${k}" data-f="sm${k}" aria-pressed="${k===g.seen}"${ready(k)?"":" disabled"} aria-label="${whose(k)}" title="${whose(k)}">${F.face(k)}</button>`).join("");
const built=o=>`<div class="g-new"><h3>New in these ten years</h3><div class="g-gist">${gist(o.was,o.x?decodeTurn(o.was,o.x):L.history(o.was),6).map(([i,s])=>`<span>${ic(i,17)}${esc(s)}</span>`).join("")}</div></div>`;
// ---------- the race: three agents play the same decades beside the player, each with its own goal. The flag stands at 0 °C: who has warmed the Earth least is ahead
export function race(end){
  const r=g.race;if(!r)return"";const t=g.S.t-1,own=M.tally(),rows=[{n:end?"Your Denmark":"You",k:"",deg:g.S.deg,w:g.S.wel/g.S.ref,s:own.n,me:1},...ROLES.map(w=>{const y=r[w].log[t-r.from];return{n:WHO[w][0],k:w,deg:y&&y[0],w:y&&y[1],s:sum(r[w].log.slice(0,t-r.from+1).map(x=>x[2]))}})];
  if(!g.S.world&&g.degs.length>t)rows.push({n:t>17?"Real choices":"The real Denmark",k:"real",deg:g.degs[t],w:1,s:sum(g.rstars.slice(r.from,t+1))});rows.sort((x,y)=>(x.deg??9)-(y.deg??9));const top=Math.max(...rows.map(x=>x.deg||0))||1,goal=top>1.6?(1-1.5/top).toFixed(3):0;
  return`<section class="g-race"><h3>${end?"The race":"The race so far"}</h3><p class="g-hint">Three AI agents play beside you, with the same rules and the same money. The flag stands at 0 °C: the less warming, the farther ahead.${goal?" The dotted line stands at 1.5 °C.":""} Click a name to visit that Denmark.${t>17&&!g.S.world?" Real choices: what Denmark did until the 2020s, and no change after that.":""}</p>
<ol${goal?` class="g-gl" style="--m:${goal}"`:""}>${rows.map((x,i)=>{const on=x.deg!==undefined,m=!on?"think":i===0?"glad":"calm";return`<li${x.me?' class="me"':""}><div>${x.me?`<b>${x.n}</b>`:`<button type="button" class="g-rb" data-do="see" data-v="${x.k}" data-f="see${x.k}" aria-pressed="${g.seen===x.k}"${on?"":" disabled"} title="Visit this Denmark">${x.n}${ic("eye",17)}</button>`}<span>${on?`<b>${x.deg.toFixed(x.deg<.1?3:2)} °C</b> · ${x.s} ${M.star(1)}<i class="vh">stars</i>`:"is thinking"}</span>${on?`<span>living standard ${pct(x.w,1)}</span>`:""}</div><div class="g-lane" aria-hidden="true"><i data-w="${x.k||"me"}" style="--p:${on?(1-x.deg/top).toFixed(3):0}">${F.stand(x.k,m)}</i></div></li>`}).join("")}</ol>${end&&!g.seen?`<p class="r">${ROLES.map(w=>`<button type="button" class="g-b" data-do="rival" data-v="${w}" data-f="rv${w}">${WATCH[w]}</button>`).join("")}</p>`:""}</section>`;
}
// the figures walk from where they stood in the last report to where they stand now
const stood={};
export function walk(root,calm){for(const e of root.querySelectorAll(".g-lane>i")){const k=e.dataset.w,s=e.style,to=s.getPropertyValue("--p"),from=stood[k];stood[k]=to;if(calm||from===undefined||from===to)continue;s.transition="none";s.setProperty("--p",from);e.offsetWidth;s.transition="";s.setProperty("--p",to);e.classList.add("g-step")}}
export const rest=()=>{for(const k in stood)delete stood[k]};
// ---------- report of a decade
const sources=R=>listing(Object.entries(R.co2).filter(([k,x])=>k!=="net"&&x>.0005).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([k,x])=>`${low(W.GAS[k])} ${mt(x)}`))||/*t*/"none";
const pic=(n,dark)=>`<picture><source type="image/avif" srcset="assets/img/game/town${n}${dark?"n":""}.avif"><img src="assets/img/game/town${n}${dark?"n":""}.webp" alt="" width="1280" height="858" decoding="async"></picture>`;
const voice=(w,ok,text)=>`<li>${F.face(w,ok?"glad":"sad","","fg-big")}<div><b>${WHO[w][0]}</b><p>${text}</p></div>${M.star(ok)}</li>`;
// what the stars that were missed ask for
const missed=(c,m)=>"Missed: "+listing(ROLES.filter(w=>!c[w]).map(w=>listing([low(m[w][0]),m[w][1]])),";")+".";
export function report(dark,o){
  const s=o?o.S:g.S,R=s.last,t=R.t,grown=R.area.filter(r=>r.to-r.from>=9.95||r.to>=E.LAST-.05).length,less=R.area.filter(r=>r.asked>r.from+.01&&r.to<r.asked-.05),re=REAL(t),st=check(s,g.path),am=aims(s,g.path),tec=i=>`<button type="button" class="g-lnk" data-do="how" data-v="${H.TEC[TECH[i][0]]}" data-f="new${i}">${W.TECHS[TECH[i][0]]}</button>`,new1=TECH.map((x,i)=>i).filter(i=>TECH[i][2]===t+1&&!s.pio[i]).map(tec),pi=TECH.map((x,i)=>i).filter(i=>TECH[i][1]===t+1&&TECH[i][2]>t+1).map(tec),news=NEWS[t]||[],main=Math.max(...ALL.map(a=>ageOf(s,a)));
  return`<div class="g-body g-rep"><figure class="g-big">${pic(main,dark)}</figure><h2 tabindex="-1" data-f="head">${o?listing([whose(g.seen),dec(t)]):dec(t)}</h2>
${o?"":fresh()}<ul class="g-vo">${voice("engineer",st.engineer,less.length?`${less.length} of ${A} towns could not grow as planned: ${listing([...new Set(less.map(r=>W.NEED[r.stop]))])}.`:R.area.every(r=>r.to>=E.LAST-.05)?`All 13 towns live like Denmark in ${E.LAST}, the last year with data.`:grown===A?"All 13 towns are ten years ahead in life.":`${grown} of ${A} towns are ten years ahead in life.`)}
${voice("forester",st.forester,`Greenhouse gases: <b>${mt(R.co2.net)} Mt a year</b>${re!==null&&g.seen!=="real"?`, with the real choices ${mt(re)}`:""}. The largest sources: ${sources(R)}.`)}${voice("treasurer",st.treasurer,`Energy took <b>${pct(R.share,1)}</b> of the income${t<E.BILL.length&&g.seen!=="real"?`, with the real choices ${pct(bill(t),1)}`:""}. The living standard stands at <b>${am.treasurer[2]}</b>.`)}</ul>${counts(t)&&!o?`<p class="g-won">${M.three(st)}<span><b>${count(st)} of 3 stars</b> for this decade${count(st)<3?`. ${missed(st,am,t)}`:""}</span></p>`:""}<ul class="g-facts">${R.co2.stored<-.0005?`<li>${mt(-R.co2.stored)} Mt of CO₂ a year went into the ground.</li>`:""}${R.power.nuclear>.0005?`<li>Reactors gave ${pct(R.power.nuclear/Object.entries(R.power).reduce((c,[k,x])=>["cur","miss","exp","imp"].includes(k)?c:c+x,0))} of the power made in Denmark.</li>`:""}${R.power.imp+R.power.exp>.02*R.el?`<li>Power from abroad: ${sig(R.power.imp,2)} TWh a year, sold: ${sig(R.power.exp,2)} TWh.</li>`:""}${R.fuel.efuel>.0005?`<li>E-fuels gave ${sig(R.fuel.efuel,2)} TWh a year.</li>`:""}${war(t)?`<li>${war(t)}</li>`:""}</ul>
${o?built(o):""}${g.watch?"":race(g.phase==="end")}${news.length&&(!o||g.seen==="real")?`<div class="g-news"><h3>In the real Denmark</h3>${news.map(([x,u])=>`<p>${x} <a href="${u}" rel="noopener" target="_blank">Source</a></p>`).join("")}</div>`:""}
${!o&&(new1.length||pi.length)?`<div class="g-new"><h3>New from ${year(t+1)}</h3>${new1.length?`<p><b>For everyone:</b> ${listing(new1)}.</p>`:""}${pi.length?`<p><b>For pioneers:</b> ${listing(pi)}.</p>`:""}<p><button type="button" class="g-lnk" data-do="tree" data-v="" data-f="tree">Open the technology tree</button></p></div>`:""}
${g.watch||o?"":`<button type="button" class="g-lnk" data-do="back" data-f="back">Play this decade again</button>`}</div>
<div class="g-foot">${o?`<button type="button" class="btn g-play" data-do="see" data-v="" data-f="play">Back to your Denmark</button>`:g.watch?`<button type="button" class="g-b" data-do="over" data-f="over">Take over from here</button>`:`<button type="button" class="btn g-play" data-do="next" data-f="play">${g.mode==="story"?`Open the letter of the ${year(t+1)}s`:`Plan the ${year(t+1)}s`}</button>`}</div>`;
}
// ---------- while the ten years pass
export const run=()=>`<div class="g-body g-run"><div class="g-men" aria-hidden="true">${F.builder(0)}${F.stand("foreman","glad")}${F.builder(1,"glad")}${F.builder(2)}</div><h2 tabindex="-1" data-f="head">${dec(g.S.t-1)}</h2><p>Ten years pass.</p>${g.was&&g.P?`<div class="g-gist">${gist(g.was,g.P,6).map(([i,x],n)=>`<span style="--n:${n}">${ic(i,17)}${esc(x)}</span>`).join("")}</div>`:""}<i class="g-ln"><i></i></i></div><div class="g-foot"><button type="button" class="g-b g-wide" data-do="skip" data-f="play">Skip</button></div>`;
// ---------- the end
const GOAL=["All 13 towns reach the life of today","A living standard like the real Danes","No greenhouse gas left over in the 2040s","Less than 1.5 °C if the whole world lived so"];
export function ending(app,dark){
  const r=E.result(g.S),n0=g.turns.findIndex(x=>x[0]!=="~"),hands=Object.keys(g.hand).map(Number).sort((a,b)=>a-b),aided=n0<0?0:g.turns.slice(n0).filter(x=>x[0]==="~").length,lost=n0>0&&g.degs[n0-1]>=1.5,world=g.S.world,best=world?"":n0===0?app.dataset.best:n0===17?app.dataset.late:"",v=[`${r.cities} of ${A}`,pct(r.wel,1),`${mt(r.net)} Mt a year`,`${r.deg.toFixed(2)} °C`],story=g.mode==="story"&&!g.shown&&n0===0,clock=g.turns.some(x=>/^~?r/.test(x)),tl=M.tally();
  return`<div class="g-body g-end">${story?`<figure class="g-obj g-wr">${shot("scoop","A scoop of grain")}${F.writer(19)}<figcaption><b>Alma</b><span>The chest is open</span><small>Illustration</small></figcaption></figure><div class="g-txt"><p>${esc(LAST.text(r,g.S))}</p><p class="g-sig">Alma<span>2050, an imagined letter</span></p></div>`:`<figure class="g-big">${pic(green(g.S,E.PEOPLE.reduce((b,p,a)=>p[N-1]>E.PEOPLE[b][N-1]?a:b,0))?6:5,dark)}</figure>`}
<h2 tabindex="-1" data-f="head">Denmark, 2050${world?`: ${low(WORLDS[world].name)}`:""}</h2>${g.early1?`<p class="g-warn">This game was saved with the rules of the first edition. Its choices were played again with the rules of today, so its numbers have changed.</p>`:""}<p class="g-score"><b>${r.deg.toFixed(2)} °C</b><span>${g.shown?"of warming if the whole world had lived like this Denmark.":"of warming if the whole world had lived like your Denmark."} With the real choices of Denmark until the 2020s and no change after that: ${(world?g.realIn:g.real).toFixed(2)} °C${world?` in this world, ${g.real.toFixed(2)} °C in ours`:""}.<i class="g-bst"></i>${best&&!g.shown?` The best game of the computer players from ${n0?2020:1850}: ${best} °C.`:""}</span></p>
${n0<0&&hands.length?`<p class="g-warn">${new Set(hands.map(t=>g.hand[t])).size>1?`The AI agents have played this game from ${year(hands[0])} to 2050.`:PLAYED[g.hand[hands[0]]](year(hands[0]))}${hands[0]?" Before that it is the history of the real Denmark.":""}</p>`:aided&&!g.shown?`<p class="g-warn">${clock?`You gave orders in ${N-n0-aided} of these ${N-n0} decades. In the others the crews worked by themselves.`:`You played ${N-n0-aided} of these ${N-n0} decades yourself. The others were played by an agent, or as Denmark did.`}</p>`:""}
${tl.of?`<p class="g-won">${M.three({treasurer:1,engineer:1,forester:1})}<span><b>${tl.n} of ${tl.of} stars</b> ${g.shown?"in this game":"for the decades that you played"}. <button type="button" class="g-lnk" data-do="stars" data-f="stars2">Decade by decade</button></span></p>`:""}${g.shown?"":honours()}
<ul class="g-goals">${GOAL.map((x,i)=>`<li class="${r.marks[i]?"yes":"no"}"><b>${r.marks[i]?"Reached":i===3&&lost?"Lost before you came":"Missed"}</b> ${x} <span>${v[i]}</span></li>`).join("")}</ul>
<div class="g-save">${g.shown?"":aided*2>N-n0?`<p>${clock?"The crews worked by themselves for most of this game":"An agent played most of this game"}, so it does not count among the games of players. Play one yourself, and it can help the research.</p>`:g.sent?`<p class="ok">Saved. Thank you: your game is now part of the open data. It is read within a day.</p>`:`<p><b>Give this game to the research.</b> Only your choices are saved, without a name. Models are trained on the games to find out which strategies work.</p><button type="button" class="btn" data-do="send" data-f="send">Save my game</button>`}</div>
${g.shown?"":race(true)}<section class="g-af g-who"></section><section class="g-af g-trl"></section>
${story?`<section class="g-kin"><h3>The family of the mill, 1850 to 2050</h3><div aria-hidden="true">${STORY.map((x,t)=>F.kin(t)).join("")}</div><p class="g-hint">Twenty letters by ${new Set(STORY.map(x=>x.who)).size} people. The family is invented.</p></section>`:""}<div class="g-charts"></div>
<div class="g-start"><button type="button" class="g-b" data-do="earth" data-f="earth2">${ic("world",18)}The Earth of this game</button><button type="button" class="g-b" data-do="control" data-v="" data-f="con2">${ic("power",18)}Run a hard week of it</button><button type="button" class="g-b" data-do="card" data-f="card">Make a postcard</button><button type="button" class="g-b" data-do="copy" data-f="copy">Copy a link to this game</button><button type="button" class="g-b" data-do="board" data-f="board">Put my games side by side</button><button type="button" class="g-b" data-do="worlds" data-f="worlds">Try the plan in another world</button>${opened("warm","Open its numbers, down to the papers")}<button type="button" class="g-b" data-do="film">Watch it from 1850</button><a class="g-b" href="game-lessons.html">What the games teach</a><button type="button" class="g-b" data-do="again">Play a new game</button></div></div>`;
}
// ---------- the chest: all letters so far; the menu
export function chest(){
  const n=Math.min(N,g.S.t+(g.phase==="letter"||g.phase==="council"||g.phase==="plan"?1:0));
  return`<h2 tabindex="-1" data-f="head">The chest of the mill</h2><p>${n?`${n} of 20 letters are in it.`:"It is still empty."} Click a thing to read its letter again.</p><ul class="g-things">${STORY.map((x,t)=>t<n?`<li><button type="button" data-do="read" data-v="${t}" data-f="r${t}"><i class="g-tp">${shot(x.pic,"")}${F.kin(t)}</i><b>${x.thing}</b><span>${x.who}, ${year(t)}s</span></button></li>`:`<li class="no"><span>${year(t)}s</span></li>`).join("")}</ul>`;
}
export function old(t){
  let s=E.start(g.S.world);for(let i=0;i<t;i++)s=E.step(s,g.read(s,g.turns[i]));const x=letterOf(s,t),o=g.said[t];
  return`<button type="button" class="g-lnk" data-do="chest" data-f="chest2">Back to the chest</button>${thing(t,x)}${written(t,s)}${truth(t,s)}<p class="g-ask2"><b>${esc(x.ask)}</b> ${o!==undefined&&o>=0?`You chose: ${low((options(s)[o]||{n:/*t*/"nothing"}).n)}.`:""}</p>`;
}
const START=[[0,1850],[5,1900],[10,1950],[14,1990],[17,2020]];
// the eight figures that a player can be
export const figures=()=>Array.from({length:F.YOURS},(_,n)=>`<button type="button" role="radio" aria-checked="${n===F.mine()}" tabindex="${n===F.mine()?0:-1}" data-do="figure" data-v="${n}" data-f="fg${n}" aria-label="Figure ${n+1} of ${F.YOURS}"><i class="g-face you">${F.tiny(n)}</i></button>`).join("");
export const loud=()=>`${ic(sound.on?"loud":"mute",18)}${sound.on?"Sound is on":"Sound is off"}`;
export const menu=(still,high,city)=>`<h2 tabindex="-1" data-f="head">Menu</h2><div class="g-start"><div class="g-ysel">${F.whole("","calm")}<div><h3 id="g-ys">Your figure</h3><div class="g-yous" role="radiogroup" aria-labelledby="g-ys">${figures()}</div></div></div>
${sound.can?`<button type="button" class="g-b g-snd" data-do="sound" data-f="snd">${loud()}</button>`:""}
${city?`<button type="button" class="g-b" data-do="lv" data-v="cities">Expand towns</button>`:""}
${still||high===undefined?"":`<button type="button" class="g-b" data-do="graphics" data-f="quality" aria-pressed="${high}" title="Switch between full shadows, reflections and surface detail or a lighter 3D view">3D graphics · ${high?"High detail":"Performance"}</button>`}
<button type="button" class="g-b" data-do="medals" data-f="medals3">${ic("medal",18)}Your medals: ${owned()} of ${KEYS.length}</button>
<button type="button" class="g-b" data-do="missions" data-f="mmis">Missions, and five questions of science</button>
<button type="button" class="g-b" data-do="lab" data-v="" data-f="mlab">The laboratory: thirteen experiments with your own hands</button>
<button type="button" class="g-b" data-do="control" data-v="" data-f="mcon">The control room: run a hard week of Denmark</button>
<button type="button" class="g-b" data-do="earth" data-f="mear">The Earth of your Denmark, and the sea on the map</button>
<button type="button" class="g-b" data-do="live" data-v="0">New game in real time from 1850</button>
<button type="button" class="g-b" data-do="mode" data-v="${g.mode==="story"?"engineer":"story"}"${g.phase==="end"||g.mode==="live"?" hidden":""}>${g.mode==="story"?"Go on in Engineer mode: all controls, no letters":"Go on in Story mode: a letter and three plans in each decade"}</button>
<button type="button" class="g-b" data-do="story">New story from 1850</button><button type="button" class="g-b" data-do="worlds">New game in one of fourteen worlds</button><h3>New game in Engineer mode</h3><div class="r">${START.map(([t,y])=>`<button type="button" class="g-b" data-do="start" data-v="${t}">${y}</button>`).join("")}</div><p class="g-hint">A later start takes over the real Denmark of that year. From 2020 the game is short, three decades, but the past counts: the last goal is out of reach by then.</p>
<h3>Look on from 1850 to 2050</h3><div class="r duo"><button type="button" class="g-b" data-do="watch">The real Denmark</button>${["treasurer","engineer","forester"].map(w=>`<button type="button" class="g-b" data-do="demo" data-v="${w}">${WHO[w][0]}</button>`).join("")}</div><p class="g-hint">See how it really went, or how an AI agent plays. You can take over at any time.</p>
<button type="button" class="g-b" data-do="board">My games side by side</button><button type="button" class="g-b" data-do="tree" data-v="">Technology tree</button><button type="button" class="g-b" data-do="how" data-v="">Technology book</button><button type="button" class="g-b" data-do="desk" data-v="">The engineer’s desk: eight experiments</button><a class="g-b" href="game-theory.html" target="_blank" rel="noopener">The theory behind the game</a><button type="button" class="g-b" data-do="still">${still?"Use the living 3D map":"Use a still map, for slow devices"}</button></div>`;
// ---------- the medals: what is new after a decade, what a game has won, and the cabinet with all of them
export const owned=()=>Object.keys(cabinet()).length;
const medal=k=>{const i=KEYS.indexOf(k);return`<i class="g-mdl" style="--i:${i%5};--j:${Math.floor(i/5)}"></i>`},named=k=>MEDALS[KEYS.indexOf(k)];
export const won1=k=>`${medal(k)}<span><b>New medal: ${named(k)[2]}.</b> ${named(k)[3]}</span>`;
const fresh=()=>g.fresh.length?`<div class="g-mwon">${g.fresh.map((k,n)=>`<p style="--n:${n}">${medal(k)}<span><b>New medal: ${named(k)[2]}</b>${named(k)[3]}</span></p>`).join("")}<button type="button" class="g-lnk" data-do="medals" data-f="medals">Your cabinet: ${owned()} of ${KEYS.length}</button></div>`:"";
export const honours=()=>{const l=KEYS.filter(k=>g.won[k]!==undefined);return`<section class="g-mrow"><h3>${l.length?l.length===1?"One medal in this game":`${l.length} medals in this game`:"No medal in this game"}</h3>${l.length?`<ul>${l.map((k,n)=>`<li style="--n:${n}"${g.fresh.includes(k)?' class="new"':""}>${medal(k)}<b>${named(k)[2]}</b>${g.fresh.includes(k)?"<span>New</span>":""}</li>`).join("")}</ul>`:""}<button type="button" class="g-lnk" data-do="medals" data-f="medals">Your cabinet: ${owned()} of ${KEYS.length}</button></section>`};
export function medals(){
  const c=cabinet(),n=owned(),b=before(g.rfacts);
  return`<h2 tabindex="-1" data-f="head">${n?`${n} of ${KEYS.length} medals`:`${KEYS.length} medals to win`}</h2><p>For decades that you plan yourself, and for games in which you play at least half of the decades. The cabinet stays in this browser.</p><div class="g-mds">${["bronze","silver","gold"].map(m=>`<h3>${TIER[m]}</h3><ul>${MEDALS.filter(x=>x[1]===m).map(([k,,name,rule])=>{const x=c[k];return`<li${x?"":' class="no"'}>${medal(k)}<b>${name}</b><span>${rule}</span><em>${x?FINAL.includes(k)?`Won in a game that ended at ${(+x[1]).toFixed(2)} °C`:`Won in the ${year(x[0])}s`:"Not won yet"}</em></li>`}).join("")}</ul>`).join("")}</div><p class="g-hint">The medals are a rule of this page; they change no number of the game. “Earlier than in the real Denmark” means earlier than in this game with the real choices: cables between all towns in the ${year(b.net)}s, half of the power from the wind in the ${year(b.wind)}s, all towns at the life of 2024 in the ${year(b.towns)}s.</p>`;
}
// ---------- the stars: what they are, and which the player has
export function stars(){
  const tl=M.tally(),l=g.stars.map((c,t)=>[t,c]).filter(([t])=>counts(t)),say={treasurer:"The living standard is at least 99% of that of the real Danes since 1850.",engineer:"All 13 towns live as well as their time allows.",forester:"Less greenhouse gas than the real Denmark in the same decade. Then as the Climate Act asks: in the 2020s 70% less than in the 1990s, in the 2030s half of that, and in the 2040s nothing is left."};
  return`<h2 tabindex="-1" data-f="head">${tl.of?`${tl.n} of ${tl.of} stars`:"Three stars in each decade"}</h2><p>Each of the three advisers gives a star for a decade in which its goal is reached.</p><ul class="g-vo">${ROLES.map(w=>`<li>${F.face(w,"calm","","fg-big")}<div><b>${WHO[w][0]}</b><p>${say[w]}</p></div></li>`).join("")}</ul><p class="g-hint">The stars are a rule of this page; they change no number of the game. The Climate Act of Denmark asks for 70% less in 2030 than in 1990, and for no more out than in by 2050. <a href="${LAWS}" rel="noopener" target="_blank">Source</a></p>${l.length?`<table class="g-stt"><thead><tr><th scope="col">Decade</th>${ROLES.map(w=>`<th scope="col">${WHO[w][0]}</th>`).join("")}</tr></thead><tbody>${l.map(([t,c])=>`<tr><th scope="row">${year(t)}s</th>${ROLES.map(w=>`<td>${M.star(c[w])}<i class="vh">${c[w]?/*t*/"star":"no star"}</i></td>`).join("")}</tr>`).join("")}</tbody></table>`:""}`;
}
