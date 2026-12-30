import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the first steps. Six things, one at a time, each done once by the player's own hand; nothing is locked. The line says what to do, the place to tap glows.
// teacher(P,hud,ui): begin() at the start of a game, on(event,x) hears what the player does, line() gives the message of the running step. Who has finished or skipped it once is never asked again.
import * as R from "./rules.js";
import {town} from "./hud.js";
import {sheet,el} from "./kit.js";
import {TEACH} from "./cards.js";
const KEY="game-one-known",known=()=>{try{return localStorage.getItem(KEY)==="1"}catch{return false}},know=()=>{try{localStorage.setItem(KEY,"1")}catch{}};

export function teacher(P,hud,ui){
  let i=-1,shown=false,t0=0,glow=null,slow=0;
  const q=s=>document.querySelector(s),home=()=>P.S.co[P.me].home;
  // where the first station pays best: at home, or in a region next door
  const spot=()=>{const b=ui.best();return b?b.r:home()},first=()=>spot()===home()?`<span>${$D(TEACH[0])}</span>`:`<span>Frie husstande venter i ${$D(town(spot()))}. Tryk på området på brættet.</span>`;
  // say: the line on the board; tip: a line inside the sheet; at: the place that glows; done: which event ends the step
  // a price only counts where somebody else can be chosen
  const rivalry=()=>P.S.h[P.me].some((h,r)=>h>.05&&[0,1,2,3].some(c=>c!==P.me&&P.S.h[c][r]>.04));
  const STEP=[
    {say:first,region:1,done:e=>e==="region"||e==="order"},
    {say:first,tip:`<p class="o1-tip">${$D(TEACH[1])}</p>`,at:()=>q(".o1-sheet .o1-list .o1-card:not([aria-disabled])"),done:e=>e==="order"},
    {say:first,tip:`<p class="o1-tip">De gyldne rammer foroven viser, hvad der ændrer sig.</p>`,at:()=>q(".o1-sheet .o1-yes"),done:e=>e==="give"},
    {say:()=>`<span>${$D(TEACH[2])}</span>`,at:()=>q(".o1-run"),done:e=>e==="run"},
    {after:2,pass:3,say:()=>`<span>${$D(TEACH[3])}</span>`,done:()=>false},
    {after:3,say:()=>`<span>${$D(TEACH[5])}</span>`,at:()=>q('.o1-tabs [data-to="goals"]'),done:e=>e==="goals"},
    {after:1,when:rivalry,say:()=>`<span>${$D(TEACH[4])}</span>`,at:()=>q('.o1-tabs [data-to="price"]'),done:e=>e==="price"}];
  const quiet=()=>{hud.forget("teach");glow&&glow.classList.remove("o1-glow");glow=null;clearTimeout(slow);P.board&&T.lit&&P.board.mark(null);T.lit=false};
  const ready=()=>i>=0&&(!STEP[i].after||P.S.y>=t0+STEP[i].after)&&(!STEP[i].when||STEP[i].when());
  function show(){quiet();if(i<0||!ready())return;shown=true;const s=STEP[i];
    if(!sheet.id)hud.say({id:"teach",html:s.say(),icon:"hand",p:2.8,...(s.region?{r:spot()}:{}),act:{html:`<span>Spring over</span>`,fn:skip},ms:6e5});
    if(s.region&&P.board&&!sheet.id){P.board.mark({regions:R.NAMES.map((_,r)=>({r,text:"",off:r!==spot()&&r!==home()}))});T.lit=true}
    if(s.tip&&sheet.el&&!sheet.el.querySelector(".o1-tip")){sheet.el.querySelector(".o1-sb").prepend(el(s.tip))}
    glow=s.at?s.at():null;if(glow){glow.classList.add("o1-glow");if(sheet.el&&sheet.el.contains(glow))glow.scrollIntoView({block:"nearest"})}}
  const next=()=>{i++;shown=false;t0=P.S.y;if(i>=STEP.length)return end();show()};
  function end(){quiet();i=-1;know();hud.say(P.sound.is()?{icon:"check",html:`<span>Du kan det grundlæggende. Held og lykke.</span>`,p:2.4}:{icon:"loud",html:`<span>Du kan det grundlæggende. Vil du have musik?</span>`,act:{html:`<span>Lyd til</span>`,fn:()=>P.noise()},ms:9000,p:2.4})}
  function skip(){quiet();i=-1;know();hud.idle()}
  const T={lit:false,get on_(){return i>=0&&ready()},line(){return{id:"teach",html:STEP[i].say(),icon:"hand",act:{html:`<span>Spring over</span>`,fn:skip},ms:6e5}},
    begin(){quiet();i=-1;if(known())return hud.idle();i=0;shown=false;t0=P.S.y;show()},
    on(e,x){if(i<0)return;const s=STEP[i];if(e==="year"){if(s.pass&&P.S.y>=t0+s.after+s.pass)next();else if(s.after&&!shown&&ready())show();return}
      if(ready()&&s.done(e,x)||s.after&&s.done(e,x)){if(i===0&&e==="order")i=1;next();if(i>=0&&STEP[i].at&&sheet.id)show();return}
      // the sheet was opened again or closed: show the hint of the running step where it belongs
      if(e==="region"&&i===2){i=1}
      show()},
    closed(){if(i===1||i===2){i=0}if(i>=0)show()}};
  hud.root.addEventListener("o1:sheet",e=>{if(!e.detail.id)setTimeout(()=>{if(i>=0&&!sheet.id&&!P.busy)T.closed()},60)});
  return T}
/* made by a program from /assets/js/game/one/teach.js, sha256 3a694193fa8ae4f8 */
