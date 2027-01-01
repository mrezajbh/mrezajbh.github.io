// The main game: a storm flood above the map. The storm, its places, its sources and the way it is played are those of "Defend the coast" (../flood.js); the crews of the rivals, the stakes and the words are those of this game (flood.js in this folder).
import {openFlood} from "../flood.js";
import {ic} from "../icons.js";
import {face} from "../cast.js";
import {esc,pct,plus,sig} from "../fmt.js";
import {listing} from "../join.js";
import {RULE,WHO} from "./rules.js";
import * as FL from "./flood.js";
import * as Y from "./say.js";
import {sum} from "./market.js";
import {token,strip} from "./hud.js";
const CO=[0,1,2,3],R=RULE.flood,towns=l=>listing(l.map(a=>esc(Y.AREA[a])),"and");
// what a rival says when the water comes (invented, like the rivals)
const CALL=["","“I have measured the dikes. Not one of them is high enough for this water.”","“A broken dike costs more than a whole one. My crew is on its way.”","“The sea does not ask whose town it is. My crew is on its way.”"];
export function createStorm(X){
  let room=null,busy=false;
  const dress=()=>new Promise((ok,no)=>{if(document.querySelector('link[href*="earth.css"]'))return ok();const own=document.querySelector('link[rel="stylesheet"][href*="four.css"]'),l=document.createElement("link");l.rel="stylesheet";l.href=(own?own.getAttribute("href"):"assets/css/four.css").replace(/four\.css/,"earth.css");l.onload=ok;l.onerror=()=>no(new Error("earth.css"));own?own.before(l):document.head.append(l)});
  // before the storm: who comes, and what the dikes decide about
  const guests=F=>F.C.filter(c=>c.own).map(c=>c.own);
  function call(F){const l=guests(F),c=l[l.length-1];return c?`<p class="df-sp">${face(WHO[c],"sad")}<span>${CALL[c]}<small>${Y.WHO[WHO[c]]}</small></span></p>`:""}
  function stakes(F){
    const l=guests(F);
    return`<p class="er-km">${l.length===3?"All three rivals send a crew each. ":l.length===2?`${Y.WHO[WHO[l[0]]]} and ${Y.NAME[WHO[l[1]]]} send a crew each. `:l.length?`${Y.WHO[WHO[l[0]]]} sends a crew too. `:""}Where a dike holds, homes move to the companies that carried its earth, and whoever carried the most gets an office there. Where one breaks, homes leave the company that leads the town, and all work there stops for half a year.</p>`;
  }
  // after it: the earth that each company moved, and what the dikes bring the player. x: the answer of settle() in flood.js; all: also the names of the places that the sea took
  function after(x,all=false){
    const earth=CO.map(c=>sum(x.places.map(p=>p[3+c]))),most=Math.max(...earth),gone=x.places.filter(p=>!p[2]),row=(a,b,v)=>`<tr><th scope="row">${a}</th><td class="${v>0?"up":v<0?"dn":""}">${b}</td></tr>`;
    const mine=[...new Set(x.places.map(p=>p[1]))].map(a=>{const v=(x.got.find(g=>g[0]===0&&g[1]===a)||[0,0,0])[2],t=esc(Y.AREA[a]);return x.seats.some(s=>s[0]===0&&s[1]===a)?row(`Your new office in ${t}, homes`,plus(v,pct),v):Math.abs(v)>=.005?row(`Homes in ${t}`,plus(v,pct),v):""}).join("")+(x.wait[0]?row("Your crews that must wait",x.wait[0],-1):"");
    return`<h3>Earth moved for each metre of coast</h3><ul class="rs4 wk-e">${CO.map(c=>`<li class="c${c}${earth[c]>.5&&earth[c]===most?" win":""}">${face(WHO[c],x.got.some(g=>g[0]===c&&g[2]>.01)?"glad":"calm")}<b>${sig(earth[c],2)} m³</b><span>${Y.BRIEF[WHO[c]]}</span></li>`).join("")}</ul>
<h3>What it brings you</h3>${mine?`<table class="ac"><tbody>${mine}</tbody></table>`:"<p>No homes come to you, and none leave you.</p>"}${gone.length?`<p>${all?`The sea broke through at ${listing(gone.map(p=>esc(p[0])),"and")}. `:""}Work in ${towns(x.lost)} waits for half a year.</p>`:""}`;
  }
  // the player leads the crews by hand, or leaves them to the team. Answers {x: what the storm has left behind, hand: by hand}
  async function play(){
    const L=X.L,z=L.Z.flood.open;if(busy||!z)return null;busy=true;let x=null;
    try{
      await dress();if(X.L!==L)return null;let first=null;const make=()=>first=FL.create(L,z.id,L.skill());X.sound.play("call");
      await new Promise(done=>{room=openFlood({app:X.app,stage:X.stage,id:z.id,calm:X.calm,say:X.say,once:true,make,team:"Let my team do it",home:"Go on",get ask(){return call(first||make())},get stakes(){return stakes(first||make())},
        tag:p=>`${L.lead[p.area]>=0?`<i class="df-tg">${token(L.lead[p.area],11)}</i>`:""}<i class="df-hm" style="background:${strip(CO.map(c=>L.share[c][p.area]))}"></i>`,homes:p=>`${pct(L.share[0][p.area])} of the homes are yours`,mark:c=>`<i class="df-cw c${c}">${ic("crew",15)}</i>`,also:l=>l.map(c=>c===1?", a crew of the engineer":c===2?", a crew of the treasurer":", a crew of the forester").join(""),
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
