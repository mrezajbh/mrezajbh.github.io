import{$D,$P,$Z}from"../i18n.js";// The sea on the map: a slider lifts it, from today to 22 metres. The marks are numbers of the Danish Meteorological Institute for Denmark and of the IPCC for the oceans, and storm floods that really happened.
// How much land is under water: assets/data/game-sea.json, counted from the heights of the land (EU-DEM), without dikes.
import {G} from "./data.js";
import {STORMS,field,free} from "./storms.js";
import {ic} from "./icons.js";
import {listing} from "./join.js";
const TOP=22,DMI=["DMI, december 2025","https://www.dmi.dk/fileadmin/NCKF/Rapporter/DMI_Pjece__Fremtidens_Havniveaustigninger_dec25.pdf"],IPCC=["IPCC 2021, kapitel 9","https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/"];
const last=(d,a,b)=>({id:"d"+d,b:`+${d} °C`,t:"om 2.⁠000 år",at:a,to:b,x:`Hvis Jorden forbliver ${$D(d)} °C varmere, stiger havene med ${$D(a)} til ${$D(b)} meter på 2.⁠000 år.`,s:IPCC});
export const MARKS=[
  {id:"now",b:"I dag",t:"",at:0,to:0,x:"Havet i dag. Siden 1900 er havene steget med omkring 25 centimeter.",s:DMI},
  {id:"2100",b:"2100",t:"politikken i dag",at:.4,to:.5,x:"Frem til 2100 stiger havet omkring Danmark med 40 til 50 centimeter, hvis politikken i dag fortsætter. Op til 90 kan ikke udelukkes.",s:DMI},
  {id:"2100h",b:"2100",t:"meget høje udledninger",at:.7,to:1.4,x:"Med meget høje udledninger omkring 70 centimeter frem til 2100. Op til 1,4 meter kan ikke udelukkes.",s:DMI},
  {id:"2300",b:"2300",t:"Parisaftalen overholdt",at:1.5,to:3,x:"Selv hvis Parisaftalen overholdes: omkring 1,5 meter frem til 2300, op til 3 meter muligt.",s:DMI},
  {id:"2300h",b:"2300",t:"meget høje udledninger",at:5,to:17,x:"Med meget høje udledninger omkring 5 meter frem til 2300. Op til 17 meter kan ikke udelukkes.",s:DMI},
  last("1.5",2,3),last("2",2,6),last("3",4,10),last("4",12,16),last("5",19,22)
];
const el=(h)=>{const d=document.createElement("div");d.innerHTML=$Z($D(h));return d.firstElementChild},num=x=>Math.round(x).toLocaleString("en-US"),high=l=>l<.995?`${$D(Math.round(l*100))} cm`:`${$D(l.toFixed(1))} m`,A=([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`;
let J=null;export const table=()=>J=J||fetch(new URL("../../../../assets/data/game-sea.json",import.meta.url)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{J=null;throw e});
// km2 under water at a level, for all of Denmark or for one of the 13 areas: a straight line between the steps of the table
export const wet=(T,l,a=-1)=>{const x=Math.max(0,l)/T.step,i=Math.min(T.wet[0].length-2,Math.floor(x)),k=Math.min(1,x-i),f=r=>r[i]+(r[i+1]-r[i])*k;return a<0?T.wet.reduce((s,r)=>s+f(r),0):f(T.wet[a])};
// o: {app, stage, calm, deg: warming of the Earth of the game in 2100 or null, tide: {m: how much higher its sea is then, words: whose Earth} or null, back: what happens when one goes back, see: shows a list of towns or the whole country, pad: the height of this panel, say}
export function openSea(o){
  const app=o.app,stage=o.stage,map=()=>stage.map&&!stage.map.flat?stage.map:null;let level=0,mark="now",storm=null,T=null,gone=false,frame=0;
  const own=o.deg===null||o.deg===undefined?null:MARKS.filter(m=>m.id[0]==="d").sort((a,b)=>Math.abs(+a.id.slice(1)-o.deg)-Math.abs(+b.id.slice(1)-o.deg))[0];
  const e=el(`<section class="er-pn" role="region" aria-label="Havet på kortet"><div class="er-ph"><h2 tabindex="-1"><span class="vh">Havet: </span><b></b> <span class="w"></span></h2><button type="button" class="er-pl" hidden>${$D(ic("play",16))}Forsvar kysten</button><button type="button" class="er-bk">Tilbage</button></div>
<label class="er-lv"><span class="vh">Havets højde</span><i></i><input type="range" min="0" max="100" step="0.5" value="0"></label><p class="er-km" role="status"></p>
<div class="er-mk" role="group" aria-label="Højder fra rapporterne">${MARKS.map(m=>`<button type="button" data-m="${m.id}"${own===m?' class="own"':""}><b>${$D(m.b)}</b><small>${$D(m.t)||"ingen stigning"}${own===m?`<em>${(o.tide&&$D(o.tide.words))||"din Jord"}</em>`:""}</small></button>`).join("")}<span>Stormfloder</span>${STORMS.map(s=>`<button type="button" data-s="${s.id}" class="st"><b>${$D(s.y)}</b><small>${$D(s.day.replace(/ \d+$/,""))}</small></button>`).join("")}</div>
<p class="er-src"></p></section>`);
  const tags=el('<div class="er-tg" aria-hidden="true"></div>');app.append($Z($D(tags)),$Z($D(e)));const $=s=>e.querySelector(s),slide=$("input");
  const toLevel=p=>TOP*(p/100)**2,toSlide=l=>100*Math.sqrt(l/TOP);
  function raise(quick){const m=map();if(!m)return;const cells=storm&&storm.cells;m.rise.to(level,{at:storm?1:0,cells:cells||undefined,quick:quick||2.6}).catch(()=>o.say&&o.say("Billedet af havet kom ikke frem."))}
  function words(){
    const most=storm&&Math.max(...storm.at.map(x=>x[3]));
    $("h2 b").textContent=$Z(storm?`${$D(storm.y)}`:(level<.005?"Havet i dag":$D(high(level))));$("h2 .w").textContent=$Z(storm?`stormflod, op til ${$D((most+level).toFixed(1))} m${level>=.05?` på et hav, der er ${$D(high(level))} højere`:""}`:(level<.005?"":"højere"));
    const m=MARKS.find(x=>x.id===mark);slide.value=toSlide(level);slide.setAttribute("aria-valuetext",$Z(`${$D(high(level))} højere`));const i=$(".er-lv i");i.hidden=!m||m.to<=m.at;if(m){i.style.left=`calc(13px + (100% - 26px)*${toSlide(m.at)/100})`;i.style.width=`calc((100% - 26px)*${(toSlide(m.to)-toSlide(m.at))/100})`}
    if(T){const km=wet(T,level),all=T.area.reduce((a,b)=>a+b,0),W=T.area.map((k,a)=>[a,wet(T,level,a)/k]).sort((a,b)=>b[1]-a[1]);
      $(".er-km").innerHTML=$Z($D(storm?`<b>${$D(storm.day)}:</b> ${$D(storm.x)}${level<.05?" Hvad hvis havet allerede var højere? Skub det op.":""}`:km<1?"Skub havet op, eller vælg et mærke.":`<b>${$D(num(km))} km²</b> af Danmark ligger under vand, <b>${km/all<.095?$D((100*km/all).toFixed(1)):$D(Math.round(100*km/all))}%</b> af landet, det meste omkring ${$D(listing(W.slice(0,2).map(([a])=>G.areas[a].name),"&"))}.`))}
    $(".er-src").innerHTML=$Z($D(storm?`Målte højder, tegnet mellem stederne. Uden diger: dette er det land, de beskytter. ${$D(listing(storm.s.map(A)))}`:`${m?`${$D(m.x)} ${$D(A(m.s))}. `:""}Illustration: højder i dag, ingen diger, kun Danmark.`));
    $(".er-pl").hidden=!storm||!["1872","2023"].includes(storm.id)||!o.play;
    for(const b of e.querySelectorAll(".er-mk button"))b.setAttribute("aria-pressed",b.dataset.s?!!storm&&b.dataset.s===storm.id:!storm&&b.dataset.m===mark);
    tags.innerHTML=$Z($D(storm?storm.at.map(([n,,,m])=>`<span><b>${$D((m+level).toFixed(1))} m</b>${$D(n)}</span>`).join(""):""));size=null;
  }
  // the measured heights stand at their places on the map
  let size=null;
  function follow(){
    frame=0;if(gone||e.hidden)return;const m=map();
    if(m&&storm&&tags.children.length){const L=[...tags.children],put=[],{w:wide,h:low}=free(app,e);size=size||L.map(t=>[t.offsetWidth/2+3,t.offsetHeight+12]);
      L.forEach((t,i)=>{const[,x,y]=storm.at[i],[px,py]=m.project(x,y,1.4),[w,h]=size[i],ok=py<low+4&&px+w<wide+6&&!put.some(b=>px-w<b[2]&&px+w>b[0]&&py-h<b[3]&&py>b[1]);if(ok)put.push([px-w,py-h,px+w,py]);t.style.transform=`translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-100%)`;t.classList.toggle("cut",!ok)})}
    frame=requestAnimationFrame(follow);
  }
  const choose=b=>{
    if(b.dataset.s){const s=STORMS.find(x=>x.id===b.dataset.s);if(storm&&storm.id===s.id){storm=null;level=0;mark="now";o.see(null)}else{storm={...s,cells:field(s,64,62)};level=0;mark="now";o.see(s.see)}words();raise(1.5);return}
    const m=MARKS.find(x=>x.id===b.dataset.m);mark=m.id;if(storm)o.see(null);storm=null;level=m.at;words();raise();
  };
  e.addEventListener("click",x=>{const b=x.target.closest("button");if(!b)return;if(b.classList.contains("er-bk"))back();else if(b.classList.contains("er-pl"))o.play(storm.id,o.tide||null);else choose(b)});
  slide.addEventListener("input",()=>{level=Math.round(toLevel(+slide.value)*100)/100;const m=MARKS.find(x=>x.id===mark);if(m&&(level<m.at-.005||level>m.to+.005))mark="";words();raise(6)});
  const key=x=>{if(x.key==="Escape"&&!e.hidden){x.preventDefault();x.stopPropagation();back()}};addEventListener("keydown",key,true);
  function back(){if(gone)return;gone=true;grow.disconnect();cancelAnimationFrame(frame);removeEventListener("keydown",key,true);const m=map();if(m)m.rise.to(0,{quick:4}).catch(()=>{});e.remove();tags.remove();o.back()}
  // while the coast is defended (flood.js) this panel is out of sight
  function hide(x){if(gone)return;e.hidden=tags.hidden=x;if(x){cancelAnimationFrame(frame);return}o.pad(free(app,e));o.see(storm&&storm.see);words();raise(1.5);frame=requestAnimationFrame(follow);$("h2").focus({preventScroll:true})}
  const grow=new ResizeObserver(()=>e.hidden||o.pad(free(app,e)));grow.observe(e);words();table().then(t=>{T=t;if(!gone)words()},()=>{});frame=requestAnimationFrame(follow);
  return{el:e,back,hide,pad:()=>o.pad(free(app,e)),first(){choose(e.querySelector(`[data-m="${own?own.id:"2100"}"]`));const b=e.querySelector(".er-mk [aria-pressed=true]"),k=$(".er-mk");if(b){const v=b.offsetLeft-k.clientWidth/2+b.offsetWidth/2;k.scrollLeft=getComputedStyle(k).direction==="rtl"?Math.min(0,v):Math.max(0,v)}$("h2").focus({preventScroll:true})},get storm(){return storm},get level(){return level}};
}
/* made by a program from /assets/js/game/sea.js, sha256 4d45f05a445521a6 */
