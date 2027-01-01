// The main game: the letters of the chest on the page. The window with a letter, its picture, its writer and three promises; what became of the words of all four companies; the ring of the open word beside the crews; and the chest with everything that lies in it.
// The letters and what is true in them, with the sources, are those of the older game (../story.js); what a promise asks for and what it brings are rules (chest.js); its words stand in say.js.
import {ic} from "../icons.js";
import {writer,kin} from "../cast.js";
import {esc} from "../fmt.js";
import {listing} from "../join.js";
import {A,KINDS,TI} from "../engine.js";
import {STORY,letterOf} from "../story.js";
import {WHO} from "./rules.js";
import * as CX from "./chest.js";
import * as Y from "./say.js";
import {token,pic,eur} from "./hud.js";
import {yrs} from "./shelf.js";
const CO=[0,1,2,3],TEN=t=>1850+10*t;
// a seal of wax, whole or broken
export const seal=(on=1)=>`<i class="m4-sl${on?"":" no"}" aria-hidden="true"></i>`;
const seals=n=>n>1?"2 seals":"1 seal",face=p=>p.t?`<i class="lv-t ${p.t}" aria-hidden="true"></i>`:pic(p);
// the first sentence of a letter answers to what stands on the map. Two letters of the older game answer to what the player has chosen there; here they look at the map of this game: the town on the heath, and the turbines
const stands=(L,k)=>{const B=L.now(),v=KINDS.indexOf(k);return B.C.some(c=>c.some((g,i)=>g>1e-9&&Math.floor(i/A)===v))};
const OWN={
  1:L=>L.S.r[3]>=1?"The train has come, father. It whistles like a kettle, and the horses hate it.":L.S.w[3]>=1?"There is a steam engine in the village, father. It is stronger than ten horses, and it never asks for hay.":L.S.h[3]===1?"We burn coal now, father. The room is warm, and the washing on the line is grey.":"Little has changed, father. The stream still turns your stones.",
  5:L=>L.S.pio[TI.electro]?"The gas from our mill is the talk of the whole country.":stands(L,"wind")?"The first mills that make power stand in the fields, and every boy wants to climb them.":L.S.pio[TI.etrain]?"They want to run trains with electricity, and everybody has an opinion about it.":"There is light in the streets of the towns, and one sees fewer stars."};
export function createLetters(X){
  const open=()=>X.L.Z.chest.open,words=t=>{const z=X.L.Z.chest;return t===X.L.t&&z.now.some(w=>w)?z.now:z.log[TEN(t)]||null},vow=w=>Y.VOW[w.k][1](w.n);
  // a letter as it is read now. The first sentence belongs to the ten years in which it was written
  const read=t=>{const L=X.L,x=letterOf(t===L.t?L.S:{...L.S,t},t);return{...x,t,opened:t===L.t?OWN[t]?OWN[t](L):x.opened:""}};
  const photo=x=>`<figure class="m4-lt"><picture><source type="image/avif" srcset="${X.up}assets/img/game/chest/${x.pic}.avif"><img src="${X.up}assets/img/game/chest/${x.pic}.webp" width="1120" height="840" alt="" decoding="async"></picture>${writer(x.t)}<figcaption><b>${esc(x.who)}</b>${esc(x.role)}</figcaption><i>Illustration</i></figure>`;
  const paper=(x,all)=>`<div class="m4-pp${all?" all":""}" id="m4-pp">${x.opened?`<p>${esc(x.opened)}</p>`:""}<p>${esc(x.said)}</p></div>${all?"":'<button type="button" class="m4-rd" data-do="unfold" data-f="unfold" aria-controls="m4-pp">Read the whole letter</button>'}`;
  const truth=x=>`<details class="m4-tr"><summary>${x.dream?"An imagined letter. What is known today":x.other?"A letter from another world. What really happened":"What is true in it"}</summary><ul>${x.true.map(([a,u])=>`<li>${esc(a)} <a href="${u}" rel="noopener" target="_blank">Source</a></li>`).join("")}</ul><p>The family is invented.</p></details>`;
  const title=x=>`${TEN(x.t)}: ${esc(x.thing)}`;
  // what has become of a word, in one sign: seals, a cross, a part, or nothing
  const end=w=>!w||w.i<0?"none":w.kept?"kept":"broken";
  const signs=(y,l)=>`<p class="m4-wd"><span>The words of ${y}:</span>${CO.map(c=>{const e=end(l[c]);return`<span class="k ${e}" role="img" aria-label="${esc(`${Y.BRIEF[WHO[c]]}: ${{none:"no promise",kept:/*t*/"kept",broken:"not kept"}[e]}`)}">${token(c,13)}${e==="kept"?seal().repeat(l[c].p):e==="broken"?ic("close",13):"–"}</span>`}).join("")}</p>`;
  // the window of a new letter: body and footer
  function letter(){
    const L=X.L,t=open(),x=read(t),z=L.Z.chest,was=z.log[TEN(t-1)];
    const row=(q,i)=>{const a=CX.ask(L,0,q),[n,f,p]=Y.VOW[a.k],too=[1,2,3].filter(c=>z.now[c]&&z.now[c].i===i),cost=a.k==="low"?"":!a.ok?"You cannot do all of it yet":a.cost?`About ${eur(a.cost)}, ${yrs(a.years)} for one crew`:`About ${yrs(a.years)} for your library`;
      return`<li><button type="button" data-do="word" data-v="${i}" data-f="wd${i}">${face(p)}<span><b>${n}</b>${f(a.n)}${cost?`<small>${cost}</small>`:""}</span><span class="r"><span class="n">${seal().repeat(a.p)}<span class="vh">${seals(a.p)}</span></span>${too.length?`<span class="o" role="img" aria-label="${esc(`${listing(too.map(c=>Y.NAME[WHO[c]]),"and")}: the same word`)}">${too.map(c=>token(c,13)).join("")}</span>`:""}</span></button></li>`};
    return{x,title:title(x),body:`<div class="bd">${photo(x)}${paper(x)}${was&&was.some(w=>w&&w.i>=0)?signs(TEN(t-1),was):""}<h3>What does your company promise until ${TEN(t+1)}?</h3><ul class="ways wo">${z.q.map(row).join("")}</ul>${t<2||!was?`<p class="nt">A kept word brings trust and seals, a broken one costs trust. The most seals of an age win a crown.</p>`:""}${truth(x)}</div>`,foot:'<button type="button" class="m4-b alt" data-do="word" data-v="-1" data-f="wdn">Promise nothing</button>'};
  }
  // a letter that lies in the chest already, or the one of these ten years: what all four have promised, and what has become of it
  function old(t){
    const x=read(t),l=words(t),now=t===X.L.t;
    return{title:title(x),body:`<div class="bd">${photo(x)}${paper(x,true)}${l?`<h3>The words of ${TEN(t)}</h3><ul class="m4-ws">${CO.map(c=>{const w=l[c],e=end(w);return`<li class="c${c}">${token(c,16)}<span><b>${Y.BRIEF[WHO[c]]}</b>${e==="none"?"No promise.":vow(w)}</span><em class="${now&&e==="broken"?"":e}">${e==="kept"?`${seal().repeat(w.p)}<span class="vh">${seals(w.p)}</span>`:e==="none"?"":now?`${w.done} of ${w.n}`:"Not kept"}</em></li>`}).join("")}</ul>`:""}${truth(x)}</div>`};
  }
  // how often the player has kept the word, since the year in which the game of the player began
  const since=()=>{const Z=X.L.Z;return Z.game?Z.game.from:Z.late||0},sum=()=>{const[k,g]=CX.count(X.L.Z,0,since());return g?`Words that you have kept: ${k} of ${g}.`:""};
  // the chest: one thing for each ten years
  function chest(){
    const L=X.L,l=STORY.map((x,t)=>({x,t,w:words(t)})),n=l.filter(e=>e.w).length;
    return`<div class="bd"><p class="ld">${n===0?"The chest is empty. The first letter comes with the next council.":n===1?"One letter lies in it.":`${n} letters lie in it.`} ${sum()}</p><ul class="m4-cs">${l.map(({x,t,w})=>w?`<li><button type="button" data-do="read" data-v="${t}" data-f="rd${t}"><i class="ph"><img src="${X.up}assets/img/game/chest/${x.pic}.webp" width="1120" height="840" alt="" loading="lazy" decoding="async">${kin(t)}</i><span><b>${TEN(t)}</b>${esc(x.thing)}</span><em class="${end(w[0])}">${end(w[0])==="kept"?`${seal().repeat(w[0].p)}<span class="vh">${seals(w[0].p)}</span>`:end(w[0])==="none"||t===L.t?"":seal(0)+'<span class="vh">Not kept</span>'}</em></button></li>`:`<li class="no"><span><b>${TEN(t)}</b></span></li>`).join("")}</ul></div>`;
  }
  // the open word of the player, as a ring at the end of the row of crews
  const ring=()=>{const w=X.L.Z.chest.now[0];if(!w||w.i<0)return"";return`<button type="button" class="cr gl wd${w.kept?" got":""}" data-do="said" data-f="go-word" data-n="${w.done}" style="--p:${w.kept?1:Math.min(.98,w.done/w.n).toFixed(2)}" aria-label="${esc(`Your word: ${vow(w)} ${w.kept?"Kept.":`${w.done} of ${w.n}.`}`)}">${face(Y.VOW[w.k][2])}${w.kept?seal():""}</button>`};
    // an order that keeps the word carries a seal on the shelf
  const keeps=p=>p.lock===undefined&&CX.keeps(X.L.Z,0,p),mark=()=>`<i class="sr">${seal()}<span class="vh">Brings your word nearer</span></i>`;
  return{letter,old,chest,ring,vow,seals,words,sum,keeps,mark,face:w=>face(Y.VOW[w.k][2])};
}
