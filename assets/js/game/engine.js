// The rules of the game "Mill to Molecule": Denmark from 1850 to 2050 in 20 decades. No chance anywhere: the same plan gives the same result.
// step(state, plan) plays one decade. All numbers come from data.js; what is a rule of the game and not a number from a source says so here ("Rule").
import {G} from "./data.js";

export const N=20,A=G.areas.length,YEAR=t=>1850+10*t;
export const KINDS=["watermill","windmill","turbine","coal","oilst","gasst","woodst","wind","sea","sun","biogas","battery","electro","efuel","ammonia","capture","dac","h2st","forest"];
const K={};KINDS.forEach((k,i)=>K[k]=i);
export const NK=KINDS.length;
// Technologies: [decade of the pioneers (first real use), decade in which everyone has it]. Rule: one pioneer technology a decade.
export const TECH=[["steam",0,1],["coal",0,1],["rail",0,2],["power",3,5],["wind",4,6],["electro",4,17],["cars",5,7],["ecar",14,17],["net",5,7],["etrain",3,8],["ammonia",7,17],["oil",7,10],["hp",8,13],["ins1",10,12],["gas",12,13],["sun",12,16],["biogas",12,14],["ins2",12,14],["sea",14,15],["ccs",14,18],["ins3",14,17],["h2st",15,18],["ework",15,17],["battery",16,17],["efuel",16,17],["dac",16,18],["elorry",16,18]];
export const TI={};TECH.forEach((x,i)=>TI[x[0]]=i);
// What a choice needs to be known first
export const HEAT=[["stove"],["coalstove","coal"],["oilburner","oil"],["gasboiler","gas"],["heatpump","hp","power"],["netcoal","net"],["netwood","net"],["netgas","net","gas"],["nethp","net","hp","power"]];
export const WORK=[["mills"],["steam","steam"],["motorcoal","power"],["motoroil","power","oil"],["motorgas","power","gas"],["motorwood","power"],["ework","power","ework"]];
export const TRAVEL=[["horse"],["steamtrain","rail"],["petrol","rail","cars"],["etrain","power","etrain","cars"],["ecar","power","etrain","ecar"],["alle","power","etrain","ecar","elorry"]];
export const INSUL=[["none"],["ins1","ins1"],["ins2","ins2"],["ins3","ins3"],["ins4","ins3"]];
const NEEDS={watermill:[],windmill:[],turbine:["power"],coal:["power"],oilst:["power","oil"],gasst:["power","gas"],woodst:["power"],wind:["power","wind"],sea:["power","wind","sea"],sun:["power","sun"],biogas:["biogas"],battery:["power","battery"],electro:["power","electro"],efuel:["power","electro","efuel"],ammonia:["power","electro","ammonia"],capture:["power","ccs"],dac:["power","dac"],h2st:["power","electro","h2st"],forest:[]};
export const PNEED=KINDS.map(k=>NEEDS[k].map(x=>TI[x]));
const req=L=>L.map(x=>x.slice(1).map(k=>TI[k])),HR=req(HEAT),WR=req(WORK),TR=req(TRAVEL),IR=req(INSUL);
export const REQ={h:HR,w:WR,r:TR,i:IR};

// ---------- straight lines between sourced points
const lin=(p,x)=>{if(x<=p[0][0])return p[0][1];const n=p.length;if(x>=p[n-1][0])return p[n-1][1];let i=1;while(p[i][0]<x)i++;const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])};
const NY=176,tab=p=>Float64Array.from({length:NY},(_,i)=>lin(p,1850+i)),at=(T,c)=>{const x=Math.min(174.999999,Math.max(0,c-1850)),i=x|0;return T[i]+(T[i+1]-T[i])*(x-i)};
const Q={};for(const k in G.need)Q[k]=tab(G.need[k]);const INCOME=tab(G.inc),INVEST=tab(G.inv),RAIL=tab(G.rail),AIR=tab(G.air);
export const income=c=>at(INCOME,c),need=(k,c)=>at(Q[k],c),invest=c=>at(INVEST,c)/100;
// Rule: people move in a straight line from the land's share of 1850 to the share of today
export const PEOPLE=G.areas.map(a=>Float64Array.from({length:N},(_,t)=>G.pop[t]*(a.s0+(a.s1-a.s0)*Math.min(1,(10*t+5)/175))));
export const LAW=.11;       // share of income a country can spend on energy and still grow (Fizaine and Court 2016)
export const LAST=2024,AHEAD=10;
// Energy bill of the real Denmark as a share of income, decade by decade: the plan "as Denmark did" (policy.js) played in this engine
export const BILL=[.0952,.0795,.0576,.0426,.041,.0323,.028,.0321,.0404,.042,.0375,.0267,.0397,.0404,.0204,.0272,.0285,.0226];
const TCRE=.45e-6;          // degrees per million tonnes of CO2 (IPCC AR6 WGI, D.1.1: 0.45 per 1000 Gt)
const N_CO2=17/14*2.4e-3;   // Mt of CO2 per thousand tonnes of nitrogen made abroad from natural gas (IEA, 2.4 t per t of ammonia)
const REMOVE=5000/9439.6;     // Mt a year per million people: the world can take 5 Gt a year out through plants with capture and 5 Gt from the air by 2050 (Fuss et al. 2018), shared equally
const SHIPS=.15;            // part of "ships, planes and machines" that ships and fishing boats use (Energistatistik 2024)
const STEAM=.905,PEAK=2.728/8.76,WPEAK=1.414/8.76; // boilers of today; GW per TWh of heat and of work at the highest step
export const POT=G.areas.map(a=>({watermill:G.watermax*a.river,windmill:1e9,turbine:G.turbmax*a.river,wind:16.5*a.km2/43038,sea:a.sea/1000,sun:a.km2*.01/13.75,biogas:G.biomax*a.farm/8.76,forest:Math.max(0,.25*a.km2-.151*43038*a.tree/8630)}));

// Rule: mills give at most the work per person of 1913, the last year for which the sources still count them. They cannot drive a modern factory.
export const MILL=at(Q.work,1913);
// ---------- the year 2025 in steps of three hours
const H=2920,bytes=n=>{const s=atob(G.series[n].b64),f=G.series[n].scale/255,o=new Float64Array(H);for(let i=0;i<H;i++)o[i]=s.charCodeAt(i)*f;return o};
const unit=a=>{let s=0;for(const x of a)s+=x;s/=H;for(let i=0;i<H;i++)a[i]/=s;return a};
export const USE=unit(bytes("use")),WARM=unit(bytes("heat"));
const RAW={wind:[bytes("landW"),bytes("landE")],sea:[bytes("seaW"),bytes("seaE")],sun:[bytes("sun"),bytes("sun")]},SH={};
// The curve of 2025, stretched so that its mean gives the full-load hours of the sheet: 1 - (1 - x)^g
export function shape(kind,east,hours){
  const key=kind+east+"_"+hours;if(SH[key])return SH[key];
  const r=RAW[kind][east],want=hours/8760,o=new Float64Array(H);let lo=.05,hi=20;
  for(let n=0;n<40;n++){const g=(lo+hi)/2;let s=0;for(let i=0;i<H;i++)s+=o[i]=1-Math.pow(1-Math.min(.999,r[i]),g);if(s/H<want)lo=g;else hi=g}
  return SH[key]=o;
}
// Part of the heat need that a steady flow of waste heat can cover, for a flow of x times the mean need
const GX=(()=>{const o=new Float64Array(301);for(let k=0;k<=300;k++){let s=0;const x=k/100;for(let i=0;i<H;i++)s+=Math.min(x,WARM[i]);o[k]=s/H}return o})();
const waste=x=>{if(x>=3)return 1;const k=x*100|0;return GX[k]+(GX[k+1]-GX[k])*(x*100-k)};

// ---------- state
export function start(){
  const s={t:0,clock:new Float64Array(A).fill(1850),paid:0,earned:0,built:new Float64Array(NK*A*N),h:new Uint8Array(A),w:new Uint8Array(A),r:new Uint8Array(A),i:new Uint8Array(A),d:new Uint8Array(A).fill(1),link:new Uint8Array(G.links.length),pio:new Uint8Array(TECH.length),imp:0,co2:[],deg:0,wel:0,ref:0,log:[]};
  for(let a=0;a<A;a++){s.built[K.watermill*A*N+a*N]=.72*G.watermax*G.areas[a].river;s.built[K.windmill*A*N+a*N]=.021*G.areas[a].farm} // 1850: 7,200 HP of water mills, 21 MW of windmills
  return s;
}
export const copy=s=>({...s,clock:s.clock.slice(),built:s.built.slice(),h:s.h.slice(),w:s.w.slice(),r:s.r.slice(),i:s.i.slice(),d:s.d.slice(),link:s.link.slice(),pio:s.pio.slice(),co2:s.co2.slice(),log:s.log.slice()});
export const knows=(s,t,pick=-1)=>TECH.map((x,i)=>s.pio[i]||t>=x[2]||(i===pick&&t>=x[1])?1:0);
export const pioneers=(s,t)=>TECH.map((x,i)=>i).filter(i=>!s.pio[i]&&t<TECH[i][2]&&t>=TECH[i][1]);
const LIFE=KINDS.map(k=>Array.isArray(G.plant[k].life)?G.plant[k].life:Array(N).fill(G.plant[k].life));
const OM=KINDS.map(k=>Array.isArray(G.plant[k].om)?G.plant[k].om:Array(N).fill(G.plant[k].om));
export const standing=(s,k,a,t)=>{let c=0;const o=(k*A+a)*N;for(let b=0;b<=t;b++)if(s.built[o+b]&&t-b<LIFE[k][b])c+=s.built[o+b];return c};
export const lives=(s,k,a,b,t)=>b<=t&&t-b<LIFE[k][b]?s.built[(k*A+a)*N+b]:0;      // GW of the plants of decade b that still stand
export const unitOf=(k,a,t)=>{const u=G.unit[KINDS[k]][a];return u.length>1?u[t]:u[0]};
// An empty plan keeps every choice and builds nothing: {pio, h, w, r, i, d, link, n[kind*A+area] = units to build, below zero = units to close, oldest first}
export const plan=s=>({pio:-1,h:s.h.slice(),w:s.w.slice(),r:s.r.slice(),i:s.i.slice(),d:s.d.slice(),link:s.link.slice(),n:new Int16Array(NK*A)});
const cap=k=>G.plant[KINDS[k]].cap;
export const price=(k,t,gw)=>(k===K.capture||k===K.dac?gw*cap(k)[t]:gw*cap(k)[t]);  // million euros

// ---------- buffers of the power balance
const V=new Float64Array(H),EE=new Float64Array(H),HH=new Float64Array(H);
function balance(q){
  const {base,warm,flat,wood,gas,oil,coal,h2,bat,elz}=q,full=bat*4;let soc=full/2,ew=0,eg=0,eo=0,ec=0,eh=0,u=0,g2=0,o2=0,c2=0,u2=0,ez=0,cur=0,um=0;
  for(let b=0;b<H;b++){
    let s=V[b]-base*USE[b]-warm*WARM[b]-flat,e=0,h=0;
    if(s>0){
      if(bat){const c=Math.min(s,bat,(full-soc)/2.85);soc+=c*2.85;s-=c}
      if(elz){e=s<elz?s:elz;ez+=e;s-=e}
      cur+=s;
    }else{
      let x=-s;
      if(bat){const c=Math.min(x,bat,soc/3);soc-=c*3;x-=c}
      let p=x<wood?x:wood;ew+=p;x-=p;
      if(h2){                                  // with hydrogen, and what the others would do without it
        h=x<h2?x:h2;eh+=h;let y=x-h;
        p=y<gas?y:gas;g2+=p;y-=p;p=y<oil?y:oil;o2+=p;y-=p;p=y<coal?y:coal;c2+=p;u2+=y-p;
      }
      p=x<gas?x:gas;eg+=p;x-=p;p=x<oil?x:oil;eo+=p;x-=p;p=x<coal?x:coal;ec+=p;x-=p;u+=x;if(x>um)um=x;
    }
    EE[b]=e;HH[b]=h;
  }
  const f=3/1000;return{ew:ew*f,eg:eg*f,eo:eo*f,ec:ec*f,eh:eh*f,u:u*f,g2:g2*f,o2:o2*f,c2:c2*f,u2:u2*f,ez:ez*f,cur:cur*f,um};
}

// Grids with stations only
function fired(q){
  const {base,warm,flat}=q,w=q.wood,x=w+q.gas,o=x+q.oil,c=o+q.coal;let s0=0,s1=0,s2=0,s3=0,s4=0,um=0;
  for(let b=0;b<H;b++){const d=base*USE[b]+warm*WARM[b]+flat;s0+=d;s1+=d<w?d:w;s2+=d<x?d:x;s3+=d<o?d:o;s4+=d<c?d:c;if(d-c>um)um=d-c}
  const f=3/1000;return{ew:s1*f,eg:(s2-s1)*f,eo:(s3-s2)*f,ec:(s4-s3)*f,eh:0,u:(s0-s4)*f,g2:0,o2:0,c2:0,u2:0,ez:0,cur:0,um};
}

// ---------- one decade
// Rule: a change takes its ten years. Homes, boilers, engines, trains and cars are replaced one after the other, so on average half of the need of the decade is still covered the old way;
// plants are built, closed and worn out one after the other, so on average half of them run in that decade.
// What comes new and replaces nothing counts at once: engines beside the mills, the first trains, the first cars. So do cables.
const both=(o,n,now)=>o===n||now?[[n,1]]:[[o,.5],[n,.5]],trips=(o,n)=>both(o,n,o===0||(o===1&&n===2));
export function step(S,P){
  const s=copy(S),t=s.t,g=G,pl=g.plant,dv=g.dev,y0=YEAR(t),know=knows(s,t,P.pio),ok=L=>L.every(i=>know[i]);
  if(P.pio>=0&&know[P.pio]&&t<TECH[P.pio][2])s.pio[P.pio]=1;
  const R={t,h:s.h,w:s.w,r:s.r,i:s.i,cost:{},co2:{},area:[],grid:[]},people=PEOPLE.map(p=>p[t]);
  // choices: an unknown one falls back to what the town has
  for(let a=0;a<A;a++){if(ok(HR[P.h[a]]))s.h[a]=P.h[a];if(ok(WR[P.w[a]]))s.w[a]=P.w[a];if(ok(TR[P.r[a]]))s.r[a]=P.r[a];if(P.i[a]>=S.i[a]&&ok(IR[P.i[a]]))s.i[a]=P.i[a];s.d[a]=P.d[a]}
  for(let l=0;l<s.link.length;l++)s.link[l]=know[TI.power]?P.link[l]:0;
  // purse and growth asked for
  const from=S.clock,to=new Float64Array(A),mid=new Float64Array(A);let purse=0,grow=0;
  for(let a=0;a<A;a++){
    const go=s.d[a]===3?Math.min(20,Math.max(10,y0+10-from[a])):10*s.d[a];to[a]=Math.max(from[a],Math.min(from[a]+go,y0+10+AHEAD,LAST));mid[a]=(from[a]+to[a])/2;
    const i=income(from[a])*people[a]*10;purse+=LAW*i;const second=(to[a]-from[a])/10-1;if(second>0)grow+=second*invest(from[a])*i;
  }
  const have=purse;let fixed=grow;                                  // Rule: what is not spent stays with the people, nothing is saved or borrowed
  // building, in the order of the list, as far as the money reaches
  let spent=0;
  for(let k=0;k<NK;k++)for(let a=0;a<A;a++){
    const n=P.n[k*A+a];if(!n)continue;
    if(n<0){let x=-n*unitOf(k,a,t);const o=(k*A+a)*N;for(let b=0;b<t&&x>0;b++)if(t-b<LIFE[k][b]){const c=Math.min(x,s.built[o+b]);s.built[o+b]-=c;x-=c}continue}
    if(!ok(PNEED[k]))continue;
    const u=unitOf(k,a,t),lim=POT[a][KINDS[k]];let gw=n*u;
    if(lim!==undefined){const old=k===K.turbine?standing(s,k,a,t)+standing(s,K.watermill,a,t)*1.5:standing(s,k,a,t);gw=Math.min(gw,Math.max(0,lim-old))}
    const c=price(k,t,gw);if(fixed+spent+c>have&&c>0)gw*=Math.max(0,have-fixed-spent)/c;
    spent+=price(k,t,gw);s.built[(k*A+a)*N+t]+=gw;
  }
  R.cost.build=spent;fixed+=spent;
  const runs=(k,a,b)=>{const o=(k*A+a)*N+b,x=S.built[o]+s.built[o];if(!x)return 0;const y=t-b-LIFE[k][b];return y<0?x/2:y===0?x/4:0};      // GW of the plants of decade b that run, mean of the ten years
  const C=new Float64Array(NK*A);let om=0;
  for(let k=0;k<NK;k++)for(let a=0;a<A;a++){let c=0;for(let b=0;b<=t;b++)c+=runs(k,a,b);C[k*A+a]=c;if(c)om+=c*cap(k)[t]*OM[k][t]}
  R.cost.keep=om;
  const eff=(k,a)=>{const e=pl[KINDS[k]].eff;let c=0,w=0;for(let b=0;b<=t;b++){const x=runs(k,a,b);c+=x;w+=x*e[b]}return c?w/c:e[t]};
  // needs of the towns
  const z=()=>new Float64Array(A),base=z(),warm=z(),flat=z(),dh=z(),dhp=z(),ways=new Float64Array(A*4),need1=[];
  let coal=0,oil=0,gas=0,stove=0,wood=0,dev=0,net=0,ins=0,dist=0,road=0;const cov=[];
  const devc=(d,gw)=>gw*dv[d].cap[t]*(10/dv[d].life+10*(Array.isArray(dv[d].om)?dv[d].om[t]:dv[d].om));
  for(let a=0;a<A;a++){
    const p=people[a],m=mid[a],q={};for(const k in Q)q[k]=at(Q[k],m)*p;need1.push(q);
    const h0=q.heat,warmth=h0*(g.ins[S.i[a]]+g.ins[s.i[a]])/2;q.useful=warmth;
    for(let j=S.i[a]+1;j<=s.i[a];j++)ins+=g.insc[j]*h0*(g.ins[j-1]-g.ins[j]);
    // homes and services
    for(const[h,x]of both(S.h[a],s.h[a])){
      const hh=warmth*x;
      if(h===0)stove+=hh/g.stove;else if(h===1)coal+=hh/g.coalstove[t];
      else if(h===2){oil+=hh/dv.oilb.eff[t];dev+=devc("oilb",hh*PEAK)}
      else if(h===3){gas+=hh/dv.gasb.eff[t];dev+=devc("gasb",hh*PEAK)}
      else if(h===4){warm[a]+=hh/dv.hp.eff[t];dev+=devc("hp",hh*PEAK)}
      else{const n=g.areas[a].city?g.net.city:g.net.area,d=hh/(1-n.loss);dh[a]+=d;ways[a*4+h-5]+=d;net+=hh*n.cap*(10/40)}
    }
    base[a]+=q.light;
    // work and steam for factories and farms
    const mill=Math.min(MILL*p,C[K.watermill*A+a]*pl.watermill.flh/1000+C[K.windmill*A+a]*pl.windmill.flh/1000),rest=Math.max(0,q.work-mill);q.mill=mill;
    for(const[w,x]of both(S.w[a],s.w[a],S.w[a]===0)){if(w===1){const e=rest*x/dv.steam.eff[t];coal+=e;dev+=devc("steam",rest*x/3)}else if(w>=2)base[a]+=rest*x}
    for(const[w,x]of both(S.w[a],s.w[a])){
      const st=q.boil*STEAM*x;
      if(w===0){stove+=st/dv.solid.eff;dev+=devc("solid",st*WPEAK)}
      else if(w<=2){coal+=st/dv.solid.eff;dev+=devc("solid",st*WPEAK)}
      else if(w===3){oil+=st/dv.fluid.eff;dev+=devc("fluid",st*WPEAK)}
      else if(w===4){gas+=st/dv.fluid.eff;dev+=devc("fluid",st*WPEAK)}
      else if(w===5){wood+=st/dv.solid.eff;dev+=devc("solid",st*WPEAK)}
      else{base[a]+=st/2/dv.eboil.eff+st/2/dv.ihp.eff[t];dev+=devc("eboil",st/2*WPEAK)+devc("ihp",st/2*WPEAK)}
    }
    // travel, at the wheel
    for(const[r,x]of trips(S.r[a],s.r[a])){
      const T=q.travel*x,ra=at(RAIL,m)*T,ro=T-ra,mix=g.road.people*g.road.petrol+(1-g.road.people)*g.road.lorry,fuel=ro/mix;
      if(r===1)coal+=T/g.strain[t];
      else if(r>=2){
        if(r===2){if(t<11)coal+=ra/g.strain[t];else oil+=ra/g.diesel[t]}else base[a]+=ra/g.road.etrain;
        const pe=g.road.people*fuel,go=(1-g.road.people)*fuel,k=T/(at(Q.travel,2024)*p)*p*10;
        if(r<=3)oil+=fuel;
        else{base[a]+=pe*g.road.petrol/g.road.ecar;road+=g.ecar[t]*k;if(r===4)oil+=go;else{base[a]+=go*g.road.lorry/g.road.elorry;road+=g.elor[t]*k}}
      }
    }
  }
  for(let a=0;a<A;a++){base[a]/=1-g.grid.lost;warm[a]/=1-g.grid.lost} // lost in the grid
  // plants that need steady power
  for(let a=0;a<A;a++)flat[a]=C[K.efuel*A+a]*pl.efuel.el+C[K.ammonia*A+a]*pl.ammonia.el+C[K.dac*A+a]*8.76e-3*pl.dac.el[t]/8.76+C[K.capture*A+a]*1e-3*pl.capture.el[t];
  // grids: areas joined by cables
  const id=Array.from({length:A},(_,a)=>a),root=a=>{while(id[a]!==a)a=id[a];return a};
  for(let l=0;l<s.link.length;l++)if(s.link[l]){const x=root(g.links[l][0]),y=root(g.links[l][1]);if(x!==y)id[y]=x}
  const grids={};for(let a=0;a<A;a++)(grids[root(a)]=grids[root(a)]||[]).push(a);
  const covE=z(),impE=z(),wooE=z(),stack=z(),woodC=z(),gasC=z();let h2f=0,nh3=0,el=0,cav=0,vom=0,fuelF=0;const power={water:0,wind:0,sea:0,sun:0,wood:0,h2:0,gas:0,oil:0,coal:0,cur:0,miss:0};
  const list=[];
  for(const key in grids){
    const L=grids[key],sum=k=>{let c=0;for(const a of L)c+=C[k*A+a];return c},add=(b)=>{let c=0;for(const a of L)c+=b[a];return c};
    const q={base:add(base)/8.76,warm:0,flat:add(flat),wood:sum(K.woodst),gas:sum(K.gasst),oil:sum(K.oilst),coal:sum(K.coal),h2:sum(K.h2st),bat:sum(K.battery),elz:sum(K.electro)};
    const green=sum(K.wind)+sum(K.sea)+sum(K.sun)+sum(K.turbine),W=sum(K.turbine)*pl.turbine.flh/8760;
    let ewi=0,ese=0,esu=0;V.fill(W);
    if(green>0)for(const[k,n]of[[K.wind,"wind"],[K.sea,"sea"],[K.sun,"sun"]])for(let e=0;e<2;e++)for(let b=0;b<=t;b++){
      let c=0;for(const a of L){if(g.areas[a].east!==e)continue;const x=runs(k,a,b);if(x)c+=x*(n==="wind"?g.areas[a].wind:n==="sea"?g.areas[a].seaf:1)}
      if(!c)continue;const f=shape(n,n==="sun"?0:e,pl[n].flh[b]);let q=0;for(let i=0;i<H;i++){const v=c*f[i];V[i]+=v;q+=v}q*=.003;if(k===K.wind)ewi+=q;else if(k===K.sea)ese+=q;else esu+=q;
    }
    const hpn=L.filter(a=>ways[a*4+3]),cop=dv.nhp.eff[t]*(1-g.grid.lost);for(const a of hpn)dhp[a]=1;
    if(q.base+q.flat+(add(warm)+hpn.reduce((c,a)=>c+ways[a*4+3]/cop,0))/8.76<=0)continue;
    let B=null,used=null;const stations=q.wood+q.gas+q.oil+q.coal+q.h2+q.elz>0;
    for(let pass=0;pass<(hpn.length&&stations?2:1);pass++){
      q.warm=(add(warm)+hpn.reduce((c,a)=>c+ways[a*4+3]*dhp[a]/cop,0))/8.76;
      if(!green&&!q.bat&&!q.h2){                // only stations: no need to look for surplus
        B=fired(q);
      }else B=balance(q);
      // hydrogen: power station first, then ammonia, then fuel
      const he=pl.electro.eff[t],made=B.ez*he,want=B.eh/pl.h2st.eff,phi=want>0?Math.min(1,made/want):0;
      B.h=B.eh*phi;if(q.h2){B.eg=B.g2*phi+B.eg*(1-phi);B.eo=B.o2*phi+B.eo*(1-phi);B.ec=B.c2*phi+B.ec*(1-phi);B.u=B.u2*phi+B.u*(1-phi)}
      B.left=made-B.h/pl.h2st.eff;B.made=made;
      // heat of the stations and electrolysers, taken by the town networks of the same area
      used=[];for(const a of L){
        if(!dh[a]){used.push(0);continue}
        const sh=(k,e)=>{const c=sum(k);return c?e*C[k*A+a]/c:0};
        const w=sh(K.coal,B.ec)/pl.coal.cb[t]+sh(K.oilst,B.eo)/pl.coal.cb[t]+sh(K.gasst,B.eg)/pl.gasst.cb[t]+sh(K.h2st,B.h)/pl.h2st.cb+sh(K.woodst,B.ew)*pl.woodst.hp[t]+sh(K.electro,B.ez)*pl.electro.heat[t];
        const u=waste(w/dh[a]);dhp[a]=1-u;used.push(u*dh[a]);
      }
    }
    // hydrogen for ammonia and fuel
    const am=Math.min(sum(K.ammonia)*8.76,B.left/pl.ammonia.h2),fu=Math.min(sum(K.efuel)*8.76,Math.max(0,B.left-am*pl.ammonia.h2)/pl.efuel.h2);
    if(B.made>0){                              // the cavern holds the largest swing of the year
      const useC=(am*pl.ammonia.h2+fu*pl.efuel.h2)/H,all=useC*H+B.h/pl.h2st.eff,k=all/B.made,ph=B.eh>0?B.h/B.eh:0,he=pl.electro.eff[t];let lv=0,lo=0,hi=0;
      for(let b=0;b<H;b++){lv+=EE[b]*he*.003*k-useC-HH[b]*ph/pl.h2st.eff*.003;if(lv<lo)lo=lv;if(lv>hi)hi=lv}
      cav+=(hi-lo)*1000*g.cavern[t]*.1;
    }
    list.push({L,B,fu,am});nh3+=am;fuelF+=fu;
    const D=(q.base+q.flat+q.warm)*8.76,made=D-B.u;let f1=0;       // the need after the waste heat has done its part
    for(let i=0;i<L.length;i++){
      const a=L[i],sh=(k,e)=>{const c=sum(k);return c?e*C[k*A+a]/c:0},x=pl.coal.cv*used[i],pc=sh(K.coal,B.ec),po=sh(K.oilst,B.eo),pg=sh(K.gasst,B.eg),pw=sh(K.woodst,B.ew),tot=pc+po+pg||1;
      const fc=pc?(pc+x*pc/tot)/eff(K.coal,a):0,fo=po?(po+x*po/tot)/eff(K.oilst,a):0,fg=pg?(pg+x*pg/tot)/eff(K.gasst,a):0,fw=pw?pw/eff(K.woodst,a):0;
      coal+=fc;oil+=fo;gas+=fg;wood+=fw;f1+=pc+po+pg;stack[a]=fc*g.co2.coal+fo*g.co2.oil+(gasC[a]=fg*g.co2.gas)+(woodC[a]=fw*.3667);
      vom+=10*(pc*pl.coal.vom[t]+po*pl.oilst.vom[t]+pg*pl.gasst.vom[t]+pw*pl.woodst.vom[t]);
    }
    for(const a of L){covE[a]=made/D;impE[a]=made>0?f1/made:0;wooE[a]=made>0?B.ew/made:0}
    vom+=10*(ewi*pl.wind.vom[t]+ese*pl.sea.vom[t]);
    power.water+=W*8.76;power.wind+=ewi;power.sea+=ese;power.sun+=esu;power.wood+=B.ew;power.h2+=B.h;power.gas+=B.eg;power.oil+=B.eo;power.coal+=B.ec;power.cur+=B.cur;power.miss+=B.u;el+=D;
    dist+=(D-q.flat*8.76)*g.grid.dist*(10/g.grid.life+10*g.grid.om);
    R.grid.push({L:L.slice(),need:D,miss:B.u,peak:B.um,cur:B.cur,h2:B.made,cap:green+q.wood+q.gas+q.oil+q.coal+q.h2});
  }
  // heat that the networks still need from their own boilers
  for(let a=0;a<A;a++)if(dh[a]){
    const x=ways[a*4+3]||list.some(o=>o.L.includes(a))?dhp[a]:1,W=h=>ways[a*4+h-5]*x;let q;
    if(q=W(5)){coal+=q/dv.solid.eff;dev+=devc("solid",q*PEAK)}if(q=W(6)){wood+=q/dv.nstraw.eff;dev+=devc("nstraw",q*PEAK)}if(q=W(7)){gas+=q/dv.ngas.eff;dev+=devc("ngas",q*PEAK)}if(q=W(8))dev+=devc("nhp",q*PEAK);
  }
  // cables
  let cable=0;for(let l=0;l<s.link.length;l++)if(s.link[l]){
    const[x,y,km,wet]=g.links[l],size=a=>{let c=0;for(const k of[K.turbine,K.coal,K.oilst,K.gasst,K.woodst,K.wind,K.sea,K.sun,K.h2st])c+=C[k*A+a];return Math.max(c,1.414*(base[a]+warm[a])/8.76+flat[a])},gw=Math.min(size(x),size(y));
    cable+=gw*(g.grid.over*(km-wet)/1000*(.25+.15)+(wet?(g.grid.sea*wet/1000*(.25+.25)+g.grid.conv*(.25+.15)):0));
  }
  // gas: home-made biogas first
  let bio=0;for(let a=0;a<A;a++)bio+=C[K.biogas*A+a]*8.76;const bioUsed=Math.min(bio,gas);vom+=10*bio*pl.biogas.vom[t];
  const gasIn=gas-bioUsed;
  // ships, planes and machines; fertiliser
  let S0=0,N0=0;for(let a=0;a<A;a++){S0+=need1[a].ships;N0+=need1[a].nitro}
  // CO2 for fuel: from biogas, from the stacks, from the air
  let fos=0,green=0,air=0;for(let a=0;a<A;a++){const c=Math.min(C[K.capture*A+a]*8.76e-3,pl.capture.rate[t]*stack[a]),b=stack[a]>0?(woodC[a]+gasC[a]*(gas>0?bioUsed/gas:0))/stack[a]:0;fos+=c*(1-b);green+=c*b;air+=C[K.dac*A+a]*8.76e-3}
  const pop=people.reduce((a,b)=>a+b,0),cdx=bio*pl.biogas.co2;let need=Math.min(fuelF,(fos+green+air+cdx)/pl.efuel.co2)*pl.efuel.co2;const fu=need/pl.efuel.co2;
  for(const k of[0,1,2,3]){const v=[cdx,green,air,fos][k],u=Math.min(v,need);need-=u;if(k===0){green+=cdx-u}else if(k===1)green-=u;else if(k===2)air-=u;else fos-=u}
  const stored=know[TI.ccs]?fos+Math.min(green,REMOVE*pop)+Math.min(air,REMOVE*pop):0;
  const nT=nh3/5.1667*1000*14/17,nOwn=Math.min(N0,nT),nShip=Math.max(0,nT-N0)*17/14*5.1667/1000,shipA=Math.min(nShip,SHIPS*S0),shipF=Math.min(fu,S0-shipA),roadF=Math.min(fu-shipF,oil),oilS=S0-shipA-shipF;
  oil+=oilS-roadF;
  // wood and peat
  let forest=0,sink=0;for(let a=0;a<A;a++)for(let b=0;b<t;b++){const k=s.built[(K.forest*A+a)*N+b];if(!k)continue;const age=t-b;sink+=k*5.4e-4*(age<=4?1:age===5?.76:0);if(age>=2)forest+=k*1.43e-3}
  const home=g.wood[t]+g.straw[t]+forest,D=stove+wood,own=D>0?Math.min(1,home/D):1;let peat=stove*(1-own),wIn=wood*(1-own),covS=1,covW=1;
  if(peat>g.peatmax){covS=own+(1-own)*g.peatmax/peat;peat=g.peatmax}
  const wMax=t>=15?pop*10/3.6:0;                // imported wood: at most 10 GJ per person, from the 2000s; peat replaces wood only in stoves
  if(wIn>wMax){covW=1-(wIn-wMax)/wood;wIn=wMax}
  // the world wars: fuel from abroad only as a part of what was bought in the decade before (Statistics Denmark); home fuel fills the gap up to what Denmark dug and cut in 1944
  const want=coal+oil+gasIn+wIn,allow=g.war[t]!==undefined?Math.min(want,g.war[t]*s.imp):want,war=want>0?allow/want:1;let covI=1,extra=0;
  if(war<1){const gap=want-allow;extra=Math.min(gap,Math.max(0,g.homemax-peat-own*D));covI=1-(gap-extra)/want;coal*=war;oil*=war}
  s.imp=allow;R.war=war<1?{want,allow,extra,cov:covI}:null;
  const gasW=gasIn*war,woodIn=wIn*war,peatAll=peat+extra;
  // money
  const pr=g.price,fuel=10*(coal*pr.coal[t]+oil*pr.oil[t]+gasW*pr.gas[t]+(own*D+woodIn)*pr.wood[t]+peatAll*pr.peat[t])+10*(N0-nOwn)*17/14*2.4/.0571/3.6*pr.gas[t]/1000;
  const keep=ins+om+dev+net+dist+cable+road+cav,run=fuel+vom+10*stored*g.store[t];fixed+=keep;
  R.cost={grow,build:spent,keep:om,insulation:ins,devices:dev+road,network:net,cables:dist+cable+cav,fuel:fuel,run:vom+10*stored*g.store[t]};
  const total=fixed+run,f=total<=have?1:Math.max(0,(have-fixed)/run);
  R.purse=purse;R.total=Math.min(total,have);R.ask=total;R.short=Math.max(0,total-have);R.f=f;
  // cover of each need, and how far each town grows: it reaches the year whose needs its energy can carry
  const kinds=["heat","light","work","boil","travel","ships"];
  for(let a=0;a<A;a++){
    const q=need1[a],e=covE[a]*(1-impE[a]*(1-covI)-wooE[a]*(1-covW)),c={},mean=(M,F)=>M.reduce((c,[k,x])=>c+x*F(k),0);
    c.heat=mean(both(S.h[a],s.h[a]),h=>h===0?covS:h===6?covW:h===4||h===8?e:covI)*f;
    c.light=q.light>1e-9?e*f:1;
    c.work=q.work>q.mill?(q.mill+(q.work-q.mill)*mean(both(S.w[a],s.w[a],S.w[a]===0),w=>w===0?0:w===1?covI:e))/q.work*f:1;
    c.boil=mean(both(S.w[a],s.w[a]),w=>w===0?covS:w===5?covW:w===6?e:covI)*f;
    c.travel=q.travel>1e-9?mean(trips(S.r[a],s.r[a]),r=>r===0?0:r===5?e:r>=3?Math.min(e,covI):covI)*f:1;
    c.ships=q.ships>1e-9?covI*f:1;
    let gr=1,stop="";for(const k of kinds){if(c[k]>.995)continue;const n1=at(Q[k],from[a]),n2=at(Q[k],mid[a]),rho=n2>0?Math.min(.9,n1/n2):.9;const v=Math.max(-1,(c[k]-rho)/(1-rho));if(v<gr){gr=v;stop=k}}
    const d=to[a]-from[a];s.clock[a]=Math.min(LAST,Math.max(1850,gr>=0?from[a]+d*gr:from[a]+10*gr));
    cov.push(c);R.area.push({people:people[a],from:from[a],to:s.clock[a],asked:to[a],cover:c,stop,need:q,waste:dh[a]?1-dhp[a]:0});
  }
  // CO2, million tonnes a year
  const x=R.co2={coal:coal*g.co2.coal*f,oil:oil*g.co2.oil*f,gas:gasW*g.co2.gas*f,peat:peatAll*g.co2.peat*f,fertiliser:(N0-nOwn)*N_CO2,stored:-stored*f,forest:-sink};
  x.net=x.coal+x.oil+x.gas+x.peat+x.fertiliser+x.stored+x.forest;
  R.flights=mid.reduce((c,m,a)=>c+at(AIR,m)*people[a],0)*g.co2.oil;
  s.co2.push(x.net);R.deg=10*x.net/pop*g.world[t]*TCRE;s.deg+=R.deg;
  // living standard: income after the energy bill, against the real Danes after theirs
  const have1=people.reduce((c,p,a)=>c+income((from[a]+s.clock[a])/2)*p,0)-R.total/10,ref=income((Math.min(LAST,y0)+Math.min(LAST,y0+10))/2)*pop*(1-BILL[Math.min(t,BILL.length-1)]);
  s.wel+=have1;s.ref+=ref;R.wel=have1/ref;s.paid+=R.total;s.earned+=have1*10+R.total;R.share=R.total/(have1*10+R.total);R.pop=pop;R.power=power;R.el=el;
  R.fuel={coal,oil,gas:gasW,bio:bioUsed,wood:own*D+woodIn,peat:peatAll,efuel:fu,ammonia:nh3,home,imported:covI};R.known=know;
  s.t=t+1;s.last=R;s.log.push({net:x.net,deg:R.deg,cost:R.total,purse,wel:R.wel});
  return s;
}

// ---------- the end of a game: four marks, then degrees
export function result(s){
  const cities=s.clock.reduce((c,x)=>c+(x>=2020?1:0),0),wel=s.wel/s.ref,net=s.co2[N-1];
  const marks=[cities===A,wel>=.99,net<=0,s.deg<1.5];
  return{cities,wel,net,deg:s.deg,share:s.paid/s.earned,marks,stars:marks.filter(Boolean).length};
}
