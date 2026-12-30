// One Denmark: the rules. Four companies on one map of Denmark, one step is one year, 1850 to 2050.
// Numbers about the world (people, need of power, prices, costs, weather) come from the sourced data of the game (data.js, engine.js; the list of sources stands on game.html).
// Whatever stands in RULE, PLACES and in the columns "size", "build" and "firm" of KIND is a rule of this game and no fact.
import {G} from "../data.js";
import * as E from "../engine.js";
import {market} from "../../../../../assets/js/game/one/market.js";

export const VERSION=1,NC=4,NR=13,Y0=1850,Y1=2050,AGES=[1890,1930,1970,2010,2050];
export const age=y=>Math.min(4,(y-Y0)/40|0),dec=y=>Math.max(0,Math.min(19,Math.floor((y-Y0)/10)));
const pick=(x,t)=>Array.isArray(x)?x[t]:x;
export const HOOK={};     // the rules of level 2 ("Molecules", mol.js) hang themselves in here when that file is loaded; they are only asked when a game has S.mol
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sum=l=>{let s=0;for(const x of l)s+=x;return s};
const zero=()=>new Array(NR).fill(0);

// ---------- the rules
export const RULE={
  rate:.04,deep:.07,   // interest on what a company owes: this for a small debt, and up to this much more when it owes a whole year of bills
  fair:.07,            // the price of the council lets a station earn this on what it cost
  margin:.04,          // and leaves this on top of all costs
  lag:4,               // years until the price of the council has followed the costs
  office:.04,          // offices and wages: part of what the homes pay
  spare:1.05,          // the council pays for stations up to the need of the hardest evening times this
  step:.1,steps:2,     // one step of a company's own price, and how many steps there are
  lost:2,              // where power is missing, the market price is the mean cost of a MWh times this
  tax:.5,taxfree:.2,   // of what a company earns beyond this part of its bills, the state takes this part
  purse:1,owners:.5,   // of the money above this many yearly bills, the owners take this part each year: money that lies idle is lost
  buyout:.2,           // whoever replaces the old station of another company pays it this part of the new one's price
  keeps:3,             // the last stations of a company cannot be taken over
  small:.1,help:.5,    // the council wants four companies: one that has less than this part of all homes and of all power pays only this part of the price for a new station, owes at the low interest, and may take over a station that has passed half of its life
  hire:.7,             // power hired for the hardest evening costs the yearly price of a new station times this
  move:.07,            // homes that think about their company each year
  join:.12,            // homes without a company that join each year where somebody has power to spare
  leave:.35,           // homes in the dark that leave
  price:.3,near:.35,trust:.015,dark:2.5,clean:.8,court:.7, // what homes look at: one step of price, a station in their own region, trust, dark evenings, clean air (from 1985), a campaign
  debt:1,broke:2,      // a company may owe one year's bills; at two it is broke
  crews:[2,2,3,3,4],   // building crews in each age
  safety:1.1,          // the hardest evening is counted with this much on top, because a station can fail
  line:.6,             // a line carries this part of the hardest evening of the smaller region
  linebuild:3,lineanger:3,
  queue:3,             // orders of the player that may wait for money or a crew
  campaign:.12,years:5,courts:2, // a campaign costs this part of the region's yearly bill, works for this many years, and a company can run this many at a time
  first:.8,            // the company that has an invention pays this part of the price for that kind of station
  crowns:[1,2,2,3,4],  // points for a crown in each age
  limits:[1100,1000,900], // million tonnes of CO2 that the four companies may blow out together until 2050: with calm, steady and strong rivals
  fine:2400*3.6/41,    // € for a MWh: the fine of the European rule for fuel in ships, 2,400 € for each tonne of fuel oil with very little sulphur (41 GJ) that is missing; a ship pays the price of oil plus this for green fuel once the law is there
  heat:1.1,            // heat for the homes near a station sells for this times the fuel that a boiler of their own would need (they save the boiler as well)
  cycle:365,swing:4,   // how often a battery is filled and emptied in a year, and how much more the price of single hours swings than that of the six typical moments
  storm:.35,           // a storm costs the owner of a line this part of its price
  crown:.05,           // a company needs this part of all homes to win a crown
  wander:1,            // crowns wander: nobody wins the same crown twice in a row
  frost:[.76,1.18,1.16,1.28,1.45],hits:[.5,1,2,3,4], // the hardest week at the end of each age: need of the week against the real week of 2025, and how many of the largest stations stop for a day (.5: the largest runs at half)
};
// building places of a region: works, fields, river, sea, landing of a cable
export const PLACES=[[1,2,0,1,1],[1,2,0,1,0],[1,1,1,0,0],[1,1,1,0,0],[2,1,1,1,0],[1,2,0,1,1],[1,1,1,0,0],[1,1,0,0,1],[1,1,0,0,0],[1,1,0,0,0],[1,2,0,1,1],[2,1,0,1,1],[1,1,0,1,0]].map(a=>({p:a[0],f:a[1],w:a[2],s:a[3],l:a[4]}));
// kinds of stations. from: first year for the company that has the invention, all: first year for everybody, to: last year; size: part of the country's hardest evening; law: a law must allow it
export const KIND={
  wm:{place:"f",from:1850,all:1850,to:1905,src:"windmill",build:1,size:.004},
  ww:{place:"w",from:1850,all:1850,to:1905,src:"watermill",build:1,size:.03},
  st:{place:"p",from:1850,all:1850,to:1900,build:2,size:.12,fuel:"coal",firm:.9},
  co:{place:"p",from:1880,all:1891,to:2051,src:"coal",build:3,size:.10,fuel:"coal",firm:.9},
  tu:{place:"w",from:1880,all:1900,to:2051,src:"turbine",build:2,size:.05},
  la:{place:"f",from:1890,all:1910,to:1950,src:"wind",build:1,size:.003},
  oi:{place:"p",from:1920,all:1950,to:2051,src:"oilst",build:2,size:.09,fuel:"oil",firm:.9},
  nu:{place:"p",from:1950,all:1970,to:2051,src:"nuclear",build:7,size:.12,firm:.9,law:"atom"},
  ga:{place:"p",from:1970,all:1983,to:2051,src:"gasst",build:2,size:.08,fuel:"gas",firm:.9},
  wl:{place:"f",from:1980,all:1980,to:2051,src:"wind",build:1,size:.045},
  wo:{place:"p",from:1980,all:1990,to:2051,src:"woodst",build:3,size:.08,fuel:"wood",firm:.9},
  se:{place:"s",from:1990,all:2000,to:2051,src:"sea",build:3,size:.10},
  su:{place:"f",from:1970,all:2010,to:2051,src:"sun",build:1,size:.03},
  ca:{place:"l",from:1960,all:1970,to:2051,build:3,size:.08,firm:.5},
  ba:{place:"f",from:2010,all:2020,to:2051,src:"battery",build:1,size:.05,firm:.9},
  fx:{place:"p",from:2010,all:2020,to:2051,src:"efuel",build:3,size:.06},
};
export const LINKS=G.links,EAST=G.areas.map(a=>a.east),NAMES=G.areas.map(a=>a.name),ABROAD=G.abroad.area.map(a=>a&&{km:a[1],south:a[2]});
export const SEA=22;     // km under water from which a line is a cable for direct current
export const NEAR=Array.from({length:NR},()=>[]);LINKS.forEach(([a,b],i)=>{NEAR[a].push([b,i]);NEAR[b].push([a,i])});
export const lineFrom=LINKS.map(([,,,wet])=>wet>SEA?1960:wet?1915:1905);      // first year of a line: on land, over a narrow water, under the sea as direct current

// ---------- numbers of the world
export const people=(r,y)=>{const x=clamp((y-Y0-5)/10,0,19),i=Math.min(18,x|0);return E.PEOPLE[r][i]+(E.PEOPLE[r][i+1]-E.PEOPLE[r][i])*(x-i)};       // million
export const perHead=y=>E.need("work",y)+E.need("light",y);             // MWh of power for a person in a year
const yearly=f=>{const m=new Map();return y=>{let a=m.get(y);if(a===undefined){a=f(y);if(Number.isInteger(y))m.set(y,a)}return a}};        // counted once for every year
const needs=yearly(y=>{const h=perHead(y);return Array.from({length:NR},(_,r)=>people(r,y)*1e6*h/8760)}),crowd=yearly(y=>Array.from({length:NR},(_,r)=>people(r,y)));
export const needOf=(r,y)=>needs(y)[r];                                 // MW, mean of the year
export const country=yearly(y=>sum(needs(y)));
export const crf=(r,n)=>r/(1-Math.pow(1+r,-n));                         // yearly payment for a loan of 1 over n years
const at=(k,name,t)=>{const p=k==="st"?G.dev.steam:G.plant[KIND[k].src];return pick(p[name],t)};
const wire=km=>G.grid.sea*km/1000+G.grid.conv;                          // € per kW of a cable under the sea with its converters
export const cap=(k,t,r=0)=>KIND[k].mol?HOOK.cap(k,t):k==="ca"?wire(ABROAD[r]?ABROAD[r].km:100):k==="ba"?at(k,"cap",t):k==="fx"?at(k,"cap",t)*.5+G.plant.electro.cap[t]:at(k,"cap",t);   // € per kW
export const eff=(k,t)=>KIND[k].fuel?at(k,"eff",t):0;
export const upkeep=(k,t)=>KIND[k].mol?KIND[k].om:k==="ca"?G.grid.om:k==="ba"?.02:k==="st"?G.dev.steam.om:at(k,"om",t)/10;     // part of the price in a year
export const hours=(k,t)=>k==="st"?5000:KIND[k].mol||k==="ca"||k==="ba"||k==="fx"?0:at(k,"flh",t)||0;     // full-load hours
export const lasts=(k,t)=>KIND[k].mol?KIND[k].life:k==="ca"?40:k==="st"?G.dev.steam.life||25:Math.min(40,at(k,"life",t)*10);
export const vom=(k,t)=>KIND[k].mol||k==="st"||k==="ca"||k==="ba"||k==="fx"?0:at(k,"vom",t)||0;
// what is different for some years: crises. {k:"price"|"firm"|"need", f: fuel or kind, x: times, from, to, half:[companies that prepared]}
const mod=(S,k,f,c,r)=>{let x=1;for(const m of S.mods)if(m.k===k&&(!m.f||m.f===f||m.f==="east"&&r!==undefined&&EAST[r])&&S.y>=m.from&&S.y<m.to)x*=m.half&&m.half.includes(c)?1+(m.x-1)/2:m.x;return x};
const saves=(S,c)=>{let x=S.co[c].perk.meter?.94:1;for(const m of S.mods)if(m.k==="save"&&m.c===c&&S.y>=m.from&&S.y<m.to)x*=m.x;return x};
export const fuelPrice=(S,f,t,c=-1)=>G.price[f][t]*mod(S,"price",f,c)*(c>=0&&S.co[c].perk.mine&&f!=="wood"?.9:1);

// ---------- six typical moments of the real year 2025: warm or cold, much or little wind, sun; and its hardest evenings
const H=2920,med=a=>[...a].sort((x,y)=>x-y)[a.length>>1],mean=(L,A)=>{let s=0;for(const i of L)s+=A[i];return s/L.length};
const wind0=E.shape("wind",0,3500),wind1=E.shape("wind",1,3500),both=Float64Array.from({length:H},(_,i)=>(wind0[i]+wind1[i])/2);
const SIT=(()=>{const Q=E.WARM,sun=E.shape("sun",0,1414),q=med(Q),s=[...both].sort((a,b)=>a-b),lo=s[H/3|0],hi=s[2*H/3|0],L=[[],[],[],[],[],[]];
  for(let i=0;i<H;i++){if(Q[i]>q)L[both[i]<lo?0:both[i]<hi?1:2].push(i);else if(sun[i]>.45)L[3].push(i);else L[both[i]>=lo+(hi-lo)*.6?4:5].push(i)}return L})();
export const NS=SIT.length,WS=SIT.map(l=>l.length/H),USE=SIT.map(l=>mean(l,E.USE));
const HARD=[...Array(H).keys()].filter(i=>i%8>4).map(i=>[E.USE[i]-.5*both[i]/(3500/8760),i]).sort((a,b)=>b[0]-a[0]).slice(0,29).map(x=>x[1]);   // the hundredth part of the year with most need and least wind, only from 15 to 24 o'clock
export const PEAK=Math.max(...HARD.map(i=>E.USE[i]));
const PN=["north","south"].map(n=>{const x=G.series[n],s=atob(x.b64);return Float64Array.from({length:H},(_,i)=>x.lo+s.charCodeAt(i)*(x.hi-x.lo)/255)});
const NEIGH=PN.map(a=>{let m=0;for(const x of a)m+=x/H;return SIT.map(l=>mean(l,a)/m)});      // price of the neighbours in the typical moments, against their mean
const AV={};export const runs=(kind,east,h)=>{const key=`${(kind)+(east)}_${h}`;if(!AV[key]){const s=E.shape(kind,east,h);AV[key]=SIT.map(l=>mean(l,s));AV[key].hard=mean(HARD,s)}return AV[key]};
export const SHAPE={la:"wind",wl:"wind",se:"sea",su:"sun"};
export const abroadPrice=(S,r,t,s,c=-1)=>{const b=G.abroad.buy[t]||.08;return b*1000*NEIGH[ABROAD[r]&&ABROAD[r].south?1:0][s]*mod(S,"price","abroad",c)};     // € per MWh; the 1990s and 2000s have no number of their own in the data: 80 (rule)
export const grid=y=>clamp((y-1891)/57,0,1);                            // how far electricity has taken over from the mill and the engine in the yard: from the first public works to all homes (rule, between the years of the need)
const land=(k,r)=>k==="se"?G.areas[r].seaf||1:k==="su"?1:G.areas[r].wind||1;
// part of its size that a station gives in the typical moment s
export function gives(p,s,y){const k=p.k,h=p.flh;if(k==="ba"||k==="fx"||KIND[k].mol)return 0;if(KIND[k].firm&&y>=1890)return k==="ca"?1:KIND[k].firm;if(y<1890||!SHAPE[k])return Math.min(.9,h/8760*(KIND[k].fuel&&y<1890?1.6:1));
  return Math.min(1,runs(SHAPE[k],EAST[p.r],Math.round(h))[s]*land(k,p.r))}
// MW that can be relied on in the hardest evening
export function firm(p,y,S){const e=grid(y),k=p.k;if(k==="fx"||KIND[k].mol&&!KIND[k].firm)return 0;const mean=Math.min(.9,p.flh/8760),now=KIND[k].firm||(SHAPE[k]?runs(SHAPE[k],EAST[p.r],Math.round(p.flh)).hard:mean);
  return p.mw*(e*now+(1-e)*(KIND[k].firm?now:mean))*(S?mod(S,"firm",KIND[k].fuel||k,p.c,p.r):1)}
export const fuelCost=(S,p,t,s=0)=>{const f=KIND[p.k].fuel;return KIND[p.k].mol?0:f?(fuelPrice(S,f,t,p.c)+S.law.co2*(G.co2[f]||0))/p.eff+vom(p.k,t):p.k==="ca"?abroadPrice(S,p.r,t,s,p.c):p.k==="se"?5:1};   // € per MWh

// heat: MWh that a station sells for each MWh of power, and its price. Wood stations are heat stations; others need the invention
export const heatPrice=t=>RULE.heat*(t<13?G.price.oil[t]/G.dev.oilb.eff[t]:G.price.gas[t]/G.dev.gasb.eff[t]);
export const heatOf=(S,p)=>p.k==="wo"?pick(G.plant.woodst.hp,dec(p.y0)):S.co[p.c].perk.heat&&KIND[p.k].fuel&&p.k!=="st"?.8:0;

export const fuelGain=(S,t)=>G.plant.electro.eff[t]*.8*(G.price.oil[t]+(S.law.green?RULE.fine:0))*.75;      // € for a MWh of power that a fuel works turns into green fuel

// ---------- the state of a game: plain values only, so that it can be saved as text
export function sizeOf(k,r,y,src){if(KIND[k].mol)return HOOK.size(k,y,src);const n=country(Math.min(Y1,y+6)),t=dec(y),x=KIND[k];
  const mw=x.firm||k==="fx"?x.size*n*PEAK:x.size*n*8760/Math.max(1,hours(k,t)); // a station without fuel is measured by what it gives in a year
  return k==="ww"?Math.min(mw,E.POT[r].watermill*1000):k==="tu"?Math.min(mw,E.POT[r].turbine*1000):mw}
// trust that a building site costs: people do not like every neighbour (rule; from the year on)
export const ANGER={nu:[1950,20],co:[1985,6],wl:[1990,3],su:[2015,2],se:[2000,1],oi:[1985,3]};
export const anger=(k,y)=>ANGER[k]&&y>=ANGER[k][0]?ANGER[k][1]:0;
export const angerOf=(S,c,k)=>S.co[c].perk.guild&&SHAPE[k]?0:anger(k,S.y);
export const helped=(S,c)=>{if(S.y<=Y0+20||homesOf(S,c)>=RULE.small)return false;const t=dec(S.y);let s=0;for(const p of S.plants)if(p.c===c)s+=firm(p,S.y);for(const w of S.works)if(w.c===c&&w.what==="plant")s+=firm({...w,flh:hours(w.k,t)},S.y);return s<RULE.small*country(S.y)*(1+(PEAK-1)*grid(S.y))};
export const costOf=(k,r,y,S,c,src)=>(KIND[k].mol?HOOK.price(k,y,src):sizeOf(k,r,y)*cap(k,dec(y),r)/1000)*(S&&helped(S,c)?RULE.help:1)*(S&&S.co[c].inv[k]?RULE.first:1)*(S&&SHAPE[k]&&S.co[c].perk.guild?.7:S&&S.co[c].perk.wind&&(SHAPE[k]&&k!=="su"||k==="wm")?.85:1);        // million €
export function plant(S,p){if(KIND[p.k].mol)return HOOK.plant(S,p);const t=dec(S.y),q={id:S.n++,y0:S.y,eff:eff(p.k,t)*(S.co[p.c].perk.boiler?1.08:1),flh:hours(p.k,t),cost:p.mw*cap(p.k,t,p.r)/1000,...p};q.keep=q.cost*upkeep(p.k,t);q.fix=q.cost*(crf(RULE.fair,lasts(p.k,t))+upkeep(p.k,t));S.plants.push(q);return q}
export function create({seed=1,homes=[8,11,4,0],styles=["you","engineer","treasurer","forester"],level=2}={}){
  const S={v:VERSION,y:Y0,seed,level,rnd:(seed*48271+11)%2147483647||1,n:1,F:0,A:0,C:0,purse:0,co:[],h:[],plants:[],lines:[],works:[],court:[],mods:[],extra:[],law:{co2:0,atom:0,green:0,grid:0,coal:0,pool:0},used:0,news:[],last:null,done:{},fate:[]};
  S.F=S.C=start(S);S.A=S.F*.55;const bill=country(Y0)*8760*S.F/1e6;
  for(let c=0;c<NC;c++){S.co.push({c,style:styles[c],home:homes[c],money:bill*.25,trust:50,lever:0,mem:zero(),inv:{},perk:{},plan:null,queue:[],crowns:[],broke:0,age:tallyZero()});S.h.push(zero())}
  for(let c=0;c<NC;c++){S.h[c][homes[c]]=.3;plant(S,{c,k:"wm",r:homes[c],mw:needOf(homes[c],Y0)*.33*8760/hours("wm",0)})}
  return S}
const tallyZero=()=>({mwh:0,co2:0,pay:0,fair:0,dark:0,n:0});
const start=S=>{const f=k=>(cap(k,0)*(crf(RULE.fair,lasts(k,0))+upkeep(k,0)))/Math.max(1,hours(k,0))*1000;return (f("wm")*.4+(f("st")+G.price.coal[0]/eff("st",0))*.6)*(1+RULE.margin)/(1-RULE.office)};
export const random=S=>{S.rnd=S.rnd*16807%2147483647;return S.rnd/2147483647};
// regions that lines have joined
export const joined=S=>{const g=Array.from({length:NR},(_,i)=>i),f=a=>{while(g[a]!==a)a=g[a];return a};for(const l of S.lines){const[a,b]=LINKS[l.l],x=f(a),y=f(b);if(x!==y)g[x]=y}return g.map((_,i)=>f(i))};
export const lineMW=(l,y)=>RULE.line*Math.min(needOf(LINKS[l][0],y),needOf(LINKS[l][1],y))*(1+(PEAK-1)*grid(y));
const wirePrice=l=>{const[,,km,wet]=LINKS[l];return(G.grid.over*(km-wet)/1000+(wet?G.grid.sea*wet/1000:0)+(wet>SEA?G.grid.conv:0))/1000};      // million € per MW
export const lineCost=(l,y,S,c)=>lineMW(l,Math.min(Y1,y+8))*wirePrice(l)*(S&&S.co[c].perk.line?.6:1);
const lineFix=(l,y)=>lineMW(l,y)*wirePrice(l)*(crf(RULE.fair,40)+G.grid.om),lineKeep=(l,y)=>lineMW(l,y)*wirePrice(l)*G.grid.om;     // what a line costs in a year with the money that lies in it, and its upkeep alone
export const limit=S=>(S.mol?HOOK.limits:RULE.limits)[S.level??2];
export const homesOf=(S,c,y=S.y)=>{const p=crowd(y),h=S.h[c];let s=0,n=0;for(let r=0;r<NR;r++){s+=p[r]*h[r];n+=p[r]}return s/n};
export const free=(S,r)=>Math.max(0,1-S.h.reduce((s,h)=>s+h[r],0));
export const bill=(S,y=S.y)=>country(y)*8760*S.F/1e6;                    // million €: what the whole country would pay for power in a year

// ---------- one year
export function year(S,quiet){
  const y=S.y,t=dec(y),e=grid(y),F=S.F,lost=RULE.lost*S.C,news=[];S.news=news;
  // what is ready
  S.works=S.works.filter(w=>{if(w.ready>y)return true;
    if(w.what==="line")S.lines.push({l:w.l,c:w.c,y0:y});
    else{if(w.over)S.plants=S.plants.filter(p=>p.id!==w.over);plant(S,{c:w.c,k:w.k,r:w.r,mw:w.mw,...(w.src?{src:w.src}:{})})}
    news.push(["ready",w]);return false});
  S.mods=S.mods.filter(m=>m.to>y);S.court=S.court.filter(m=>m.to>y);
  if(S.law.coal&&y>=S.law.coal){const n=S.plants.length;S.plants=S.plants.filter(p=>KIND[p.k].fuel!=="coal");if(S.plants.length<n)news.push(["coal",n-S.plants.length])}
  const need=zero(),own=S.h.map(h=>h.map((x,r)=>x*needOf(r,y)));for(let r=0;r<NR;r++)for(let c=0;c<NC;c++)need[r]+=own[c][r];
  const g=joined(S),links=S.lines.map(l=>[LINKS[l.l][0],LINKS[l.l][1],lineMW(l.l,y)]);
  const acc=S.co.map(()=>({homes:0,bought:0,sold:0,fuel:0,rent:0,fuels:0,heat:0,keep:0,lines:0,hire:0,interest:0,office:0,co2:0,out:0,saved:0,...(S.mol?{goods:0,raw:0,run:0,fee:0}:{})})),mol=S.mol?HOOK.start(S,g):null;
  // the market in the six typical moments
  const price=[],made=S.plants.map(()=>0);let out=0,served=0,burnt=0,wasted=0;const oil=G.price.oil[t],warmth=heatPrice(t);
  for(let s=0;s<NS;s++){
    const u=1+(USE[s]-1)*e,of=Array.from({length:NR},()=>[]),w=8760*WS[s]/1e6,cost=S.plants.map(p=>fuelCost(S,p,t,s));
    S.plants.forEach((p,i)=>{const q=p.mw*gives(p,s,y)*(KIND[p.k].fuel?Math.min(1,mod(S,"firm",KIND[p.k].fuel,p.c,p.r)):1);if(q>0)of[p.r].push([Math.min(cost[i],lost*.98),q,i])});if(mol)HOOK.offer(S,mol,of,s,w);of.forEach(l=>l.sort((a,b)=>a[0]-b[0]));
    const m=market(of,need.map(x=>x*u),links,lost);price.push(Array.from(m.price));
    of.forEach((l,r)=>l.forEach((o,j)=>{const q=m.used[r][j]*w;if(q>0){const p=S.plants[o[2]],a=acc[p.c],f=KIND[p.k].fuel;made[o[2]]+=q;out+=q;a.out+=q;a.sold+=q*(m.price[r]+S.A);a.fuel-=q*cost[o[2]];burnt+=q*cost[o[2]];if(f){a.co2+=q*(G.co2[f]||0)/p.eff;const h=heatOf(S,p);if(h)a.heat+=q*h*warmth}}}));
    for(let r=0;r<NR;r++)if(need[r]>0){const part=1-m.miss[r]/(need[r]*u);for(let c=0;c<NC;c++){const q=own[c][r]*u*part*w;served+=q;acc[c].bought-=q*(m.price[r]+S.A);acc[c].homes+=q*F*(1+RULE.step*S.co[c].lever)}}
    S.lines.forEach((l,i)=>{const[a,b]=LINKS[l.l],d=(m.price[b]-m.price[a])*m.flow[i];if(d>0)acc[l.c].rent+=d*w});
    if(mol)out+=HOOK.run(S,mol,{s,w,of,m,acc,made,cost});                 // level 2: what the homes leave over goes to the works
    // power that nobody needs in this moment: fuel works make green fuel of it, cables sell it to the neighbours
    if(y>=1960)for(const q of new Set(g)){
      const L=[];of.forEach((l,r)=>{if(g[r]===q)l.forEach((o,j)=>{const x=o[1]-m.used[r][j];if(x>1e-6&&o[0]<12)L.push([x,o[2]])})});const more=sum(L.map(x=>x[0]));if(more<=0)continue;
      const T=S.plants.filter(p=>g[p.r]===q&&(p.k==="fx"||p.k==="ca")),room=sum(T.map(p=>p.mw)),v=Math.min(more,room);wasted+=(more-v)*w;if(v<=0)continue;let paid=0;
      for(const p of T){const x=p.mw/room*v*w,a=acc[p.c];if(p.k==="fx"){const n=G.plant.electro.eff[t]*.8,val=oil+(S.law.green?RULE.fine:0);a.fuels+=x*n*val*.75;paid+=x*n*val*.25;a.saved+=x*n*G.co2.oil}else{const val=Math.max(0,abroadPrice(S,p.r,t,s))*.7;a.rent+=x*val*.6;paid+=x*val*.4}}
      for(const[x,i]of L){const p=S.plants[i];acc[p.c].sold+=x/more*paid;made[i]+=x/more*v*w}}
  }
  if(y>=2010)for(const p of S.plants)if(p.k==="ba"){const l=price.map(q=>q[p.r]);acc[p.c].sold+=p.mw*4*RULE.cycle*RULE.swing*.9*Math.max(0,Math.max(...l)-Math.min(...l))/1e6}
  // the hardest evening: who is short hires from those who can spare; if nobody can, homes go dark
  const pk=(1+(PEAK-1)*e)*RULE.safety*mod(S,"need"),sure=S.co.map(zero),dark=S.co.map(zero),room=S.co.map(zero),tot=S.co.map(()=>({need:0,firm:0,hire:0,short:0}));for(const p of S.plants)sure[p.c][p.r]+=firm(p,y,S);
  const std=t<5?"st":t<13?"co":"ga",fixed=cap(std,t)*1000*(crf(RULE.fair,lasts(std,t))+upkeep(std,t))/1e6;   // million € a year for a MW of a common station
  let allNeed=0,allFirm=0;
  for(const q of new Set(g)){
    const A=[];for(let r=0;r<NR;r++)if(g[r]===q)A.push(r);
    const n=own.map((o,c)=>sum(A.map(r=>o[r]))*pk*saves(S,c)),f=sure.map(o=>sum(A.map(r=>o[r]))),short=n.map((x,c)=>Math.max(0,x-f[c])),more=n.map((x,c)=>Math.max(0,f[c]-x)),sh=sum(short),sp=sum(more),v=Math.min(sh,sp);allNeed+=sum(n);allFirm+=sum(f);
    if(v>0){const pr=fixed*RULE.hire*clamp(sh/(sp+1e-9),.4,1.6)*(S.law.pool?.5:1);for(let c=0;c<NC;c++){acc[c].hire+=(more[c]/sp-short[c]/sh)*v*pr;tot[c].hire+=(short[c]/sh-more[c]/sp)*v}}
    const miss=Math.max(0,sh-sp),big=sum(A.map(r=>needOf(r,y)))*pk*.02;
    for(let c=0;c<NC;c++){tot[c].need+=n[c];tot[c].firm+=f[c];tot[c].short+=short[c];const d=sh>0?S.law.pool?miss/(sum(n)+1e-9):miss*short[c]/sh/(n[c]+1e-9):0;for(const r of A){dark[c][r]=d;room[c][r]=(f[c]-n[c])/(n[c]+big+1e-9)}}
  }
  // the yardsticks: the council's price F follows what a MWh costs on the market, C what the four companies really spend, A is the part of the market price that pays for the stations themselves
  const rec=Math.min(1,RULE.spare*allNeed/(allFirm+1e-9)),fix=sum(S.plants.map(p=>p.k==="fx"||KIND[p.k].good?0:p.fix))*rec,wires=sum(S.lines.map(l=>lineFix(l.l,y)));
  if(served>0){const more=(1+RULE.margin)/(1-RULE.office),paid=-sum(acc.map(a=>a.bought));S.F+=((paid+wires)/served*more-S.F)/RULE.lag;S.C+=((burnt+fix+wires-(mol?mol.half:0))/served*more-S.C)/RULE.lag;S.A+=(fix/out-S.A)/RULE.lag}
  S.lines.forEach(l=>acc[l.c].lines-=lineKeep(l.l,y));if(S.law.grid){const hm=sum(acc.map(a=>a.homes))||1;S.co.forEach((o,c)=>acc[c].lines-=wires*acc[c].homes/hm);S.lines.forEach(l=>acc[l.c].lines+=lineFix(l.l,y))}      // the law "one grid for all": every company pays by its homes, and whoever has built a line gets what it costs
  // a storm: whoever has lines on poles pays for them, and homes sit in the dark for days
  const storm=S.mods.find(m=>m.k==="storm"&&y>=m.from);if(storm)S.lines.forEach(l=>{if(storm.safe.includes(l.c))return;acc[l.c].lines-=lineMW(l.l,y)*wirePrice(l.l)*RULE.storm;for(const r of LINKS[l.l].slice(0,2))for(let c=0;c<NC;c++)if(!storm.safe.includes(c))S.co[c].mem[r]+=.04;S.co[l.c].trust=Math.max(0,S.co[l.c].trust-2)});
  if(mol)HOOK.sell(S,mol,acc);
  // the books of the companies
  const inten=sum(acc.map(a=>a.co2))/(sum(acc.map(a=>a.out))+1e-9);
  S.co.forEach((o,c)=>{const a=acc[c];for(const p of S.plants)if(p.c===c)a.keep-=p.keep*(aged(S,p)?2:1);
    a.interest=o.money<0?o.money*interest(S,c,a):0;a.office=-RULE.office*a.homes;
    a.profit=a.homes+a.bought+a.sold+a.fuel+a.rent+a.fuels+a.heat+a.keep+a.lines+a.hire+a.interest+a.office;if(mol)a.profit+=a.goods+a.raw+a.run+a.fee;a.tax=-RULE.tax*Math.max(0,a.profit-RULE.taxfree*a.homes);a.profit+=a.tax;S.purse-=a.tax;o.money+=a.profit;const idle=o.money-RULE.purse*Math.max(a.homes,bill(S,y)*RULE.small);a.owners=idle>0?-RULE.owners*idle:0;o.money+=a.owners;
    let n=0,dk=0;for(let r=0;r<NR;r++){n+=own[c][r];dk+=own[c][r]*dark[c][r]}a.dark=n?dk/n:0;a.need=tot[c].need;a.firm=tot[c].firm;a.hired=tot[c].hire;a.cover=a.need>0?tot[c].short>1e-6*a.need?1-tot[c].short/a.need:a.firm/a.need:2;
    a.mwh=n*8760/1e6;a.air=a.mwh>0?Math.max(0,(a.co2-a.saved+Math.max(0,a.mwh-a.out)*inten)/Math.max(a.mwh,a.out)):0;   // t CO2 for each MWh: of its own stations and of what it buys
    S.used+=a.co2-a.saved;const z=o.age;z.mwh+=a.mwh;z.co2+=a.air*a.mwh;z.pay+=a.homes;z.fair+=a.mwh*F;z.dark+=a.dark;z.n++;
    o.trust=clamp(o.trust+(a.dark<.005?.3:-20*a.dark)-.25*o.lever+((o.perk.book?62:50)-o.trust)*.02,0,100)});
  S.last={y,price,made,need,own,sure,peak:pk,dark,room,acc,g,wasted};if(mol)S.last.mol=HOOK.book(S,mol);
  if(!quiet){move(S);S.co.forEach((o,c)=>{if(o.money<-RULE.broke*Math.max(acc[c].homes,bill(S,y)*RULE.small))fail(S,c);if(!S.plants.some(p=>p.c===c)&&!S.works.some(w=>w.c===c)&&o.money<bill(S,y)*.06){o.money=bill(S,y)*.06;S.news.push(["again",{c}])}})}
  S.y++;return S}

// interest for a year: who owes more pays more for every euro
export const interest=(S,c,a=S.last&&S.last.acc[c])=>RULE.rate+(helped(S,c)?0:RULE.deep)*clamp(-S.co[c].money/Math.max(a?a.homes:0,bill(S)*RULE.small),0,1);

// ---------- a company that owes two years of bills is broke: the council sells its dearest stations, half of its homes look for somebody else, and it begins again without debts. A company that has lost its last station gets a loan from the council that it need not pay back (rule): nobody is out before 2050
function fail(S,c){const o=S.co[c],mine=S.plants.filter(p=>p.c===c&&!S.works.some(w=>w.over===p.id)).sort((p,q)=>q.fix/q.mw-p.fix/p.mw),go=mine.slice(0,Math.floor(mine.length/2)).map(p=>p.id);
  S.plants=S.plants.filter(p=>!go.includes(p.id));S.works=S.works.filter(w=>w.c!==c);for(let r=0;r<NR;r++)S.h[c][r]*=.5;o.money=0;o.trust=Math.min(o.trust,25);o.lever=0;o.plan=null;o.broke++;S.news.push(["broke",{c,n:go.length}])}

// ---------- homes choose their company
export function wants(S,r){                                          // how much homes of a region like each company, and whether it can serve them
  const{acc,g,room}=S.last,aware=clamp((S.y-1985)/30,0,1),air=acc.map(a=>a.air),avg=sum(air)/NC+1e-6;
  return S.co.map((o,c)=>{const mine=S.plants.filter(p=>p.c===c),here=mine.some(p=>p.r===r),can=here||mine.some(p=>g[p.r]===g[r]);
    const x={price:-RULE.price*o.lever,near:here?RULE.near*(o.perk.heat&&mine.some(p=>p.r===r&&KIND[p.k].fuel)?2.4:1):0,trust:RULE.trust*(o.trust-50),dark:-RULE.dark*o.mem[r],clean:aware*RULE.clean*clamp(1-air[c]/avg,-1,1),court:S.court.some(m=>m.c===c&&m.r===r)?RULE.court:0};
    x.all=x.price+x.near+x.trust+x.dark+x.clean+x.court;if(S.mol){x.goods=HOOK.goodwill(S,c);x.all+=x.goods}x.can=can;x.room=can?clamp(room[c][r]*8+.2,0,1):0;x.w=can?Math.exp(x.all)*x.room:0;return x})}
function move(S){
  const{dark}=S.last;
  for(let r=0;r<NR;r++){
    const X=wants(S,r),W=sum(X.map(x=>x.w));let fr=free(S,r);
    for(let c=0;c<NC;c++){const o=S.co[c];o.mem[r]=o.mem[r]*.85+dark[c][r];const out=S.h[c][r]*(X[c].can?0:.3)+S.h[c][r]*dark[c][r]*RULE.leave;S.h[c][r]-=out;fr+=out}
    if(W<=0)continue;
    const jn=fr*RULE.join*Math.min(1,W);for(let c=0;c<NC;c++)S.h[c][r]+=jn*X[c].w/W;
    for(let c=0;c<NC;c++){const mine=X[c].can?Math.exp(X[c].all):0,rest=W-X[c].w;if(rest<1e-9)continue;const x=S.h[c][r]*RULE.move*rest/(rest+mine);S.h[c][r]-=x;for(let d=0;d<NC;d++)if(d!==c)S.h[d][r]+=x*X[d].w/rest}
  }}

// ---------- orders
export const crews=(y,o)=>RULE.crews[age(y)]+(o&&o.perk.crew?1:0);
export const busy=(S,c)=>S.works.filter(w=>w.c===c).length;
export const credit=(S,c)=>{const a=S.last&&S.last.acc[c];return a?Math.max(RULE.debt*a.homes,bill(S)*RULE.small):bill(S)*.1};
export const knows=(S,c,k)=>{const x=KIND[k];if(x.mol?!S.mol||!S.done["m"+x.from]:S.mol&&k==="fx")return false;if(x.law&&!S.law[x.law])return false;if(k==="co"&&S.law.coal)return false;return S.y>=x.from&&S.y<x.to&&(S.y>=x.all||!!S.co[c].inv[k])};
export const aged=(S,p)=>S.y-p.y0>=lasts(p.k,dec(p.y0))*(S.co[p.c].perk.care?1.4:1);             // an old station: its upkeep doubles, and anybody may replace it
export const open=(S,p,c=-1)=>(aged(S,p)||c>=0&&c!==p.c&&S.y-p.y0>=lasts(p.k,dec(p.y0))/2&&helped(S,c))&&S.plants.filter(q=>q.c===p.c).length>RULE.keeps;     // but nobody may take one of the last stations of a company. c: who asks (a company that the council helps need not wait so long)
export const places=(S,r)=>{const x={...PLACES[r]};if(S.mol)x.c=PLACES[r].c;for(const q of S.extra)if(q.r===r)x[q.place]++;return x};
const TAKEN=new WeakMap();           // counted once as long as no station and no building site comes or goes
export const taken=(S,r)=>{let m=TAKEN.get(S);if(!m||m.p!==S.plants||m.n!==S.plants.length||m.w!==S.works||m.k!==S.works.length){const all=Array.from({length:NR},()=>S.mol?{p:[],f:[],w:[],s:[],l:[],c:[]}:{p:[],f:[],w:[],s:[],l:[]});for(const p of S.plants)all[p.r][KIND[p.k].place].push(p);for(const w of S.works)if(w.what==="plant"&&!w.over)all[w.r][KIND[w.k].place].push(w);m={p:S.plants,n:S.plants.length,w:S.works,k:S.works.length,all};TAKEN.set(S,m)}return m.all[r]};
// a company builds where it stands, next door, or where lines lead; a company without any station may begin anywhere
const near=(S,c,r)=>!S.plants.some(p=>p.c===c)||S.plants.some(p=>p.c===c&&(p.r===r||NEAR[r].some(([b])=>b===p.r)))||reach(S,c,r);
const reach=(S,c,r)=>{const g=S.last&&S.last.g;return !!g&&S.plants.some(p=>p.c===c&&g[p.r]===g[r])};
// may company c build kind k in region r? answers {ok, why, cost, mw, over, pays}
export function may(S,c,k,r,over=0,src){
  if(KIND[k].mol&&S.mol&&!src)src=HOOK.source(S,c,k,r);const x=KIND[k],cost=costOf(k,r,S.y,S,c,src),mw=sizeOf(k,r,S.y,src),a={ok:false,why:"",cost,mw,over},no=why=>{a.why=why;return a};
  if(!knows(S,c,k))return no("know");
  let many=PLACES[r][x.place];for(const q of S.extra)if(q.r===r&&q.place===x.place)many++;if(!many||mw<=0)return no("place");
  if(!near(S,c,r)||x.mol&&!S.plants.some(p=>p.c===c&&!KIND[p.k].mol&&(p.r===r||S.last&&S.last.g[p.r]===S.last.g[r])))return no("far");       // level 2: works and stores need a station of their own company that reaches them
  const held=S.extra.find(q=>q.r===r&&q.place===x.place&&q.c!==c&&!S.plants.some(p=>p.r===r&&p.c===q.c&&KIND[p.k].place===x.place)),room=many-(held?1:0);     // a place won in an auction waits for its winner
  if(taken(S,r)[x.place].length>=room||over){const old=S.plants.filter(p=>p.r===r&&(p.c===c||open(S,p,c))&&KIND[p.k].place===x.place&&!S.works.some(w=>w.over===p.id)&&(!over||p.id===over)).sort((p,q)=>(p.c===c)-(q.c===c)||p.mw-q.mw||p.y0-q.y0)[0];if(!old)return no("full");a.over=old.id;if(old.c!==c){a.pays=old.c;a.cost=cost*(1+RULE.buyout)}}
  if(a.over&&a.pays===undefined){const p=S.plants.find(q=>q.id===a.over);if(p.k===k&&!aged(S,p)&&mw<p.mw*1.4)return no("full")}      // nobody swaps a good station for the same again
  if(angerOf(S,c,k)>S.co[c].trust)return no("trust");
  if(busy(S,c)>=crews(S.y,S.co[c]))return no("crew");
  if(S.co[c].money-a.cost<-credit(S,c))return no("money");
  a.ok=true;return a}
export function mayLine(S,c,l){const cost=lineCost(l,S.y,S,c),a={cost,mw:lineMW(l,S.y)},no=why=>({...a,ok:false,why}),[p,q]=LINKS[l];
  if(S.y<lineFrom[l])return no("know");if(S.lines.some(x=>x.l===l)||S.works.some(w=>w.what==="line"&&w.l===l))return no("full");
  if(!S.plants.some(x=>x.c===c&&(x.r===p||x.r===q)))return no("far");if(busy(S,c)>=crews(S.y,S.co[c]))return no("crew");if(S.co[c].money-cost<-credit(S,c))return no("money");return{...a,ok:true}}
export const courtCost=(S,r)=>needOf(r,S.y)*8760*S.F/1e6*RULE.campaign;
export function mayCourt(S,c,r){const cost=courtCost(S,r),a={cost},no=why=>({...a,ok:false,why});if(S.court.some(m=>m.c===c&&m.r===r)||S.court.filter(m=>m.c===c).length>=RULE.courts)return no("busy");if(!S.last)return no("far");const x=wants(S,r)[c];if(!x.can)return no("far");if(S.co[c].money-cost<-credit(S,c))return no("money");return{...a,ok:true}}
export function build(S,c,k,r,over=0,src){if(KIND[k].mol&&S.mol&&!src)src=HOOK.source(S,c,k,r);const m=may(S,c,k,r,over,src);if(!m.ok)return m;S.co[c].money-=m.cost;S.co[c].trust=Math.max(0,S.co[c].trust-angerOf(S,c,k));if(m.pays!==undefined){S.co[m.pays].money+=m.cost*RULE.buyout/(1+RULE.buyout);S.news.push(["took",{c,from:m.pays,k:S.plants.find(p=>p.id===m.over).k,by:k,r}])}S.works.push({what:"plant",c,k,r,mw:m.mw,over:m.over,pays:m.pays,cost:m.cost,y0:S.y,ready:S.y+Math.max(1,KIND[k].build-(S.co[c].perk.quick?1:0)),...(src?{src}:{})});return m}
export function line(S,c,l){const m=mayLine(S,c,l);if(!m.ok)return m;S.co[c].money-=m.cost;if(!S.co[c].perk.line)S.co[c].trust=Math.max(0,S.co[c].trust-RULE.lineanger);S.works.push({what:"line",c,l,r:LINKS[l][0],cost:m.cost,y0:S.y,ready:S.y+RULE.linebuild});return m}
export function court(S,c,r){const m=mayCourt(S,c,r);if(!m.ok)return m;S.co[c].money-=m.cost;S.court.push({c,r,to:S.y+RULE.years});return m}
export function close(S,c,id){const p=S.plants.find(x=>x.id===id&&x.c===c);if(!p||S.works.some(w=>w.over===id))return false;S.plants=S.plants.filter(x=>x!==p);if(KIND[p.k].fuel&&S.y>=1985)S.co[c].trust=Math.min(100,S.co[c].trust+3);return true}
export const price=(S,c,v)=>{S.co[c].lever=clamp(Math.round(v),-RULE.steps,RULE.steps)};
// a copy of a game, to try something out
export const copy=S=>JSON.parse(JSON.stringify(S));
// what would change in the books of company c if this order were done today: the same year is counted twice
export function effect(S,c,change){const a=copy(S),b=copy(S);change(b);year(a,true);year(b,true);const x=a.last.acc[c],z=b.last.acc[c];return{profit:z.profit-x.profit,firm:z.firm-x.firm,need:x.need,cover:[x.cover,z.cover],dark:[x.dark,z.dark],co2:sum(b.last.acc.map(q=>q.co2-q.saved))-sum(a.last.acc.map(q=>q.co2-q.saved)),out:z.out-x.out}}

// ---------- crowns at the end of an age: the largest, the safest, the cheapest and the cleanest company
export function standing(S){return S.co.map((o,c)=>{const z=o.age;return{c,homes:homesOf(S,c),dark:z.n?z.dark/z.n:0,price:z.fair?z.pay/z.fair-1:0,air:z.mwh?z.co2/z.mwh:0}})}
// who won each crown last (-1: nobody yet). Crowns wander: the company that holds one cannot win it again at the next end of an age
export const held=S=>{const h=S.mol?{energy:-1,tech:-1,goods:-1}:{big:-1,safe:-1,cheap:-1,clean:-1},at={};S.co.forEach((o,c)=>{for(const[y,k]of o.crowns)if(!(at[k]>y)){at[k]=y;h[k]=c}});return h};
export function crown(S,week){if(S.mol)return HOOK.crown(S,week);const a=standing(S),h=held(S),ok=a.filter(x=>x.homes>=RULE.crown),best=(k,f,g)=>{const l=ok.filter(x=>!RULE.wander||x.c!==h[k]).sort((p,q)=>f(p)-f(q)||g(p)-g(q));return l.length?l[0].c:-1},w=c=>week?week.dark[c]:0,lent=c=>week?week.short[c]:0;
  const won={big:best("big",x=>-x.homes,x=>x.c),safe:best("safe",x=>Math.round(1e4*(x.dark+w(x.c))),x=>lent(x.c)-.01*(S.last?S.last.acc[x.c].cover:0)),cheap:best("cheap",x=>Math.round(1e4*x.price),x=>-x.homes),clean:best("clean",x=>Math.round(1e4*x.air),x=>-x.homes)};
  const n=RULE.crowns[age(S.y-1)];for(const k in won)if(won[k]>=0)S.co[won[k]].crowns.push([S.y,k,n]);S.co.forEach(o=>o.age=tallyZero());return won}
export const points=(S,c)=>sum(S.co[c].crowns.map(x=>x[2]));
/* made by a program from /assets/js/game/one/rules.js, sha256 3540517aef338b05 */
