// Four companies on one Denmark: what a town pays for its ways to heat, to work and to travel. The same sums as in the step of engine.js, for one way at a time, so that a way can be compared with the others
// before anybody builds it. Money in million euros a year, energy in TWh a year, carbon dioxide in million tonnes a year. All numbers come from data.js.
import {G} from "../data.js";
import * as E from "../engine.js";
const {A}=E,{peak,wpeak,steam}=E.SIZE,at=(x,t)=>Array.isArray(x)?x[t]:x;
const dev=(d,gw,t)=>gw*at(G.dev[d].cap,t)*(1/G.dev[d].life+at(G.dev[d].om,t));           // boilers, engines and heat pumps: the yearly part of their price, and their upkeep
export const WIRE=G.grid.dist*(1/G.grid.life+G.grid.om);                                  // euros for a MWh: the wires in the town
const LOSS=1-G.grid.lost;
// the fuel of the stoves: wood of the country, and peat for what is missing
export function stoves(S,R){
  let s=0;for(let a=0;a<A;a++){const q=R.area[a].need;if(S.h[a]===0)s+=q.useful/G.stove;if(S.w[a]===0)s+=q.boil*steam/G.dev.solid.eff}
  const peat=s>0?Math.min(1,R.fuel.peat/s):0,t=R.t;return{eur:(1-peat)*G.price.wood[t]+peat*G.price.peat[t],co2:peat*G.co2.peat};
}
// R: what the engine says about the year (step(...).last); pi: euros for a MWh of power in this town; st: stoves(S,R); warm: the part of the heat in a town network that waste heat gives
export function ways(S,R,a,pi,st=stoves(S,R),warm=R.area[a].waste){
  const t=R.t,r=R.area[a],q=r.need,m=(r.from+r.asked)/2,P=G.price,C=G.co2,el=(pi+WIRE)/LOSS,x=(eur,e=0,co2=0)=>({eur:eur+e*el,el:e/LOSS,co2}),H=q.useful,D=G.dev;
  const n=G.areas[a].city?G.net.city:G.net.area,d=H/(1-n.loss),rest=d*(1-warm),pipes=H*n.cap/40,burn=(f,e,k)=>rest/e*P[f][t]+dev(k,rest*peak,t)+pipes;
  const h=[x(H/G.stove*st.eur,0,H/G.stove*st.co2),x(H/G.coalstove[t]*P.coal[t],0,H/G.coalstove[t]*C.coal),x(H/D.oilb.eff[t]*P.oil[t]+dev("oilb",H*peak,t),0,H/D.oilb.eff[t]*C.oil),x(H/D.gasb.eff[t]*P.gas[t]+dev("gasb",H*peak,t),0,H/D.gasb.eff[t]*C.gas),
    x(dev("hp",H*peak,t),H/D.hp.eff[t]),x(burn("coal",D.solid.eff,"solid"),0,rest/D.solid.eff*C.coal),x(burn("wood",D.nstraw.eff,"nstraw")),x(burn("gas",D.ngas.eff,"ngas"),0,rest/D.ngas.eff*C.gas),x(dev("nhp",rest*peak,t)+pipes,rest/D.nhp.eff[t])];
  const W=Math.max(0,q.work-q.mill),B=q.boil*steam,s=(f,e,k)=>B/e*f+dev(k,B*wpeak,t),sol=D.solid.eff,flu=D.fluid.eff;
  const w=[x(s(st.eur,sol,"solid"),0,B/sol*st.co2),x(s(P.coal[t],sol,"solid")+W/D.steam.eff[t]*P.coal[t]+dev("steam",W/3,t),0,(B/sol+W/D.steam.eff[t])*C.coal),x(s(P.coal[t],sol,"solid"),W,B/sol*C.coal),x(s(P.oil[t],flu,"fluid"),W,B/flu*C.oil),x(s(P.gas[t],flu,"fluid"),W,B/flu*C.gas),
    x(s(P.wood[t],sol,"solid"),W),x(dev("eboil",B/2*wpeak,t)+dev("ihp",B/2*wpeak,t),W+B/2/D.eboil.eff+B/2/D.ihp.eff[t])];
  const T=q.travel,o=G.road,ra=E.rail(m)*T,fu=(T-ra)/(o.people*o.petrol+(1-o.people)*o.lorry),pe=o.people*fu,go=fu-pe,k=T/E.need("travel",2024),c0=T/G.strain[t],c2=ra/(t<11?G.strain[t]:G.diesel[t]),f2=t<11?"coal":"oil";
  const v=[x(0),x(c0*P.coal[t],0,c0*C.coal),x(c2*P[f2][t]+fu*P.oil[t],0,c2*C[f2]+fu*C.oil),x(fu*P.oil[t],ra/o.etrain,fu*C.oil),x(go*P.oil[t]+G.ecar[t]*k,ra/o.etrain+pe*o.petrol/o.ecar,go*C.oil),x((G.ecar[t]+G.elor[t])*k,ra/o.etrain+pe*o.petrol/o.ecar+go*o.lorry/o.elorry)];
  return{h,w,r:v};
}
/* made by a program from /assets/js/game/four/ways.js, sha256 0700fbc73325c814 */
