// The page of the game "Mill to Molecule": map, plan of a decade, report, end. The rules stand in engine.js.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import * as C from "./code.js";
import * as W from "./names.js";
import * as Store from "./store.js";
import {MAP} from "./map.js";
import {NEWS,WAR} from "./news.js";
import {columns,stack} from "./charts.js";
const {N,A,KINDS,NK,TECH,TI,REQ}=E,{K,ALL}=L,root=document.documentElement;
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,dark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// ---------- numbers
const sig=(x,n=2)=>{if(!x)return"0";const d=Math.max(0,n-1-Math.floor(Math.log10(Math.abs(x))));return(+x.toFixed(Math.min(6,d))).toLocaleString("en-US",{maximumFractionDigits:Math.min(6,d)}).replace("-","−")};
const eur=m=>Math.abs(m)>=999.5?sig(m/1000,Math.abs(m)>=99950?3:2)+" bn €":Math.abs(m)<.05?"0 €":sig(m,2)+" m €";
const pow=g=>g>=.9995?sig(g,g>=10?3:2)+" GW":g>=.0009995?sig(g*1e3,2)+" MW":g>1e-9?sig(g*1e6,2)+" kW":"0";
const mt=x=>Math.abs(x)<.0005?"0":sig(x,Math.abs(x)>=10?3:2),pct=(x,d=0)=>(100*x).toFixed(d).replace("-","−")+"%";
const plus=(x,f)=>(x>0?"+":"")+f(x),dec=t=>`${1850+10*t} to ${1859+10*t}`,size=(k,v)=>k===K.forest?sig(v,2)+" km²":k===K.capture||k===K.dac?sig(v*8.76e-3,2)+" Mt a year":pow(v);
const AREA=G.areas.map(a=>a.name),people=t=>E.PEOPLE.map(p=>p[t]),sum=v=>v.reduce((a,b)=>a+b,0);
// ---------- ages of a town: the look follows the year whose life it has reached; green when its choices are
const AGE=[1865,1890,1920,1950,1985],AGES=["Water and wind","Steam","Electricity","Oil","Oil and gas","Wind and sun","Power-to-X"];
const green=(s,a)=>s.clock[a]>=1990&&[4,6,8].includes(s.h[a])&&s.w[a]>=5&&s.r[a]>=4;
const age=(s,a)=>{if(green(s,a))return 6;let i=0;while(i<5&&s.clock[a]>=AGE[i])i++;return i};
const era=(t,know)=>know[TI.efuel]&&know[TI.electro]&&t>=15?6:t>=14?5:t>=12?4:t>=10?3:know[TI.power]?2:know[TI.steam]&&t>=1?1:0;
// ---------- the game
const g={S:E.start(),P:null,R:null,turns:[],undo:[],helped:false,at:-1,tab:"homes",phase:"intro",watch:0,rep:null,sent:false};
const copyP=P=>({...P,h:P.h.slice(),w:P.w.slice(),r:P.r.slice(),i:P.i.slice(),d:P.d.slice(),link:P.link.slice(),n:P.n.slice()});
const fresh=()=>{g.P=E.plan(g.S);g.helped=false;g.undo=[];const know=E.knows(g.S,g.S.t);if(g.tab==="ptx"&&!PTX.some(k=>open(k,know)))g.tab="homes"};
const trial=P=>E.step(g.S,P);
const open=(k,know)=>E.PNEED[k].every(i=>know[i]);
const scope=()=>g.at<0?ALL:[g.at];
const calc=()=>{g.R=trial(g.P);g.last=g.R.last};
function change(f,keep){g.undo.push([copyP(g.P),g.helped]);if(g.undo.length>60)g.undo.shift();f(g.P);if(!keep)g.helped=false;calc();draw()}
const POWERK=["windmill","watermill","turbine","coal","oilst","gasst","woodst","wind","sea","sun","battery"].map(k=>K[k]),PTX=["electro","efuel","ammonia","h2st","capture","dac","biogas","forest"].map(k=>K[k]);
// ---------- page
const app=document.getElementById("g-app"),q=(s,e=app)=>e.querySelector(s);
const ICON={homes:'<path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',work:'<path d="M3.5 20V9.5l5 3.5V9.5l5 3.5V9.5l5 3.5V20z"/><path d="M16 9.5V4h3v8"/>',travel:'<rect x="5.5" y="3.5" width="13" height="13" rx="3"/><path d="M5.5 10.5h13M8.5 20l1.5-3.5M15.5 20 14 16.500"/>',power:'<path d="M13 3 5.500 13.500H12L11 21l7.500-10.500H12z"/>',ptx:'<path d="M12 3.500c3.500 4.300 5.500 7.200 5.500 10a5.500 5.500 0 0 1-11 0c0-2.800 2-5.700 5.500-10z"/><path d="M9.800 12.200v4M14.200 12.200v4M9.800 14.200h4.400"/>',research:'<path d="M9.500 3.500v6L4.500 18a1.700 1.700 0 0 0 1.500 2.500h12a1.700 1.700 0 0 0 1.500-2.500l-5-8.500v-6M8 3.500h8M7.500 14.500h9"/>',undo:'<path d="M8.500 5.500 4 10l4.500 4.500"/><path d="M4.500 10H14a5.500 5.500 0 0 1 0 11h-2.500"/>',menu:'<path d="M4.500 7h15M4.500 12h15M4.500 17h15"/>',grow:'<path d="M4 20h16M6.500 20v-5M11 20V11M15.500 20V7M20 20V4"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[n]}</svg>`;
const TABS=[["homes","Homes"],["work","Work"],["travel","Travel"],["power","Power"],["ptx","Power-to-X"],["research","Research"],["grow","Growth"]];
const pic=n=>{const d=dark()?"n":"";return`<picture><source type="image/avif" srcset="assets/img/game/${n}${d}.avif"><img src="assets/img/game/${n}${d}.webp" alt="" width="1280" height="858" decoding="async"></picture>`};
function base(){
  const d=dark()?"n":"";
  q(".g-map").innerHTML=`<picture><source type="image/avif" srcset="assets/img/game/map${d}-1200.avif 1200w, assets/img/game/map${d}-2400.avif 2400w" sizes="(max-width:1079px) 100vw, 60vw"><img src="assets/img/game/map${d}-1200.webp" srcset="assets/img/game/map${d}-1200.webp 1200w, assets/img/game/map${d}-2400.webp 2400w" sizes="(max-width:1079px) 100vw, 60vw" alt="" width="2400" height="1800" decoding="async"></picture>`;
}
function build(){
  const early=q(".g-map picture")&&q(".g-map");   // the page has placed the map already
  app.innerHTML=`<div class="g-hud" role="group" aria-label="State of the game"></div>
<div class="g-left"><div class="g-stage"><div class="g-world"><div class="g-map"></div>
<svg class="g-svg" viewBox="0 0 1000 750" aria-hidden="true"><g class="ar">${MAP.areas.map((a,i)=>`<path data-a="${i}" d="${a.path.map(p=>"M"+p.map((v,j)=>v+(j%2?" ":",")).join("")+"Z").join("")}"/>`).join("")}</g><g class="ln">${MAP.links.map((l,i)=>cable(l,i)).join("")}</g></svg>
<div class="g-tokens"></div><div class="g-towns">${MAP.areas.map((a,i)=>`<button type="button" class="g-town" data-do="area" data-v="${i}" data-f="t${i}" style="left:${a.town[0]/10}%;top:${a.town[1]/7.5}%"><i></i><b>${esc(AREA[i])}</b></button>`).join("")}</div></div>
<button type="button" class="g-out" data-do="area" data-v="-1" hidden>All of Denmark</button><p class="g-cap">Illustration. Heights are drawn 20 times too high.</p></div>
<ol class="g-time" aria-label="Decades"></ol><div class="g-charts"></div></div>
<section class="g-panel" aria-label="Plan of the decade"></section><div class="vh" role="status" aria-live="polite" id="g-say"></div>`;
  if(early)q(".g-map").replaceWith(early);else base();q(".g-svg .ar").addEventListener("click",e=>{const p=e.target.closest("path");if(p&&g.phase==="plan")pick(+p.dataset.a)});
  const hov=(e,on)=>{const t=e.target.closest("[data-a],.g-town");if(!t)return;const i=t.dataset.a??t.dataset.v;q(`.ar path[data-a="${i}"]`)?.classList.toggle("hov",on)};
  q(".g-world").addEventListener("pointerover",e=>hov(e,true));q(".g-world").addEventListener("pointerout",e=>hov(e,false));
}
const pick=i=>{g.at=i;draw()};
function cable([x,y,u,v],i){
  const far=G.links[i].indexOf(A-1);if(far===0||far===1){if(!far)[x,y,u,v]=[u,v,x,y];u=MAP.inset[0]+MAP.inset[2]*(x>u-80?.42:.2);v=MAP.inset[1]+MAP.inset[3]+2}
  return`<path data-l="${i}"${far>=0&&far<2?' class="sea"':""} d="M${x},${y-8} Q${(x+u)/2},${(y+v)/2-8-Math.hypot(x-u,y-v)*.09} ${u},${v-(far>=0&&far<2?0:8)}"/>`;
}
// ---------- map
const most1=t=>Math.max(...E.PEOPLE.map(p=>p[t]));
const SLOT={coal:0,woodst:1,gasst:2,oilst:3,electro:4,battery:5,h2st:6,efuel:7,ammonia:8,capture:9,dac:10,turbine:11,watermill:12,windmill:13,biogas:14,sun:15,wind:16,forest:18};
const BIG={coal:.05,oilst:.05,gasst:.05,woodst:.05,electro:.05,battery:.05,h2st:.05,efuel:.02,ammonia:.02,capture:5,dac:5,turbine:.001,watermill:.0003,windmill:.001,biogas:.02,sun:.1,wind:.1,sea:.2,forest:60};
function zoom(){
  const w=q(".g-world");if(g.at<0){w.style.transform="";w.style.setProperty("--z",1);return}
  const a=MAP.areas[g.at],[x0,y0,x1,y1]=a.box,z=Math.max(1.45,Math.min(2.5,.62*1000/(x1-x0+60),.62*750/(y1-y0+60))),cx=(x0+x1)/2,cy=(y0+y1)/2,cl=(v,m)=>Math.min(0,Math.max(m*(1-z),v));
  w.style.setProperty("--z",z);w.style.transform=`translate(${(cl(500-cx*z,1000)/10).toFixed(2)}%,${(cl(375-cy*z,750)/7.5).toFixed(2)}%) scale(${z.toFixed(3)})`;
}
function map(){
  const plan=g.phase==="plan",S=plan?g.R:g.S,t=plan?g.S.t:Math.max(0,g.S.t-1),now=g.S,H=[],s0=plan?g.S:null;
  for(let a=0;a<A;a++){
    const m=MAP.areas[a],L1=[];
    for(let k=0;k<NK;k++){const n=KINDS[k],c=E.standing(S,k,a,t);if(c<=1e-9)continue;const was=s0?E.standing(s0,k,a,t):c;L1.push([n,c/BIG[n],c>was+1e-9])}
    L1.sort((x,y)=>y[1]-x[1]);let land=0;
    for(const[n,w,add]of L1){
      const count=n==="sea"?Math.min(m.sea.length,1+Math.floor(Math.log2(1+w))):n==="wind"||n==="forest"?(w>4?2:1):1;
      for(let i=0;i<count;i++){let p;if(n==="sea")p=m.sea[i];else{if(land>=(g.at===a?12:7))break;land++;p=m.land[SLOT[n]+i]}
        if(p)H.push(`<i class="g-tok k-${n}${add?" add":""}${w<.35?" sm":""}" style="left:${p[0]/10}%;top:${p[1]/7.5}%;--i:${KINDS.indexOf(n)}"></i>`)}
    }
  }
  q(".g-tokens").innerHTML=H.join("");
  app.querySelectorAll(".g-town").forEach((b,a)=>{const n=age(now,a),r=plan?g.last.area[a]:now.last&&now.last.area[a],stop=plan&&r.asked>r.from+.01&&r.to<r.asked-.05;b.style.setProperty("--a",n);b.style.setProperty("--k",(.8+.5*Math.sqrt(E.PEOPLE[a][t]/most1(t))).toFixed(3));b.classList.toggle("on",g.at===a);b.classList.toggle("stop",!!stop);
    const say=`${AREA[a]}: lives like Denmark in ${Math.floor(now.clock[a])}${stop?", its growth stops: "+W.NEED[r.stop]:""}`;b.setAttribute("aria-label",say);b.title=say;b.setAttribute("aria-pressed",g.at===a)});
  app.querySelectorAll(".ar path").forEach((p,a)=>{p.classList.toggle("on",g.at===a);p.classList.toggle("off",g.at>=0&&g.at!==a)});
  app.querySelectorAll(".ln path").forEach((p,l)=>{p.classList.toggle("on",!!(plan?g.R.link[l]:g.S.link[l]))});
  q(".g-out").hidden=g.at<0;zoom();
}
// ---------- state of the game in numbers
function hud(){
  const t=Math.min(N-1,g.S.t),plan=g.phase==="plan",R=plan?g.last:g.S.last,s=plan?g.R:g.S,time=plan?1850+10*g.S.t:1850+10*Math.max(0,g.S.t-1),behind=[...g.S.clock].filter(c=>c<Math.min(2020,1850+10*g.S.t)-.05).length;
  if(!R){q(".g-hud").innerHTML="";return}
  const over=R.ask>R.purse*1.0001,share=Math.min(1,R.ask/R.purse);
  q(".g-hud").innerHTML=`<div class="d"><span>${time} to ${time+9}</span><b>${time}s</b><em>${AGES[era(t,R.known)]}</em></div>
<div class="${over?"bad":""}" title="Money for energy in these ten years: 11% of the income"><span>Energy budget</span><b>${eur(R.ask)}</b><em>of ${eur(R.purse)}</em><i class="g-bar"><i style="width:${(share*100).toFixed(1)}%"></i></i></div>
<div><span>CO₂</span><b>${mt(R.co2.net)} Mt</b><em>a year</em></div>
<div class="${s.deg>1.5?"bad":""}" title="Warming of the Earth since 1850 if every person of the world had the CO₂ of a person in your Denmark"><span>Warming so far</span><b>${sig(s.deg,2)} °C</b><em>if everyone lived so</em><i class="g-bar"><i style="width:${Math.min(100,s.deg/1.5*100).toFixed(1)}%"></i></i></div>
<div class="${s.wel/s.ref<.99?"bad":""}"><span>Living standard</span><b>${pct(s.wel/s.ref,s.wel/s.ref>.995&&s.wel/s.ref<1.005?0:1)}</b><em>of the real Danes</em></div>
<div class="${behind?"bad":""}"><span>Towns on time</span><b>${A-behind} of ${A}</b><em>${behind?"the others are behind":"none is behind"}</em></div>`;
}
function time(){
  const n=g.S.t;q(".g-time").innerHTML=Array.from({length:N},(_,t)=>`<li class="${t<n?"done":t===n&&g.phase!=="end"?"now":""}"${t===n&&g.phase!=="end"?' aria-current="step"':""}><span>${t%5===0?1850+10*t:""}</span><i class="vh">${dec(t)}${t<n?", played":""}</i></li>`).join("")+`<li class="e" aria-hidden="true"><span>2050</span></li>`;
}
// ---------- panel
const most=k=>{const c={};for(const a of scope())c[g.P[k][a]]=(c[g.P[k][a]]||0)+1;return c};
const stops=R=>R.area.filter(r=>r.asked>r.from+.01&&r.to<r.asked-.05).length;
// what a change does to this decade: money, CO2, towns that stop growing, missing power
function effect(P){
  const R=trial(P).last,D=g.last,dm=R.ask-D.ask,dc=R.co2.net-D.co2.net,dt=stops(R)-stops(D),miss=sum(R.grid.map(x=>x.peak))-sum(D.grid.map(x=>x.peak)),o=[];
  if(Math.abs(dm)>=.05)o.push(plus(dm,eur));if(Math.abs(dc)>=.0005)o.push(plus(dc,mt)+" Mt CO₂ a year");
  if(dt)o.push(dt<0?`<b class="up">${-dt} more town${dt<-1?"s":""} can grow</b>`:`<b class="dn">stops ${dt} town${dt>1?"s":""}</b>`);if(miss>1e-7)o.push(`<b class="dn">needs ${pow(2*miss)} of new plants</b>`);
  return o.length?o.join(" · "):"no change";
}
function choice(key,names){
  const know=g.last.known,c=most(key),n=scope().length,o=[],later=[];
  names.forEach((x,i)=>{
    if(key==="i"&&scope().some(a=>i<g.S.i[a]))return;
    const need=REQ[key][i].filter(j=>!know[j]);if(need.length){later.push([x,need]);return}
    const on=c[i]===n,P=copyP(g.P);for(const a of scope())P[key][a]=i;const part=c[i]&&!on?`<em>${c[i]} of ${n} towns</em>`:"";
    o.push(`<button type="button" role="radio" aria-checked="${on}" class="g-opt${on?" on":c[i]?" part":""}" data-do="set" data-k="${key}" data-v="${i}" data-f="${key}${i}"><span class="n">${x}${part}</span><span class="fx">${on?key==="i"&&i?pct(1-G.ins[i])+" less heat needed":"chosen":effect(P)}</span></button>`);
  });
  return`<div class="g-opts" role="radiogroup">${o.join("")}</div>${soon(later)}`;
}
// what is not known yet, by the decade in which it becomes common; pioneers can have most of it earlier (tab Research)
const soon=L=>!L.length?"":`<p class="g-later">Comes later: ${L.map(([x,l])=>[x,Math.max(...l.map(j=>TECH[j][2]))]).sort((a,b)=>a[1]-b[1]).map(([x,c])=>`${x} (${1850+10*c}s)`).join(", ")}. Pioneers can be earlier.</p>`;
const nice=x=>{const e=Math.pow(10,Math.floor(Math.log10(x))),m=x/e;return(m>=5?5:m>=2?2:1)*e};
function stepOf(k){
  const t=g.S.t;if(g.at>=0)return E.unitOf(k,g.at,t);
  const u=Math.min(...ALL.map(a=>E.unitOf(k,a,t))),big=sum(ALL.map(a=>E.unitOf(k,a,t)));return Math.max(u,nice(big));
}
function plant(k){
  const n=KINDS[k],t=g.S.t,L0=scope(),stands=sum(L0.map(a=>E.standing(g.S,k,a,t))),adds=sum(L0.map(a=>{const x=E.standing(g.R,k,a,t)-E.standing(g.S,k,a,t);return x})),asked=sum(L0.map(a=>g.P.n[k*A+a]*E.unitOf(k,a,t)));
  const lim=E.POT[0][n]!==undefined&&n!=="windmill"?sum(L0.map(a=>E.POT[a][n])):null,room=lim===null?null:Math.max(0,lim-stands-Math.max(0,adds)),st=stepOf(k),P=copyP(g.P);
  if(lim!==null&&lim<=1e-9)return"";
  L.change(g.S,P,k,L0,st);const can=room===null||room>1e-9;
  return`<li class="g-pl"><i class="g-tok k-${n}" style="--i:${k}" aria-hidden="true"></i><div class="t"><b>${W.PLANT[n][0]}</b><span>${stands>1e-9?"Standing: "+size(k,stands):"None yet"}${room!==null?" · room for "+size(k,room):""}</span><span class="fx">${can?`${size(k,st)} more: ${effect(P)}`:"No room for more"}</span><details><summary>What it does</summary>${W.PLANT[n][2]}</details></div>
<div class="s"><button type="button" data-do="less" data-k="${k}" data-f="l${k}" aria-label="Less: ${W.PLANT[n][0]}"${stands<=1e-9&&asked<=1e-9?" disabled":""}>−</button><output class="${asked>1e-9?"up":asked<-1e-9?"dn":""}">${asked>1e-9?"+"+size(k,asked):asked<-1e-9?"−"+size(k,-asked):"0"}</output><button type="button" data-do="more" data-k="${k}" data-f="m${k}" aria-label="More: ${W.PLANT[n][0]}"${can?"":" disabled"}>+</button></div></li>`;
}
function plants(list){
  const know=g.last.known,on=[],later=[];
  for(const k of list){if(open(k,know)||sum(scope().map(a=>E.standing(g.S,k,a,g.S.t)))>1e-9)on.push(plant(k));else later.push([W.PLANT[KINDS[k]][0],E.PNEED[k].filter(i=>!know[i])])}
  return`<ul class="g-pls">${on.join("")}</ul>${soon(later)}`;
}
function cables(){
  if(!g.last.known[TI.power])return"";
  const on=[...g.P.link].filter(Boolean).length;
  if(g.at<0){const P=copyP(g.P);P.link.fill(on===P.link.length?0:1);return`<div class="g-cab"><div><b>Cables between the areas</b><span>${on} of ${g.P.link.length} built. Joined areas share their power.</span><span class="fx">${on===P.link.length?"without cables":"all cables"}: ${effect(P)}</span></div><button type="button" class="g-b" data-do="cables" data-f="cab">${on===P.link.length?"Take away":"Join all"}</button></div>`}
  const l=G.links.map((x,i)=>[x,i]).filter(([x])=>x[0]===g.at||x[1]===g.at);
  return`<div class="g-cab col"><b>Cables from ${AREA[g.at]}</b><div class="g-lk">${l.map(([x,i])=>{const to=AREA[x[0]===g.at?x[1]:x[0]];return`<button type="button" class="g-chip" aria-pressed="${!!g.P.link[i]}" data-do="link" data-v="${i}" data-f="k${i}">${to}<small>${x[2]} km</small></button>`}).join("")}</div></div>`;
}
// what a technology opens: every choice and plant that needs it
const gives=i=>{const L=[...KINDS.map((k,n)=>E.PNEED[n].includes(i)?W.PLANT[k][0]:""),...[["h",W.HEAT],["w",W.WORK],["r",W.TRAVEL],["i",W.INSUL]].flatMap(([k,names])=>names.map((x,j)=>REQ[k][j].includes(i)?x:""))].filter(Boolean);return L.slice(0,3).join(", ")+(L.length>3?" and more":"")};
function research(){
  const t=g.S.t,l=E.pioneers(g.S,t);
  return`<p class="g-hint">One pioneer technology in each decade. Pioneers pay the price of the first plants; without them the technology comes when it became common.</p><div class="g-opts" role="radiogroup"><button type="button" role="radio" aria-checked="${g.P.pio<0}" class="g-opt${g.P.pio<0?" on":""}" data-do="pio" data-v="-1" data-f="p-1"><span class="n">None</span></button>${l.map(i=>`<button type="button" role="radio" aria-checked="${g.P.pio===i}" class="g-opt${g.P.pio===i?" on":""}" data-do="pio" data-v="${i}" data-f="p${i}"><span class="n">${W.TECHS[TECH[i][0]]}</span><span class="fx">${gives(i)}. For everyone from the ${1850+10*TECH[i][2]}s</span></button>`).join("")}</div>`;
}
function growth(){
  const c=most("d"),n=scope().length,mean=sum(scope().map(a=>g.S.clock[a]))/n;
  return`<p class="g-hint">A step takes a town ten years ahead in life: more light, warmth, work and travel, and more energy needed. The first step is paid by the town. The second one costs energy money, and no town can be more than ten years ahead of its time.</p><div class="g-opts" role="radiogroup">${W.GROW.map((x,i)=>{const on=c[i]===n,P=copyP(g.P);for(const a of scope())P.d[a]=i;const r=trial(P).last,to=sum(scope().map(a=>r.area[a].to))/n;return`<button type="button" role="radio" aria-checked="${on}" class="g-opt${on?" on":c[i]?" part":""}" data-do="set" data-k="d" data-v="${i}" data-f="d${i}"><span class="n">${x}${c[i]&&!on?`<em>${c[i]} of ${n} towns</em>`:""}</span><span class="fx">life of ${Math.floor(mean)} becomes ${Math.floor(to)}${on?"":" · "+effect(P)}</span></button>`}).join("")}</div>`;
}
// ---------- the adviser: what goes wrong with this plan
function advice(){
  const R=g.last,o=[],miss=sum(R.grid.map(x=>x.miss)),need=sum(R.grid.map(x=>x.need)),t=g.S.t,w=R.war;
  if(w&&w.cov<.995)o.push(["bad",`Fuel is short. The plan needs ${sig(w.want,2)} TWh a year, ships bring ${sig(w.allow,2)}, and wood, peat and brown coal add ${sig(w.extra,2)}. ${pct(1-w.cov)} is missing. Wind turbines, insulation and wood save fuel from abroad.`]);
  if(R.ask>R.purse*1.0001)o.push(["bad",`This plan costs ${eur(R.ask)}, but there are only ${eur(R.purse)}. A part of the needs will not be covered.`]);
  if(need>0&&miss>need*1e-4){const know=R.known,f=[["coal","Coal"],["oilst","Oil"],["gasst","Gas"],["woodst","Wood"]].filter(([k])=>open(K[k],know));o.push(["bad",`Power is missing: ${pct(miss/need,miss/need<.1?1:0)} of the need. Cover the rest with stations that burn`,f.map(([k,x])=>`<button type="button" class="g-chip" data-do="fill" data-v="${k}" data-f="f${k}">${x}</button>`).join("")])}
  const by={};R.area.forEach((r,a)=>{if(r.asked>r.from+.01&&r.to<r.asked-.05&&!(miss>need*1e-4&&["light","work","boil","heat"].includes(r.stop)&&R.ask<=R.purse))(by[r.stop]=by[r.stop]||[]).push(a)});
  const milled=(by.work||[]).filter(a=>g.P.w[a]===0),more=milled.some(a=>R.area[a].need.mill<E.MILL*E.PEOPLE[a][t]*.999);   // can more mills help, or is the work too much for mills?
  for(const k in by)o.push(["warn",`${by[k].length===A?"All towns stop":by[k].length>3?by[k].length+" towns stop":by[k].map(a=>AREA[a]).join(", ")+(by[k].length>1?" stop":" stops")} growing: there is not enough ${W.NEED[k]}.${k==="work"&&milled.length&&!more?" Mills cannot do more. Take steam engines or electric motors.":""}`,k==="work"&&more?`<button type="button" class="g-chip" data-do="mills" data-f="mills">Build windmills for it</button>`:`<button type="button" class="g-chip" data-do="tab" data-v="${{heat:"homes",light:"power",work:"work",boil:"work",travel:"travel",ships:"ptx"}[k]}">Look at it</button>`]);
  if(WAR[t]&&!(w&&w.cov<.995))o.push(["info",WAR[t]]);
  if(WAR[t+1])o.push(["info",`You know what comes in the ${1860+10*t}s. ${WAR[t+1]}`]);
  if(t<N-1&&g.P.pio<0){                      // the next decade needs travel that horses cannot give: which pioneer opens a way?
    const k=E.knows(g.R,t+1);if(!REQ.r.some((l,i)=>i&&l.every(j=>k[j])))for(const j of E.pioneers(g.S,t))if(REQ.r.some((l,i)=>i&&l.every(x=>k[x]||x===j))){o.unshift(["info",`In the ${1860+10*t}s horses alone will not be enough for travel, and the towns will stop. A pioneer can change that.`,`<button type="button" class="g-chip" data-do="pio" data-v="${j}" data-f="hp">Pioneer: ${W.TECHS[TECH[j][0]]}</button>`]);break}
  }
  if(!o.length)o.push(["ok","All needs are covered. You can play the decade, or make it cheaper or cleaner first."]);
  return`<div class="g-adv">${o.slice(0,3).map(([c,x,b])=>`<div class="${c}"><p>${x}</p>${b?`<div class="r">${b}</div>`:""}</div>`).join("")}</div>`;
}
// how many different plans the decade allows: every known choice in 13 areas, plants in whole units as far as the money reaches, cables and pioneers
function plansCount(){
  const know=g.last.known,t=g.S.t,ok=k=>REQ[k].filter(l=>l.every(i=>know[i])).length;let e=A*Math.log10(ok("h")*ok("w")*ok("r")*ok("i")*3);
  for(let k=0;k<NK;k++)if(open(k,know))for(const a of ALL){const u=E.unitOf(k,a,t),l=E.POT[a][KINDS[k]];if(u>0&&l!==0)e+=Math.log10(1+Math.floor(Math.min(g.last.purse/E.price(k,t,u),l===undefined?1e9:l/u)))}
  if(know[TI.power])e+=G.links.length*Math.log10(2);return Math.floor(e+Math.log10(1+E.pioneers(g.S,t).length));
}
function town(){
  const a=g.at;if(a<0)return`<p class="g-hint">Your choices go to all 13 areas. Click a town on the map to plan it alone.</p>`;
  const s=g.S,p=E.POT[a],x=G.areas[a],n=age(s,a),res=[["Wind on land",pow(p.wind)],p.sea>0&&["Wind at sea",pow(p.sea)],["Sun",pow(p.sun)],["Biogas",pow(p.biogas)],["Streams",pow(p.turbine)],["Land for forest",sig(p.forest,2)+" km²"]].filter(Boolean);
  return`<div class="g-place"><figure>${pic("town"+n)}</figure><div class="h"><h2>${esc(AREA[a])}</h2><p>Lives like Denmark in <b>${Math.floor(s.clock[a])}</b>. ${(+(E.PEOPLE[a][Math.min(N-1,s.t)]*1e6).toPrecision(2)).toLocaleString("en-US")} people, ${x.km2.toLocaleString("en-US")} km².</p></div><details class="g-res"><summary>Natural resources</summary><dl>${res.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></details></div>`;
}
function panel(){
  const el=q(".g-panel"),f=document.activeElement&&el.contains(document.activeElement)?document.activeElement.dataset.f:null,sc=el.querySelector(".g-body")?.scrollTop||0,tabWas=el.dataset.tab,know=g.last&&g.last.known;
  if(g.phase==="plan"){
    const t=g.S.t,slow="Homes, engines and cars change one after the other over the ten years. So half of the effect shows in this decade and all of it in the next one.",bodies={homes:()=>`<p class="g-hint">${slow}</p><h3>Heat</h3>${choice("h",W.HEAT)}<h3>Insulation</h3>${choice("i",W.INSUL)}`,work:()=>`<p class="g-hint">${slow}</p><h3>Farms and factories</h3>${choice("w",W.WORK)}`,travel:()=>`<p class="g-hint">${slow}</p><h3>Travel and transport</h3>${choice("r",W.TRAVEL)}`,power:()=>`<p class="g-hint">Plants are built one after the other. In their first decade half of the new ones run, later all of them.</p>`+plants(t<5?POWERK:[...POWERK.slice(2),...POWERK.slice(0,2)])+cables(),ptx:()=>`<p class="g-hint">Power-to-X makes hydrogen from power, and fuels and fertiliser from hydrogen. In their first decade half of the new plants run.</p>${plants(PTX)}`,research,grow:growth};
    el.innerHTML=`<div class="g-top"><label class="g-sel"><span class="vh">Plan for</span><select data-do="scope" data-f="scope"><option value="-1">All of Denmark</option>${AREA.map((n,i)=>`<option value="${i}"${g.at===i?" selected":""}>${esc(n)}</option>`).join("")}</select></label><button type="button" class="g-b sq" data-do="undo" data-f="undo" aria-label="Undo" title="Undo"${g.undo.length?"":" disabled"}>${ic("undo")}</button><button type="button" class="g-b" data-do="reset" data-f="reset" title="Take back everything planned for this decade">Clear</button>${t<=L.LASTREAL?`<button type="button" class="g-b" data-do="real" data-f="real" title="Plan this decade as the real Denmark did">As Denmark did</button>`:""}<button type="button" class="g-b sq" data-do="menu" data-f="menu" aria-label="Menu: new game" title="New game">${ic("menu")}</button></div>
<div class="g-body">${town()}${advice()}<div class="g-tabs" role="tablist" aria-label="Parts of the plan">${TABS.map(([k,n])=>`<button type="button" role="tab" id="tab-${k}" aria-selected="${g.tab===k}" aria-controls="g-tabp" tabindex="${g.tab===k?0:-1}" data-do="tab" data-v="${k}" data-f="tab${k}"${k==="research"&&g.P.pio<0&&E.pioneers(g.S,t).length?' class="dot"':""}>${ic(k)}<span>${n}</span></button>`).join("")}</div>
<div class="g-tabp" id="g-tabp" role="tabpanel" aria-labelledby="tab-${g.tab}">${bodies[g.tab]()}</div><p class="g-count">About 10<sup>${plansCount()}</sup> different plans are possible in this decade.</p></div>
<div class="g-foot"><button type="button" class="btn g-play" data-do="play" data-f="play">Play ${dec(t)}</button></div>`;
  }else if(g.phase==="report")el.innerHTML=report();
  else if(g.phase==="end")el.innerHTML=ending();
  else el.innerHTML=intro();
  const tb=el.querySelector(".g-tabs"),on=tb?.querySelector("[aria-selected=true]");if(tb&&tb.scrollWidth>tb.clientWidth+1)tb.scrollLeft=on.offsetLeft-(tb.clientWidth-on.offsetWidth)/2;   // narrow windows: the open tab stays in view
  el.dataset.tab=g.phase+g.tab;const b=el.querySelector(".g-body");if(b&&tabWas===el.dataset.tab)b.scrollTop=sc;
  if(f)el.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true});
}
// ---------- report of a decade
const REAL=t=>t<=L.LASTREAL?g.path[t]:null;
function bill(t){return E.BILL[Math.min(t,E.BILL.length-1)]}
function report(){
  const s=g.S,R=s.last,t=R.t,grown=R.area.filter(r=>r.to-r.from>=9.95||r.to>=E.LAST-.05).length,less=R.area.map((r,a)=>[r,a]).filter(([r])=>r.asked>r.from+.01&&r.to<r.asked-.05),re=REAL(t),share=R.share,new1=TECH.map((x,i)=>i).filter(i=>TECH[i][2]===t+1&&!s.pio[i]).map(i=>W.TECHS[TECH[i][0]]),pi=TECH.map((x,i)=>i).filter(i=>TECH[i][1]===t+1&&TECH[i][2]>t+1).map(i=>W.TECHS[TECH[i][0]]),news=NEWS[t]||[];
  const main=[...new Set([...Array(A).keys()].map(a=>age(s,a)))].sort((x,y)=>y-x)[0];
  return`<div class="g-body g-rep"><figure class="g-big">${pic("town"+main)}</figure><h2>${dec(t)}</h2>
<ul class="g-facts"><li class="${less.length?"warn":"ok"}">${less.length?`${less.length} of ${A} towns could not grow as planned: ${[...new Set(less.map(([r])=>W.NEED[r.stop]))].join(", ")}.`:R.area.every(r=>r.to>=E.LAST-.05)?`All 13 towns live like Denmark in ${E.LAST}, the last year with data.`:grown===A?"All 13 towns are ten years ahead in life.":`${grown} of ${A} towns are ten years ahead in life.`}</li>
<li>CO₂: <b>${mt(R.co2.net)} Mt a year</b>${re!==null?`, the real Denmark ${mt(re)}`:""}.</li><li>Energy took <b>${pct(share,1)}</b> of the income${t<E.BILL.length?`, of the real Danes ${pct(bill(t),1)}`:""}.</li>${R.co2.stored<-.0005?`<li>${mt(-R.co2.stored)} Mt of CO₂ a year went into the ground.</li>`:""}${R.fuel.efuel>.0005?`<li>E-fuels gave ${sig(R.fuel.efuel,2)} TWh a year.</li>`:""}${WAR[t]?`<li>${WAR[t]}</li>`:""}</ul>
${news.length?`<div class="g-news"><h3>In the real Denmark</h3>${news.map(([x,u])=>`<p>${x} <a href="${u}" rel="noopener">Source</a></p>`).join("")}</div>`:""}
${new1.length||pi.length?`<div class="g-new"><h3>New from ${1850+10*(t+1)}</h3>${new1.length?`<p><b>For everyone:</b> ${new1.join(", ")}.</p>`:""}${pi.length?`<p><b>For pioneers:</b> ${pi.join(", ")}.</p>`:""}</div>`:""}</div>
<div class="g-foot">${g.watch?`<button type="button" class="g-b" data-do="take" data-f="take">Take over from here</button>`:""}<button type="button" class="btn g-play" data-do="next" data-f="play">Plan ${dec(t+1)}</button></div>`;
}
// ---------- first page and last page
function intro(){
  const k=Store.load(),t=k&&k.g?k.g.split(".").length:0;
  return`<div class="g-body g-in"><h2>Denmark, 1850</h2><p>13 areas, 1.6 million people, water mills and windmills. You have streams, wind, sun, forest and the sea. Lead every village to a modern city, and Denmark to a green 2050.</p>
<ol class="g-how"><li><b>Plan a decade.</b> Choose heat, work, travel, power and Power-to-X for all of Denmark or for one area.</li><li><b>Play it.</b> Towns whose needs are covered move ten years ahead in life.</li><li><b>Think ahead.</b> Nothing changes overnight. New homes, cars and plants come one after the other, so half of them count in their first decade.</li><li><b>Pioneer.</b> One technology in each decade can come before its time.</li></ol>
<p class="g-goal"><b>The four goals:</b> all 13 towns reach the life of today, a living standard like the real Danes, no CO₂ left in the 2040s, and less than 1.5 °C of warming if the whole world lived like your Denmark.</p>
<div class="g-start">${t?`<button type="button" class="btn" data-do="resume">Go on in ${1850+10*t}</button>`:""}<button type="button" class="${t?"g-b":"btn"}" data-do="start" data-v="0">Start in 1850</button><div class="r"><button type="button" class="g-b" data-do="start" data-v="5">1900</button><button type="button" class="g-b" data-do="start" data-v="10">1950</button><button type="button" class="g-b" data-do="start" data-v="14">1990</button><button type="button" class="g-b" data-do="start" data-v="17">2020</button><span>A later start takes over the real Denmark of that year. From 2020 the game is short, three decades, but the past counts: the last goal is out of reach by then.</span></div><button type="button" class="g-b" data-do="watch">Watch the real Denmark</button></div></div>`;
}
const GOAL=["All 13 towns reach the life of today","A living standard like the real Danes","No CO₂ left in the 2040s","Less than 1.5 °C if the whole world lived so"];
function ending(){
  const r=E.result(g.S),n0=g.turns.findIndex(x=>x[0]!=="~"),lost=n0>0&&g.degs[n0-1]>=1.5,best=n0===0?app.dataset.best:n0===17?app.dataset.late:"",v=[`${r.cities} of ${A}`,pct(r.wel,1),`${mt(r.net)} Mt a year`,`${r.deg.toFixed(2)} °C`];
  return`<div class="g-body g-end"><figure class="g-big">${pic("town"+(green(g.S,E.PEOPLE.reduce((b,p,a)=>p[N-1]>E.PEOPLE[b][N-1]?a:b,0))?6:5))}</figure><h2>Denmark, 2050</h2><p class="g-score"><b>${r.deg.toFixed(2)} °C</b><span>of warming if the whole world had lived like your Denmark. With the real choices of Denmark until the 2020s and no change after that: ${g.real.toFixed(2)} °C.${best&&!g.shown?` The best game of the computer players from ${n0?2020:1850}: ${best} °C.`:""}</span></p>
<ul class="g-goals">${GOAL.map((x,i)=>`<li class="${r.marks[i]?"yes":"no"}"><b>${r.marks[i]?"Reached":i===3&&lost?"Lost before you came":"Missed"}</b> ${x} <span>${v[i]}</span></li>`).join("")}</ul>
<div class="g-save">${g.shown?"":g.sent?`<p class="ok">Saved. Thank you: your game is now part of the open data. It is read within a day.</p>`:`<p><b>Give this game to the research.</b> Only your choices are saved, without a name. Models are trained on the games to find out which strategies work.</p><button type="button" class="btn" data-do="send" data-f="send">Save my game</button>`}</div>
<div class="g-start"><button type="button" class="g-b" data-do="copy" data-f="copy">Copy a link to this game</button><button type="button" class="g-b" data-do="film">Watch it from 1850</button><a class="g-b" href="game-lessons.html">What the games teach</a><button type="button" class="g-b" data-do="again">Play a new game</button></div></div>`;
}
// ---------- charts under the map
function charts(){
  const el=q(".g-charts"),log=g.S.log;if(!log.length){el.innerHTML="";return}
  el.innerHTML=`<figure class="g-ch" id="gc1"><figcaption>CO₂, million tonnes a year</figcaption></figure><figure class="g-ch" id="gc2"><figcaption>Power by source, TWh a year</figcaption></figure>`;
  const T=Array.from({length:N},(_,t)=>1850+10*t);
  columns(q("#gc1"),{x:T,you:log.map(l=>l.net),real:T.map((_,t)=>REAL(t)),unit:"Mt a year",f:mt});
  const S=[["Wood and straw",p=>p.wood],["Wind",p=>p.wind+p.sea],["Sun",p=>p.sun],["Water and hydrogen",p=>p.water+p.h2],["Gas",p=>p.gas],["Coal",p=>p.coal],["Oil",p=>p.oil]];
  stack(q("#gc2"),{x:T,names:S.map(s=>s[0]),rows:g.power.map(p=>S.map(x=>x[1](p))),unit:"TWh",f:x=>sig(x,2)});
  if(g.phase==="end")beside(el);
}
// the choices of the finished game beside those of the best game of the computer players (or, for that game itself, beside the real Denmark)
async function beside(el){
  const T=g.turns.slice(),n0=T.findIndex(x=>x[0]!=="~"),late=n0>=17;let F,Z,J;
  try{[F,Z,J]=await Promise.all([import("./shares.js"),import("./strips.js"),fetch("assets/data/game-lessons.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})])}catch{return}
  if(g.phase!=="end"||g.turns.join()!==T.join()||el.querySelector(".g-cmp"))return;
  const top=(late&&J.late||J.full).best,same=top.g===T.join("."),a=F.decades(s=>C.decodeTurn(s,T[s.t])),b=same?J.real.strip:top.strip,A1=n0<0?"The real Denmark":g.shown?"This game":"Your Denmark",B1=same?"The real Denmark":`Best game from ${late&&J.late?2020:1850}`,L=same?[]:Z.ahead(a,b,Math.max(0,n0)).slice(0,4);
  const f=document.createElement("figure");f.className="g-ch g-cmp";f.innerHTML=`<figcaption>Choice by choice beside ${same?"the real Denmark":"the best game of the computer players"}</figcaption>${L.length?`<p>The best game was earlier here: ${L.map(x=>`${x.name.replace(/^(?!Power|CO)./,c=>c.toLowerCase())} ${x.there?`in the ${x.there}s`:`before ${1850+10*n0}`} (${n0<0?"Denmark":g.shown?"this game":"you"}: ${x.here?`${x.here}s`:"never"})`).join(", ")}. Counted is the decade in which a choice reaches half of its scale.</p>`:""}${Z.table(a,b,A1,B1)}<p>Share of the need, or of the power made. <a href="game-lessons.html">What the games teach</a></p>`;
  el.append(f);Z.notes(f);
}
function draw(){hud();map();panel();time()}
const say=x=>{q("#g-say").textContent=x};
// ---------- playing
function playTurn(P,helped){
  const was=g.S,text=C.encodeTurn(was,P,helped);g.turns.push(text);g.S=E.step(was,P);g.power.push(g.S.last.power);
  if(!g.watch||g.S.t===N)Store.keep(g.S.t<N?{g:g.turns.join(".")}:null);
  return was;
}
function animate(was){
  const st=q(".g-stage");if(calm())return;
  app.querySelectorAll(".g-town").forEach((b,a)=>{const d=Math.round(g.S.clock[a]-was.clock[a]);if(!d)return;const e=document.createElement("span");e.className="g-up"+(d<0?" dn":"");e.textContent=(d>0?"+":"−")+Math.abs(d)+" years";b.append(e);b.classList.toggle("pop",age(g.S,a)!==age(was,a));setTimeout(()=>{e.remove();b.classList.remove("pop")},1700)});
  st.classList.remove("flash");void st.offsetWidth;st.classList.add("flash");
}
function finish(){
  g.phase="end";g.at=-1;const r=E.result(g.S);if(!g.shown)Store.done({g:g.turns.join("."),deg:+r.deg.toFixed(3),stars:r.stars});
}
function play(){
  const was=playTurn(g.P,g.helped);g.at=-1;if(g.S.t>=N)finish();else g.phase="report";
  draw();charts();animate(was);const R=g.S.last;say(g.phase==="end"?"The game is over.":`${dec(R.t)} played. ${mt(R.co2.net)} million tonnes of CO₂ a year.`);
  q(".g-panel .g-body").scrollTop=0;if(innerWidth<1080)q(".g-stage").scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"});q('.g-panel [data-f="play"]')?.focus({preventScroll:true});
}
function next(){app.querySelectorAll(".g-up").forEach(e=>e.remove());g.phase="plan";fresh();calc();draw();q(".g-panel .g-body").scrollTop=0}
function begin(to,watch=false,script=null){
  clearTimeout(g.timer);Object.assign(g,{S:E.start(),turns:[],power:[],at:-1,tab:"homes",watch:0,sent:false,shown:false,script});
  if(watch){g.watch=1;history.replaceState(null,"",location.pathname);auto();return}
  while(g.S.t<to)playTurn(L.history(g.S),true);
  next();charts();
}
function auto(){
  if(!g.watch)return;const x=g.script&&g.script[g.S.t],was=playTurn(x!==null&&x!==undefined?C.decodeTurn(g.S,x):L.history(g.S),x?x[0]==="~":true);if(g.S.t>=N){g.watch=0;finish();g.shown=true;draw();charts();return}
  g.phase="report";draw();charts();animate(was);clearTimeout(g.timer);g.timer=setTimeout(auto,calm()?3200:2400);
}
function resume(text,show){
  const T=text.split(".");Object.assign(g,{S:E.start(),turns:[],power:[],at:-1,tab:"homes",watch:0,sent:false,shown:!!show});
  for(const x of T){const P=C.decodeTurn(g.S,x);g.turns.push(x);g.S=E.step(g.S,P);g.power.push(g.S.last.power)}
  if(g.S.t>=N){finish();draw()}else next();charts();
}
const DO={
  area:v=>{if(g.phase==="plan")pick(+v)},scope:v=>pick(+v),
  tab:v=>{g.tab=v;panel();const b=q(".g-panel .g-body"),up=q("#g-tabp").getBoundingClientRect().top-q(".g-tabs").getBoundingClientRect().bottom;if(up<0)getComputedStyle(b).overflowY==="visible"?scrollBy({top:up-6,behavior:"instant"}):b.scrollTop+=up-6},
  set:(v,b)=>change(P=>{for(const a of scope())P[b.dataset.k][a]=+v}),
  more:(v,b)=>change(P=>L.change(g.S,P,+b.dataset.k,scope(),stepOf(+b.dataset.k))),
  less:(v,b)=>change(P=>L.change(g.S,P,+b.dataset.k,scope(),-stepOf(+b.dataset.k))),
  cables:()=>change(P=>{const all=[...P.link].every(Boolean);P.link.fill(all?0:1)}),link:v=>change(P=>{P.link[+v]^=1}),
  pio:v=>change(P=>{P.pio=+v}),fill:v=>change(P=>{L.fill(g.S,P,[[K[v],1]],3)},true),mills:()=>change(P=>{L.mills(g.S,P)},true),
  real:()=>{change(P=>{Object.assign(P,L.history(g.S))},true);g.helped=true;panel()},reset:()=>change(P=>{Object.assign(P,E.plan(g.S))}),
  undo:()=>{const u=g.undo.pop();if(u){[g.P,g.helped]=u;calc();draw()}},
  play,next,start:v=>begin(+v),watch:()=>begin(0,true),film:()=>begin(0,true,g.turns.slice()),take:()=>{g.watch=0;clearTimeout(g.timer);Store.keep({g:g.turns.join(".")});next()},resume:()=>resume(Store.load().g),
  menu:()=>{g.phase="intro";g.at=-1;Object.assign(g,{S:E.start(),power:[],turns:[],shown:false});draw();charts()},
  again:()=>{history.replaceState(null,"",location.pathname);g.phase="intro";Object.assign(g,{S:E.start(),power:[],turns:[],shown:false});draw();charts()},
  async send(v,b){b.disabled=true;b.textContent="Saving";try{await Store.send(g.turns.join("."));g.sent=true;panel();say("Saved.")}catch(e){b.disabled=false;b.textContent="Try again";say("The game could not be saved. Please try again later.")}},
  async copy(v,b){const u=location.origin+location.pathname+"#g="+g.turns.join(".");try{await navigator.clipboard.writeText(u);b.textContent="Link copied"}catch(e){location.hash="g="+g.turns.join(".");b.textContent="The link is in the address bar"}}
};
app.addEventListener("click",e=>{const b=e.target.closest("[data-do]");if(!b||b.tagName==="SELECT"||b.disabled)return;const f=DO[b.dataset.do];if(b.dataset.do!=="take"&&b.dataset.do!=="area"&&g.watch){g.watch=0;clearTimeout(g.timer)}f(b.dataset.v,b)});
app.addEventListener("change",e=>{const b=e.target.closest("select[data-do]");if(b)DO[b.dataset.do](b.value,b)});
app.addEventListener("keydown",e=>{
  const t=e.target.closest('[role="tab"]'),r=e.target.closest('[role="radio"]'),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
  if(e.key==="Escape"&&g.at>=0&&g.phase==="plan"){pick(-1);return}if(!d||!(t||r))return;e.preventDefault();
  if(t){const i=TABS.findIndex(x=>x[0]===g.tab),n=TABS[(i+d+TABS.length)%TABS.length][0];DO.tab(n);q(`[data-f="tab${n}"]`).focus()}else{const l=[...r.parentElement.children];l[(l.indexOf(r)+d+l.length)%l.length].focus()}
});
addEventListener("themechange",()=>{base();panel()});matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{base();panel()});
// ---------- start
let h=E.start();g.path=[];g.degs=[];while(h.t<N){h=E.step(h,L.history(h));g.path.push(h.last.co2.net);g.degs.push(h.deg)}g.real=h.deg;g.power=[];
build();const m=/^#g=([A-Za-z0-9_.~-]+)$/.exec(location.hash);
if(m)try{resume(m[1],true)}catch(e){console.warn(e);draw()}else draw();
app.classList.add("ready");
