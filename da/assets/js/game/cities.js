import{$D,$P,$Z}from"../i18n.js";// Municipal works in live play. Local scores are game rules. The national accounts,
// the climate equations and the choices stored in the scientific replay stay in engine.js.
import {A, PEOPLE, N} from "./engine.js";
import {K} from "./policy.js";

export const DISTRICTS = [
  {key:"homes",name:"Boliger",cost:30,time:1.6,does:"Giv plads til familier. Hvert boligkvarter lægger 10% til de lokale holds hastighed."},
  {key:"services",name:"Offentlige tjenester",cost:40,time:2.2,does:"Åbn et medborgerhus. Dets lærere hjælper biblioteket, og dets personale forbedrer de lokale tjenester."},
  {key:"parks",name:"Parker",cost:24,time:1.2,does:"Giv gaderne skygge, og beskyt beboerne mod varme. Lokale hold planter skove og genopretter vådområder hurtigere."}
];
const clamp = x => Math.max(0, Math.min(1,x));
const blank = () => ({homes:0,services:0,parks:0,districts:0,order:[],project:null,pace:null});
const seen = (v,range) => Number.isInteger(v) && v>=0 && v<range;
function unpack(value){
  const c=blank();
  if(!value)return c;
  if(Array.isArray(value.order))for(const k of value.order.slice(0,6)){
    if(DISTRICTS.some(d=>d.key===k)&&c[k]<3){c[k]++;c.order.push(k);c.districts++}
  }
  if(seen(value.pace,4))c.pace=value.pace;
  const p=value.project,d=DISTRICTS[p?.v];
  if(d&&seen(p.v,3)&&c.districts<6&&c[d.key]<3&&Number.isFinite(p.work))c.project={v:p.v,work:clamp(p.work)};
  return c;
}
export function municipalities(saved){
  const towns=Array.from({length:A},(_,a)=>unpack(saved?.towns?.[a]));
  // A continuous pool of local labour. Unlike the national energy budget it carries
  // over in full. One municipal team per town can build independently of the grid crews.
  let labour=Number.isFinite(saved?.labour)?Math.min(180,Math.max(0,saved.labour)):75;
  let previous=null; // Resume from the simulation clock, never from time spent away.
  const town=a=>towns[a];
  const orders=()=>towns.filter(c=>c.project).length;
  function can(L,a,v){
    if(!seen(a,A)||!L.joined[a])return "Invitér denne by først.";
    const c=towns[a],d=DISTRICTS[v];
    if(!seen(v,DISTRICTS.length))return "Vælg et kvarter.";
    if(c.project)return `Kommunens team bygger ${$D(DISTRICTS[c.project.v].name.toLowerCase())}.`;
    if(c.districts>=6)return "Alle seks kvarterer er bygget.";
    if(c[d.key]>=3)return "Denne by har allerede tre af disse kvarterer.";
    if(labour<d.cost)return `Kræver ${$D(d.cost)} arbejdspoint. Du har ${$D(Math.floor(labour))}.`;
    return "";
  }
  function start(L,a,v){
    if(can(L,a,v))return false;
    labour-=DISTRICTS[v].cost;towns[a].project={v,work:0};
    return true;
  }
  function cancel(a){
    const c=towns[a],p=c?.project;
    if(!p)return false;
    labour=Math.min(180,labour+DISTRICTS[p.v].cost*(1-p.work));c.project=null;
    return true;
  }
  function productivity(a,p){
    const c=towns[a];if(!c)return 1;
    const green=p?.k==="n"&&(p.v===K.forest||p.v===K.wet);
    return 1+.10*c.homes+(green?.15*c.parks:0);
  }
  function report(L,a,state=L.rate(),clock=L.today().clock){
    const c=towns[a],S=L.S,t=Math.min(N-1,S.t);
    const r=state.last.area[a],f=L.y/10;
    const pop=Math.round(1e6*(PEOPLE[a][t]*(1-f)+PEOPLE[a][Math.min(t+1,N-1)]*f));
    const need=["work","travel","heat","boil","light"].filter(k=>r.need[k]>1e-8);
    const access=need.length?need.reduce((n,k)=>n+clamp(r.cover[k]),0)/need.length:1;
    const years=Math.max(0,Math.min(2020,L.year)-clock[a]);
    const heat=Math.max(0,S.deg+(L.now.deg-S.deg)*f-.75);
    const housing=clamp(.65+.16*c.homes-years*.008);
    const services=clamp(.5+.18*c.services);
    const environment=clamp(.74+.12*c.parks-heat*.18/(1+c.parks));
    const score=Math.round(100*(.35*access+.25*housing+.20*services+.20*environment));
    return {pop,access,housing,services,environment,score,years};
  }
  // Labour comes in while time runs. Energy shortages and heat reduce the rate.
  function flow(L){
    const state=L.rate(),clock=L.today().clock;
    let n=0;
    for(let a=0;a<A;a++)if(L.joined[a])n+=.8+report(L,a,state,clock).score*.014;
    return n;
  }
  function tick(L,done){
    const y=L.year,dt=previous===null?0:y-previous;previous=y;
    if(!(dt>0)||L.S.t>=N)return;
    const active=towns.filter((_,a)=>L.joined[a]);
    // At most a few tenths of a year per frame. Use the same cached plant and energy
    // snapshot for all towns. Research help is continuous while a subject is being learnt.
    labour=Math.min(180,labour+dt*flow(L));
    const schools=active.reduce((n,c)=>n+c.services,0);
    if(schools&&L.library.i>=0)L.boost(dt*Math.min(.10,.012*schools));
    for(let a=0;a<A;a++){
      const c=towns[a],p=c.project;if(!p||!L.joined[a])continue;
      const d=DISTRICTS[p.v];p.work+=dt/d.time;
      if(p.work<1-1e-8)continue;
      c[d.key]++;c.districts++;c.order.push(d.key);c.project=null;done(a,d,c[d.key]);
    }
  }
  function growth(L,a,v){
    if(!seen(a,A)||!L.joined[a]||!seen(v,4))return;
    towns[a].pace=v;
    L.change(P=>{P.d[a]=v});
  }
  function renew(L){
    for(let a=0;a<A;a++){
      const v=towns[a].pace;
      if(v!==null&&L.joined[a]&&L.P.d[a]!==v)growth(L,a,v);
    }
  }
  return {town,can,start,cancel,orders,report,productivity,flow,tick,growth,renew,
    get labour(){return labour},save:()=>({towns:towns.map(unpack),labour,year:previous})};
}
/* made by a program from /assets/js/game/cities.js, sha256 8e4694e0522040ff */
