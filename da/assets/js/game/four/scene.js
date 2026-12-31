import{$D,$P,$Z}from"../../i18n.js";// The main game: a contest for a reaction as a scene above the map. The scene, its reactors and its words are those of One Denmark (one/race-view.js); the stakes are those of this game (say.js). Its style sheets are made for a page
// of their own, so they are in the document only as long as the scene is open. The clock and the map stand still meanwhile, and every trial is saved before it is shown.
import {RULE} from "../../../../../assets/js/game/four/rules.js";
import * as CT from "./contest.js";
import * as Y from "./say.js";
const SHEETS=["game-one","game-one-scenes","game-one-mol","game-one-lab","game-one-frame2"],TONE={"r-step":"pick","r-even":"put","r-run":"engine","r-pop":"star","r-burst":"burst","r-win":"gold",nope:"no",tap:"tap",coin:"coin",open:"put",vote:"knock"};
export function createScene(X){
  let on=false,words=null,links=[];
  // the words of the seven contests: needed for the window before a contest too
  const tell=()=>words||(words=import("../one/race-words.js").catch(e=>{words=null;throw e}));
  const dress=()=>{const own=document.querySelector('link[rel="stylesheet"][href*="four.css"]'),at=own?own.getAttribute("href"):"../assets/css/four.css";return Promise.all(SHEETS.map(n=>new Promise((ok,no)=>{const l=document.createElement("link");l.rel="stylesheet";l.href=at.replace(/four\.css/,n+".css");l.onload=ok;l.onerror=()=>no(new Error(n));links.push(l);if(own)own.after(l);else document.head.append($Z($D(l)))})))};
  const undress=()=>{for(const l of links)l.remove();links=[];document.body.classList.remove("o1");document.getElementById("o1")?.remove();X.app.inert=false};
  // answers the result, or null when the scene could not be shown
  async function play(){
    const L=X.L,z=L.Z.chem.open;if(on||!z||z.done)return null;on=true;const root=document.createElement("div");root.id="o1";root.className="m4-o1";root.style.cssText="position:fixed;inset:0;z-index:60;background:#081624";
    try{
      const[{raceScene}]=await Promise.all([import("../one/race-view.js"),tell(),dress()]);if(X.L!==L)return null;
      const S=CT.seats(L,L.skill()),m=z.m||(z.m=CT.begin(L,z.id,L.skill()));S.co.forEach((c,i)=>{c.money=L.co[i].money;c.trust=L.co[i].trust});S.y=z.y;X.keep();
      let out=null;const words={stake:Y.STAKE,me:Y.GET[0],both:Y.GET[1],get other(){const l=out?[out.win,out.tie].filter(c=>c>0):[],w=L.Z.chem.won[z.id];return[Y.GET[l.length>1?3:2],...l.map(c=>Y.PATENT[w&&w.way[c]||"keep"][c])].join(" ")}};
      document.body.classList.add("o1");document.body.append($Z($D(root)));X.app.inert=true;X.stage.stop(true);
      await raceScene(m,{S,years:0,words,save:()=>X.keep(),answer:m=>{out=L.settle(m,!!m.eased);X.keep();return out},sound:{play:(n)=>TONE[n]&&X.sound.play(TONE[n])}});
      return out;
    }catch(e){console.warn("contest",e);return null}
    finally{undress();X.stage.stop(false);on=false;X.awake()}
  }
  return{play,tell,get open_(){return on}};
}
/* made by a program from /assets/js/game/four/scene.js, sha256 7ca7b4076142b040 */
