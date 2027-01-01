import{$D,$P}from"../../i18n.js";// At the end of a whole game the player can give it to the research. One press on the button sends the text of record.js and the version of the rules to the open collection of games (../store.js), and nothing else. Without that press nothing leaves the device.
import {send} from "../store.js";
import {write,read} from "./record.js";
import {did} from "./habits.js";
import {VERSION} from "../../../../../assets/js/game/four/rules.js";

/** Games of the main game stand in the same collection as those of the classic one; the version in front of them is a hundred higher (tools/game/four-players.mjs reads them). */
export const MARK=100+VERSION;
/** What can be given: a whole game, counted from its first year on, in which every order was written down. "team": the team led the company for more than half of it. */
export function kind(L){
  const Z=L.Z,s=Z.co[0].stat;if(Z.game||!s.l||(s.years||0)<Math.floor(L.year)-1852)return"";
  const r=read(write(L)),n=r?r.orders.filter(o=>o.k==="woo").length:-1;if(n!==Math.round(did(L.co[0])[1]))return"";
  return 2*(s.team||0)>L.year-1850?"team":"yes";
}
export function createGive(X){
  const state=new WeakMap();let text="";
  const box=s=>s==="done"?"<p class=\"ok\">حُفظت. شكرًا: لعبتك الآن جزء من البيانات المفتوحة. تُقرأ خلال يوم.</p>":`<p><b>أعطِ هذه اللعبة للبحث.</b> تُحفظ اختياراتك فقط، من دون اسم. تُدرَّب نماذج على الألعاب لمعرفة أي الاستراتيجيات تنجح.</p><p class="nt"><a href="game.html#data">ما الذي يُحفظ، وأين</a></p><p><button type="button" class="m4-b" data-gv="send" data-f="send"${s==="busy"?" disabled":""}>${s==="busy"?"جارٍ الحفظ":(s==="no"?"حاول من جديد":"احفظ لعبتي")}</button></p>`;
  async function press(el,L){
    state.set(L,"busy");el.innerHTML=$D(box("busy"));
    try{await send(text,MARK);state.set(L,"done")}catch(e){state.set(L,"no")}
    if(state.get(L)==="done"){X.given=true;if(X.keep)X.keep();X.say("حُفظت.")}else X.say("تعذّر حفظ اللعبة. حاول من جديد لاحقًا.");
    if(el.isConnected)el.innerHTML=$D(box(state.get(L)));
  }
  /** Draws the box into the window at the end of a game. */
  function show(el){
    const L=X.L;if(!el||!L)return;const k=kind(L);if(!k)return;
    if(k==="team"){el.innerHTML="<p>قاد طاقمك شركتك في معظم هذه اللعبة، ولذلك لا تُحتسب ضمن ألعاب اللاعبين. قُد واحدة بنفسك، فتستطيع أن تساعد البحث.</p>";return}
    if(X.given&&!state.has(L))state.set(L,"done");text=write(L,X.hist);el.innerHTML=$D(box(state.get(L)));el.onclick=e=>{if(e.target.closest("[data-gv]")&&state.get(L)!=="busy")press(el,L)};
  }
  return{show};
}
/* made by a program from /assets/js/game/four/give.js, sha256 d8fb54b5cee1ae9c */
