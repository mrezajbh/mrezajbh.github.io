// The game by the clock: the years run, money flows in, and crews of builders carry out what is ordered. The way of playing follows the real-time strategy game "Rise of Nations"
// (Big Huge Games, 2003): start with one town, widen the border, send the builders, learn in the library, enter new ages. The energy, the money and the gases are still those of engine.js:
// at the end of every ten years the orders that were carried out are one plan for the engine, with the time at which each thing stood (P.at). What follows here is a rule of the game, not a number from a source:
//  network: one starts with a few towns. The other towns live as the real Denmark did (policy.js) until they join. How many can join depends on the age.
//  crews:   every town of the network has a crew, and every landmark brings one more. A crew does one thing at a time.
//  money:   what the law of the 11% leaves after the running costs flows into the treasury year by year; each town of the network pays by the number of its people. What is left after ten years stays with the people.
//  order:   work that a town needs to keep up with its time comes first, then the orders one after the other.
//  habit:   crews that have no orders look for work by themselves, like the citizens of that game: where a town of the network would lack something, they mend it in the cheapest or in the cleanest way that
//           the time knows and the treasury can pay (habit 1 and 2; 0 = they rest).
//  behind:  towns that live behind their time take two steps in ten years: at the turn as many as a part of the income pays for (REACH), the most backward ones first, and at the end of the ten years
//           as many more as the rest of the treasury pays for, where the energy of the town carries it.
//  land:    each town has one treasure (land.js): a crew opens it in two years, and then one kind of work takes a year less in the whole network, or the crews travel faster, or money comes earlier.
//  gifts:   at each new age the player takes one of three gifts of the council: one more crew, the money of one more year at the start of every ten years, or a library that is a year faster.
//  team:    where a person of the player's team stands (team.js, help), every work that begins there takes one year less. What the team brings from a real event is learning (boost), money of the
//           coming years at once (advance), or thankful people, who one day finish everything that is in work (rush).
//  library: one pioneer technology in ten years (engine.js). The more towns, the faster it is learnt. When nobody chooses, the scholars learn what the real Denmark learnt early: railways, power, cables.
//  worlds:  in the world "learning by doing" a price falls with everything that is built or ordered before; in the world "the speed limit" wind and sun wait when they would be faster than the fastest country
//           ever was: at each moment of the ten years no more can stand than that speed allows, and a large order becomes several pieces of work.
// No page here: the module runs in tests as it does in the browser.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as H from "./policy.js";
import {encodeTurn,HANDS} from "./code.js";
import {LAND,helps,HARBOUR,SOUND} from "./land.js";
const {A,NK,N,KINDS,TECH,TI,SETS,TICKS,LATER}=E,K=H.K,ALL=[...Array(A).keys()];
export const TOWNS=[5,9,13,13,13,13,13],START=3;                             // how many towns the network can have in each age; with how many it begins
const LONG={coal:3,oilst:3,gasst:3,woodst:3,h2st:3,sea:3,abroad:3,electro:3,soec:3,efuel:3,ammonia:3,capture:3,dac:3,char:3,arc:3,pyro:3,split:3,nuclear:5};
export const years=p=>p.k==="n"?LONG[KINDS[p.v]]||2:2;                         // how long a crew needs, before a treasure of the land helps
export const learn=n=>8-5*(n-1)/(A-1);                                       // years for one technology with n towns
const KM=[250,500,800];export const far=(a,b)=>Math.hypot((G.areas[a].lon-G.areas[b].lon)*62.2,(G.areas[a].lat-G.areas[b].lat)*111.2);   // kilometres a year on the road: by cart, by train, by lorry; a degree at 56 degrees north
export const near=a=>[...new Set(G.links.filter(l=>l[0]===a||l[1]===a).map(l=>l[0]===a?l[1]:l[0]))].sort((x,y)=>far(a,x)-far(a,y));
export const joinedAt=home=>{const o=[home];for(const b of near(home)){if(o.length>=START)break;o.push(b)}for(const b of[...ALL].sort((x,y)=>far(home,x)-far(home,y)))if(o.length<START&&!o.includes(b))o.push(b);return o};
export const copyP=P=>({...P,h:P.h.slice(),w:P.w.slice(),r:P.r.slice(),i:P.i.slice(),d:P.d.slice(),f:P.f.slice(),link:P.link.slice(),n:P.n.slice(),...(P.crew?{crew:P.crew.slice()}:{}),...(P.at?{at:P.at.slice()}:{})});

export const REST=.4,REACH=.3;                                               // years after which an idle crew looks for work; the most that the towns behind their time get of the income
const HELP={heat:"h",boil:"w",work:"w",travel:"r"},POWERS=["coal","oilst","gasst","woodst","turbine","wind","sea"].map(n=>K[n]);

export function createLive({S,home=8,towns=null,marks=0,library=null,ahead=0,waiting=[],land=[],gifts=null,habit=1,age=()=>0,help=()=>false,productivity=()=>1,checkpoint=null,on=()=>{}}){
  let mine=false,s=S,y=0,base,P,Pn,nowS=null,allS=null,sigma=0,own=0,inv0=0,invOf="",baseN=0,pio=-1,hold=-1,n=0,stale=true,seek=null,rev=0,quiet=0;const tried=new Map;
  const has=new Uint8Array(A),given={money:0,school:0,...gifts};for(const a of land)has[a]=1;      // has: the treasures that are open; given: the gifts of the council
  // Local productivity applies when work begins. Keep the one-year minimum of the replay rules (code.js, WORKS).
  const took=(p,a=-1)=>{
    const time=Math.max(1,years(p)-(ALL.some(b=>has[b]&&helps(b,p,KINDS))?1:0)-(a>=0&&help(a)?1:0));
    const rate=a>=0&&p.k!=="join"?productivity(a,p):1;
    return Number.isFinite(rate)&&rate>0?Math.max(1,time/rate):time;
  };
  let later=ahead,used=0;const study1=n=>Math.max(2,learn(n)-given.school),early=()=>Math.min(.9,.1*given.money+(has[SOUND]?.2:0));
  const joined=new Uint8Array(A),crews=[],orders=[];let run=[];             // run: what stands or is being built in these ten years [{job, tick}]
  for(const a of towns||(s.t>0&&!towns?ALL:joinedAt(home)))joined[a]=1;
  const count=()=>joined.reduce((c,x)=>c+x,0),start=()=>1850+10*s.t,Y=()=>start()+y,hire=a=>crews.push({id:crews.length,at:a,job:null,from:a,to:a,t0:0,t1:0,state:"idle"});
  // a crew more finds its home in the town that has the fewest, and of these in the one with the most people
  const seat=()=>ALL.filter(a=>joined[a]).map(a=>[crews.filter(c=>c.at===a).length,-E.PEOPLE[a][s.t],a]).sort((p,q)=>p[0]-q[0]||p[1]-q[1])[0][2];
  for(const a of ALL)if(joined[a])hire(a);for(let i=0;i<marks&&crews.length<HANDS;i++)hire(seat());
  const lib={i:library?library.i:-1,p:library?library.p:0,more:library&&library.more||0};
  // ---------- the plan of these ten years: what the towns outside the network do as in reality, and what the crews have made
  function open(){
    baseN++;base=E.plan(s);base.at=E.times();if(ALL.some(a=>!joined[a])){const R=H.history(s);for(const a of ALL)if(!joined[a]){for(const k of["h","w","r","i","f","d"])base[k][a]=R[k][a];for(let k=0;k<NK;k++)base.n[k*A+a]=R.n[k*A+a]}G.links.forEach((l,i)=>{if(R.link[i]&&!(joined[l[0]]&&joined[l[1]]))base.link[i]=1})}
    const p=E.PEOPLE.map(x=>x[s.t]),c=p.reduce((x,z)=>x+z,0);own=ALL.reduce((x,a)=>x+(joined[a]?p[a]:0),0)/c;run=[];sigma=own*Math.min(.9,early()+later);used=later;later=0;y=0;pio=-1;mine=false;tried.clear();seek=null;quiet=0;
  }
  function put(Q,j,tick){                                                  // one piece of work into a plan
    const p=j.p;if(p.k==="join"||p.k==="land")return;if(p.k==="link"){Q.link[j.i]=1;return}
    if(p.k==="n"){const q=p.v*A+j.a,old=Math.max(0,Q.n[q]),t0=Q.at[q];Q.n[q]=old+j.n;if(tick!==LATER)Q.at[q]=old&&t0!==LATER?Math.round((t0*old+tick*j.n)/(old+j.n)):tick;return}
    Q[p.k][j.a]=p.v;Q.at[(NK+SETS.indexOf(p.k))*A+j.a]=tick;
  }
  const cost=R=>R.cost.build+(R.cost.insulation||0);
  // the plan with what stands or is being built (Pn), and with all orders (P). What they lead to is worked out only when somebody asks: one step of the engine for each
  function reckon(){
    stale=false;rev++;nowS=allS=null;Pn=copyP(base);Pn.pio=pio;for(const x of run)put(Pn,x.job,x.tick);P=Pn;
    for(const o of orders)for(const j of o.jobs)if(!j.booked&&(j.state==="wait"||j.state==="go")){if(P===Pn)P=copyP(Pn);put(P,j,LATER)}
  }
  const look=()=>{if(stale)reckon()},now=()=>{look();return nowS=nowS||E.step(s,Pn)},all=()=>{look();return allS=allS||(P===Pn?now():E.step(s,P))};
  // what the towns outside the network build in these ten years
  const others=()=>{const key=baseN+" "+pio;if(invOf!==key){invOf=key;const Q=copyP(base);Q.pio=pio;inv0=base.n.some(x=>x>0)||ALL.some(a=>base.i[a]>s.i[a])?cost(E.step(s,Q).last):0}return inv0};
  const free=()=>{const R=now().last;return Math.max(0,R.purse-(R.ask-cost(R))-others())};                       // what the towns could spend on new things in these ten years
  const spent=()=>cost(now().last)-others(),money=()=>sigma*free()-spent();
  // ---------- orders
  // f changes a copy of the plan; what is different afterwards becomes work for the crews. Gives the order, or null when there was nothing to do
  function change(f,p=null,first=false){
    look();const Q=copyP(P);f(Q);const jobs=[],t=s.t;
    if(Q.pio>=0&&Q.pio!==P.pio)study(Q.pio);
    for(const a of ALL)if(joined[a]&&Q.d[a]!==P.d[a]){base.d[a]=Q.d[a];baseN++;stale=true}
    for(const k of SETS)for(const a of ALL)if(joined[a]&&Q[k][a]!==P[k][a])jobs.push({p:{id:k+Q[k][a],k,v:Q[k][a]},a});
    Q.link.forEach((x,i)=>{if(x&&!P.link[i]&&joined[G.links[i][0]]&&joined[G.links[i][1]])jobs.push({p:{id:"link",k:"link",v:0},a:G.links[i][0],b:G.links[i][1],i})});
    for(let k=0;k<NK;k++)for(const a of ALL){const x=Q.n[k*A+a]-P.n[k*A+a];if(!joined[a]||!x)continue;if(x>0&&Q.n[k*A+a]>0)jobs.push({p:{id:"k"+k,k:"n",v:k},a,n:Q.n[k*A+a]-Math.max(0,P.n[k*A+a]),gw:(Q.n[k*A+a]-Math.max(0,P.n[k*A+a]))*E.unitOf(k,a,t)});else if(Q.n[k*A+a]<0){base.n[k*A+a]=Q.n[k*A+a];baseN++;stale=true}}
    if(!jobs.length){if(stale)reckon();return null}return enlist(jobs,p,first);
  }
  function enlist(jobs,p,first){
    jobs=jobs.flatMap(parts);const o={id:++n,p:p||jobs[0].p,jobs,done:0,at:Y()};for(const j of jobs){j.o=o;j.id=++n;j.state="wait";j.years=took(j.p,j.a);price(j)}
    // a new choice for a town takes the place of an older one that has not begun
    for(const j of jobs)if(SETS.includes(j.p.k))for(const q of orders)for(const x of q.jobs.slice())if(x.state==="wait"&&x.p.k===j.p.k&&x.a===j.a)drop(x);
    first?orders.unshift(o):orders.push(o);tidy();stale=true;reckon();quiet=0;send();return o;
  }
  function price(j){const t=s.t;if(j.p.k==="n"){j.n=Math.max(1,Math.round(j.gw/E.unitOf(j.p.v,j.a,t)));j.cost=E.price(j.p.v,t,j.n*E.unitOf(j.p.v,j.a,t),j.a,s,Pn&&Pn.n)}else if(j.p.k==="i"){const Q=E.plan(s),R0=E.step(s,Q).last.cost.insulation;Q.i[j.a]=j.p.v;j.cost=E.step(s,Q).last.cost.insulation-R0}else j.cost=0}
  // the speed limit: how much of wind (or sun) these ten years allow, TWh a year, how much of it stands, is being built or is on its way, and whether one more piece of work would be too fast
  const pace=k=>{const all=E.quick(s),v=E.speeds(k);if(!all)return null;const Q=Pn.n.slice();for(const c of crews)if(c.state==="go"&&c.job.p.k==="n")Q[c.job.p.v*A+c.job.a]=Math.max(0,Q[c.job.p.v*A+c.job.a])+c.job.n;return{most:all[v],used:all[v]-E.quick(s,Q)[v],new:all.all[v]}};
  const energy=j=>j.n*E.unitOf(j.p.v,j.a,s.t)*E.gives(j.p.v,j.a,s.t),fast=j=>{const o=j.p.k==="n"&&E.FAST.includes(j.p.v)?pace(j.p.v):null;return!!o&&o.used+energy(j)>o.most*Math.min(1,(y+took(j.p,j.a))/10)+1e-6};
  const parts=j=>{const all=j.p.k==="n"&&E.FAST.includes(j.p.v)?E.quick(s):null;if(!all||j.n<2)return[j];const m=Math.min(j.n,Math.ceil(energy(j)/Math.max(1e-6,.2*all[E.speeds(j.p.v)])));return Array.from({length:m},(_,i)=>{const n=Math.floor((i+1)*j.n/m)-Math.floor(i*j.n/m);return{...j,p:{...j.p},n,gw:j.gw*n/j.n}})};
  const room=()=>TOWNS[Math.min(TOWNS.length-1,age(s.t,now().last.known))]-count()-orders.reduce((c,o)=>c+(o.p.k==="join"?o.jobs.length:0),0);
  const canJoin=a=>!joined[a]&&!orders.some(o=>o.p.k==="join"&&o.jobs.some(j=>j.a===a))&&near(a).some(b=>joined[b]);
  function join(a){if(!canJoin(a)||room()<=0)return null;return enlist([{p:{id:"join",k:"join",v:0},a}],null,true)}
  // the treasure of a town: a crew opens it. No money, only time
  const canDig=a=>!!joined[a]&&!has[a]&&!orders.some(o=>o.p.k==="land"&&o.jobs.some(j=>j.a===a)),dig=a=>canDig(a)?enlist([{p:{id:"land"+a,k:"land",v:a},a}],null,true):null;
  function gift(k){if(k==="crew"){if(crews.length<HANDS)hire(seat());send()}else given[k]++;stale=true}
  function drop(j){                                                        // work that has not begun is taken off the list; what is begun is finished
    if(j.state!=="wait"&&j.state!=="go")return false;for(const c of crews)if(c.job===j){c.job=null;c.state="idle";c.at=c.to}j.o.jobs.splice(j.o.jobs.indexOf(j),1);stale=true;return true;
  }
  function cancel(id){const o=orders.find(x=>x.id===id);if(!o)return false;for(const j of o.jobs.slice())drop(j);tidy();reckon();send();return true}
  function raise(id){const i=orders.findIndex(x=>x.id===id);if(i<1)return false;orders.unshift(orders.splice(i,1)[0]);send();return true}
  const tidy=()=>{for(let i=orders.length-1;i>=0;i--)if(!orders[i].jobs.length||orders[i].jobs.every(j=>j.state==="done"))orders.splice(i,1)};
  // ---------- the library
  // what the scholars can learn: what somebody in the world has already, and, for the ten years after these, what comes then. One technology can be used in these ten years, one waits for the next
  const choices=(soon=true)=>[...new Set([...(pio<0||hold<0?E.pioneers(s,s.t):[]),...(soon&&hold<0&&s.t+1<N?E.pioneers(s,s.t+1):[])])].filter(i=>i!==pio&&i!==hold);
  const own0=()=>{const i=H.PIONEER[s.t];if(lib.i<0&&pio<0&&i!==undefined&&choices().includes(TI[i])){lib.i=TI[i];lib.p=lib.more||0;lib.more=0;lib.auto=true}};
  function study(i){if(i<0){lib.i=-1;lib.p=0;return true}if(!choices().includes(i))return false;if(lib.i!==i){lib.i=i;lib.p=lib.more||0;lib.more=0}lib.auto=false;return true}
  // the library gets ahead by x of a technology: of the one that it learns, or of the next one
  function boost(x){if(lib.i>=0)lib.p+=x;else lib.more=Math.min(.9,(lib.more||0)+x)}
  // the money of n of the coming years comes at once. What these ten years no longer have waits for the next ones
  function advance(n){const x=n*own/10,k=Math.max(0,Math.min(x,own-sigma));sigma+=k;later=Math.min(.5,later+(own>0?(x-k)/own:0));send()}
  // everything that is in work is ready at once. Gives the number of works
  function rush(){const T=Y(),tick=Math.max(1,Math.min(TICKS,Math.round((T-start())*TICKS/10)));let n=0;for(const c of crews)if(c.state==="work"){c.t1=T;const x=run.find(x=>x.job===c.job);if(x)x.tick=Math.min(x.tick,tick);n++}if(n)stale=true;return n}
  // a storm flood (play.js): what is in work in the towns of the list waits for x years. Gives the number of works
  function halt(towns,x){let n=0;for(const c of crews)if(c.state==="work"&&towns.includes(c.at)){c.t1+=x;if(c.job){c.job.t1=c.t1;const r=run.find(r=>r.job===c.job);if(r&&r.tick<TICKS)r.tick=Math.min(TICKS,r.tick+Math.round(x*TICKS/10))}n++}if(n)stale=true;return n}
  function learnt(){
    const i=lib.i;lib.i=-1;lib.p=0;if(pio<0&&s.t>=TECH[i][1]){pio=i;stale=true;reckon();on("known",{i})}else{hold=i;on("held",{i})}
  }
  // ---------- crews: each takes the nearest work of the first order that has some
  const speed=(a,b)=>{const r=Math.min(s.r[a],s.r[b]);return KM[r>=2?2:r]*(has[HARBOUR]?2:1)};
  // what a piece of work needs and nobody knows yet: it waits until the library has learnt it
  const lacking=j=>{const p=j.p,know=now().last.known;return(p.k==="n"?E.NEEDOF(p.v,j.a):p.k==="link"?[TI.power]:SETS.includes(p.k)?E.REQ[p.k][p.v]:[]).filter(i=>!know[i])};
  // does this work mend what its town would lack with what is begun so far?
  const MAKES=new Set([...POWERS,K.h2st,K.nuclear,K.abroad]);
  function urgent(j){const a=j.a,p=j.p,dark=x=>x&&x.peak>1e-7;if(p.k==="join")return true;if(p.k==="n"&&MAKES.has(p.v))return dark(now().last.grid.find(x=>x.L.includes(a)));const r=now().last.area[a];if(!(r.asked>r.from+.01&&r.to<r.asked-.05))return false;return HELP[r.stop]===p.k||r.stop==="work"&&p.k==="n"&&p.v===K.windmill}
  function send(){
    look();let idle=crews.filter(c=>c.state==="idle");if(G.learn)for(const o of orders)for(const j of o.jobs)if(j.state==="wait")price(j);if(!idle.length)return;let m=money()-crews.reduce((c,x)=>c+(x.state==="go"||x.state==="wait"?x.job.cost:0),0),blocked=false;const most=free()*(1-y/10)*own+m,T=Y();
    const give=L=>{L=L.filter(j=>{const x=lacking(j);j.dumb=x.length?x[0]:-1;return!x.length});while(L.length&&idle.length){
      let best=null;for(const j of L)for(const c of idle){const d=far(c.at,j.a);if(!best||d<best.d)best={j,c,d}}
      const{j,c,d}=best;L.splice(L.indexOf(j),1);j.fast=fast(j);if(j.fast)continue;j.dear=j.cost>most+1e-9;if(j.cost>0&&(blocked||j.cost>m)){if(!j.dear)blocked=true;j.poor=true;continue}j.poor=false;m-=j.cost;
      j.state="go";c.job=j;c.state="go";c.from=c.at;c.to=j.a;c.t0=T;c.t1=T+(d<1?0:.12+d/speed(c.at,j.a));idle=idle.filter(x=>x!==c);
    }};
    give(orders.flatMap(o=>o.jobs.filter(j=>j.state==="wait"&&urgent(j))));for(const o of orders){if(!idle.length)break;give(o.jobs.filter(j=>j.state==="wait"))}
  }
  function begin(c){
    const j=c.job,T=Y();if(j.cost>0&&j.cost>money()+1e-6){c.state="wait";return}c.state="work";c.at=j.a;c.t0=T;j.years=took(j.p,j.a);c.t1=T+j.years;j.state="work";j.t0=T;j.t1=c.t1;j.crew=c.id;
    if(j.p.k!=="join"&&j.p.k!=="land"){run.push({job:j,tick:Math.min(TICKS,Math.round((c.t1-start())*TICKS/10))});stale=true;reckon()}on("begin",{j,c});
  }
  function finish(c){
    const j=c.job;c.job=null;c.state="idle";j.state="done";j.o.done++;if(j.b!==undefined)c.at=j.b;
    if(j.p.k==="join"){joined[j.a]=1;const p=E.PEOPLE.map(x=>x[s.t]),q=p.reduce((x,z)=>x+z,0);own+=p[j.a]/q;hire(j.a);stale=true;reckon();on("join",{a:j.a,c})}else if(j.p.k==="land"){has[j.a]=1;on("land",{a:j.a,c})}else on("done",{j,c});
    if(j.o.jobs.every(x=>x.state==="done"))on("order",{o:j.o});tidy();quiet=0;
  }
  // the work that was finished in these ten years; ahead: with everything that is in work or ordered
  const works=ahead=>[...run.filter(x=>ahead||x.job.state==="done").map(x=>x.job),...(ahead?orders.flatMap(o=>o.jobs.filter(j=>!j.booked&&(j.state==="wait"||j.state==="go"))):[])];
  // what stands today: the state and the work that was finished since
  function stand(ahead=false){
    const o={h:s.h.slice(),w:s.w.slice(),r:s.r.slice(),i:s.i.slice(),f:s.f.slice(),link:s.link.slice()},m=new Map;
    for(const j of works(ahead)){if(j.p.k==="join"||j.p.k==="land")continue;if(j.p.k==="link")o.link[j.i]=1;else if(j.p.k==="n"){const q=j.p.v*A+j.a;m.set(q,(m.get(q)||0)+j.n*E.unitOf(j.p.v,j.a,s.t))}else o[j.p.k][j.a]=j.p.v}
    return{...o,n:(k,a)=>m.get(k*A+a)||0};
  }
  // ---------- crews without orders look for work
  // the towns of the network that would lack something, with what is ordered: the worst first
  const lacks=()=>{look();return ALL.filter(a=>joined[a]).map(a=>({a,r:all().last.area[a]})).filter(({r})=>r.asked>r.from+.01&&r.to<r.asked-.05).map(({a,r})=>({a,kind:r.stop,lag:r.asked-r.to})).sort((x,y)=>y.lag-x.lag)};
  // the ways to mend a lack: another way to heat, work or travel, more windmills, or a power station of a kind that is known
  function ways(a,kind){
    const know=now().last.known,Q0=()=>copyP(P),L=[],k=HELP[kind],gap=Q=>{const G1=E.step(s,Q).last.grid.find(x=>x.L.includes(a));return G1&&G1.peak>1e-7?G1:null};
    const power=(Q,i)=>{const x=gap(Q);if(!x)return Q;const M=x.L.filter(b=>joined[b]),p=E.PEOPLE.map(q=>q[s.t]);H.add(Q,i,M,x.peak*2.04,s.t,p);return Q},can=i=>E.PNEED[i].every(j=>know[j])&&E.unitOf(i,a,s.t)>0;
    if(kind==="work"&&P.w[a]===0)L.push(()=>{const Q=Q0(),q=all().last.area[a].need,w=Math.min(q.work,E.MILL*E.PEOPLE[a][s.t])-q.mill;if(!(w>1e-9))return null;Q.n[K.windmill*A+a]+=Math.ceil(w/G.plant.windmill.flh*1000*2.002/E.unitOf(K.windmill,a,s.t));return Q});
    if(k)for(let v=0;v<E.REQ[k].length;v++)if(v!==P[k][a]&&!(k==="r"&&v<P.r[a])&&v!==0&&E.REQ[k][v].every(i=>know[i]))L.push(()=>{const Q=Q0();Q[k][a]=v;return Q},...(k==="w"&&v>=2||k==="h"&&(v===4||v===8)||k==="r"&&v>=3?POWERS.filter(can).slice(0,1).map(i=>()=>{const Q=Q0();Q[k][a]=v;return power(Q,i)}):[]));
    if(kind==="light"||all().last.grid.some(x=>x.L.includes(a)&&x.peak>1e-7))for(const i of POWERS)if(can(i))L.push(()=>{const Q=Q0();return gap(Q)?power(Q,i):null});
    return L;
  }
  // for the card of a town: the ways to mend what it lacks, with the work, the money, and what they do to the running costs and the gases of a year; each names what is new in it
  function mends(a){
    const x=lacks().find(x=>x.a===a);if(!x)return null;const R0=all().last,O=[];
    for(const f of ways(a,x.kind)){const Q=f();if(!Q)continue;const R=E.step(s,Q).last,r=R.area[a],won=x.lag-(r.asked-r.to);if(won<.4)continue;const what=[];
      for(const k of SETS)if(Q[k][a]!==P[k][a])what.push({id:k+Q[k][a]});for(let k=0;k<NK;k++){const gw=ALL.reduce((c,b)=>c+Math.max(0,Q.n[k*A+b]-Math.max(0,P.n[k*A+b]))*E.unitOf(k,b,s.t),0);if(gw>0)what.push({id:"k"+k,gw})}
      O.push({key:what.map(w=>w.id).join("+"),what,Q,won,ask:R.ask-R0.ask,net:R.co2.net-R0.co2.net,build:cost(R)-cost(R0)})}
    const top=Math.max(0,...O.map(o=>o.won)),L=O.filter(o=>o.won>=.8*top),seen=new Set;return{...x,list:L.sort((p,q)=>p.ask-q.ask).filter(o=>!seen.has(o.key)&&seen.add(o.key))};
  }
  const mend=(a,key)=>{const o=mends(a)?.list.find(o=>o.key===key);return o?change(P=>{for(const k of["h","w","r","i","f"])P[k].set(o.Q[k]);P.n.set(o.Q.n)},null,true):null};
  // the country as it stands today, for the map: what is finished, and the life of the towns between the last turn and the next
  let todayS=null,todayOf="";
  function today(){
    const D=run.filter(x=>x.job.state==="done"),key=[s.t,baseN,pio,D.length].join();if(key!==todayOf){todayOf=key;const Q=copyP(base);Q.pio=pio;for(const x of D)put(Q,x.job,x.tick);todayS=E.step(s,Q)}
    const e=now().clock;return{...todayS,clock:s.clock.map((c,a)=>c+(e[a]-c)*y/10)};
  }
  // a year as it is with what stands today, as if it had stood there in all of the ten years: for the aim of a mission (missions.js)
  const rates=[null,null],rateOf=["",""];
  function rate(ahead=false){const i=+ahead,W=works(ahead),key=[s.t,baseN,pio,W.length,ahead?rev:0].join();if(key!==rateOf[i]){rateOf[i]=key;const Q=copyP(base);Q.pio=pio;for(const j of W)put(Q,j,0);rates[i]=E.step(s,Q)}return rates[i]}
  // the country of a mission: as it stands today, or with everything that is ordered
  const view=ahead=>{look();const J=joined.slice();if(ahead)for(const o of orders)if(o.p.k==="join")for(const j of o.jobs)J[j.a]=1;return{S:s,joined:J,stand:()=>stand(ahead),rate:()=>rate(ahead)}};
  // looks at one way after another, one with each call, so that no picture of the page waits for it
  // A checkpoint can fall between two candidates. Only replay this town's earlier calculations, without ordering anything twice.
  let cursor=null;
  function*find(resume=null){
    if(resume&&resume.rev!==rev)return;
    const gaps=lacks();
    for(let i=resume?.i||0;i<gaps.length;i++){
      const x=gaps[i],key=x.a+x.kind,m=tried.get(key)||0;
      if(!resume){if(m>2)continue;tried.set(key,m+1)}
      const skip=resume?.checked||0,my=rev,R0=all().last,O=[];resume=null;cursor={rev,i,checked:0};
      for(const f of ways(x.a,x.kind)){const Q=f();if(Q){const R=E.step(s,Q).last,r=R.area[x.a],won=x.lag-(r.asked-r.to);if(won>.4)O.push({Q,won,ask:R.ask,co2:R.co2.net,build:cost(R)-cost(R0)})}if(++cursor.checked>=skip)yield;if(my!==rev)return}
      const best=Math.max(0,...O.map(o=>o.won)),have=money(),L=O.filter(o=>o.build<=have+1e-9&&o.won>=best*(habit===1?.8:.5)).sort((p,q)=>habit===1?p.ask-q.ask:p.co2-q.co2);
      if(L.length){const o=change(P=>{const Q=L[0].Q;for(const k of["h","w","r","i","f"])P[k].set(Q[k]);P.n.set(Q.n)},null,true);if(o){o.auto=true;return}}
    }
    quiet=Y()+1;                                                           // nothing to mend: look again in a year, or when something has changed
  }
  // the towns that live behind their time catch up, as far as a part of the income reaches
  const chase=()=>{stale=true;reckon();for(const a of ALL.filter(a=>s.clock[a]<Math.min(E.LAST,start())-.5).sort((a,b)=>s.clock[a]-s.clock[b])){base.d[a]=3;const R=E.step(s,base).last;if(R.cost.grow>REACH*R.purse){base.d[a]=1;break}}baseN++;stale=true};
  // ---------- ten years are over: what is built or being built is the plan of these years
  function turn(){
    for(const x of run)if(x.job.state==="work"){x.tick=TICKS;x.job.booked=true}stale=true;reckon();
    for(const a of ALL.filter(a=>s.clock[a]<Math.min(E.LAST,start())-.5&&base.d[a]===1).sort((a,b)=>s.clock[a]-s.clock[b])){const R=now().last;if(R.ask>.98*R.purse)break;base.d[a]=3;baseN++;stale=true;reckon();const Q=now().last;if(Q.ask>Q.purse||Q.area[a].to<R.area[a].to+1||Q.area.some((x,b)=>x.to<R.area[b].to-.05)){base.d[a]=1;baseN++;stale=true;reckon()}}
    // ten years without an order, a town or a technology of the player: the crews did it by themselves, and the text says so
    const was=s,plan=Pn,text=encodeTurn(s,plan,!mine&&run.every(x=>x.job.o.auto));s=E.step(s,plan);
    const left=Math.max(0,s.last.purse-s.last.ask);if(s.t>=N){y=10;on("turn",{was,plan,text,S:s,left,end:true});return}
    open();if(hold>=0){if(s.t<TECH[hold][2]){pio=hold}hold=-1}if(lib.i>=0&&s.t>=TECH[lib.i][2]){on("common",{i:lib.i});lib.i=-1;lib.p=0}
    chase();
    // what is still to do: with the prices of the new decade, and only what is still possible
    stale=true;reckon();for(const o of orders)for(const j of o.jobs.slice())if(j.state==="wait"||j.state==="go"){if(!fits(j))drop(j);else price(j)}tidy();stale=true;reckon();
    own0();on("turn",{was,plan,text,S:s,left,end:false});send();
  }
  function fits(j){
    const p=j.p;if(p.k==="join")return!joined[j.a];if(p.k==="land")return!has[j.a];if(p.k==="link")return!s.link[j.i];if(lacking(j).some(i=>i!==lib.i))return false;if(p.k==="i")return p.v>s.i[j.a];if(p.k!=="n")return s[p.k][j.a]!==p.v;
    const n=KINDS[p.v];return E.unitOf(p.v,j.a,s.t)>0&&(E.POT[j.a][n]===undefined||n==="windmill"||E.standing(s,p.v,j.a,s.t)<E.POT[j.a][n]-1e-9);
  }
  // ---------- the clock: d years go by
  function tick(d,looks=1){
    if(habit&&y<8.5&&!seek&&Y()>=quiet&&y>=REST&&(crews.some(c=>c.state==="idle"&&Y()-c.t1>=REST)||lacks().length)){cursor=null;seek=find()}for(let i=0;seek&&i<looks;i++)if(seek.next().done)seek=null;
    while(d>1e-9&&s.t<N){
      const e=Math.min(d,.05,10-y);d-=e;y+=e;sigma=Math.min(Math.max(sigma,own),sigma+own*e/10);
      if(lib.i>=0){lib.p+=e/study1(count());if(lib.p>=1)learnt()}const T=Y();let more=false;
      for(const c of crews){if(c.state==="go"&&T>=c.t1-1e-9||c.state==="wait")begin(c);else if(c.state==="work"&&T>=c.t1-1e-9){finish(c);more=true}}
      if(more||orders.some(o=>o.jobs.some(j=>j.state==="wait"))&&crews.some(c=>c.state==="idle"))send();
      if(y>=10-1e-9){turn();if(s.t>=N)return}
    }
  }
  // Local save only. The shareable game text still carries just the completed turns. S comes from replaying those turns.
  // A finished job leaves the queue but remains in run for the engine. Store each order once and rejoin the references by job id.
  const fields=["h","w","r","i","d","f","link","n"];
  function snapshot(){
    const allOrders=new Set([...orders,...run.map(x=>x.job.o)]);
    return{v:1,t:s.t,world:s.world,y,mine,sigma,own,n,baseN,rev,stale,pio,hold,later,used,habit,quiet,
      joined:[...joined],land:[...has],gifts:{...given},library:{...lib},tried:[...tried],search:seek?cursor?{...cursor}:{pending:true}:null,
      base:Object.fromEntries(fields.map(k=>[k,[...base[k]]])),
      active:orders.length,orders:[...allOrders].map(({p,jobs,...o})=>({...o,p:{...p},jobs:jobs.map(({o,p,...j})=>({...j,p:{...p}}))})),
      crews:crews.map(({job,...c})=>({...c,job:job?job.id:null})),run:run.map(({job,tick})=>[job.id,tick])};
  }
  function restore(x){
    if(!x||x.v!==1||x.t!==s.t||x.world!==s.world||s.t>=N)return false;
    const vector=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(Number.isInteger),town=a=>Number.isInteger(a)&&a>=0&&a<A;
    if(![x.y,x.sigma,x.own,x.later,x.used,x.quiet,x.library?.p,x.library?.more,x.gifts?.money,x.gifts?.school].every(Number.isFinite)||
      x.y<0||x.y>=10||![x.n,x.rev,x.baseN,x.active,x.library.i,x.pio,x.hold,x.habit].every(Number.isInteger)||
      !vector(x.joined,A)||!vector(x.land,A)||!x.joined.includes(1)||!Array.isArray(x.tried)||!x.tried.every(v=>Array.isArray(v)&&v.length===2)||
      !Array.isArray(x.orders)||x.active<0||x.active>x.orders.length||!Array.isArray(x.crews)||!x.crews.length||!Array.isArray(x.run))return false;
    const plan=E.plan(s),jobs=new Map,queue=[],workers=[],works=[];
    for(const k of fields){if(!vector(x.base?.[k],plan[k].length))return false;plan[k].set(x.base[k])}
    plan.at=E.times();
    for(const r of x.orders){
      if(!r?.p||!Array.isArray(r.jobs)||!r.jobs.length)return false;
      const o={...r,p:{...r.p},jobs:[]};queue.push(o);
      for(const j of r.jobs){
        if(!town(j?.a)||!j.p||!["n","link","land","join",...SETS].includes(j.p.k)||!Number.isInteger(j.id)||jobs.has(j.id))return false;
        const job={...j,p:{...j.p},o};jobs.set(j.id,job);o.jobs.push(job);
      }
    }
    for(const c of x.crews){
      if(!town(c?.at)||!town(c.from)||!town(c.to)||c.id!==workers.length||!Number.isFinite(c.t1)||
        (c.state==="idle"?c.job!==null:!jobs.has(c.job)))return false;
      workers.push({...c,job:jobs.get(c.job)||null});
    }
    for(const r of x.run){
      if(!vector(r,2)||!jobs.has(r[0]))return false;
      works.push({job:jobs.get(r[0]),tick:r[1]});
    }
    // Nothing above changes the game. A truncated or incompatible checkpoint can still use the ordinary save.
    base=plan;joined.set(x.joined);has.set(x.land);Object.assign(given,x.gifts);Object.assign(lib,x.library);
    orders.push(...queue.slice(0,x.active));crews.splice(0,crews.length,...workers);run=works;
    ({y,mine,sigma,own,n,baseN,pio,hold,later,used,habit,quiet}=x);for(const [k,v] of x.tried)tried.set(k,v);
    reckon();rev=x.rev;
    // Prime the iterator now, before a new order or gift can affect the search that was in progress.
    if(x.search?.pending)seek=find();
    else if(x.search){cursor={...x.search};seek=find(cursor);if(cursor.rev===rev)seek.next()}
    stale=x.stale;
    return true;
  }
  if(!restore(checkpoint)){
    open();if(library&&library.pio>=0)pio=library.pio;if(towns&&s.t)chase();reckon();own0();for(const w of waiting){const o=w.k==="land"?dig(w.a):change(Q=>{if(w.k==="n")Q.n[w.v*A+w.a]=Math.max(0,Q.n[w.v*A+w.a])+Math.max(1,Math.round(w.gw/E.unitOf(w.v,w.a,s.t)));else if(w.k==="link")Q.link[w.i]=1;else Q[w.k][w.a]=w.v});if(o&&w.auto)o.auto=true}
  }
  const his=f=>(...x)=>{const r=f(...x);if(r)mine=true;return r};             // what the player does
  return{tick,change(...x){look();const v=rev,o=change(...x);if(o||rev!==v)mine=true;return o},lacks,stand,get habit(){return habit},set habit(x){habit=x;quiet=0;seek=null},join:his(join),canJoin,room,cancel,raise,study:his(study),choices,canDig,dig:his(dig),gift,boost,advance,rush,halt,lacking,years:took,learn:study1,hire(){if(crews.length<HANDS)hire(seat());send()},mends,mend:his(mend),today,rate,view,
    get S(){return s},get y(){return y},get year(){return Y()},get P(){look();return P},get now(){return now()},get all(){return all()},get rev(){look();return rev},get joined(){return joined},get count(){return count()},get crews(){return crews},get orders(){return orders},
    pace,tag:(k,gw,a)=>{look();return E.price(k,s.t,gw,a,s,P.n)},get money(){return money()},get land(){return has},get gifts(){return given},get flow(){return sigma>=own?0:own*free()/10},get own(){return own},get library(){return{i:lib.i,p:lib.p,auto:!!lib.auto,left:lib.i<0?0:(1-lib.p)*study1(count()),pio,hold}},get works(){return run},
    checkpoint:snapshot,
    // what a game that was left needs to go on from the beginning of its decade
    save:()=>({towns:ALL.filter(a=>joined[a]),marks:crews.length-count(),land:ALL.filter(a=>has[a]),gifts:{...given},library:lib.i<0&&pio<0&&!lib.more?null:{i:lib.i,p:+lib.p.toFixed(2),pio,...(lib.more?{more:+lib.more.toFixed(2)}:{})},...(used+later?{ahead:+Math.min(.5,used+later).toFixed(3)}:{}),waiting:orders.flatMap(o=>o.jobs.filter(j=>j.state==="wait"&&j.p.k!=="join").map(j=>({k:j.p.k,v:j.p.v,a:j.a,...(j.gw?{gw:+j.gw.toPrecision(5)}:{}),...(j.i!==undefined?{i:j.i}:{}),...(o.auto?{auto:1}:{})})))})};
}
/* made by a program from /assets/js/game/live.js, sha256 48e16bfd405b9531 */
