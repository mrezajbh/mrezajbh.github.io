// Help for players and computer players: fill missing power, keep the mills going, and the plan of the real Denmark.
import {G} from "./data.js";
import * as E from "./engine.js";
const {A,KINDS,NK,TI,PEOPLE,POT}=E;
export const K=Object.fromEntries(KINDS.map((k,i)=>[k,i])),ALL=[...Array(A).keys()];
const up=(gw,k,a,t)=>Math.min(4000,Math.ceil(gw/E.unitOf(k,a,t)-1e-6));
export const people=t=>PEOPLE.map(p=>p[t]);
// add gw of a kind in the areas L, by weight, in whole units: the area that is furthest behind its share gets the next unit
export function add(P,k,L,gw,t,weight){
  let w=0;for(const a of L)w+=weight[a];if(!(gw>0&&w>0))return;let left=gw;const want=L.map(a=>gw*weight[a]/w),u=L.map(a=>E.unitOf(k,a,t));
  L.forEach((a,i)=>{if(!(u[i]>0)){want[i]=0;return}const n=Math.min(4000,Math.floor(want[i]/u[i]+1e-6));P.n[k*A+a]+=n;want[i]-=n*u[i];left-=n*u[i]});
  for(let n=0;n<60&&left>1e-9;n++){let b=-1;for(let i=0;i<L.length;i++)if(want[i]>1e-12&&(b<0||want[i]/u[i]>want[b]/u[b]))b=i;if(b<0)break;P.n[k*A+L[b]]++;left-=u[b];want[b]-=u[b]}
}
export const total=(s,k,t=s.t)=>ALL.reduce((c,a)=>c+E.standing(s,k,a,t),0);
export function close(s,P,k,share){for(const a of ALL){const n=Math.round(share*E.standing(s,k,a,s.t)/E.unitOf(k,a,s.t));if(n)P.n[k*A+a]-=n}}
// Bring a kind to gw in the whole country
export function bring(s,P,k,gw,weight){const c=total(s,k);if(gw>c)add(P,k,ALL,gw-c,s.t,weight);else if(c>0&&gw<c)close(s,P,k,1-gw/c)}
const BURN=new Set(["coal","oilst","gasst","woodst","h2st"].map(k=>K[k]));
// Stations until no power is missing (twice the gap, because half of the new ones run in their first decade): mix = [[kind, share], ...]. Stations stand where a heat network can use their heat, if there is one.
export function fill(s,P,mix,rounds=2){
  const p=people(s.t);
  for(let n=0;n<rounds;n++){
    const R=E.step(s,P).last;let miss=false;
    for(const g of R.grid){
      if(g.peak<1e-7||g.miss<g.need*1e-4)continue;miss=true;const net=p.map((x,a)=>P.h[a]>=5?x:0),any=g.L.some(a=>net[a]);
      for(const[k,x]of mix)add(P,k,g.L,g.peak*x*2.04,s.t,any&&BURN.has(k)?net:p);
    }
    if(!miss)break;
  }
  return P;
}
// Areas chosen so that together they hold the shares of the people asked for: mix = [[option, share], ...]
export function spread(mix,t){
  const p=people(t),all=p.reduce((a,b)=>a+b,0),sum=mix.reduce((c,m)=>c+m[1],0),left=mix.map(m=>m[1]/sum*all),o=new Uint8Array(A);
  for(const a of [...ALL].sort((x,y)=>p[y]-p[x])){let b=0;for(let i=1;i<left.length;i++)if(left[i]>left[b])b=i;o[a]=mix[b][0];left[b]-=p[a]}
  return o;
}
// Windmills until the mills of the towns that work with mills can do the work, as far as mills can
export function mills(s,P){
  const R=E.step(s,P).last;
  for(const a of ALL){const q=R.area[a].need,work=Math.min(q.work,E.MILL*PEOPLE[a][s.t]);if(R.w[a]===0&&work>q.mill*1.0001)P.n[K.windmill*A+a]+=up((work-q.mill)/G.plant.windmill.flh*1000*2.002,K.windmill,a,s.t)}
  return P;
}

// ---------- the plan of the real Denmark, 1850 to 2029; after that the same choices without any change
// Heat, shares of the homes: coal against wood and peat 1850-1913 (Henriques and Sharp 2014); census of housing 1965 (district heating 19.3 %, oil 46.8 %);
// Danish Energy Agency from 1972 (net heat by fuel, middle of the decade); straight lines in between, district heating from 0 in 1903.
const HEAT=[[[0,1]],[[0,.675],[1,.325]],[[0,.6],[1,.4]],[[0,.49],[1,.51]],[[0,.36],[1,.64]],[[0,.25],[1,.75]],[[0,.18],[1,.78],[5,.04]],[[0,.16],[1,.77],[5,.07]],[[0,.14],[1,.76],[5,.1]],[[0,.12],[1,.75],[5,.13]],[[0,.1],[1,.4],[2,.34],[5,.16]],
[[1,.33],[2,.47],[5,.19]],[[2,.69],[5,.28],[1,.03]],[[2,.47],[5,.36],[4,.07],[3,.05],[6,.05]],[[2,.22],[5,.49],[3,.16],[4,.07],[6,.06]],[[2,.13],[5,.3],[7,.21],[3,.19],[6,.12],[4,.06]],[[2,.05],[5,.14],[7,.13],[6,.44],[3,.16],[4,.08]],[[6,.42],[8,.18],[7,.1],[3,.12],[4,.15],[2,.03]]];
// Work: from mills to steam by the engines counted in 1897, to electric motors on a straight line until 1956; fuel of the boilers from the Energy Agency
const WORK=[[[0,1]],[[0,.77],[1,.23]],[[0,.62],[1,.38]],[[0,.46],[1,.54]],[[0,.29],[1,.69],[2,.02]],[[1,.81],[2,.19]],[[1,.65],[2,.35]],[[1,.49],[2,.51]],[[1,.33],[2,.67]],[[1,.17],[2,.83]],[[2,.65],[3,.35]],
[[2,.34],[3,.66]],[[3,.82],[2,.18]],[[3,.57],[2,.28],[5,.09],[4,.06]],[[4,.42],[3,.3],[2,.21],[5,.07]],[[4,.45],[2,.23],[3,.23],[5,.09]],[[4,.54],[2,.22],[5,.14],[3,.1]],[[4,.54],[5,.21],[3,.14],[2,.11]]];
// New stations: fuel for power in each decade (Energy Agency from 1972); GW of wind and sun: mean of the decade; GW of oil, gas and wood stations: so that they give the real shares of the power from stations
export const FIRE=[0,0,0,0,[["coal",1]],[["coal",1]],[["coal",1]],[["coal",.95],["oilst",.05]],[["coal",.95],["oilst",.05]],[["coal",.95],["oilst",.05]],[["coal",.6],["oilst",.4]],[["coal",.25],["oilst",.75]],[["coal",.85],["oilst",.15]],[["coal",1]],[["coal",1]],[["coal",1]],[["coal",1]],[["coal",1]]];
export const STAND={13:{wind:.073,oilst:.18},14:{wind:.78,oilst:.33,gasst:.38,woodst:.04,biogas:.055},15:{wind:2.655,sea:.351,oilst:.2,gasst:.75,woodst:.25,biogas:.113},16:{wind:3.729,sea:1.241,sun:.55,oilst:.04,gasst:.4,woodst:.6,biogas:.25},17:{wind:4.752,sea:2.284,sun:2.45,oilst:0,gasst:.15,woodst:1.35,biogas:.89}};
// Cables abroad, GW by area at the end of the decade: before 1965 twice the mean net import (Statistics Denmark), then the links as they came: Konti-Skan 1965 and 1988, Skagerrak 1977, 1993 and 2014, Kontek 1995,
// COBRA 2019, Kriegers Flak 2021, Viking 2023; the alternating current links to Scania and Germany with the capacity of today from the 1970s (rule).
export const SEA={6:{11:.006},7:{11:.01},8:{11:.015},9:{11:.035},10:{11:.055},11:{11:.1,0:.25},12:{11:1.7,0:.25,2:.5,7:1.78},13:{11:1.7,0:.55,2:.5,7:1.78,12:.06},14:{11:1.7,0:.55,2:.94,7:1.78,12:.06,10:.6},15:{11:1.7,0:.74,2:.94,7:1.78,12:.06,10:.6},16:{11:1.7,0:.74,2:1.7,7:1.78,12:.06,10:.6,5:.7},17:{11:1.7,0:.74,2:1.7,7:1.78,12:.06,10:1,5:2.1}};
export const PIONEER={0:"rail",4:"power",6:"cable"};
// The shares above are those of the middle of a decade. A change takes its ten years (engine.js), so the plan of a decade aims at the shares of its end: half way to the next decade.
const ahead=(T,t,ok)=>{const c={},b=T[Math.min(T.length-1,t+1)];for(const[o,x]of[...T[t],...b])if(ok(o))c[o]=(c[o]||0)+x/2;return Object.entries(c).map(([o,x])=>[+o,x])};
export const LASTREAL=17;
export function history(s){
  const P=E.plan(s),t=Math.min(s.t,LASTREAL);                 // after 2029: nothing changes any more, old plants are replaced by new ones of the same kind
  if(PIONEER[s.t])P.pio=TI[PIONEER[s.t]];
  const know=E.knows(s,s.t,P.pio),ok=L=>o=>L[o].every(i=>know[i]);
  P.h.set(spread(ahead(HEAT,t,ok(E.REQ.h)),s.t));P.w.set(spread(ahead(WORK,t,ok(E.REQ.w)),s.t));P.r.fill(t<1?0:t<7?1:t<14?2:3);P.i.fill(t<12?0:t<16?1:2);P.f.fill(0);P.d.fill(1);P.link.fill(t>=8?1:0);
  mills(s,P);
  const km=G.areas.map(a=>a.km2),p=people(s.t),net=p.map((x,a)=>P.h[a]>=5?x:0),any=net.some(x=>x);
  const gw={};for(const x of[STAND[t],STAND[Math.min(LASTREAL,t+1)]])for(const k in x||{})gw[k]=(gw[k]||0)+x[k]/2;             // what stands at the end of the decade
  for(const k in gw)if(E.PNEED[K[k]].every(i=>know[i]))bring(s,P,K[k],gw[k],k==="sea"?POT.map(x=>x.sea):k==="wind"||k==="sun"?km:any?net:p);
  for(const a in SEA[t]||{})if(E.NEEDOF(K.abroad,+a).every(i=>know[i])){const gw=SEA[t][a]-E.standing(s,K.abroad,+a,s.t);if(gw>1e-6)P.n[K.abroad*A+ +a]+=Math.round(gw/E.unitOf(K.abroad,+a,s.t))}
  if(FIRE[t])fill(s,P,FIRE[t].map(([k,x])=>[K[k],x]));
  return P;
}

// ---------- help on the page: where new plants of a kind go, and one step more or less for the whole country
const STATION=new Set(["coal","oilst","gasst","woodst","h2st","electro","capture","nuclear","solheat","geo"].map(k=>K[k]));
export function weights(s,P,k){
  const n=KINDS[k],p=people(s.t);
  if(n==="wind")return G.areas.map(a=>a.km2*a.wind**2);
  if(n==="sea"||n==="biogas"||n==="forest"||n==="turbine"||n==="watermill"||n==="char"||n==="wet")return POT.map(x=>x[n]);
  if(n==="pyro")return POT.map(x=>x.biogas);                               // where the gas is
  if(n==="abroad"){const know=E.knows(s,s.t,P.pio);return POT.map((x,a)=>E.NEEDOF(k,a).every(i=>know[i])?x.abroad:0)}
  if(n==="sun")return G.areas.map(a=>a.km2);
  if(n==="windmill")return G.areas.map(a=>a.farm);
  const net=p.map((x,a)=>P.h[a]>=5&&(n!=="geo"||G.areas[a].geo)?x:0);return STATION.has(k)&&net.some(x=>x)?net:p;
}
// gw more (or less, below zero) in the areas L; less takes back what is planned first and then closes plants
export function change(s,P,k,L,gw){
  const u=a=>E.unitOf(k,a,s.t);let plan=0;const w=new Float64Array(A);for(const a of L)if(P.n[k*A+a]>0){w[a]=P.n[k*A+a]*u(a);plan+=w[a]}
  if(gw>0){let shut=0;for(const a of L)if(P.n[k*A+a]<0)shut-=P.n[k*A+a];if(shut){for(const a of L)P.n[k*A+a]=0;return P}let W=weights(s,P,k);if(!L.some(a=>W[a]>0))W=ALL.map(a=>u(a)>0?1:0);add(P,k,L,gw,s.t,W);return P}   // a town alone: also a station where no heat network can use its heat
  if(plan>1e-9){for(const a of L)P.n[k*A+a]=0;const left=plan+gw;if(left>1e-9)add(P,k,L,left,s.t,w);return P}
  for(const a of L){const c=E.standing(s,k,a,s.t),all=Math.round(c/u(a)),n=Math.max(1,Math.round(-gw/u(a)/L.length));if(all>0)P.n[k*A+a]=Math.max(-all,P.n[k*A+a]-(L.length===1?1:n))}
  return P;
}
/* made by a program from /assets/js/game/policy.js, sha256 59faf9bada56f1f0 */
