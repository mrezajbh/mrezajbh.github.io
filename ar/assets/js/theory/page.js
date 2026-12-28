// The page "The theory behind the game" (game-theory.html). Each part is loaded when it comes near; what is set there stands in the address of the page.
import {$} from "./kit.js";
const Q=new URLSearchParams(location.search),FILES={},json=n=>FILES[n]=FILES[n]||fetch(`../assets/data/${n}.json`).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
let timer=0;
// {name: value} and the part it belongs to, which the address then leads to; null takes a name out of the address, which is done for every value that the page starts with
function keep(o,part){let same=true;for(const k in o){const v=o[k]===null?null:String(o[k]);if(Q.get(k)===v)continue;same=false;v===null?Q.delete(k):Q.set(k,v)}if(same)return;clearTimeout(timer);timer=setTimeout(()=>{const q=Q.toString();try{history.replaceState(history.state,"",`${(location.pathname)+(q?"?"+q:"")}#${part}`)}catch{}},350)}
const nr=(k,d)=>{const v=parseFloat(Q.get(k));return isFinite(v)?v:d};
// the game of the reader: the one that runs, or the last one that was finished
const kept=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},own=()=>{const r=kept("game1"),L=kept("game1-done");return r&&typeof r.g==="string"&&r.g.length>8?r.g:Array.isArray(L)&&L[0]&&L[0].g||null};
const PART={
  async race(b){const[{race},d]=await Promise.all([import("./race.js"),json("theory")]);race(b,d,{year:nr("year",2025),machine:Q.get("machine")||"",told:(y,m)=>keep({year:y===2025?null:y,machine:m||null},"nature")})},
  async heat(b){const{work}=await import("./heat.js"),D={water:800,co2:2500,ch4:700,no:2500};work(b,{reaction:Q.get("react")||"water",at:nr("t",0),told:(k,t)=>keep({react:k==="water"?null:k,t:t===D[k]?null:t},"work-or-heat")})},
  async electron(b){const[{chamber},d,x]=await Promise.all([import("./chamber.js"),json("theory"),json("electrons")]);chamber(b,d,x,{gas:Q.get("gas")||"air",at:nr("td",60),told:(g,t)=>keep({gas:g==="air"?null:g,td:Math.round(t)===60?null:+t.toPrecision(3)},"electron")})},
  async co2(b){const[{co2},d]=await Promise.all([import("./co2.js"),json("co2-transport")]);co2(b,d,{at:nr("co2td",50),told:t=>keep({co2td:t===50?null:t},"co2-electrons")})},
  async six(b){const{six}=await import("./six.js");six(b,{danger:nr("danger",90)/100,told:r=>keep({danger:r===.9?null:Math.round(100*r)},"dilemma")})},
  async open(b){const{open}=await import("./open.js"),way=(Q.get("way")||"").split(".").filter(Boolean).map(Number);open(b,{own,best:()=>json("game-plasma").then(d=>d.with.g),load:()=>import("./tree.js"),
    from:{who:Q.get("who"),what:Q.get("what"),at:Q.get("decade")?Math.round((nr("decade",2020)-1850)/10):-1,way},told:(w,k,t,i)=>keep({who:w,what:k==="warm"?null:k,decade:1850+10*t,way:i.length?i.join("."):null},"open")})}};
// A link into the page ends where it leads to, although the parts above it are still growing: its place is held until the reader moves the page, for eight seconds at most.
let aim=null,till=0,rest=0;const hold=()=>{clearTimeout(rest);if(aim)rest=setTimeout(()=>{if(performance.now()>till)aim=null;if(aim)aim.scrollIntoView({behavior:"instant",block:"start"})},160)},take=()=>{aim=document.getElementById(location.hash.slice(1));till=performance.now()+8000;hold()};
for(const e of["pointerdown","touchstart","wheel","keydown"])addEventListener(e,()=>{aim=null},{passive:true,capture:true});addEventListener("scroll",hold,{passive:true});addEventListener("hashchange",take);if(location.hash)take();
const near=new IntersectionObserver(L=>{for(const x of L)if(x.isIntersecting){near.unobserve(x.target);const b=x.target;PART[b.dataset.th](b).then(()=>{b.classList.add("on");hold()}).catch(()=>{const p=$(".tl-wait",b);if(p)p.textContent="تعذّر تحميل هذا الجزء. يُرجى تحميل الصفحة من جديد."})}},{rootMargin:"700px 0px"});
for(const b of document.querySelectorAll("[data-th]"))if(PART[b.dataset.th])near.observe(b);
// the height of the site's header, for the row of the race that stays in view
const hd=document.querySelector("header");if(hd){const set=()=>document.documentElement.style.setProperty("--th-top",(getComputedStyle(hd).position==="sticky"||getComputedStyle(hd).position==="fixed"?hd.offsetHeight:0)+"px");set();addEventListener("resize",set)}
/* made by a program from /assets/js/theory/page.js, sha256 cdfd18a379218aba */
