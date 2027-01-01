// Four companies on one Denmark: how the computer companies think. Once a year each of them looks at the same books as the player, weighs what a crew could do next, and sends its idle crews to what is worth most
// for the money and the time. They know no more than the page shows. What each character likes is a rule of the game.
import * as E from "../engine.js";
import {G} from "../data.js";
import {LAND} from "../land.js";
import {far} from "../live.js";
import {RULE,NC,NEED} from "../../../../../assets/js/game/four/rules.js";
import {ways} from "./ways.js";
import * as M from "./market.js";
import * as C from "./council.js";
import * as CH from "./chem.js";
import * as CX from "./chest.js";
import * as GM from "./games.js";
const {A,NK,N,KINDS,TECH,TI}=E,{K,clamp,sum}=M,ALL=[...Array(A).keys()],at=(x,t)=>Array.isArray(x)?x[t]:x;
// taste: weight of a kind of station; way: weight of what a change of ways saves; town: offices; woo: campaigns; dist: districts; green: how much a tonne of carbon dioxide counts (euros) before anybody worries; bold: part of the credit that is used; price: the usual step of the price; learn: what the library learns first
export const STYLE={
  engineer:{taste:{nuclear:1.2,coal:1,gasst:1,sea:1.05,wind:.9,electro:1.05,efuel:1.05,ammonia:1.05,sun:.8},station:.9,way:1,town:.95,woo:1.1,dist:.85,green:12,bold:.75,price:.1,learn:["steam","coal","power","nuclear","oil","gas","electro","efuel","battery","ccs","cable","ammonia","sea","rail","wind"]},
  treasurer:{taste:{coal:1.15,oilst:1.15,gasst:1.15,nuclear:.8,sun:.9},station:.95,way:1.2,town:1.15,woo:1.15,dist:.9,green:4,bold:.7,price:-.2,learn:["coal","rail","steam","net","oil","power","cars","gas","hp","ins1","sun","sea"]},
  forester:{taste:{wind:1.25,sea:1.2,sun:1.25,woodst:1.1,turbine:1.3,watermill:1.2,coal:.95,oilst:.9,gasst:.95,nuclear:.85,forest:1.4,wet:1.4,biogas:1.3,ammonia:1.1,efuel:1.1,electro:1.2},station:1.12,way:1.1,town:1.15,woo:.95,dist:1.1,green:14,strict:17,bold:.78,price:0,learn:["wind","net","sea","rail","hp","power","ins1","ins2","sun","electro","etrain","ecar","biogas","ammonia","ins3","acid"]},
  you:{taste:{},station:1.05,way:1,town:1,woo:.9,dist:1,green:15,bold:.8,price:0,learn:["power","coal","rail","steam","net","oil","wind","sea","cars","hp","nuclear","electro","efuel","ccs","ecar","ins2","battery"]}};
// how much each character wants a landmark (council.js): more or less than its worth for the race
export const GOAL={engineer:{light:1.1,grid:.5,power:1.1,fuel:1,ships:1,store:.8,sea:.8,wind:.4,forest:.1,warm:.4,walls:.4,rail:.7,cars:.6,town:.6},
  treasurer:{rail:1.6,town:1.5,cars:1.8,walls:1.4,power:1.5,grid:1.3,wind:.8,sea:.8,forest:.3,warm:.9,fuel:.9,store:1.2},
  forester:{forest:2.2,ships:1.1,warm:1.6,walls:1.5,wind:2.2,sea:1.6,store:.8,cars:1.2},
  you:{light:1.2,rail:1.4,town:1.3,cars:1.3,grid:1.2,power:1.3,warm:1.3,walls:1.2,wind:1.2,sea:1.2,fuel:1.2,ships:1.2,store:1.2}};
export const MIND={noise:[.52,.43,.16],orders:[2,2,4],rest:[.2,.14,.04],worry:[155,165,205],sober:1,light:[.25,.02]};             // calm, steady, strong: how far they misjudge, how many orders they give in a year, how often they let a year go by, and how much the warming counts for them (euros for a tonne of carbon dioxide just before the limit). light: when homes sit in the dark, whoever could close the whole gap counts this part of the company's turnover more, from this dark part of the year on all of it
const NMWH=CH.NH3/CH.NPART;                                                                   // TWh of ammonia for a million tonnes of nitrogen
const FARM=[[0,0],[2.1,800],[1,170],[1.6,165],[3.1,700]];                                    // farms: million tonnes a year less for the whole country, and euros a tonne (measured with engine.js, 2010 to 2040)
const worry=(L,st)=>{const x=clamp((L.deg-RULE.fear[0])/RULE.fear[1],0,1);return st.green*clamp((L.year-1930)/40,.1,1.5)+x*x*MIND.worry[L.Z.level]};        // euros for a tonne of carbon dioxide
// how much the need for power grows until a station that is begun today has run for some years
const ahead=(L,k)=>{const t=L.t,a=t?NEED[t-1]:NEED[0]*.8,b=NEED[t],c=NEED[Math.min(NEED.length-1,t+1)],y=L.Z.y,x=y+(k===K.nuclear?9:6),f=z=>z<=5?b*Math.pow(b/Math.max(a,b*.3),(z-5)/10):b*Math.pow(c/b,Math.min(1.5,(z-5)/10));return clamp(f(x)/f(y),1,2.2)};
// what a kind of station in a town would bring in a year, million euros, as things are now
export function worth(L,c,k,a,gw,B=L.now()){
  const t=L.t,n=KINDS[k],g=B.P[B.gridOf[a]],p=G.plant[n];
  if(n==="windmill"||n==="watermill"){const q=B.town[a].r.need;let cap=0;for(let x=0;x<5;x++)cap+=B.C[x][K.windmill*A+a]+B.C[x][K.watermill*A+a]*3;const room=Math.max(0,q.work*1.12-cap*1),e=gw*at(p.flh,t)/1000,use=e*clamp(room/e,0,1)+e*.45*clamp(1-room/e,0,1)*(q.mill>0?Math.min(1,q.mill/Math.max(1e-9,cap)):1);return{gain:(B.town[a].r.need.work>0&&B.n.w[a]===0||q.mill>0?use*B.mill:0)-E.upkeep(k,t,gw,a,L.S)}}
  if(!M.FIRM[k])return{gain:0};
  const site=k===K.wind||k===K.sea?M.site(k,a):1,name={turbine:"water",coal:"coal",oilst:"oil",gasst:"gas",woodst:"wood",h2st:"h2",nuclear:"nuclear",wind:"wind",sea:"sea",sun:"sun",abroad:"imp",battery:""}[n],firm=gw*M.firm(k,a,t),eff=p.eff?at(p.eff,t):1,run=k===K.abroad?(g?g.imp:60):M.runs(k,t,eff,L.Z.law.tax);
  if(k===K.abroad){if(!g)return{gain:0};const buy=G.abroad.buy[t]*g.need,more=Math.max(0,Math.min(gw*8.76*.6,buy*1.1-(g.e.imp||0)-g.next[k]*4)),f=Math.min(.5*gw,Math.max(0,1.3*buy/8.76-g.ab*g.fa)),s=clamp(1.1*g.peak*ahead(L,k)/Math.max(1e-9,g.firm+g.coming+f),0,1.3);return{gain:more*Math.max(0,g.mean*1.05-(g.imp||g.mean*.7))+f*M.fixed(M.STD(t),t)*s*s-E.upkeep(k,t,gw,a,L.S),e:more,firm:f}}
  if(n==="battery")return{gain:(g?gw*4*330/1000*.6*Math.max(0,g.mean-g.at("sun")*.5):0)+(g?firm*g.cap:0)-E.upkeep(k,t,gw,a,L.S)};
  const std=M.STD(t),fix=M.fixed(std,t);
  if(!g||g.need<1e-9){                                                                        // no wires here yet: light, and whoever wants to work with motors
    const q=B.town[a].r.need,e=Math.min(gw*(M.fuelOf(k)?5:at(p.flh,t)/1000*site),(q.light*1.3+Math.max(0,q.work-q.mill)*.5)/(1-G.grid.lost));return{gain:e*(B.cost0-run)*1.05+0*fix-E.upkeep(k,t,gw,a,L.S)}}
  const x=M.outlook(g,k,gw,{t,eff:B.eff,tax:L.Z.law.tax,grow:ahead(L,k),east:G.areas[a].east,sitef:site,firmof:M.firm(k,a,t)});
  return{gain:x.gain-E.upkeep(k,t,gw,a,L.S),e:x.e,firm,alarm:firm*M.fixed(M.STD(t),t)*4*Math.max(0,x.spare-1),co2:M.fuelOf(k)?x.e/eff*(G.co2[M.fuelOf(k)]||0):-x.fos*.45};
}
// how much carbon dioxide new works can still catch in a year, million tonnes: from the chimneys of a town what the works that stand or are being built there leave; from the air as much as there is room for under the ground
export function catches(L,k,a,gw,B=L.now()){
  const x=gw*8.76e-3,run=B.mole.soon,by=j=>sum(L.Z.run.map(r=>r.job.state==="work"&&r.job.p.k==="n"&&r.job.p.v===k&&(j<0||r.job.a===j)?r.job.gw:0)),has=j=>B.C.reduce((s,C)=>s+(j<0?sum(C.subarray(k*A,k*A+A)):C[k*A+j]),0);
  if(k===K.capture)return Math.max(0,Math.min(x,at(G.plant.capture.rate,L.t)*(B.R.area[a].stack||0)-(has(a)+by(a))*8.76e-3));
  return Math.max(0,Math.min(x,E.REMOVE*B.R.pop-(has(-1)+by(-1))*8.76e-3));
}
// what works for hydrogen, fertiliser, fuel or carbon dioxide would bring a company in a year. Two looks: once with what stands and is being built, by the same sums as the books; and once as it would be if somebody built what is
// still missing beside it (works for the hydrogen, or hydrogen for the works). The companies count a part of the difference between the two (RULE.mole.trust): that is a rule of the game
export function make(L,c,k,a,gw,B=L.now()){
  const t=L.t,Z=L.Z,g=B.P[B.gridOf[a]],m=B.mole,n=KINDS[k],pl=G.plant,law=Z.law,up=E.upkeep(k,t,gw,a,L.S),y=Math.min(2050,L.year+4);if(!g||g.need<1e-9)return{gain:-up,e:0};
  const grow=ahead(L,k),mine=(q,d)=>m.has(q,d)+(m.soon[q]?m.soon[q][d]:0),all=q=>sum([0,1,2,3,4].map(d=>mine(q,d))),hyd=CH.HY.includes(k),looks=B.looks||(B.looks=new Map),el=B.P.map(p=>{const key="s"+p.L[0]+"|"+grow.toFixed(2);let r=looks.get(key);if(!r)looks.set(key,r=M.soak(p,1e6,t,grow));return r}),s=hyd?M.soak(g,gw,t,grow):{e:0,pay:0};
  // hydrogen of today's and coming electrolysers, less what hydrogen stations burn
  const eAll=sum(CH.HY.map(q=>all(q))),eff=eAll>0?sum(CH.HY.map(q=>all(q)*CH.hydro(q,t)))/eAll:CH.hydro(K.electro,t),burnt=sum(B.P.map(p=>(p.raw.B.h||0)/at(pl.h2st.eff,t))),h0=Math.max(0,sum(el.map(x=>x.had))*eff-burnt),h1=h0+s.e*(hyd?CH.hydro(k,t):0),co2=sum(m.co2)+sum([K.biogas].map(q=>(m.soon[q]?sum(m.soon[q]):0)*8.76*pl.biogas.co2))+(m.soon[K.capture]?sum(m.soon[K.capture]):0)*8.76e-3*.5+(m.soon[K.dac]?sum(m.soon[K.dac]):0)*8.76e-3;
  const mk={am:all(K.ammonia),ef:all(K.efuel)},add1=n==="biogas"?gw*8.76*pl.biogas.co2:n==="capture"?catches(L,k,a,gw,B):n==="dac"?gw*8.76e-3:0,need={N0:m.N0,nA:m.nA,S0:m.S0};
  const get=(h2,am,ef,cd,more)=>{const x=CH.chain({h2,am,ef,co2:cd}),v=CH.sales({...x,...need},law,t,y),o=CH.divide(v,(q,d)=>mine(q,d)+(more&&d===c&&q===k?gw:0),m.co2.map((z,d)=>z+(more&&d===c?add1:0)),t,m.recipe)[c];return{sum:o.h2+o.works+o.co2,x,v}};
  const was=get(h0,mk.am,mk.ef,co2),now1=get(h1,mk.am+(n==="ammonia"?gw:0),mk.ef+(n==="efuel"?gw:0),co2+add1,true);
  // works take power only as far as they run (CH.runs): use, late: the part of the year that these would run now and then
  const duty=gw*CH.steady(k,t)*8.76*g.mean,use=!(gw>0)?0:n==="ammonia"?now1.x.am/(mk.am+gw)/8.76:n==="efuel"?now1.x.fu/(mk.ef+gw)/8.76:n==="capture"?add1/(gw*8.76e-3):1,now=now1.sum-was.sum-duty*use;
  // if the others follow: hydrogen from most of the power that is left over, works for all of it
  const e1=sum(el.map(x=>x.had+x.e)),pot=Math.max(h1,.65*e1*eff),inN=Math.max(0,m.N0-m.nA)/CH.fieldOf(1),v1=CH.sales({am:Math.min(inN+E.SHIPS*m.S0,pot/pl.ammonia.h2),fu:Math.max(0,pot-(inN+E.SHIPS*m.S0)*pl.ammonia.h2)/pl.efuel.h2,...need},law,t,y),P1=RULE.mole.part,mean=v1.makes>1e-9?(v1.am+v1.fu)/v1.makes:v1.oil;let then=0,co=0,late=0;
  if(hyd){const f=s.e*CH.hydro(k,t)/1.25;then=P1[0]*f*mean*m.recipe(k,c);co=P1[0]*f}
  // new works count only for what the works that stand or are being built could not make of all that hydrogen: nobody builds works to stand idle beside idle ones
  else if(n==="ammonia"){const most=Math.min(pot/pl.ammonia.h2,inN+E.SHIPS*m.S0),x=Math.min((mk.am+gw)*8.76,most),d=Math.max(0,x-Math.min(mk.am*8.76,most)),v=CH.sales({am:x,fu:0,...need},law,t,y);then=x>1e-9?(P1[1]+P1[2])*v.am*d/x*m.recipe(k,c):0;co=.4*d;late=gw>0?d/(gw*8.76):0}
  else if(n==="efuel"){const most=Math.max(0,pot-Math.min(mk.am*8.76,inN+E.SHIPS*m.S0)*pl.ammonia.h2)/pl.efuel.h2,x=Math.min((mk.ef+gw)*8.76,most),d=Math.max(0,x-Math.min(mk.ef*8.76,most)),v=CH.sales({am:0,fu:x,...need},law,t,y);then=x>1e-9?P1[1]*v.fu*d/x*m.recipe(k,c):0;co=.3*d;late=gw>0?d/(gw*8.76):0}
  else if(add1){const f=Math.min(add1/pl.efuel.co2,Math.max(0,pot/pl.efuel.h2-inN));then=P1[2]*f*(f<m.S0?v1.green:v1.oil);co=.1*f;late=use}
  then-=duty*late;
  // own: how many TWh more of fertiliser and fuel the company's own works would make in a year (council.js, makes: the landmark for the ships asks for that)
  const ours=(x,p,q)=>(mk.am+p>0?x.am*(mine(K.ammonia,c)+p)/(mk.am+p):0)+(mk.ef+q>0?x.fu*(mine(K.efuel,c)+q)/(mk.ef+q):0),own0=ours(now1.x,n==="ammonia"?gw:0,n==="efuel"?gw:0)-ours(was.x,0,0),
    own1=n==="ammonia"||n==="efuel"?late*gw*8.76:hyd&&mk.am+mk.ef>0?s.e*CH.hydro(k,t)/1.25*(mine(K.ammonia,c)+mine(K.efuel,c))/(mk.am+mk.ef):0,own=own0+(c?RULE.mole.trust[Z.level]:RULE.mole.trust[1])*Math.max(0,own1-own0);
  let gain=now+(c?RULE.mole.trust[Z.level]:RULE.mole.trust[1])*Math.max(0,then-now)-s.e*s.pay-up;
  if(n==="biogas")gain+=gw*8.76*(G.price.gas[t]+law.tax*G.co2.gas-at(pl.biogas.vom,t));if((n==="capture"||n==="dac")&&!G.nostore)gain+=Math.min(catches(L,k,a,gw,B),Math.max(0,add1-Math.max(0,now1.x.fu*pl.efuel.co2-co2)))*(law.tax-G.store[t]);
  // an electrolyser near a town with a heat network sells its warmth
  if(n==="electro"&&B.n.h[a]>=5){const q=B.town[a].r,d=q.need.useful/(1-(G.areas[a].city?G.net.city:G.net.area).loss)*(1-(q.waste||0)),f=B.n.h[a]===6?G.price.wood[t]/G.dev.nstraw.eff:B.n.h[a]===7?G.price.gas[t]/G.dev.ngas.eff:G.price.coal[t]/G.dev.solid.eff;gain+=.5*Math.min(d,s.e*at(pl.electro.heat,t))*f}
  // for the page (advice.js): what it brings with what stands now (first) and when nothing is missing (later), and what it lacks today
  const more=Math.max(0,then-now),first=gain-(c?RULE.mole.trust[Z.level]:RULE.mole.trust[1])*more,x1=now1.x,capA=(mk.am+(n==="ammonia"?gw:0))*8.76,capF=(mk.ef+(n==="efuel"?gw:0))*8.76;
  const lack=n==="ammonia"?x1.am<.9*capA?"h2":now1.v.shipA>now1.v.field*1e-3*NMWH?"field":"":n==="efuel"?x1.fu<.9*capF?(h1-x1.am*pl.ammonia.h2)/pl.efuel.h2<x1.fu*1.02+1e-6?"h2":"co2":"":hyd?s.e<.08*gw*8.76?"power":x1.am+x1.fu<=(was.x.am+was.x.fu)*1.005+1e-6?"works":"":add1&&mk.ef<=0?"fuel":"";
  return{gain,first,later:first+more,lack,own,e:s.e,now,then,co2:-Math.max(co*G.co2.oil,0),h2:h1,spare:e1};
}
// the crowns that a company goes for: looked at again every five years, by its character and by how near it is
export const HEART={engineer:{homes:.2,safe:.25,cheap:0,clean:0},treasurer:{homes:.2,safe:0,cheap:.3,clean:0},forester:{homes:.4,safe:0,cheap:0,clean:.45},you:{homes:.2,safe:.3,cheap:.1,clean:.1}};
const TOP=C.CROWNS.filter(k=>k!=="word");      // the crown for kept words is won with the letters (chest.js)
export function aims(L,c,who=L.co[c].who){
  const q=L.co[c],y=L.year;if(q.aim&&y<q.aim.y+5)return q.aim;const B=L.now(),X=L.co.map(p=>{const x=B.acc[p.c];return{homes:x.homes,safe:x.need>0?Math.min(1.6,x.sure/x.need):0,cheap:-x.bill,clean:-x.air}}),v={};
  for(const k of TOP){const o=Math.max(...X.filter((_,i)=>i!==c).map(x=>x[k])),m=Math.max(1e-9,X.reduce((s,x)=>s+Math.abs(x[k]),0)/NC);v[k]=clamp((X[c][k]-o)/m,-1,.5)+HEART[who][k]}
  const s=[...TOP].sort((a,b)=>v[b]-v[a]),w={homes:.9,safe:.6,cheap:.6,clean:.6};w[s[0]]=1.6;w[s[1]]=1.3;return q.aim={y,w,top:s.slice(0,2)}
}
// all that a company could order now, the best first: {p, a, v: worth for the money and the time, cost}
export function options(L,c,st=STYLE[L.co[c].who],B=L.now(),keen=1){
  const o=[],t=L.t,q=L.co[c],Z=L.Z,aim=aims(L,c).w,eur=worry(L,st)+(aim.clean-.6)*(st.strict??40)*clamp((L.year-1880)/80,.1,1),know=L.know(c),fee=B.fee,H=14,goal=GOAL[q.who]||{},far1=C.stones().filter(k=>!Z.marks[k[0]]).map(k=>[k[0],k[1](L,c,B),k[2]]).concat(c===0&&L.aim&&Z.game&&Z.game.on?GM.open(L,B):[]).concat(CX.open(L,c)),size=B.acc[c].size,
    gap=B.P.map(g=>g.dark&&g.dark[c]>1e-3?[MIND.light[0]*size*Math.min(1,g.dark[c]/MIND.light[1]),Math.max(.05,1.05*g.peak-g.firm-g.coming)]:null),
    add=(p,a,gain,m,w=1,light=0)=>{const pa={...p,a};for(const[k,x,f,y=goal[k]??1]of far1){const d=f(pa,L,c,B,m);if(d>0)gain+=keen*y*.16*size*Math.min(1,d/Math.max(d,1-x))*(x+d>=.99?1.3:1)}if(!(gain>0))return;const crew=.12*sum(fee)/NC;o.push({p,a,light,own:m.own,cost:m.cost,years:m.years,ok:m.ok,gain,v:w*gain/(m.cost/H*1.1+m.years*crew*.35+.02*crew)})};
  // offices
  for(const a of ALL)if(!q.on[a]){const m=L.may(c,{k:"join"},a);if(!m.ok&&m.why!=="money")continue;const f=L.free(a),n=L.co.filter(x=>x.on[a]).length,later=E.PEOPLE[a][Math.min(N-1,t+4)]/E.PEOPLE[a][t];add({k:"join"},a,(f*.6/(1+n)+(1-f)*.16-RULE.office)*fee[a]*later+(L.lead[a]<0?.3*fee[a]:.06*fee[a]),m,st.town*1.6*aim.homes)}
  for(const a of ALL)if(q.on[a]){
    if(Z.has[a]<0){const m=L.may(c,{k:"land",v:a},a);if(m.ok)add({k:"land",v:a},a,.035*sum(fee)/NC*(1+(t<6?.5:0)),m)}
    const mine=L.share[c][a],m=L.may(c,{k:"woo"},a);if(m.ok||m.why==="money"){const open=1-mine,near=L.lead[a]===c?0:L.lead[a]>=0?1-clamp((L.share[L.lead[a]][a]-mine)*3,0,1):.5,def=L.lead[a]===c&&L.co.some(x=>x.c!==c&&L.share[x.c][a]>mine-.1)?.8:0;add({k:"woo"},a,(open*.16+.12*near+.12*def)*fee[a]*(.6+.4*Math.min(1,mine*4)),m,st.woo*aim.homes)}
    if(L.lead[a]!==c)continue;
    for(let v=0;v<3;v++){const m=L.may(c,{k:"dist",v},a);if(m.ok||m.why==="money")add({k:"dist",v},a,(.10+(v===2?.03:0)+(v===1&&t<14?.03:0))*fee[a],m,st.dist*aim.homes)}
    // ways of living: what the town saves, what it lacks, and what goes up the chimney
    const w=ways(B.n,B.R,a,B.pi[a],B.st),r=B.town[a].r,stop=r.asked>r.from+.01&&r.to<r.asked-.05?r.stop:"",g=B.P[B.gridOf[a]];
    const cur={h:w.h[B.n.h[a]],w:w.w[B.n.w[a]],r:w.r[B.n.r[a]]},ELF={h:[0,0,0,0,1,0,0,0,1],w:[0,0,1,1,1,1,1],r:[0,0,0,1,1,1]},grow=fee[a]*(.5+L.share[c][a]);
    for(const k of["h","w","r"])for(let v=0;v<w[k].length;v++){if(v===B.n[k][a]||k==="r"&&v<B.n.r[a]||v===0)continue;const m=L.may(c,{k,v},a);if(!m.ok&&m.why!=="money")continue;const x=w[k][v],y=cur[k];if(ELF[k][v]&&!g&&t<5)continue;
      const miss=k==="w"&&B.n.w[a]===0?Math.max(0,r.need.work-r.need.mill)/Math.max(1e-9,r.need.work):k==="r"&&B.n.r[a]===0&&r.need.travel>1e-6?1:0,heal=(stop==="heat"&&k==="h"||stop==="boil"&&k==="w"||stop==="work"&&k==="w"&&B.n.w[a]<2||stop==="travel"&&k==="r")?1:0;
      const dc=y.co2-x.co2-(x.el-y.el)*.4*clamp(1-(L.year-1990)/50,0,1);let save=(y.eur-x.eur)*(miss>0?0:1);add({k,v},a,Math.max(0,RULE.part*save+.2*aim.cheap*Math.max(0,save))+dc*eur+grow*(miss*.6+heal*1.2)*clamp(r.asked-r.from,0,10)/10-(save<0&&!heal&&!miss?-save*RULE.part*.6:0),m,st.way)}
    for(let v=B.n.i[a]+1;v<=Math.min(4,B.n.i[a]+1);v++){const m=L.may(c,{k:"i",v},a);if(m.ok||m.why==="money"){const part=1-G.ins[v]/G.ins[v-1],y=cur.h;add({k:"i",v},a,RULE.part*y.eur*part+y.co2*part*eur+(stop==="heat"?grow:0),m,st.way)}}
    for(let v=2;v<=4;v++){if(v===B.n.f[a])continue;const m=L.may(c,{k:"f",v},a);if(m.ok||m.why==="money")add({k:"f",v},a,(FARM[v][0]-FARM[B.n.f[a]][0])*G.areas[a].farm*Math.max(0,eur-.35*FARM[v][1]),m)}
  }
  // stations and works
  for(let k=0;k<NK;k++){const n=KINDS[k];if(k===K.windmill&&L.year>1905||k===K.watermill&&L.year>1905||!E.PNEED[k].every(i=>know[i]))continue;
    for(const a of ALL){if(!q.on[a])continue;const m=L.may(c,{k:"n",v:k},a);if(!m.ok&&m.why!=="money")continue;const x=M.FIRM[k]||k<2?worth(L,c,k,a,m.gw,B):null;let gain=x?x.gain-(x.co2||0)*eur:0,light=0;
      if(x){const acc=B.acc[c],lack=acc.need>0?clamp((acc.need-acc.sure)/acc.need,0,1):0;if(x.firm)gain+=lack*x.firm*M.fixed(M.STD(t),t)*.45+(x.alarm||0)+(aim.safe-.6)*x.firm*M.fixed(M.STD(t),t)*(acc.need>0&&acc.sure<1.6*acc.need?.5:0);const hole=gap[B.gridOf[a]];if(hole&&x.firm>.15*m.gw){light=1;gain+=hole[0]*Math.min(1,x.firm/hole[1])}const st1=B.C[c][k*A+a]>0;let any=false;for(let j=0;j<NK&&!any;j++)if(M.FIRM[j]||j<2)any=B.C[c][j*A+a]>0;if(!any&&!st1)gain+=.05*fee[a]}
      else if(["electro","soec","split","ammonia","efuel","biogas","dac"].includes(n)){const w=make(L,c,k,a,m.gw,B);m.own=w.own;m.waits=w.lack==="h2";gain=w.gain-(w.co2||0)*eur+(n==="biogas"?m.gw*8.76*eur*G.co2.gas:0)+(n==="dac"&&!G.nostore?catches(L,k,a,m.gw,B)*eur:0)}
      else if(n==="arc")gain=m.gw*at(G.plant.arc.flh,t)/at(G.plant.arc.kwh,t)*B.mole.n-m.gw*CH.steady(k,t)*8.76*(B.P[B.gridOf[a]]?B.P[B.gridOf[a]].mean:B.cost0)-E.upkeep(k,t,m.gw,a,L.S);
      else if(n==="forest")gain=m.gw*5.4e-4*eur;else if(n==="wet")gain=m.gw*.0027*eur-E.upkeep(k,t,m.gw,a,L.S);
      else if(n==="capture"){const x=catches(L,k,a,m.gw,B),w=make(L,c,k,a,m.gw,B);gain=w.gain+(G.nostore?0:x*eur)}
      else continue;
      add({k:"n",v:k},a,gain,m,(st.taste[n]||1)*(x?st.station:1),light)}}
  // cables: a cheaper market, and safety
  if(know[TI.power])for(let i=0;i<G.links.length;i++){const[x,y]=G.links[i];if(B.gridOf[x]>=0&&B.gridOf[x]===B.gridOf[y])continue;const m=L.may(c,{k:"link",i},x);if(!m.ok&&m.why!=="money")continue;const g1=B.P[B.gridOf[x]],g2=B.P[B.gridOf[y]],d=g1&&g2?Math.abs(g1.mean+g1.cap*.2-g2.mean-g2.cap*.2):60,e=Math.min(B.town[x].el,B.town[y].el),dark=(g1?g1.missing:.5)+(g2?g2.missing:.5);add({k:"link",i},x,e*d*.12+dark*(fee[x]+fee[y])*.25+.012*(fee[x]+fee[y])*(L.year>1915?1:.3),m)}
  return o.sort((p,q)=>q.v-p.v);
}
// what the library learns next: what the character likes, and of the rest what is known soonest by nobody else
export function lesson(L,c,st=STYLE[L.co[c].who]){
  const l=L.choices(c),t=L.t;if(!l.length)return-1;const left=i=>(TECH[i][2]-t)*10-L.Z.y,need=L.learn(c);let b=-1,v=0;for(const i of l){const rest=left(i)-need;if(rest<4)continue;const rank=st.learn.indexOf(TECH[i][0]),x=(rank<0?1:3-1.5*rank/st.learn.length)*Math.min(rest,25)*(["char","split","pyro","arc","soec","dac","wet","acid","feed","geo","solheat"].includes(TECH[i][0])?.35:1);if(x>v){v=x;b=i}}return b;
}
// who: a character, or a style of its own, as in STYLE (four-learn.mjs tries such styles)
export function mind(L,c,level=L.Z.level,who=L.co[c].who){
  const q=L.co[c],st=STYLE[who]||who,y=L.year,B=L.now(),x=B.acc[c],Z=L.Z;if(L.t>=N)return;
  if(q.lib.i<0){const i=lesson(L,c,st);if(i>=0)L.study(c,i)}
  if((Math.round(y)+c)%3===0){let want=st.price<0&&L.rnd()<-st.price?-1:st.price>0&&L.rnd()<st.price?1:0;const rich=q.money/Math.max(1e-9,x.size);if(rich>1.2)want--;if(rich<-.6)want++;if(q.trust<30)want++;if(x.homes<.16)want--;if(x.homes>.36)want++;if(q.aim&&(q.aim.top.includes("cheap")||q.aim.top.includes("homes"))&&L.rnd()<.5)want--;if(rich<-.5)want=Math.max(1,want);if(CX.low(L,c)&&rich>-1)want=Math.min(-1,want);want=clamp(want,-2,2);L.price(c,q.price+Math.sign(want-q.price))}
  if(level<2&&L.rnd()<MIND.rest[level])return;
  // an order that waits for money the company will not have in a year is given up: else it would stop everything that comes after it
  for(const o of q.orders.slice())for(const j of o.jobs.slice())if(j.state==="wait"&&j.cost>q.money+L.credit(c)*st.bold+Math.max(0,x.gain))L.drop(j);
  const idle=q.crews.filter(w=>w.state==="idle").length-q.orders.reduce((n,o)=>n+o.jobs.filter(j=>j.state==="wait").length,0);
  if(idle<=0){if(q.money>1.35*q.size&&!L.extra(c)&&L.year<2046)L.hire(c);return}
  const O=options(L,c,st,B),no=MIND.noise[level];for(const o of O)o.v*=1-no+2*no*L.rnd();O.sort((p,r)=>r.v-p.v);let n=Math.min(idle,MIND.orders[level]);
  const lim=-L.credit(c)*st.bold*(x.gain<0?MIND.sober:1),taken=new Set;let purse=q.money-q.orders.reduce((n,o)=>n+o.jobs.reduce((k,j)=>k+(j.state==="wait"||j.state==="go"?j.cost:0),0),0);q.plan=[];      // purse: the money after everything that is ordered already is paid
  for(const o of O){if(n<=0)break;if(o.v<.55)break;const key=o.light?"light":o.p.k+(o.p.k==="n"?"":o.a);if(taken.has(key))continue;const m=L.may(c,o.p,o.a);if(!m.ok&&m.why!=="money")continue;
    if(purse-m.cost<lim){if(o.v>1.4&&!q.plan.length&&m.cost<purse-lim+2.5*Math.max(0,x.gain)){q.plan=[{p:o.p,a:o.a,cost:m.cost}];if(m.cost>.4*x.size)break}continue}
    if(L.order(c,[{p:o.p,a:o.a}])){taken.add(key);n--;purse-=m.cost}}
}
/* made by a program from /assets/js/game/four/minds.js, sha256 4c022fd629778110 */
