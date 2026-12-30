import{$D,$P,$Z}from"../../i18n.js";// One Denmark, level 2: what the hardest week has more than in level 1: the part of the hydrogen stores, the three golden crowns (energy, technology, prosperity) with the numbers behind them, and what the next age brings. week-view.js plays the week and asks here.
import * as R from "./rules.js";
import * as W from "./week.js";
import * as M from "./mol.js";
import * as X from "./race.js";
import {emblem,ic,num,pct,still} from "./kit.js";
import * as T from "./cards.js";
import {CROWN2,KINDS2,REACTION,TIPS2} from "./cards-mol.js";
import {go,face,name,quote,skipper,skippable,care} from "./scenes.js";
import {goodPic} from "./book-view.js";
export const KINDS=KINDS2;
const brief=(S,c)=>T.CO[S.co[c].style].short,KEYS=["energy","tech","goods"];

// ---------- hydrogen in the week: the same week on a copy whose stores of the player are empty; what is missing there came from hydrogen
const empty=S=>{const t=R.copy(S);let n=0;for(const p of t.plants)if(p.c===0&&p.k==="hy"){p.mw=0;n++}return n?t:null};
export const plain=(S,F)=>{const t=empty(S);if(!t)return null;const l=W.forecast(t).steps.map(s=>s.have[0]);return F.steps.some((s,i)=>s.have[0]-l[i]>.01*s.need[0])?l:null};      // null: the stores are not needed in this week
export const kept={};                                               // the last week of this visit: how many hours of darkness the stores spared each home (for the end of the game)
export const without=(before,x)=>{const t=empty(before);if(!t)return null;const w=W.week(t,x.reserve);Object.assign(kept,{seed:before.seed,y:before.y,hours:(w.dark[0]-x.dark[0])*W.STEPS*3});return{have:w.steps.map(s=>s.have[0]),dark:w.dark[0]}};
export const saved=h=>h*60<1.5?`<p>Din brint holdt lyset tændt.</p><p class="o1-soft">Uden den ville hver af dine husstande have været i mørke i ét minut.</p>`:h<1?`<p>Din brint holdt lyset tændt.</p><p class="o1-soft">Uden den ville hver af dine husstande have været i mørke i ${$D(Math.round(h*60))} minutter.</p>`:num(h)==="1"?`<p>Din brint holdt lyset tændt.</p><p class="o1-soft">Uden den ville hver af dine husstande have været i mørke i én time.</p>`:`<p>Din brint holdt lyset tændt.</p><p class="o1-soft">Uden den ville hver af dine husstande have været i mørke i ${$D(num(h))} timer.</p>`;

// ---------- three golden crowns, one after the other: how each company stands, then the crown flies to the best
export async function crowns({S,st,X:x,before}){
  const n=M.RULE2.crowns[R.age(S.y-1)],l=M.standing(before,x.dark),held=l.held,homes=[0,1,2,3].map(c=>R.homesOf(S,c)),was=[0,1,2,3].map(c=>R.points(before,c)),pts=[...was],small=c=>R.homesOf(before,c)<M.RULE2.floor;
  const val={energy:c=>pct(l[c].energy),tech:c=>num(Math.max(0,100*l[c].tech),3),goods:c=>pct(l[c].goods)};
  const what={energy:"Husstande med lys gennem ugen",tech:"Resultater i tidsalderens dyster, 35 mere for et patent",goods:"Gennemsnit for denne tidsalder, brændstof tæller dobbelt"};
  const best=k=>Math.max(1e-9,...[0,1,2,3].map(c=>l[c][k]));
  st.e.classList.replace("after","crown");st.e.classList.add("three");st.title(`Tre kongekroner, ${$D(n)} point for hver`,"");
  const col=c=>`<div class="o1-s-col" data-c="${c}" style="--c:var(--o1-${S.co[c].style})"><span class="o1-s-cv"></span><span class="o1-k3-bar"><i></i></span><div class="o1-s-got">${"<i></i>".repeat(3)}</div>${$D(face(S.co[c]))}<small>${$D(brief(S,c))}</small><b class="o1-s-pts">${$D(was[c])}</b></div>`;
  st.snd("crown3",{gain:.7});st.set(`<div class="o1-s-give"><div class="o1-s-crown"></div><b></b><small></small></div><div class="o1-s-cols">${[0,1,2,3].map(col).join("")}</div><div class="o1-s-say" hidden></div><div class="o1-s-word"></div>`,skipper);skippable(st);
  const g=st.q(".o1-s-give"),big=st.q(".o1-s-crown");
  for(const k of KEYS){const w=x.won[k];st.e.querySelectorAll(".o1-s-col").forEach(e=>{const c=+e.dataset.c,out=small(c)||held[k]===c;e.classList.remove("best");e.classList.toggle("no",out);e.querySelector(".o1-s-cv").innerHTML=$Z($D(small(c)?"<small>for lille</small>":held[k]===c?"<small>vandt sidst</small>":`<b>${$D(val[k](c))}</b>`));e.style.setProperty("--h",Math.max(0,Math.min(1,l[c][k]/best(k))))});
    big.innerHTML=$Z($D(goodPic(k)));g.querySelector("b").textContent=$Z($D(CROWN2[k].name));g.querySelector("small").textContent=$Z($D(what[k]));g.classList.remove("fly");if(!still()&&!st.fast)big.animate([{transform:"scale(.3)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:300,easing:"cubic-bezier(.2,1.4,.4,1)"});
    await st.wait(1500);if(w<0){st.say("<p>Ingen vinder den.</p>");g.querySelector("small").textContent="Ingen kan vinde den denne gang.";await st.wait(900);continue}
    const e=st.q(`.o1-s-col[data-c="${w}"]`),slot=e.querySelector(".o1-s-got>i:not(.on)");e.classList.add("best");st.snd("crown",{pan:(w-1.5)/2});
    if(!still()&&!st.fast){const a=big.getBoundingClientRect(),z=slot.getBoundingClientRect(),dx=z.left+z.width/2-a.left-a.width/2,dy=z.top+z.height/2-a.top-a.height/2,q=30/big.firstElementChild.getBoundingClientRect().width;const an=big.animate([{transform:"none"},{transform:`translate(${dx*.45}px,${dy*.25-30}px) scale(.8)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${q})`}],{duration:560,easing:"cubic-bezier(.4,0,.5,1)"});await Promise.race([an.finished.catch(()=>{}),st.wait(560)])}
    slot.className="on";slot.innerHTML=$Z($D(goodPic(k)));pts[w]+=n;e.querySelector(".o1-s-pts").textContent=$Z($D(pts[w]));if(!still()&&!st.fast)e.querySelector(".o1-s-pts").animate([{transform:"scale(1.5)"},{transform:"none"}],260);g.classList.add("fly");st.say(`${name(S,w)}: ${CROWN2[k].name}`);await st.wait(620)}
  // the new order: the leader first
  await st.wait(250);const cols=st.q(".o1-s-cols"),e=[...cols.children],from=e.map(q=>q.getBoundingClientRect().left),order=[0,1,2,3].sort((a,b)=>pts[b]-pts[a]||homes[b]-homes[a]);order.forEach(c=>cols.append($Z($D(e[c]))));e.forEach((q,c)=>{q.classList.remove("best","no");q.querySelector(".o1-s-cv").innerHTML=$Z($D(order[0]===c?ic("crown",22):""));q.classList.toggle("first",order[0]===c);if(!still()&&!st.fast)q.animate([{transform:`translateX(${from[c]-q.getBoundingClientRect().left}px)`},{transform:"none"}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"})});
  const mine=KEYS.filter(k=>x.won[k]===0),me=pts[0],first=order[0],lead=me-pts[order.find(c=>c!==0)],y=st.q(".o1-s-say");
  const a=mine.length===0?"<p>Ingen kongekrone til dig denne gang.</p>":mine.length===1?`<p>Du vinder én kongekrone: <b>${$D(CROWN2[mine[0]].name)}</b>.</p>`:mine.length===2?`<p>Du vinder to kongekroner: <b>${$D(CROWN2[mine[0]].name)}</b> og <b>${$D(CROWN2[mine[1]].name)}</b>.</p>`:"<p>Alle tre kongekroner er dine.</p>";
  const b=lead>0?lead===1?"<p>Du fører med ét point.</p>":`<p>Du fører med ${$D(lead)} point.</p>`:lead===0&&pts[first]===me?`<p>Du deler føringen med ${$D(me)} point. Flest husstande afgør det.</p>`:`<p>${$D(name(S,first))} fører med ${$D(pts[first])} point. Du har ${$D(me)}.</p>`;
  const again=mine.length&&S.y<R.Y1?mine.length===1?`<p>Ingen vinder den samme kongekrone to gange i træk. Gå efter en anden nu.</p>`:"<p>Ingen vinder den samme kongekrone to gange i træk.</p>":"";
  y.className="o1-s-say "+(mine.length?"good":"plain");y.innerHTML=$Z(a+(b+again).replaceAll("<p>",'<p class="o1-soft">'));y.hidden=false;g.hidden=true;st.e.classList.add("done");
  const got=c=>KEYS.filter(k=>x.won[k]===c).length,star=[1,2,3].sort((a,b)=>got(b)-got(a)||pts[b]-pts[a])[0],talker=got(star)?star:order.filter(c=>c)[2];st.q(".o1-s-word").innerHTML=$Z($D(quote(S,talker,got(star)?"crown":"trail")));care(st.e);
  st.title("Den nye stilling","");st.say(a+" "+b);
  if(mine.length)st.snd("won");st.set(undefined,go(S.y<R.Y1?"Videre til næste tidsalder":"Se slutningen"));st.calm();await st.press()}

// ---------- the door to the next age: its contests, what a crown is worth, one hint
export const points=a=>M.RULE2.crowns[a];
export const contests=(S,a)=>Object.entries(X.CONTEST).filter(([y])=>+y>=S.y&&+y<=R.AGES[a]).map(([y,id])=>`<li>${$D(ic("flask",26))}<b>${$D(REACTION[id])}</b><small>dyst i ${$D(y)}</small></li>`).join("");
export const tip=(S,a)=>TIPS2[(S.seed+a)%TIPS2.length];
/* made by a program from /assets/js/game/one/week-mol.js, sha256 5d08e554d1df7155 */
