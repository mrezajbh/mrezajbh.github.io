import{$D,$P}from"../i18n.js";// An agent plays on by itself on the map of the player: it lays its plan piece by piece, the foreman sends the builders, the ten years pass, and so on, until the player takes over.
// Its decades are marked in the text of the game ("~", code.js), so what the games teach about players counts only what players chose.
import {ic} from "./icons.js";
import * as E from "./engine.js";
import {count} from "./pieces.js";
import {mt} from "./fmt.js";
import {NAME} from "./mates.js";
import {face} from "./cast.js";
import {g,copyP,calc,REAL} from "./state.js";
const year=t=>1850+10*t,rest=ms=>new Promise(r=>setTimeout(r,ms)),looked=async()=>{while(document.hidden)await rest(500)};            // nothing is played while nobody can see it
export function createPilot(o){                                         // o: panel, mates, own (the plan of an agent for this decade), play, land, next, draw, stopped, on (is the plan open?), calm, small, say
  const el=document.createElement("div");let n=0,quick=false;
  el.className="g-pil";el.setAttribute("role","group");el.setAttribute("aria-label","وكيل يلعب");el.hidden=true;o.panel.append($D(el));
  // whole sentences for each of the three, so that every language can word them in its own way
  const PLAYS={treasurer:`⁨<span></span>⁩أمينة الخزانة تلعب`,engineer:`⁨<span></span>⁩المهندس يلعب`,forester:`⁨<span></span>⁩الحراجي يلعب`},
    ALONE={treasurer:"أمينة الخزانة تواصل اللعب وحدها. يمكنك تولّي الأمر في أي وقت.",engineer:"المهندس يواصل اللعب وحده. يمكنك تولّي الأمر في أي وقت.",forester:"الحراجي يواصل اللعب وحده. يمكنك تولّي الأمر في أي وقت."};
  function show(){
    const w=g.auto;el.hidden=!w;o.panel.parentNode.classList.toggle("auto",!!w);if(!w||el.dataset.w===w+quick)return;const f=el.contains(document.activeElement)?document.activeElement.dataset.f:null;el.dataset.w=w+quick;
    el.innerHTML=`${$D(face(w))}<b>${$D(PLAYS[w])}</b><button type="button" class="g-b sq" data-do="quick" data-f="quick" aria-pressed="${quick}" aria-label="أسرع" title="أسرع">${$D(ic("fast",21))}</button><button type="button" class="btn" data-do="halt" data-f="halt">تولَّ الأمر</button>`;if(f)el.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true});
  }
  // from the page that is open: a plan of the player for this decade makes room, and "Undo" brings it back
  function go(who){
    g.auto=who;show();o.say(ALONE[who]);if(g.phase!=="plan"){o.next();return}
    if(count(g.P))g.undo.push([copyP(g.P),g.helped]);g.P=E.plan(g.S);calc();o.draw(.3);turn();
  }
  async function turn(){                                                // the plan of a decade is open
    const my=++n,who=g.auto,ok=()=>my===n&&g.auto===who&&o.on(),t=g.S.t;show();o.mates.talk(who,NAME[who],`مقارنة الخطط لعقد ${$D(year(t))}.`);
    const x=await o.own(who);await looked();if(!ok())return;
    await o.mates.lay(x.plan,who,{quick,tried:x.tried});if(!ok())return;await rest(quick?250:900);if(!ok())return;
    await o.mates.foreman({quick});if(!ok())return;await rest(quick?350:1500);await looked();if(!ok())return;g.helped=true;g.hand[t]=who;o.play();
  }
  async function landed(){                                              // the report is open
    const my=++n,R=g.S.last,re=REAL(R.t);if(o.small())o.mates.talk(g.auto,NAME[g.auto],`انتهى عقد ${$D(year(R.t))}: ${$D(mt(R.co2.net))} مليون طن من غازات الدفيئة في السنة${re===null?"":`، ومع الخيارات الحقيقية ${$D(mt(re))}`}.`);
    await rest(quick?1300:o.calm()?4200:3600);await looked();if(my===n&&g.auto)o.next();
  }
  function stop(quiet){if(!g.auto)return;const who=g.auto;n++;g.auto="";show();if(quiet)return;o.mates.stop();o.stopped(who);o.say("أنت تلعب من جديد.")}
  function faster(){quick=!quick;show();if(quick)g.phase==="run"?o.land():o.mates.hurry()}
  return{go,turn,landed,stop,faster,show,get quick(){return quick}};
}
/* made by a program from /assets/js/game/pilot.js, sha256 d2b241f75572f1be */
