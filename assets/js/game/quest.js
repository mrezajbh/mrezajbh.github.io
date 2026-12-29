// What one sees of the missions: the list of the three with plasma, of the twelve through two centuries and of the five questions of science, the words of the one who asks, the strip that shows how far one is, and the end with its stars. The rules and the texts stand in missions.js,
// the game that runs behind in play.js. What the browser remembers: the stars of each mission.
import * as F from "./cast.js";
import * as D from "./hud.js";
import * as Q from "./missions.js";
import {NEWS} from "./news.js";
import {ic} from "./icons.js";
import {star} from "./faces.js";
import {esc,mt,sig} from "./fmt.js";
import {listing} from "./join.js";
import {AREA} from "./state.js";
import {held} from "./storms.js";
import {WORLDS} from "./worlds.js";
const KEY="game1-missions",PATH="assets/img/game/moments/",{MISSIONS,QUESTIONS,PLASMAS,BY}=Q,ALL=[...PLASMAS,...MISSIONS,...QUESTIONS],MOST=3*ALL.length;
export const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");return Object.fromEntries(ALL.filter(m=>[1,2,3].includes(x[m.id])).map(m=>[m.id,x[m.id]]))}catch(e){return{}}};
export const tally=()=>Object.values(read()).reduce((a,b)=>a+b,0);
// the best result of a mission stays. Gives what the player is called before and after it
export function keep(id,n){const x=read(),was=tally();if(n>(x[id]||0)){x[id]=n;try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}}return{was:Q.rank(was),now:Q.rank(tally()),stars:tally()}}
export const NOW=x=>x.who==="mayor"?[x.home,x.from]:x.who,GIVER={treasurer:"The treasurer",engineer:"The engineer",forester:"The forester"},giver=x=>x.who==="mayor"?`The mayor of ${AREA[x.home]}`:GIVER[x.who];
const photo=(id,lazy)=>`<picture><source type="image/avif" srcset="${PATH}${id}.avif"><img src="${PATH}${id}.webp" width="960" height="480" alt="" decoding="async"${lazy?' loading="lazy"':""}></picture>`;
const but=(d,v,t,cls="g-b")=>`<button type="button" class="${cls}" data-do="${d}" data-v="${v}" data-f="${d}${v}">${t}</button>`,links=s=>listing(s.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`));
const row=(n,cls="",of=3)=>`<span class="g-3s ${cls}" role="img" aria-label="${n} of ${of} stars">${[0,1,2].map(i=>star(i<n)).join("")}</span>`;
export const span=x=>`${Q.start(x)} to ${Q.ends(x)}`;
// two storm floods that really happened: the player defends the coast (flood.js)
const COAST=[["1872","flood","13 November 1872",10,2,"Seven places, three crews. The Baltic Sea rises by up to 3.8 metres."],["2023","surge","20 October 2023",7,17,"Four places, two crews. The highest water in Aabenraa: 2.16 metres."]];
const coasts=()=>{const got=held();return`<h3 class="g-msh">Defend the coast</h3><p>Two storm floods that really happened. Your crews raise the dikes while the water climbs to the heights that were measured.</p><ol class="g-mis">${COAST.map(([id,pic,day,a,t,x])=>`<li><button type="button" class="${got[id]?"got":""}" data-do="flood" data-v="${id}" data-f="fl${id}"><i class="ph">${photo(pic,true)}${F.face([a,t],"sad")}</i><span class="yr">${day}</span><b>${id==="1872"?"The Baltic Sea comes back":"The night of the long tube"}</b><span class="am">${x}</span>${row(got[id]||0)}</button></li>`).join("")}</ol>`};
// ---------- the list: a card for each, and what the player is called by now
export function list(now=""){
  const got=read(),n=tally(),next=Q.RANKS.find(r=>r[0]>n),first=MISSIONS.find(x=>!got[x.id]),one=[...MISSIONS,...ALL].find(x=>!got[x.id]),card=x=>`<li><button type="button" class="${got[x.id]?"got":x===(first||one)?"nx":""}${x.id===now?" on":""}" data-do="mission" data-v="${x.id}" data-f="ms${x.id}"><i class="ph">${photo(Q.pic(x),true)}${F.face(NOW(x),"calm")}</i><span class="yr">${span(x)}${x.hard?"<em>hard</em>":""}</span><b>${x.t}</b><span class="am">${x.aim}</span>${row(got[x.id]||0)}</button></li>`;
  return`<h2 tabindex="-1" data-f="head">Missions</h2><p>Somebody asks for your help. One aim, a few years, a few minutes. The sooner it is done, the more stars.</p>
<div class="g-mrk">${F.whole("",n?"glad":"calm")}<div><b>${n?Q.rank(n):"Your first mission waits"}</b><span>${n} of ${MOST} stars${next&&n?`, ${next[0]-n} more to ${next[1]}`:""}</span><i class="g-mbr" style="--p:${(n/MOST).toFixed(3)}"></i></div></div>
<h3 class="g-msh">Three missions with plasma</h3><p>One for each gas: air in 1910, methane in 2020, CO₂ in 2030. The numbers of the plants come from papers.</p><ol class="g-mis">${PLASMAS.map(card).join("")}</ol>
<h3 class="g-msh">Five questions of science</h3><p>Four are played in a world that comes from a research paper, one with the climate law. Instruments follow you while you build.</p><ol class="g-mis">${QUESTIONS.map(card).join("")}</ol>
<h3 class="g-msh">Twelve missions through two centuries</h3><ol class="g-mis">${MISSIONS.map(card).join("")}</ol>${coasts()}
<p class="g-hint">The pictures are illustrations. The missions, who asks for them and the stars are rules of this game. Beside each stands something that really happened, or what a paper found, with its source: you read it at the end. The stars stay in this browser.</p>`;
}
// ---------- one mission while it runs. v: {x, m: how far it is, a: how far it will be with all that is ordered, years: that have passed, end: "" while it runs, "won" or "lost", stars}
const big=x=>x>=100?Math.round(x).toLocaleString("en-US"):sig(x,x<10?2:3),amount=(x,v)=>x.u==="towns"||x.u==="prices"?String(v):x.u==="Mt"?mt(v):x.u.startsWith("%")?String(Math.floor(v+1e-6)):x.u==="km²"?String(Math.round(v)):big(v);
// "3 of 5 towns", or for a number that must go down "124 TWh, aim 90"
// The units "%power", "%fuel" and "joined" of missions.js are names for the program: their words stand here, each in a whole text
const also=(u,v,g)=>u==="%power"?`${v}% of the power, aim ${g}%`:u==="%fuel"?`${v}% of the fuel, aim ${g}%`:`${v} of ${g} towns joined`;
export const far=(x,m)=>x.less?`${amount(x,m.have)} ${x.u}, aim ${amount(x,m.need)}`:x.also&&m.have>=m.need-1e-9?also(x.also.u,x.also.u.startsWith("%")?(Math.floor(10*m.and)/10).toFixed(1):m.and,x.also.goal):x.u.startsWith("%")?`${amount(x,m.have)}% of ${Math.ceil(m.need)}%`:x.u==="towns"?`${amount(x,m.have)} of ${amount(x,m.need)} towns`:x.u==="prices"?`${amount(x,m.have)} of ${amount(x,m.need)} prices`:`${amount(x,m.have)} of ${amount(x,m.need)} ${x.u}`;
const pc=f=>(100*Math.max(0,Math.min(1,f))).toFixed(0)+"%";
// the strip: it is drawn once, then only its words and widths change (tell)
export const strip=x=>D.act("brief",`${F.face(NOW(x),"calm")}<span class="tx"><b>${x.s}</b><i class="lv-qb"><i class="ah"></i><i class="on"></i></i><small><span data-q="far"></span><u data-q="ah"></u></small></span><span class="st">${[0,1,2].map(()=>star(true)).join("")}<small data-q="till"></small></span>`,"lv-qs",`Mission: ${x.aim}. Tap to read it again`);
export function tell(box,v){
  const e=box.querySelector(".lv-qs");if(!e)return;const put=(n,t)=>{const y=e.querySelector(`[data-q="${n}"]`);if(y.textContent!==t)y.textContent=t},{x,m,a}=v,n=v.end?v.stars:x.steps?v.step:Q.stars(x,v.years);
  put("far",far(x,m));put("ah",!m.done&&a.f>m.f+.005?a.done?"all of it is ordered":`${x.less?amount(x,a.have):x.also&&a.have>=a.need-1e-9?x.also.u.startsWith("%")?(Math.floor(10*a.and)/10).toFixed(1)+"%":a.and:amount(x,a.have)+(x.u.startsWith("%")?"%":"")} with your orders`:"");put("till",v.end==="won"?"done":`until ${Q.until(x,v.years,v.step)}`);
  e.querySelector(".on").style.width=pc(m.f);e.querySelector(".ah").style.width=pc(Math.max(a.f,m.f));e.classList.toggle("hurry",!v.end&&Q.until(x,v.years,v.step)-Q.start(x)-v.years<1);[...e.querySelectorAll(".st .g-star")].forEach((s,i)=>s.classList.toggle("on",i<n));
}
const head=(x,mood,when,stars="")=>`<div class="ph">${photo(Q.pic(x))}<i class="il">Illustration</i><div class="fs">${x.who==="mayor"?F.face(NOW(x),mood,"","fg-big"):F.whole(x.who,mood)}</div></div>${stars}<p class="wh">${when}</p>`;
const said=(x,t)=>`<p class="lv-qt">“${t}” <small>${giver(x)}</small></p>`;
// what is asked for: before it begins, and when one taps the strip
export function brief(v){
  const{x,m}=v,[p,q]=x.y,s=Q.start(x),i=v.years>0||v.begun;
  return`<div class="lv-mo lv-qw">${head(x,"calm",`<b>${span(x)}</b> ${x.few?`${esc(AREA[x.home])} and two neighbours`:x.world?`the world “${WORLDS[x.world].name}”`:"the whole of Denmark"}`)}<h2 tabindex="-1" data-f="head">${x.t}</h2>${said(x,x.says)}
<div class="lv-qa"><p><span>Your aim</span><b>${x.aim}</b></p><ol>${x.steps?x.steps.map(([y,k],j)=>`<li>${row(j+1)}<span>−${Math.round(100-100*k)}% in ${s+y}</span></li>`).join(""):[[3,s+p],[2,s+q],[1,s+x.years]].map(([n,y])=>`<li${i&&v.years>y-s?' class="no"':""}>${row(n)}<span>before ${y}</span></li>`).join("")}</ol></div>${x.world!==undefined&&v.row?`<div class="lv-qg in">${v.row}</div>`:""}
${i?`<p class="lv-qh">So far: <b>${far(x,m)}</b>.</p>`:""}
<div class="lv-qr">${i?D.act("shut1",`${ic("play",18)}Go on`,"g-b lv-b1"):D.act("start1",`${ic("play",18)}Begin`,"g-b lv-b1")}${i?but("mission",x.id,"From the start"):""}${but("missions","","All missions","g-lnk")}</div>${i?`<h3 class="lv-qi">What helps</h3><ul class="lv-ql">${x.help.map(h=>`<li>${h[0]}</li>`).join("")}</ul>`:""}</div>`;
}
const LOST=f=>f>=.75?"So close! Once more, and we have it.":f>=.35?"We are on the way, but the years went by too fast. Let us try it once more.":"Oh dear, the years are over. I still believe in you. Shall we begin again?";
// the end. more: {was, now: what the player is called, stars: all together, saved: another game waits}
export function finish(v,more){
  const{x,m,stars:n}=v,e=Q.event(x),own=[PLASMAS,QUESTIONS,MISSIONS].find(l=>l.includes(x)),rest=own===MISSIONS?[...PLASMAS,...QUESTIONS]:own===PLASMAS?[...MISSIONS,...QUESTIONS]:[...MISSIONS,...PLASMAS],next=[...own.slice(x.i+1),...own.slice(0,x.i),...rest].find(y=>y!==x&&!read()[y.id]),k=x.n&&NEWS[x.n[0]][x.n[1]],won=v.end==="won",up=won&&more.was!==more.now;
  return`<div class="lv-mo lv-qw end">${head(x,won?"glad":"calm",`<b>${x.t}</b> <span>${x.steps?won?n===1?"1 step in time":`${n} steps in time`:"the first step came too late":won?(k=>k===1?`done in ${Math.floor(Q.start(x)+v.years+1e-6)}, after 1 year`:`done in ${Math.floor(Q.start(x)+v.years+1e-6)}, after ${k} years`)(Math.max(1,Math.ceil(v.years-1e-6))):`${x.years} years are over`}</span>`,row(n,"big"))}<h2 tabindex="-1" data-f="head">${won?["One star","Two stars","Three stars"][n-1]:"Not this time"}</h2>${said(x,won?x.steps&&n<x.steps.length?x.some:x.glad:LOST(m.f))}
${won?"":`<p class="lv-qh">You reached ${far(x,m)}.${n?"":" Tip: "+x.help[0][0]}</p>`}${up?`<p class="lv-qu">${D.tok("laurel")}<span>Your new title: <b>${more.now}</b>. You have ${more.stars} of ${MOST} stars.</span></p>`:""}
<div class="lv-qf"><h3>${x.world!==undefined?"What the research says":"What really happened"}</h3><p><b>${e.y}. ${e.t}.</b> ${e.x} <span class="sr">Source: ${links(e.s)}</span></p>${x.world!==undefined?`<p>${D.act("paper",`${ic("grow",18)}The chart and the law behind it`,"g-b lv-qp")}</p>`:""}${x.why?`<p><b>What this mission shows.</b> ${x.why[0]} <span class="sr">Source: ${links(x.why[1])}</span></p>`:""}${k?`<p>${esc(k[0])} <span class="sr"><a href="${k[1]}" target="_blank" rel="noopener">Source</a></span></p>`:""}</div>
<div class="lv-qr">${won&&next?but("mission",next.id,`${ic("play",18)}Next: ${next.t}`,"g-b lv-b1"):""}${but("mission",x.id,won?n<3?"Again, for three stars":"Once more":`${ic("play",18)}Try again`,won&&next?"g-b":"g-b lv-b1")}${D.act("free","Play on from here","g-b")}${but("missions","","All missions","g-lnk")}</div>${more.saved?'<p class="g-hint">If you play on from here, this game takes the place of the one that you left.</p>':""}</div>`;
}
export{BY};
