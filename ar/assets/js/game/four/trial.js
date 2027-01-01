// Whole games in the background. The page loads this module and asks it for games; as a worker of its own the same module plays them, from 1850 to 2050, and answers who came first and how warm the Earth became.
// Habits are one step from 0 to 4 for each of the 17 habits of habits.js. The games have numbers: game 5 is the same game for all habits, so two sets of habits can be compared.
import {game} from "./play.js";
import {WHO} from "../../../../../assets/js/game/four/rules.js";
import {units,usual} from "./habits.js";

/** Game i with these habits: who came first (0 you, 1 to 3 the rivals, -1 nobody because it became too warm), and the warming at its end. */
export const one=(h,level,i)=>{const r=game({seed:800011+7*i,level,how:"careful",habits:usual(h)?"usual":units(h)});return[r.lost?-1:WHO.indexOf(r.win),r.deg]};
/** A few workers that play the games of a list [habits, level, i] and answer one after the other: done(i, result). The function that comes back ends them. */
export function crew(list,done,fail){
  const W=[],stop=()=>W.splice(0).forEach(w=>w.terminate());let at=0;
  try{for(let n=Math.min(list.length,3,Math.max(1,(navigator.hardwareConcurrency||2)-1));n>0;n--){const w=new Worker(import.meta.url,{type:"module"}),next=()=>{if(at<list.length)w.postMessage(list[at++])};W.push(w);w.onmessage=e=>{if(!W.includes(w))return;next();done(...e.data)};w.onerror=()=>{if(!W.length)return;stop();fail()};next()}}catch(e){stop();fail()}
  return stop;
}
if(typeof WorkerGlobalScope!=="undefined"&&self instanceof WorkerGlobalScope)self.onmessage=e=>{const[h,level,i]=e.data;self.postMessage([i,one(h,level,i)])};
/* made by a program from /assets/js/game/four/trial.js, sha256 de442f587eaefdc7 */
