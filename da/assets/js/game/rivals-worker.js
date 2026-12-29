// The three agents play the game by the clock away from the page (rivals.js), one decade after the other, in small steps.
import {live} from "./rivals.js";
import {learn} from "./council.js";
const list=[];let on=false;
async function work(){
  const m=list.shift();on=!!m;if(!m)return;if(m.world)await learn(m.world);const f=live(m),run=()=>{const t=performance.now();let r;do r=f.next();while(!r.done&&performance.now()-t<24);if(r.done){postMessage({who:m.who,id:m.id,out:r.value});work()}else setTimeout(run,0)};run();
}
onmessage=e=>{list.push(e.data);if(!on)work()};
/* made by a program from /assets/js/game/rivals-worker.js, sha256 e33a15955bd78d13 */
