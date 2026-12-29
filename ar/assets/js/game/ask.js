// Asks the council for its plans: in workers where the browser has them, else in short pieces on the page itself.
import {ROLES} from "./council.js";
let team=null,n=0,hear=()=>{};
const url=new URL("./council-worker.js",import.meta.url);
function hire(){
  if(team)return team;const c=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-1));
  try{team=Array.from({length:c},(_,k)=>{const w=new Worker(url,{type:"module"});w.onmessage=e=>e.data.n===n&&hear(e.data);w.onerror=()=>{if(team!=="page"){team.forEach(x=>x.terminate());team="page";last&&onPage(last)}};w.roles=ROLES.filter((_,i)=>i%c===k);return w})}catch(e){team="page"}
  return team;
}
let last=null;
async function onPage(m){
  const[{search,complete,learn},{options}]=await Promise.all([import("./council.js"),import("./story.js")]),my=m.n,wait=()=>new Promise(r=>setTimeout(r,4));await learn(m.s.world);if(my!==n)return;
  for(const i of m.list)for(const who of ROLES){const fix=i<0?null:options(m.s)[i].fix,g=search(m.s,fix,who);let r=g.next(),t=performance.now();while(!r.done){if(performance.now()-t>9){await wait();if(my!==n)return;t=performance.now()}const x=g.next();r=x.done?{done:true,value:x.value||r.value}:x}const b=complete(m.s,r.value,fix);hear({n:my,i,who,plan:b.plan,fine:b.fine,done:true,tried:b.tried})}
}
// list = the choices of the letter that need plans (-1: no letter); f(answer) is called for every better plan
export function ask(s,list,f){
  n++;hear=f;last={n,s,list};const t=hire();
  if(t==="page")onPage(last);else for(const w of t)w.postMessage({n,s,list,who:w.roles});
}
export const hurry=i=>{if(Array.isArray(team))for(const w of team)w.postMessage({first:i})};
export const quiet=()=>{n++;last=null};
/* made by a program from /assets/js/game/ask.js, sha256 acd31d2ec8e60f63 */
