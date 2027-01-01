// At the end of a whole game the player can give it to the research. One press on the button sends the text of record.js and the version of the rules to the open collection of games (../store.js), and nothing else. Without that press nothing leaves the device.
import {send} from "../store.js";
import {write,read} from "./record.js";
import {did} from "./habits.js";
import {VERSION} from "./rules.js";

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
  const box=s=>s==="done"?'<p class="ok">Saved. Thank you: your game is now part of the open data. It is read within a day.</p>':`<p><b>Give this game to the research.</b> Only your choices are saved, without a name. Models are trained on the games to find out which strategies work.</p><p class="nt"><a href="game.html#data">What is saved, and where</a></p><p><button type="button" class="m4-b" data-gv="send" data-f="send"${s==="busy"?" disabled":""}>${s==="busy"?"Saving":s==="no"?"Try again":"Save my game"}</button></p>`;
  async function press(el,L){
    state.set(L,"busy");el.innerHTML=box("busy");
    try{await send(text,MARK);state.set(L,"done")}catch(e){state.set(L,"no")}
    if(state.get(L)==="done"){X.given=true;if(X.keep)X.keep();X.say("Saved.")}else X.say("The game could not be saved. Please try again later.");
    if(el.isConnected)el.innerHTML=box(state.get(L));
  }
  /** Draws the box into the window at the end of a game. */
  function show(el){
    const L=X.L;if(!el||!L)return;const k=kind(L);if(!k)return;
    if(k==="team"){el.innerHTML="<p>Your team led your company for most of this game, so it does not count among the games of players. Lead one yourself, and it can help the research.</p>";return}
    if(X.given&&!state.has(L))state.set(L,"done");text=write(L,X.hist);el.innerHTML=box(state.get(L));el.onclick=e=>{if(e.target.closest("[data-gv]")&&state.get(L)!=="busy")press(el,L)};
  }
  return{show};
}
