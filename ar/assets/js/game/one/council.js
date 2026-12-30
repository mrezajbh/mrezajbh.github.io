// One Denmark: the council. Every ten years one special matter: three inventions of which the smallest company chooses first, a lot that is sold to the highest bid, or a law that is put to the vote.
// And the signs: crises of the real history (their texts and sources stand in cards.js) that announce themselves some years before.
// The years are history where the card says so; what a card does in the game is a rule of the game.
import * as R from "./rules.js";
import {STYLE,styleOf,worth} from "./minds.js";
const{KIND,NC,NR,RULE,clamp,sum}=R;

// ---------- which matter in which year
export const AGENDA={1860:"draft",1870:"lot",1880:"draft",1890:"week",1900:"law",1910:"draft",1920:"lot",1930:"week",1940:"law",1950:"draft",1960:"law",1970:"week",1980:"draft",1990:"law",2000:"lot",2010:"week",2020:"law",2030:"law",2040:"lot",2050:"week"};
// level 2 ("Molecules"): no inventions, but the contests for a reaction and the tender of 2023
export const AGENDA2={1891:"race",1900:"law",1905:"race",1913:"race",1920:"lot",1930:"week",1940:"law",1950:"race",1960:"law",1970:"week",1990:"law",2000:"lot",2007:"race",2010:"week",2012:"race",2020:"law",2023:"tender",2030:"law",2035:"race",2040:"lot",2050:"week"};
export const agenda=S=>S.mol?AGENDA2:AGENDA;
const LAWS={1900:"grid",1940:"pool",1960:"atom",1990:"co2",2020:"coal",2030:"green"},LOTS={1870:"harbour",1920:"sweden",2000:"bank",2040:"island"};

// ---------- inventions: a kind of station that others cannot build yet, or a lasting advantage
export const PERKS=["boiler","crew","book","wind","care","meter","heat","line","mine","quick","guild"];
const POOL={1860:["boiler","crew","book","wind","care"],1880:["tu","la","meter","mine","book","care"],1910:["heat","line","wind","oi","meter","crew"],1950:["line","quick","mine","care","ca","crew"],1980:["wo","guild","se","heat","quick","book"]};
const draw=(S,l,n)=>{const a=[...l],o=[];while(a.length&&o.length<n)o.push(a.splice(Math.floor(R.random(S)*a.length),1)[0]);return o};
export function draft(S){const y=S.y,open=(POOL[y]||[]).filter(k=>KIND[k]?y<KIND[k].all:true).filter(k=>S.co.some(o=>!o.perk[k]&&!o.inv[k]));
  return{type:"draft",y,cards:draw(S,open,3),order:order(S)}}
const order=S=>[0,1,2,3].sort((a,b)=>R.homesOf(S,a)-R.homesOf(S,b)||a-b);         // the smallest company first
export const cash=(S,c=0)=>.6*Math.max(S.last?S.last.acc[c].homes:0,R.bill(S)*RULE.small);     // million €: what company c gets that takes the money instead of an invention: more than half a year of its bills
export function take(S,c,k){const o=S.co[c];if(k==="money"){o.money+=cash(S,c)}else if(KIND[k])o.inv[k]=1;else{o.perk[k]=1;if(k==="book")o.trust=Math.min(100,o.trust+15)}}
export function like(S,c,k){const o=S.co[c],st=STYLE[o.style]||STYLE.you,a=S.last.acc[c];let v;
  // .2 is what the money is worth that everybody may take instead of a card
  if(KIND[k]){let b=0;for(let r=0;r<NR;r++){if(!R.PLACES[r][KIND[k].place])continue;b=Math.max(b,worth(S,c,k,r,st,Math.max(S.y,KIND[k].from)).rate)}v=(.15+.08*clamp(b,-.5,.45))*(st.taste[k]||1)*Math.min(1,(KIND[k].all-S.y)/20+.6)}
  else{const mine=S.plants.filter(p=>p.c===c),n=mine.length||1,part=f=>mine.filter(f).length/n,fuel=part(p=>KIND[p.k].fuel),wind=part(p=>R.SHAPE[p.k]||p.k==="wm"),old=part(p=>S.y-p.y0>.6*R.lasts(p.k,R.dec(p.y0)));
    v={boiler:.5*fuel-.11,mine:.55*fuel-.24,crew:o.money>0?.35:.08,book:(47-o.trust)/50,wind:.35*wind-.03,care:.08+.5*old,meter:clamp((1.08-a.cover)*1.3,0,.4),heat:.4*fuel-.12,line:.34-.03*S.lines.length,quick:o.money>.3*(a.homes||1)?.3:.08,guild:.05+.4*wind}[k]??.2;
    if(o.style==="forester"&&(k==="wind"||k==="book"||k==="guild"))v+=.1;if(o.style==="engineer"&&(k==="line"||k==="care"||k==="boiler"))v+=.12;if(o.style==="treasurer"&&(k==="mine"||k==="meter"))v+=.12}
  if(o.inv[k]||o.perk[k])v=0;return v}

// ---------- lots: a station with its place, ready after some years, for the highest bid
export const LOT={harbour:{k:"st",r:11,f:1.3,build:2},sweden:{k:"ca",r:11,f:.9,build:2},bank:{k:"se",r:5,f:1.5,build:3},island:{k:"se",r:12,f:2,build:3}};
export function lot(S,id=LOTS[S.y]){const x=LOT[id],mw=R.sizeOf(x.k,x.r,S.y)*x.f,cost=mw*R.cap(x.k,R.dec(S.y),x.r)/1000;return{type:"lot",y:S.y,id,...x,mw,cost,from:cost*.3}}      // the lowest bid: less than a third of what the station costs to build
export function value(S,c,L){const st=STYLE[S.co[c].style]||STYLE.you,w=worth(S,c,L.k,L.r,st);return Math.max(0,L.cost*clamp((w.rate+.03)/.13,.3,1.9))}
export function bid(S,c,L){const st=STYLE[S.co[c].style]||STYLE.you,v=value(S,c,L)*(st.taste[L.k]||1)*(.72+.32*R.random(S)),max=S.co[c].money+R.credit(S,c)*st.bold;const b=Math.min(v,max);return b<L.from?0:Math.round(b*100)/100}
export function sell(S,L,bids){let c=-1;bids.forEach((b,i)=>{if(b>=L.from&&S.co[i].money+R.credit(S,i)>=b-1e-9&&(c<0||b>bids[c]||b===bids[c]&&R.homesOf(S,i)<R.homesOf(S,c)))c=i});
  if(c<0)return{c,price:0};S.co[c].money-=bids[c];S.purse+=bids[c];if(L.id!=="broke")S.extra.push({r:L.r,place:KIND[L.k].place,c});S.works.push({what:"plant",c,k:L.k,r:L.r,mw:L.mw,over:0,cost:bids[c],y0:S.y,ready:S.y+L.build,lot:L.id});return{c,price:bids[c]}}

// ---------- laws
export const LAW={
  grid:{opts:["no","yes"],do:(S,o)=>{S.law.grid=o}},                 // the lines are paid by all homes and not by their builders
  pool:{opts:["no","yes"],do:(S,o)=>{S.law.pool=o}},                 // all reserves of joined regions belong to all: nobody may charge for them in the hardest evening more than half
  atom:{opts:["no","yes"],do:(S,o)=>{S.law.atom=o}},
  co2:{opts:["no","small","high"],do:(S,o)=>{S.law.co2=[0,40,80][o]}},
  coal:{opts:["no","yes"],do:(S,o)=>{S.law.coal=o?S.y+10:0}},        // no new coal station, and the last one closes after ten years
  green:{opts:["no","yes"],do:(S,o)=>{S.law.green=o}}};              // ships and planes must buy green fuel
// what a company thinks of a law, from -1 (never) to 1 (at any price)
export function opinion(S,c,id){const o=S.co[c],a=S.last.acc,s=o.style,mine=S.plants.filter(p=>p.c===c),air=a.map(x=>x.air),avg=sum(air)/NC+1e-9,low=clamp((avg-air[c])/avg,-1,1),care=styleOf(S,c).care??.7,fear=clamp((S.used/R.limit(S)-.4)*2.2,0,.8)*care-(care?0:.5),lines=S.lines.filter(l=>l.c===c).length,all=S.lines.length||1,dirty=sum(mine.filter(p=>p.k==="co").map(p=>p.mw))/(sum(mine.map(p=>p.mw*(KIND[p.k].firm||.3)))+1e-9);
  const cov=a.map(x=>x.cover),t=(s==="forester"?1:0),e=(s==="engineer"?1:0),m=(s==="treasurer"?1:0);
  return clamp({grid:.25*e+.1*t+.05+(S.lines.length?(lines/all-.25)*1.4:(.25-R.homesOf(S,c))*2),pool:.15*t+.1*e-.08+(sum(cov)/NC-cov[c])*1.4,atom:.8*e-.05*m-.95*t+(e+m+t?0:.7*(((S.seed*31+c*17)%11)/5-1)),co2:.45*t-.25*m-.17+low*.6+fear,coal:.6*t-.3*m-.3-dirty*1.5+fear*1.2,green:.35*t+.1*e-.45*m+(mine.some(p=>p.k==="fx"||p.k==="me"||p.k==="pl")?.4:-.4)+(S.last.wasted>1?.15:0)+fear*.4}[id]||0,-1,1)}
export const SELLS=.55;                                               // who feels more strongly than this does not sell the vote
// the vote: a company has as many votes as homes in a hundred; the homes without a company vote as the towns think
export function ballot(S,id=LAWS[S.y]){const v=[0,1,2,3].map(c=>Math.round(100*R.homesOf(S,c))),town=100-sum(v),lean=clamp({grid:.05,pool:-.25,atom:-.45,co2:-.65+R.clamp((S.used/R.limit(S)-.5)*2,0,.6),coal:-.25,green:-.4}[id]+(R.random(S)-.5)*.6,-1,1);
  const think=S.co.map((o,c)=>opinion(S,c,id)+(R.random(S)-.5)*.2);return{type:"law",y:S.y,id,votes:v,town,lean,think}}
export const bribe=(S,B,c,yes)=>{const t=B.think[c];if((t>0)===!!yes)return 0;return Math.abs(t)>SELLS?-1:(.04+.16*Math.abs(t))*R.bill(S)/NC*2};      // million € that company c wants for its vote; -1: not for sale
export const speech={trust:10,votes:6};                               // ten points of trust move six votes of the towns, as long as the towns have them
// sides: for every company 1 (yes), 0 (no); talk: how often the player has spoken to the towns, for (+) or against (-)
export function count(B,sides,talk=0){let yes=0,no=0;sides.forEach((s,c)=>{if(s)yes+=B.votes[c];else no+=B.votes[c]});const t=clamp(B.town*(1+B.lean)/2+speech.votes*talk,0,B.town);yes+=t;no+=B.town-t;return{yes:clamp(yes,0,100),no:clamp(no,0,100),pass:yes>no}}
export function pass(S,B,yes){const L=LAW[B.id];let o=yes?1:0;if(B.id==="co2"&&yes)o=sum(B.think.map((t,c)=>t*B.votes[c]))/sum(B.votes)>.2?2:1;L.do(S,o);S.done[B.id]=[S.y,o];return o}

// ---------- the matter of this year, or null
export function matter(S){const w=agenda(S)[S.y];if(!w||!S.last)return null;if(S.mol)return R.HOOK.matter(S,w,()=>w==="lot"?lot(S):w==="law"?ballot(S):{type:"week",y:S.y});return w==="draft"?draft(S):w==="lot"?lot(S):w==="law"?ballot(S):{type:"week",y:S.y}}

// ---------- signs of a crisis. sign: year of the warning, at: first year, to: year after the last; does: what it changes; ways: what a company can do (cost, gain: part of its yearly bills)
export const SIGNS={
  war1:{sign:1913,at:1915,to:1921,does:[["price","coal",2],["firm","coal",.72]],ways:[{id:"yard",cost:.1,half:1},{id:"peat",cost:.05,half:1,trust:-4},{id:"wait"}]},
  war2:{sign:1938,at:1940,to:1946,does:[["price","coal",1.8],["firm","coal",.7],["price","oil",2],["firm","oil",.5]],ways:[{id:"yard",cost:.1,half:1},{id:"peat",cost:.05,half:1,trust:-4},{id:"wait"}]},
  oil1:{sign:1972,at:1973,to:1978,does:[["price","oil",1.9]],ways:[{id:"two",cost:.07,half:1},{id:"save",cost:.01,save:.05,trust:-5},{id:"wait"}]},
  oil2:{sign:1978,at:1979,to:1984,p:.75,does:[["price","oil",1.6],["price","gas",1.3]],ways:[{id:"two",cost:.07,half:1},{id:"wait"}]},
  dry:{sign:1995,at:1996,to:1998,p:.7,does:[["price","abroad",2.2]],ways:[{id:"sell",gain:.12,trust:-4},{id:"keep",trust:6}]},
  storm:{sign:1998,at:1999,to:2000,does:[["storm","lines",1]],ways:[{id:"ground",cost:.08,safe:1},{id:"wait"}]},
  black:{sign:2002,at:2003,to:2004,p:.8,does:[["firm","east",.72]],ways:[{id:"start",cost:.05,half:1},{id:"wait"}]},
  gas:{sign:2020,at:2021,to:2024,does:[["price","gas",2.4],["price","coal",1.7],["price","abroad",1.8]],ways:[{id:"long",cost:.08,half:1},{id:"wait"}]},
  cyber:{sign:2022,at:2023,to:2025,p:.7,does:[["firm","",.93]],ways:[{id:"watch",cost:.03,half:1},{id:"wait"}]},
  calm:{sign:2033,at:2035,to:2037,p:.6,dream:1,does:[["firm","la",.4],["firm","wl",.4],["firm","se",.4],["price","abroad",1.8]],ways:[{id:"store",cost:.07,half:1},{id:"wait"}]},
  heat:{sign:2043,at:2044,to:2047,p:.6,dream:1,does:[["price","abroad",2],["price","gas",1.4]],ways:[{id:"save",cost:.02,save:.06,trust:-3},{id:"wait"}]}};
export function fate(S){const f=[];for(const id in SIGNS){const x=SIGNS[id];if(R.random(S)<(x.p||1))f.push(id)}S.fate=f}
export const sign=S=>{for(const id of S.fate)if(SIGNS[id].sign===S.y&&!S.done[id])return{type:"sign",y:S.y,id,ways:SIGNS[id].ways};return null};
export const wayCost=(S,c,w)=>(w.cost||0)*(S.last?S.last.acc[c].homes:0);
export function choose(S,id,picks){const x=SIGNS[id];S.done[id]=[S.y,picks];const half=picks.map((w,c)=>x.ways[w].half?c:-1).filter(c=>c>=0);
  picks.forEach((w,c)=>{const v=x.ways[w],o=S.co[c];o.money-=wayCost(S,c,v);if(v.gain)o.money+=v.gain*(S.last?S.last.acc[c].homes:0);if(v.trust)o.trust=clamp(o.trust+v.trust,0,100);if(v.save)S.mods.push({k:"save",c,x:1-v.save,from:x.at,to:x.to})});
  for(const[k,f,q]of x.does)if(k!=="storm")S.mods.push({k,f,x:q,from:x.at,to:x.to,half,id});
  if(x.does.some(d=>d[0]==="storm"))S.mods.push({k:"storm",x:1,from:x.at,to:x.to,safe:picks.map((w,c)=>x.ways[w].safe?c:-1).filter(c=>c>=0),half:[],id})}
// which way a computer company goes
export function way(S,c,id){const x=SIGNS[id],o=S.co[c],a=S.last.acc[c],st=o.style;if(id==="dry")return st==="treasurer"||o.money<0?0:R.random(S)<.5?0:1;
  const mine=S.plants.filter(p=>p.c===c),all=sum(mine.map(p=>R.firm(p,S.y)))+1e-9;let hit=0;for(const[k,f]of x.does){if(k==="price"||k==="firm")hit=Math.max(hit,sum(mine.filter(p=>KIND[p.k].fuel===f||p.k===f||!f).map(p=>R.firm(p,S.y)))/all);if(k==="need")hit=Math.max(hit,a.cover<1.2?.7:.2);if(k==="storm")hit=Math.max(hit,.15+.12*S.lines.filter(l=>l.c===c).length)}
  const care={engineer:.25,forester:.1,treasurer:-.15,you:.05}[st]||0,last=x.ways.length-1;if(o.money<-.6*R.credit(S,c))return last;
  return hit+care+R.random(S)*.4>.55?(x.ways.length>2&&R.random(S)<.4?1:0):last}
/* made by a program from /assets/js/game/one/council.js, sha256 e9b6fcbafb5f27f9 */
