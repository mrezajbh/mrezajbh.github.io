// Searches for the plans of the council away from the page, in small steps, so that a new question is heard at once.
import {search,complete,learn} from "./council.js";
import {enter} from "./engine.js";
import {options} from "./story.js";
let jobs=[],n=0,first=-1,s=null,on=false;
const send=j=>postMessage({n,i:j.i,who:j.who,plan:j.b.plan,fine:j.b.fine,done:j.done,tried:j.b.tried});
export const fixOf=(s,i)=>i<0?null:options(s)[i].fix;
function run(){
  const j=jobs.find(x=>!x.done&&x.i===first)||jobs.find(x=>!x.done);if(!j){on=false;return}
  if(!j.gen){j.fix=fixOf(s,j.i);j.gen=search(s,j.fix,j.who)}
  const t0=performance.now();let r;do{r=j.gen.next();if(r.value)j.b=r.value}while(!r.done&&performance.now()-t0<28);
  if(r.done||j.b!==j.sent){j.done=!!r.done;j.sent=j.b;complete(s,j.b,j.fix);send(j)}
  setTimeout(run,0);
}
onmessage=async e=>{const m=e.data;if(m.first!==undefined){first=m.first;return}
  if(m.s.world){n=m.n;jobs=[];await learn(m.s.world);if(n!==m.n)return}enter(m.s.world||0);
  n=m.n;s=m.s;first=m.list[0];jobs=m.who.flatMap(who=>m.list.map(i=>({who,i})));jobs.sort((a,b)=>m.list.indexOf(a.i)-m.list.indexOf(b.i));if(!on){on=true;setTimeout(run,0)}};
/* made by a program from /assets/js/game/council-worker.js, sha256 335a9f2875441c5b */
