import{$D,$P,$Z}from"../../i18n.js";// The main game: a storm flood above the map. The storm, its places, its sources and the way it is played are those of "Defend the coast" (../flood.js); the crews of the rivals, the stakes and the words are those of this game (flood.js in this folder).
import {openFlood} from "../flood.js";
import {ic} from "../icons.js";
import {face} from "../cast.js";
import {esc,pct,plus,sig} from "../fmt.js";
import {listing} from "../join.js";
import {RULE,WHO} from "../../../../../assets/js/game/four/rules.js";
import * as FL from "./flood.js";
import * as Y from "./say.js";
import {sum} from "./market.js";
import {token,strip} from "./hud.js";
const CO=[0,1,2,3],R=RULE.flood,towns=l=>listing(l.map(a=>esc(Y.AREA[a])),"and");
// what a rival says when the water comes (invented, like the rivals)
const CALL=["","“Jeg har målt digerne. Ikke ét af dem er højt nok til dette vand.”","“Et brudt dige koster mere end et helt. Mit hold er på vej.”","“Havet spørger ikke, hvis by det er. Mit hold er på vej.”"];
export function createStorm(X){
  let room=null,busy=false;
  const dress=()=>new Promise((ok,no)=>{if(document.querySelector('link[href*="earth.css"]'))return ok();const own=document.querySelector('link[rel="stylesheet"][href*="four.css"]'),l=document.createElement("link");l.rel="stylesheet";l.href=(own?own.getAttribute("href"):"../assets/css/four.css").replace(/four\.css/,"earth.css");l.onload=ok;l.onerror=()=>no(new Error("earth.css"));own?own.before(l):document.head.append($Z($D(l)))});
  // before the storm: who comes, and what the dikes decide about
  const guests=F=>F.C.filter(c=>c.own).map(c=>c.own);
  function call(F){const l=guests(F),c=l[l.length-1];return c?`<p class="df-sp">${$D(face(WHO[c],"sad"))}<span>${$D(CALL[c])}<small>${$D(Y.WHO[WHO[c]])}</small></span></p>`:""}
  function stakes(F){
    const l=guests(F);
    return`<p class="er-km">${l.length===3?"Alle tre rivaler sender et hold hver. ":(l.length===2?`${$D(Y.WHO[WHO[l[0]]])} og ${$D(Y.NAME[WHO[l[1]]])} sender et hold hver. `:(l.length?`${$D(Y.WHO[WHO[l[0]]])} sender også et hold. `:""))}Hvor et dige holder, flytter husstande over til de selskaber, der bar jorden til det, og den, der bar mest, får et kontor der. Hvor et dige brister, forlader husstande det selskab, der fører i byen, og alt arbejde der ligger stille i et halvt år.</p>`;
  }
  // after it: the earth that each company moved, and what the dikes bring the player. x: the answer of settle() in flood.js; all: also the names of the places that the sea took
  function after(x,all=false){
    const earth=CO.map(c=>sum(x.places.map(p=>p[3+c]))),most=Math.max(...earth),gone=x.places.filter(p=>!p[2]),row=(a,b,v)=>`<tr><th scope="row">${$D(a)}</th><td class="${v>0?"up":v<0?"dn":""}">${$D(b)}</td></tr>`;
    const mine=[...new Set(x.places.map(p=>p[1]))].map(a=>{const v=(x.got.find(g=>g[0]===0&&g[1]===a)||[0,0,0])[2],t=esc(Y.AREA[a]);return x.seats.some(s=>s[0]===0&&s[1]===a)?row(`Dit nye kontor i ${$D(t)}, husstande`,plus(v,pct),v):Math.abs(v)>=.005?row(`Husstande i ${$D(t)}`,plus(v,pct),v):""}).join("")+(x.wait[0]?row("Dine hold, der må vente",x.wait[0],-1):"");
    return`<h3>Flyttet jord pr. meter kyst</h3><ul class="rs4 wk-e">${CO.map(c=>`<li class="c${c}${earth[c]>.5&&earth[c]===most?" win":""}">${$D(face(WHO[c],x.got.some(g=>g[0]===c&&g[2]>.01)?"glad":"calm"))}<b>${$D(sig(earth[c],2))} m³</b><span>${$D(Y.BRIEF[WHO[c]])}</span></li>`).join("")}</ul>
<h3>Hvad det giver dig</h3>${mine?`<table class="ac"><tbody>${$D(mine)}</tbody></table>`:"<p>Ingen husstande kommer til dig, og ingen forlader dig.</p>"}${gone.length?`<p>${all?`Havet brød igennem ved ${$D(listing(gone.map(p=>esc(p[0])),"and"))}. `:""}Arbejdet i ${$D(towns(x.lost))} venter et halvt år.</p>`:""}`;
  }
  // the player leads the crews by hand, or leaves them to the team. Answers {x: what the storm has left behind, hand: by hand}
  async function play(){
    const L=X.L,z=L.Z.flood.open;if(busy||!z)return null;busy=true;let x=null;
    try{
      await dress();if(X.L!==L)return null;let first=null;const make=()=>first=FL.create(L,z.id,L.skill());X.sound.play("call");
      await new Promise(done=>{room=openFlood({app:X.app,stage:X.stage,id:z.id,calm:X.calm,say:X.say,once:true,make,team:"Lad mit hold gøre det",home:"Fortsæt",get ask(){return call(first||make())},get stakes(){return stakes(first||make())},
        tag:p=>`${L.lead[p.area]>=0?`<i class="df-tg">${$D(token(L.lead[p.area],11))}</i>`:""}<i class="df-hm" style="background:${strip(CO.map(c=>L.share[c][p.area]))}"></i>`,homes:p=>`${$D(pct(L.share[0][p.area]))} af husstandene er dine`,mark:c=>`<i class="df-cw c${c}">${$D(ic("crew",15))}</i>`,also:l=>l.map(c=>c===1?", et hold fra ingeniøren":c===2?", et hold fra kassereren":", et hold fra skovfogeden").join(""),
        pad:({r,b})=>X.stage.pad({l:10,r:r+10,t:Math.min(96,X.app.clientHeight*.13),b},true),see:l=>X.stage.frame(l),
        won(r,F){x=L.calmed(F);X.keep();return after(x)},back(){room=null;X.app.classList.remove("insea");done()}})});
    }catch(e){console.warn("storm",e)}
    finally{room=null;busy=false}
    if(X.L!==L)return null;const hand=!!x;return{x:x||team(),hand};
  }
  // the player's team does it, as well as calm rivals would
  function team(){const L=X.L,z=L.Z.flood.open;if(!z)return null;const x=L.calmed(FL.whole(L,z.id,L.skill()));X.keep();return x}
  return{play,after,dress,get open_(){return busy},get room(){return room},stop(){room?.back()}};
}
/* made by a program from /assets/js/game/four/storm.js, sha256 232dffc49fa81246 */
