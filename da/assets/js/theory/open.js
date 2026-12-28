import{$D,$P,$Z}from"../i18n.js";// "Open a number": a result of the game, a decade, and then card under card the equations that make it (tree.js), down to the papers.
import {$,num,still} from "./kit.js";
const WHO={own:"Dit spil",best:"Bedste spil",real:"Det virkelige Danmark"},ORDER=["warm","bill","wel"],TINT={warm:"#d9912b",bill:"#9b86f2",wel:"#16a88c"},YEAR=t=>1850+10*t;
// a value with its unit: three digits that count, a part of one as per cent
export function show(v,u=""){
  if(u==="part")return num(100*v,Math.abs(v)<.1?1:0)+"%";
  if(v===1e-6||v===1e-9||v===1e-3)return{[1e-6]:"10⁻⁶",[1e-9]:"10⁻⁹",[1e-3]:"10⁻³"}[v];
  const a=Math.abs(v);let k=a>=100||a===0?0:a>=10?1:a>=1?2:a>=.1?3:a>=.01?3:Math.min(6,2-Math.floor(Math.log10(a)));if(Number.isInteger(v))k=0;
  return num(v,k)+(u==="%"?"%":u?" "+u:"");
}
// own(), best(): the games as text; load(): the module tree.js. from: {who, what, at (decade), way (which part was opened on each card)}; told(who, what, decade, way): for the address of the page
export function open(box,{own,best,load,from={},told=()=>{}}){
  let who=WHO[from.who]?from.who:own()?"own":"best",what=ORDER.includes(from.what)?from.what:"warm",at=from.at>=0&&from.at<20?from.at:null,way=from.way||[],L=null,path=[],job=0;const kept={};
  box.innerHTML=$Z(`<div class="th-win th-o"><div class="th-top th-pair"><div class="th-seg" role="group" aria-label="Hvilket Danmark">${Object.entries(WHO).map(([k,n])=>`<button type="button" data-who="${k}">${$D(n)}</button>`).join("")}</div><div class="th-seg" role="group" aria-label="Hvilket resultat">${ORDER.map(k=>`<button type="button" data-what="${k}">${$D({warm:"Opvarmning",bill:"Penge",wel:"Levestandard"}[k])}</button>`).join("")}</div></div>
   <div class="th-dec"><p class="th-dl"></p><div class="th-db" role="group" aria-label="Årtier. Vælg et."></div><div class="th-dx" aria-hidden="true"><i>1850</i><i>1900</i><i>1950</i><i>2000</i><i>2050</i></div></div><div class="th-st"></div></div>`);
  const bars=$(".th-db",box),line=$(".th-dl",box),pile=$(".th-st",box);
  async function pick(){
    for(const b of box.querySelectorAll("[data-who]"))b.setAttribute("aria-pressed",b.dataset.who===who);for(const b of box.querySelectorAll("[data-what]"))b.setAttribute("aria-pressed",b.dataset.what===what);
    const me=++job,text=who==="own"?own():who==="best"?await best():null;
    if(who==="own"&&!text){L=null;bars.innerHTML="";line.innerHTML="";pile.innerHTML=`<div class="th-cd"><p class="sy">Du har endnu intet spil i denne browser. Spil nogle årtier, og åbn så dine egne tal her.</p><p class="so"><a href="../game.html">Spil spillet</a></p></div>`;return}
    const key=text||"real";if(!kept[key]){if(!L)pile.innerHTML=`<p class="th-wa">Motoren spiller årtierne igen …</p>`;const T=await load(),o=[];try{for(const c of T.decades(text)){o.push(c);await new Promise(r=>setTimeout(r));if(me!==job)return}}catch{pile.innerHTML=`<p class="th-wa">Dette spil kunne ikke læses.</p>`;return}kept[key]=o}
    if(me!==job)return;L=kept[key];if(at===null||at>=L.length)at=Math.min(L.length-1,who==="real"?11:17);path=[];draw();
  }
  let roots=null;
  async function draw(){
    const T=await load();roots=T.ROOTS;const V=L.map(roots[what].v),lo=Math.min(0,...V),hi=Math.max(...V,what==="wel"?100:0)*1.06,h=v=>100*(v-lo)/(hi-lo);
    bars.style.setProperty("--c",TINT[what]);
    bars.innerHTML=$Z([...Array(20).keys()].map(t=>t<L.length?`<button type="button" data-t="${t}" aria-pressed="${t===at}" aria-label="${$D(YEAR(t))}'erne: ${$D(show(V[t],{warm:"°C",bill:"mia. €",wel:"%"}[what]))}"><i style="bottom:${h(Math.min(0,V[t]))}%;height:${Math.max(.8,Math.abs(h(V[t])-h(0)))}%"></i></button>`:"<span></span>").join("")+(lo<0?`<u style="bottom:${h(0)}%"></u>`:"")+(what==="wel"?`<u class="dash" style="bottom:${h(100)}%"></u>`:""));
    line.innerHTML=$Z($D(what==="warm"?`Fra 1850 til ${$D(YEAR(L.length-1))}'erne tilsammen <b>${$D(show(L[L.length-1].S.deg,"°C"))}</b>, hvis hele verden havde levet som dette Danmark. Tryk på et årti.`:what==="bill"?`Energiregningen for hvert årti. Tryk på et.`:`Hvad der er tilbage efter energiregningen, sammenlignet med de virkelige danskere (linjen ved 100%). Tryk på et årti.`));
    for(const b of bars.querySelectorAll("button"))b.onclick=()=>{at=+b.dataset.t;for(const x of bars.querySelectorAll("button"))x.setAttribute("aria-pressed",x===b);cards()};
    cards();
  }
  const part=(x,i)=>x.how==="sum"?x.p[i]:x.p[i][1],bare=x=>!x.how&&!x.say&&!(x.src&&x.src.length);
  function cards(from=0){
    // the way that was opened stays open when the decade changes, as far as the same parts exist
    let x=roots[what].f(L[at]),o=[x];for(const i of way){if(!x.how||!x.p[i])break;x=part(x,i);path.push(x.n)}way=[];x=o[0];
    const names=path.slice(),ix=[];path=[];for(const n of names){if(!x.how)break;const i=(x.how==="sum"?x.p:x.p.map(y=>y[1])).findIndex(y=>y.n===n);if(i<0)break;x=part(x,i);path.push(n);ix.push(i);o.push(x)}told(who,what,at,ix);
    pile.innerHTML=$Z($D(o.map((x,d)=>card(x,d,path[d])).join("")));
    pile.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const d=+b.dataset.d,n=o[d];const y=part(n,+b.dataset.p);const same=path[d]===y.n;path=path.slice(0,d);if(!same)path.push(y.n);cards(d+1);
      const f=pile.children[d]&&pile.children[d].querySelector(`[data-p="${b.dataset.p}"]`);if(f)f.focus({preventScroll:true});const c=pile.children[d+1];if(c&&!same){if(!still())c.classList.add("in");const r=c.getBoundingClientRect(),low=innerHeight-24;if(r.bottom>low)scrollBy({top:Math.min(r.bottom-low,r.top-90),behavior:still()?"instant":"smooth"})}});
  }
  function card(x,d,on){
    const head=`<div class="hd"><span>${d?$D(x.n):`${$D(x.n)}, ${$D(YEAR(at))}'erne`}</span><b>${x.as?$D(show(...x.as)):$D(show(x.v,x.u))}</b></div>`;let body="";
    if(x.how==="sum"){const P=x.p.map((y,i)=>[y,i]).sort((a,b)=>Math.abs(b[0].v)-Math.abs(a[0].v)),m=Math.max(1e-12,...P.map(([y])=>Math.abs(y.v)));
      body=`<div class="ro">${P.map(([y,i])=>`<button type="button" data-d="${d}" data-p="${i}" aria-expanded="${y.n===on}"${bare(y)?" disabled":""}><span class="a">${$D(y.n)}</span><span class="v">${$D(show(y.v,y.u))}</span><i class="${y.v<0?"mi":""}" style="width:${Math.max(.6,100*Math.abs(y.v)/m)}%"></i></button>`).join("")}</div>`}
    if(x.how==="mul")body=`<div class="mu">${x.p.map(([s,y],i)=>y.hid?"":`<button type="button" data-d="${d}" data-p="${i}" aria-expanded="${y.n===on}"${bare(y)?" disabled":""}>${s?`<em>${$D(s)}</em>`:""}<b>${$D(show(y.v,y.u==="part"||y.u==="%"?y.u:""))}</b>${y.u&&y.u!=="part"&&y.u!=="%"?`<span class="u">${$D(y.u)}</span>`:""}<span class="a">${$D(y.n)}</span></button>`).join("")}</div>${x.p.filter(([,y])=>y.hid).map(([,y])=>`<p class="un">${$D(y.n)}</p>`).join("")}`;
    const src=(x.src||[]).filter(Boolean),far=u=>u[0]==="h"&&u.startsWith("http")?' rel="noopener" target="_blank"':"";
    return `<div class="th-cd${x.how?"":" lf"}">${$D(head)}${$D(body)}${x.say?`<p class="sy">${$D(x.say)}</p>`:""}${src.length?`<p class="so">${src.map(([n,u])=>`<a href="${u}"${far(u)}>${$D(n)}</a>`).join("")}</p>`:""}</div>`;
  }
  for(const b of box.querySelectorAll("[data-who]"))b.onclick=()=>{who=b.dataset.who;pick()};
  for(const b of box.querySelectorAll("[data-what]"))b.onclick=()=>{what=b.dataset.what;path=[];for(const x of box.querySelectorAll("[data-what]"))x.setAttribute("aria-pressed",x===b);if(L)draw()};
  pick();return{go(w,k,t){who=w;what=k;at=t;return pick()},get path(){return path}};
}
/* made by a program from /assets/js/theory/open.js, sha256 91319b71a728ad52 */
