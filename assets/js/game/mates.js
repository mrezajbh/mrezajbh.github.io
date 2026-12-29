// The agents on the page: what they say, and how they carry their pieces to the map. How they think stands in agents.js and council.js.
import * as B from "./pieces.js";
import {steps,apply} from "./agents.js";
import {think,forget} from "./think.js";
import {phrase} from "./dock.js";
import {ic} from "./icons.js";
import {esc,amount,plus,mt,eur,sum,ofKind} from "./fmt.js";
import {listing} from "./join.js";
import * as E from "./engine.js";
import {face,speaker,speak} from "./cast.js";
import * as W from "./names.js";
import {g,A,ALL,AREA,KINDS,copyP,halts} from "./state.js";
export const NAME={treasurer:"Treasurer",engineer:"Engineer",forester:"Forester",foreman:"Foreman"};
const rest=ms=>new Promise(r=>setTimeout(r,ms)),towns=l=>l.length===A?"in all towns":l.length>3?`in ${l.length} towns`:`in ${listing(l.map(a=>AREA[a]),"and")}`;
const LOOKS={treasurer:"The treasurer looks at your map.",engineer:"The engineer looks at your map.",forester:"The forester looks at your map."};
// a step of an agent in words
export function told(x,t=g.S.t){
  const p=B.parse(x.id);if(p.k==="pio")return B.nameOf(p);if(p.k==="link")return`${x.links.length} cables between towns`;const n=B.nameOf(p),low=n.replace(/^(?!Power-|CO)./,c=>c.toLowerCase());
  if(p.k!=="n")return`${n} ${towns(x.areas)}`;const gw=sum(x.areas.map((a,i)=>(x.shut?-x.shut[i]:x.n[i])*E.unitOf(p.v,a,t))),q=amount(p.v,gw),of=ofKind(p.v),w=towns(x.areas);return x.shut?of?`Close ${low}, ${q} ${w}`:`Close ${q} of ${low} ${w}`:of?`${low}, ${q} ${w}`:`${q} of ${low} ${w}`;
}
export function createMates(o){                                         // o: dock, stage, change, draw, say, calm, small, app, council (asks for the plans of the three), on (is the plan open?), panel
  const{dock,stage}=o;let n=0,skip=false,later=0;
  // who: an adviser, the foreman, "" for the player, or [town, decade] for a mayor; look: the mood of the face
  const talk=(who,name,text,fx="",buttons="",ms=0,look="calm")=>{dock.words(`${speaker(who,look)}<b>${esc(name)}</b><span class="am">${text}</span>${fx?`<span class="fx">${fx}</span>`:""}${buttons?`<span class="r">${buttons}</span>`:""}`,ms);if(look!=="think")speak(o.app.querySelector(".g-bub .g-fg"),Math.min(2200,500+28*text.length))};
  // carries one step to the map: the piece flies to the largest town that gets it, then it stands everywhere
  async function carry(who,x,ms,doIt,on=()=>true){
    const p=B.parse(x.id),big=x.areas.length?x.areas.slice().sort((a,b)=>p.k==="n"&&x.n?x.n[x.areas.indexOf(b)]*E.unitOf(p.v,b,g.S.t)-x.n[x.areas.indexOf(a)]*E.unitOf(p.v,a,g.S.t):E.PEOPLE[b][g.S.t]-E.PEOPLE[a][g.S.t])[0]:-1,r=dock.el.getBoundingClientRect(),x0=r.left+r.width*.5,y0=r.top+10;
    if(!skip)await dock.fly(p,big,x0,y0,ms);const was=g.last;if(!on()){stage.letGo(-1);return was}doIt();if(big>=0)stage.letGo(big,p.k==="n"?dock.key(p)+big+".":"");else stage.letGo(-1);if(!skip)for(const a of x.areas)stage.pop(a,ic("check",13),"ok");return was;
  }
  // ---------- one move
  async function move(who){
    if(!o.on()||o.busy())return;const my=++n;dock.disarm();if(o.small())o.lift("peek");talk(who,NAME[who],"looks at your map.","","",0,"think");o.say(LOOKS[who]);
    const Q=await o.council(who);if(my!==n||!o.on())return;const x=await think("move",{s:g.S,P:g.P,Q,who});if(my!==n||!o.on())return;skip=false;
    if(!x){const all=B.count(g.P);talk(who,NAME[who],all?"I would change nothing more. Play the decade.":"I would leave everything as it is.","","",5000);o.say("No change.");return}
    o.busy(1);talk(who,NAME[who],esc(told(x))+(x.pio!==undefined&&B.parse(x.id).k!=="pio"?", with its pioneer":"")+".");const was=await carry(who,x,620,()=>{o.busy(0);o.change(P=>apply(P,x))});o.busy(0);
    const fx=dock.change(was)+(x.gain===0?" · pays with the next moves":"");talk(who,NAME[who],esc(told(x))+".",fx,`<button type="button" class="g-b" data-do="agent" data-v="${who}" data-f="again${who}">Next move</button><button type="button" class="g-b" data-do="undo" data-f="aundo">${ic("undo",17)}Undo</button>`,9000,"glad");o.say(`${NAME[who]}: ${told(x)}. ${fx}`);
  }
  // ---------- a whole plan is laid out on the map, piece by piece; a tap shows the end at once. auto: the agent plays on by itself (pilot.js): the map can be moved meanwhile, and nothing asks for the player
  async function lay(goal,who,auto){
    const my=++n,L1=steps(g.S,g.P,goal),app=o.app,start=g.last;if(o.calm()||auto&&auto.quick||!L1.length){o.set(copyP(goal));o.draw(auto&&auto.quick?.5:.9);done(who,goal,start,auto);return}
    skip=false;o.busy(1);const stop=e=>{skip=true;e.stopPropagation();e.preventDefault()},key=e=>{if(["Escape","Enter"," "].includes(e.key))stop(e)};if(!auto){app.addEventListener("pointerdown",stop,true);app.addEventListener("click",stop,true);addEventListener("keydown",key,true)}
    try{for(const[i,x]of L1.entries()){if(skip||my!==n||!o.on())break;talk(who==="own"?"":who,NAME[who]||"Your plan",esc(told(x))+".",`${i+1} of ${L1.length}`);await carry(who,x,i<4?460:320,()=>{const P=copyP(g.P);apply(P,x);o.set(P);o.draw(.3)},()=>my===n);if(!skip)await rest((i<3?260:140)+(stage.flat?220:0))}}
    finally{setTimeout(()=>{app.removeEventListener("pointerdown",stop,true);app.removeEventListener("click",stop,true);removeEventListener("keydown",key,true)},skip?350:0);o.busy(0)}
    if(my!==n||!o.on())return;o.set(copyP(goal));o.draw(.3);done(who,goal,start,auto);
  }
  function done(who,goal,start,auto){if(auto){talk(who,NAME[who],`${auto.tried?`I compared ${auto.tried.toLocaleString("en-US")} plans. `:""}This one stands on the map now.`,dock.change(start));return}talk(who==="own"?"":who,NAME[who]||"Your plan","My plan stands on the map. Change what you like, or play the decade.",start?dock.change(start):"","",7000,"glad");wishes();const my=n;setTimeout(()=>{if(my===n&&o.on()&&!o.busy())o.teach()},4200)}
  // ---------- the foreman
  async function foreman(auto){
    if(!o.on()||o.busy())return;const my=++n;dock.disarm();if(o.small())o.lift("peek");talk("foreman",NAME.foreman,"counts the builders.","","",0,"think");const c=await think("crews",{s:g.S,P:g.P});if(my!==n||!o.on())return;
    const old=g.P.crew||new Uint8Array(A).fill(1);if(!c||c.every((x,a)=>x===old[a])){talk("foreman",NAME.foreman,"The builders stand well as they are.","","",auto?0:4500);return}
    const from=[],to=[];c.forEach((x,a)=>{for(let i=old[a];i<x;i++)to.push(a);for(let i=x;i<old[a];i++)from.push(a)});o.busy(1);
    for(const[i,a]of to.entries()){if(i>5||my!==n||o.calm()||stage.flat||auto&&auto.quick)break;const[x0,y0]=stage.town(from[i]);await dock.fly(B.CREWS,a,x0,y0,340);stage.letGo(a,"")}
    o.busy(0);if(my!==n||!o.on())return;const was=g.last;o.change(P=>{P.crew=c.slice();if(c.every(x=>x===1))delete P.crew});for(const a of new Set(to))stage.pop(a,`+${c[a]-old[a]} crew${c[a]-old[a]>1?"s":""}`);const fx=dock.change(was);
    talk("foreman",NAME.foreman,`${to.length} crew${to.length>1?"s go":" goes"} to ${listing([...new Set(to)].map(a=>AREA[a]),"and")}.`,fx,auto?"":`<button type="button" class="g-b" data-do="undo" data-f="fundo">${ic("undo",17)}Undo</button>`,auto?0:8000,"glad");o.say(`${to.length} crews sent. ${fx}`);
  }
  // ---------- the mayors: asked again a moment after every change
  function wishes(){clearTimeout(later);later=setTimeout(async()=>{if(!o.on()||o.busy())return;const P=g.P,l=await think("wish",{s:g.S,P});if(g.P!==P||!o.on())return;g.wish=l.map(x=>{const p=B.parse(x.id),R=E.step(g.S,B.put(copyP(P),p,x.a)).last;return{...x,text:phrase(p,x.a,1),dc:R.co2.net-g.last.co2.net,dm:R.ask-g.last.ask}});o.heard()},700)}
  function wish(a){
    const x=(g.wish||[]).find(x=>x.a===a);if(!x)return;const P=B.parse(x.id);dock.disarm();dock.place(P,a,1);stage.pop(a,face([a,g.S.t],"glad"),"fc");
  }
  const ask=a=>{const x=(g.wish||[]).find(x=>x.a===a),r=g.last.area[a],who=[a,g.S.t],no=halts(a)?`We cannot grow: there is not enough ${W.NEED[r.stop]}. `:"";if(!x){if(!no)return false;talk(who,"The mayor of "+AREA[a],no,"","",7000,"sad");return true}talk(who,"The mayor of "+AREA[a],no+`We would like ${/^\d/.test(x.text)?esc(x.text):esc(x.text).replace(/^(?!Power-|CO)./,c=>c.toLowerCase())}.`,said(x),`<button type="button" class="g-b" data-do="wish" data-v="${a}" data-f="wdo">Do it</button>`,9000,no?"sad":"calm");return true};
  return{talk,move,lay,foreman,wishes,wish,ask,hurry(){skip=true},stop(){n++;clearTimeout(later);g.wish=[];forget("wish")}};
}
export const said=x=>[Math.abs(x.dm)>=.05?plus(x.dm,eur):"",Math.abs(x.dc)>=.0005?plus(x.dc,mt)+" Mt CO₂e a year":""].filter(Boolean).join(" · ");
