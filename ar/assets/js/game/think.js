// Asks the agents: in a worker where the browser has them, else in short pieces on the page itself.
let w=null,n=0;const wait={};
function hire(){if(w)return w;try{w=new Worker(new URL("./agents-worker.js",import.meta.url),{type:"module"});w.onmessage=e=>{const x=wait[e.data.job];if(x&&x.n===e.data.n){delete wait[e.data.job];x.ok(e.data.out)}};w.onerror=()=>{w="page";for(const k in wait){const x=wait[k];delete wait[k];here(x.m).then(x.ok)}}}catch(e){w="page"}return w}
async function here(m){if(m.s.world)await import("./council.js").then(x=>x.learn(m.s.world));const{JOBS}=await import("./agents.js"),{g,calc}=await import("./state.js"),f=JOBS[m.job.split(":")[0]](m);for(;;){const keep=[g.S,g.P,g.R,g.last],r=f.next();[g.S,g.P,g.R,g.last]=keep;if(r.done)return r.value;await new Promise(ok=>setTimeout(ok,0))}}
// job: move, wish, crews or race:…; the answer of an older question of the same job never comes
export function think(job,m){const q={job,n:++n,...m};return new Promise(ok=>{wait[job]={n,ok,m:q};const t=hire();if(t==="page"){const my=n;here(q).then(x=>wait[job]?.n===my&&ok(x))}else t.postMessage(q)})}
export const forget=job=>{delete wait[job];if(w&&w!=="page")w.postMessage({job,n:++n,s:{world:0},stop:true})};
/* made by a program from /assets/js/game/think.js, sha256 64b070fe5cca029e */
