// Searches for the plans of the council away from the page, in small steps, so that a new question is heard at once.
import {search,complete} from "./council.js";
import {STORY} from "./story.js";
let jobs=[],n=0,first=-1,s=null,on=false;
const send=j=>postMessage({n,i:j.i,who:j.who,plan:j.b.plan,fine:j.b.fine,done:j.done});
export const fixOf=(s,i)=>i<0?null:STORY[s.t].opts(s)[i].fix;
function run(){
  const j=jobs.find(x=>!x.done&&x.i===first)||jobs.find(x=>!x.done);if(!j){on=false;return}
  if(!j.gen){j.fix=fixOf(s,j.i);j.gen=search(s,j.fix,j.who)}
  const t0=performance.now();let r;do{r=j.gen.next();if(r.value)j.b=r.value}while(!r.done&&performance.now()-t0<28);
  if(r.done||j.b!==j.sent){j.done=!!r.done;j.sent=j.b;complete(s,j.b,j.fix);send(j)}
  setTimeout(run,0);
}
onmessage=e=>{const m=e.data;if(m.first!==undefined){first=m.first;return}
  n=m.n;s=m.s;first=m.list[0];jobs=m.who.flatMap(who=>m.list.map(i=>({who,i})));jobs.sort((a,b)=>m.list.indexOf(a.i)-m.list.indexOf(b.i));if(!on){on=true;setTimeout(run,0)}};
