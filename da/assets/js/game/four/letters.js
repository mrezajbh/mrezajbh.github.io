import{$D,$P,$Z}from"../../i18n.js";// The main game: the letters of the chest on the page. The window with a letter, its picture, its writer and three promises; what became of the words of all four companies; the ring of the open word beside the crews; and the chest with everything that lies in it.
// The letters and what is true in them, with the sources, are those of the older game (../story.js); what a promise asks for and what it brings are rules (chest.js); its words stand in say.js.
import {ic} from "../icons.js";
import {writer,kin} from "../cast.js";
import {esc} from "../fmt.js";
import {listing} from "../join.js";
import {A,KINDS,TI} from "../engine.js";
import {STORY,letterOf} from "../story.js";
import {WHO} from "../../../../../assets/js/game/four/rules.js";
import * as CX from "./chest.js";
import * as Y from "./say.js";
import {token,pic,eur} from "./hud.js";
import {yrs} from "./shelf.js";
const CO=[0,1,2,3],TEN=t=>1850+10*t;
// a seal of wax, whole or broken
export const seal=(on=1)=>`<i class="m4-sl${on?"":" no"}" aria-hidden="true"></i>`;
const seals=n=>n>1?"2 segl":"1 segl",face=p=>p.t?`<i class="lv-t ${p.t}" aria-hidden="true"></i>`:pic(p);
// the first sentence of a letter answers to what stands on the map. Two letters of the older game answer to what the player has chosen there; here they look at the map of this game: the town on the heath, and the turbines
const stands=(L,k)=>{const B=L.now(),v=KINDS.indexOf(k);return B.C.some(c=>c.some((g,i)=>g>1e-9&&Math.floor(i/A)===v))};
const OWN={
  1:L=>L.S.r[3]>=1?"Toget er kommet, far. Det fløjter som en kedel, og hestene hader det.":L.S.w[3]>=1?"Der er en dampmaskine i landsbyen, far. Den er stærkere end ti heste, og den beder aldrig om hø.":L.S.h[3]===1?"Vi brænder kul nu, far. Stuen er varm, og vasketøjet på snoren er gråt.":"Ikke meget har ændret sig, far. Åen drejer stadig dine sten.",
  5:L=>L.S.pio[TI.electro]?"Gassen fra vores mølle er hele landets samtaleemne.":stands(L,"wind")?"De første møller, der laver strøm, står på markerne, og hver dreng vil klatre op i dem.":L.S.pio[TI.etrain]?"De vil køre tog med elektricitet, og alle har en mening om det.":"Der er lys i byernes gader, og man ser færre stjerner."};
export function createLetters(X){
  const open=()=>X.L.Z.chest.open,words=t=>{const z=X.L.Z.chest;return t===X.L.t&&z.now.some(w=>w)?z.now:z.log[TEN(t)]||null},vow=w=>Y.VOW[w.k][1](w.n);
  // a letter as it is read now. The first sentence belongs to the ten years in which it was written
  const read=t=>{const L=X.L,x=letterOf(t===L.t?L.S:{...L.S,t},t);return{...x,t,opened:t===L.t?OWN[t]?OWN[t](L):x.opened:""}};
  const photo=x=>`<figure class="m4-lt"><picture><source type="image/avif" srcset="${X.up}assets/img/game/chest/${x.pic}.avif"><img src="${X.up}assets/img/game/chest/${x.pic}.webp" width="1120" height="840" alt="" decoding="async"></picture>${$D(writer(x.t))}<figcaption><b>${$D(esc(x.who))}</b>${$D(esc(x.role))}</figcaption><i>Illustration</i></figure>`;
  const paper=(x,all)=>`<div class="m4-pp${all?" all":""}" id="m4-pp">${x.opened?`<p>${$D(esc(x.opened))}</p>`:""}<p>${$D(esc(x.said))}</p></div>${all?"":"<button type=\"button\" class=\"m4-rd\" data-do=\"unfold\" data-f=\"unfold\" aria-controls=\"m4-pp\">Læs hele brevet</button>"}`;
  const truth=x=>`<details class="m4-tr"><summary>${x.dream?"Et forestillet brev. Hvad man ved i dag":(x.other?"Et brev fra en anden verden. Hvad der virkelig skete":"Hvad der er sandt i det")}</summary><ul>${x.true.map(([a,u])=>`<li>${$D(esc(a))} <a href="${u}" rel="noopener" target="_blank">Kilde</a></li>`).join("")}</ul><p>Familien er opdigtet.</p></details>`;
  const title=x=>`${TEN(x.t)}: ${esc(x.thing)}`;
  // what has become of a word, in one sign: seals, a cross, a part, or nothing
  const end=w=>!w||w.i<0?"none":w.kept?"kept":"broken";
  const signs=(y,l)=>`<p class="m4-wd"><span>Løfterne fra ${$D(y)}:</span>${CO.map(c=>{const e=end(l[c]);return`<span class="k ${e}" role="img" aria-label="${esc(`${Y.BRIEF[WHO[c]]}: ${{none:"intet løfte",kept:/*t*/"holdt",broken:"ikke holdt"}[e]}`)}">${$D(token(c,13))}${e==="kept"?seal().repeat(l[c].p):(e==="broken"?$D(ic("close",13)):"–")}</span>`}).join("")}</p>`;
  // the window of a new letter: body and footer
  function letter(){
    const L=X.L,t=open(),x=read(t),z=L.Z.chest,was=z.log[TEN(t-1)];
    const row=(q,i)=>{const a=CX.ask(L,0,q),[n,f,p]=Y.VOW[a.k],too=[1,2,3].filter(c=>z.now[c]&&z.now[c].i===i),cost=a.k==="low"?"":!a.ok?"Du kan ikke gøre det hele endnu":a.cost?`Cirka ${$D(eur(a.cost))}, ${$D(yrs(a.years))} for ét hold`:`Cirka ${$D(yrs(a.years))} for dit bibliotek`;
      return`<li><button type="button" data-do="word" data-v="${i}" data-f="wd${i}">${$D(face(p))}<span><b>${$D(n)}</b>${$D(f(a.n))}${cost?`<small>${$D(cost)}</small>`:""}</span><span class="r"><span class="n">${seal().repeat(a.p)}<span class="vh">${$D(seals(a.p))}</span></span>${too.length?`<span class="o" role="img" aria-label="${esc(`${$D(listing(too.map(c=>Y.NAME[WHO[c]]),"and"))}: det samme løfte`)}">${too.map(c=>token(c,13)).join("")}</span>`:""}</span></button></li>`};
    return{x,title:title(x),body:`<div class="bd">${$D(photo(x))}${$D(paper(x))}${was&&was.some(w=>w&&w.i>=0)?$D(signs(TEN(t-1),was)):""}<h3>Hvad lover dit selskab frem til ${$D(TEN(t+1))}?</h3><ul class="ways wo">${z.q.map(row).join("")}</ul>${t<2||!was?`<p class="nt">Et holdt løfte giver tillid og segl, et brudt løfte koster tillid. Flest segl i en tidsalder vinder en kongekrone.</p>`:""}${$D(truth(x))}</div>`,foot:"<button type=\"button\" class=\"m4-b alt\" data-do=\"word\" data-v=\"-1\" data-f=\"wdn\">Lov ingenting</button>"};
  }
  // a letter that lies in the chest already, or the one of these ten years: what all four have promised, and what has become of it
  function old(t){
    const x=read(t),l=words(t),now=t===X.L.t;
    return{title:title(x),body:`<div class="bd">${$D(photo(x))}${$D(paper(x,true))}${l?`<h3>Løfterne fra ${$D(TEN(t))}</h3><ul class="m4-ws">${CO.map(c=>{const w=l[c],e=end(w);return`<li class="c${c}">${$D(token(c,16))}<span><b>${$D(Y.BRIEF[WHO[c]])}</b>${e==="none"?"Intet løfte.":$D(vow(w))}</span><em class="${now&&e==="broken"?"":e}">${e==="kept"?`${seal().repeat(w.p)}<span class="vh">${$D(seals(w.p))}</span>`:(e==="none"?"":(now?`${$D(w.done)} af ${$D(w.n)}`:"Ikke holdt"))}</em></li>`}).join("")}</ul>`:""}${$D(truth(x))}</div>`};
  }
  // how often the player has kept the word, since the year in which the game of the player began
  const since=()=>{const Z=X.L.Z;return Z.game?Z.game.from:Z.late||0},sum=()=>{const[k,g]=CX.count(X.L.Z,0,since());return g?`Løfter, som du har holdt: ${$D(k)} af ${$D(g)}.`:""};
  // the chest: one thing for each ten years
  function chest(){
    const L=X.L,l=STORY.map((x,t)=>({x,t,w:words(t)})),n=l.filter(e=>e.w).length;
    return`<div class="bd"><p class="ld">${n===0?"Kisten er tom. Det første brev kommer med det næste råd.":(n===1?"Der ligger ét brev i den.":`Der ligger ${$D(n)} breve i den.`)} ${$D(sum())}</p><ul class="m4-cs">${l.map(({x,t,w})=>w?`<li><button type="button" data-do="read" data-v="${t}" data-f="rd${t}"><i class="ph"><img src="${X.up}assets/img/game/chest/${x.pic}.webp" width="1120" height="840" alt="" loading="lazy" decoding="async">${$D(kin(t))}</i><span><b>${$D(TEN(t))}</b>${$D(esc(x.thing))}</span><em class="${end(w[0])}">${end(w[0])==="kept"?`${seal().repeat(w[0].p)}<span class="vh">${$D(seals(w[0].p))}</span>`:(end(w[0])==="none"||t===L.t?"":`${$D(seal(0))}<span class="vh">Ikke holdt</span>`)}</em></button></li>`:`<li class="no"><span><b>${$D(TEN(t))}</b></span></li>`).join("")}</ul></div>`;
  }
  // the open word of the player, as a ring at the end of the row of crews
  const ring=()=>{const w=X.L.Z.chest.now[0];if(!w||w.i<0)return"";return`<button type="button" class="cr gl wd${w.kept?" got":""}" data-do="said" data-f="go-word" data-n="${w.done}" style="--p:${w.kept?1:Math.min(.98,w.done/w.n).toFixed(2)}" aria-label="${esc(`Dit løfte: ${$D(vow(w))} ${w.kept?"Holdt.":`${$D(w.done)} af ${$D(w.n)}.`}`)}">${$D(face(Y.VOW[w.k][2]))}${w.kept?$D(seal()):""}</button>`};
    // an order that keeps the word carries a seal on the shelf
  const keeps=p=>p.lock===undefined&&CX.keeps(X.L.Z,0,p),mark=()=>`<i class="sr">${$D(seal())}<span class="vh">Bringer dit løfte nærmere</span></i>`;
  return{letter,old,chest,ring,vow,seals,words,sum,keeps,mark,face:w=>face(Y.VOW[w.k][2])};
}
/* made by a program from /assets/js/game/four/letters.js, sha256 b32d9e79f1670375 */
