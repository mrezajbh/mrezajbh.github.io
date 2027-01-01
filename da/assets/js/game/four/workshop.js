import{$D,$P,$Z}from"../../i18n.js";// The main game: the contests at a machine (machine.js) on the page. A ring among the crews, the window before, the strip with the four companies above the machine while the player works at it (labroom.js), and the window after it.
import {star} from "../icons.js";
import {face} from "../cast.js";
import {esc,pct} from "../fmt.js";
import {listing} from "../join.js";
import {KINDS} from "../engine.js";
import {PLANT} from "../names.js";
import {RULE,WHO} from "../../../../../assets/js/game/four/rules.js";
import * as MC from "./machine.js";
import * as Y from "./say.js";
import {token,eur} from "./hud.js";
import {more as book,MACHINE} from "./explain.js";
const CO=[0,1,2,3],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// a share of the best possible: the last steps are small ones
const part=x=>x>0?pct(Math.min(1,x),x>=.9&&x<1?1:0):"–",cent=x=>pct(x,0),three=n=>[0,1,2].map(i=>star(i<n)).join(""),row=n=>`<span class="ss" role="img" aria-label="${$D(n)} af 3 stjerner">${$D(three(n))}</span>`;
export function createWorkshop(X){
  const pic=id=>`${X.up}assets/img/game/lab/${id}`,name=id=>Y.MACHINE[id],kinds=id=>listing(MC.of(id)[2].map(k=>esc(PLANT[k][0]))),open=()=>{const q=X.L&&X.L.Z.mach.open;return q&&!q.done?q:null},left0=(c,id)=>X.L.plans(KINDS.indexOf(MC.of(id)[2][0]),c),saves=(c,id)=>RULE.craft.cheap*(X.L.Z.mach.won[id].way[c]==="keep"?RULE.craft.keep:1);
  const thumb=id=>`<span class="m4-mz mw-p"><img src="${pic(id)}.webp" width="640" height="400" alt=""></span>`,left=q=>clamp((q.till-X.L.year)/MC.OPEN,0,1);
  const photo=id=>`<div class="photo"><picture><source type="image/avif" srcset="${pic(id)}.avif"><img src="${pic(id)}.webp" width="640" height="400" alt="" decoding="async"></picture><i>Illustration</i></div>`;
  let clock=true;
  // ---------- the ring among the crews: how long the machine still stands ready
  const ring=()=>{const q=open();return q?`<button type="button" class="cr mom" data-do="machine" data-f="mach" style="--p:${left(q).toFixed(2)}" aria-label="${esc(`${$D(name(q.id))}: Dysten er åben indtil ${$D(q.till)}.`)}">${$D(thumb(q.id))}</button>`:""};
  // ---------- the window before it
  function before(){
    const q=open();if(!q)return null;const id=q.id,more=X.L.runs(0,id),best=Object.keys(MC.GOOD).find(w=>MC.GOOD[w].includes(id)),c=WHO.indexOf(best),s=MC.seconds(id)+(more?RULE.craft.time:0);
    return{title:`${q.y}: ${name(id)}`,body:`<div class="bd">${$D(photo(id))}<p class="ld">${$D(Y.TASK[id])}</p>${$D(book(MACHINE[id]))}${c>0?`<p class="qt c${c}">${$D(face(WHO[c],"glad"))}<span>${$D(Y.TRADE[id])}</span></p>`:""}<h3>Det er på spil</h3><p>${$D(Y.STAKE)}</p><p>Og hver af dine egne stjerner er en tegning: Med den koster ét værk af denne slags dig ${$D(cent(RULE.craft.cheap))} mindre. Tre stjerner hjælper altså med tre værker.</p><p class="nt">Værker af denne slags: ${$D(kinds(id))}.</p><h3>Ved maskinen</h3><label class="sw"><input type="radio" name="mwc" value="1" data-do="against" data-f="mw1" ${clock?"checked":""}><span>Mod uret: ${$D(s)} sekunder fra dit første træk, og du ser, hvad de andre når.</span></label><label class="sw"><input type="radio" name="mwc" value="0" data-do="against" data-f="mw0" ${clock?"":"checked"}><span>Uden ur: De andres resultater står der med det samme.</span></label><p class="nt">Over maskinen ser du, hvor tæt hvert selskab er på det bedst mulige resultat. ${more?`Du driver allerede sådan et værk, så du har ${$D(RULE.craft.time)} sekunder mere.`:`Den, der allerede driver sådan et værk, har ${$D(RULE.craft.time)} sekunder mere.`}</p><p class="nt">Dysten er åben indtil ${$D(q.till)}. Derefter går dine ingeniører derhen alene. De arbejder lige så godt som rolige rivaler.</p></div>`,
      foot:`<button type="button" class="m4-b" data-do="work" data-f="go">Gå til maskinen</button><button type="button" class="m4-b alt" data-do="engineers" data-f="eng">Send mine ingeniører</button>`};
  }
  // ---------- what the four have reached: a strip while they work, a list when it is over. The line below shows how near the next star is
  const near=(id,x)=>clamp(MC.grade(id,x),0,1).toFixed(3),four=(id,r,won=[])=>CO.map(c=>{const n=MC.stars(id,r[c]);return`<li class="c${c}${won.includes(c)?" win":""}" data-n="${n}" style="--w:${near(id,r[c])}">${$D(token(c,13))}<b>${$D(part(r[c]))}</b>${$D(row(n))}<i></i><span class="vh">${$D(Y.BRIEF[WHO[c]])}</span></li>`}).join("");
  // r: the results of the others at the end. Answers {el, show(top, seconds, on)}
  function strip(id,r,secs){
    const el=document.createElement("div");el.className="mw-h";el.innerHTML=$Z(`<div class="mw-t" role="timer"><b></b></div><ol>${$D(four(id,[0,0,0,0]))}</ol><p class="vh" aria-live="polite"></p>`);const b=el.querySelector(".mw-t b"),L=[...el.querySelectorAll("li")],say=el.querySelector("[aria-live]");let was=null,told=99;
    const put=(l,x)=>{const t=part(x),e=l.querySelector("b"),n=MC.stars(id,x);if(e.textContent!==t){if(x>0)l.classList.remove("up"),void l.offsetWidth,l.classList.add("up");e.textContent=$Z($D(t));l.style.setProperty("--w",near(id,x))}if(+l.dataset.n!==n){l.dataset.n=n;l.querySelector(".ss").outerHTML=$Z($D(row(n)))}};
    return{el,show(top,t,on){const u=secs?clamp(t/secs,0,1):1,x=CO.map(c=>c?MC.sofar(id,r[c],c,u):top),m=Math.max(...x),s=Math.max(0,Math.ceil(secs-t-1e-6)),k=secs?`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`:"";CO.forEach(c=>{put(L[c],x[c]);L[c].classList.toggle("first",x[c]>0&&x[c]>=m-1e-9)});
      if(k!==was){was=k;b.textContent=$Z($D(k)||"∞");el.classList.toggle("last",on&&secs>0&&s<=10)}el.classList.toggle("wait",!on);for(const q of[30,10])if(on&&secs&&s<=q&&told>q){told=q;say.textContent=$Z(q===30?"Der er 30 sekunder tilbage.":"Der er 10 sekunder tilbage.")}return s}};
  }
  const said=l=>l.win<0?Y.NOBODY:l.tie>=0?Y.SHARED:Y.WINS[l.win],asks=id=>{const q=X.L.Z.mach.open;return!!(q&&q.ask&&q.id===id)},mine=id=>{const n=left0(0,id);return`<p>${$D(Y.PLANS(n,n?cent(saves(0,id)):""))}</p><p class="nt">Værker af denne slags: ${$D(kinds(id))}.</p>`};
  // the end, above the science of the machine: who has won, what it brings, and the way out
  function result(id){
    const l=X.L.Z.mach.log[id],won=X.L.Z.mach.won[id],ask=asks(id);return`<div class="mw-e"><h3 tabindex="-1">${$D(said(l))}</h3><ol>${$D(four(id,l.r,won.c))}</ol>${won.c.filter(c=>c>0).map(c=>`<p>${$D(Y.MADE[won.way[c]||"keep"][c])}</p>`).join("")}${$D(mine(id))}<button type="button" class="la-go" data-do="${ask?"made":"benchout"}" data-v="${ask?id:""}" data-f="go">${ask?"Bestem over patentet":"Tilbage til spillet"}</button></div>`;
  }
  // ---------- the window after it: the results, and what the winner does with the patent
  function after(id){
    const L=X.L,z=L.Z.mach,l=z.log[id],won=z.won[id],ask=asks(id),R=RULE.race,n=left0(0,id);
    const P=[["keep","book","Behold det selv",n?`Dine tegninger sparer dobbelt så meget: Med hver af dem koster et værk ${$D(cent(RULE.craft.cheap*RULE.craft.keep))} mindre.`:"Uden en stjerne har du ingen tegning, så det giver dig intet."],["sell","coin","Sælg licenser",`I ${$D(R.sell[0])} år betaler de andre dig omkring ${$D(eur(R.sell[1]*CO.slice(1).reduce((s,c)=>s+(L.co[c].size||0),0)))} om året, og de får lige så mange tegninger som du.`],["share","heart","Giv det til alle",`De andre får lige så mange tegninger som du. Du vinder tillid, og i ${$D(R.share[1])} år vælger flere husstande dig i alle dine byer.`]];
    return{title:said(l),body:`<div class="bd"><p class="ld">${$D(name(id))}. ${$D(Y.TASK[id])}</p><ul class="rs4">${CO.map(c=>`<li class="c${c}${won.c.includes(c)?" win":""}">${$D(face(WHO[c],won.c.includes(c)?"glad":"calm"))}<b>${$D(part(l.r[c]))}</b>${$D(row(MC.stars(id,l.r[c])))}<i class="hb" style="--w:${near(id,l.r[c])}"></i><span>${$D(Y.BRIEF[WHO[c]])}</span></li>`).join("")}</ul><p class="nt">100% er det bedst mulige resultat.</p>${won.c.filter(c=>c>0).map(c=>`<p class="qt c${c}">${$D(face(WHO[c],"glad"))}<span>${$D(Y.MADE[won.way[c]||"keep"][c])}</span></p>`).join("")}${$D(mine(id))}${ask?`<h3>Hvad gør du med patentet?</h3><ul class="ways">${P.map(([k,i,t,h])=>`<li><button type="button" data-do="owns" data-v="${k}" data-f="pt${k}"><i class="lv-t ${i}"></i><span><b>${$D(t)}</b>${$D(h)}</span></button></li>`).join("")}</ul>`:""}</div>`,
      foot:ask?"":`<button type="button" class="m4-b" data-do="onward" data-f="go">Fortsæt</button><button type="button" class="m4-b alt" data-do="lab" data-v="${id}" data-f="see">Se maskinen</button>`};
  }
  // the six machines in the window of the race: who has won, how good the player was, and the blueprints that are left
  const list=()=>{const L=X.L,z=L.Z.mach;return MC.IDS.map((id,i)=>{const l=z.log[id],w=z.won[id],q=z.open&&z.open.id===id&&!z.open.done,y=MC.YEARS[i],n=l?left0(0,id):0;return`<li class="${l?"got":""}"><i class="ring" style="--p:${l?MC.grade(id,l.r[0]).toFixed(2):0}">${l&&w?w.c.map(c=>token(c,w.c.length>1?11:15)).join(""):""}</i><span><b>${$D(name(id))}</b>${l?`${$D(l.y)}: ${w.c.length?$D(listing(w.c.map(c=>Y.NAME[WHO[c]]),"and")):"nobody"}. Dit resultat: ${$D(part(l.r[0]))}${n?` <em>Tegninger tilbage: ${$D(n)}</em>`:""}`:(q?`Dysten er åben indtil ${$D(y+MC.OPEN)}`:(L.year>y?"Der var ingen dyst":`Dysten åbner i ${$D(y)}`))}</span></li>`}).join("")};
  // on a card of the shelf: how much the next blueprint takes off
  const tag=p=>{const n=p.k==="n"&&p.lock===undefined?X.L.plans(p.v,0):0;return n?`<i class="pl"><span dir="ltr">−${$D(cent(1-X.L.deft(p.v,0)))}</span></i>`:""};
  return{ring,before,strip,result,after,list,tag,open,thumb,name,left,get clock(){return clock},set clock(x){clock=x},secs(){const q=open();return clock&&q?MC.seconds(q.id)+(X.L.runs(0,q.id)?RULE.craft.time:0):0}};
}
/* made by a program from /assets/js/game/four/workshop.js, sha256 4b9bc937a5d3d5c8 */
