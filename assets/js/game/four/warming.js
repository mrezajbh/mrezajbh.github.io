// The main game: the warming. The thermometer opens this window: how warm the Earth of this Denmark is year by year, beside the choices of the real Denmark and the limit of the game, which orders save the most gas for their money,
// where the gases come from, and what the limit means. From here the Earth of this Denmark opens (../earth.js, 500 calculated Earths), and the sea rises on the living map (../sea.js). Nothing here changes the game.
// The module and what it needs arrive when the window opens for the first time.
import * as E from "../engine.js";
import {history,LASTREAL} from "../policy.js";
import {GAS} from "../names.js";
import {sig,esc} from "../fmt.js";
import * as M from "../earth.js";
import {openSea} from "../sea.js";
import {ic} from "../icons.js";
import * as V from "./advice.js";
import * as Y from "./say.js";
import {pic,eur,deg,per,pace} from "./hud.js";
const TEN=Array.from({length:E.N+1},(_,i)=>1850+10*i),IPCC="https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/";
// the choices of the real Denmark until the 2020s, and then on as today (policy.js), in the same engine and the same world: how warm the Earth would be at the end of each decade, and the gases of each person in it.
// Some decades at a time, so that the page goes on answering
const REAL={};
export const real=(w=0)=>REAL[w]=REAL[w]||(async()=>{let s=E.start(w),t=performance.now();const R={deg:[0],net:[]};while(s.t<E.N){s=E.step(s,history(s));R.deg.push(s.deg);R.net.push(s.last.co2.net/s.last.pop);if(performance.now()-t>40){await new Promise(r=>setTimeout(r));t=performance.now()}}return R})();
// the value of a row of decades in a year, and the year in which it goes over a value (0: never)
export const at=(D,y)=>{const x=Math.max(0,Math.min(D.length-1,(y-1850)/10)),i=Math.min(D.length-2,Math.floor(x));return D[i]+(D[i+1]-D[i])*(x-i)};
export function passes(D,v){for(let i=1;i<D.length;i++)if(D[i]>=v)return Math.floor(1850+10*(i-1+(v-D[i-1])/(D[i]-D[i-1])));return 0}
// the orders that save the most gas for their money: one of a kind, first those that the company can pay for. The first look is an estimate; of each kind the two best are then counted by the engine, and its numbers decide and are shown
const kind=p=>p.k+(p.k==="n"?p.v:""),rank=(a,b)=>b.ok-a.ok||b.v-a.v;
export function savers(L,n=3){
  const got={},out=[],l=[];for(const o of V.all(L,0)){const m=L.may(0,o.p,o.a);if(!m.ok&&m.why!=="money")continue;const w=V.weigh(L,o.p,o.a,0,true).o.find(x=>x[0]==="co2");if(w&&w[1]<-.005)l.push({p:o.p,a:o.a,m,ok:m.ok,v:-w[1]/Math.max(.05,m.cost)})}
  for(const o of l.sort(rank)){const k=kind(o.p);if((got[k]=(got[k]||0)+1)>2)continue;const g=-V.gas(L,o.p,o.a,o.m);if(g>.005)out.push({p:o.p,a:o.a,co2:g,cost:o.m.cost,ok:o.ok,v:g/Math.max(.05,o.m.cost)})}
  const one=new Set;return out.sort(rank).filter(o=>!one.has(kind(o.p))&&one.add(kind(o.p))).slice(0,n);
}
// ---------- two lines over two hundred years, and the limit. H: the rows of the running game, now: [year, warming], R: the real Denmark when it is there
const W=340,HI=200,X0=24,X1=334,Y0=12,Y1=176,px=y=>X0+(X1-X0)*(y-1850)/200;
function plot(H,now,lim,R){
  const top=Math.max(3.7,now[1]*1.06),py=v=>Y1-(Y1-Y0)*v/top,P=l=>l.map(([y,v])=>`${px(y).toFixed(1)},${py(v).toFixed(1)}`).join(" "),mine=H.filter(r=>r.y<now[0]).map(r=>[r.y,r.deg]).concat([now]),all=R&&R.deg.map((v,i)=>[1850+10*i,v]);
  return`<svg class="m4-ch m4-wp" viewBox="0 0 ${W} ${HI}" role="img" tabindex="0" aria-label="The warming since 1850. The table below holds the values.">${[1,2,3].map(v=>`<line x1="${X0}" x2="${X1}" y1="${py(v)}" y2="${py(v)}" class="gr"/><text x="${X0-6}" y="${py(v)+4}" text-anchor="end">${v}</text>`).join("")}<line x1="${X0}" x2="${X1}" y1="${Y1}" y2="${Y1}" class="gr"/><text x="${X0-6}" y="${Y1+4}" text-anchor="end">0</text>${[1850,1900,1950,2000,2050].map(t=>`<text x="${px(t)}" y="${HI-6}" text-anchor="${t===1850?"start":t===2050?"end":"middle"}">${t}</text>`).join("")}<line x1="${X0}" x2="${X1}" y1="${py(lim)}" y2="${py(lim)}" class="lim"/><text class="lt" x="${X0+4}" y="${py(lim)-5}">${lim} °C</text>${all?`<polyline class="re" points="${P(all.slice(0,LASTREAL+2))}"/><polyline class="re on" points="${P(all.slice(LASTREAL+1))}"/>`:""}<polyline class="my" points="${P(mine)}"/><circle class="my" r="4.5" cx="${px(now[0]).toFixed(1)}" cy="${py(now[1]).toFixed(1)}"/><g class="cu" hidden><line y1="${Y0}" y2="${Y1}"/><circle class="my" r="3.5"/><circle class="re" r="3.5"/></g></svg>`;
}
const EARTH="The Earth of this Denmark",LATER="After the 2020s its dotted line goes on as today.",key=`<ul class="m4-wk"><li><i class="my"></i>This Denmark</li><li><i class="re"></i>The choices of the real Denmark</li><li><i class="lim"></i>The limit</li></ul>`;
// the chart with its legend, the line below it that answers the finger, and its values as a table
export const chart=()=>`${key}<div class="m4-wc"></div><output class="m4-wo"></output>`;
export async function draw(box,X){
  const L=X.L,w=box.querySelector(".m4-wc"),out=box.querySelector(".m4-wo"),H=X.hist.map(r=>({y:r.y,deg:r.deg})),now=[L.year,L.deg],lim=L.Z.lim,mine=H.filter(r=>r.y<now[0]).concat([{y:now[0],deg:now[1]}]);let R=null,y=Math.floor(now[0]);if(!w)return null;
  const ours=y=>{if(y>now[0])return null;let a=mine[0],b=mine[mine.length-1];for(const r of mine){if(r.y<=y)a=r;if(r.y>=y){b=r;break}}return b.y>a.y?a.deg+(b.deg-a.deg)*(y-a.y)/(b.y-a.y):a.deg};
  const show=()=>{const a=ours(y),b=R&&at(R.deg,y);out.innerHTML=`<b>${y}</b>${a===null?"":`<span>this Denmark ${deg(a)}</span>`}${b===null?"":`<span>the real one ${deg(b)}</span>`}`;
    const g=w.querySelector(".cu");if(!g)return;const top=Math.max(3.7,now[1]*1.06),py=v=>Y1-(Y1-Y0)*v/top,[l,c,d]=g.children;g.hidden=false;l.setAttribute("x1",px(y));l.setAttribute("x2",px(y));for(const[e,v]of[[c,a],[d,b]]){e.style.display=v===null?"none":"";if(v!==null){e.setAttribute("cx",px(y));e.setAttribute("cy",py(v))}}};
  const put=()=>{w.innerHTML=plot(H,now,lim,R);const s=w.firstChild,find=e=>{const r=s.getBoundingClientRect();y=Math.round(Math.max(1850,Math.min(2050,1850+200*((e.clientX-r.left)*W/r.width-X0)/(X1-X0))));show()};let hold=false;
    s.addEventListener("pointerdown",e=>{hold=true;find(e)});s.addEventListener("pointermove",e=>{if(hold||e.pointerType==="mouse")find(e)});for(const t of["pointerup","pointercancel"])s.addEventListener(t,()=>hold=false);
    s.addEventListener("keydown",e=>{const d={ArrowRight:5,ArrowLeft:-5,PageUp:50,PageDown:-50}[e.key];if(d){e.preventDefault();y=Math.max(1850,Math.min(2050,y+d));show()}});show()};
  put();R=await real(L.S.world||0);if(!w.isConnected)return null;const f=document.activeElement===w.firstChild;put();if(f)w.firstChild.focus({preventScroll:true});
  const c=passes(R.deg,lim),s=box.querySelector("[data-real]"),t=box.querySelector("[data-rows]"),i=Math.min(E.N-1,L.t),p=box.querySelector("[data-folk]");
  if(s)s.textContent=`${c?`If the whole world had lived like the real Denmark, it would have crossed this limit in ${c}.`:"If the whole world lived like the real Denmark, it would stay below this limit until 2050."} ${LATER}`;
  if(p)p.textContent=` With the choices of the real Denmark it would be ${sig(R.net[i],2)}.`;
  if(t)t.innerHTML=`<table class="m4-wt"><thead><tr><th scope="col">Year</th><th scope="col">This Denmark</th><th scope="col">The real Denmark</th></tr></thead><tbody>${TEN.map((z,j)=>{const a=ours(z);return`<tr><th scope="row">${z}</th><td>${a===null?"":deg(a)}</td><td>${deg(R.deg[j])}</td></tr>`}).join("")}</tbody></table>`;
  return R;
}
// the gases of today by their sources, and what is taken out of the air again, in million tonnes a year
function rows(x){
  const l=Object.entries(x).filter(([k])=>k!=="net"&&GAS[k]),more=l.filter(([,v])=>v>.05).sort((a,b)=>b[1]-a[1]),less=l.filter(([,v])=>v<-.05).sort((a,b)=>a[1]-b[1]),top=Math.max(1e-9,...l.map(([,v])=>Math.abs(v))),few=more.slice(0,6),rest=more.slice(6).reduce((s,[,v])=>s+v,0);
  const li=(n,v,c="")=>`<li class="${c}" style="--w:${(Math.abs(v)/top).toFixed(3)}"><span>${n}</span><i></i><b>${v<0?"−":""}${sig(Math.abs(v),2)}</b></li>`;
  return`<ul class="m4-gs">${few.map(([k,v])=>li(esc(GAS[k]),v)).join("")}${rest>.05?li("Everything else",rest):""}${less.map(([k,v])=>li(esc(GAS[k]),v,"less")).join("")}</ul>`;
}
// what the limit means for the sea: the nearest of the warmings for which the IPCC gives the rise in 2,000 years
const rise=lim=>{const[d,a,b]=M.SEA.reduce((u,v)=>Math.abs(v[0]-lim)<Math.abs(u[0]-lim)?v:u);return`If the Earth stays ${d} °C warmer, the oceans rise by <b>${a} to ${b} metres</b> in 2,000 years <small class="src"><a href="${IPCC}" target="_blank" rel="noopener">IPCC 2021, chapter 9</a></small>`};
export function createWarming(X){
  const map=()=>!!X.stage.map&&!X.stage.map.flat;
  // what the window says: {title, body}
  function sheet(){
    const L=X.L,B=L.now(),lim=L.Z.lim,d=L.deg,over=L.t>=E.N||!!L.Z.over,y=over?0:pace(L),S=over||L.self?[]:savers(L),whole=X.air.length===L.t,sees=map();
    const soon=over?"":y?`At the pace of today that is in <b>${y}</b>.`:B.n.deg-L.S.deg>5e-4?"At the pace of today it stays below that until 2050.":"At the pace of today it gets no warmer.";
    return{title:"Warming",body:`<div class="bd"><div class="m4-wh${y?" hot":""}">${ic("heat",30)}<b>${deg(d)}</b><p>warmer, if the whole world lived like this Denmark. At ${lim} °C all four companies lose. ${soon}</p></div>${chart()}<p class="nt" data-real></p>
${S.length?`<h3>What saves the most CO₂ for its money</h3><p class="nt">In million tonnes of CO₂ a year, as things stand today. Tap one, and it goes into your hand.</p><ul class="ways m4-sv">${S.map(o=>`<li><button type="button" data-do="save" data-v="${V.keyOf(o.p)}@${o.a}" data-f="sv${V.keyOf(o.p)}">${pic(o.p)}<span><b>${esc(Y.nameOf(o.p))}</b>${o.p.k==="link"?"":`${esc(Y.AREA[o.a])} · `}${eur(o.cost)}${o.ok?"":`<small>${Y.WHY.money}</small>`}</span><em>−${sig(o.co2,2)}</em></button></li>`).join("")}</ul>`:""}
<h3>Where today's greenhouse gases come from</h3><p>In million tonnes of CO₂ a year, other gases counted as CO₂. For each person ${sig(B.R.co2.net/B.R.pop,2)} tonnes.<span data-folk></span></p>${rows(B.R.co2)}
<h3>What the limit means</h3><p>${rise(lim)}</p><div class="m4-wb">${whole?`<button type="button" class="m4-b" data-do="earth" data-f="earth">${EARTH}</button>`:""}${sees?`<button type="button" class="m4-b${whole?" alt":""}" data-do="sea" data-f="sea">Let the sea rise on the map</button>`:""}</div>${whole?"":`<p class="nt">This game began before the page kept the gases of each decade, so its Earth cannot be shown. A new game can show it.</p>`}
<details class="m4-tr"><summary>Table</summary><div data-rows></div></details></div>`};
  }
  // the window at the end of a game: the same chart, and the real Denmark at the end of it
  async function last(box){if(!box)return;box.innerHTML=`${chart()}<p class="nt" data-end></p>${X.air.length===X.L.t?`<p><button type="button" class="m4-b alt" data-do="earth" data-f="earth">${EARTH}</button></p>`:""}`;const L=X.L,R=await draw(box,X),e=box.querySelector("[data-end]");if(R&&e)e.textContent=`With the choices of the real Denmark it would be ${deg(at(R.deg,L.year))} warmer in ${Math.round(L.year)}. ${LATER}`}
  // the Earth of this Denmark (../earth.js): the gases of each finished decade, and from then on as today
  async function earth(){
    await Promise.all([M.load(),X.storm.dress()]);const L=X.L,done=L.t>=E.N,folk=done?X.air.slice():X.air.concat([per(L.now().R)]);
    return{body:M.page("it","",map(),{head:false,coast:false,rest:done?"":` The years after ${Math.floor(L.year)} go on like today.`,rule:"The thermometer of the game follows a shorter rule: 0.45 °C for each 1,000 billion tonnes of CO₂, the best estimate of the IPCC. It is quick enough to count while you play, and it decides when the limit is reached."}),
      begin(root){for(const b of root.querySelectorAll(".btn"))b.className="m4-b";X.stage.stop(true);const m=M.begin(root,{folk,who:"it",calm:X.calm,src:`${X.up}assets/img/game/globe`,sea:(d,m)=>X.sea(d,{m,words:"this Earth"},"earth"),coast(){}});return()=>{m.gone();X.stage.stop(false)}}};
  }
  // the sea on the living map (../sea.js). Answers what is open there
  async function sea(d,own,back){
    await X.storm.dress();X.app.classList.add("insea");X.stage.stop(false);
    const S=openSea({app:X.app,stage:X.stage,calm:X.calm,deg:d,tide:own,say:X.say,pad:({r,b})=>X.stage.pad({l:0,r,t:16,b},true),see:l=>l?X.stage.frame(l):X.stage.home(),back(){X.app.classList.remove("insea");on=false;back()}});let on=true;
    S.pad();X.stage.home();setTimeout(()=>on&&S.first(),X.calm()?0:700);return S;
  }
  return{sheet,draw:box=>draw(box,X),last,earth,sea};
}
