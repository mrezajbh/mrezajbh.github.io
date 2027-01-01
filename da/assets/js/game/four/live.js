// The game by the clock with four companies on one Denmark: you, the engineer, the treasurer and the forester. One country, one power market, one climate; every company has its own crews, money, library and offices.
// The country is one state of engine.js, and every ten years are one step of it, as in live.js. New here (rules.js has the numbers):
//  homes:   in every town where a company has an office, homes sign up with it, or change to another one: by price, trust, dark evenings, clean air, stations and districts in the town, and campaigns.
//  lead:    the company with the most homes of a town leads it, and decides how the town heats, works, travels, builds and farms. Towns that nobody leads live as the real Denmark did (policy.js).
//  power:   everybody may build stations where he has an office. All stations sell on one market in each grid (market.js).
//  crews:   a crew does one thing at a time and walks from town to town. Who begins first has the place, the treasure or the town.
//  library: what a company learns before its time, it alone may use until everybody knows it.
// Nothing is thrown by dice while a game runs. No page here: the module runs in tests as it does in the browser.
import {G} from "../data.js";
import * as E from "../engine.js";
import * as H from "../policy.js";
import {helps,HARBOUR,SOUND,LAND} from "../land.js";
import {far,near} from "../live.js";
import {RULE,SIZE,LEAST,NEED,YEARS,NC,WHO,AGES} from "../../../../../assets/js/game/four/rules.js";
import {ways,stoves} from "./ways.js";
import * as M from "./market.js";
import * as C from "./council.js";
import * as CH from "./chem.js";
import * as CX from "./chest.js";
import * as GM from "./games.js";
import {MOMENTS} from "../moments.js";
import {freeze,thaw} from "../../../../../assets/js/game/four/save.js";
import {stamp} from "./record.js";
import {WORLDS} from "../worlds.js";
const DEAL=C.DEAL,has=(p,k)=>p.deal===k;
const {A,NK,N,KINDS,TECH,TI,SETS,TICKS}=E,{K,clamp,sum}=M,ALL=[...Array(A).keys()],CO=[0,1,2,3],LK=RULE.like;
const KM=[250,500,800],at=(x,t)=>Array.isArray(x)?x[t]:x,life=(k,b)=>at(G.plant[KINDS[k]].life,b);
export const alive=(k,b,t)=>{const y=t-b-life(k,b);return y<0?1:y===0?.5:0};                    // as in the step of the engine: plants leave one after the other in their last ten years
export const income=c=>E.income(c);
const HEAT={coal:t=>1/G.plant.coal.cb[t],oilst:t=>1/G.plant.coal.cb[t],gasst:t=>1/G.plant.gasst.cb[t],woodst:t=>G.plant.woodst.hp[t],h2st:()=>1/G.plant.h2st.cb,electro:t=>at(G.plant.electro.heat,t)};

const ROW=MOMENTS.map((m,i)=>i).sort((a,b)=>MOMENTS[a].y-MOMENTS[b].y||a-b);      // the moments of history in the order of their years
const MACH=i=>({i,open:null,log:{},plans:[{},{},{},{}],won:{},pat:[]});            // the contests at a machine (machine.js): the next one, the one that is open, what happened, how many plans each company has left, who has won, who sells a patent
const CHEM=i=>({i,open:null,hint:0,log:{},best:[{},{},{},{}],won:{},pat:[]});      // the contests for a reaction (contest.js): the next one, the one that is open, how much help the player gets, what happened, the best result of each company, who has won, who sells a recipe
export function createFour(o={}){
  const CT=o.contest||null,MC=o.machine||null,WK=o.week||null,FL=o.flood||null,on=o.on||(()=>{}),era=o.era||(()=>0);let Z,memo=null,body=null,was=null,seen=-9,stale=false;                  // body: what the engine says about the year; memo: with the books of the companies
  // ---------- the state: plain values and typed arrays, so that it can be saved
  function fresh(){
    const homes=o.homes||[8,11,4,0],level=o.level??1;let s=o.S||E.start(o.world||0);
    Z={v:1,seed:o.seed||1,rnd:((o.seed||1)*48271+11)%2147483647||1,level,from:s.t,y:0,id:0,S:s,base:null,run:[],lead:new Array(A).fill(-1),has:new Array(A).fill(-1),dist:ALL.map(()=>[0,0,0]),lots:ALL.map(()=>[]),made:CO.map(()=>new Array(A).fill(0)),marks:{},mom:{i:0,open:[],got:[]},chem:CHEM(0),mach:MACH(0),week:{i:0,open:null,log:{}},flood:{i:0,open:null,log:{}},chest:CX.chest(),lim:GM.limit(level,o.world||0),F:0,law:{grid:0,pool:0,atom:0,tax:0,coal:0,green:0},deal:null,wait:null,lines:{},
      own:CO.map(()=>new Float32Array(NK*A*N)),share:CO.map(()=>new Float64Array(A)),mods:[],year:0,books:null,peakdeg:0,over:0,
      co:CO.map(c=>({c,who:WHO[c],home:homes[c],money:0,trust:50,price:0,on:new Array(A).fill(0),crews:[],orders:[],lib:{i:-1,p:0},knows:[],mem:new Array(A).fill(0),woo:[],plan:[],deal:null,points:0,crowns:[],stat:{built:0,earned:0},acc:null}))};
    if(s.last)Z.F=(s.last.ask-s.last.cost.build)/s.last.purse*E.LAW;else Z.F=E.BILL[0];
    const land=ALL.reduce((c,a)=>c+E.PEOPLE[a][s.t]*E.income(s.clock[a]),0)*Z.F*RULE.fee;
    for(const p of Z.co){p.money=RULE.start[0]*land;p.on[p.home]=1;Z.share[p.c][p.home]=RULE.start[1];Z.lead[p.home]=p.c;staff(p)}
    if(o.game>=0){Z.game={i:o.game,from:GM.FROM[o.game],till:GM.TILL[o.game],on:o.game?0:1,got:[0,0,0],team:0,done:0};Z.self=o.game?1:0}      // a short game (games.js): the computer plays the years before it
    open();
  }
  // the computer answers for the player: in a game that runs by itself, in the years before a short game, and while the team plays
  const auto=()=>!!(o.auto||Z.self);
  const T=()=>Z.S.t,start=()=>1850+10*T(),Y=()=>start()+Z.y,rnd=()=>(Z.rnd=Z.rnd*16807%2147483647)/2147483647,people=a=>E.PEOPLE[a][Math.min(N-1,T())];
  const extra=p=>(p.extra||[]).filter(u=>u>Y()+1e-9).length,crewsOf=c=>Math.min(RULE.most,RULE.crews+Math.floor(count(c)/RULE.every))+(has(Z.co[c],"crew")?1:0)+extra(Z.co[c]);
  // an extra crew for some years: money for time
  const hirePrice=c=>RULE.extra[1]*(Z.co[c].size||Math.max(.02,Z.co[c].money*.3));
  function hire(c){const p=Z.co[c],m=hirePrice(c);if(T()>=N||extra(p)>=RULE.extra[2]||m>p.money+credit(c))return false;p.money-=m;p.extra=(p.extra||[]).filter(u=>u>Y());p.extra.push(Y()+RULE.extra[0]);staff(p);send(c);on("hire",{c});return true}
  const staff=p=>{while(p.crews.length<crewsOf(p.c)){p.crews.push({id:p.crews.reduce((m,w)=>Math.max(m,w.id+1),0),at:p.home,job:null,from:p.home,to:p.home,t0:0,t1:0,state:"idle"})}while(p.crews.length>crewsOf(p.c)){const i=p.crews.findIndex(w=>w.state==="idle");if(i<0)break;p.crews.splice(i,1)}};
  const know=(p,t=T())=>TECH.map((x,i)=>t>=x[2]||p.knows.includes(i)?1:0),all=(p,L,k=know(p))=>L.every(i=>k[i]);
  const flag=()=>{memo=body=was=null},soft=()=>{memo=was=null;stale=true};                       // soft: something was finished; the engine counts again when a third of a year has passed since the last time
  // ---------- the plan of these ten years: what towns without a leader do as in reality, and what the crews have made
  function open(){
    const s=Z.S,b=E.plan(s);b.at=E.times();b.paid=1;b.works=1;Z.run=[];
    if(ALL.some(a=>Z.lead[a]<0)){const R=H.history(s);for(const a of ALL)if(Z.lead[a]<0){for(const k of["h","w","r","i","f","d"])b[k][a]=R[k][a];for(let k=0;k<NK;k++)b.n[k*A+a]=Math.max(0,R.n[k*A+a])}}
    if(Z.law.coal&&start()>=Z.law.coal)for(const a of ALL){b.n[K.coal*A+a]=0;for(let j=0;j<N;j++){const q=(K.coal*A+a)*N+j;if(s.built[q]){s.built[q]=0;for(const c of CO)Z.own[c][q]=0}}}
    if(Z.law.atom!==1)for(const a of ALL)b.n[K.nuclear*A+a]=0;
    for(const a of ALL)b.d[a]=s.clock[a]<Math.min(E.LAST,start())-.5?3:1;                      // a town that was left behind catches up as soon as its energy carries it, twice as fast at most
    Z.base=b;Z.y=0;flag();
  }
  function put(Q,j,tick){
    const p=j.p;if(p.k==="link"){Q.link[j.i]=1;return}if(p.k==="n"){const q=p.v*A+j.a,old=Math.max(0,Q.n[q]),t0=Q.at[q];Q.n[q]=old+j.n;Q.at[q]=old&&t0<=TICKS?Math.round((t0*old+tick*j.n)/(old+j.n)):tick;return}
    if(SETS.includes(p.k)){Q[p.k][j.a]=p.v;Q.at[(NK+SETS.indexOf(p.k))*A+j.a]=tick}
  }
  const copyP=P=>({...P,h:P.h.slice(),w:P.w.slice(),r:P.r.slice(),i:P.i.slice(),d:P.d.slice(),f:P.f.slice(),link:P.link.slice(),n:P.n.slice(),at:P.at.slice()});
  // the plan of these ten years with what stands or is being built
  function planned(){const Q=copyP(Z.base);for(const x of Z.run)put(Q,x.job,x.tick);return Q}
  // ---------- the year as it is with what stands today. The engine counts with the mean of ten years; here the clock of every town is moved so that its middle is this very year
  function still(){const Q=copyP(Z.base),s=Z.S,y=Math.min(9.5,Math.floor(Z.y+1e-9)+.5),go=ALL.map(a=>Q.d[a]===3?Math.min(20,Math.max(10,start()+10-s.clock[a])):10);for(const x of Z.run)if(x.job.state==="done")put(Q,x.job,0);return{Q,s:{...s,clock:s.clock.map((c,a)=>clamp(c+(y-5)*go[a]/10,1850,E.LAST))},y,go}}
  function now(){
    if(memo&&!(stale&&Y()-seen>.33))return memo;if(stale&&Y()-seen>.33)body=null;if(!body){stale=false;seen=Y();const{Q,s,y,go}=still(),grid={};Q.peek=x=>grid[x.L[0]]=x;const n=E.step(s,Q);body=[n,n.last,Object.values(grid),Z.S.clock.map((c,a)=>Math.min(E.LAST,c+y*go[a]/10))]}
    return memo=books(...body);
  }
  // for the page: what the engine says of this very year, and of the same year if one more order were done. Nothing of the game changes by it. j: {p, a, n: how many stations}
  const year1=j=>{const{Q,s}=still();if(j)put(Q,{...j,i:j.p.i},0);return E.step(s,Q).last};
  function tried(j){was=was||year1();return[was,year1(j)]}
  // and of the same year if Denmark had no works for hydrogen, ammonia and fuel at all
  function bare(){was=was||year1();const{Q,s}=still(),built=s.built.slice();for(const k of[K.electro,K.soec,K.split,K.ammonia,K.efuel])for(const a of ALL){Q.n[k*A+a]=0;built.fill(0,(k*A+a)*N,(k*A+a+1)*N)}return[was,E.step({...s,built},Q).last]}
  // GW of a kind in a town that belong to a company today (4: to nobody): of the decades before, and what was finished in this one
  function stock(n){
    const t=T(),C=Array.from({length:5},()=>new Float64Array(NK*A)),F=Array.from({length:5},()=>new Float64Array(NK));           // F: GW times efficiency, by kind
    for(let k=0;k<NK;k++){const eff=G.plant[KINDS[k]].eff;for(const a of ALL)for(let b=0;b<=t;b++){const q=(k*A+a)*N+b,x=n.built[q];if(!x)continue;const w=alive(k,b,t);if(!w)continue;const e=eff?at(eff,b):1;let left=x;for(const c of CO){const y=Math.min(left,b===t?fin(c,k,a):Z.own[c][q]);if(y>0){C[c][k*A+a]+=y*w;F[c][k]+=y*w*e;left-=y}}if(left>1e-9){C[4][k*A+a]+=left*w;F[4][k]+=left*w*e}}}
    return{C,F};
  }
  const fin=(c,k,a)=>{let x=0;for(const r of Z.run)if(r.job.c===c&&r.job.state==="done"&&r.job.p.k==="n"&&r.job.p.v===k&&r.job.a===a)x+=r.job.gw;return x};
  function books(n,R,grids,clock){
    const t=T(),{C,F}=stock(n),st=stoves(n,R),tax=Z.law.tax,tot=k=>CO.reduce((c,x)=>c+sum(C[x].subarray(k*A,k*A+A)),0)+sum(C[4].subarray(k*A,k*A+A)),effAll=KINDS.map((_,k)=>{const g=tot(k);return g>0?sum(F.map(f=>f[k]))/g:0});
    // molecules: what fertiliser and fuel of this year are worth, and with it what electrolysers can pay for power that is left over
    const need0=CH.needs(R),mole=CH.sales({am:R.fuel.ammonia,fu:R.fuel.efuel,...need0,nA:R.plasma.nUsed||0},Z.law,t,Y()),ezs=sum(R.grid.map(x=>x.ez||0));mole.burn=sum(grids.map(g=>g.B.h||0))*RULE.mole.burn*M.gasCost(t,tax);const hy=RULE.mole.pay*CH.worthOf(mole,ezs),hz=RULE.mole.pay*CH.nextOf(mole,t);
    const cost0=M.runs(K[M.STD(t)],t,at(G.plant[M.STD(t)].eff,t),tax)+M.fixed(M.STD(t),t)/5,pi=new Float64Array(A).fill(cost0),gridOf=new Int8Array(A).fill(-1),P=[];
    grids.forEach((g,i)=>{let f=0,ab=0;const nd=(g.q.base+g.q.warm+g.q.flat)*8.76;for(const a of g.L){gridOf[a]=i;for(let k=0;k<NK;k++)for(let c=0;c<5;c++)if(C[c][k*A+a]){if(k===K.abroad)ab+=C[c][k*A+a];else f+=C[c][k*A+a]*M.firm(k,a,t)}}const fa=ab>0?Math.min(.5,1.3*G.abroad.buy[t]*nd/8.76/ab):.5,h2=sum(g.L.map(a=>C.reduce((c,x)=>c+x[K.h2st*A+a],0))),fh=g.B.eh>1e-9?.9*Math.min(1,g.B.h/g.B.eh):g.B.made>0?.9:0;f+=ab*fa+h2*(fh-.9);const x=M.prices(g,t,effAll,tax,f,hy);x.hz=g.q.elz>0?Math.max(hy,hz):hz*.5;x.firm=f;x.fa=fa;x.ab=ab;x.fh=fh;x.used=Math.min(g.B.made||0,sum(g.L.map(a=>C.reduce((c,y)=>c+y[K.ammonia*A+a]*G.plant.ammonia.h2+y[K.efuel*A+a]*G.plant.efuel.h2,0)))*8.76);x.L=g.L;P.push(x);for(const a of g.L)pi[a]=x.mean+x.cap*1.1*x.peak/Math.max(1e-9,x.need)});
    for(const g of P){g.coming=0;g.next=new Float64Array(NK)}for(const x of Z.run)if(x.job.state==="work"&&x.job.p.k==="n"){const j=x.job,g=P[gridOf[j.a]];if(g){g.next[j.p.v]+=j.gw;g.coming+=j.gw*(j.p.v===K.abroad?0:M.firm(j.p.v,j.a,t))}}const soon={};for(const x of Z.run)if(x.job.state==="work"&&x.job.p.k==="n"){const j=x.job;(soon[j.p.v]=soon[j.p.v]||[0,0,0,0,0])[j.c]+=j.gw}
    // what the towns pay
    const W=ALL.map(a=>ways(n,R,a,pi[a],st)),town=ALL.map(a=>{const q=R.area[a].need,w=W[a],h=w.h[n.h[a]],k=w.w[n.w[a]],r=w.r[n.r[a]],light=q.light/(1-G.grid.lost),miss=n.w[a]===0?Math.max(0,q.work-q.mill):0,walk=n.r[a]===0?q.travel:0;
      return{a,el:h.el+k.el+r.el+light,eur:[h.eur,k.eur,r.eur],need:[q.heat,q.boil+q.work,q.travel],lack:[0,miss,walk],co2:h.co2+k.co2+r.co2,light:light*(pi[a]),inc:R.area[a].people*E.income(clock[a]),r:R.area[a],people:R.area[a].people}});
    // the yardstick: what a unit of comfort costs in the mean of the country
    const ref=[0,1,2].map(i=>sum(town.map(x=>x.eur[i]))/Math.max(1e-9,sum(town.map(x=>Math.max(0,x.need[i]-x.lack[i])))));for(const x of town){x.pays=x.eur.reduce((c,e,i)=>c+e+1.25*ref[i]*x.lack[i],0);x.mean=ref.reduce((c,e,i)=>c+e*x.need[i],0);x.saves=x.mean-x.pays;x.lag=Math.max(0,x.r.asked-x.r.to)}
    const incAll=sum(town.map(x=>x.inc)),F1=(R.ask-R.cost.build-(R.cost.grow||0))/10/incAll,fee=town.map(x=>RULE.fee*Z.F*x.inc+RULE.watt*x.el*pi[x.a]);
    // mills: their work is paid as much as a new windmill or, when it is cheaper, a steam engine would cost
    const mill=Math.min(M.fixed("windmill",t)/(at(G.plant.windmill.flh,t)/1000),G.price.coal[t]/G.dev.steam.eff[t]+at(G.dev.steam.cap,t)*(1/25+.02)/3);
    const acc=CO.map(()=>({fee:0,save:0,power:0,firm:0,mills:0,heat:0,goods:0,toll:0,keep:0,fuel:0,feed:0,licence:0,hire:0,office:0,interest:0,tax:0,owners:0,co2:0,need:0,sure:0,out:0,homes:0}));
    for(const a of ALL){const l=Z.lead[a];if(l>=0)acc[l].save+=RULE.part*Math.max(-RULE.floor*fee[a],town[a].saves);for(const c of CO){if(Z.share[c][a]>0)acc[c].fee+=Z.share[c][a]*fee[a]*(1+RULE.step*Z.co[c].price);if(Z.co[c].on[a]&&!helped(c))acc[c].office-=RULE.office*fee[a]}
      const m=town[a].r.need.mill;if(m>0){let all=0;const g=CO.map(c=>C[c][K.watermill*A+a]*G.plant.watermill.flh+C[c][K.windmill*A+a]*G.plant.windmill.flh);all=sum(g)+C[4][K.watermill*A+a]*G.plant.watermill.flh+C[4][K.windmill*A+a]*G.plant.windmill.flh;if(all>0)for(const c of CO)acc[c].mills+=m*g[c]/all*mill}}
    // the stations of each grid
    const NAME={watermill:0,windmill:0,turbine:"water",coal:"coal",oilst:"oil",gasst:"gas",woodst:"wood",h2st:"h2",nuclear:"nuclear",wind:"wind",sea:"sea",sun:"sun",abroad:"imp"},kinds=[];
    P.forEach(g=>{const need=CO.map(c=>sum(g.L.map(a=>Z.share[c][a]*town[a].el))),sure=new Float64Array(5);
      for(let k=0;k<NK;k++){const n1=NAME[KINDS[k]];if(!n1)continue;const w=(c,a)=>C[c][k*A+a]*(k===K.wind||k===K.sea?M.site(k,a):1);let all=0;for(let c=0;c<5;c++)for(const a of g.L)all+=w(c,a);if(!(all>0))continue;const e=g.e[n1]||0,p=g.at(n1);
        for(let c=0;c<5;c++){let mine=0,f=0;for(const a of g.L){mine+=w(c,a);f+=C[c][k*A+a]*(k===K.abroad?g.fa:k===K.h2st?g.fh:M.firm(k,a,t))}if(!mine)continue;sure[c]+=f;if(c===4)continue;const x=acc[c],q=e*mine/all;
          if(k===K.abroad){x.power+=(q*p-g.imp*q)+((g.e.exp||0)*mine/all*g.exp*.6)}else{x.power+=q*p*(k===K.h2st?recipe(k,c):1);x.out+=q;const ef=F[c][k]>0?F[c][k]/Math.max(1e-12,sum(C[c].subarray(k*A,k*A+A))):1;x.fuel-=q*(k===K.h2st?RULE.mole.burn*g.cost.h2:M.runs(k,t,ef,tax)*(has(Z.co[c],"fuel")&&M.fuelOf(k)?DEAL.fuel:1));const fu=M.fuelOf(k);if(fu)x.co2+=q/ef*(G.co2[fu]||0)}
          x.firm+=f*g.cap}}
      const hard=g.need>0?1.1*g.peak/g.need:0,want=need.map(x=>x*hard),short=want.map((x,c)=>Math.max(0,x-sure[c])),more=want.map((x,c)=>Math.max(0,sure[c]-x)),sh=sum(short),sp=sum(more),v=Math.min(sh,sp),pr=M.fixed(M.STD(t),t)*RULE.hire*(Z.law.pool?.5:1);
      if(v>0)for(const c of CO)acc[c].hire+=(more[c]/sp-short[c]/sh)*v*pr;
      const miss=Math.max(0,g.L.length?R.grid.find(x=>x.L[0]===g.L[0])?.miss||0:0),part=g.need>0&&g.firm>1e-9?miss/g.need:0,used=clamp((Y()-1890)/30,0,1);g.dark=CO.map(c=>need[c]>1e-12&&part>1e-4?Math.min(1,part*(sh>0&&!Z.law.pool?.25+.75*(short[c]/sh)*sum(need)/need[c]:1))*(has(Z.co[c],"guard")?DEAL.guard:1)*used:0);g.missing=part;
      for(const c of CO){acc[c].need+=want[c];acc[c].sure+=sure[c]}g.wants=want;g.sures=sure});
    // goods and heat
    const shareOf=(L,c)=>{let m=0,a0=0;for(const k of L){m+=sum(C[c].subarray(k*A,k*A+A));a0+=tot(k)}return a0>0?m/a0:0},ALLOF=C.map(x=>{const o=new Float64Array(NK);for(let k=0;k<NK;k++){let s=0;for(let i=k*A;i<k*A+A;i++)s+=x[i];o[k]=s}return o}),hasC=(k,c)=>ALLOF[c][k],co2=CH.carbon((k,c,a)=>C[c][k*A+a],R,t),got=CH.divide(mole,hasC,co2,t,recipe);
    for(const c of CO){const g=got[c];acc[c].goods+=g.h2+g.works+g.co2+g.arc}
    // the power for it: electrolysers pay for what they take, works pay the price of their town for the hours that they run
    for(const g of P){const at1=(c,k)=>sum(g.L.map(a=>C[c][k*A+a])),e=g.raw.B.ez||0;if(e>0){const w=[0,1,2,3,4].map(c=>sum(CH.HY.map(k=>at1(c,k)))),all=sum(w);if(all>0)for(const c of CO)acc[c].feed-=e*w[c]/all*g.ezp}for(const k of CH.STEADY)for(const c of CO){const x=sum(g.L.map(a=>C[c][k*A+a]*CH.runs(R,k,a)));if(x)acc[c].feed-=x*CH.steady(k,t)*8.76*g.mean}}
    const stored=-(R.co2.stored||0),gasP=G.price.gas[t]+tax*G.co2.gas;
    for(const c of CO){const x=acc[c];x.goods+=R.fuel.bio*gasP*shareOf([K.biogas],c);if(stored>0)x.goods+=stored*Math.max(tax,0)*shareOf([K.capture,K.dac],c)}
    for(const g of P)for(const a of g.L){if(n.h[a]<5||!town[a].r.waste)continue;const d=town[a].r.need.useful/(1-(G.areas[a].city?G.net.city:G.net.area).loss)*town[a].r.waste,f=n.h[a]===6?G.price.wood[t]/G.dev.nstraw.eff:n.h[a]===7?gasP/G.dev.ngas.eff:G.price.coal[t]/G.dev.solid.eff;let all=0;const mine=CO.map(()=>0);
      for(const n1 in HEAT){const k=K[n1];for(let c=0;c<5;c++){const y=C[c][k*A+a]*HEAT[n1](t);all+=y;if(c<4)mine[c]+=y}}for(const k of[K.solheat,K.geo,K.nuclear])for(let c=0;c<5;c++){const y=C[c][k*A+a]*2;all+=y;if(c<4)mine[c]+=y}if(all>0)for(const c of CO)acc[c].heat+=.5*d*f*mine[c]/all}
    // upkeep, cables, interest, tax
    for(const c of CO){const x=acc[c],p=Z.co[c];for(let k=0;k<NK;k++)for(const a of ALL){const g=C[c][k*A+a];if(g)x.keep-=E.upkeep(k,t,g,a,Z.S)}
      for(const l of Object.keys(Z.lines))if(Z.lines[l]===c)x.toll+=(Z.law.grid?RULE.toll*.3:RULE.toll)*wire(+l,town);if(has(p,"trade")){x.power*=DEAL.trade;x.firm*=DEAL.trade}
      x.gross=x.fee+x.save+x.power+x.firm+x.mills+x.heat+x.goods+x.toll;x.size=Math.max(x.fee+Math.max(0,x.power+x.firm+x.mills+x.heat+x.goods+x.fuel+x.feed),.02*sum(fee));
      for(const s of[...Z.chem.pat,...Z.mach.pat])if(s.till>Y()){if(s.c===c)for(const d of CO){if(d!==c)x.licence+=RULE.race.sell[1]*(Z.co[d].size||0)}else x.licence-=RULE.race.sell[1]*(p.size||0)}
      if(p.money<0&&!has(p,"loan"))x.interest=p.money*(RULE.rate+RULE.deep*clamp(-p.money/(RULE.debt*(p.size||x.size)),0,1));let gain=x.gross+x.keep+x.fuel+x.feed+x.licence+x.hire+x.office+x.interest;x.tax=-RULE.tax*Math.max(0,gain-RULE.taxfree*x.size);x.gain=gain+x.tax;const pop=sum(town.map(y=>y.people));x.homes=sum(ALL.map(a=>Z.share[c][a]*town[a].people))/pop}
    const inten=sum(P.map(g=>["coal","oil","gas"].reduce((c,f)=>c+(g.e[f]||0)/(effAll[K[f==="coal"?"coal":f+"st"]]||1)*G.co2[f],0)))/Math.max(1e-9,sum(P.map(g=>g.need)));
    for(const c of CO){const x=acc[c],el=sum(ALL.map(a=>Z.share[c][a]*town[a].el)),pop=x.homes*sum(town.map(y=>y.people));x.air=pop>0?(sum(ALL.map(a=>Z.share[c][a]*town[a].co2))+x.co2+Math.max(0,el-x.out)*inten)/pop:0;x.bill=pop>0?sum(ALL.map(a=>Z.share[c][a]*(town[a].pays+town[a].light)))/Math.max(1e-9,sum(ALL.map(a=>Z.share[c][a]*town[a].inc))):0}
    return{n,R,C,F,P,W,town,clock,pi,gridOf,ref,F1,fee,acc,st,eff:effAll,mill,cost0,mole:{...mole,...need0,nA:R.plasma.nUsed||0,ez:ezs,hy,co2,got,soon,has:hasC,recipe}};
  }
  // how good the recipe of a company is for a kind of works
  const recipe=(k,c)=>{const id=CH.RECIPE[KINDS[k]],z=Z.chem;if(!id||!z.log[id]||c>3)return 1;const R=RULE.race.recipe;return R[0]+R[1]*Math.max(z.best[c][id]||0,...z.pat.filter(p=>p.id===id&&p.till>Y()).map(p=>z.best[p.c][id]||0))/100};
  // a plan from a contest at a machine makes the next station of its kind cheaper, and it is used up when the work begins. deft: the part of the price that is left
  const plans=(k,c)=>{const id=MC&&MC.FOR[k];return id&&c<4?Z.mach.plans[c][id]||0:0},deft=(k,c)=>{const id=MC&&MC.FOR[k];return plans(k,c)?1-RULE.craft.cheap*(Z.mach.won[id].way[c]==="keep"?RULE.craft.keep:1):1};
  // what a cable costs in a year (engine.js), and what it costs to lay
  const wires=(l,town)=>{const[x,y,km,wet]=G.links[l],g=G.grid,gw=Math.max(.002,Math.min(town[x].el,town[y].el)/8.76*1.5);return[gw,g.over*(km-wet)/1000,wet?g.sea*wet/1000+g.conv:0]},wire=(l,town)=>{const[gw,a,b]=wires(l,town);return gw*(a*.04+b*.05)};
  // ---------- a year is over: the books, the homes, the trust
  function annual(){
    const B=now(),y=Y();Z.F+=(B.F1-Z.F)/RULE.lag;
    for(const p of Z.co){const x=B.acc[p.c];p.size=p.size?p.size+(x.size-p.size)*RULE.mean:x.size;p.money+=x.gain;const idle=p.money-RULE.purse*p.size;if(idle>0){x.owners=-RULE.owners*idle;p.money+=x.owners}p.acc=x;p.stat.earned+=x.gain;p.stat.years=(p.stat.years||0)+1;p.stat.price=(p.stat.price||0)+p.price;if(p.money<0)p.stat.debt=(p.stat.debt||0)+1;p.woo=p.woo.filter(w=>w[1]>y);if(p.extra&&p.extra.length){p.extra=p.extra.filter(u=>u>y+1e-9);staff(p)}}
    if(Z.self)Z.co[0].stat.team=(Z.co[0].stat.team||0)+1;
    for(const p of Z.co){p.red=p.money<-RULE.debt*p.size&&-p.money>RULE.patience*Math.max(0,p.acc.gain)?(p.red||0)+1:0;if(p.red>=RULE.red)fail(p,B)}
    const dark=CO.map(()=>new Float64Array(A));for(const g of B.P)for(const a of g.L)for(const c of CO)dark[c][a]=g.dark[c];
    move(B,dark);for(const p of Z.co){const x=p.acc;let d=0,n=0;for(const a of ALL){const w=Z.share[p.c][a]*B.town[a].el;d+=w*dark[p.c][a];n+=w}x.dark=n>0?d/n:0;p.stat.dark=(p.stat.dark||0)+x.dark;p.age=p.age||{dark:0,bill:0,air:0,n:0,pay:0};p.age.dark+=x.dark;p.age.air+=x.air;p.age.bill+=x.bill+(1+RULE.step*p.price)*RULE.fee*Z.F;p.age.n++;
      p.trust=clamp(p.trust+(x.dark<.003?.3:-25*x.dark)-.3*p.price+(50-p.trust)*.02,0,100)}
    const deg=Z.S.deg+(B.n.deg-Z.S.deg)*Z.y/10;Z.deg=deg;flag();if(!Z.over&&deg>=Z.lim){Z.over=y;on("hot",{y})}
    for(const c of CO)kept(c,CX.year(api,c));for(const[k,c]of C.marks(api,B))on("mark",{k,c});
    if(Z.game&&Z.game.on&&!Z.game.done){if(auto())Z.game.team++;for(const i of GM.reach(api,now())){Z.game.got[i]=y;on("goal",{i,k:GM.goals(Z)[i-1]})}}
    on("year",{y});
  }
  // a company that owes too much is broke: the council sells half of its stations, those that cost most to keep, a third of its homes look for somebody else, and it begins again without debts. Nobody is out before 2050
  function fail(p,B){
    const c=p.c,t=T(),L=[];for(let k=0;k<NK;k++)for(const a of ALL)if(B.C[c][k*A+a]>0)L.push([E.upkeep(k,t,B.C[c][k*A+a],a,Z.S),k,a]);L.sort((x,y)=>y[0]-x[0]);
    for(const[,k,a]of L.slice(0,Math.ceil(L.length/2))){for(let b=0;b<t;b++){const q=(k*A+a)*N+b,x=Z.own[c][q];if(x){Z.S.built[q]=Math.max(0,Z.S.built[q]-x);Z.own[c][q]=0}}}
    for(const a of ALL){Z.share[c][a]*=.75;if(a!==p.home&&Z.share[c][a]<.12&&!p.crews.some(w=>w.job&&w.job.a===a)){p.on[a]=0;if(Z.lead[a]===c)Z.lead[a]=-1}}for(const od of p.orders)for(const j of od.jobs.slice())drop(j);p.money=0;p.red=0;p.trust=40;p.price=0;p.broke=(p.broke||0)+1;flag();on("broke",{c});
  }
  // how much the homes of a town like each company, and why. as: {c, join, near, made, price}: as if this company had an office, a station, so many districts more or another price already (ahead)
  function likes(a,B=now(),as={}){
    const aware=clamp((Y()-1985)/30,0,1),air=B.acc.map(x=>x.air),mean=sum(air)/NC+1e-9,l=Z.lead[a];
    return Z.co.map(p=>{const c=p.c,q=as.c===c?as:{};if(!p.on[a]&&!q.join)return{c,w:0,can:false};let st=!!q.near;for(let k=0;k<NK&&!st;k++)if(M.FIRM[k]||k<2)st=B.C[c][k*A+a]>0;
      const x={price:-LK.price*(p.price+(q.price||0)),near:st?LK.near:0,made:LK.made*Math.min(4,Z.made[c][a]+(q.made||0)),trust:LK.trust*(p.trust-50),dark:-LK.dark*p.mem[a],clean:aware*LK.clean*clamp(1-air[c]/mean,-1,1),woo:LK.woo*p.woo.reduce((m,w)=>w[0]===a?Math.max(m,w[2]||1):m,0),deal:has(p,"price")?DEAL.price:0,small:helped(c)?LK.small:0,lag:l===c?-LK.lag*clamp(B.town[a].lag/10,0,1)+.35*clamp(B.town[a].saves/Math.max(1e-9,B.town[a].mean),-.5,.5):0};
      let u=0;for(const k in x)u+=x[k];return{...x,c,u,can:true,w:Math.exp(u)}});
  }
  const free=a=>Math.max(0,1-CO.reduce((s,c)=>s+Z.share[c][a],0));
  // one year in a town. s: the part of its homes that each company has (it changes), w: how much they like each, out: the part of its homes that leaves each. Those who have left and those who never had a company sign up, and some of all think again
  function swap(s,w,out){
    const W=sum(w);let fr=Math.max(0,1-CO.reduce((n,c)=>n+s[c],0));for(const c of CO){const x=s[c]*out[c];s[c]-=x;fr+=x}
    if(W<=0)return false;const jn=fr*RULE.join*Math.min(1,W);for(const c of CO)s[c]+=jn*w[c]/W;
    for(const c of CO){const rest=W-w[c];if(rest<1e-9)continue;const x=s[c]*RULE.move*(has(Z.co[c],"loyal")?DEAL.loyal:1)*rest/W;s[c]-=x;for(const d of CO)if(d!==c)s[d]+=x*w[d]/rest}return true;
  }
  // the company with the most homes of a town, when that is enough to lead it, and whether it takes the town from l, which has led it until now
  const most=s=>{let b=-1;for(const c of CO)if(s[c]>=RULE.lead&&(b<0||s[c]>s[b]))b=c;return b},wins=(s,b,l)=>b>=0&&b!==l&&(l<0||s[b]>s[l]+RULE.edge);
  const gone=(dark,on)=>Math.min(1,dark*RULE.leave+(on?0:.3));
  // for the page: the homes of a town in the next n years, if everything stays as it is today. as: {c, from, till, woo, …}: and if this company does one thing more, which works after so many years. Campaigns end when they end,
  // and dark evenings are forgotten as in the game. Answers the homes of each company and who leads, year by year; nothing of the game changes by it
  function ahead(a,as={},n=10){
    const B=now(),g=B.P[B.gridOf[a]],y=Math.floor(Y()+1e-9),s=CO.map(c=>Z.share[c][a]),mem=CO.map(c=>Z.co[c].mem[a]),X0=likes(a,B),X1=likes(a,B,as),o=[];let l=Z.lead[a];
    for(let i=1;i<=n;i++){const on=i>(as.from||0)&&i<=(as.till??1e9),X=on?X1:X0,w=X.map(x=>{if(!x.can)return 0;const c=x.c;let m=on&&c===as.c&&as.woo||0;for(const u of Z.co[c].woo)if(u[0]===a&&u[1]>y+i)m=Math.max(m,u[2]||1);return Math.exp(x.u-x.woo-x.dark+LK.woo*m-LK.dark*mem[c])});
      swap(s,w,CO.map(c=>gone(g?g.dark[c]:0,X[c].can)));for(const c of CO)mem[c]=mem[c]*.85+(g?g.dark[c]:0);const b=most(s);if(wins(s,b,l))l=b;o.push({s:s.slice(),lead:l})}
    return o;
  }
  function move(B,dark){
    for(const a of ALL){const X=likes(a,B),s=CO.map(c=>Z.share[c][a]),ok=swap(s,X.map(x=>x.w),Z.co.map(p=>{p.mem[a]=p.mem[a]*.85+dark[p.c][a];return gone(dark[p.c][a],p.on[a])}));for(const c of CO)Z.share[c][a]=s[c];if(!ok)continue;
      const b=most(s),l=Z.lead[a];if(wins(s,b,l)){Z.lead[a]=b;if(l<0){for(const k of["h","w","r","i","f"])Z.base[k][a]=B.n[k][a]}for(const p of Z.co)if(p.c!==b)for(const o1 of p.orders)for(const j of o1.jobs.slice())if(j.a===a&&SETS.includes(j.p.k))drop(j);flag();on("lead",{a,c:b,was:l})}
      else if(l>=0&&Z.share[l][a]<.08&&b<0){Z.lead[a]=-1;on("lead",{a,c:-1,was:l})}}
  }
  // ---------- what a company may order: {ok, why, cost, years, n, gw}
  const sizeOf=(k,a,t=T())=>{const n=KINDS[k],u=E.unitOf(k,a,t);if(!(u>0))return 0;let gw;const need=NEED[t],pk=need/8.76*1.55;
    if(n==="windmill")gw=.002;else if(n==="watermill")gw=.0005;else if(n==="turbine")gw=Math.max(.0005,Math.min(.003,.04*pk));else if(n==="wind"||n==="sea"||n==="sun")gw=SIZE[n]*need/(at(G.plant[n].flh,t)/1000);else if(n==="nuclear")gw=u;else if(SIZE[n])gw=SIZE[n]*pk;
    else if(n==="biogas")gw=.12*E.POT[a].biogas;else if(n==="forest")gw=Math.max(u,.1*E.POT[a].forest);else if(n==="wet")gw=.25*E.POT[a].wet;else if(n==="capture")gw=.6*Math.max(u,memo?memo.R.area[a].stack*1000/8.76*.5:u);else if(n==="dac")gw=u*20;else if(n==="solheat"||n==="geo")gw=u;else gw=u*2;return Math.max(1,Math.round(gw/u))*u};
  const room=(k,a)=>{const lim=E.POT[a][KINDS[k]];if(lim===undefined||KINDS[k]==="windmill")return Infinity;const t=T();let x=E.standing(Z.S,k,a,t)+(k===K.turbine?E.standing(Z.S,K.watermill,a,t)*1.5:0);for(const r of Z.run)if(r.job.p.k==="n"&&r.job.p.v===k&&r.job.a===a)x+=r.job.gw;return Math.max(0,lim-x)};
  // the speed limit of one of the worlds: wind and sun grow only so fast in the whole country, and the permits come evenly over the ten years. Who asks first has them. GW that a town can still add
  const pace=(k,a,x)=>{if(!G.pace||!E.FAST.includes(k))return Infinity;const all=E.quick(Z.S),v=E.speeds(k);if(!all)return Infinity;return Math.max(0,all[v]*Math.min(1,(Z.y+x)/10)-(all[v]-E.quick(Z.S,planned().n)[v]))/E.gives(k,a,T())};
  const LONG=p=>p.k==="n"?YEARS[KINDS[p.v]]||2:p.k==="woo"?RULE.woo[0]:p.k==="dist"?RULE.dist[0]:p.k==="join"?RULE.office0[0]:2;
  function took(p,a,c){
    const q=Z.co[c],l=Z.lead[a]===c?Z.dist[a][0]:0,quick=(p.k!=="woo"&&p.k!=="dist"&&ALL.some(b=>Z.has[b]===c&&helps(b,p,KINDS))?1:0)+(o.help&&c===0&&o.help(a)?1:0);
    return Math.max(1,(LONG(p)-quick)/(1+.1*l)*(has(q,"fast")?DEAL.fast:1)*(p.k==="join"&&has(q,"town")||p.k==="dist"&&has(q,"build")?.5:1));
  }
  const busyJob=(c,f)=>Z.co[c].orders.some(x=>x.jobs.some(f));
  function may(c,p,a,b){
    const q=Z.co[c],s=Z.S,t=T(),k=know(q),no=(why,x)=>({ok:false,why,...x}),B=now(),pay=(cost,x)=>({ok:cost<=q.money+credit(c),why:cost<=q.money+credit(c)?"":"money",cost,years:took(p,a,c),...x});
    if(t>=N)return no("end");
    if(p.k==="join"){if(q.on[a])return no("here");if(!near(a).some(x=>q.on[x]))return no("far");if(count(c)+q.orders.reduce((n,x)=>n+x.jobs.filter(j=>j.p.k==="join"&&j.state!=="done").length,0)>=RULE.towns[Math.min(6,era(t,k))])return no("room");if(busyJob(c,j=>j.p.k==="join"&&j.a===a&&j.state!=="done"))return no("coming");return pay(RULE.office0[1]*B.fee[a]*(has(q,"town")?DEAL.town:1))}
    if(!q.on[a]&&p.k!=="link")return no("office");
    if(p.k==="land"){if(Z.has[a]>=0)return no("taken");if(busyJob(c,j=>j.p.k==="land"&&j.a===a&&j.state!=="done"))return no("coming");return pay(0)}
    if(p.k==="woo"){if(q.woo.some(w=>w[0]===a&&w[1]>Y()+2)||busyJob(c,j=>j.p.k==="woo"&&j.a===a&&j.state!=="done"))return no("coming");return pay(RULE.woo[2]*B.fee[a]*(has(q,"town")?DEAL.town:1))}
    if(p.k==="dist"){if(Z.lead[a]!==c)return no("lead");if(Z.dist[a][p.v]>=2||sum(Z.dist[a])>=6)return no("full");if(busyJob(c,j=>j.p.k==="dist"&&j.a===a&&j.state!=="done"))return no("coming");return pay(RULE.dist[1]*B.fee[a]*(has(q,"build")?DEAL.build:1))}
    if(p.k==="link"){const i=p.i,[x,y]=G.links[i];if(s.link[i]||Z.run.some(r=>r.job.p.k==="link"&&r.job.i===i))return no("taken");if(!k[TI.power])return no("know",{i:TI.power});if(!q.on[x]&&!q.on[y])return no("office");if(busyJob(c,j=>j.p.k==="link"&&j.i===i&&j.state!=="done"))return no("coming");const[gw,u,v]=wires(i,B.town);return pay(RULE.wire*gw*(u+v)*(Z.law.grid?.4:1))}
    if(p.k==="n"){
      if(KINDS[p.v]==="nuclear"&&Z.law.atom!==1||KINDS[p.v]==="coal"&&Z.law.coal)return no("law");const need=E.NEEDOF(p.v,a).filter(i=>!k[i]);if(!(E.unitOf(p.v,a,t)>0))return no("place");if(need.length)return no("know",{i:need[0]});let gw=sizeOf(p.v,a,t);const r=room(p.v,a),u=E.unitOf(p.v,a,t);if(r<u*.999)return no("full");gw=Math.min(gw,Math.floor(r/u+1e-6)*u);if(G.pace){const z=pace(p.v,a,took(p,a,c));if(z<u*.999)return no("pace");gw=Math.min(gw,Math.floor(Math.min(z,1e9)/u+1e-6)*u)}
      const f=(helped(c)?RULE.help:1)*(has(q,"cheap")?DEAL.cheap:1)*deft(p.v,c),purse=q.money+credit(c)*.8,cost=E.price(p.v,t,gw,a,s)*f;
      if(cost>purse&&purse>0){const full=gw;gw=Math.floor(gw*purse/cost/u+1e-6)*u;if(gw>=u*.999&&gw>=full*LEAST)return pay(E.price(p.v,t,gw,a,s)*f,{gw,n:Math.round(gw/u),full});gw=full}
      return pay(cost,{gw,n:Math.round(gw/u)})}
    // a way of living, walls and farms: only for the company that leads the town
    if(Z.lead[a]!==c)return no("lead");const need=E.REQ[p.k][p.v].filter(i=>!k[i]);if(need.length)return no("know",{i:need[0]});if(B.n[p.k][a]===p.v||Z.run.some(r=>r.job.a===a&&r.job.p.k===p.k&&r.job.p.v===p.v))return no("same");if(p.k==="i"&&p.v<=B.n.i[a])return no("same");if(busyJob(c,j=>j.a===a&&j.p.k===p.k&&j.state!=="done"))return no("coming");
    return pay(intro(p,a,B)*(has(q,"warm")?DEAL.warm:1));
  }
  // what the company pays when a town changes its way: a part of the boilers, engines and pipes
  function intro(p,a,B=now()){
    const t=T(),q=B.town[a].r.need,D=G.dev,{peak,wpeak,steam}=E.SIZE,cap=(d,gw)=>gw*at(D[d].cap,t),n=G.areas[a].city?G.net.city:G.net.area,H=q.useful,st=q.boil*steam,floor=.12*B.fee[a];
    if(p.k==="h"){const net=p.v>=5&&B.n.h[a]<5?H*n.cap:0,d=[0,0,cap("oilb",H*peak),cap("gasb",H*peak),cap("hp",H*peak),cap("solid",H*peak),cap("nstraw",H*peak),cap("ngas",H*peak),cap("nhp",H*peak)][p.v];return floor+RULE.intro*(net+d)}
    if(p.k==="w"){const W=Math.max(0,q.work-q.mill);return floor+RULE.intro*(p.v===0?0:p.v===1?cap("steam",W/3)*.5:p.v===6?cap("eboil",st/2*wpeak)+cap("ihp",st/2*wpeak):cap(p.v===3||p.v===4?"fluid":"solid",st*wpeak))}
    if(p.k==="r")return floor*2+RULE.intro*(p.v>=4?(G.ecar[t]*(1+(p.v>4?1:0)))*q.travel/E.need("travel",2024)*2:0);
    if(p.k==="i"){let x=0;for(let j=B.n.i[a]+1;j<=p.v;j++)x+=G.insc[j]*q.heat*(G.ins[j-1]-G.ins[j]);return floor+RULE.walls*x}
    return floor;
  }
  const count=c=>Z.co[c].on.reduce((n,x)=>n+x,0),helped=c=>Y()>1865&&!!Z.co[c].acc&&Z.co[c].acc.homes<RULE.small,credit=c=>{const x=Z.co[c].acc;return x?RULE.debt*Z.co[c].size*clamp(.4+Z.co[c].trust/80,.4,1)*(has(Z.co[c],"loan")?DEAL.loan:1):0};
  // ---------- orders
  function order(c,list,first=false,tag=null){
    const q=Z.co[c],jobs=[];for(const x of list){const m=may(c,x.p,x.a,x.b);if(!m.ok&&m.why!=="money"&&!(m.why==="know"&&x.wait))continue;jobs.push({id:++Z.id,c,p:{...x.p},a:x.a,...(x.p.k==="link"?{i:x.p.i,a:q.on[G.links[x.p.i][0]]?G.links[x.p.i][0]:G.links[x.p.i][1],b:q.on[G.links[x.p.i][0]]?G.links[x.p.i][1]:G.links[x.p.i][0]}:{}),n:m.n||0,gw:m.gw||0,cost:m.cost||0,years:m.years||took(x.p,x.a,c),state:"wait"})}
    if(!jobs.length)return null;const od={id:++Z.id,p:{...list[0].p},jobs,done:0,at:Y(),...(tag||{})};for(const j of jobs)j.o=od;first?q.orders.unshift(od):q.orders.push(od);send(c);return od;
  }
  function drop(j){if(j.state!=="wait"&&j.state!=="go")return false;const q=Z.co[j.c];for(const w of q.crews)if(w.job===j){w.job=null;w.state="idle";w.at=w.to}j.o.jobs.splice(j.o.jobs.indexOf(j),1);tidy(q);return true}
  const tidy=q=>{for(let i=q.orders.length-1;i>=0;i--)if(!q.orders[i].jobs.length||q.orders[i].jobs.every(j=>j.state==="done"))q.orders.splice(i,1)};
  const speed=(a,b,c)=>{const r=Math.min(Z.S.r[a],Z.S.r[b]);return KM[r>=2?2:r]*(Z.has[HARBOUR]===c?2:1)};
  function send(c){
    const q=Z.co[c];let idle=q.crews.filter(w=>w.state==="idle");if(!idle.length)return;const T0=Y();let m=q.money+credit(c)-q.crews.reduce((s,w)=>s+(w.state==="go"?w.job.cost:0),0);
    for(const od of q.orders){const L=od.jobs.filter(j=>j.state==="wait");while(L.length&&idle.length){let best=null;for(const j of L)for(const w of idle){const d=far(w.at,j.a);if(!best||d<best.d)best={j,w,d}}const{j,w,d}=best;L.splice(L.indexOf(j),1);
      const x=may1(j);if(!x.ok){j.why=x.why;j.poor=x.why==="money";if(x.why!=="money"&&x.why!=="know"){od.jobs.splice(od.jobs.indexOf(j),1);on("late",{j,why:x.why})}continue}j.cost=x.cost;j.gw=x.gw||j.gw;j.n=x.n||j.n;if(j.cost>m){j.poor=true;continue}j.poor=false;m-=j.cost;j.state="go";w.job=j;w.state="go";w.from=w.at;w.to=j.a;w.t0=T0;w.t1=T0+(d<1?0:.12+d/speed(w.at,j.a,c));idle=idle.filter(z=>z!==w)}}
    tidy(q);
  }
  // may this job still begin? The job itself must not stand in its own way
  function may1(j){const s=j.state;j.state="done";const m=may(j.c,j.p,j.a,j.b);j.state=s;return m}
  function begin(w){
    const j=w.job,T0=Y(),m=may1(j),q=Z.co[j.c];if(!m.ok){w.job=null;w.state="idle";w.at=j.a;if(m.why==="money"){j.state="wait";j.poor=true}else{j.o.jobs.splice(j.o.jobs.indexOf(j),1);tidy(q);on("late",{j,why:m.why})}return}
    j.cost=m.cost;if(j.p.k==="n"&&plans(j.p.v,j.c))Z.mach.plans[j.c][MC.FOR[j.p.v]]--;if(m.gw){j.gw=m.gw;j.n=m.n}q.money-=j.cost;w.state="work";w.at=j.a;w.t0=T0;j.years=m.years;w.t1=T0+j.years;j.state="work";j.t0=T0;j.t1=w.t1;j.crew=w.id;
    if(["n","link",...SETS].includes(j.p.k))Z.run.push({job:j,tick:Math.min(TICKS,Math.round((w.t1-start())*TICKS/10))});if(j.p.k==="woo")q.woo.push([j.a,w.t1+RULE.woo[1]]);on("begin",{j,w});
  }
  // an office opens: some homes sign up at once, and a town that nobody led has a leader
  function seat(c,a){
    const q=Z.co[c];q.on[a]=1;staff(q);const f=free(a),x=Math.min(.12,f*.5);Z.share[c][a]+=x;if(x<.05){const y=.05-x;for(const d of CO)if(d!==c){const s=Z.share[d][a]*y;Z.share[d][a]-=s;Z.share[c][a]+=s}}
    if(Z.lead[a]<0&&Z.share[c][a]>=.1){Z.lead[a]=c;const n=now().n;for(const z of["h","w","r","i","f"])Z.base[z][a]=n[z][a];on("lead",{a,c,was:-1})}flag();
  }
  // what each company has finished: how many orders of each kind, and for stations the GW; of the player's company also every order in a row (record.js). Nothing in the game looks at it; at the end it tells how the company was led (habits.js)
  const did=j=>{const s=Z.co[j.c].stat,k=j.p.k==="n"?"n"+j.p.v:j.p.k==="dist"?"dist"+j.p.v:j.p.k;s.n=s.n||{};s.n[k]=(s.n[k]||0)+1;if(j.p.k==="n"){s.gw=s.gw||{};s.gw[j.p.v]=(s.gw[j.p.v]||0)+j.gw}if(!j.c)s.l=(s.l||"")+stamp(Y(),j.p,j.a);kept(j.c,CX.did(Z,j.c,j.p))};
  function finish(w){
    const j=w.job,q=Z.co[j.c],k=j.p.k;w.job=null;w.state="idle";j.state="done";j.o.done++;did(j);if(j.b!==undefined)w.at=j.b;
    if(k==="join")seat(j.c,j.a);
    else if(k==="land"){if(Z.has[j.a]<0)Z.has[j.a]=j.c}else if(k==="dist"){Z.dist[j.a][j.p.v]++;Z.lots[j.a].push([j.p.v,j.c]);Z.made[j.c][j.a]+=j.p.v===2?1.5:1;q.trust=Math.min(100,q.trust+1)}else if(k==="link"){Z.lines[j.i]=j.c;soft()}else if(k!=="woo")soft();
    if(k==="n")q.stat.built+=j.gw;on("done",{j,w});if(j.o.jobs.every(x=>x.state==="done"))on("order",{o:j.o});tidy(q);
  }
  // ---------- the library: one technology at a time, faster with every town that the company leads and with schools
  const leads=c=>ALL.filter(a=>Z.lead[a]===c),learn=c=>{const L=leads(c);return Math.max(2,(9-.5*Math.min(8,L.length))/(1+.08*sum(L.map(a=>Z.dist[a][1]))))*(has(Z.co[c],"school")?DEAL.school:1)};
  const choices=(c,t=T())=>TECH.map((_,i)=>i).filter(i=>t>=TECH[i][1]&&t<TECH[i][2]&&!Z.co[c].knows.includes(i));
  function study(c,i){const l=Z.co[c].lib;if(i<0){l.i=-1;return true}if(!choices(c).includes(i))return false;if(l.i!==i){l.p=l.i<0?l.more||0:l.p*.5;l.more=0;l.i=i}return true}
  function learnt(p){const i=p.lib.i;p.lib={i:-1,p:0};p.knows.push(i);kept(p.c,CX.learnt(Z,p.c));if(!Z.S.pio[i])Z.S.pio[i]=1;Z.first=Z.first||{};const first=Z.first[i]===undefined;if(first)Z.first[i]=p.c;flag();on("known",{i,c:p.c,first})}
  // the library comes ahead by a part of a technology: from the laboratory, or from a moment of history
  function lift(c,x){const l=Z.co[c].lib;if(l.i<0){l.more=Math.min(.95,(l.more||0)+x);return}l.p+=x;if(l.p>=1){const r=l.p-1;learnt(Z.co[c]);Z.co[c].lib.more=Math.min(.95,r)}}
  // ---------- moments: what really happened near a town in that year (moments.js). Whoever has an office there and comes first learns from it, does business, or is with the people. That is a rule of this game
  function moments(T0){
    const z=Z.mom,R=RULE.moment;while(z.i<ROW.length&&MOMENTS[ROW[z.i]].y+.3<=T0){const k=ROW[z.i++],m=MOMENTS[k];if(m.y<T0-2||FL&&m.id==="flood")continue;const x={k,a:m.a,till:T0+R.years,at:CO.map(c=>(c||auto())&&Z.co[c].on[m.a]?T0+R.wait[c?Z.level:1]*(.6+.9*rnd()):0)};z.open.push(x);on("moment",{k,a:m.a})}
    for(const x of z.open.slice()){let b=-1;for(const c of CO)if(x.at[c]&&x.at[c]<=T0&&(b<0||x.at[c]<x.at[b]))b=c;if(b>=0)visit(b,x.k,MOMENTS[x.k].deal===false&&b===2?"hearts":["hearts","learn","money","hearts"][b]);else if(T0>=x.till){z.open.splice(z.open.indexOf(x),1);on("gone",{k:x.k,a:x.a})}}
  }
  function visit(c,k,way){
    const z=Z.mom,x=z.open.find(x=>x.k===k),p=Z.co[c],R=RULE.moment;if(!x||!p.on[x.a])return false;z.open.splice(z.open.indexOf(x),1);z.got.push([k,c]);p.trust=Math.min(100,p.trust+R.trust);
    if(way==="learn")lift(c,R.learn);else if(way==="money")p.money+=R.money*(p.size||p.money*.3);else p.woo.push([x.a,Y()+R.hearts[0],R.hearts[1]]);on("visit",{k,c,way,a:x.a});return true;
  }
  // ---------- the contests for a reaction: the clock stops until the player has made the trials, or has sent the chemists. Without contest.js there are none
  const SKILL=()=>o.skill||[Z.self&&!(Z.game&&!Z.game.on)?2:auto()?Z.level:0,Z.level,Z.level,Z.level];   // the team of the player works as well as it can
  function contests(T0){const z=Z.chem;if(!CT||z.open||z.i>=CT.YEARS.length||CT.YEARS[z.i]+.5>T0)return;const y=CT.YEARS[z.i++];if(y<T0-2)return;z.open={id:CT.IDS[y],y,m:null};flag();on("contest",{id:z.open.id});if(auto())settle(CT.finish(api,CT.begin(api,z.open.id,SKILL()),SKILL()))}
  // m: a contest of race.js in which all trials are made. easy: the player sent the chemists
  function settle(m,easy=false){
    const z=Z.chem,R=RULE.race;if(!z.open||z.open.done)return null;const id=z.open.id,x=CT.result(m),two=[x.win,x.tie].filter(c=>c>=0);x.burst=m.trials.map(l=>l.filter(t=>t.burst).length);
    for(const p of Z.co){const c=p.c,s=x.score[c];z.best[c][id]=Math.max(z.best[c][id]||0,Math.round(s*10)/10);lift(c,R.learn*s/100);p.money-=x.burst[c]*R.burst[0]*(p.size||0);p.trust=Math.max(0,p.trust-x.burst[c]*R.burst[1])}
    for(const c of two){Z.co[c].points+=R.point;(Z.co[c].won=Z.co[c].won||[]).push([z.open.y,id])}
    if(!auto()){if(m.bet&&m.bet.me&&m.bet.me===m.bet.right)lift(0,R.bet);const f=m.trials[0][0];z.hint=clamp(z.hint+(x.score[0]<60||easy?1:0)-(f&&!f.burst&&f.score>75&&!easy?1:0),-3,3)}
    z.log[id]={y:z.open.y,at:m.at,start:m.start,trials:m.trials.map(l=>l.map(t=>[t.i,t.j,t.score,t.burst,t.round])),win:x.win,tie:x.tie,score:x.score.map(s=>Math.round(s*10)/10),bet:m.bet};z.won[id]={c:two,way:{}};z.open.done=1;z.open.ask=two.includes(0)&&!auto();flag();on("result",{id,x});
    for(const c of two)if(c||auto())prize(c,CT.wish(api,c));if(!z.open.ask)z.open=null;return x;
  }
  // the winner decides what happens with the recipe
  function prize(c,way){
    const z=Z.chem,R=RULE.race,q=z.open;if(!q||!q.done||!CT.WAYS.includes(way)||!z.won[q.id].c.includes(c)||z.won[q.id].way[c])return false;const p=Z.co[c],id=q.id;z.won[id].way[c]=way;
    if(way==="keep")lift(c,R.keep);else if(way==="sell")z.pat.push({id,c,till:Y()+R.sell[0]});else{for(const b of z.best)b[id]=Math.max(b[id]||0,z.best[c][id]||0);p.trust=Math.min(100,p.trust+R.share[0]);for(const a of ALL)if(p.on[a])p.woo.push([a,Y()+R.share[1],R.share[2]])}
    if(c===0&&!auto())z.open=null;flag();on("prize",{id,c,way});return true;
  }
  // ---------- the contests at a machine (machine.js): a machine stands ready for some years while the clock runs on. The player goes there, or sends the engineers, who go by themselves when the years are over. Without machine.js there are none
  const runs=(c,id)=>MC.of(id)[2].some(n=>now().mole.has(K[n],c)>1e-9);                   // does this company have a station of this kind?
  function machines(T0){
    const z=Z.mach;if(!MC)return;if(z.open){if(!z.open.done&&T0>=(auto()?z.open.y+MC.OPEN/2:z.open.till))craft();return}if(z.i>=MC.YEARS.length||MC.YEARS[z.i]>T0)return;
    const y=MC.YEARS[z.i],id=MC.IDS[z.i++];if(T0>y+MC.OPEN/2||id==="pile"&&WORLDS[Z.S.world||0].id==="noatom")return;z.open={id,y,till:y+MC.OPEN,u:CO.map(()=>[rnd(),rnd()])};on("machine",{id});
  }
  // all four have worked at the machine. top: what the player has reached, as a part of the best possible; without it the engineers went
  const rivals=()=>{const q=Z.mach.open;return q&&!q.done?MC.hands(api,q,SKILL()):null};
  function craft(top){
    const z=Z.mach,q=z.open,R=RULE.race;if(!q||q.done)return null;const r=rivals(),id=q.id;if(top>=0)r[0]=Math.round(1e4*clamp(top,0,1.05))/1e4;const x=MC.result(r),two=[x.win,x.tie].filter(c=>c>=0);
    for(const c of CO)z.plans[c][id]=MC.stars(id,r[c]);for(const c of two){Z.co[c].points+=R.point;(Z.co[c].made=Z.co[c].made||[]).push([Math.floor(Y()),id])}
    z.log[id]={y:Math.floor(Y()),r,win:x.win,tie:x.tie,own:top>=0?1:0};z.won[id]={c:two,way:{}};q.done=1;q.ask=two.includes(0)&&!auto();flag();on("made",{id,x});for(const c of two)if(c||auto())patent(c,CT?CT.wish(api,c):"keep");if(!q.ask)z.open=null;return x;
  }
  // the winner decides what happens with the patent: kept, the own plans save more; sold or given away, the others get as many plans as the winner
  function patent(c,way){
    const z=Z.mach,R=RULE.race,q=z.open;if(!q||!q.done||!["keep","sell","share"].includes(way)||!z.won[q.id].c.includes(c)||z.won[q.id].way[c])return false;const p=Z.co[c],id=q.id;z.won[id].way[c]=way;
    if(way!=="keep")for(const b of z.plans)b[id]=Math.max(b[id]||0,z.plans[c][id]||0);if(way==="sell")z.pat.push({id,c,till:Y()+R.sell[0]});else if(way==="share"){p.trust=Math.min(100,p.trust+R.share[0]);for(const a of ALL)if(p.on[a])p.woo.push([a,Y()+R.share[1],R.share[2]])}
    if(c===0&&!auto())z.open=null;flag();on("patent",{id,c,way});return true;
  }
  // ---------- the hardest week (week.js): in the last winter of an age the clock stops until the player has brought the company through it. Without week.js there is none
  function weeks(T0){const z=Z.week;if(!WK||z.open||z.i>=WK.YEARS.length||WK.YEARS[z.i]-.9>T0)return;const y=WK.YEARS[z.i++];if(T0>=y)return;z.open={y};flag();on("week",{y});if(auto())survive(WK.whole(api,y,SKILL()))}
  // S: a week of week.js in which all steps are done
  function survive(S){const z=Z.week;if(!z.open||S.i<WK.STEPS)return null;const x=WK.settle(api,S);z.log[x.y]=x;z.open=null;flag();on("weekend",x);return x}
  // ---------- the storm floods (flood.js): on their day the clock stops until the storm is over. Without flood.js the one of 1872 is a moment of history like the others
  function storms(T0){const z=Z.flood;if(!FL||z.open||z.i>=FL.DAYS.length||FL.DAYS[z.i][1]>T0)return;const[id,y]=FL.DAYS[z.i++];if(y<T0-2)return;z.open={id,y:Math.floor(y)};flag();on("flood",{id});if(auto())calmed(FL.whole(api,id,SKILL()))}
  // F: a storm of flood.js that is over
  function calmed(F){const z=Z.flood;if(!z.open||!F.over)return null;const x=FL.settle(api,F);x.y=z.open.y;z.log[x.id]=x;z.open=null;flag();on("calm",x);return x}
  // what is in work in these towns waits for x years. Answers how many works of each company
  function halt(H,x){const n=[0,0,0,0];for(const p of Z.co)for(const w of p.crews)if(w.state==="work"&&H.includes(w.at)){w.t1+=x;n[p.c]++;const r=Z.run.find(r=>r.job===w.job);if(r&&r.tick<TICKS)r.tick=Math.min(TICKS,r.tick+Math.round(x*TICKS/10))}return n}
  // ---------- ten years are over
  function turn(){
    const said=CX.judge(api,start());if(said.length)on("judge",said);
    const t=T(),cr=AGES.includes(start()+10)?C.crowns(api):null;                           // the end of an age: the council looks at the last year of it
    const Q=planned();for(const x of Z.run)if(x.job.state==="work")x.tick=TICKS;const was=Z.S,s=E.step(was,Q);
    // who owns what was built: by the part of each job in what the engine built of a kind in a town
    const jobs={};for(const x of Z.run){const j=x.job;if(j.p.k==="n"){const q=(j.p.v*A+j.a)*N+t;(jobs[q]=jobs[q]||[]).push(j)}}for(const q in jobs){const all=s.built[q]-was.built[q],w=sum(jobs[q].map(j=>j.gw));for(const j of jobs[q])Z.own[j.c][q]+=all*Math.min(1,j.gw/Math.max(1e-12,w))}
    Z.S=s;const left=Z.run.filter(x=>x.job.state==="work").map(x=>x.job);on("turn",{was,S:s,end:s.t>=N});if(s.t>=N){Z.y=0;if(Z.game)first();if(cr)on("crowns",cr);on("end",{});return}
    const y=Z.y;open();Z.y=0;for(const j of left)j.booked=true;
    for(const p of Z.co){p.knows=p.knows.filter(i=>s.t<TECH[i][2]);if(p.lib.i>=0&&s.t>=TECH[p.lib.i][2]){on("common",{i:p.lib.i,c:p.c});p.lib={i:-1,p:0}}for(const od of p.orders)for(const j of od.jobs.slice())if(j.state==="wait"){const m=may1(j);if(!m.ok&&m.why!=="money"&&m.why!=="know")drop(j);else if(m.cost)j.cost=m.cost}send(p.c)}
    council(cr);
  }
  // ---------- the council: the clock stops until the player has given an answer to the law and has taken a plan. In a game that runs by itself the computer answers for everybody
  const lawOf=y=>C.LAW[y]==="atom"&&WORLDS[Z.S.world||0].id==="noatom"?undefined:C.LAW[y];           // where reactors cannot be built nobody votes about them
  function council(cr){
    const y=start(),g=Z.game;if(g&&!g.on&&y>=g.from){cr=null;clean()}
    const id=lawOf(y);C.open(Z);for(const p of Z.co)staff(p);Z.wait={y,crowns:cr,law:id?C.ballot(api,id):null,voted:!id};if(cr)on("crowns",cr);
    if(g&&g.on&&y>=g.till&&!g.done){first();on("till",{y});return}
    call();
  }
  function call(){
    const w=Z.wait,id=w.law&&w.law.id;letter();on("council",w);
    if(auto()){if(id)ballot(C.says(id,w.law.think[0]));deal();if(Z.wait)pick(C.wish(api,0))}else if(!id)deal();
  }
  // ---------- the letters of the chest (chest.js): every ten years each company gives its word. The rivals do it at once, the clock waits for the player's
  function letter(){const z=Z.chest;if(o.chest===false||T()>=N||z.open>=0||z.now.some(w=>w))return;z.q=CX.three(api);for(const c of CO.slice(1).sort((a,b)=>Z.co[a].points-Z.co[b].points||rnd()-.5))CX.give(api,c,CX.wish(api,c));z.open=T();on("letter",{t:z.open});if(auto())word((o.word||CX.wish)(api,0))}
  function word(i){const z=Z.chest;if(z.open<0)return false;CX.give(api,0,i);z.open=-1;flag();on("word",{i});return true}
  const kept=(c,w)=>{if(w)on("kept",{c,w})};
  // the years before a short game are over: nobody has points yet, and the player leads
  function clean(){Z.game.on=1;hand(false);for(const p of Z.co){p.points=0;p.crowns=[];p.won=[];p.made=[];p.stat={built:0,earned:0}}}
  // the short game is over: the first star, if the player's company stands in front
  function first(){const g=Z.game;g.done=start();if(!Z.over&&GM.places(api)[0]===0)g.got[0]=g.done}
  // the player goes on after a short game: from here on it is a game until 2050
  function beyond(){const g=Z.game;if(!g||!g.done||!Z.wait||T()>=N)return false;Z.late=g.from;delete Z.game;call();return true}
  // the computer takes over the player's company, or gives it back. Moments of history that are open wait for whoever leads now
  function hand(x){Z.self=x?1:0;if(x&&Z.chest.open>=0)word(CX.wish(api,0));if(x&&Z.mach.open&&!Z.mach.open.done)craft();const w=RULE.moment.wait[Z.level]*.6;for(const m of Z.mom.open)m.at[0]=x&&Z.co[0].on[m.a]?Y()+w:0}
  function ballot(o0){const w=Z.wait;if(!w||w.voted)return null;w.voted=true;const r=C.vote(api,w.law,CO.map(c=>c?C.says(w.law.id,w.law.think[c]):o0));w.result=r.o;w.votes=r.W;on("law",{id:w.law.id,o:r.o,W:r.W});if(!auto())deal();return r}
  // the companies take their plans one after the other; at the player's turn the round waits
  function deal(){let c;while((c=C.next(Z))>=0){if(c===0)return;C.take(Z,c,C.wish(api,c));on("deal",{c,k:Z.co[c].deal})}for(const p of Z.co)staff(p);Z.wait=null;flag();on("go",{y:start()})}
  function pick(k){const w=Z.wait;if(!w||!w.voted||C.next(Z)!==0||!C.take(Z,0,k))return false;on("deal",{c:0,k});deal();return true}
  // ---------- the clock: d years go by
  function tick(d){
    while(d>1e-9&&T()<N&&!Z.wait&&!Z.chem.open&&!Z.week.open&&!Z.flood.open&&Z.chest.open<0&&!(Z.mach.open&&Z.mach.open.done)){
      const e=Math.min(d,.05,10-Z.y,Math.floor(Z.y+1e-9)+1-Z.y);d-=e;Z.y+=e;const T0=Y();moments(T0);contests(T0);machines(T0);weeks(T0);storms(T0);
      for(const p of Z.co){if(p.lib.i>=0){p.lib.p+=e/learn(p.c);if(p.lib.p>=1)learnt(p)}let more=false;for(const w of p.crews){if(w.state==="go"&&T0>=w.t1-1e-9)begin(w);else if(w.state==="work"&&T0>=w.t1-1e-9){if(w.job.booked){const j=w.job;w.job=null;w.state="idle";j.state="done";did(j);on("done",{j,w});j.o.done++;tidy(p)}else finish(w);more=true}}if(more||p.orders.length&&p.crews.some(w=>w.state==="idle"))send(p.c)}
      if(Math.abs(Z.y-Math.round(Z.y))<1e-9){Z.y=Math.round(Z.y);annual();if(o.minds)for(const c of CO)o.minds(api,c)}
      if(Z.y>=10-1e-9)turn();
    }
  }
  if(o.save){Z=thaw(o.save);if(!Z.mom){Z.mom={i:ROW.findIndex(k=>MOMENTS[k].y>=Y()),open:[],got:[]};if(Z.mom.i<0)Z.mom.i=ROW.length}if(!Z.chem){const n=CT?CT.YEARS.findIndex(y=>y+.5>=Y()):0;Z.chem=CHEM(n<0?99:n)}if(!Z.mach){const n=MC?MC.YEARS.findIndex(y=>y+MC.OPEN/2>=Y()):0;Z.mach=MACH(n<0?99:n)}if(!Z.week)Z.week={i:(WK?WK.YEARS:[]).filter(y=>y-.9<Y()).length,open:null,log:{}};if(!Z.flood)Z.flood={i:(FL?FL.DAYS:[]).filter(d=>d[1]<Y()).length,open:null,log:{}};if(!Z.chest)Z.chest=CX.chest();if(!Z.lim)Z.lim=[3,2.9,2.8][Z.level];if(!Z.lots)Z.lots=Z.dist.map((d,a)=>{const w=CO.filter(c=>Z.made[c][a]>0);return d.flatMap((n,v)=>Array(n).fill(0).map(()=>[v,w.length===1?w[0]:-1]))});flag()}else fresh();      // a game of the first edition of these rules keeps its limit; lots: the housing, schools and parks of each town in the order in which they were built, and by whom (only the map reads it)
  // save(): the running game counts its year again too, so that both go on alike
  const api={tick,beyond,hand,word,craft,patent,rivals,runs,plans,deft,aim:o.aim!==false,get early(){return!!(Z.game&&!Z.game.on)},get self(){return!!Z.self},save(){flag();return freeze(Z)},hire,hirePrice,extra:c=>extra(Z.co[c]),vote:ballot,pick,get wait(){return Z.wait},crewsOf,may,order,drop,study,choices,learn,lift,visit,settle,prize,survive,calmed,halt,seat,skill:SKILL,likes,ahead,free,leads,count,credit,helped,now,tried,bare,know:c=>know(Z.co[c]),sizeOf,room,intro,took,wires,send,rnd,cancel:(c,id)=>{const od=Z.co[c].orders.find(x=>x.id===id);if(od)for(const j of od.jobs.slice())drop(j)},
    get Z(){return Z},get S(){return Z.S},get year(){return Y()},get t(){return T()},get co(){return Z.co},get lead(){return Z.lead},get share(){return Z.share},get deg(){return Z.deg||Z.S.deg},people,near,flag,price:(c,v)=>{Z.co[c].price=clamp(v,-RULE.steps,RULE.steps)}};
  if(!o.save)letter();
  return api;
}
/* made by a program from /assets/js/game/four/live.js, sha256 e022b48db3c6042c */
