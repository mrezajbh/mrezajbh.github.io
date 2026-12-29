// The agents think away from the page, in small steps, so that a new question of the same kind is heard at once.
import {JOBS} from "./agents.js";
import {learn} from "./council.js";
import {enter} from "./engine.js";
const last={};
onmessage=async e=>{
  const m=e.data;last[m.job]=m.n;if(m.stop)return;if(m.s.world)await learn(m.s.world);if(last[m.job]!==m.n)return;enter(m.s.world||0);const f=JOBS[m.job.split(":")[0]](m);let r;
  const run=()=>{if(last[m.job]!==m.n)return;enter(m.s.world||0);const t=performance.now();do r=f.next();while(!r.done&&performance.now()-t<24);r.done?postMessage({n:m.n,job:m.job,out:r.value}):setTimeout(run,0)};run();
};
/* made by a program from /assets/js/game/agents-worker.js, sha256 ecca105618939ef1 */
