// The Earth of your Denmark: what the whole Earth would do if all people had lived like the Danes of a game. The gases of each decade, for each person, times the people of the world go through the
// climate model FaIR (climate.js), once with each of its 500 sets of parameters. After 2050 the player decides what the world does.
import {G} from "./data.js";
import * as E from "./engine.js";
import {join,split,replay,encodeTurn} from "./code.js";
import {history} from "./policy.js";
import * as C from "./climate.js";
import {globe} from "./globe.js";
import {RISE,rise} from "./storms.js";
const START=1850,OVER=2050,LAST=2100,SPAN=LAST-START+1,TEN=OVER-START,YEARS=Array.from({length:SPAN},(_,i)=>START+i),q3=[.05,.5,.95];
// the futures of the world's scientists (van Vuuren et al. 2026), from the lowest to the highest warming in 2100; the data file holds their numbers
const FUTURE={VL:["Very low","as low as it still can get"],LN:["Low to negative","too much first, then CO₂ is taken out of the air"],L:["Low","likely below 2 °C"],ML:["Medium to low","the cuts come late"],HL:["High to low","much until the middle of the century, then deep cuts"],M:["Medium","the policies of 2025 go on"],H:["High","climate policies are taken back"]};
// how much the oceans rise in 2,000 years when the Earth stays that much warmer (IPCC 2021, SPM B.5.4 and chapter 9), in metres
export const SEA=[[1.5,2,3],[2,2,6],[3,4,10],[4,12,16],[5,19,22]];
const BACK=-10;                                                                                    // billion t of CO2 a year out of the air: 5 through plants with capture and 5 from the air (Fuss et al. 2018), as in the rules of the game
let D=null,S=null,base=null,left=null;
export const load=async()=>{
  if(S)return;const r=await fetch(new URL("../../data/game-climate.json",import.meta.url));if(!r.ok)throw new Error(r.status);D=await r.json();S=C.unpack(D);
  // the same start for every game: 1750 to 1849 as it really was. The warming is counted from the mean of 1850 to 1900 of the real world
  const B=D.before,n=B.co2.length,cut=(a,b)=>({co2:B.co2.slice(a,b),ch4:B.ch4.slice(a,b),n2o:B.n2o.slice(a,b),f:Array(b-a).fill(0),air:D.air.slice(a,b)}),e0=cut(0,100),e1=cut(100,n);
  left=S.map(p=>C.run(p,e0).end);base=S.map((p,i)=>{const t=C.run(p,e1,left[i]).t;let m=0;for(const x of t)m+=x;return m/t.length});
};
export const real=()=>D.real,futures=()=>D.scen;
// the gases of the decades of a game, for each person: tonnes of CO2, kilograms of methane, nitrous oxide, and fluorinated gases as CO2. A game that has just begun lives like the real Danes of the 1850s
export function folk(text){
  const L=[],add=s=>{const x=s.last.gases,p=s.last.pop;L.push({co2:x.co2/p,ch4:x.ch4/p,n2o:x.n2o/p,f:x.fgas/p})},w=split(text);
  if(!text||w.turns.length===1&&!w.turns[0]){const s=E.start(0);add(E.step(s,history(s)))}else replay(text,add);return L;
}
// the real choices of Denmark until 2024, and then on as today
export function danes(){let s=E.start(0);const T=[];while(s.t<E.N){const P=history(s);T.push(encodeTurn(s,P));s=E.step(s,P)}return join(T)}
const world=(x,t)=>{const k=G.world[t]/1000;return{co2:x.co2*k,ch4:x.ch4*k,n2o:x.n2o*k,f:x.f*k*1000}};       // billion t of CO2, million t of methane and nitrous oxide, million t of fluorinated gases as CO2
const airOf=y=>D.air[Math.min(y-1750,D.air.length-1)];
// all sets through the years of the game; decades that are not played yet go on like the last one
export function past(L){
  const e={co2:[],ch4:[],n2o:[],f:[],air:[]};for(let y=START;y<OVER;y++){const t=Math.floor((y-START)/10),x=world(L[Math.min(t,L.length-1)],t);for(const k in x)e[k].push(x[k]);e.air.push(airOf(y))}
  return{e,runs:S.map((p,i)=>C.run(p,e,left[i])),last:world(L[L.length-1],E.N-1)};
}
// 2050 to 2100. a = {co2: billion t a year, rest: share of the other gases of the 2040s that is left}
export function after(P,a){
  const n=SPAN-TEN,fill=v=>Array(n).fill(v),e={co2:fill(a.co2),ch4:fill(a.rest*P.last.ch4),n2o:fill(a.rest*P.last.n2o),f:fill(a.rest*P.last.f),air:Array.from({length:n},(_,i)=>airOf(OVER+i))};
  return{e,runs:S.map((p,i)=>C.run(p,e,P.runs[i].end))};
}
// low, middle and high of 100 calculated Earths (5, 50, 95) for each year
const range=(runs,key,off)=>{const n=runs[0][key].length,out=q3.map(()=>new Float32Array(n)),v=new Float64Array(runs.length);for(let y=0;y<n;y++){for(let i=0;i<v.length;i++)v[i]=runs[i][key][y]-(off?off[i]:0);v.sort();q3.forEach((q,j)=>{const k=(v.length-1)*q,i=Math.floor(k);out[j][y]=v[i]+(v[Math.min(i+1,v.length-1)]-v[i])*(k-i)})}return out};
const glue=(a,b)=>a.map((x,j)=>{const o=new Float32Array(SPAN);o.set(x);o.set(b[j],TEN);return o});
export const bands=P=>({t:range(P.runs,"t",base),ppm:range(P.runs,"ppm"),ch4:range(P.runs,"ch4")});
export const whole=(b,B)=>({t:glue(b.t,B.t),ppm:glue(b.ppm,B.ppm),ch4:glue(b.ch4,B.ch4)});
export const ends=A=>A.runs.map((r,i)=>r.t[r.t.length-1]-base[i]);
// ---------- colours of the warming: blue below the time before 1900, pale at zero, then yellow, orange, red and dark red
const RAMP=[[-1,[74,137,190]],[-.4,[139,187,217]],[0,[226,236,240]],[.5,[250,226,176]],[1,[249,190,107]],[1.5,[241,143,62]],[2,[223,92,45]],[3,[172,38,38]],[4,[116,16,36]],[6,[52,6,20]]];
export function shade(t){const x=Math.max(-1,Math.min(6,t));let i=0;while(i<RAMP.length-2&&x>RAMP[i+1][0])i++;const[a,p]=RAMP[i],[b,r]=RAMP[i+1],k=(x-a)/(b-a);return p.map((v,j)=>Math.round(v+(r[j]-v)*k))}
const deg=(x,d=1)=>(Math.abs(x)<.5/10**d?0:x).toFixed(d).replace("-","−"),num=(x,d=0)=>(Math.abs(x)<.5/10**d?0:x).toLocaleString("en-US",{maximumFractionDigits:d,minimumFractionDigits:d}).replace("-","−");
// how many of the calculated Earths stay below a limit, as whole sentences
const stays=(k,n)=>k===n?`All ${n} calculated Earths stay below 1.5 °C in 2100`:k?`${k} of ${n} calculated Earths stay below 1.5 °C in 2100`:`None of ${n} calculated Earths stay below 1.5 °C in 2100`,below2=(k,n)=>k===n?`, all ${n} below 2 °C`:k?`, ${k} of ${n} below 2 °C`:`, none of ${n} below 2 °C`;
const NS="http://www.w3.org/2000/svg",el=(t,a={},...k)=>{const x=document.createElementNS(NS,t);for(const n in a)x.setAttribute(n,a[n]);x.append(...k);return x};
const A=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
// ---------- the window
const SHOW={t:{n:"Warming",u:"°C",d:1,cap:"Warming of the Earth above 1850 to 1900, °C"},ppm:{n:"CO₂ in the air",u:"ppm",d:0,cap:"CO₂ in the air, parts of a million"},ch4:{n:"Methane in the air",u:"ppb",d:0,cap:"Methane in the air, parts of a billion"}};
// who: "you" (a game in this browser), "it" (a game that is looked at), "real" (nobody plays: the real choices of Denmark)
const WHO={you:["The Earth of your Denmark","What if everybody on Earth had lived like your Danes?","Your Earth"],it:["The Earth of this Denmark","What if everybody on Earth had lived like the Danes of this game?","This Earth"],real:["The Earth of the Danes","What if everybody on Earth had lived like the real Danes, and went on like today?","This Earth"]};
// text: the game whose Earth is shown ("" = the real Danes); sea: the map can show the sea. x is for the main game (four/warming.js): {head: false when the window has a heading of its own, rest: a sentence about the years to come, rule: what
// the shorter rule decides there, coast: false when no storm is played from here}
export const page=(who,text,sea,x={})=>{const done=who==="real"||!text?0:split(text).turns.filter(Boolean).length;return`<div class="er">
${x.head===false?"":`<h2 tabindex="-1" data-f="head">${WHO[who][0]}</h2>`}<p class="er-q">${WHO[who][1]}${x.rest!==undefined?x.rest:done<E.N&&who!=="real"?done?` The years after ${START+10*done} go on like the ${START+10*done-10}s.`:" You have not finished ten years yet: until then they live like the real Danes of the 1850s.":""}</p>
<div class="er-sc"><canvas class="er-st" width="${SPAN}" height="1" aria-hidden="true"></canvas><i class="er-dk"></i><canvas class="er-gl" role="img" aria-label="The Earth. The light around it has the colour of its warming."></canvas><b class="er-yr" aria-hidden="true"></b></div>
<label class="er-ti"><span class="vh">Year</span><input type="range" min="${START}" max="${LAST}" value="${LAST}" data-f="year"></label>
<ul class="er-rd" aria-live="off"><li><small>Warmer by</small><b data-k="t"></b><i data-k="tr"></i></li><li><small>CO₂ in the air</small><b data-k="p"></b><i data-k="pr"></i></li><li><small>The real Earth</small><b data-k="r"></b><i data-k="rr"></i></li></ul>
<section class="er-af"><h3>After 2050 you decide for the whole world</h3><div class="er-ch3" role="group" aria-label="What the world does after 2050"><button type="button" data-er="on">Goes on</button><button type="button" data-er="stop">Stops at once</button><button type="button" data-er="back">Takes CO₂ back</button></div>
<label class="er-sl"><span>CO₂ of the world</span><output data-k="co2"></output><input type="range" step="1" data-f="co2" data-er="co2"></label><label class="er-sl"><span>Methane and the other gases</span><output data-k="rest"></output><input type="range" min="0" max="100" step="5" data-f="rest" data-er="rest"></label>
<p class="er-end" role="status"></p></section>
<figure class="er-fg"><div class="er-tb" role="group" aria-label="What the chart shows">${Object.keys(SHOW).map(k=>`<button type="button" data-er="show" data-v="${k}" aria-pressed="${k==="t"}">${SHOW[k].n}</button>`).join("")}</div><figcaption></figcaption><ul class="er-key"><li><i class="a"></i>${WHO[who][2]}, middle of 500 calculated Earths</li><li><i class="b"></i>90 of 100 calculated Earths</li><li class="er-m"><i class="c"></i>The real Earth, measured</li></ul><div class="er-cv"></div></figure>
<section class="er-fu"><h3>Beside the seven futures of the scientists</h3><p>Seven stories of how the real world may go on, written for the next round of the large climate models. The bar holds 90 of 100 calculated Earths in the year 2100, the dot is the middle, the thin line 1.5 °C.</p><ol></ol></section>
<section class="er-se"><h3>And the sea?</h3><p class="er-s0"></p>${sea?`<div class="er-sb"><button type="button" class="btn pri" data-er="sea">Let the sea rise on the map</button>${x.coast===false?"":'<button type="button" class="btn" data-er="coast">Defend the coast on this sea</button>'}</div>`:""}</section>
<div class="er-mo"><details><summary>How it is computed</summary><div>
<p>The game counts the gases of each person in your Denmark, decade by decade. Here they are multiplied by the people of the world (1.3 billion in the 1850s, 9.4 billion in the 2040s) and put into FaIR, one of the simple climate models of climate science. Until 1849 the emissions are those of the real world.</p>
<p class="er-eq"><span>CO₂ lies in four pools. Each empties in its own time τ, which the factor α makes longer the more CO₂ the land and the sea have taken up and the warmer it is:</span><i>dR<sub>i</sub>/dt = a<sub>i</sub>E − R<sub>i</sub>/(α τ<sub>i</sub>)</i><span>The gases hold back heat F. The Earth has three layers, the top one of which we feel:</span><i>C<sub>1</sub> dT<sub>1</sub>/dt = F − κ<sub>1</sub>T<sub>1</sub> − κ<sub>2</sub>(T<sub>1</sub> − T<sub>2</sub>)</i></p>
<p>Nobody knows the parameters exactly. So each game runs 500 times, with 500 sets of parameters that all agree with what was measured. That gives the range.</p>
<p>${x.rule||"The number in the bar of the game is a shorter rule: 0.45 °C for each 1,000 billion tonnes of CO₂, the best estimate of the IPCC. It is quick enough to count while you play, and it stays the number of the stars and medals."}</p></div></details>
<details><summary>What is left out</summary><div><p>Soot and sulphur in the air, and other things that people change, cool the real Earth by about 0.3 °C today (Forster and others, 2026); the game does not count them, nor the sun and volcanoes. How long methane lives in the air also depends on exhaust gases: here as in the real world, and after 2025 as in 2025. The model has no ice sheets that tip over and no ocean currents that stop. After 2050 the change comes at once, which no real world could do.</p></div></details>
<details><summary>Table</summary><div class="er-tw"></div></details>
<details><summary>Sources</summary><div><ul>
<li>Model: ${A("https://doi.org/10.5194/gmd-14-3007-2021","Leach et al. 2021")}, ${A("https://doi.org/10.5194/gmd-13-3571-2020","Meinshausen et al. 2020")}, ${A("https://doi.org/10.1175/JCLI-D-19-0589.1","Cummins et al. 2020")}. The 500 sets: ${A("https://doi.org/10.5281/zenodo.23208444","fair calibration data 1.6.1")}, CC BY 4.0</li>
<li>Measured warming and CO₂: ${A("https://doi.org/10.5194/essd-18-3889-2026","Forster et al. 2026")}, data ${A("https://doi.org/10.5281/zenodo.20499280","CC BY 4.0")}</li>
<li>The seven futures: ${A("https://doi.org/10.5194/gmd-19-2627-2026","van Vuuren et al. 2026")}, computed with FaIR in ${A("https://doi.org/10.5281/zenodo.20713982","their data")}</li>
<li>When CO₂ stops, the warming stops: ${A("https://doi.org/10.5194/bg-17-2987-2020","MacDougall et al. 2020")}</li>
<li>The sea in 2100: ${A(RISE.s[1],RISE.s[0])}, for the mean warming of 2081 to 2100; between the warming levels of the table a straight line. The sea in 2,000 years: ${A("https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/","IPCC 2021, chapter 9")}</li>
<li>Picture of the Earth: Blue Marble, ${A("https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/","NASA Earth Observatory")}. Its clouds are drawn</li></ul></div></details></div></div>`;}
// o: {text, who, calm, sea, folk: the gases of each person in each decade, when the game is not a text (the main game)}
export function begin(root,o){
  const $=s=>root.querySelector(s),L=o.folk||folk(o.text),P=past(L),B0=bands(P),wasCo2=P.last.co2;
  let a={co2:wasCo2,rest:1},W=null,AF=null,tide=0,at=LAST,show="t",mode="on",busy=0,dead=false;
  const slide=$('[data-er="co2"]'),rest=$('[data-er="rest"]'),time=$(".er-ti input"),st=$(".er-st").getContext("2d"),glc=$(".er-gl");
  slide.min=Math.min(-30,Math.floor(wasCo2/10)*10);slide.max=Math.max(40,Math.ceil(wasCo2/10)*10);
  const g=globe(glc,{src:o.src,calm:o.calm});if(!g){glc.hidden=true;$(".er-sc").classList.add("still")}
  const word=()=>o.who==="real"||o.who==="it"?"this Earth":"your Earth",cap=s=>s[0].toUpperCase()+s.slice(1);
  function solve(){AF=after(P,a);W=whole(B0,{t:range(AF.runs,"t",base),ppm:range(AF.runs,"ppm"),ch4:range(AF.runs,"ch4")});stripes();chart();year(at);fate()}
  function stripes(){const im=st.createImageData(SPAN,1);for(let i=0;i<SPAN;i++){const c=shade(W.t[1][i]);im.data.set([...c,255],i*4)}st.putImageData(im,0,0)}
  function year(y){
    at=y;const i=y-START,t=q3.map((_,j)=>W.t[j][i]),R=D.real;time.value=y;time.setAttribute("aria-valuetext",`${y}: ${deg(t[1])} degrees, ${deg(t[0])} to ${deg(t[2])}`);
    const put=(k,h)=>{const e=$(`[data-k="${k}"]`);if(e.innerHTML!==h)e.innerHTML=h},r=R.warm[i];put("t",`${deg(t[1])} °C`);put("tr",`${deg(t[0])} to ${deg(t[2])} °C`);put("p",`${num(W.ppm[1][i])} ppm`);put("pr",R.ppm[i]?`really ${num(R.ppm[i])} ppm`:`${num(W.ppm[0][i])} to ${num(W.ppm[2][i])}`);
    put("r",r===undefined?"?":`${deg(r)} °C`);put("rr",r===undefined?"not measured yet":`measured in ${y}`);
    $(".er-yr").textContent=y;$(".er-dk").style.left=`${100*(i+1)/SPAN}%`;g&&g.tint(shade(t[1]).map(v=>(v/255)**1.6));mark();
  }
  // ---------- the chart: the finger on it moves the year
  let X=null,Y=null,svg=null,cur=null;
  function chart(){
    const box=$(".er-cv"),w=box.clientWidth,s=SHOW[show],h=Math.round(Math.max(190,Math.min(300,w*.5))),x0=34,x1=w-8,y0=h-22,y1=12,V=W[show],R=show==="t"?D.real.warm:show==="ppm"?D.real.ppm:null;if(w<120)return;
    let lo=Math.min(show==="t"?-.3:show==="ppm"?250:600,...V[0]),hi=Math.max(...V[2],...R||[]);const e=(hi-lo)/4,p=10**Math.floor(Math.log10(e)),step=[1,2,2.5,5,10].find(k=>k*p>=e*.999)*p;hi=Math.ceil(hi/step-1e-6)*step;
    X=y=>x0+(y-START)/(LAST-START)*(x1-x0);Y=v=>y0-(v-lo)/(hi-lo)*(y0-y1);const line=v=>"M"+Array.from(v,(x,i)=>`${X(START+i).toFixed(1)},${Y(x).toFixed(1)}`).join("L");
    svg=el("svg",{viewBox:`0 0 ${w} ${h}`,height:h,role:"img",tabindex:0,"aria-label":`${s.cap}. The table below holds the values.`});const gr=el("g",{class:"gr"});gr.append(el("rect",{class:"fu",x:X(OVER),y:y1,width:x1-X(OVER),height:y0-y1}));
    for(let v=Math.ceil(lo/step-1e-6)*step;v<=hi+step/2;v+=step)gr.append(el("line",{x1:x0,x2:x1,y1:Y(v),y2:Y(v)}),el("text",{x:x0-6,y:Y(v),dy:".32em","text-anchor":"end"},num(v,step<1?1:0)));
    for(const y of[1850,1900,1950,2000,2050,2100])gr.append(el("text",{x:X(y),y:h-5,"text-anchor":y===1850?"start":y===2100?"end":"middle"},String(y)));svg.append(gr);
    if(show==="t")for(const[v,d]of[[2,-5],[1.5,14]])if(v<hi)svg.append(el("line",{class:"go",x1:x0,x2:x1,y1:Y(v),y2:Y(v)}),el("text",{class:"gt",x:x0+4,y:Y(v)+d},`${v.toFixed(1)} °C`));
    svg.append(el("path",{class:"bd",d:line(V[2])+"L"+Array.from(V[0],(x,i)=>`${X(START+i).toFixed(1)},${Y(x).toFixed(1)}`).reverse().join("L")+"Z"}));if(R)svg.append(el("path",{class:"rl",d:line(R)}));svg.append(el("path",{class:"md",d:line(V[1])}));
    cur=el("g",{class:"cu"},el("line",{y1,y2:y0}),el("circle",{r:5}));svg.append(cur);box.replaceChildren(svg);$(".er-fg figcaption").textContent=s.cap;$(".er-key .er-m").hidden=!R;mark();
    const find=e=>{const r=svg.getBoundingClientRect();year(Math.max(START,Math.min(LAST,Math.round(START+((e.clientX-r.left)*w/r.width-x0)/(x1-x0)*(LAST-START)))))};let hold=false;
    svg.addEventListener("pointerdown",e=>{hold=true;find(e)});svg.addEventListener("pointermove",e=>{if(hold||e.pointerType==="mouse")find(e)});svg.addEventListener("pointerup",()=>hold=false);svg.addEventListener("pointercancel",()=>hold=false);
    svg.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1,PageUp:10,PageDown:-10}[e.key];if(d){e.preventDefault();year(Math.max(START,Math.min(LAST,at+d)))}});
  }
  function mark(){if(!cur||!W)return;const x=X(at),v=W[show][1][at-START];cur.firstChild.setAttribute("x1",x);cur.firstChild.setAttribute("x2",x);cur.lastChild.setAttribute("cx",x);cur.lastChild.setAttribute("cy",Y(v))}
  // ---------- what comes of it in 2100
  function fate(){
    const Z=ends(AF),n=S.length,t=q3.map((_,j)=>W.t[j][SPAN-1]),t50=W.t[1][TEN-1],cool=Z.filter(x=>x<1.5).length,two=Z.filter(x=>x<2).length,d=t[1]-t50;
    $('[data-k="co2"]').textContent=`${num(a.co2,Math.abs(a.co2)<9.5?1:0)} billion t a year`;$('[data-k="rest"]').textContent=a.rest?`${Math.round(a.rest*100)}% of the 2040s`:/*t*/"none";
    slide.setAttribute("aria-valuetext",`${num(a.co2,1)} billion tonnes a year`);rest.setAttribute("aria-valuetext",`${Math.round(a.rest*100)} percent of the 2040s`);
    $(".er-end").innerHTML=`<b>${deg(t[1])} °C in 2100</b><span>${d>.05?`${deg(d)} °C more than in 2050.`:d<-.05?`${deg(-d)} °C less than in 2050.`:"As warm as in 2050."} ${stays(cool,n)}${cool<n?below2(two,n):""}.${mode==="stop"?" Methane fades from the air within some decades, so the Earth cools a little. The warming by CO₂ stays: the sea takes up heat and CO₂ at about the same pace.":mode==="back"?" Methane fades within some decades, and the CO₂ that is taken out cools the Earth slowly.":""}</span>`;
    root.querySelectorAll(".er-ch3 button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.er===mode));
    // the seven futures, with this Earth at its place among them
    const F=D.scen.map(x=>({n:FUTURE[x.id][0],w:FUTURE[x.id][1],v:x.end})).concat({me:1,n:cap(word()),w:mode==="on"?"goes on as in the 2040s":mode==="stop"?"stops at once in 2050":mode==="back"?"takes CO₂ back from 2050 on":"as you decide after 2050",v:t}).sort((x,y)=>x.v[1]-y.v[1]),hi=Math.max(5,Math.ceil(Math.max(...F.map(x=>x.v[2])))),lo=Math.min(0,Math.floor(Math.min(...F.map(x=>x.v[0])))),X=v=>100*(v-lo)/(hi-lo);
    $(".er-fu ol").innerHTML=F.map(x=>`<li${x.me?' class="me"':""}><b>${x.n}</b><small>${x.w}</small><span class="er-rg" style="--a:${X(x.v[0]).toFixed(1)}%;--b:${(100-X(x.v[2])).toFixed(1)}%;--m:${X(x.v[1]).toFixed(1)}%"><i></i><u></u></span><em>${deg(x.v[1])} °C</em><span class="vh"> in 2100, ${deg(x.v[0])} to ${deg(x.v[2])}</span></li>`).join("");$(".er-fu ol").style.setProperty("--g",X(1.5).toFixed(1)+"%");
    // the sea in 2100 follows from the mean of 2081 to 2100 (IPCC 2021, table 9.10), the sea in 2,000 years from the warming that stays
    const s=t[1],near=SEA.filter(([d])=>Math.abs(d-s)<=.5).sort((x,y)=>Math.abs(x[0]-s)-Math.abs(y[0]-s))[0],late=W.t[1].slice(SPAN-20).reduce((x,y)=>x+y,0)/20,cm=rise(late).map(x=>Math.round(100*x));tide=cm[1]/100;
    $(".er-s0").innerHTML=`${late<1.45?`At the end of the century ${word()} is less than 1.5 °C warmer. For this the IPCC gives no number. At 1.5 °C the oceans stand <b>${cm[1]} cm</b> higher in 2100`:late>5.05?`At 5 °C the oceans stand <b>${cm[1]} cm</b> higher in 2100, and ${word()} is warmer still`:`In 2100 the oceans of ${word()} stand <b>${cm[1]} cm</b> higher`} than in 1995 to 2014, likely ${cm[0]} to ${cm[2]}. Then they go on for a long time: ${s<1.25?"at 1.5 °C by <b>2 to 3 metres</b> in 2,000 years":s>5.5?"at 5 °C by <b>19 to 22 metres</b> in 2,000 years":`if the Earth stays ${near[0]} °C warmer, by <b>${near[1]} to ${near[2]} metres</b> in 2,000 years`} (IPCC).`;
    const T=YEARS.filter(y=>y%10===0),e=y=>{const i=y-START;return i<TEN?[P.e.co2[i],P.e.ch4[i]]:[AF.e.co2[i-TEN],AF.e.ch4[i-TEN]]};
    $(".er-tw").innerHTML=`<table><thead><tr><th scope="col">Year</th><th scope="col">Warming, °C</th><th scope="col">5 to 95 of 100</th><th scope="col">Measured, °C</th><th scope="col">CO₂, ppm</th><th scope="col">Measured, ppm</th><th scope="col">Methane, ppb</th><th scope="col">CO₂ given off, billion t a year</th><th scope="col">Methane given off, million t a year</th></tr></thead><tbody>${T.map(y=>{const i=y-START,x=e(y),w=D.real.warm[i],p=D.real.ppm[i];return`<tr><th scope="row">${y}</th><td>${deg(W.t[1][i],2)}</td><td>${deg(W.t[0][i],2)} to ${deg(W.t[2][i],2)}</td><td>${w===undefined?"":deg(w,2)}</td><td>${num(W.ppm[1][i])}</td><td>${p===undefined?"":num(p)}</td><td>${num(W.ch4[1][i])}</td><td>${num(x[0],1)}</td><td>${num(x[1])}</td></tr>`}).join("")}</tbody></table>`;
  }
  const choose=(m)=>{mode=m;a=m==="on"?{co2:wasCo2,rest:1}:m==="stop"?{co2:0,rest:0}:{co2:Math.min(BACK,wasCo2),rest:0};slide.value=a.co2;rest.value=a.rest*100;solve()};
  const soon=()=>{if(busy)return;busy=requestAnimationFrame(()=>{busy=0;if(!dead)solve()})};
  const input=e=>{const t=e.target;if(t===time)year(+t.value);else if(t===slide||t===rest){mode="";a={co2:+slide.value,rest:+rest.value/100};soon()}};
  const click=e=>{const b=e.target.closest("[data-er]");if(!b||b.tagName!=="BUTTON")return;const k=b.dataset.er;if(k==="on"||k==="stop"||k==="back"){at=LAST;choose(k)}else if(k==="show"){show=b.dataset.v;root.querySelectorAll('[data-er="show"]').forEach(x=>x.setAttribute("aria-pressed",x===b));chart()}else if(k==="sea")o.sea(W.t[1][SPAN-1],tide);else if(k==="coast")o.coast(tide)};
  root.addEventListener("input",input);root.addEventListener("click",click);
  choose("on");let w0=$(".er-cv").clientWidth;const ro=new ResizeObserver(()=>{const w=$(".er-cv")?.clientWidth;if(w&&w!==w0){w0=w;chart();g&&g.draw()}});ro.observe($(".er-cv"));
  // the first look: the years run by once, from 1850 to 2100
  if(!o.calm()){const t0=performance.now();let own=true;const stop=()=>{own=false};root.addEventListener("pointerdown",stop,{once:true});root.addEventListener("keydown",stop,{once:true});year(START);const run=t=>{if(!own||dead)return;const k=Math.max(0,Math.min(1,(t-t0-350)/3600));year(START+Math.round(k*(LAST-START)));if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)}else year(LAST);
  return{gone(){dead=true;ro.disconnect();g&&g.gone();root.removeEventListener("input",input);root.removeEventListener("click",click)},get W(){return W},year,choose};
}
