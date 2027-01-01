// The main game: the contests at a machine (machine.js) on the page. A ring among the crews, the window before, the strip with the four companies above the machine while the player works at it (labroom.js), and the window after it.
import {star} from "../icons.js";
import {face} from "../cast.js";
import {esc,pct} from "../fmt.js";
import {listing} from "../join.js";
import {KINDS} from "../engine.js";
import {PLANT} from "../names.js";
import {RULE,WHO} from "./rules.js";
import * as MC from "./machine.js";
import * as Y from "./say.js";
import {token,eur} from "./hud.js";
import {more as book,MACHINE} from "./explain.js";
const CO=[0,1,2,3],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// a share of the best possible: the last steps are small ones
const part=x=>x>0?pct(Math.min(1,x),x>=.9&&x<1?1:0):"–",cent=x=>pct(x,0),three=n=>[0,1,2].map(i=>star(i<n)).join(""),row=n=>`<span class="ss" role="img" aria-label="${n} of 3 stars">${three(n)}</span>`;
export function createWorkshop(X){
  const pic=id=>`${X.up}assets/img/game/lab/${id}`,name=id=>Y.MACHINE[id],kinds=id=>listing(MC.of(id)[2].map(k=>esc(PLANT[k][0]))),open=()=>{const q=X.L&&X.L.Z.mach.open;return q&&!q.done?q:null},left0=(c,id)=>X.L.plans(KINDS.indexOf(MC.of(id)[2][0]),c),saves=(c,id)=>RULE.craft.cheap*(X.L.Z.mach.won[id].way[c]==="keep"?RULE.craft.keep:1);
  const thumb=id=>`<span class="m4-mz mw-p"><img src="${pic(id)}.webp" width="640" height="400" alt=""></span>`,left=q=>clamp((q.till-X.L.year)/MC.OPEN,0,1);
  const photo=id=>`<div class="photo"><picture><source type="image/avif" srcset="${pic(id)}.avif"><img src="${pic(id)}.webp" width="640" height="400" alt="" decoding="async"></picture><i>Illustration</i></div>`;
  let clock=true;
  // ---------- the ring among the crews: how long the machine still stands ready
  const ring=()=>{const q=open();return q?`<button type="button" class="cr mom" data-do="machine" data-f="mach" style="--p:${left(q).toFixed(2)}" aria-label="${esc(`${name(q.id)}: the contest is open until ${q.till}.`)}">${thumb(q.id)}</button>`:""};
  // ---------- the window before it
  function before(){
    const q=open();if(!q)return null;const id=q.id,more=X.L.runs(0,id),best=Object.keys(MC.GOOD).find(w=>MC.GOOD[w].includes(id)),c=WHO.indexOf(best),s=MC.seconds(id)+(more?RULE.craft.time:0);
    return{title:`${q.y}: ${name(id)}`,body:`<div class="bd">${photo(id)}<p class="ld">${Y.TASK[id]}</p>${book(MACHINE[id])}${c>0?`<p class="qt c${c}">${face(WHO[c],"glad")}<span>${Y.TRADE[id]}</span></p>`:""}<h3>What is at stake</h3><p>${Y.STAKE}</p><p>And each star of your own is a blueprint: with it one station of this kind costs you ${cent(RULE.craft.cheap)} less. So three stars help with three stations.</p><p class="nt">Stations of this kind: ${kinds(id)}.</p><h3>At the machine</h3><label class="sw"><input type="radio" name="mwc" value="1" data-do="against" data-f="mw1" ${clock?"checked":""}><span>Against the clock: ${s} seconds from your first move on, and you see what the others reach.</span></label><label class="sw"><input type="radio" name="mwc" value="0" data-do="against" data-f="mw0" ${clock?"":"checked"}><span>Without a clock: the results of the others stand at once.</span></label><p class="nt">Above the machine you see how near each company is to the best possible result. ${more?`You already run such a station, so you have ${RULE.craft.time} seconds more.`:`Whoever already runs such a station has ${RULE.craft.time} seconds more.`}</p><p class="nt">The contest is open until ${q.till}. Then your engineers go there alone. They work as well as calm rivals.</p></div>`,
      foot:`<button type="button" class="m4-b" data-do="work" data-f="go">Go to the machine</button><button type="button" class="m4-b alt" data-do="engineers" data-f="eng">Send my engineers</button>`};
  }
  // ---------- what the four have reached: a strip while they work, a list when it is over. The line below shows how near the next star is
  const near=(id,x)=>clamp(MC.grade(id,x),0,1).toFixed(3),four=(id,r,won=[])=>CO.map(c=>{const n=MC.stars(id,r[c]);return`<li class="c${c}${won.includes(c)?" win":""}" data-n="${n}" style="--w:${near(id,r[c])}">${token(c,13)}<b>${part(r[c])}</b>${row(n)}<i></i><span class="vh">${Y.BRIEF[WHO[c]]}</span></li>`}).join("");
  // r: the results of the others at the end. Answers {el, show(top, seconds, on)}
  function strip(id,r,secs){
    const el=document.createElement("div");el.className="mw-h";el.innerHTML=`<div class="mw-t" role="timer"><b></b></div><ol>${four(id,[0,0,0,0])}</ol><p class="vh" aria-live="polite"></p>`;const b=el.querySelector(".mw-t b"),L=[...el.querySelectorAll("li")],say=el.querySelector("[aria-live]");let was=null,told=99;
    const put=(l,x)=>{const t=part(x),e=l.querySelector("b"),n=MC.stars(id,x);if(e.textContent!==t){if(x>0)l.classList.remove("up"),void l.offsetWidth,l.classList.add("up");e.textContent=t;l.style.setProperty("--w",near(id,x))}if(+l.dataset.n!==n){l.dataset.n=n;l.querySelector(".ss").outerHTML=row(n)}};
    return{el,show(top,t,on){const u=secs?clamp(t/secs,0,1):1,x=CO.map(c=>c?MC.sofar(id,r[c],c,u):top),m=Math.max(...x),s=Math.max(0,Math.ceil(secs-t-1e-6)),k=secs?`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`:"";CO.forEach(c=>{put(L[c],x[c]);L[c].classList.toggle("first",x[c]>0&&x[c]>=m-1e-9)});
      if(k!==was){was=k;b.textContent=k||"∞";el.classList.toggle("last",on&&secs>0&&s<=10)}el.classList.toggle("wait",!on);for(const q of[30,10])if(on&&secs&&s<=q&&told>q){told=q;say.textContent=q===30?"30 seconds are left.":"10 seconds are left."}return s}};
  }
  const said=l=>l.win<0?Y.NOBODY:l.tie>=0?Y.SHARED:Y.WINS[l.win],asks=id=>{const q=X.L.Z.mach.open;return!!(q&&q.ask&&q.id===id)},mine=id=>{const n=left0(0,id);return`<p>${Y.PLANS(n,n?cent(saves(0,id)):"")}</p><p class="nt">Stations of this kind: ${kinds(id)}.</p>`};
  // the end, above the science of the machine: who has won, what it brings, and the way out
  function result(id){
    const l=X.L.Z.mach.log[id],won=X.L.Z.mach.won[id],ask=asks(id);return`<div class="mw-e"><h3 tabindex="-1">${said(l)}</h3><ol>${four(id,l.r,won.c)}</ol>${won.c.filter(c=>c>0).map(c=>`<p>${Y.MADE[won.way[c]||"keep"][c]}</p>`).join("")}${mine(id)}<button type="button" class="la-go" data-do="${ask?"made":"benchout"}" data-v="${ask?id:""}" data-f="go">${ask?"Decide about the patent":"Back to the game"}</button></div>`;
  }
  // ---------- the window after it: the results, and what the winner does with the patent
  function after(id){
    const L=X.L,z=L.Z.mach,l=z.log[id],won=z.won[id],ask=asks(id),R=RULE.race,n=left0(0,id);
    const P=[["keep","book","Keep it for yourself",n?`Your blueprints save twice as much: with each of them a station costs ${cent(RULE.craft.cheap*RULE.craft.keep)} less.`:"Without a star you have no blueprint, so this brings you nothing."],["sell","coin","Sell licences",`For ${R.sell[0]} years the others pay you about ${eur(R.sell[1]*CO.slice(1).reduce((s,c)=>s+(L.co[c].size||0),0))} a year, and they get as many blueprints as you.`],["share","heart","Give it to everybody",`The others get as many blueprints as you. You win trust, and for ${R.share[1]} years more homes sign up with you in all your towns.`]];
    return{title:said(l),body:`<div class="bd"><p class="ld">${name(id)}. ${Y.TASK[id]}</p><ul class="rs4">${CO.map(c=>`<li class="c${c}${won.c.includes(c)?" win":""}">${face(WHO[c],won.c.includes(c)?"glad":"calm")}<b>${part(l.r[c])}</b>${row(MC.stars(id,l.r[c]))}<i class="hb" style="--w:${near(id,l.r[c])}"></i><span>${Y.BRIEF[WHO[c]]}</span></li>`).join("")}</ul><p class="nt">100% is the best possible result.</p>${won.c.filter(c=>c>0).map(c=>`<p class="qt c${c}">${face(WHO[c],"glad")}<span>${Y.MADE[won.way[c]||"keep"][c]}</span></p>`).join("")}${mine(id)}${ask?`<h3>What do you do with the patent?</h3><ul class="ways">${P.map(([k,i,t,h])=>`<li><button type="button" data-do="owns" data-v="${k}" data-f="pt${k}"><i class="lv-t ${i}"></i><span><b>${t}</b>${h}</span></button></li>`).join("")}</ul>`:""}</div>`,
      foot:ask?"":`<button type="button" class="m4-b" data-do="onward" data-f="go">Go on</button><button type="button" class="m4-b alt" data-do="lab" data-v="${id}" data-f="see">See the machine</button>`};
  }
  // the six machines in the window of the race: who has won, how good the player was, and the blueprints that are left
  const list=()=>{const L=X.L,z=L.Z.mach;return MC.IDS.map((id,i)=>{const l=z.log[id],w=z.won[id],q=z.open&&z.open.id===id&&!z.open.done,y=MC.YEARS[i],n=l?left0(0,id):0;return`<li class="${l?"got":""}"><i class="ring" style="--p:${l?MC.grade(id,l.r[0]).toFixed(2):0}">${l&&w?w.c.map(c=>token(c,w.c.length>1?11:15)).join(""):""}</i><span><b>${name(id)}</b>${l?`${l.y}: ${w.c.length?listing(w.c.map(c=>Y.NAME[WHO[c]]),"and"):"nobody"}. Your result: ${part(l.r[0])}${n?` <em>Blueprints left: ${n}</em>`:""}`:q?`The contest is open until ${y+MC.OPEN}`:L.year>y?"There was no contest":`The contest opens in ${y}`}</span></li>`}).join("")};
  // on a card of the shelf: how much the next blueprint takes off
  const tag=p=>{const n=p.k==="n"&&p.lock===undefined?X.L.plans(p.v,0):0;return n?`<i class="pl"><span dir="ltr">−${cent(1-X.L.deft(p.v,0))}</span></i>`:""};
  return{ring,before,strip,result,after,list,tag,open,thumb,name,left,get clock(){return clock},set clock(x){clock=x},secs(){const q=open();return clock&&q?MC.seconds(q.id)+(X.L.runs(0,q.id)?RULE.craft.time:0):0}};
}
