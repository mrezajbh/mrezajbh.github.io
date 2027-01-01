// The main game: the habits of your team. Here the player says how the team thinks whenever it leads the company or sends its idle crews: 17 habits (habits.js), each in five steps. Before the team plays so in the running game,
// the computer can try it in whole games in the background (trial.js), against rivals of the same strength. When a whole game is over, what the player did stands beside what 4,000 games of the computer found
// (assets/data/main-game-habits.json, tools/game/four-learn.mjs). The module arrives when one of its windows opens for the first time.
import {ic} from "../icons.js";
import {K} from "./market.js";
import {HABITS,USUAL,did,usual} from "./habits.js";
import {crew} from "./trial.js";
import {token,pic,deg} from "./hud.js";

const MANY=12,KEEP=6,id=HABITS.map(h=>h[0]),num=x=>x>=100?String(Math.round(x/10)*10):x>=10?String(Math.round(x)):x.toFixed(Math.abs(x)<1?2:1).replace(/\.0+$/,"").replace("-","−");
/** What each habit is called, a picture of it, and what its number at the end of a game counts. */
export const HABIT={offices:["Offices",{k:"join"},"at the end"],campaigns:["Campaigns",{k:"woo"},"in the whole game"],districts:["Housing, schools and parks",{k:"dist",v:0},"in the whole game"],ways:["Heat, work and travel",{k:"h",v:4},"changes in the whole game"],stations:["Power stations",{k:"n",v:K.gasst},"GW built"],
  wind:["Wind turbines",{k:"n",v:K.wind},"GW built"],sun:["Solar cells",{k:"n",v:K.sun},"GW built"],coal:["Coal",{k:"n",v:K.coal},"GW built"],oilgas:["Oil and gas",{k:"n",v:K.oilst},"GW built"],atom:["Reactors",{k:"n",v:K.nuclear},"GW built"],bio:["Water, wood and biogas",{k:"n",v:K.biogas},"GW built"],battery:["Batteries",{k:"n",v:K.battery},"GW built"],
  molecules:["Hydrogen, ammonia and fuel",{k:"n",v:K.electro},"works built"],catch:["Catching CO₂",{k:"n",v:K.forest},"works, forests and wet soils"],green:["Care for CO₂","co2","tonnes a year for each person in 2050"],credit:["Debt","money","years below zero"],price:["Price","homes","steps away from the usual price"]};
const GROUP=[["What the crews do first",["offices","campaigns","districts","ways","stations"]],["Which stations and works",["wind","sun","coal","oilgas","atom","bio","battery","molecules","catch"]],["How the company thinks",["green","credit","price"]]];
const STEP=["very little","little","as usual","much","very much"],STEPS={credit:["a third of what the bank lends","half of what the bank lends","two thirds of what the bank lends","as usual","nearly all that the bank lends"],price:["very low","low","as usual","high","very high"]},word=(k,s)=>(STEPS[k]||STEP)[s];
/** Where the true part of games won most likely lies (95%), after w of n games: two wins and two losses are added (Agresti and Coull 1998, The American Statistician 52, 119-126). */
export const between=(w,n)=>{const p=(w+2)/(n+4),m=1.96*Math.sqrt(p*(1-p)/(n+4));return[Math.max(0,p-m),Math.min(1,p+m)]};
/** What the experiment says about a habit: +1 much of it won more often, −1 little did; and the same for a cooler Denmark when all four companies have it. 0: nothing that stands out from chance. */
export const says=h=>{const[a,b]=h.you.first,[c,d]=h.four.deg;return[Math.abs(a)>Math.max(b,.03)?Math.sign(a):0,Math.abs(c)>Math.max(d,.03)?-Math.sign(c):0]};
/** Five columns for the five groups of an experiment: height is how often the company came first, below it what the companies did. me: the group that is nearest to the player. */
export const columns=(h,me=-1)=>`<div class="hb-c" role="img" aria-label="${h.first.map(([p],i)=>`${num(h.did[i])}: ${Math.round(100*p)}%`).join(", ")}">${h.first.map(([p],i)=>`<span${i===me?' class="me"':""}><b>${Math.round(100*p)}</b><i style="--h:${(100*p).toFixed(1)}"></i><em>${num(h.did[i])}</em></span>`).join("")}</div>`;

export function createTeam(X){
  let D=null,stop=null,box=null,seen="";const get=()=>X.habits.get(),S=get()||{h:USUAL.slice(),tries:[]},keep=()=>X.habits.set({h:S.h,tries:S.tries});
  const load=()=>D?Promise.resolve(D):fetch(X.up+"assets/data/main-game-habits.json").then(r=>{if(!r.ok)throw new Error("data");return r.json()}).then(d=>D=d);
  const level=()=>X.L.Z.level,code=()=>S.h.join(""),mine=()=>S.tries.find(t=>t.h===code()&&t.l===level()),won=t=>t.r.filter(x=>x[0]===0).length,own=()=>S.tries.filter(t=>!usual([...t.h].map(Number))).length,open=()=>own()>=3;
  const RIVAL=["calm rivals","steady rivals","strong rivals"];
  // ---------- the result of the habits that are set now
  const cell=x=>x?`<li class="${x[0]<0?"hot":"c"+x[0]}">${x[0]<0?ic("heat",15):token(x[0],15)}</li>`:"<li></li>";
  function result(){
    const t=mine(),n=t?t.r.length:0,all=stop?stop.to:Math.max(MANY,n),w=n?won(t):0,hot=n?t.r.filter(x=>x[0]<0).length:0,mean=n?t.r.reduce((s,x)=>s+x[1],0)/n:0,[a,b]=between(w,n);
    return`<ul class="hb-g" aria-hidden="true">${Array.from({length:all},(_,i)=>cell(t&&t.r[i])).join("")}</ul>${n?`<p class="big"><b>First in ${w} of ${n} games</b><span>${deg(mean)} warmer on average${hot?`, and in ${hot} of them too warm`:""}</span></p><p class="nt">With these habits your company most likely comes first in ${Math.round(100*a)} to ${Math.round(100*b)} of 100 games.</p>`:`<p class="nt">${stop?"The first games are running. Each of them takes some seconds.":`Not tried yet. The computer can play ${MANY} whole games with these habits against ${RIVAL[level()]}, in the background.`}</p>`}`;
  }
  const foot=()=>`${stop?`<button type="button" class="m4-b" data-hb="stop" data-f="try">Stop</button>`:`<button type="button" class="m4-b" data-hb="try" data-f="try">${mine()?`${MANY} more games`:`Play ${MANY} games`}</button>`}${X.ended||X.L.self?"":`<button type="button" class="m4-b alt" data-do="team" data-f="lead">Let the team lead</button>`}`;
  const draw=()=>{if(!box||!box.isConnected)return;box.querySelector(".hb-r").innerHTML=result();const f=box.querySelector("footer"),k=f.contains(document.activeElement)?document.activeElement.dataset.f:"";const h=foot();if(h!==seen){seen=h;f.innerHTML=h;if(k)f.querySelector(`[data-f="${k}"]`)?.focus({preventScroll:true})}box.querySelector(".hb-t").innerHTML=tries();say()};
  const say=()=>{const t=mine();if(t&&!stop)X.say(`First in ${won(t)} of ${t.r.length} games`)};
  // ---------- the habits
  const hint=h=>{if(!D||!open())return"";const[a,b]=says(D.habits[id.indexOf(h)]),w=s=>h==="price"?s>0?"high":"low":s>0?"much":"little";return a||b?`<small class="hb-s">${a?`<span>${ic("medal",13)}<span class="vh">Won more often:</span> ${w(a)}</span>`:""}${b?`<span>${ic("heat",13)}<span class="vh">Cooler when all do it:</span> ${w(b)}</span>`:""}</small>`:""};
  const row=h=>{const j=id.indexOf(h),[n,p]=HABIT[h];return`<li data-h="${h}">${typeof p==="string"?`<i class="tk">${ic(p,20)}</i>`:pic(p)}<span class="n"><b>${n}</b><small class="w">${word(h,S.h[j])}</small>${hint(h)}</span><span class="v" role="radiogroup" aria-label="${n}">${[0,1,2,3,4].map(s=>`<label><input type="radio" name="hb-${h}" value="${s}"${S.h[j]===s?" checked":""}><i style="--s:${s}"></i><span class="vh">${word(h,s)}</span></label>`).join("")}</span></li>`};
  const rows=()=>GROUP.map(([t,l])=>`<h3>${t}</h3><ul class="hb-l">${l.map(row).join("")}</ul>`).join("");
  // ---------- earlier tries, and what the computer found
  const diff=h=>{const l=[...h].map((s,j)=>[+s-USUAL[j],j]).filter(x=>x[0]).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0])).slice(0,4);return l.length?l.map(([,j])=>`${HABIT[id[j]][0]}: ${word(id[j],+h[j])}`).join(" · "):"As usual"};
  const found=k=>{const s=D.sets.find(x=>x.id===k);return s.u.map(u=>Math.round((u-.1)/.2))};
  const SET={win:["The habits that win most","Found in 6,600 games of the computer."],both:["The habits that win and keep Denmark cool, with the light on","Found in the same games."],cool:["The habits that think only of CO₂","Found in the same games. When all four companies have them, homes sit in the dark."]};
  function tries(){
    const l=S.tries.filter(t=>t.r.length).slice().sort((a,b)=>won(b)/b.r.length-won(a)/a.r.length);
    return`${l.length?`<h3>Your tries</h3><ul class="hb-y">${l.map(t=>`<li><button type="button" class="op" data-hb="back" data-v="${t.h}"${t.h===code()?' aria-current="true"':""}><b>First in ${won(t)} of ${t.r.length} games, ${deg(t.r.reduce((s,x)=>s+x[1],0)/t.r.length)}</b><small>${diff(t.h)}</small></button></li>`).join("")}</ul>`:""}<h3>What the computer found</h3>${D&&open()?`<ul class="hb-y">${Object.entries(SET).map(([k,[t,x]])=>`<li><button type="button" class="op" data-hb="back" data-v="${found(k).join("")}"><b>${t}</b><small>${x}</small></button></li>`).join("")}</ul><p class="nt">The medal shows what won more often when one company did it. The thermometer shows what kept Denmark cooler when all four did it. <a href="game-lessons.html#main-game">How this was found</a></p>`:`<p class="nt">Try three sets of habits of your own. Then you see here what the computer found in 6,600 games.</p>`}<p><button type="button" class="m4-b alt" data-hb="back" data-v="${USUAL.join("")}">All habits as usual</button></p>`;
  }
  const body=()=>`<div class="bd m4-hb"><p class="ld">Your team thinks like this when it leads your company, and your foreman when a crew is free.</p><div class="hb-r" role="status">${result()}</div><div class="hb-w">${rows()}</div><div class="hb-t">${tries()}</div></div><footer>${seen=foot()}</footer>`;
  // ---------- the games in the background
  function halt(){if(stop){stop.end();stop=null}}
  function go(){
    halt();let t=mine();if(!t){t={h:code(),l:level(),r:[]};S.tries.push(t);while(S.tries.length>KEEP)S.tries.splice(S.tries.indexOf(S.tries.filter(x=>x!==t).sort((a,b)=>won(a)/Math.max(1,a.r.length)-won(b)/Math.max(1,b.r.length))[0]),1)}
    const from=t.r.length,come={},h=S.h.slice(),me={to:from+MANY};stop=me;
    me.end=crew(Array.from({length:MANY},(_,i)=>[h,t.l,from+i]),(i,r)=>{if(stop!==me)return;come[i]=r;while(come[t.r.length])t.r.push(come[t.r.length]);keep();if(t.r.length>=me.to)halt();draw()},()=>{if(stop!==me)return;stop=null;draw();box?.querySelector(".hb-r")?.insertAdjacentHTML("beforeend",'<p class="nt">This browser cannot play games in the background.</p>')});
    box.querySelector(".bd").scrollTop=0;draw();
  }
  function choose(h){halt();S.h=h;keep();const w=box.querySelector(".hb-w");w.innerHTML=rows();draw();box.querySelector(".bd").scrollTop=0}
  function click(e){const b=e.target.closest("[data-hb]");if(!b)return;const k=b.dataset.hb;if(k==="try")go();else if(k==="stop"){halt();draw()}else if(k==="back")choose([...b.dataset.v].map(Number))}
  function change(e){const i=e.target;if(!i.name?.startsWith("hb-"))return;const h=i.name.slice(3);S.h[id.indexOf(h)]=+i.value;halt();keep();i.closest("li").querySelector(".w").textContent=word(h,+i.value);draw()}
  /** The window of the habits. left: what has to end when it closes. */
  function begin(dlg){box=dlg;dlg.addEventListener("click",click);dlg.addEventListener("change",change);load().then(()=>{if(box===dlg&&open()){dlg.querySelector(".hb-w").innerHTML=rows();draw()}}).catch(()=>{});return()=>{halt();dlg.removeEventListener("click",click);dlg.removeEventListener("change",change);box=null}}
  // ---------- at the end of a whole game: what the player did, beside the games of the experiment
  const near=(l,v)=>l.reduce((b,x,i)=>Math.abs(x-v)<Math.abs(l[b]-v)?i:b,0);
  /** The habits with which the computer came first more often than with those of the player, the largest difference first. */
  const beside=(d,L)=>d.habits.map((h,j)=>{const v=did(L.co[0])[j],g=near(h.did,v),best=h.first.reduce((b,x,i)=>x[0]>h.first[b][0]?i:b,0);return{h,v,g,best,gain:h.first[best][0]-h.first[g][0]}}).filter(x=>says(x.h)[0]&&x.gain>=.05).sort((a,b)=>b.gain-a.gain).slice(0,4);
  const counted=L=>{const s=L.Z.co[0].stat;return!L.Z.game&&!!s.n&&(s.years||0)>=Math.floor(L.year)-1852};
  async function last(el){
    const L=X.L;if(!el||!counted(L))return;const d=await load();if(!el.isConnected||X.L!==L)return;const l=beside(d,L);
    el.innerHTML=`<h3>Your habits</h3><p>In 4,000 games the computer led one company with habits drawn at random. ${l.length?"It came first more often with other habits than yours:":"No other habit than yours came first clearly more often."}</p>${l.length?`<div class="hb-f">${l.map(x=>{const[n,,u]=HABIT[x.h.id];return`<figure><figcaption><b>${n}</b><small>${u}. You: ${num(x.v)}</small></figcaption>${columns(x.h,x.g)}</figure>`}).join("")}</div><p class="nt">Above a column: games won of 100. Below it: what those companies did on average. The coloured column is nearest to you.</p>`:""}<p><button type="button" class="m4-b alt" data-do="habits" data-f="hb">Habits of your team</button></p>`;
  }
  return{body,begin,last,beside,get state(){return S}};
}
