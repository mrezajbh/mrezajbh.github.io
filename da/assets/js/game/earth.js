import{$D,$P,$Z}from"../i18n.js";// The Earth of your Denmark: what the whole Earth would do if all people had lived like the Danes of a game. The gases of each decade, for each person, times the people of the world go through the
// climate model FaIR (climate.js), once with each of its 500 sets of parameters. After 2050 the player decides what the world does.
import {G} from "./data.js";
import * as E from "./engine.js";
import {join,split,replay,encodeTurn} from "./code.js";
import {history} from "./policy.js";
import * as C from "../../../../assets/js/game/climate.js";
import {globe} from "../../../../assets/js/game/globe.js";
import {RISE,rise} from "./storms.js";
const START=1850,OVER=2050,LAST=2100,SPAN=LAST-START+1,TEN=OVER-START,YEARS=Array.from({length:SPAN},(_,i)=>START+i),q3=[.05,.5,.95];
// the futures of the world's scientists (van Vuuren et al. 2026), from the lowest to the highest warming in 2100; the data file holds their numbers
const FUTURE={VL:["Meget lav","så lav, som den stadig kan blive"],LN:["Lav til negativ","først for meget, derefter tages CO₂ ud af luften"],L:["Lav","sandsynligvis under 2 °C"],ML:["Middel til lav","nedskæringerne kommer sent"],HL:["Høj til lav","meget indtil midten af århundredet, derefter dybe nedskæringer"],M:["Middel","politikken fra 2025 fortsætter"],H:["Høj","klimapolitikken rulles tilbage"]};
// how much the oceans rise in 2,000 years when the Earth stays that much warmer (IPCC 2021, SPM B.5.4 and chapter 9), in metres
export const SEA=[[1.5,2,3],[2,2,6],[3,4,10],[4,12,16],[5,19,22]];
const BACK=-10;                                                                                    // billion t of CO2 a year out of the air: 5 through plants with capture and 5 from the air (Fuss et al. 2018), as in the rules of the game
let D=null,S=null,base=null,left=null;
export const load=async()=>{
  if(S)return;const r=await fetch(new URL("../../../../assets/data/game-climate.json",import.meta.url));if(!r.ok)throw new Error(r.status);D=await r.json();S=C.unpack(D);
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
const stays=(k,n)=>k===n?`Alle ${$D(n)} beregnede Jorde forbliver under 1,5 °C i 2100`:k?`${$D(k)} af ${$D(n)} beregnede Jorde forbliver under 1,5 °C i 2100`:`Ingen af ${$D(n)} beregnede Jorde forbliver under 1,5 °C i 2100`,below2=(k,n)=>k===n?`, alle ${$D(n)} under 2 °C`:k?`, ${$D(k)} af ${$D(n)} under 2 °C`:`, ingen af ${$D(n)} under 2 °C`;
const NS="http://www.w3.org/2000/svg",el=(t,a={},...k)=>{const x=document.createElementNS(NS,t);for(const n in a)x.setAttribute(n,a[n]);x.append(...[...k].map(v=>$Z($D(v))));return x};
const A=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${$D(t)}</a>`;
// ---------- the window
const SHOW={t:{n:"Opvarmning",u:"°C",d:1,cap:"Jordens opvarmning over 1850 til 1900, °C"},ppm:{n:"CO₂ i luften",u:"ppm",d:0,cap:"CO₂ i luften, dele pr. million"},ch4:{n:"Methan i luften",u:"ppb",d:0,cap:"Methan i luften, dele pr. milliard"}};
// who: "you" (a game in this browser), "it" (a game that is looked at), "real" (nobody plays: the real choices of Denmark)
const WHO={you:["Dit Danmarks Jord","Hvad nu hvis alle på Jorden havde levet som dine danskere?","Din Jord"],it:["Dette Danmarks Jord","Hvad nu hvis alle på Jorden havde levet som danskerne i dette spil?","Denne Jord"],real:["Danskernes Jord","Hvad nu hvis alle på Jorden havde levet som de virkelige danskere og fortsatte som i dag?","Denne Jord"]};
// text: the game whose Earth is shown ("" = the real Danes); sea: the map can show the sea. x is for the main game (four/warming.js): {head: false when the window has a heading of its own, rest: a sentence about the years to come, rule: what
// the shorter rule decides there, coast: false when no storm is played from here}
export const page=(who,text,sea,x={})=>{const done=who==="real"||!text?0:split(text).turns.filter(Boolean).length;return`<div class="er">
${x.head===false?"":`<h2 tabindex="-1" data-f="head">${$D(WHO[who][0])}</h2>`}<p class="er-q">${$D(WHO[who][1])}${x.rest!==undefined?$D(x.rest):(done<E.N&&who!=="real"?(done?` Årene efter ${$D(START+10*done)} fortsætter som ${$D(START+10*done-10)}'erne.`:" Du har endnu ikke afsluttet ti år: indtil da lever de som de virkelige danskere i 1850'erne."):"")}</p>
<div class="er-sc"><canvas class="er-st" width="${SPAN}" height="1" aria-hidden="true"></canvas><i class="er-dk"></i><canvas class="er-gl" role="img" aria-label="Jorden. Lyset omkring den har dens opvarmnings farve."></canvas><b class="er-yr" aria-hidden="true"></b></div>
<label class="er-ti"><span class="vh">År</span><input type="range" min="${START}" max="${LAST}" value="${LAST}" data-f="year"></label>
<ul class="er-rd" aria-live="off"><li><small>Varmere med</small><b data-k="t"></b><i data-k="tr"></i></li><li><small>CO₂ i luften</small><b data-k="p"></b><i data-k="pr"></i></li><li><small>Den virkelige Jord</small><b data-k="r"></b><i data-k="rr"></i></li></ul>
<section class="er-af"><h3>Efter 2050 bestemmer du for hele verden</h3><div class="er-ch3" role="group" aria-label="Hvad verden gør efter 2050"><button type="button" data-er="on">Fortsætter</button><button type="button" data-er="stop">Stopper med det samme</button><button type="button" data-er="back">Tager CO₂ tilbage</button></div>
<label class="er-sl"><span>Verdens CO₂</span><output data-k="co2"></output><input type="range" step="1" data-f="co2" data-er="co2"></label><label class="er-sl"><span>Methan og de andre gasser</span><output data-k="rest"></output><input type="range" min="0" max="100" step="5" data-f="rest" data-er="rest"></label>
<p class="er-end" role="status"></p></section>
<figure class="er-fg"><div class="er-tb" role="group" aria-label="Hvad diagrammet viser">${Object.keys(SHOW).map(k=>`<button type="button" data-er="show" data-v="${k}" aria-pressed="${k==="t"}">${$D(SHOW[k].n)}</button>`).join("")}</div><figcaption></figcaption><ul class="er-key"><li><i class="a"></i>${$D(WHO[who][2])}, midten af 500 beregnede Jorde</li><li><i class="b"></i>90 af 100 beregnede Jorde</li><li class="er-m"><i class="c"></i>Den virkelige Jord, målt</li></ul><div class="er-cv"></div></figure>
<section class="er-fu"><h3>Ved siden af forskernes syv fremtider</h3><p>Syv fortællinger om, hvordan den virkelige verden kan fortsætte, skrevet til den næste runde af de store klimamodeller. Bjælken rummer 90 af 100 beregnede Jorde i år 2100, prikken er midten, den tynde linje 1,5 °C.</p><ol></ol></section>
<section class="er-se"><h3>Og havet?</h3><p class="er-s0"></p>${sea?`<div class="er-sb"><button type="button" class="btn pri" data-er="sea">Lad havet stige på landkortet</button>${x.coast===false?"":"<button type=\"button\" class=\"btn\" data-er=\"coast\">Forsvar kysten ved dette hav</button>"}</div>`:""}</section>
<div class="er-mo"><details><summary>Sådan beregnes det</summary><div>
<p>Spillet tæller gasserne fra hver person i dit Danmark, årti for årti. Her ganges de med verdens mennesker (1,3 milliarder i 1850'erne, 9,4 milliarder i 2040'erne) og sættes ind i FaIR, en af klimavidenskabens enkle klimamodeller. Indtil 1849 er udledningerne dem fra den virkelige verden.</p>
<p class="er-eq"><span>CO₂ ligger i fire puljer. Hver tømmes i sin egen tid τ, som faktoren α gør længere, jo mere CO₂ landjorden og havet har optaget, og jo varmere det er:</span><i>dR<sub>i</sub>/dt = a<sub>i</sub>E − R<sub>i</sub>/(α τ<sub>i</sub>)</i><span>Gasserne holder varmen F tilbage. Jorden har tre lag, hvoraf vi mærker det øverste:</span><i>C<sub>1</sub> dT<sub>1</sub>/dt = F − κ<sub>1</sub>T<sub>1</sub> − κ<sub>2</sub>(T<sub>1</sub> − T<sub>2</sub>)</i></p>
<p>Ingen kender parametrene præcist. Derfor kører hvert spil 500 gange, med 500 sæt af parametre, der alle stemmer med det, der er målt. Det giver spændet.</p>
<p>${$D(x.rule)||"Tallet i spillets bjælke er en kortere regel: 0,45 °C for hver 1.⁠000 milliarder ton CO₂, IPCC's bedste skøn. Den er hurtig nok til at tælle, mens du spiller, og den forbliver stjernernes og medaljernes tal."}</p></div></details>
<details><summary>Hvad der er udeladt</summary><div><p>Sod og svovl i luften og andre ting, som mennesker ændrer, køler den virkelige Jord med omkring 0,3 °C i dag (Forster m.fl., 2026); spillet tæller dem ikke med, heller ikke solen og vulkaner. Hvor længe methan lever i luften, afhænger også af udstødningsgasser: her som i den virkelige verden, og efter 2025 som i 2025. Modellen har ingen iskapper, der tipper, og ingen havstrømme, der stopper. Efter 2050 kommer ændringen på én gang, hvilket ingen virkelig verden kunne klare.</p></div></details>
<details><summary>Tabel</summary><div class="er-tw"></div></details>
<details><summary>Kilder</summary><div><ul>
<li>Model: ${$D(A("https://doi.org/10.5194/gmd-14-3007-2021","Leach m.fl. 2021"))}, ${$D(A("https://doi.org/10.5194/gmd-13-3571-2020","Meinshausen m.fl. 2020"))}, ${$D(A("https://doi.org/10.1175/JCLI-D-19-0589.1","Cummins m.fl. 2020"))}. De 500 sæt: ${$D(A("https://doi.org/10.5281/zenodo.23208444","fair calibration data 1.6.1"))}, CC BY 4.0</li>
<li>Målt opvarmning og CO₂: ${$D(A("https://doi.org/10.5194/essd-18-3889-2026","Forster m.fl. 2026"))}, data ${$D(A("https://doi.org/10.5281/zenodo.20499280","CC BY 4.0"))}</li>
<li>De syv fremtider: ${$D(A("https://doi.org/10.5194/gmd-19-2627-2026","van Vuuren m.fl. 2026"))}, beregnet med FaIR i ${$D(A("https://doi.org/10.5281/zenodo.20713982","deres data"))}</li>
<li>Når CO₂ stopper, stopper opvarmningen: ${$D(A("https://doi.org/10.5194/bg-17-2987-2020","MacDougall m.fl. 2020"))}</li>
<li>Havet i 2100: ${$D(A(RISE.s[1],RISE.s[0]))}, for den gennemsnitlige opvarmning fra 2081 til 2100; mellem tabellens opvarmningsniveauer en ret linje. Havet om 2.⁠000 år: ${$D(A("https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/","IPCC 2021, kapitel 9"))}</li>
<li>Billede af Jorden: Blue Marble, ${$D(A("https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/","NASA Earth Observatory"))}. Dets skyer er tegnet</li></ul></div></details></div></div>`;}
// o: {text, who, calm, sea, folk: the gases of each person in each decade, when the game is not a text (the main game)}
export function begin(root,o){
  const $=s=>root.querySelector(s),L=o.folk||folk(o.text),P=past(L),B0=bands(P),wasCo2=P.last.co2;
  let a={co2:wasCo2,rest:1},W=null,AF=null,tide=0,at=LAST,show="t",mode="on",busy=0,dead=false;
  const slide=$('[data-er="co2"]'),rest=$('[data-er="rest"]'),time=$(".er-ti input"),st=$(".er-st").getContext("2d"),glc=$(".er-gl");
  slide.min=Math.min(-30,Math.floor(wasCo2/10)*10);slide.max=Math.max(40,Math.ceil(wasCo2/10)*10);
  const g=globe(glc,{src:o.src,calm:o.calm});if(!g){glc.hidden=true;$(".er-sc").classList.add("still")}
  const word=()=>o.who==="real"||o.who==="it"?"denne Jord":"din Jord",cap=s=>s[0].toUpperCase()+s.slice(1);
  function solve(){AF=after(P,a);W=whole(B0,{t:range(AF.runs,"t",base),ppm:range(AF.runs,"ppm"),ch4:range(AF.runs,"ch4")});stripes();chart();year(at);fate()}
  function stripes(){const im=st.createImageData(SPAN,1);for(let i=0;i<SPAN;i++){const c=shade(W.t[1][i]);im.data.set([...c,255],i*4)}st.putImageData(im,0,0)}
  function year(y){
    at=y;const i=y-START,t=q3.map((_,j)=>W.t[j][i]),R=D.real;time.value=y;time.setAttribute("aria-valuetext",$Z(`${$D(y)}: ${$D(deg(t[1]))} grader, ${$D(deg(t[0]))} til ${$D(deg(t[2]))}`));
    const put=(k,h)=>{const e=$(`[data-k="${k}"]`);if(e.innerHTML!==h)e.innerHTML=$Z($D(h))},r=R.warm[i];put("t",`${$D(deg(t[1]))} °C`);put("tr",`${$D(deg(t[0]))} til ${$D(deg(t[2]))} °C`);put("p",`${$D(num(W.ppm[1][i]))} ppm`);put("pr",R.ppm[i]?`i virkeligheden ${$D(num(R.ppm[i]))} ppm`:`${$D(num(W.ppm[0][i]))} til ${$D(num(W.ppm[2][i]))}`);
    put("r",r===undefined?"?":`${$D(deg(r))} °C`);put("rr",r===undefined?"ikke målt endnu":`målt i ${$D(y)}`);
    $(".er-yr").textContent=$Z($D(y));$(".er-dk").style.left=`${100*(i+1)/SPAN}%`;g&&g.tint(shade(t[1]).map(v=>(v/255)**1.6));mark();
  }
  // ---------- the chart: the finger on it moves the year
  let X=null,Y=null,svg=null,cur=null;
  function chart(){
    const box=$(".er-cv"),w=box.clientWidth,s=SHOW[show],h=Math.round(Math.max(190,Math.min(300,w*.5))),x0=34,x1=w-8,y0=h-22,y1=12,V=W[show],R=show==="t"?D.real.warm:show==="ppm"?D.real.ppm:null;if(w<120)return;
    let lo=Math.min(show==="t"?-.3:show==="ppm"?250:600,...V[0]),hi=Math.max(...V[2],...R||[]);const e=(hi-lo)/4,p=10**Math.floor(Math.log10(e)),step=[1,2,2.5,5,10].find(k=>k*p>=e*.999)*p;hi=Math.ceil(hi/step-1e-6)*step;
    X=y=>x0+(y-START)/(LAST-START)*(x1-x0);Y=v=>y0-(v-lo)/(hi-lo)*(y0-y1);const line=v=>"M"+Array.from(v,(x,i)=>`${X(START+i).toFixed(1)},${Y(x).toFixed(1)}`).join("L");
    svg=el("svg",{viewBox:`0 0 ${w} ${h}`,height:h,role:"img",tabindex:0,"aria-label":`${$D(s.cap)}. Tabellen nedenfor indeholder værdierne.`});const gr=el("g",{class:"gr"});gr.append(el("rect",{class:"fu",x:X(OVER),y:y1,width:x1-X(OVER),height:y0-y1}));
    for(let v=Math.ceil(lo/step-1e-6)*step;v<=hi+step/2;v+=step)gr.append(el("line",{x1:x0,x2:x1,y1:Y(v),y2:Y(v)}),el("text",{x:x0-6,y:Y(v),dy:".32em","text-anchor":"end"},num(v,step<1?1:0)));
    for(const y of[1850,1900,1950,2000,2050,2100])gr.append(el("text",{x:X(y),y:h-5,"text-anchor":y===1850?"start":y===2100?"end":"middle"},String(y)));svg.append($Z($D(gr)));
    if(show==="t")for(const[v,d]of[[2,-5],[1.5,14]])if(v<hi)svg.append(el("line",{class:"go",x1:x0,x2:x1,y1:Y(v),y2:Y(v)}),el("text",{class:"gt",x:x0+4,y:Y(v)+d},`${$D(v.toFixed(1))} °C`));
    svg.append(el("path",{class:"bd",d:line(V[2])+"L"+Array.from(V[0],(x,i)=>`${X(START+i).toFixed(1)},${Y(x).toFixed(1)}`).reverse().join("L")+"Z"}));if(R)svg.append(el("path",{class:"rl",d:line(R)}));svg.append(el("path",{class:"md",d:line(V[1])}));
    cur=el("g",{class:"cu"},el("line",{y1,y2:y0}),el("circle",{r:5}));svg.append($Z($D(cur)));box.replaceChildren($Z($D(svg)));$(".er-fg figcaption").textContent=$Z($D(s.cap));$(".er-key .er-m").hidden=!R;mark();
    const find=e=>{const r=svg.getBoundingClientRect();year(Math.max(START,Math.min(LAST,Math.round(START+((e.clientX-r.left)*w/r.width-x0)/(x1-x0)*(LAST-START)))))};let hold=false;
    svg.addEventListener("pointerdown",e=>{hold=true;find(e)});svg.addEventListener("pointermove",e=>{if(hold||e.pointerType==="mouse")find(e)});svg.addEventListener("pointerup",()=>hold=false);svg.addEventListener("pointercancel",()=>hold=false);
    svg.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1,PageUp:10,PageDown:-10}[e.key];if(d){e.preventDefault();year(Math.max(START,Math.min(LAST,at+d)))}});
  }
  function mark(){if(!cur||!W)return;const x=X(at),v=W[show][1][at-START];cur.firstChild.setAttribute("x1",x);cur.firstChild.setAttribute("x2",x);cur.lastChild.setAttribute("cx",x);cur.lastChild.setAttribute("cy",Y(v))}
  // ---------- what comes of it in 2100
  function fate(){
    const Z=ends(AF),n=S.length,t=q3.map((_,j)=>W.t[j][SPAN-1]),t50=W.t[1][TEN-1],cool=Z.filter(x=>x<1.5).length,two=Z.filter(x=>x<2).length,d=t[1]-t50;
    $('[data-k="co2"]').textContent=$Z(`${$D(num(a.co2,Math.abs(a.co2)<9.5?1:0))} milliarder t om året`);$('[data-k="rest"]').textContent=$Z(a.rest?`${$D(Math.round(a.rest*100))}% af 2040'erne`:"ingen");
    slide.setAttribute("aria-valuetext",$Z(`${$D(num(a.co2,1))} milliarder ton om året`));rest.setAttribute("aria-valuetext",$Z(`${$D(Math.round(a.rest*100))} procent af 2040'erne`));
    $(".er-end").innerHTML=$Z(`<b>${$D(deg(t[1]))} °C i 2100</b><span>${d>.05?`${$D(deg(d))} °C mere end i 2050.`:(d<-.05?`${$D(deg(-d))} °C mindre end i 2050.`:"Lige så varm som i 2050.")} ${$D(stays(cool,n))}${cool<n?$D(below2(two,n)):""}.${mode==="stop"?" Methan svinder fra luften inden for nogle årtier, så Jorden køler lidt af. Opvarmningen fra CO₂ bliver: havet optager varme og CO₂ i omtrent samme tempo.":(mode==="back"?" Methan svinder inden for nogle årtier, og den CO₂, der tages ud, køler Jorden langsomt.":"")}</span>`);
    root.querySelectorAll(".er-ch3 button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.er===mode));
    // the seven futures, with this Earth at its place among them
    const F=D.scen.map(x=>({n:FUTURE[x.id][0],w:FUTURE[x.id][1],v:x.end})).concat({me:1,n:cap(word()),w:mode==="on"?"fortsætter som i 2040'erne":mode==="stop"?"stopper med det samme i 2050":mode==="back"?"tager CO₂ tilbage fra 2050 og frem":"som du bestemmer efter 2050",v:t}).sort((x,y)=>x.v[1]-y.v[1]),hi=Math.max(5,Math.ceil(Math.max(...F.map(x=>x.v[2])))),lo=Math.min(0,Math.floor(Math.min(...F.map(x=>x.v[0])))),X=v=>100*(v-lo)/(hi-lo);
    $(".er-fu ol").innerHTML=$Z($D(F.map(x=>`<li${x.me?' class="me"':""}><b>${$D(x.n)}</b><small>${$D(x.w)}</small><span class="er-rg" style="--a:${X(x.v[0]).toFixed(1)}%;--b:${(100-X(x.v[2])).toFixed(1)}%;--m:${X(x.v[1]).toFixed(1)}%"><i></i><u></u></span><em>${$D(deg(x.v[1]))} °C</em><span class="vh"> i 2100, ${$D(deg(x.v[0]))} til ${$D(deg(x.v[2]))}</span></li>`).join("")));$(".er-fu ol").style.setProperty("--g",X(1.5).toFixed(1)+"%");
    // the sea in 2100 follows from the mean of 2081 to 2100 (IPCC 2021, table 9.10), the sea in 2,000 years from the warming that stays
    const s=t[1],near=SEA.filter(([d])=>Math.abs(d-s)<=.5).sort((x,y)=>Math.abs(x[0]-s)-Math.abs(y[0]-s))[0],late=W.t[1].slice(SPAN-20).reduce((x,y)=>x+y,0)/20,cm=rise(late).map(x=>Math.round(100*x));tide=cm[1]/100;
    $(".er-s0").innerHTML=$Z(`${late<1.45?`Ved århundredets slutning er ${$D(word())} mindre end 1,5 °C varmere. Det giver IPCC intet tal for. Ved 1,5 °C står havene <b>${$D(cm[1])} cm</b> højere i 2100`:(late>5.05?`Ved 5 °C, og ${$D(word())} er endnu varmere, står havene <b>${$D(cm[1])} cm</b> højere i 2100`:`I 2100 står havene på ${$D(word())} <b>${$D(cm[1])} cm</b> højere`)} end i 1995 til 2014, sandsynligvis ${$D(cm[0])} til ${$D(cm[2])}. Derefter fortsætter de i lang tid: ${s<1.25?"ved 1,5 °C med <b>2 til 3 meter</b> på 2.⁠000 år":(s>5.5?"ved 5 °C med <b>19 til 22 meter</b> på 2.⁠000 år":`hvis Jorden forbliver ${$D(near[0])} °C varmere, med <b>${$D(near[1])} til ${$D(near[2])} meter</b> på 2.⁠000 år`)} (IPCC).`);
    const T=YEARS.filter(y=>y%10===0),e=y=>{const i=y-START;return i<TEN?[P.e.co2[i],P.e.ch4[i]]:[AF.e.co2[i-TEN],AF.e.ch4[i-TEN]]};
    $(".er-tw").innerHTML=$Z(`<table><thead><tr><th scope="col">År</th><th scope="col">Opvarmning, °C</th><th scope="col">5 til 95 af 100</th><th scope="col">Målt, °C</th><th scope="col">CO₂, ppm</th><th scope="col">Målt, ppm</th><th scope="col">Methan, ppb</th><th scope="col">Udledt CO₂, milliarder t om året</th><th scope="col">Udledt methan, millioner t om året</th></tr></thead><tbody>${T.map(y=>{const i=y-START,x=e(y),w=D.real.warm[i],p=D.real.ppm[i];return`<tr><th scope="row">${$D(y)}</th><td>${$D(deg(W.t[1][i],2))}</td><td>${$D(deg(W.t[0][i],2))} til ${$D(deg(W.t[2][i],2))}</td><td>${w===undefined?"":$D(deg(w,2))}</td><td>${$D(num(W.ppm[1][i]))}</td><td>${p===undefined?"":$D(num(p))}</td><td>${$D(num(W.ch4[1][i]))}</td><td>${$D(num(x[0],1))}</td><td>${$D(num(x[1]))}</td></tr>`}).join("")}</tbody></table>`);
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
/* made by a program from /assets/js/game/earth.js, sha256 956717cd05ae99ca */
