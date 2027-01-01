import{$D,$P,$Z}from"../../i18n.js";// The main game: what stands above the map all the time. Year, clock, money, the race of the four, the warming, the player's crews, and short news.
import {ic,star} from "../icons.js";
import {face} from "../cast.js";
import {eur as eur0,size,sig,plus,esc,pct} from "../fmt.js";
import {KINDS} from "../engine.js";
import {WHO,RULE,AGES} from "../../../../../assets/js/game/four/rules.js";
import {MOMENTS} from "../moments.js";
import * as Y from "./say.js";
import * as GM from "./games.js";
// each company has a colour and a shape, the same as in One Denmark: nobody has to tell the four apart by colour alone
const SHAPE=['<circle cx="12" cy="12" r="9"/>','<path d="M12 3.4 21.2 19.6H2.8z" stroke-width="2.4" stroke-linejoin="round" stroke="currentColor"/>','<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="2.6"/>','<path d="M3.7 13.4C3.7 6.8 9 3.2 20.3 3.700 20.9 15 17.2 20.3 10.6 20.300c-1.5 0-2.9-.4-4-1.2L3.8 21.9 2.1 20.2l2.8-2.8c-.8-1.1-1.2-2.5-1.2-4z"/>'];
// the homes of a town as a strip in the colours of the companies; grey are those without one
export const strip=S=>{let w=0;const l=S.map((x,c)=>{const u=w;w+=x*100;return x>.005?`var(--c${c}) ${u.toFixed(0)}% ${w.toFixed(0)}%`:""}).filter(Boolean);return l.length?`linear-gradient(90deg,${l.join(",")},rgba(255,255,255,.2) ${w.toFixed(0)}%)`:"none"};
export const token=(c,s=14)=>`<svg class="m4-tk c${c}" viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor" aria-hidden="true">${$D(SHAPE[c])}</svg>`;
// the small picture of a moment of history (moments.js)
export const shot=k=>`<span class="m4-mz"><i class="lv-mz" style="--x:${k%7};--y:${Math.floor(k/7)}" aria-hidden="true"></i></span>`;
const SHEET={h:0,w:9,r:16,i:22,f:27};
// the picture of a piece
export const pic=(p,cls="")=>p.k==="n"?`<i class="g-tok k-${KINDS[p.v]} ${cls}" aria-hidden="true"></i>`:p.k==="land"?`<i class="lv-gm ${cls}" style="--i:${p.v}" aria-hidden="true"></i>`:p.k==="join"?`<i class="lv-t flag ${cls}" aria-hidden="true"></i>`:p.k==="woo"?`<i class="lv-t heart ${cls}" aria-hidden="true"></i>`:p.k==="dist"?`<i class="g-way ct-model ${cls}" style="--v:${p.v}" aria-hidden="true"></i>`:p.k==="link"?`<i class="g-way crw ${cls}" style="--x:2" aria-hidden="true"></i>`:`<i class="g-way ${cls}" style="--x:${(SHEET[p.k]+p.v)%8};--y:${SHEET[p.k]+p.v>>3}" aria-hidden="true"></i>`;
// the picture of a goal of a short game
export const FACE={rails:{k:"r",v:1},chests:{k:"land",v:4},grid:{k:"link"},askov:{k:"n",v:KINDS.indexOf("wind")},lamps:{k:"n",v:KINDS.indexOf("coal")},war:{k:"h",v:6},half:{k:"n",v:KINDS.indexOf("sea")},walls:{k:"i",v:2},ships:{k:"n",v:KINDS.indexOf("efuel")},clean:{k:"h",v:4}};
// a number and its unit stay on one line
const nb=s=>s.replace(/ /g,"\u00a0");export const eur=m=>nb(eur0(m)),sized=(k,g)=>nb(size(k,g)),deg=x=>nb(`${$D((x<.05?0:x).toFixed(x>.05&&x<1?2:1))} °C`);
// the gases of ten years for each person: tonnes of CO2, kilograms of methane and of nitrous oxide, tonnes of fluorinated gases counted as CO2 (for the Earth of this Denmark, warming.js)
export const per=R=>{const x=R.gases,p=R.pop;return{co2:x.co2/p,ch4:x.ch4/p,n2o:x.n2o/p,f:x.fgas/p}};
// the year in which the warming reaches the limit when everything goes on as today; 0 when it does not until 2050
export const pace=L=>{const r=L.now().n.deg-L.S.deg,y=L.t<20&&r>1e-5?L.year+10*(L.Z.lim-L.deg)/r:9999;return y<=2050?Math.max(Math.ceil(L.year),Math.ceil(y-1e-6)):0};
export function createHud(X){
  const top=document.createElement("header"),[news,said,crews]=["m4-news","m4-an","m4-crews"].map(c=>{const e=document.createElement("div");e.className=c;return e});top.className="m4-top";news.setAttribute("role","status");said.setAttribute("role","status");crews.setAttribute("role","group");crews.setAttribute("aria-label","Dine hold");
  top.innerHTML=$Z(`<div class="m4-bar"><button type="button" class="m4-ib" data-do="menu" data-f="menu" aria-label="Menu">${$D(ic("menu",22))}</button><div class="m4-yr"><b></b><i></i></div><div class="m4-ck" role="group" aria-label="Ur"></div><button type="button" class="m4-mo" data-do="books" data-f="books"></button></div><div class="m4-rw"><button type="button" class="m4-race" data-do="race" data-f="race"></button><button type="button" class="m4-th" data-do="warm" data-f="warm"></button></div>`);
  X.app.append($Z($D(top)),$Z($D(news)),$Z($D(said)));const q=s=>top.querySelector(s);let was={},queue=[],showing=null,timer=0,gone=0,since=0;
  const put=(s,h)=>{if(was[s]!==h){was[s]=h;q(s).innerHTML=$Z($D(h))}};
  function draw(){
    const L=X.L;if(!L)return;const p=L.co[0],x=p.acc||L.now().acc[0],y=Math.floor(L.year+1e-6),gain=p.acc?p.acc.gain+(p.acc.owners||0):x.gain,lim=L.Z.lim,d=L.deg;
    if(was.y!==y){was.y=y;q(".m4-yr b").textContent=$Z($D(y))}q(".m4-yr i").style.setProperty("--p",((L.year%10)/10).toFixed(3));
    put(".m4-ck",[[0,"pause","Stop uret"],[1,"1","Normal fart"],[2,"2","Dobbelt så hurtigt"],[4,"3","Fire gange så hurtigt"]].map(([v,n,t])=>`<button type="button" data-do="speed" data-v="${v}" data-f="sp${v}" aria-label="${t}" aria-pressed="${v===(X.run?X.speed:0)}">${v?`<span class="g-ar">${"▸".repeat(+n)}</span>`:'<span class="g-ps"></span>'}</button>`).join(""));
    const cr=L.credit(0),low=p.money<0;put(".m4-mo",`<b class="${low?"lo":""}">${$D(eur(p.money))}</b><span class="${gain<0?"lo":""}">${$D(plus(gain,eur))} om året</span>`);
    const T=L.co.map(z=>[z.c,z.points,L.now().acc[z.c].homes]),lead=Math.max(...T.map(z=>z[1]));
    put(".m4-race",`<span class="vh">Kapløbet: point og husstande</span>${T.map(([c,n,h])=>`<span class="ch c${c}${n===lead&&n>0?" first":""}">${$D(token(c,16))}<b>${$D(n)}</b><i style="--h:${h.toFixed(3)}"></i></span>`).join("")}`);
    // the thermometer: how warm it is, and the year of the limit when it lies ahead. It calls when that is near
    const at=pace(L),th=q(".m4-th"),cl=`m4-th${at&&at-L.year<=15?" hot":at||d>lim-.9?" warm":""}`;if(th.className!==cl)th.className=cl;th.style.setProperty("--w",Math.min(1,d/lim).toFixed(3));put(".m4-th",`${$D(ic("heat",16))}<span><span class="vh">Opvarmning</span> <b>${$D(deg(d))}</b>${at?`<i>grænse i ${$D(at)}</i>`:""}</span>`);
    drawCrews();
  }
  // the two goals of a short game (games.js), as rings at the end of the row of crews
  const goals=()=>{const L=X.L,w=X.letters?X.letters.ring():"",on=L.Z.game&&L.Z.game.on;return on||w?`<span class="gs">${$D(w)}${!on?"":GM.far(L).map(([k,v,n,y])=>`<button type="button" class="cr gl${y?" got":""}" data-do="race" data-f="go-${k}" style="--p:${y?1:Math.max(0,Math.min(.98,v/n)).toFixed(2)}" aria-label="${esc(`${Y.STAR[k][0]}. ${y?"Du har denne stjerne.":Y.stand(k,v,n)}`)}">${$D(pic(FACE[k]))}${y?$D(star(1)):""}</button>`).join("")}</span>`:""};
  // what calls the player stands first in the row, where no crew and no goal covers it: a moment, a machine. Then the crews: what each one does, and how far it is
  function drawCrews(){
    const L=X.L,p=L.co[0],now=L.year,wait=p.orders.reduce((n,o)=>n+o.jobs.filter(j=>j.state==="wait").length,0),call=(X.shop?X.shop.ring():"")+L.Z.mom.open.filter(x=>p.on[x.a]).map(x=>`<button type="button" class="cr mom" data-do="moment" data-v="${x.k}" data-f="mo${x.k}" style="--p:${Math.max(0,(x.till-now)/RULE.moment.years).toFixed(2)}" aria-label="${esc(`${Y.SHORT[x.a]}: ${MOMENTS[x.k].t}`)}">${$D(shot(x.k))}</button>`).join(""),h=`${(call)+(p.crews.map(w=>{const j=w.job,f=w.state==="idle"?0:Math.min(1,Math.max(0,(now-w.t0)/Math.max(1e-6,w.t1-w.t0)));
      return w.state==="idle"?`<button type="button" class="cr idle" data-do="idle" data-f="cr${w.id}" aria-label="Et hold venter i ${$D(esc(Y.AREA[w.at]))}">${$D(ic("crew",22))}</button>`:`<button type="button" class="cr ${w.state}" data-do="job" data-v="${j.id}" data-f="cr${w.id}" style="--p:${f.toFixed(2)}" aria-label="${w.state==="go"?`På vej til ${$D(esc(Y.AREA[j.a]))}: ${$D(esc(Y.nameOf(j.p)))}`:`I arbejde i ${$D(esc(Y.AREA[j.a]))}: ${$D(esc(Y.nameOf(j.p)))}`}">${$D(pic(j.p))}</button>`}).join(""))+(wait?`<button type="button" class="cr q" data-do="queue" data-f="queue" aria-label="${$P(wait,"# ordre venter|# ordrer venter")}">+${$D(wait)}</button>`:"")}<button type="button" class="cr h" data-do="hire" data-f="hire" aria-label="Lej et ekstra hold">${$D(ic("plus",18))}</button>${$D(goals())}`;
    const shape=h.replace(/--p:[\d.]+/g,"").replace(/(data-f="go-[^>]*)aria-label="[^"]*"/g,"$1");if(was.c!==shape){was.c=shape;const m=(call.match(/<button/g)||[]).length;if(m>(was.n||0))crews.scrollLeft=0;was.n=m;const f=crews.contains(document.activeElement)?document.activeElement.dataset.f:null;crews.innerHTML=$Z($D(h));if(f)crews.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true})}
    else{for(const x of L.Z.mom.open){const b=crews.querySelector(`[data-f="mo${x.k}"]`);if(b)b.style.setProperty("--p",Math.max(0,(x.till-now)/RULE.moment.years).toFixed(2))}const mc=X.shop&&X.shop.open(),mb=mc&&crews.querySelector('[data-f="mach"]');if(mb)mb.style.setProperty("--p",X.shop.left(mc).toFixed(2));for(const[k,v,n,y]of L.Z.game?GM.far(L):[]){const b=crews.querySelector(`[data-f="go-${k}"]`);if(b)b.style.setProperty("--p",y?1:Math.max(0,Math.min(.98,v/n)).toFixed(2))}p.crews.forEach(w=>{const b=w.state!=="idle"&&crews.querySelector(`[data-f="cr${w.id}"]`);if(b)b.style.setProperty("--p",Math.min(1,Math.max(0,(now-w.t0)/Math.max(1e-6,w.t1-w.t0))).toFixed(2))})}
  }
  // short news below the bar, one after the other. o: {who: a company, a: a town to fly to, big: stays longer, stay: until the next one comes, soon: comes before the others, because it runs out}
  const box=(html,o,tap)=>{const c=o.who;return`<button type="button" class="m4-ns${c!==undefined?` c${c}`:""}" data-do="${o.act?o.act[0]:tap}"${o.act?` data-v="${o.act[1]}"`:o.a>=0?` data-v="${o.a}"`:""} data-f="${tap}">${$D(o.pic)||(c>0?$D(face(WHO[c],o.mood||"calm")):(c===0?$D(face("you",o.mood||"glad")):""))}<span>${$D(html)}</span></button>`},read=html=>Math.min(8000,Math.max(2600,1300+52*html.replace(/<[^>]*>/g,"").length));
  // a message stands as long as it takes to read it, and longer while no other one waits
  function tell(html,o={}){
    if(o.undo||o.now)return answer(html,o);
    if(queue.length>3)queue=queue.filter(x=>x.o.big||x.o.soon);const at=o.soon?queue.findIndex(x=>!x.o.soon):-1;queue.splice(at<0?queue.length:at,0,{html,o});if(!showing||showing.o.stay)next();else if(queue.length===1){clearTimeout(timer);timer=setTimeout(next,Math.max(0,read(showing.html)-(performance.now()-since)))}
  }
  function next(){
    clearTimeout(timer);showing=queue.shift();since=performance.now();if(!showing){news.classList.remove("on");timer=setTimeout(()=>{if(!showing)news.innerHTML=""},300);return}const{html,o}=showing;
    news.innerHTML=$Z($D(box(html,o,"news")));news.classList.add("on");if(!o.stay||queue.length)timer=setTimeout(next,read(html)+(queue.length?0:o.big?2600:1000));
  }
  // what answers the player's own action has its place above the crews and does not wait behind the news (now): an order comes with the button that takes it back (undo), and ends what the first steps were asking for
  function answer(html,o){
    clearTimeout(gone);if(o.undo&&showing&&showing.o.stay)next();said.innerHTML=$Z(box(html,o,"heard")+(o.undo?`<button type="button" class="m4-un" data-do="drop" data-v="${o.undo}" data-f="undo">Fortryd</button>`:""));said.classList.add("on");gone=setTimeout(quiet,read(html)+(o.big?2600:1000));
  }
  function quiet(){clearTimeout(gone);said.classList.remove("on");gone=setTimeout(()=>{said.innerHTML=""},300)}
  return{top,news,said,crews,draw,tell,next,quiet,hush(){queue=[];showing=null;clearTimeout(timer);news.classList.remove("on");news.innerHTML="";quiet()},fresh(){was={}},get height(){return top.getBoundingClientRect().bottom}};
}
/* made by a program from /assets/js/game/four/hud.js, sha256 17a9822fd0f1884a */
