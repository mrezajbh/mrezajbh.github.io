// The rules of the game "Mill to Molecule", second edition: Denmark from 1850 to 2050 in 20 decades. No chance anywhere: the same plan gives the same result.
// step(state, plan) plays one decade. All numbers come from data.js; what is a rule of the game and not a number from a source says so here ("Rule").
import {G} from "./data.js";
import "./plasma.js";
import {WORLDS} from "./worlds.js";

export const N=20,A=G.areas.length,YEAR=t=>1850+10*t;
export const KINDS=["watermill","windmill","turbine","coal","oilst","gasst","woodst","wind","sea","sun","biogas","battery","electro","efuel","ammonia","capture","dac","h2st","forest","nuclear","abroad","solheat","geo","soec","char","wet","arc","pyro","split"];
const K={};KINDS.forEach((k,i)=>K[k]=i);
export const NK=KINDS.length;
// Technologies: [decade of the pioneers (first real use), decade in which everyone has it]. Rule: one pioneer technology a decade.
export const TECH=[["steam",0,1],["coal",0,1],["rail",0,2],["power",3,5],["wind",4,6],["electro",4,17],["cars",5,7],["ecar",14,17],["net",5,7],["etrain",3,8],["ammonia",7,17],["oil",7,10],["hp",8,13],["ins1",10,12],["gas",12,13],["sun",12,16],["biogas",12,14],["ins2",12,14],["sea",14,15],["ccs",14,18],["ins3",14,17],["h2st",15,18],["ework",15,17],["battery",16,17],["efuel",16,17],["dac",16,18],["elorry",16,18],["nuclear",10,12],["cable",6,10],["hvdc",10,11],["solheat",13,16],["geo",13,15],["soec",17,18],["char",17,18],["acid",15,16],["feed",17,18],["wet",15,16],["arc",5,6],["pyro",14,18],["split",17,19]];
export const TI={};TECH.forEach((x,i)=>TI[x[0]]=i);
// What a choice needs to be known first
export const HEAT=[["stove"],["coalstove","coal"],["oilburner","oil"],["gasboiler","gas"],["heatpump","hp","power"],["netcoal","net"],["netwood","net"],["netgas","net","gas"],["nethp","net","hp","power"]];
export const WORK=[["mills"],["steam","steam"],["motorcoal","power"],["motoroil","power","oil"],["motorgas","power","gas"],["motorwood","power"],["ework","power","ework"]];
export const TRAVEL=[["horse"],["steamtrain","rail"],["petrol","rail","cars"],["etrain","power","etrain","cars"],["ecar","power","etrain","ecar"],["alle","power","etrain","ecar","elorry"]];
export const INSUL=[["none"],["ins1","ins1"],["ins2","ins2"],["ins3","ins3"],["ins4","ins3"]];
export const FARM=[["asis"],["half"],["clean","acid"],["feed","acid","feed"],["both","acid","feed"]];
const NEEDS={watermill:[],windmill:[],turbine:["power"],coal:["power"],oilst:["power","oil"],gasst:["power","gas"],woodst:["power"],wind:["power","wind"],sea:["power","wind","sea"],sun:["power","sun"],biogas:["biogas"],battery:["power","battery"],electro:["power","electro"],efuel:["power","electro","efuel"],ammonia:["power","electro","ammonia"],capture:["power","ccs"],dac:["power","dac"],h2st:["power","electro","h2st"],forest:[],nuclear:["power","nuclear"],abroad:["power","cable"],solheat:["net","solheat"],geo:["net","power","geo"],soec:["power","electro","soec"],char:["char"],wet:["wet"],arc:["power","arc"],pyro:["power","gas","pyro"],split:["power","split"]};
export const PNEED=KINDS.map(k=>NEEDS[k].map(x=>TI[x]));
const req=L=>L.map(x=>x.slice(1).map(k=>TI[k])),HR=req(HEAT),WR=req(WORK),TR=req(TRAVEL),IR=req(INSUL),FR=req(FARM);
export const REQ={h:HR,w:WR,r:TR,i:IR,f:FR};
// Long cables under the sea need direct current; the short ways to Scania, Bornholm's neighbour and Germany do not
export const NEEDOF=(k,a)=>k===K.abroad&&G.abroad.area[a]&&G.abroad.area[a][3]?[...PNEED[k],TI.hvdc]:PNEED[k];

// ---------- straight lines between sourced points
const lin=(p,x)=>{if(x<=p[0][0])return p[0][1];const n=p.length;if(x>=p[n-1][0])return p[n-1][1];let i=1;while(p[i][0]<x)i++;const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])};
const NY=176,tab=p=>Float64Array.from({length:NY},(_,i)=>lin(p,1850+i)),at=(T,c)=>{const x=Math.min(174.999999,Math.max(0,c-1850)),i=x|0;return T[i]+(T[i+1]-T[i])*(x-i)};
const Q={};for(const k in G.need)Q[k]=tab(G.need[k]);const INCOME=tab(G.inc),INVEST=tab(G.inv),RAIL=tab(G.rail),AIR=tab(G.air);
const GAS={};for(const k in G.gas.per)GAS[k]=tab(G.gas.per[k]);
export const income=c=>at(INCOME,c),need=(k,c)=>at(Q[k],c),invest=c=>at(INVEST,c)/100;
// Rule: people move in a straight line from the land's share of 1850 to the share of today
export const PEOPLE=G.areas.map(()=>new Float64Array(N));
export const LAW=.11;       // share of income a country can spend on energy and still grow (Fizaine and Court 2016)
export const LAST=2024,AHEAD=10;
// Energy bill of the real Denmark as a share of income, decade by decade: the plan "as Denmark did" (policy.js) played in this engine
export const BILL=[.0952,.0795,.0576,.0426,.041,.0323,.028,.0321,.0402,.0416,.0373,.0265,.0397,.0401,.0212,.0273,.0294,.0248];
const TCRE=.45e-6;          // degrees per million tonnes of CO2 (IPCC AR6 WGI, D.1.1: 0.45 per 1000 Gt)
// Other gases. The books of the law: 28 and 265 (IPCC AR5, used in the Danish inventory). Warming as in Jones and others 2023: nitrous oxide 273; methane by its flow and by its change
// over 20 years (GWP*, Smith and others 2021): 1.13 x (0.25 x flow + 0.75 x change x 100/20), with 27.2 for methane of farms and soils and 29.8 for that of fuels and waste.
export const GWP={ch4:28,n2o:265};const WN=273,MF=27.2,MW=29.8,MG=1.13,MS=.25,MH=5;
const N_CO2=17/14*2.4e-3;   // Mt of CO2 per thousand tonnes of nitrogen made abroad from natural gas (IEA, 2.4 t per t of ammonia)
export const REMOVE=5000/9439.6;     // Mt a year per million people: the world can take 5 Gt a year out through plants with capture and 5 Gt from the air by 2050 (Fuss et al. 2018), shared equally
export const SHIPS=.15;            // part of "ships, planes and machines" that ships and fishing boats use (Energistatistik 2024)
const STEAM=.905,PEAK=2.728/8.76,WPEAK=1.414/8.76; // boilers of today; GW per TWh of heat and of work at the highest step
export const POT=G.areas.map(a=>({watermill:G.watermax*a.river,windmill:1e9,turbine:G.turbmax*a.river,wind:16.5*a.km2/43038,sea:a.sea/1000,sun:a.km2*.01/13.75,biogas:G.biomax*a.farm/8.76,forest:Math.max(0,.25*a.km2-.151*43038*a.tree/8630),abroad:0,geo:a.geo?undefined:0,char:G.straw[N-1]*a.farm/(G.plant.char.flh/1000),wet:740*a.farm}));
G.abroad.area.forEach((x,a)=>{if(x)POT[a].abroad=x[0]});

// Rule: mills give at most the work per person of 1913, the last year for which the sources still count them. They cannot drive a modern factory.
export const MILL=at(Q.work,1913);
// ---------- the year 2025 in steps of three hours
const H=2920,bytes=n=>{const s=atob(G.series[n].b64),f=G.series[n].scale/255,o=new Float64Array(H);for(let i=0;i<H;i++)o[i]=s.charCodeAt(i)*f;return o};
const unit=a=>{let s=0;for(const x of a)s+=x;s/=H;for(let i=0;i<H;i++)a[i]/=s;return a};
export const USE=unit(bytes("use")),WARM=unit(bytes("heat"));
const RAW={wind:[bytes("landW"),bytes("landE")],sea:[bytes("seaW"),bytes("seaE")],sun:[bytes("sun"),bytes("sun")]},SH={};
// The curve of 2025, stretched so that its mean gives the full-load hours of the sheet: 1 - (1 - x)^g
export function shape(kind,east,hours){
  const key=`${(kind)+(east)}_${hours}`;if(SH[key])return SH[key];
  const r=RAW[kind][east],want=hours/8760,o=new Float64Array(H);let lo=.05,hi=20;
  for(let n=0;n<40;n++){const g=(lo+hi)/2;let s=0;for(let i=0;i<H;i++)s+=o[i]=1-Math.pow(1-Math.min(.999,r[i]),g);if(s/H<want)lo=g;else hi=g}
  return SH[key]=o;
}
// Part of the heat need that a steady flow of waste heat can cover, for a flow of x times the mean need
const GX=(()=>{const o=new Float64Array(301);for(let k=0;k<=300;k++){let s=0;const x=k/100;for(let i=0;i<H;i++)s+=Math.min(x,WARM[i]);o[k]=s/H}return o})();
const steadyPart=(x,T=GX)=>{if(x>=3)return 1;const k=x*100|0;return T[k]+(T[k+1]-T[k])*(x*100-k)};
// The heat need of a year with a hard winter: x times the need of the year, and all of the rest falls into December, January and February
const COLD={},WINTER=b=>b<59*8||b>=334*8,SUMMER=b=>b>=151*8&&b<243*8,parts=W=>{const T=new Float64Array(301);for(let k=0;k<=300;k++){let s=0;for(let b=0;b<H;b++)s+=Math.min(k/100,W[b]);T[k]=s/H}return{W,T}};
function cold(x,ice){
  const key=x+(ice?"ice":""),V=ice?ice.W:WARM;if(COLD[key])return COLD[key];let w=0;for(let b=0;b<H;b++)if(WINTER(b))w+=V[b];
  return COLD[key]=parts(Float64Array.from(V,(v,b)=>v*(WINTER(b)?1+(x-1)*H/w:1)/x));
}
// The world "amoc" (worlds.js): more heat in every hour of the year except in June, July and August, most of it in winter
const frost=c=>COLD.ice=COLD.ice||parts(Float64Array.from(WARM,(v,b)=>(v+(WINTER(b)?c.winter:SUMMER(b)?0:c.between))/c.x));
// The coldest stretch of the year, n steps long
const LONG={},stretch=n=>{if(LONG[n]!==undefined)return LONG[n];let s=0,m=0,at=0;for(let b=0;b<H;b++){s+=WARM[b];if(b>=n)s-=WARM[b-n];if(b>=n-1&&s>m){m=s;at=b-n+1}}return LONG[n]=at};
let WM=WARM;                // the heat need that the power balance reads: of 2025, or of a hard winter

// For the four companies (four/ways.js): what the step below uses to turn a need into fuel and into the size of a boiler
export const rail=c=>at(RAIL,c),SIZE={peak:PEAK,wpeak:WPEAK,steam:STEAM},soak=x=>steadyPart(x);
// Prices at the neighbours in 2025, euros per MWh; before the power exchange (rule): the mean of their water power, which costs nothing to run, and half the fuel of a Danish coal station
const PN=["north","south"].map(n=>{const x=G.series[n],s=atob(x.b64),o=new Float64Array(H);for(let i=0;i<H;i++)o[i]=x.lo+s.charCodeAt(i)*(x.hi-x.lo)/255;return o}),EXCHANGE=15;

// ---------- state
export function start(w=0){
  enter(w);const s={world:w,t:0,clock:new Float64Array(A).fill(1850),paid:0,earned:0,built:new Float64Array(NK*A*N),h:new Uint8Array(A),w:new Uint8Array(A),r:new Uint8Array(A),i:new Uint8Array(A),d:new Uint8Array(A).fill(1),f:new Uint8Array(A),m:[],link:new Uint8Array(G.links.length),pio:new Uint8Array(TECH.length),imp:0,co2:[],deg:0,wel:0,ref:0,log:[]};
  for(let a=0;a<A;a++){s.built[K.watermill*A*N+a*N]=.72*G.watermax*G.areas[a].river;s.built[K.windmill*A*N+a*N]=.021*G.areas[a].farm} // 1850: 7,200 HP of water mills, 21 MW of windmills
  return s;
}
export const copy=s=>({...s,clock:s.clock.slice(),built:s.built.slice(),h:s.h.slice(),w:s.w.slice(),r:s.r.slice(),i:s.i.slice(),d:s.d.slice(),f:s.f.slice(),m:s.m.slice(),link:s.link.slice(),pio:s.pio.slice(),co2:s.co2.slice(),log:s.log.slice()});
export const knows=(s,t,pick=-1)=>(enter(s.world||0),TECH).map((x,i)=>s.pio[i]||t>=x[2]||(i===pick&&t>=x[1])?1:0);
export const pioneers=(s,t)=>(enter(s.world||0),TECH).map((x,i)=>i).filter(i=>!s.pio[i]&&t<TECH[i][2]&&t>=TECH[i][1]);
const LIFE=[],OM=[],long=x=>Array.isArray(x)?x:Array(N).fill(x);
// ---------- worlds (worlds.js): the same rules with other numbers. The tables are changed where they stand, so every part of the game reads the world that is played.
let NOW=-1;const UNDO=[],put=(o,k,v)=>{UNDO.push([o,k,o[k]]);o[k]=v};
export const world=()=>NOW;
export function enter(w=0){
  if(w===NOW)return;if(!WORLDS[w])throw new Error("world");
  while(UNDO.length){const[o,k,v]=UNDO.pop();o[k]=v}
  NOW=w;if(WORLDS[w].change)WORLDS[w].change(put,{G,TECH,POT,N});
  G.areas.forEach((a,i)=>{for(let t=0;t<N;t++)PEOPLE[i][t]=G.pop[t]*(a.s0+(a.s1-a.s0)*Math.min(1,(10*t+5)/175))});
  KINDS.forEach((k,i)=>{LIFE[i]=long(G.plant[k].life);OM[i]=long(G.plant[k].om)});
}
enter(0);
export const standing=(s,k,a,t)=>{let c=0;const o=(k*A+a)*N;for(let b=0;b<=t;b++)if(s.built[o+b]&&t-b<LIFE[k][b])c+=s.built[o+b];return c};
export const lives=(s,k,a,b,t)=>b<=t&&t-b<LIFE[k][b]?s.built[(k*A+a)*N+b]:0;      // GW of the plants of decade b that still stand
export const unitOf=(k,a,t)=>{const u=G.unit[KINDS[k]][a];return u.length>1?u[t]:u[0]};
// An empty plan keeps every choice and builds nothing: {pio, h, w, r, i, d, f, link, n[kind*A+area] = units to build, below zero = units to close, oldest first}
export const plan=s=>({pio:-1,h:s.h.slice(),w:s.w.slice(),r:s.r.slice(),i:s.i.slice(),d:s.d.slice(),f:s.f.slice(),link:s.link.slice(),n:new Int16Array(NK*A)});
const cap=k=>G.plant[KINDS[k]].cap;
// Learning by doing, only in the world "learn" (worlds.js). Wright's law: price = price of 2020 x (built / built until 2019)^-b, where "built" is counted for each person of the world, in W or Wh:
// what the world had at the end of 2019, and what this Denmark (s) has built for each of its people since then. What is built in one go costs the mean along this line, so the order of the towns does not matter.
export const lesson=(k,t)=>G.learn&&t>=G.learn.t0&&G.learn.of[KINDS[k]]||null;
const each=(x,gw,b)=>gw*1000*x.h/G.pop[b],fall=(x,v)=>(v/x.had)**-x.b,sheet=(k,t,gw,a)=>gw*(k===K.abroad?G.abroad.area[a]?G.abroad.area[a][1]:0:k===K.wet?0:cap(k)[t]);
export const made=(x,s,t)=>{let c=x.had;for(const q of x.kin)for(let b=G.learn.t0;b<=t;b++){let w=0;for(let a=0;a<A;a++)w+=s.built[(K[q]*A+a)*N+b];c+=each(x,w,b)}return c};
export const cheaper=(k,t,s)=>{const x=lesson(k,t);return x?fall(x,made(x,s,t)):1};                            // the part of the price of 2020 that the next one costs
// n: units by kind and town that are planned before these, a piece of the plan (live.js)
export function price(k,t,gw,a,s,n){                                                                             // million euros
  const x=s?lesson(k,t):null,c=sheet(k,t,gw,a);if(!x||!(gw>0))return c;let v=made(x,s,t);if(n)for(const q of x.kin)for(let b=0;b<A;b++)if(n[K[q]*A+b]>0)v+=each(x,n[K[q]*A+b]*unitOf(K[q],b,t),t);const w=v+each(x,gw,t);
  return c*(w-v<1e-6*v?fall(x,v):x.had**x.b*(w**(1-x.b)-v**(1-x.b))/((1-x.b)*(w-v)));
}
const reach=(k,t,eur,a,s)=>{const x=lesson(k,t),v=made(x,s,t);return((v**(1-x.b)+eur*(1-x.b)*each(x,1,t)/(sheet(k,t,1,a)*x.had**x.b))**(1/(1-x.b))-v)/each(x,1,t)};     // how many GW one gets for this money
export const upkeep=(k,t,gw,a,s)=>(k===K.wet?gw*cap(k)[t]:s&&lesson(k,t)?sheet(k,t,gw,a)*cheaper(k,t,s)*OM[k][t]:sheet(k,t,gw,a)*OM[k][t])/10;        // million euros a year; wet soils cost no building, their owners are paid each year
// The speed limit, only in the world "limit": the energy (TWh a year) that wind and sun can still add in this decade. It is a part of all power of the decade before, and what is worn out can be replaced.
// n: the plan so far, units by kind and town
export const FAST=[K.wind,K.sea,K.sun],speeds=k=>k===K.sun?"sun":"wind",gives=(k,a,b)=>{const f=G.plant[KINDS[k]].flh;return(Array.isArray(f)?f[b]:f)/1000*(k===K.wind?G.areas[a].wind:k===K.sea?G.areas[a].seaf:1)};
export function quick(S,n=null){
  const t=S.t;if(!G.pace||t<G.pace.t0||!S.last)return null;const o={wind:G.pace.wind*S.last.el,sun:G.pace.sun*S.last.el};o.all={...o};
  for(const k of FAST)for(let a=0;a<A;a++){for(let b=0;b<t;b++)o[speeds(k)]+=(lives(S,k,a,b,t-1)-lives(S,k,a,b,t))*gives(k,a,b);if(n&&n[k*A+a]>0)o[speeds(k)]-=n[k*A+a]*unitOf(k,a,t)*gives(k,a,t)}
  return o;
}
export const quickly=(S,k,a,n=null)=>{const o=FAST.includes(k)?quick(S,n):null;return o?Math.max(0,o[speeds(k)])/gives(k,a,S.t):Infinity};      // GW of this kind that this town can still add

// ---------- buffers of the power balance
const V=new Float64Array(H),EE=new Float64Array(H),HH=new Float64Array(H),PR=new Float64Array(H);
// Cables abroad (rule): what the neighbours take in windy hours is credited and comes back when it is needed; on top they sell q.buy, the share that Denmark really bought in that decade.
// The credit left at the end of the year is there again when the next one starts, so a year never takes more than it gave and bought.
function credit(q){
  const {base,warm,flat,wood,bat,elz,ab,buy}=q,full=bat*4;let soc=full/2,acc=0;
  for(let b=0;b<H;b++){
    const s=V[b]-base*USE[b]-warm*WM[b]-flat;
    if(s>0){let x=s;if(bat){const c=Math.min(x,bat,(full-soc)/2.85);soc+=c*2.85;x-=c}x-=x<elz?x:elz;acc+=x<ab?x:ab}
    else{let x=-s;if(bat){const c=Math.min(x,bat,soc/3);soc-=c*3;x-=c}x-=x<wood?x:wood;acc-=Math.min(x,ab,acc)}
    acc+=buy;
  }
  return acc;
}
function balance(q){
  const {base,warm,flat,wood,gas,oil,coal,h2,bat,elz,ab,buy}=q,full=bat*4;let acc=ab?credit(q):0,im=0,ex=0,iv=0,xv=0,soc=full/2,ew=0,eg=0,eo=0,ec=0,eh=0,u=0,g2=0,o2=0,c2=0,u2=0,ez=0,cur=0,um=0,hw=0;
  for(let b=0;b<H;b++){
    let s=V[b]-base*USE[b]-warm*WM[b]-flat,e=0,h=0;
    if(s>0){
      if(bat){const c=Math.min(s,bat,(full-soc)/2.85);soc+=c*2.85;s-=c}
      if(elz){e=s<elz?s:elz;ez+=e;s-=e}
      if(ab){const c=s<ab?s:ab;acc+=c;ex+=c;xv+=c*PR[b];s-=c}
      cur+=s;
    }else{
      let x=-s;
      if(bat){const c=Math.min(x,bat,soc/3);soc-=c*3;x-=c}
      let p=x<wood?x:wood;if(x>wood)hw++;ew+=p;x-=p;
      if(ab){const c=Math.min(x,ab,acc);acc-=c;im+=c;iv+=c*PR[b];x-=c}
      if(h2){                                  // with hydrogen, and what the others would do without it
        h=x<h2?x:h2;eh+=h;let y=x-h;
        p=y<gas?y:gas;g2+=p;y-=p;p=y<oil?y:oil;o2+=p;y-=p;p=y<coal?y:coal;c2+=p;u2+=y-p;
      }
      p=x<gas?x:gas;eg+=p;x-=p;p=x<oil?x:oil;eo+=p;x-=p;p=x<coal?x:coal;ec+=p;x-=p;u+=x;if(x>um)um=x;
    }
    EE[b]=e;HH[b]=h;if(ab)acc+=buy;
  }
  const f=3/1000;return{im:im*f,ex:ex*f,iv:iv*f,xv:xv*f,ew:ew*f,eg:eg*f,eo:eo*f,ec:ec*f,eh:eh*f,u:u*f,g2:g2*f,o2:o2*f,c2:c2*f,u2:u2*f,ez:ez*f,cur:cur*f,um,hw:hw*f};
}

// Grids with stations only
function fired(q){
  const {base,warm,flat}=q,w=q.wood,x=w+q.gas,o=x+q.oil,c=o+q.coal;let s0=0,s1=0,s2=0,s3=0,s4=0,um=0,hw=0;
  for(let b=0;b<H;b++){const d=base*USE[b]+warm*WM[b]+flat;s0+=d;if(d>w)hw++;s1+=d<w?d:w;s2+=d<x?d:x;s3+=d<o?d:o;s4+=d<c?d:c;if(d-c>um)um=d-c}
  const f=3/1000;return{im:0,ex:0,iv:0,xv:0,ew:s1*f,eg:(s2-s1)*f,eo:(s3-s2)*f,ec:(s4-s3)*f,eh:0,u:(s0-s4)*f,g2:0,o2:0,c2:0,u2:0,ez:0,cur:0,um,hw:hw*f};
}

// ---------- one decade
// Rule: a change takes its ten years. Homes, boilers, engines, trains and cars are replaced one after the other, so on average half of the need of the decade is still covered the old way;
// plants are built, closed and worn out one after the other, so on average half of them run in that decade.
// What comes new and replaces nothing counts at once: engines beside the mills, the first trains, the first cars. So do cables.
// Rule: every town has one crew of builders, and crews can be sent to other towns, up to three to one town (P.crew, crews by town). Two crews finish everything that is new in their town in half of the
// ten years, so on average three quarters of it count in that decade; c crews: 1 - 1/(2c). In a town without a crew the new things count from the next decade on.
// In a game that runs by the clock (live.js) every new thing has a time of its own: P.at holds, by kind and town and then for homes, work, travel, walls and farms, after how much of the decade it stands
// (0 to TICKS, in steps of two months; LATER = no time given, the crews of the town count). It works for the rest of the decade.
export const CREW=[0,1/2,3/4,5/6],TICKS=60,LATER=255,SETS=["h","w","r","i","f"],times=()=>new Uint8Array((NK+SETS.length)*A).fill(LATER);
const both=(o,n,f,now)=>o===n||now?[[n,1]]:[[o,1-f],[n,f]],trips=(o,n,f)=>both(o,n,f,o===0||(o===1&&n===2));
// bad: a year in which something goes wrong (trials.js). Without it the step is the plain one. P.peek: a function that is told what each grid has and needs (four/market.js); it changes no number.
export function step(S,P,bad){
  enter(S.world||0);const ice=G.chill&&S.t>=G.chill.t0?frost(G.chill):null,hard=bad&&bad.heat?cold(bad.heat,ice):ice,colder=(bad&&bad.heat||1)*(ice?G.chill.x:1),waste=x=>steadyPart(x,hard?hard.T:GX),wd=bad&&bad.wind||1,dry=bad&&bad.dry||1,nk=bad&&bad.nuclear||1,over=bad&&bad.over;WM=hard?hard.W:WARM;
  const peek=bad&&bad.peek||P.peek||null,s=copy(S),t=s.t,g=G,pl=g.plant,dv=g.dev,y0=YEAR(t),know=knows(s,t,P.pio),ok=L=>L.every(i=>know[i]);
  if(P.pio>=0&&know[P.pio]&&t<TECH[P.pio][2])s.pio[P.pio]=1;
  const R={t,h:s.h,w:s.w,r:s.r,i:s.i,farm:s.f,cost:{},co2:{},area:[],grid:[]},people=PEOPLE.map(p=>p[t]),crew=Float64Array.from({length:A},(_,a)=>CREW[P.crew?P.crew[a]:1]);
  // Who burns the coal, the oil and the gas? Only counted when somebody asks (bad.use, for the page game-theory.html): note(name) books what was added since the last call. It changes no number.
  const use=bad&&bad.use,seen=[0,0,0],note=use?name=>{const u=use[name]||(use[name]=[0,0,0]);[coal,oil,gas].forEach((x,i)=>{u[i]+=x-seen[i];seen[i]=x})}:null;
  const part=(j,a)=>P.at&&P.at[j*A+a]<=TICKS?1-P.at[j*A+a]/TICKS:crew[a],FH=a=>part(NK,a),FW=a=>part(NK+1,a),FR1=a=>part(NK+2,a),FI=a=>part(NK+3,a),FF=a=>part(NK+4,a);
  // choices: an unknown one falls back to what the town has
  for(let a=0;a<A;a++){if(ok(HR[P.h[a]]))s.h[a]=P.h[a];if(ok(WR[P.w[a]]))s.w[a]=P.w[a];if(ok(TR[P.r[a]]))s.r[a]=P.r[a];if(P.i[a]>=S.i[a]&&ok(IR[P.i[a]]))s.i[a]=P.i[a];if(ok(FR[P.f[a]]))s.f[a]=P.f[a];s.d[a]=P.d[a]}
  for(let l=0;l<s.link.length;l++)s.link[l]=know[TI.power]?P.link[l]:0;
  // purse and growth asked for
  const from=S.clock,to=new Float64Array(A),mid=new Float64Array(A);let purse=0,grow=0;
  for(let a=0;a<A;a++){
    const go=s.d[a]===3?Math.min(20,Math.max(10,y0+10-from[a])):10*s.d[a];to[a]=Math.max(from[a],Math.min(from[a]+go,y0+10+AHEAD,LAST));mid[a]=(from[a]+to[a])/2;
    const i=income(from[a])*people[a]*10;purse+=LAW*i;const second=(to[a]-from[a])/10-1;if(second>0)grow+=second*invest(from[a])*i;
  }
  const have=P.paid?1/0:purse;let fixed=grow;                       // Rule: what is not spent stays with the people, nothing is saved or borrowed. P.paid: companies build with money of their own and the towns pay their bills (four/live.js)
  // building, in the order of the list, as far as the money reaches
  let spent=0;const fast=quick(S);
  for(let k=0;k<NK;k++)for(let a=0;a<A;a++){
    const n=P.n[k*A+a];if(!n)continue;
    if(n<0){let x=-n*unitOf(k,a,t);const o=(k*A+a)*N;for(let b=0;b<t&&x>0;b++)if(t-b<LIFE[k][b]){const c=Math.min(x,s.built[o+b]);s.built[o+b]-=c;x-=c}continue}
    if(!ok(NEEDOF(k,a)))continue;
    const u=unitOf(k,a,t),lim=POT[a][KINDS[k]];let gw=n*u;
    if(lim!==undefined){const old=k===K.turbine?standing(s,k,a,t)+standing(s,K.watermill,a,t)*1.5:standing(s,k,a,t);gw=Math.min(gw,Math.max(0,lim-old))}
    const slow=fast&&gw>0&&FAST.includes(k);if(slow)gw=Math.min(gw,Math.max(0,fast[speeds(k)])/gives(k,a,t));
    const up=over&&over[KINDS[k]]||1,c=price(k,t,gw,a,s);if(bad)gw=bad.built[(k*A+a)*N+t];else if(fixed+spent+c>have&&c>0)gw=lesson(k,t)?reach(k,t,Math.max(0,have-fixed-spent),a,s):gw*(Math.max(0,have-fixed-spent)/c); // in a bad year the same is built as in the good one, and the money is missing elsewhere
    if(slow)fast[speeds(k)]-=gw*gives(k,a,t);spent+=up*price(k,t,gw,a,s);s.built[(k*A+a)*N+t]+=gw;
  }
  R.cost.build=spent;fixed+=spent;
  const runs=(k,a,b)=>{const o=(k*A+a)*N+b,x=S.built[o]+s.built[o];if(!x)return 0;const y=t-b-LIFE[k][b];return y<0?b===t?x*part(k,a):x/2:y===0?x/4:0};      // GW of the plants of decade b that run, mean of the ten years
  const C=new Float64Array(NK*A);let om=0;
  for(let k=0;k<NK;k++)for(let a=0;a<A;a++){let c=0;for(let b=0;b<=t;b++)c+=runs(k,a,b);C[k*A+a]=c;if(c)om+=10*upkeep(k,t,c,a,S)}
  R.cost.keep=om;
  const eff=(k,a)=>{const e=pl[KINDS[k]].eff;let c=0,w=0;for(let b=0;b<=t;b++){const x=runs(k,a,b);c+=x;w+=x*e[b]}return c?w/c:e[t]};
  // needs of the towns
  const z=()=>new Float64Array(A),base=z(),warm=z(),flat=z(),dh=z(),dhp=z(),ways=new Float64Array(A*4),need1=[];
  let coal=0,oil=0,gas=0,stove=0,wood=0,dev=0,net=0,ins=0,dist=0,road=0;const cov=[];
  // the world "enough": what a person does and needs, against 2020; the trains carry more, the roads less
  const less=g.less,rails=m=>{const r=at(RAIL,m);return less?r*less.rail[t]/(r*less.rail[t]+(1-r)*less.road[t]):r};
  const devc=(d,gw)=>gw*dv[d].cap[t]*(10/dv[d].life+10*(Array.isArray(dv[d].om)?dv[d].om[t]:dv[d].om));
  for(let a=0;a<A;a++){
    const p=people[a],m=mid[a],q={};for(const k in Q)q[k]=at(Q[k],m)*p;if(hard)q.heat*=colder;if(less){const r=at(RAIL,m);q.travel*=r*less.rail[t]+(1-r)*less.road[t];for(const k of["heat","light","ships"])q[k]*=less[k][t]}need1.push(q);
    const h0=q.heat,warmth=h0*(g.ins[S.i[a]]*(1-FI(a))+g.ins[s.i[a]]*FI(a));q.useful=warmth;
    for(let j=S.i[a]+1;j<=s.i[a];j++)ins+=g.insc[j]*h0*(g.ins[j-1]-g.ins[j]);
    // homes and services
    for(const[h,x]of both(S.h[a],s.h[a],FH(a))){
      const hh=warmth*x;
      if(h===0)stove+=hh/g.stove;else if(h===1)coal+=hh/g.coalstove[t];
      else if(h===2){oil+=hh/dv.oilb.eff[t];dev+=devc("oilb",hh*PEAK)}
      else if(h===3){gas+=hh/dv.gasb.eff[t];dev+=devc("gasb",hh*PEAK)}
      else if(h===4){warm[a]+=hh/dv.hp.eff[t];dev+=devc("hp",hh*PEAK)}
      else{const n=g.areas[a].city?g.net.city:g.net.area,d=hh/(1-n.loss);dh[a]+=d;ways[a*4+h-5]+=d;net+=hh*n.cap*(10/40)}
    }
    base[a]+=q.light;if(note)note("home");
    // work and steam for factories and farms
    const mill=Math.min(MILL*p,C[K.watermill*A+a]*pl.watermill.flh/1000+C[K.windmill*A+a]*pl.windmill.flh/1000*wd),rest=Math.max(0,q.work-mill);q.mill=mill;
    for(const[w,x]of both(S.w[a],s.w[a],FW(a),S.w[a]===0)){if(w===1){const e=rest*x/dv.steam.eff[t];coal+=e;dev+=devc("steam",rest*x/3)}else if(w>=2)base[a]+=rest*x}
    for(const[w,x]of both(S.w[a],s.w[a],FW(a))){
      const st=q.boil*STEAM*x;
      if(w===0){stove+=st/dv.solid.eff;dev+=devc("solid",st*WPEAK)}
      else if(w<=2){coal+=st/dv.solid.eff;dev+=devc("solid",st*WPEAK)}
      else if(w===3){oil+=st/dv.fluid.eff;dev+=devc("fluid",st*WPEAK)}
      else if(w===4){gas+=st/dv.fluid.eff;dev+=devc("fluid",st*WPEAK)}
      else if(w===5){wood+=st/dv.solid.eff;dev+=devc("solid",st*WPEAK)}
      else{base[a]+=st/2/dv.eboil.eff+st/2/dv.ihp.eff[t];dev+=devc("eboil",st/2*WPEAK)+devc("ihp",st/2*WPEAK)}
    }
    if(note)note("work");
    // travel, at the wheel
    for(const[r,x]of trips(S.r[a],s.r[a],FR1(a))){
      const T=q.travel*x,ra=rails(m)*T,ro=T-ra,mix=g.road.people*g.road.petrol+(1-g.road.people)*g.road.lorry,fuel=ro/mix;
      if(r===1)coal+=T/g.strain[t];
      else if(r>=2){
        if(r===2){if(t<11)coal+=ra/g.strain[t];else oil+=ra/g.diesel[t]}else base[a]+=ra/g.road.etrain;
        const pe=g.road.people*fuel,go=(1-g.road.people)*fuel,k=T/(at(Q.travel,2024)*p)*p*10;
        if(r<=3)oil+=fuel;
        else{base[a]+=pe*g.road.petrol/g.road.ecar;road+=g.ecar[t]*k;if(r===4)oil+=go;else{base[a]+=go*g.road.lorry/g.road.elorry;road+=g.elor[t]*k}}
      }
    }
    if(note)note("travel");
  }
  for(let a=0;a<A;a++){base[a]/=1-g.grid.lost;warm[a]/=1-g.grid.lost} // lost in the grid
  // Rule: the plasma plants that split methane run on the biogas of the country and take it before anybody burns it; without enough of it they stand still for a part of the year (fed)
  let bioM=0,pyroM=0;for(let a=0;a<A;a++){bioM+=C[K.biogas*A+a]*8.76;pyroM+=C[K.pyro*A+a]*pl.pyro.flh/1000}const fed=pyroM>0?Math.min(1,bioM/pyroM):0;
  // plants that need steady power. Rule of the older games: works for ammonia, fuel and the carbon dioxide of chimneys take it all year. In the main game (P.works) they take it only as far as they run (settle, below)
  for(let a=0;a<A;a++)flat[a]=(P.works?0:C[K.efuel*A+a]*pl.efuel.el+C[K.ammonia*A+a]*pl.ammonia.el)+C[K.dac*A+a]*8.76e-3*pl.dac.el[t]/8.76+(P.works?0:C[K.capture*A+a]*1e-3*pl.capture.el[t])+C[K.char*A+a]*pl.char.flh/8760*pl.char.el+C[K.arc*A+a]*pl.arc.flh/8760+C[K.pyro*A+a]*pl.pyro.flh/8760*pl.pyro.el*fed;
  // steady heat for the town networks: reactors, solar heat with a pit store, earth heat. A reactor that gives heat makes less power, earth heat needs power for its pumps.
  const steady=z();dhp.fill(1);
  for(let a=0;a<A;a++){
    if(!dh[a])continue;const n=C[K.nuclear*A+a]*pl.nuclear.flh/1000*pl.nuclear.heat*nk,g0=C[K.geo*A+a]*pl.geo.flh/1000,w=steady[a]=n+g0+C[K.solheat*A+a]*8.76;
    if(w){const u=waste(w/dh[a]);dhp[a]=1-u;flat[a]+=u*dh[a]*(n*pl.nuclear.cv+g0*pl.geo.el[t])/w/8.76}
  }
  // grids: areas joined by cables
  const id=Array.from({length:A},(_,a)=>a),root=a=>{while(id[a]!==a)a=id[a];return a};
  for(let l=0;l<s.link.length;l++)if(s.link[l]){const x=root(g.links[l][0]),y=root(g.links[l][1]);if(x!==y)id[y]=x}
  const grids={};for(let a=0;a<A;a++)(grids[root(a)]=grids[root(a)]||[]).push(a);
  // what the land gives: biogas, straw for the ovens, wood of the new forests; wood from abroad: at most 10 GJ per person, from the 2000s
  const pop=people.reduce((a,b)=>a+b,0),wMax=t>=15?pop*10/3.6:0;let bio=0,straw=0,forest=0,sink=0;
  for(let a=0;a<A;a++){bio+=C[K.biogas*A+a]*8.76;straw+=C[K.char*A+a]*pl.char.flh/1000}straw=Math.min(straw,g.straw[t]*dry);
  for(let a=0;a<A;a++)for(let b=0;b<t;b++){const k=s.built[(K.forest*A+a)*N+b];if(!k)continue;const age=t-b;sink+=k*5.4e-4*(age<=4?1:age===5?.76:0);if(age>=2)forest+=k*1.43e-3}
  const homeW=g.wood[t]+g.straw[t]*dry-straw+forest,sD=stove+homeW+wMax,wAll=(sD+Math.sqrt(Math.max(0,sD*sD-4*stove*homeW)))/2-stove;      // all the wood that can be burnt outside the stoves
  let covE,impE,wooE,stack,woodC,gasC,nh3,el,cav,vom,fuelF,trade,bought,netin,power,list,woodK=1,arcN,pyroG,coT,coF,h2P;const was=[coal,oil,gas,wood,dist],dhp0=dhp.slice();
  // Wood stations share the wood that is left: when it does not reach, they run with a part of their power and the other stations take over. More power burns more wood, but less and less
  // (the load is not always there), so Newton's steps never pass the limit, nor does the part that would be right if they ran at every hour.
  let most=1,every=0;for(let a=0;a<A;a++)if(C[K.woodst*A+a])every+=C[K.woodst*A+a]*8.76/eff(K.woodst,a);
  // P.works: how much hydrogen and carbon dioxide there is depends on the power that the works themselves take. So the year is reckoned without them first, then with the power for what they made, until that hardly changes (two or three times).
  // R.run: the part of the year that the works of a town run: ammonia, fuel, capture
  const went=P.works?R.run=[z(),z(),z()]:null,work=z();let fix=went?0:9,cem=0;if(went)for(let a=0;a<A;a++)cem+=at(GAS.cem,mid[a])*people[a];
  const settle=()=>{
    let co2=bio*pl.biogas.co2,d=0,sum=0;for(let a=0;a<A;a++){const m=C[K.capture*A+a]*8.76e-3,c=m?Math.min(m,pl.capture.rate[t]*(stack[a]+(a?0:cem))):0;went[2][a]=m?c/m:0;co2+=c+C[K.dac*A+a]*8.76e-3}
    const lim=fuelF>1e-12?Math.min(1,co2/pl.efuel.co2/fuelF):0;
    for(const x of list){let am=0,ef=0;for(const a of x.L){am+=C[K.ammonia*A+a];ef+=C[K.efuel*A+a]}
      for(const a of x.L){went[0][a]=am?x.am/am/8.76:0;went[1][a]=ef?x.fu*lim/ef/8.76:0;const w=C[K.ammonia*A+a]*pl.ammonia.el*went[0][a]+C[K.efuel*A+a]*pl.efuel.el*went[1][a]+C[K.capture*A+a]*1e-3*pl.capture.el[t]*went[2][a];d+=Math.abs(w-work[a]);sum+=w;flat[a]+=w-work[a];work[a]=w}}
    return d>.02*sum&&d>1e-4;
  };
  for(let turn=0;;turn++){let slope=0;
  arcN=pyroG=coT=coF=h2P=0;covE=z();impE=z();wooE=z();stack=z();woodC=z();gasC=z();nh3=el=cav=vom=fuelF=trade=bought=netin=0;power={water:0,nuclear:0,wind:0,sea:0,sun:0,wood:0,h2:0,gas:0,oil:0,coal:0,imp:0,exp:0,cur:0,miss:0};list=[];R.grid=[];[coal,oil,gas,wood,dist]=was;dhp.set(dhp0);
  for(const key in grids){
    const L=grids[key],sum=k=>{let c=0;for(const a of L)c+=C[k*A+a];return c},add=(b)=>{let c=0;for(const a of L)c+=b[a];return c};
    const q={base:add(base)/8.76,warm:0,flat:add(flat),wood:woodK*sum(K.woodst),gas:sum(K.gasst),oil:sum(K.oilst),coal:sum(K.coal),h2:sum(K.h2st),bat:sum(K.battery),elz:sum(K.electro)+sum(K.soec)+sum(K.split),ab:0,buy:0};
    const E1=sum(K.electro),O1=sum(K.soec),S1=sum(K.split),Y1=sum(K.pyro),zs=S1?S1/(E1+O1+S1):0,N1=sum(K.nuclear)*pl.nuclear.flh/8760*nk,X=[0,0];if(!(bad&&bad.alone))for(const a of L)if(C[K.abroad*A+a])X[g.abroad.area[a][2]]+=C[K.abroad*A+a];q.ab=X[0]+X[1];
    if(q.ab)for(let i=0;i<H;i++)PR[i]=t<EXCHANGE?5*g.price.coal[t]/pl.coal.eff[t]/10:(X[0]*PN[0][i]+X[1]*PN[1][i])/q.ab;
    // hydrogen per unit of power. Solid oxide cells need steam too: from the heat of the ammonia and fuel works, the rest from an electric boiler
    let he=pl.electro.eff[t];if(O1){
      const so=pl.soec.eff[t],AM=sum(K.ammonia),FU=sum(K.efuel),y=AM*pl.ammonia.h2+FU*pl.efuel.h2,part=O1*so/(E1*he+O1*so),r=y?Math.min(1,(AM*pl.soec.nh3+FU*pl.soec.fuel)/(y*part*pl.soec.steam[t]/so)):0;
      he=(E1*he+O1*so/(1+pl.soec.steam[t]*(1-r)/dv.eboil.eff))/(E1+O1);
    }
    const green=sum(K.wind)+sum(K.sea)+sum(K.sun)+sum(K.turbine),W=sum(K.turbine)*pl.turbine.flh/8760;
    const mix=peek?[]:null;let ewi=0,ese=0,esu=0;V.fill(W+N1);const dark=bad&&bad.dark,d0=dark?stretch(dark.days*8):0,d1=dark?d0+dark.days*8:0,inD=[0,0,0];
    if(green>0)for(const[k,n]of[[K.wind,"wind"],[K.sea,"sea"],[K.sun,"sun"]])for(let e=0;e<2;e++)for(let b=0;b<=t;b++){
      let c=0;for(const a of L){if(g.areas[a].east!==e)continue;const x=runs(k,a,b);if(x)c+=x*(n==="wind"?g.areas[a].wind:n==="sea"?g.areas[a].seaf:1)}
      if(!c)continue;const flh=n==="sun"?pl.sun.flh[b]:pl[n].flh[b]*wd,f=shape(n,n==="sun"?0:e,flh);if(mix)mix.push({n,e,gw:c,flh});let q=0;for(let i=0;i<H;i++){const v=c*f[i];V[i]+=v;q+=v}q*=.003;if(k===K.wind)ewi+=q;else if(k===K.sea)ese+=q;else esu+=q;
      if(dark){let w=0;for(let i=d0;i<d1;i++)w+=c*f[i];inD[k===K.wind?0:k===K.sea?1:2]+=w*.003}
    }
    if(dark){                                  // weeks without much wind and sun: in the coldest stretch both together give only a part of their mean of the year
      const w=inD[0]+inD[1]+inD[2],x=w>0?Math.min(1,dark.part*(ewi+ese+esu)*(d1-d0)/H/w):1;
      for(let i=d0;i<d1;i++)V[i]=W+N1+(V[i]-W-N1)*x;ewi-=inD[0]*(1-x);ese-=inD[1]*(1-x);esu-=inD[2]*(1-x);
    }
    const hpn=L.filter(a=>ways[a*4+3]),cop=dv.nhp.eff[t]*(1-g.grid.lost);
    if(q.base+q.flat+(add(warm)+hpn.reduce((c,a)=>c+ways[a*4+3]/cop,0))/8.76<=0)continue;
    let B=null,used=null,got=1,hp=0;const dh0=L.map(a=>dhp[a]),stations=q.wood+q.gas+q.oil+q.coal+q.h2+q.elz>0;
    for(let pass=0;pass<(hpn.length&&stations?2:1);pass++){
      q.warm=(add(warm)+hpn.reduce((c,a)=>c+ways[a*4+3]*dhp[a]/cop,0))/8.76;
      if(q.ab)q.buy=g.abroad.buy[t]*(q.base+q.flat+q.warm);
      if(!green&&!q.bat&&!q.h2&&!N1&&!q.ab){    // only stations: no need to look for surplus
        B=fired(q);
      }else B=balance(q);
      // hydrogen: power station first, then ammonia, then fuel. Rule: electrolysers and the plants that split CO2 share the surplus by their size; the steady plasma plants run as far as the power reaches (got)
      got=Math.max(0,1-B.u/(8.76*(q.base+q.flat+q.warm)));hp=Y1*pl.pyro.flh/1000*fed*got*pl.pyro.h2;
      const made=B.ez*(1-zs)*he+hp,want=B.eh/pl.h2st.eff,give=P.works?Math.max(0,made-(sum(K.ammonia)*pl.ammonia.h2+sum(K.efuel)*pl.efuel.h2)*8.76):made,phi=want>0?Math.min(1,give/want):0;      // P.works (four/live.js): there the works come first, and the stations burn what they leave
      B.h=B.eh*phi;if(q.h2){B.eg=B.g2*phi+B.eg*(1-phi);B.eo=B.o2*phi+B.eo*(1-phi);B.ec=B.c2*phi+B.ec*(1-phi);B.u=B.u2*phi+B.u*(1-phi)}
      B.left=made-B.h/pl.h2st.eff;B.made=made;
      // heat of the stations and electrolysers, taken by the town networks of the same area
      used=[];for(let i=0;i<L.length;i++){
        const a=L[i];if(!dh[a]){used.push(0);continue}
        const sh=(k,e)=>{const c=sum(k);return c?e*C[k*A+a]/c:0};
        const w=sh(K.coal,B.ec)/pl.coal.cb[t]+sh(K.oilst,B.eo)/pl.coal.cb[t]+sh(K.gasst,B.eg)/pl.gasst.cb[t]+sh(K.h2st,B.h)/pl.h2st.cb+sh(K.woodst,B.ew)*pl.woodst.hp[t]+(E1?sh(K.electro,B.ez*E1/(E1+O1+S1))*pl.electro.heat[t]:0);
        const u=waste((steady[a]+w)/dh[a]);dhp[a]=1-u;used.push(Math.max(0,u-1+dh0[i])*dh[a]);
      }
    }
    // hydrogen for ammonia and fuel
    const am=Math.min(sum(K.ammonia)*8.76,B.left/pl.ammonia.h2),co=B.ez*zs*pl.split.eff[t],FC=sum(K.efuel)*8.76,h=Math.max(0,B.left-am*pl.ammonia.h2);
    // fuel from CO needs a third less hydrogen, so CO goes first; fc: the fuel that is made from it
    const c1=Math.min(FC,co/pl.split.co),short=h<c1*pl.split.h2,fu=short?h/pl.split.h2:c1?Math.min(FC,c1+(h-c1*pl.split.h2)/pl.efuel.h2):Math.min(FC,h/pl.efuel.h2),fc=Math.min(c1,fu);
    if(B.made>0){                              // the cavern holds the largest swing of the year, of hydrogen and (rule) of CO in the same way
      const useC=(am*pl.ammonia.h2+(fu-fc)*pl.efuel.h2+fc*(pl.split.h2+pl.split.co))/H,all=useC*H+B.h/pl.h2st.eff,k=all/(B.made+co),gas1=(1-zs)*he+zs*pl.split.eff[t],ph=B.eh>0?B.h/B.eh:0;let lv=0,lo=0,hi=0;
      for(let b=0;b<H;b++){lv+=EE[b]*gas1*.003*k+hp/H*k-useC-HH[b]*ph/pl.h2st.eff*.003;if(lv<lo)lo=lv;if(lv>hi)hi=lv}
      cav+=(hi-lo)*1000*g.cavern[t]*.1;
    }
    if(mix)peek({L,q:{...q},mix,water:W,nuclear:N1,he,X,B:{...B}});       // for the control room (week.js) and the market (four/market.js): what this grid has and needs
    list.push({L,B,fu,am});nh3+=am;fuelF+=fu;coT+=co;coF+=fc;h2P+=hp;
    for(const a of L){arcN+=C[K.arc*A+a]*pl.arc.flh/pl.arc.kwh[t]*got;pyroG+=C[K.pyro*A+a]*pl.pyro.flh/1000*fed*got}
    const D=(q.base+q.flat+q.warm)*8.76,made=D-B.u;let f1=0;       // the need after the waste heat has done its part
    for(let i=0;i<L.length;i++){
      const a=L[i],sh=(k,e)=>{const c=sum(k);return c?e*C[k*A+a]/c:0},x=pl.coal.cv*used[i],pc=sh(K.coal,B.ec),po=sh(K.oilst,B.eo),pg=sh(K.gasst,B.eg),pw=sh(K.woodst,B.ew),tot=pc+po+pg||1;
      const fc=pc?(pc+x*pc/tot)/eff(K.coal,a):0,fo=po?(po+x*po/tot)/eff(K.oilst,a):0,fg=pg?(pg+x*pg/tot)/eff(K.gasst,a):0,fw=pw?pw/eff(K.woodst,a):0;
      coal+=fc;oil+=fo;gas+=fg;wood+=fw;if(C[K.woodst*A+a])slope+=C[K.woodst*A+a]*B.hw/eff(K.woodst,a);f1+=pc+po+pg;stack[a]=fc*g.co2.coal+fo*g.co2.oil+(gasC[a]=fg*g.co2.gas)+(woodC[a]=fw*.3667);
      vom+=10*(pc*pl.coal.vom[t]+po*pl.oilst.vom[t]+pg*pl.gasst.vom[t]+pw*pl.woodst.vom[t]);
    }
    for(const a of L){covE[a]=made/D;impE[a]=made>0?f1/made:0;wooE[a]=made>0?B.ew/made:0}
    vom+=10*(ewi*pl.wind.vom[t]+ese*pl.sea.vom[t]);
    // trade: bought power is paid by the hour; what is sent out is paid only up to the amount that comes in (rule). The CO2 of what is bought on balance counts, with the stations of the neighbours.
    if(q.ab){trade+=10*(B.iv-(B.ex>0?B.xv*Math.min(1,B.im/B.ex):0));const x=Math.max(0,B.im-B.ex);netin+=x;bought+=x*(X[0]*g.abroad.co2[0][t]+X[1]*g.abroad.co2[1][t])/q.ab;power.imp+=B.im;power.exp+=B.ex}
    power.nuclear+=N1*8.76;power.water+=W*8.76;power.wind+=ewi;power.sea+=ese;power.sun+=esu;power.wood+=B.ew;power.h2+=B.h;power.gas+=B.eg;power.oil+=B.eo;power.coal+=B.ec;power.cur+=B.cur;power.miss+=B.u;el+=D;
    dist+=(D-q.flat*8.76)*g.grid.dist*(10/g.grid.life+10*g.grid.om);
    R.grid.push({L:L.slice(),need:D,miss:B.u,peak:B.um,cur:B.cur,h2:B.made,ez:B.ez,co,cap:green+q.wood+q.gas+q.oil+q.coal+q.h2+N1+q.ab,imp:B.im,exp:B.ex});
  }
  if(fix<4&&settle()){fix++;turn--;continue}
  const burnt=wood-was[3];if(turn>5||burnt<=1e-9)break;let other=was[3];for(let a=0;a<A;a++)if(ways[a*4+1])other+=ways[a*4+1]*dhp[a]/dv.nstraw.eff;
  const left=Math.max(0,wAll-other);
  if(burnt>left*1.004){most=Math.min(most,woodK*left/burnt);woodK=Math.min(most,Math.max(left/every,slope>1e-12?woodK-(burnt-left)/slope:0)*(turn?.99:1))}
  else{if(woodK>=most||burnt>.985*left||slope<=1e-12)break;woodK=Math.min(most,woodK+(left-burnt)/slope)}
  }
  if(note)note("power");
  R.wood=woodK;                                 // the share of their power that the wood stations can run with
  // heat that the networks still need from their own boilers
  for(let a=0;a<A;a++)if(dh[a]){
    const x=dhp[a],W=h=>ways[a*4+h-5]*x;let q;
    if(q=W(5)){coal+=q/dv.solid.eff;dev+=devc("solid",q*PEAK)}if(q=W(6)){wood+=q/dv.nstraw.eff;dev+=devc("nstraw",q*PEAK)}if(q=W(7)){gas+=q/dv.ngas.eff;dev+=devc("ngas",q*PEAK)}if(q=W(8))dev+=devc("nhp",q*PEAK);
  }
  if(note)note("net");
  // cables
  let cable=0;for(let l=0;l<s.link.length;l++)if(s.link[l]){
    const[x,y,km,wet]=g.links[l],size=a=>{let c=0;for(const k of[K.turbine,K.coal,K.oilst,K.gasst,K.woodst,K.wind,K.sea,K.sun,K.h2st,K.nuclear,K.abroad])c+=C[k*A+a];return Math.max(c,1.414*(base[a]+warm[a])/8.76+flat[a])},gw=Math.min(size(x),size(y));
    cable+=(over?over.cable:1)*gw*(g.grid.over*(km-wet)/1000*(.25+.15)+(wet?(g.grid.sea*wet/1000*(.25+.25)+g.grid.conv*(.25+.15)):0));
  }
  // gas: home-made biogas first, then the gas of the straw ovens
  // Methane for the plasma plants is not burnt
  const burn=gas;gas+=pyroG;if(note)note("plasma");const bioUsed=Math.min(bio,gas),charG=Math.min(burn,gas-bioUsed,straw*pl.char.gas);vom+=10*(bio*pl.biogas.vom[t]+straw*pl.char.vom);
  const gasIn=gas-bioUsed-charG;
  // ships, planes and machines; fertiliser
  let S0=0,N0=0;for(let a=0;a<A;a++){S0+=need1[a].ships;N0+=need1[a].nitro}
  // cement for the whole country is burnt at Aalborg; its CO2 leaves through a stack that can be cleaned
  let cement=0;for(let a=0;a<A;a++)cement+=at(GAS.cem,mid[a])*people[a];stack[0]+=cement;
  // CO2 for fuel: from biogas, from the stacks, from the air
  let fos=0,green=0,air=0;for(let a=0;a<A;a++){const c=Math.min(C[K.capture*A+a]*8.76e-3,pl.capture.rate[t]*stack[a]),b=stack[a]>0?(woodC[a]+gasC[a]*(gas>0?bioUsed/gas:0))/stack[a]:0;fos+=c*(1-b);green+=c*b;air+=C[K.dac*A+a]*8.76e-3}
  const cdx=bio*pl.biogas.co2;let need=Math.min(fuelF,(fos+green+air+cdx)/pl.efuel.co2)*pl.efuel.co2;const fu=need/pl.efuel.co2;
  for(const k of[0,1,2,3]){const v=[cdx,green,air,fos][k],u=Math.min(v,need);need-=u;if(k===0){green+=cdx-u}else if(k===1)green-=u;else if(k===2)air-=u;else fos-=u}
  const stored=know[TI.ccs]&&!g.nostore?fos+Math.min(green,REMOVE*pop)+Math.min(air,REMOVE*pop):0;
  const nA=Math.min(N0,arcN),nT=nh3/5.1667*1000*14/17,nOwn=Math.min(N0,nA+nT),nShip=Math.max(0,nT-(N0-nA))*17/14*5.1667/1000,shipA=Math.min(nShip,SHIPS*S0/(less?less.ships[t]:1)),shipF=Math.min(fu,S0-shipA),roadF=Math.min(fu-shipF,oil),oilS=S0-shipA-shipF;
  oil+=oilS-roadF;const charO=Math.min(oil,straw*pl.char.oil);oil-=charO;if(note)note("ships");
  // wood and peat
  const home=homeW,D=stove+wood,own=D>0?Math.min(1,home/D):1;let peat=stove*(1-own),wIn=wood*(1-own),covS=1,covW=1;
  if(peat>g.peatmax){covS=own+(1-own)*g.peatmax/peat;peat=g.peatmax}
  // peat replaces wood only in stoves
  if(wIn>wMax){covW=1-(wIn-wMax)/wood;wIn=wMax}
  // the world wars: fuel from abroad only as a part of what was bought in the decade before (Statistics Denmark); home fuel fills the gap up to what Denmark dug and cut in 1944
  const want=coal+oil+gasIn+wIn,allow=g.war[t]!==undefined?Math.min(want,g.war[t]*s.imp):want,war=want>0?allow/want:1;let covI=1,extra=0;
  if(war<1){const gap=want-allow;extra=Math.min(gap,Math.max(0,g.homemax-peat-own*D));covI=1-(gap-extra)/want;coal*=war;oil*=war}
  s.imp=allow;R.war=war<1?{want,allow,extra,cov:covI}:null;
  const gasW=gasIn*war,woodIn=wIn*war,peatAll=peat+extra;
  // Solid carbon of the plasma plants never becomes CO2. As long as gas is bought it only makes up for that gas. What is more than that comes out of the air by way of the fields: it counts inside the
  // same share of the world's limit as the CO2 of plants that goes into the ground.
  const solid=pyroG*pl.pyro.solid,kept=solid-Math.max(0,solid-gasW*g.co2.gas-(REMOVE*pop-(stored?Math.min(green,REMOVE*pop):0)));
  // farms: the animals and fields of the whole country, by the land of the areas, each at the clock of its town (Rule: grown for the whole people, so by all people at that clock)
  const I0=people.reduce((c,p,a)=>c+p*income(from[a]),0),fr=g.farm;let dig=0,man=0,nma=0,nso=0,rest=0,nre=0,fga=0,farm=0,wet=0;
  for(let a=0;a<A;a++){
    const m=mid[a],n=pop*g.areas[a].farm,b=1-g.gas.digest*Math.min(1,C[K.biogas*A+a]/POT[a].biogas),d0=at(GAS.dig,m)*n,m0=at(GAS.man,m)*n*b,n0=at(GAS.nman,m)*n*b,s0=at(GAS.nsoil,m)*n;
    for(const[k,x]of both(S.f[a],s.f[a],FF(a))){
      const h=k===1||k===4?.5:1,ac=k>=2?fr.acid*(1-.45*Math.min(1,C[K.biogas*A+a]/POT[a].biogas)):0,fe=k>=3?fr.feed:0,fi=k>=3?fr.field:0;
      dig+=d0*x*h*(1-fe);man+=m0*x*h*(1-ac);nma+=n0*x*h*(1-ac);nso+=s0*x*(1-fi);
      farm+=10*x*(((m0*GWP.ch4+n0*GWP.n2o)*h*ac*fr.cacid+d0*GWP.ch4*h*fe*fr.cfeed+s0*GWP.n2o*fi*fr.cfield)/1000+(h<1?fr.half[t]*I0*g.areas[a].farm:0));
    }
    rest+=at(GAS.rest,m)*people[a];nre+=at(GAS.noth,m)*people[a];fga+=at(GAS.fgas,m)*people[a];wet+=C[K.wet*A+a]*pl.wet.save;
  }
  rest+=bio*3600*g.gas.loss[t]/g.gas.ch4;          // methane lost by the biogas plants, thousand tonnes
  const L0=g.gas.land,ch4=dig+man+rest+L0.m[t],n2o=nma+nso+nre+L0.n[t];
  // money
  const pf=bad&&bad.fuel,pr=pf?Object.fromEntries(Object.entries(g.price).map(([k,v])=>[k,pf[k]?v.map(x=>x*pf[k]):v])):g.price,fuel=10*(coal*pr.coal[t]+oil*pr.oil[t]+gasW*pr.gas[t]+(own*D+woodIn+straw)*pr.wood[t]+peatAll*pr.peat[t])+10*(N0-nOwn)*17/14*2.4/.0571/3.6*pr.gas[t]/1000;
  const keep=ins+om+dev+net+dist+cable+road+cav,run=Math.max(1e-6,fuel+vom+trade+10*stored*g.store[t]);fixed+=keep+farm;
  R.cost={grow,build:spent,keep:om,insulation:ins,devices:dev+road,network:net,cables:dist+cable+cav,fuel:fuel,run:vom+10*stored*g.store[t],farm,trade};
  const total=fixed+run,f=total<=have?1:Math.max(0,(have-fixed)/run);
  R.purse=purse;R.total=Math.min(total,have);R.ask=total;R.short=Math.max(0,total-have);R.f=f;
  // cover of each need, and how far each town grows: it reaches the year whose needs its energy can carry
  const kinds=["heat","light","work","boil","travel","ships"];
  for(let a=0;a<A;a++){
    const q=need1[a],e=covE[a]*(1-impE[a]*(1-covI)-wooE[a]*(1-covW)),c={},mean=(M,F)=>M.reduce((c,[k,x])=>c+x*F(k),0);
    c.heat=mean(both(S.h[a],s.h[a],FH(a)),h=>h===0?covS:h===6?covW:h===4||h===8?e:covI)*f;
    c.light=q.light>1e-9?e*f:1;
    c.work=q.work>q.mill?(q.mill+(q.work-q.mill)*mean(both(S.w[a],s.w[a],FW(a),S.w[a]===0),w=>w===0?0:w===1?covI:e))/q.work*f:1;
    c.boil=mean(both(S.w[a],s.w[a],FW(a)),w=>w===0?covS:w===5?covW:w===6?e:covI)*f;
    c.travel=q.travel>1e-9?mean(trips(S.r[a],s.r[a],FR1(a)),r=>r===0?0:r===5?e:r>=3?Math.min(e,covI):covI)*f:1;
    c.ships=q.ships>1e-9?covI*f:1;
    let gr=1,stop="";for(const k of kinds){if(c[k]>.995)continue;const n1=at(Q[k],from[a]),n2=at(Q[k],mid[a]),rho=n2>0?Math.min(.9,n1/n2):.9;const v=Math.max(-1,(c[k]-rho)/(1-rho));if(v<gr){gr=v;stop=k}}
    const d=to[a]-from[a];s.clock[a]=Math.min(LAST,Math.max(1850,gr>=0?from[a]+d*gr:from[a]+10*gr));
    cov.push(c);R.area.push({people:people[a],from:from[a],to:s.clock[a],asked:to[a],cover:c,stop,need:q,waste:dh[a]?1-dhp[a]:0,stack:stack[a]});
  }
  // Greenhouse gases, million tonnes of CO2e a year as the Danish law counts them; "land" is the real forests, fields and drained soils of that decade
  const x=R.co2={coal:coal*g.co2.coal*f,oil:oil*g.co2.oil*f,gas:gasW*g.co2.gas*f,peat:peatAll*g.co2.peat*f,abroad:bought,fertiliser:(N0-nOwn)*N_CO2,cement,farms:((dig+man)*GWP.ch4+(nma+nso)*GWP.n2o)/1000,waste:(rest*GWP.ch4+nre*GWP.n2o)/1000+fga,
    land:L0.c[t]+(L0.m[t]*GWP.ch4+L0.n[t]*GWP.n2o)/1000,stored:-stored*f,forest:-sink,char:-straw*pl.char.co2,wet:-wet,carbon:-kept*f};
  x.net=0;for(const k in x)if(k!=="net")x.net+=x[k];
  R.gases={ch4,n2o,fgas:fga,co2:x.net-(ch4*GWP.ch4+n2o*GWP.n2o)/1000-fga};
  R.flights=mid.reduce((c,m,a)=>c+at(AIR,m)*people[a],0)*g.co2.oil*(less?less.fly[t]:1);
  // Warming if the whole world lived like this Denmark. Methane does not pile up like CO2: its flow and its change over 20 years count.
  const M=((dig+man+L0.m[t])*MF+rest*MW)/pop,old=t>1?s.m[t-2]*g.world[t-2]:g.gas.pre[t][0]*g.gas.pre[t][1],now=M*g.world[t];s.m.push(M);
  R.warm={co2:10*TCRE*(R.gases.co2+fga)/pop*g.world[t],n2o:10*TCRE*n2o*WN/1000/pop*g.world[t],ch4:10*TCRE*MG*(MS*now+(1-MS)*(now-old)*MH)/1000};
  s.co2.push(x.net);R.deg=R.warm.co2+R.warm.n2o+R.warm.ch4;s.deg+=R.deg;
  // living standard: income after the energy bill, against the real Danes after theirs
  const have1=people.reduce((c,p,a)=>c+income((from[a]+s.clock[a])/2)*p,0)-R.total/10,ref=income((Math.min(LAST,y0)+Math.min(LAST,y0+10))/2)*pop*(1-BILL[Math.min(t,BILL.length-1)]);
  s.wel+=have1;s.ref+=ref;R.wel=have1/ref;s.paid+=R.total;s.earned+=have1*10+R.total;R.share=R.total/(have1*10+R.total);R.pop=pop;R.power=power;R.el=el;
  R.plasma={n:arcN,nUsed:nA,fed,gas:pyroG,h2:h2P,solid,kept:kept*f,co:fuelF>0?coF*fu/fuelF*pl.split.co:0,coFuel:fuelF>0?coF*fu/fuelF:0};
  R.fuel={coal,oil,gas:gasW,bio:bioUsed+charG,straw,net:netin,wood:own*D+woodIn,peat:peatAll,efuel:fu,ammonia:nh3,ships:shipA+shipF,home,imported:covI};R.known=know;
  s.t=t+1;s.last=R;s.log.push({net:x.net,deg:R.deg,cost:R.total,purse,wel:R.wel});
  return s;
}

// ---------- the end of a game: four marks, then degrees
export function result(s){
  const cities=s.clock.reduce((c,x)=>c+(x>=2020?1:0),0),wel=s.wel/s.ref,net=s.co2[N-1];
  const marks=[cities===A,wel>=.99,net<=0,s.deg<1.5];
  return{cities,wel,net,deg:s.deg,share:s.paid/s.earned,marks,stars:marks.filter(Boolean).length};
}
/* made by a program from /assets/js/game/engine.js, sha256 b976108377a08ef3 */
