// A player who chooses by chance, for the tests: every kind of choice and plant turns up.
import * as E from "../../assets/js/game/engine.js";
import * as L from "../../assets/js/game/policy.js";
const {A,NK,REQ}=E;
export function randomPlan(s,rnd){
  const P=E.plan(s),t=s.t,one=l=>l[Math.floor(rnd()*l.length)],pi=E.pioneers(s,t);
  if(pi.length&&rnd()<.7)P.pio=one(pi);const know=E.knows(s,t,P.pio),open=k=>REQ[k].map((l,i)=>i).filter(i=>REQ[k][i].every(j=>know[j]));
  for(const[k,p]of[["h",.5],["w",.5],["r",.7],["i",.3],["f",.25]])if(rnd()<p){const o=open(k),all=rnd()<.6?one(o):-1;for(let a=0;a<A;a++)if(all>=0)P[k][a]=all;else if(rnd()<.5)P[k][a]=one(o)}
  if(t&&!P.r[0])P.r.fill(open("r").includes(1)?1:0);
  if(rnd()<.3)for(let a=0;a<A;a++)P.d[a]=Math.floor(rnd()*3);else P.d.fill(1);
  if(know[E.TI.power]&&rnd()<.4)for(let l=0;l<P.link.length;l++)P.link[l]=rnd()<.6?1:0;
  for(let k=0;k<NK;k++)if(rnd()<.3&&E.PNEED[k].every(i=>know[i]))for(let a=0;a<A;a++)if(rnd()<.5)P.n[k*A+a]=Math.floor(rnd()*8);
  if(rnd()<.1)L.close(s,P,Math.floor(rnd()*NK),rnd());
  if(know[E.TI.power]&&rnd()<.85)L.fill(s,P,[[L.K[one(["coal","woodst",...(know[E.TI.oil]?["oilst"]:[]),...(know[E.TI.gas]?["gasst"]:[])])],1]],2);
  L.mills(s,P);return P;
}
