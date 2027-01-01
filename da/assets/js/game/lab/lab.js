import{$D,$P,$Z}from"../../i18n.js";// The laboratory: a shelf with thirteen experiments and the window in which one plays them. The rules stand in bench.js, the equations in physics.js and e-*.js, the texts in words.js and words2.js, the machines in m-*.js (drawn by rig.js).
// Everything is loaded only when somebody opens the laboratory. What the browser keeps: the stars of each experiment.
import * as F from "../cast.js";
import {star} from "../faces.js";
import {ic} from "../icons.js";
import {listing} from "../join.js";
// read aloud for the picture of a machine that cannot be worked by hand
const SEE="Maskinen i dette eksperiment. Træk for at se den fra en anden side.";
// the machine of each experiment, loaded when its window opens
const MACHINE={arc:()=>import("./m-arc.js"),cells:()=>import("./m-cells.js"),farm:()=>import("./m-farm.js"),grid:()=>import("../../../../../assets/js/game/lab/m-grid.js"),haber:()=>import("../../../../../assets/js/game/lab/m-haber.js"),pile:()=>import("./m-pile.js"),rotor:()=>import("../../../../../assets/js/game/lab/m-rotor.js"),silent:()=>import("../../../../../assets/js/game/lab/m-silent.js"),star:()=>import("./m-star.js"),steam:()=>import("../../../../../assets/js/game/lab/m-steam.js"),sun:()=>import("./m-sun.js"),torch:()=>import("./m-torch.js"),wheel:()=>import("../../../../../assets/js/game/lab/m-wheel.js")};
import {sound} from "../../../../../assets/js/game/sound.js";
import {X,ORDER,starsOf} from "./bench.js";
import {WORDS} from "./words.js";
import {Plot} from "./plot.js";
import * as P from "../../../../../assets/js/game/lab/physics.js";
const KEY="game1-lab",IMG="../assets/img/game/lab/",clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export{X,ORDER,WORDS};
// from an experiment to the page of the theory: what is set there, and the words of the link
const LIMIT="Hvor tæt de virkelige kommer på naturens grænse",DEEP={steam:["machine=steam#nature",LIMIT],rotor:["machine=wind#nature",LIMIT],farm:["machine=wind#nature",LIMIT],sun:["machine=sun#nature",LIMIT],haber:["machine=ammonia#nature",LIMIT],
  cells:["react=water&t=800#work-or-heat","Hvor meget af energien kan være varme"],torch:["react=co2&t=3000#work-or-heat","Hvor meget af energien kan være varme"],arc:["react=no&t=3000#work-or-heat","Hvor meget af energien kan være varme"],silent:["gas=O2&td=130#electron","Se enkelte elektroner spalte ilt"]};
export const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");return Object.fromEntries(ORDER.filter(i=>[1,2,3].includes(x[i])).map(i=>[i,x[i]]))}catch(e){return{}}};
export const tally=()=>Object.values(read()).reduce((a,b)=>a+b,0);
function keep(id,n){const x=read(),was=x[id]||0;if(n>was){x[id]=n;try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}}return was}
const row=(n,cls="")=>`<span class="g-3s ${cls}" role="img" aria-label="${$D(n)} af 3 stjerner">${[0,1,2].map(i=>star(i<n)).join("")}</span>`,links=s=>s.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${$D(n)}</a></li>`).join("");
let sheet=null;const styles=()=>sheet||=new Promise(ok=>{const l=document.createElement("link");l.rel="stylesheet";l.href="../assets/css/lab.css";l.onload=l.onerror=ok;document.head.append($Z($D(l)))});
export const ready=styles;
// ---------- the shelf
export function list(){
  const got=read(),n=tally(),first=ORDER.find(i=>!got[i]);
  return`<div class="la-sh"><h2 tabindex="-1" data-f="head">Laboratoriet</h2><p>Tretten virkelige eksperimenter. Dine hænder på maskinen, de virkelige ligninger bag den. Mål, find det bedste, og se, hvad fortidens store navne fandt.</p>
<div class="la-tl">${$D(F.whole("engineer",n?"glad":"calm"))}<div><b>${n?`${$D(n)} af ${$D(3*ORDER.length)} stjerner`:"Kom ind, alt er stillet op!"}</b><span>${n>=3*ORDER.length?"Der er ikke mere at lære dig her.":"I spillet efter uret bringer hver ny stjerne dit bibliotek en tredjedel af en teknologi fremad."}</span><i class="g-mbr" style="--p:${(n/(3*ORDER.length)).toFixed(3)}"></i></div></div>
<ol class="la-li">${ORDER.map(i=>`<li><button type="button" class="${got[i]?"got":i===first?"nx":""}" data-do="lab" data-v="${i}" data-f="lab${i}"><picture><source type="image/avif" srcset="${IMG}${i}.avif"><img src="${IMG}${i}.webp" width="640" height="400" alt="" decoding="async" loading="lazy"></picture><span class="yr">${$D(X[i].year)}</span><b>${$D(WORDS[i].name)}</b><span class="am">${$D(WORDS[i].ask)}</span>${$D(row(got[i]||0))}</button></li>`).join("")}</ol>
<p class="g-hint">Maskinerne er illustrationer, tallene kommer fra de ligninger og artikler, der er nævnt ved hvert eksperiment. Stjernerne, og hvad de giver i spillet, er regler i dette spil. Stjernerne bliver i denne browser.</p></div>`;
}
// ---------- one experiment
const knob=(k,S)=>k.kind==="slide"?`<div class="la-sl" data-k="${k.id}"><label for="la-${k.id}">${$D(k.label)}</label><output></output><span class="la-tk"><i></i><input type="range" id="la-${k.id}" min="${k.min??0}" max="${k.max??1}" step="${k.step??.005}" value="${S[k.id]}"></span></div>`
  :k.kind==="pick"?`<div class="la-pk1" data-k="${k.id}" role="radiogroup" aria-label="${k.label}"><span>${$D(k.label)}</span><div>${k.of.map((t,i)=>`<button type="button" role="radio" data-la="pick" data-v="${i}">${$D(t)}</button>`).join("")}</div></div>`
  :`<button type="button" class="la-sw" data-k="${k.id}" data-la="flip" role="switch"><i></i><span>${$D(k.label)}</span></button>`;
const RING=2*Math.PI*26;
export function page(id,o={}){
  const x=X[id],w=WORDS[id],S=x.start(),n=ORDER.indexOf(id);x.step(S,.001);
  return`<div class="la-w" data-x="${id}"><header class="la-h"><button type="button" class="la-bk" data-do="lab" data-v="" aria-label="Alle tretten eksperimenter">${$D(ic("research",20))}<span>${$D(n+1)}/${$D(ORDER.length)}</span></button><h2 tabindex="-1" data-f="head">${$D(w.name)}</h2>${$D(row(read()[id]||0))}</header>
<div class="la-s"><canvas class="la-c" ${x.take?`role="application" tabindex="0" aria-label="${x.take}"`:`role="img" aria-label="${SEE}"`}></canvas><div class="la-rd"><div class="la-ri"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><circle cx="32" cy="32" r="26" class="on" stroke-dasharray="0 ${RING}"/></svg><b></b></div><span class="la-rn">${$D(x.ring)}</span><dl></dl></div></div>
<div class="la-t">${$D(F.speaker("engineer","calm"))}<p aria-live="polite">${$D(w.ask)}</p></div>
<figure class="la-g"><canvas hidden></canvas></figure>
<div class="la-k">${x.knobs.map(k=>knob(k,S)).join("")}</div>
<div class="la-r"><button type="button" class="la-go" data-la="${x.act==="go"?"go":"note"}">${x.act==="go"?$D(w.go[0]):$D(w.note)}</button><button type="button" class="la-b2" data-la="end" hidden>Videnskaben bag</button></div>
<div class="la-f" hidden></div></div>`;
}
const cell=(h,r)=>`<table class="la-tb"><thead><tr>${h.map(x=>`<th scope="col">${$D(x)}</th>`).join("")}</tr></thead><tbody>${r.map(q=>`<tr>${q.map(x=>`<td>${$D(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,n1=(x,n=1)=>x.toFixed(n).replace("-","−");
const TABLE={wheel:S=>[["Vand","Krans, m/s","Effekt, W"],S.pts.map(p=>[["nedefra","til midten","ovenfra"][p[2]],n1(p[0],2),n1(p[1],2)])],steam:S=>[["Tryk, bar","Ventil åben, %","Kondensator","Arbejde fra varme, %"],S.pts.map(p=>[n1(p[0]),Math.round(100*p[1]),p[2]?/*t*/"ja":/*t*/"nej",n1(100*p[3])])],rotor:S=>[["Vingespids over vind","Drejning, °","Effekt, % af vinden"],S.pts.map(p=>[n1(p[0]),n1(p[1]),n1(100*p[2])])],haber:S=>[["Lejernes start, °C","Ammoniak, %"],S.pts.map(p=>[listing(p.slice(0,3).map(t=>Math.round(t))),n1(100*p[3],2)])],
  farm:S=>[["Udbytte på et år, GWh","Tabt i vindskyggerne, %"],S.pts.map(p=>[n1(p[0]),n1(100*p[1])])],torch:S=>[["Effekt, kW","Afkøling, °C i sekundet","Kold gas, L i minuttet","CO₂ spaltet, %","Effekt i CO'en, %"],S.pts.map(p=>[n1(p[0]),Number(p[1].toPrecision(2)).toLocaleString("en"),n1(10*p[2]),n1(100*p[3]),n1(100*p[4])])],
  sun:S=>[["Nederste lag, eV","Øverste lag, eV","Lys til strøm, %"],S.pts.map(p=>[n1(p[0],2),p[1]?n1(p[1],2):/*t*/"ingen",n1(100*p[2])])],pile:S=>[["Sekund","Effekt, W"],S.log.filter((p,i,a)=>!i||Math.floor(p[0]/5)>Math.floor(a[i-1][0]/5)||i===a.length-1).map(p=>[Math.round(p[0]),Math.round(p[1]).toLocaleString("en")])],
  arc:S=>[["Luft gennem flammen, L i minuttet","Gennem ovnen, L i minuttet","Afkøling, °C i sekundet","I flammen, °C","NO, gram i minuttet"],S.pts.map(p=>[p[0].toLocaleString("en"),p[1].toLocaleString("en"),(+p[2].toPrecision(2)).toLocaleString("en"),(Math.round(p[3]/50)*50).toLocaleString("en"),Math.round(p[4])])],
  silent:S=>[["Spænding, kV","Spalte, mm","Tryk, bar","Felt, townsend","Ozon, gram i timen","Ozon, gram fra en kWh"],S.pts.map(p=>[n1(p[0],2),n1(p[1],2),n1(p[2],2),Math.round(p[3]),Math.round(p[4]),Math.round(p[5])])]};
const PRIZES=["","En første stjerne","To stjerner","Tre stjerner"];
// w: the window (.la-w). o: calm() and plain() say what the visitor wants to see moving, act: the living figures, won(id, stars): how many of the stars are new in the game; brings(n): what n new stars bring there (a text), go(id), back: name of the way out; race: a contest, in which the window does not go on to the end by itself
export function begin(w,id,o){
  const x=X[id],T=WORDS[id],S=x.start(),q=s=>w.querySelector(s),fig=q(".la-g"),c=q(".la-c"),map=q(".la-g>canvas"),plot=new Plot(fig,x.chart),end=q(".la-f"),out=q(".la-rd dl"),ring=q(".la-ri .on"),pct=q(".la-ri b"),words=q(".la-t p");
  let rig=null,M=null,st=null,raf=0,last=0,textAt=0,hintAt=0,hint="",stars=0,over=false,K=Math.min(devicePixelRatio||1,2.5),slow=0,seen=0,turned=0,stop=false,plot2=null,auto=0,plan=null;
  const calm=()=>o.calm();
  // ---------- numbers and words
  const tell=(t,ms=0)=>{if(t===hint)return;hint=t;hintAt=performance.now()+ms;words.textContent=$Z($D(t));const e=q(".la-t .g-fg");if(e)F.speak(e,Math.min(2400,420+24*t.length))},glad=ms=>{const e=q(".la-t .g-fg");if(e){F.turn(e,"glad");setTimeout(()=>e.isConnected&&F.turn(e,"calm"),ms)}};
  function text(now,all){
    if(!all&&now<textAt)return;textAt=now+110;if(S.turn)knobs();const R=x.reads(S);if(out.childElementCount!==2*R.length)out.innerHTML=$Z($D(R.map(()=>"<div><dt></dt><dd><b></b><span></span></dd></div>").join("")));
    R.forEach(([a,b,u,bad],i)=>{const e=out.children[i];e.classList.toggle("la-low",!!bad);const p=(s,t)=>{const y=e.querySelector(s);if(y.textContent!==t)y.textContent=$Z($D(t))};p("dt",a);p("dd b",b);p("dd span",u)});
    const l=clamp(x.live(S),0,1),s=x.id==="grid"?x.live(S):x.share(S);ring.setAttribute("stroke-dasharray",`${(l*RING).toFixed(1)} ${RING}`);pct.textContent=$Z(x.dial?$D(x.dial(S)):`${$D(Math.round(100*s))}%`);w.classList.toggle("la-hit",l>=x.stars[2]-1e-9&&x.act!=="go");
    if(!over&&now>hintAt){const t=x.hint(S);if(t!==hint)tell(t,x.act==="go"&&S.run?700:1500)}
    const b=q(".la-go");if(x.act==="go"){const on=!!S.run;if(b.dataset.on!==String(on)+S.r+S.done){b.dataset.on=String(on)+S.r+S.done;b.disabled=on;b.innerHTML=$Z($D(on?x.busy:x.id==="grid"?S.done&&!S.won[S.r]||S.dark?T.again:S.won.every(Boolean)?T.again:T.go[S.won[S.r]?Math.min(2,S.r+1):S.r]:S.done?T.again:T.go[0]))}}else{const r=x.ready(S);b.classList.toggle("la-not",!!r)}
  }
  // the sliders and buttons show what S says
  function knobs(){
    for(const k of x.knobs){const e=q(`.la-k [data-k="${k.id}"]`);if(k.kind==="slide"){const i=e.querySelector("input"),a=+i.min,b=+i.max;if(+i.value!==S[k.id])i.value=S[k.id];e.style.setProperty("--p",((S[k.id]-a)/(b-a)).toFixed(4));const t=k.val(S);e.querySelector("output").textContent=$Z($D(t));i.setAttribute("aria-valuetext",$Z($D(t)));if(k.name)e.querySelector("label").textContent=$Z($D(k.name(S)));if(k.off){const z=k.off(S);i.disabled=z;e.classList.toggle("la-off",z)}}else if(k.kind==="pick")e.querySelectorAll("button").forEach((b,i)=>{b.setAttribute("aria-checked",i===S[k.id]);b.tabIndex=i===S[k.id]?0:-1});else e.setAttribute("aria-checked",!!S[k.id])}
  }
  function change(k,v){if(S[k]===v)return;S[k]=v;seen=1;if(x.turn)x.turn(S,k);knobs();if(calm()&&!S.run)still()}
  // ---------- the chart; the map of the wind tunnel lies as a picture behind it
  function chart(){x.draw(plot,S,over);if(id==="rotor")paint(map,plot,over)}
  function paint(cv,p,all){
    const key=`${(S.pts.length)+(all?"a":"")+(p.w)}x${$D(p.h)}`;if(cv.dataset.k===key)return;cv.dataset.k=key;const W=96,H=64,pad=p.pad;cv.hidden=false;cv.width=W;cv.height=H;Object.assign(cv.style,{left:pad[3]+"px",top:pad[0]+"px",width:p.w-pad[1]-pad[3]+"px",height:p.h-pad[0]-pad[2]+"px"});
    const g=cv.getContext("2d"),I=g.createImageData(W,H),[a,b]=x.chart.x,[u,v]=x.chart.y;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const l=a+(b-a)*(i+.5)/W,t=v-(v-u)*(j+.5)/H,z=clamp(P.cp(l,t)/P.CP.max,0,1);let s=all?1:0;if(!all)for(const m of S.pts){const d=Math.hypot((l-m[0])/1.9,(t-m[1])/3.6);s=Math.max(s,clamp(1.6-1.35*d,0,1))}const n=4*(j*W+i),k=Math.floor(z*10)/10,C=shade(k);I.data[n]=C[0];I.data[n+1]=C[1];I.data[n+2]=C[2];I.data[n+3]=255*s*.96}g.putImageData(I,0,0);
  }
  // ---------- the picture
  function fit(){if(!rig)return;const r=c.getBoundingClientRect(),a=Math.round(r.width*K),b=Math.round(r.height*K);if(a&&b&&(c.width!==a||c.height!==b)){c.width=a;c.height=b}}
  function show(dt){if(!rig){if(M&&plan)plan();return}if(!c.isConnected)return;fit();M.run(rig,st,S,dt);rig.cam.half=Math.max(M.cam.half,(M.cam.wide||2.3)*c.height/c.width);rig.draw()}
  function still(){for(let i=0;i<240;i++)x.step(S,1/60);if(rig)for(let i=0;i<50;i++)M.run(rig,st,S,1/60);show(1/60);chart();text(performance.now(),true)}
  function frame(t){
    raf=0;if(stop)return;if(!w.isConnected||!w.closest("dialog")?.open){gone();return}const gap=t-last;last=t;const dt=Math.min(.05,Math.max(0,gap/1000));
    x.step(S,dt);if(S.run===false&&S.done&&S.told!==S.done+"."+S.r+"."+S.t){S.told=S.done+"."+S.r+"."+S.t;S.ready=false;finish()}
    if(!document.hidden&&!(calm()&&seen>1&&!S.run)){show(dt);seen++}chart();text(t);
    // a slow telephone gets fewer pixels, never fewer pictures
    if(rig&&gap<300){slow=slow*.94+gap*.06;if(slow>27&&turned++>45&&K>.8){K=Math.max(.8,K*.78);turned=0}}
    if(!(calm()&&!S.run&&x.act!=="go"))raf=requestAnimationFrame(frame);
  }
  const go=()=>{if(!raf&&!stop){last=performance.now();raf=requestAnimationFrame(frame)}};
  function gone(){if(stop)return;stop=true;cancelAnimationFrame(raf);clearTimeout(auto);rig&&rig.gone();rig=null;o.end&&o.end()}
  // ---------- measured: stars, the next step
  function count(){const n=starsOf(id,S.top||0),was=keep(id,n);if(n>stars){for(let i=0;i<n;i++)q(".la-h .g-3s").children[i].classList.add("on");if(n>was||stars||n)w.classList.remove("la-pop"),void w.offsetWidth,w.classList.add("la-pop");sound.play("star");S.fresh=(S.fresh||0)+(o.won?o.won(id,n):0);stars=n;glad(2200);q(".la-h .g-3s").setAttribute("aria-label",$Z(`${$D(Math.max(n,was))} af 3 stjerner`))}return n}
  function finish(){const n=count();q('[data-la="end"]').hidden=!(S.top>0||x.id!=="cells"&&S.done);if(!o.race&&(x.id==="cells"||x.id==="pile"&&S.done>0||x.id==="star"&&n===3&&S.done>0||x.id==="grid"&&S.won.every(Boolean))){clearTimeout(auto);auto=setTimeout(()=>{if(!stop&&!S.run)close()},x.id==="cells"?1600:1900)}if(x.id==="grid"&&S.done>0&&S.won[S.r]&&S.r<2)S.ready=true;if(S.dark||S.done<0)sound.play("no");return n}
  function note(){const r=x.ready(S);if(r){tell(r,1600);sound.play("no");return}x.note(S);sound.play("put");const n=count(),was=hint;chart();text(performance.now(),true);q('[data-la="end"]').hidden=false;if(calm())still();
    if(!o.race&&!over&&(n===3||x.shots&&!S.left)){clearTimeout(auto);auto=setTimeout(()=>{if(!stop&&!over)close()},1700)}else if(n&&n>(S.toldN||0)){S.toldN=n;tell(`${PRIZES[n]}! ${x.hint(S)}`,2600)}else if(was===hint)hintAt=0}
  // ---------- the end: what it means, what really happened
  function close(){
    clearTimeout(auto);over=true;const n=starsOf(id,S.top||0),i=ORDER.indexOf(id),next=ORDER[(i+1)%ORDER.length],tb=TABLE[id]?.(S),b=read()[id]||0;w.classList.add("la-over");
    const far=x.far?x.far(S):S.top?`${$D(Math.round(100*S.top))}% af det bedste, der er muligt.`:"",head=n===3?"Tre stjerner!":n?`${PRIZES[n]}. ${far}`:id==="grid"?"Byen sad i mørke.":far||"Ligningerne bag";
    end.innerHTML=$Z(`<div class="la-e1">${$D(row(n,"big"))}<h3 tabindex="-1">${$D(head)}</h3>${n===3&&id!=="grid"?`<p>${x.far?$D(far):`${$D(Math.round(100*S.top))}% af det bedste, som ligningerne tillader.`}</p>`:""}</div>${S.fresh&&o.brings?`<p class="la-br"><i class="lv-t book" aria-hidden="true"></i><span>${$D(o.brings(S.fresh))}</span></p>`:""}
<div class="la-eq">${T.law(S).map(t=>`<p>${$D(t)}</p>`).join("")}</div><figure class="la-g la-g2"><canvas hidden></canvas></figure>${CAP[id]?`<p class="la-cp">${$D(CAP[id])}</p>`:""}<h4>Hvorfor det er sådan</h4><p>${$D(T.why)}</p>${DEEP[id]?`<p><a href="game-theory.html?${DEEP[id][0]}" target="_blank" rel="noopener">${$D(DEEP[id][1])}</a></p>`:""}<h4>Hvad der virkelig skete</h4><p>${$D(T.real)}</p><h4>Hvad der er udeladt her</h4><p>${$D(T.mind)}</p>${tb&&tb[1].length?`<details><summary>Dine målinger som tabel</summary>${$D(cell(...tb))}</details>`:""}<h4>Kilder</h4><ul class="la-src">${$D(links(T.src))}</ul>
<div class="la-r2"><button type="button" class="la-go" data-do="lab" data-v="${next}">Næste: ${$D(WORDS[next].name)}</button><button type="button" class="la-b2" data-la="again">${b<3?"Igen, for tre stjerner":"Én gang til"}</button><button type="button" class="la-b2" data-do="shut">${$D(o.back)||"Luk"}</button></div>`);
    end.hidden=false;end.scrollTop=0;const g=end.querySelector(".la-g2");plot2=new Plot(g,{...x.chart});HIST[id]?.(plot2,S);x.draw(plot2,S,true);if(id==="rotor")paint(g.querySelector("canvas"),plot2,true);chart();end.querySelector("h3").focus({preventScroll:true});words.textContent=$Z(hint="");
  }
  function again(){o.go(id)}
  // ---------- hands: sliders that follow the finger wherever it lands on them, the map, the machine that one turns
  w.addEventListener("input",e=>{const k=e.target.closest(".la-sl");if(k)change(k.dataset.k,+e.target.value)});
  for(const k of w.querySelectorAll(".la-sl")){const tk=k.querySelector(".la-tk"),i=tk.querySelector("input"),set=e=>{const r=tk.getBoundingClientRect(),a=+i.min,b=+i.max,s=+i.step,v=a+(b-a)*clamp((e.clientX-r.left-15)/(r.width-30),0,1);change(k.dataset.k,clamp(+(Math.round((v-a)/s)*s+a).toFixed(4),a,b))};
    k.addEventListener("pointerdown",e=>{if(e.button||i.disabled)return;k.setPointerCapture(e.pointerId);k.classList.add("la-dn");i.focus({preventScroll:true});set(e);e.preventDefault()});k.addEventListener("pointermove",e=>{if(k.hasPointerCapture(e.pointerId))set(e)});const up=()=>k.classList.remove("la-dn");k.addEventListener("pointerup",up);k.addEventListener("pointercancel",up)}
  if(x.id==="rotor"||x.id==="haber"){fig.classList.add("la-pad");let hold=-1;const put=e=>{const[a,b]=plot.at(e.clientX,e.clientY);if(id==="rotor"){change("l",clamp(Math.round(a*10)/10,2,14));change("b",clamp(Math.round(b*5)/5,-4,16));return}if(hold<0){const d=S.o.lines.map((l,i)=>Math.hypot(plot.X(l[0][0]-273.15)-plot.X(a),plot.Y(l[0][1])-plot.Y(b)));hold=d.indexOf(Math.min(...d))}change("T"+(hold+1),clamp(Math.round(a),330,500))};
    fig.addEventListener("pointerdown",e=>{if(over||e.button)return;hold=-1;fig.setPointerCapture(e.pointerId);put(e);e.preventDefault()});fig.addEventListener("pointermove",e=>{if(fig.hasPointerCapture(e.pointerId))put(e)})}
  // on the picture one takes a thing of the machine (x.take, M.grab, M.reach) or looks at the machine from another side
  let d=null;const place=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]},put=(i,p)=>{x.move(S,i,p);if(calm()&&!raf)still()};
  c.addEventListener("pointerdown",e=>{if(!M||over||e.button)return;c.setPointerCapture(e.pointerId);const p=place(e),i=x.take?M.grab(rig,S,...p):-1;if(i>=0){const q=M.reach(rig,...p);S.held=S.pick=i;d={i,x:q?S.Q[i][0]-q[0]:0,y:q?S.Q[i][1]-q[1]:0};c.style.cursor="grabbing";sound.play("pick")}else d={x:e.clientX,y:e.clientY,az:rig&&rig.cam.az,el:rig&&rig.cam.el}});
  c.addEventListener("pointermove",e=>{if(!d||!M){if(M&&x.take&&!over&&e.pointerType==="mouse")c.style.cursor=M.grab(rig,S,...place(e))<0?"":"grab";return}if(d.i>=0){const q=M.reach(rig,...place(e));if(q)put(d.i,[q[0]+d.x,q[1]+d.y]);return}if(!rig)return;const A=M.cam;rig.cam.az=clamp(d.az-(e.clientX-d.x)*.28,A.az-42,A.az+42);rig.cam.el=clamp(d.el+(e.clientY-d.y)*.2,A.lo??3,A.hi??38);if(calm()&&!raf)show(0)});
  for(const n of["pointerup","pointercancel"])c.addEventListener(n,()=>{if(d&&d.i>=0){S.held=undefined;c.style.cursor="";sound.play("put");if(calm()&&!raf)still()}d=null});
  if(x.take)c.addEventListener("keydown",e=>{if(over)return;if(/^[1-9]$/.test(e.key)){S.pick=+e.key-1;if(calm()&&!raf)still();e.preventDefault();return}const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!k)return;e.preventDefault();if(S.pick<0)S.pick=0;const s=e.shiftKey?5:20,q=S.Q[S.pick];put(S.pick,[q[0]+k[0]*s,q[1]+k[1]*s])});
  w.addEventListener("click",e=>{const b=e.target.closest("[data-la]");if(!b)return;const a=b.dataset.la;
    if(a==="note")note();else if(a==="go"){if(S.run)return;if(id==="grid"){const r=S.won.every(Boolean)?0:S.won[S.r]&&S.done?Math.min(2,S.r+1):S.r;x.go(S,r)}else x.go(S);hint="";hintAt=0;sound.play("go");knobs();go()}
    else if(a==="pick"){change(b.parentElement.parentElement.dataset.k,+b.dataset.v);sound.play("tap")}else if(a==="flip"){change(b.dataset.k,!S[b.dataset.k]);sound.play("tap")}else if(a==="end"&&!S.run)close();else if(a==="again")again()});
  w.addEventListener("keydown",e=>{const b=e.target.closest('[role="radio"]');if(!b||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;const l=[...b.parentElement.children],i=(l.indexOf(b)+(["ArrowLeft","ArrowUp"].includes(e.key)?l.length-1:1))%l.length;l[i].focus();change(b.parentElement.parentElement.dataset.k,i);e.preventDefault()});
  // ---------- start
  if(calm())S.turn=false;x.step(S,.001);knobs();chart();text(performance.now(),true);hint="";words.textContent=$Z($D(T.ask));hintAt=performance.now()+(x.act==="go"?4200:3600);if(!calm()){const e=q(".la-t .g-fg");if(e)F.speak(e,1800)}
  // without 3D the picture of the shelf stands there
  const flat=()=>{w.classList.add("la-flat");if(x.take&&!plan)import("./plan.js").then(m=>{if(stop||!w.isConnected)return;plan=()=>m.paint(c,S,K);if(plan()){M=m;w.classList.add("la-on")}else flat()});else c.parentElement.style.backgroundImage=`url(${new URL(`${IMG}${id}.webp`,document.baseURI)})`};
  if(o.plain())flat();else Promise.all([import("../../../../../assets/js/game/lab/rig.js"),Promise.resolve().then(MACHINE[id])]).then(([R,m])=>{if(stop||!w.isConnected)return;const r=new R.Rig(c),k=new R.Kit();m.make(k);r.set(k);r.cam={...m.cam};r.box=m.box;rig=r;M=m;st=m.state();w.classList.add("la-on");if(calm())still()}).catch(e=>{console.warn(e);flat()});
  go();const me={gone,S,get rig(){return rig},step(n,dt=1/60){for(let i=0;i<n;i++){x.step(S,dt);if(rig)M.run(rig,st,S,dt)}show(0);chart();text(performance.now(),true)},close,halt(){stop=true;cancelAnimationFrame(raf)}};if(globalThis.__labtest)globalThis.__lab=me;return me;
}
// the colours of the map in the wind tunnel: one hue, from dark to light
const RAMP=[[24,52,66],[28,64,80],[32,77,95],[38,92,111],[46,107,127],[56,123,143],[70,140,159],[90,158,175],[117,177,191],[150,197,208],[196,224,230]],shade=k=>RAMP[Math.round(clamp(k,0,1)*10)];
// what others measured, drawn into the chart at the end
const HIST={wheel(p){const all=P.wheel(0,1).all,v=P.wheel(0,0).v;p.cross("old",[...P.SMEATON.under.map(([r,s])=>[r*v,s*all]),...P.SMEATON.over.map(s=>[.9144,s*all])],"la-o1",4);p.word("oldw",1.5,P.SMEATON.under[0][1]*all,"Smeaton 1759","la-q",12,14)}};
const CAP={wheel:"Linjer: hvad ligningen tillader for hvert hjul. Lyse kryds: dine målinger. Orange kryds: de andele, Smeaton målte, tegnet ved din bænks hastigheder.",rotor:"Hele kortet. Lysere er mere, krydset markerer toppen.",cells:"Det lyse bånd: hvor dine stakke kunne køre. Stiplet: antallet af stakke på den bedste vej gennem ugen.",haber:"Fuldt optrukket: gassen i de tre lejer. Stiplet: den temperatur, hvor reaktionen er hurtigst.",farm:"Linjen: din park, for hver vindretning. Svagt: rækkerne fra starten. Stiplet: de bedste pladser. Søjlerne viser, hvor ofte vinden kommer derfra.",torch:"Stiplet: ligevægten, hvad gassen bliver til, når den har tid. Fuldt optrukket: din gas' vej, op i flammen og ned igen.",sun:"Alt lys, der når jorden på en klar dag. Blå: hvad det øverste lag gør til strøm. Guld: hvad det nederste gør. Resten går tabt.",pile:"Dit forløb. Svagt: den forsigtige hånds vej. Grøn: målet. Røde prikker: her falder sikkerhedsstavene. Hver linje står for ti gange effekten af den nedenunder.",arc:"Stiplet: hvad en flamme ved hver temperatur højst kunne give. Orange kryds: Birkelands eget regnestykke fra 1906, uden løse atomer. Fuldt optrukket: din gas' vej, mens den køler af.",silent:"Én cyklus, én gang rundt. Violet: her brænder plasmaet. Gul: her er gassen mørk og lades kun op. Arealet indeni er cyklussens energi. Stiplet: figuren fra din sidste måling.",star:"Dit plasmas vej: varmere mod højre, tættere opad. Lysegrøn: her giver et stabilt plasma ti gange sin opvarmning. Mørkegrøn: fem gange. Røde prikker: her går ringen ud."};
/* made by a program from /assets/js/game/lab/lab.js, sha256 37fab6e20d816544 */
