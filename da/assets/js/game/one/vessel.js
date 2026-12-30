import{$D,$P,$Z}from"../../i18n.js";// One Denmark, level 2: the living picture of a reactor (canvas 2D).
// What it shows is counted: how many molecules of each kind there are before and after a trial follows the mixture in react-data.js, in whole molecules, and no atom gets lost (plan(), checked by a test).
// The mean speed of a molecule follows the root of absolute heat over its mass; more pressure means more molecules in the same box. The way each single one flies is only a picture.
//   mount(host,{id,still}) → {set({i,j}), run(result) → Promise, skip(), alive(part) → true, burst(), idle(), stop()} · portrait(canvas,name,n): n large molecules of one kind · plan(id,i,j)
// alive: near the balance nothing stands still. While one group joins, another falls apart, so the counts stay the same.
import {RX} from "./react-data.js";
import {ATOMS} from "./race.js";

const GOAL={water:"H2",arc:"NO",ammonia:"NH3",gas:"H2",cell:"H2O",methanol:"CH3OH",plasma:"CO"};       // the molecule that the contest is about
const PATH="../assets/img/game/one/",MASS={H:1,C:12,N:14,O:16},TAU=2*Math.PI;
export const PARTS={...ATOMS,H:{H:1},O:{O:1},N:{N:1},C:{C:1},OH:{O:1,H:1}};
const weight=k=>Object.entries(PARTS[k]).reduce((s,[a,n])=>s+MASS[a]*n,0),lim=(x,a,b)=>Math.max(a,Math.min(b,x)),mixed=(a,b,t)=>a+(b-a)*t;
export const KIND={water:"cell",cell:"cell",arc:"flame",plasma:"flame",ammonia:"bed",methanol:"bed",gas:"bed"};

// ---------- what happens in the box at one point of the map: the molecules at the start and the reactions, each with how often it runs
export function plan(id,i,j){
  const r=RX[id],R=Math.round,v=j/(r.y.at.length-1),u=i/(r.x.at.length-1),s={},steps=[],add=(n,a,b,side)=>{if(n>0)steps.push({n,in:a,out:b,side})};let start;
  r.gas.forEach((k,n)=>{s[k]=(r.mix[j]?.[i]?.[n]||0)});const all=Object.values(s).reduce((a,b)=>a+b,0)||1,part=(a,...b)=>{const q=b.reduce((t,k)=>t+(s[k]||0),0);return q?(s[a]||0)/q:0};
  if(id==="ammonia"){const k=R(7+10*v),f=(s.NH3||0)/all;start={N2:k,H2:3*k};add(lim(R(2*k*f/(1+f)),0,k),{N2:1,H2:3},{NH3:2})}
  else if(id==="methanol"){const k=R(7+10*v),c=["CO2","CH3OH","CO"],a=lim(R(k*part("CH3OH",...c)),0,k),b=lim(R(k*part("CO",...c)),0,k-a);start={CO2:k,H2:3*k};add(a,{CO2:1,H2:3},{CH3OH:1,H2O:1});add(b,{CO2:1,H2:1},{CO:1,H2O:1},1)}
  else if(id==="gas"){const q=r.y.at[j],k=R(34/(1+q)),c=["CH4","CO","CO2"],h=R(q*k),a=lim(k-R(k*part("CH4",...c)),0,Math.min(k,h)),b=lim(R(k*part("CO2",...c)),0,Math.min(a,h-a));start={CH4:k,H2O:h};add(a,{CH4:1,H2O:1},{CO:1,H2:3});add(b,{CO:1,H2O:1},{CO2:1,H2:1},1)}
  else if(id==="arc"){start={N2:52,O2:14};add(lim(R(66*(s.NO||0)/all/2),0,14),{N2:1,O2:1},{NO:2})}
  else if(id==="plasma"){start={CO2:44};add(lim(R(22*part("CO","CO","CO2")),0,22),{CO2:2},{CO:2,O2:1})}
  else if(id==="water"){const g=r.got[j][i];start={H2O:34};add(g?lim(R(6*r.can[j][i]/g),1,6):1,{H2O:2},{H2:2,O2:1})}          // the same power in every trial: the less it wastes, the more gas
  else{start={H2:16,O2:8};add(1+R(6*u),{H2:2,O2:1},{H2O:2})}                                                                        // the current says how much hydrogen is used
  const end={...start};for(const x of steps){for(const k in x.in)end[k]-=x.n*x.in[k];for(const k in x.out)end[k]=(end[k]||0)+x.n*x.out[k]}
  return{start,steps,end}}
export const atomsOf=o=>{const a={};for(const k in o)for(const e in PARTS[k])a[e]=(a[e]||0)+o[k]*PARTS[k][e];return a};

// ---------- pictures: the atlas of rendered molecules; if it does not come, balls drawn here (by eye, not to scale)
const load=async p=>{for(const e of [".webp",".avif"]){const i=new Image();i.decoding="async";i.src=PATH+p+e;try{await i.decode();return i}catch{}}throw 0};
const TINT={H:["#ffffff","#c3ced8","#5f7282"],O:["#ff9a86","#e23a28","#7a130c"],N:["#9fb9ff","#3f66e6","#152c86"],C:["#a9b4bd","#596771","#222c34"]},RAD={H:.56,O:.8,N:.82,C:.88};
const t3=1.09/Math.sqrt(3),FORM={H2:[["H",-.4,0,0],["H",.4,0,0]],O2:[["O",-.6,0,0],["O",.6,0,0]],N2:[["N",-.57,0,0],["N",.57,0,0]],NO:[["N",-.58,0,0],["O",.58,0,0]],CO:[["C",-.58,0,0],["O",.58,0,0]],
  H2O:[["O",0,.2,0],["H",-.78,-.42,0],["H",.78,-.42,0]],NH3:[["N",0,.12,0],["H",.94,-.26,0],["H",-.47,-.26,.81],["H",-.47,-.26,-.81]],CO2:[["C",0,0,0],["O",-1.16,0,0],["O",1.16,0,0]],
  CH4:[["C",0,0,0],["H",t3,t3,t3],["H",-t3,-t3,t3],["H",-t3,t3,-t3],["H",t3,-t3,-t3]],CH3OH:[["C",-.68,0,0],["O",.72,.05,0],["H",1.05,-.82,0],["H",-1.05,1,0],["H",-1.05,-.5,.88],["H",-1.05,-.5,-.88]],H:[["H",0,0,0]],O:[["O",0,0,0]],N:[["N",0,0,0]],C:[["C",0,0,0]]};
function balls(g,k,cx,cy,px,turn){                                // px: pixels for one unit of length
  const a=turn,b=.5+.35*Math.sin(turn),ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
  for(const[e,x,y,z]of FORM[k].map(([e,x,y,z])=>{const X=x*ca+z*sa,Z=-x*sa+z*ca,Y=y*cb-Z*sb;return[e,X*.94-Y*.34,Y*.94+X*.34,y*sb+Z*cb]}).sort((p,q)=>p[3]-q[3])){
    const r=RAD[e]*px*(1+z*.05),u=cx+x*px,v=cy-y*px,f=g.createRadialGradient(u-r*.36,v-r*.42,r*.06,u,v,r),c=TINT[e];f.addColorStop(0,"#fff");f.addColorStop(.16,c[0]);f.addColorStop(.62,c[1]);f.addColorStop(1,c[2]);g.fillStyle=f;g.beginPath();g.arc(u,v,r,0,TAU);g.fill()}}
function drawn(){const T=96,N=12,names=Object.keys(FORM),c=document.createElement("canvas");c.width=T*N;c.height=T*names.length;const g=c.getContext("2d"),at={};names.forEach((k,r)=>{at[k]=r;for(let n=0;n<N;n++)balls(g,k,T*(n+.5),T*(r+.5),20,TAU*n/N)});return{img:c,T,N,at}}
let small=null,large=null;
const mod=()=>import("../../../../../assets/js/game/one/mol-pics.js");
export const pictures=()=>small??=(async()=>{try{const{MOL}=await mod(),img=await load("mol");if(Object.keys(FORM).some(k=>MOL.at[k]===undefined))throw 0;return{img,T:MOL.T,N:MOL.N,at:MOL.at}}catch{return drawn()}})();
const bigs=()=>large??=(async()=>{try{const{BIG}=await mod(),img=await load("mol-big");return{img,T:BIG.T,COLS:BIG.COLS,order:BIG.order}}catch{return null}})();
// n large molecules of one kind on a canvas: one alone is large, more of them stand together
const SPOT=[[],[[0,0]],[[-.2,-.13],[.2,.13]],[[0,-.24],[-.24,.17],[.24,.17]],[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]],[[-.27,-.24],[.27,-.24],[0,0],[-.27,.24],[.27,.24]],[[-.28,-.21],[0,-.21],[.28,-.21],[-.28,.21],[0,.21],[.28,.21]]],SIZE=[0,1,.72,.62,.56,.52,.46,.42,.42,.4];
export async function portrait(cv,k,n){
  const w=cv.clientWidth||76,h=cv.clientHeight||72,D=Math.min(3,devicePixelRatio||1),b=await bigs();if(cv.dataset.now!==k+n)return;cv.width=w*D;cv.height=h*D;const g=cv.getContext("2d"),m=Math.min(w,h)*D*1.08;
  const l=n<=6?SPOT[n]:Array.from({length:n},(_,q)=>[-.3+.3*(q%3),-.3+.3*Math.floor(q/3)]);
  for(const[x,y]of l){const s=m*(SIZE[n]||.38),X=w*D/2+x*w*D*.92,Y=h*D/2+y*h*D*.92,o=b&&b.order.indexOf(k);if(b&&o>=0)g.drawImage(b.img,o%b.COLS*b.T,Math.floor(o/b.COLS)*b.T,b.T,b.T,X-s/2,Y-s/2,s,s);else balls(g,k,X,Y,s/4.6,.42)}}

// ---------- colours of heat: blue, violet grey, orange
const heat=t=>{const a=[[52,122,178],[126,96,146],[255,132,48]],k=t<.5?0:1,f=t<.5?t*2:t*2-1;return a[k].map((x,n)=>Math.round(mixed(x,a[k+1][n],f)))},rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const dot=(c,n=64)=>{const v=document.createElement("canvas");v.width=v.height=n;const g=v.getContext("2d"),f=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);f.addColorStop(0,"rgba(255,255,255,1)");f.addColorStop(.18,rgba(c,.95));f.addColorStop(.5,rgba(c,.3));f.addColorStop(1,rgba(c,0));g.fillStyle=f;g.fillRect(0,0,n,n);return v};

const haze=c=>{const v=document.createElement("canvas");v.width=v.height=96;const g=v.getContext("2d"),f=g.createRadialGradient(48,48,2,48,48,48);f.addColorStop(0,rgba(c,.9));f.addColorStop(.5,rgba(c,.38));f.addColorStop(1,rgba(c,0));g.fillStyle=f;g.fillRect(0,0,96,96);return v};

// ---------- the reactor
export function mount(host,{id,still=false}={}){
  const r=RX[id],kind=KIND[id],nx=r.x.at.length,ny=r.y.at.length,TonX=r.x.id==="T",RUN=1650,WARM=420;
  const cv=document.createElement("canvas");cv.className="o1-v-c";cv.setAttribute("aria-hidden","true");const under=document.createElement("canvas");under.className="o1-v-c";under.setAttribute("aria-hidden","true");host.append($Z($D(under)),$Z($D(cv)));const g=cv.getContext("2d");
  let W=0,H=0,D=1,C={x:0,y:0,w:1,h:1},base=null,pic=null,box=null,A=null,size=30,raf=0,last=0,dead=false,L=[],fx=[],jobs=[],clock=0,on=null,at={i:nx>>1,j:ny>>1},warm=.4,want=.4,crack=null,flash=0,lamp=0,flow=0,hot=0,amp=0,dull=0,front=0;
  const glow={gold:dot([255,196,84]),blue:dot([120,170,255]),red:dot([255,110,60]),mint:dot([130,240,220]),arc:dot([255,214,150]),plasma:dot([190,160,255])},rnd=(a=1,b=0)=>b+Math.random()*(a-b),soft={warm:haze([255,132,48]),cool:haze([52,122,178])};
  // the picture (1074 x 660) is laid so that the chamber is large and, if the height allows, also what stands above it: the wire with its meter, the lamp, the coil
  const VIEW={water:[.025,.8],cell:[.02,.81],arc:[.04,.86]}[id]||[.12,.84];let act=null,line=null,P=null;const X=u=>P.x+u*P.w,Y=v=>P.y+v*P.h;
  function layout(){const o=C,first=C.w<=1;W=host.clientWidth||360;H=host.clientHeight||190;D=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D);
    const b=box||{x:.13,y:.16,w:.74,h:.66},s=Math.max(pic?W/1074:0,pic?H/660:0,pic?Math.min(.8*W/(b.w*1074),H/((VIEW[1]-VIEW[0])*660)):Math.min(.84*W/(b.w*1074),(H-26)/(b.h*660))),pw=1074*s,ph=660*s,cx=(b.x+b.w/2)*pw,cy=(b.y+b.h/2)*ph,ox=pic?lim(W/2-cx,W-pw,0):W/2-cx,oy=pic?lim(H/2-(VIEW[0]+VIEW[1])/2*ph,H-ph,0):H/2-cy;P={x:ox,y:oy,w:pw,h:ph};
    C={x:ox+b.x*pw,y:oy+b.y*ph,w:b.w*pw,h:b.h*ph};if(C.y<4){C.h-=4-C.y;C.y=4}if(C.y+C.h>H-4)C.h=H-4-C.y;if(C.x<4){C.w-=4-C.x;C.x=4}if(C.x+C.w>W-4)C.w=W-4-C.x;
    size=lim(Math.sqrt(C.w*C.h/62)*(kind==="flame"?1.06:1.2),23,54);if(!first)for(const m of L){m.x=C.x+(m.x-o.x)*C.w/o.w;m.y=C.y+(m.y-o.y)*C.h/o.h;if(m.go){m.go.x=C.x+(m.go.x-o.x)*C.w/o.w;m.go.y=C.y+(m.go.y-o.y)*C.h/o.h;m.go.x0=C.x+(m.go.x0-o.x)*C.w/o.w;m.go.y0=C.y+(m.go.y0-o.y)*C.h/o.h}}
    base=under;under.width=cv.width;under.height=cv.height;const q=under.getContext("2d");q.scale(D,D);if(pic)q.drawImage(pic,ox,oy,pw,ph);else steel(q);if(first)fill()}
  // the reactor without a picture: a plain steel body with a window
  function steel(q){const{x,y,w,h}=C,f=q.createLinearGradient(0,0,0,H);f.addColorStop(0,"#0d2b3d");f.addColorStop(1,"#071826");q.fillStyle=f;q.fillRect(0,0,W,H);
    const b=q.createLinearGradient(0,y-12,0,y+h+12);b.addColorStop(0,"#6d8798");b.addColorStop(.12,"#3d5567");b.addColorStop(.5,"#20384a");b.addColorStop(1,"#0f2331");q.fillStyle=b;q.beginPath();q.roundRect(x-13,y-11,w+26,h+22,22);q.fill();
    for(const X of [x-7,x+w+7])for(let n=0;n<5;n++){q.fillStyle="#0c1e2b";q.beginPath();q.arc(X,y+h*(.1+.2*n),3.1,0,TAU);q.fill();q.fillStyle="#8fa8b8";q.beginPath();q.arc(X-.6,y+h*(.1+.2*n)-.7,2,0,TAU);q.fill()}
    const d=q.createRadialGradient(x+w/2,y+h/2,8,x+w/2,y+h/2,w*.62);d.addColorStop(0,"#0e2c40");d.addColorStop(1,"#050f19");q.fillStyle=d;q.beginPath();q.roundRect(x-3,y-3,w+6,h+6,14);q.fill()}
  // regions [x,y,w,h] in which molecules stay
  const bed=()=>kind!=="bed"?0:pic&&act&&!dull?Math.max(2,C.y+C.h-Y(act.bed)):C.h*.13,top=()=>pic&&act&&act.top?Y(act.top)-C.y:C.h*.3;
  const zone=n=>{const{x,y,w,h}=C,t=top();return n==="in"?[x,y,w*.34,h]:n==="out"?[x+w*.63,y,w*.37,h]:n==="liq"?[x+w*.09,y+t+8,w*.82,h-t-10]:n==="gl"?[x+w*.02,y+16,w*.44,t-18]:n==="gr"?[x+w*.54,y+16,w*.44,t-18]:n==="left"?[x+w*.02,y+18,w*.3,h-20]:n==="right"?[x+w*.68,y+18,w*.3,h-20]:n==="drop"?[x+w*.68,y+h*.78,w*.3,h*.2]:[x,y,w,h-bed()]};
  // absolute heat of the gas in kelvin at the chosen point; before and behind a flame it is cool
  const kelvin=()=>kind==="flame"?420:273+(TonX?r.x.at[at.i]:r.y.at[at.j]);
  const speed=k=>(kind==="cell"?6.4:8.6)*Math.sqrt(kelvin()/weight(k));
  function born(k,z,x,y,vx,vy){const q=zone(z),a=rnd(TAU),s=speed(k)*rnd(1.35,.65);const m={k,z,x:x??rnd(q[0]+q[2],q[0]),y:y??rnd(q[1]+q[3],q[1]),vx:vx??Math.cos(a)*s,vy:vy??Math.sin(a)*s,f:rnd(12),w:rnd(5,2.5)*(Math.random()<.5?-1:1),a:0,to:1,go:null,busy:0};L.push(m);return m}
  const home=k=>kind==="flame"?"in":id==="water"?"liq":id==="cell"?(k==="H2"?"left":"right"):"all";
  function fill(){const p=plan(id,at.i,at.j).start;L=[];for(const k in p)for(let n=0;n<p[k];n++)born(k,home(k)).a=1}
  // the box is made ready for a new point: too many leave, missing ones come, the rest changes its speed
  function refill(){const p={...plan(id,at.i,at.j).start};for(const m of L){if(m.leave){m.leave=0;m.to=0;m.out=1}if(m.out)continue;if(p[m.k]>0&&m.z===home(m.k)){p[m.k]--;const v=Math.hypot(m.vx,m.vy)||1,s=speed(m.k)*rnd(1.3,.7);m.vx*=s/v;m.vy*=s/v}else{m.to=0;m.out=1}m.fresh=0}for(const k in p)for(let n=0;n<p[k];n++)born(k,home(k))}

  // ---------- the course of a trial: little jobs in time order; a tap does all that are left at once
  const later=(t,f)=>{jobs.push({t,f});jobs.sort((a,b)=>a.t-b.t)},spark=(x,y,c="gold",s=1,d=380)=>fx.push({x,y,c,s,t:clock,d});
  const send=(m,x,y,ms)=>{m.busy=1;if(on&&on.fast){m.x=x;m.y=y;m.go=null}else m.go={x0:m.x,y0:m.y,x,y,t0:clock,t1:clock+ms}};
  const near=(k,x,y,n=1,z)=>{const l=L.filter(m=>m.k===k&&!m.busy&&!m.out&&!m.kept&&(!z||m.z===z)).sort((a,b)=>(a.x-x)**2+(a.y-y)**2-(b.x-x)**2-(b.y-y)**2).slice(0,n);return l.length===n?l:null};
  const swap=(l,out,x,y,z,up=0)=>{L=L.filter(m=>!l.includes(m));return out.map((k,n)=>{const a=-Math.PI/2+(n-(out.length-1)/2)*.8+rnd(.3,-.3),s=speed(k)*1.4,m=born(k,z,x+Math.cos(a)*size*.22*out.length,y+Math.sin(a)*size*.16,up?Math.cos(a)*s:undefined,up?Math.sin(a)*s:undefined);m.a=1;return m})};
  const list=o=>Object.entries(o).flatMap(([k,n])=>Array(n).fill(k));
  function bedRun(p,res){let all=[];for(const s of p.steps)for(let n=0;n<s.n;n++)all.push(s);const main=all.filter(s=>!s.side),side=all.filter(s=>s.side),n=all.length;all=[...main,...side];
    all.forEach((s,q)=>{const t=WARM+60+(RUN-WARM-520)*(n<2?.3:q/(n-1)),x=C.x+C.w*(.08+.84*((q*.618+.31)%1)),y=C.y+C.h-bed()-size*.12;let l=null;
      const call=tries=>{l=[];for(const k in s.in){const a=near(k,x,y-C.h*.2,s.in[k]);if(!a){l=null;for(const m of L)if(m.job===s&&m.q===q){m.busy=0;m.job=null}break}for(const m of a){m.busy=1;m.job=s;m.q=q;l.push(m)}}if(!l){if(tries>-60)later(clock+90,()=>call(tries-1));return}
        l.forEach((m,e)=>send(m,x+(e-(l.length-1)/2)*size*.3,y-rnd(size*.1),400));later(clock+(on.fast?0:400),()=>{spark(x,y,s.side?"blue":"gold",s.side?.9:1.25);swap(l,list(s.out),x,y-size*.2,"all",1).forEach(m=>{m.fresh=GOAL[id]===m.k});if(!on.fast&&q%3===0)on.tick()})};
      later(t,()=>call(14))})}
  function flameRun(p,res){                                        // a wave of gas flies through the flame: groups break up inside; what comes together again outside is either the product or the old gas
    const v=at.j/(ny-1),tau=mixed(1050,420,v),x1=C.x+C.w*.5,xo=C.x+C.w*.61,co2=id==="plasma",good=p.steps[0]?.n||0,w=res&&res.why,back=w==="back"?(co2?6:5):w==="hot"?2:w==="both"?1:0;
    const inn=co2?["CO2","CO2"]:["N2","O2"],mid=co2?["CO","O","CO","O"]:["N","O","N","O"],made=co2?["CO","CO","O2"]:["NO","NO"],groups=[];
    for(let n=0;n<Math.min(good+back,co2?22:14);n++)groups.push(n<good);groups.sort(()=>Math.random()-.5);const span=RUN-WARM-tau-140;
    groups.forEach((ok,q)=>{const t=WARM+span*(groups.length<2?.4:q/(groups.length-1)),y=C.y+C.h*(.2+.6*((q*.618+.2)%1)),l=[];for(const k of inn){const a=near(k,C.x+C.w*.2,y,1,"in");if(!a)return l.forEach(m=>{m.kept=0});a[0].kept=1;l.push(a[0])}
      later(t,()=>{l.forEach((m,n)=>send(m,x1-C.w*.04,y+(n-.5)*size*.4,tau*.5));
        later(clock+(on.fast?0:tau*.5),()=>{spark(x1,y,"blue",.9,260);const b=swap(l,mid,x1,y,"all");b.forEach((m,n)=>send(m,xo,y+(n-1.5)*size*.34,tau*.16));
          later(clock+(on.fast?0:tau*.16),()=>{const c=swap(b,made,xo,y,"out");if(ok)spark(xo,y,"gold",1.3);const xe=C.x+C.w*rnd(.95,.7);c.forEach((m,n)=>send(m,ok?xe:xo+C.w*.1,y+(n-.5)*size*.45,tau*(ok?.34:.2)));
            later(clock+(on.fast?0:tau*(ok?.34:.2)),()=>{if(ok)return c.forEach(m=>{m.busy=0;m.go=null;m.fresh=GOAL[id]===m.k});spark(xo+C.w*.1,y,"blue",.8,420);swap(c,inn,xo+C.w*.12,y,"out")})})})})});
    const rest=L.filter(m=>!m.out&&!m.kept);later(WARM,()=>rest.forEach(m=>{later(clock+(on.fast?0:rnd(span)),()=>{if(m.busy||!L.includes(m))return;send(m,C.x+C.w*rnd(.97,.64),lim(m.y+rnd(26,-26),C.y+10,C.y+C.h-10),tau);later(clock+(on.fast?0:tau),()=>{m.z="out";m.busy=0;m.go=null})})}));
    later(RUN-10,()=>L.forEach(m=>{if(m.z==="in"&&!m.out){m.z="out";m.x=C.x+C.w*rnd(.97,.64);m.busy=0;m.go=null}}))}
  function cellRun(p,res){const n=p.steps[0]?.n||0,face=pic&&act&&id==="water",xl=face?X(act.l)+3:C.x+C.w*.075,xr=face?X(act.r)-3:C.x+C.w*.925,mid=C.x+C.w*.5;
    for(let q=0;q<n;q++){const t=WARM+(RUN-WARM-860)*(n<2?.3:q/(n-1)),y=C.y+C.h*(.45+.45*((q*.618+.3)%1));
      if(id==="water")later(t,()=>{const l=near("H2O",xl,y,4,"liq");if(!l)return;l.forEach((m,e)=>send(m,xl+size*.35,y+(e-1.5)*size*.34,300));       // left plate: 4 H2O and 4 electrons give 2 H2 and 4 OH−; right plate: 4 OH− give O2, 2 H2O and 4 electrons
        later(clock+(on.fast?0:300),()=>{spark(xl+4,y,"mint",1);L=L.filter(m=>!l.includes(m));for(let e=0;e<2;e++){const m=born("H2","gl",xl+size*.3+e*8,y-e*9);m.a=1;m.rise=1;m.fresh=1}
          const o=[0,1,2,3].map(e=>{const m=born("OH","liq",xl+size*.5,y+(e-1.5)*size*.3);m.a=1;send(m,xr-size*.4,y+(e-1.5)*size*.3,430);return m});
          later(clock+(on.fast?0:430),()=>{spark(xr-4,y,"gold",1);L=L.filter(m=>!o.includes(m));const m=born("O2","gr",xr-size*.3,y);m.a=1;m.rise=1;for(let e=0;e<2;e++){const m=born("H2O","liq",xr-size*(.6+.4*e),y);m.a=1;m.vx=-C.w*rnd(.42,.16)}})})});
      else later(t,()=>{const l=near("H2",mid-C.w*.1,y,2,"left");if(!l)return;l.forEach((m,e)=>send(m,mid-C.w*.075,y+(e-.5)*size*.5,280));                                                // left: 2 H2 give 4 H+ and 4 electrons; right: O2, 4 H+ and 4 electrons give 2 H2O
        later(clock+(on.fast?0:280),()=>{spark(mid-C.w*.06,y,"mint",.9);const o2=near("O2",mid+C.w*.1,y,1,"right");const h=swap(l,["H","H","H","H"],mid-C.w*.06,y,"all");h.forEach((m,e)=>send(m,mid+C.w*.07,y+(e-1.5)*size*.24,360));o2&&send(o2[0],mid+C.w*.09,y,340);
          later(clock+(on.fast?0:360),()=>{if(!o2)return;spark(mid+C.w*.07,y,"gold",1.1);swap([...h,...o2],["H2O","H2O"],mid+C.w*.11,y,"right").forEach(m=>{m.z="drop";m.fall=1})})})})}
    if(res&&res.why==="leak")for(let q=0;q<3;q++)later(RUN-420+q*110,()=>{const a=near("H2",mid,C.y+top()*.6,1,"gl");if(a){send(a[0],mid+C.w*(.1+.08*q),C.y+16+rnd(top()*.5),380);later(clock+(on.fast?0:390),()=>{spark(a[0].x,a[0].y,"red",.9,500);a[0].z="gr";a[0].busy=0;a[0].go=null})}})}
  let idle=[],beat=0,living=false;const rest=()=>{living=false;if(!idle.length)return;idle=[];for(const m of L){m.busy=0;m.go=null}};
  function both(){const s=plan(id,at.i,at.j).steps[0];if(!s)return;const y=C.y+C.h-bed()-size*.12,x=(Math.random()<.5?[.27,.73]:[.73,.27]).map(u=>C.x+C.w*(u+rnd(.08,-.08)));
    const take=(o,x)=>{const l=[];for(const k in o){const a=near(k,x,y-C.h*.25,o[k]);if(!a){for(const m of l)m.busy=0;return null}for(const m of a){m.busy=1;l.push(m)}}return l},a=take(s.in,x[0]),b=a&&take(s.out,x[1]);if(!b){for(const m of a||[])m.busy=0;return}
    [a,b].forEach((l,q)=>l.forEach((m,e)=>send(m,x[q]+(e-(l.length-1)/2)*size*.32,y-rnd(size*.1),620)));
    idle.push({t:clock+640,f(){host.dispatchEvent(new CustomEvent("o1:swap"));spark(x[0],y,"gold",1.25,520);spark(x[1],y,"blue",1.25,520);swap(a,list(s.out),x[0],y-size*.2,"all",1).forEach(m=>{m.fresh=GOAL[id]===m.k});swap(b,list(s.in),x[1],y-size*.2,"all",1)}})}
  // ---------- one frame
  function move(dt){for(const m of L){m.f+=m.w*dt*(m.busy?1.8:1);m.a+=(m.to-m.a)*Math.min(1,dt*7);
      if(m.go){const q=lim((clock-m.go.t0)/Math.max(1,m.go.t1-m.go.t0),0,1),e=kind==="flame"?q:q*q*(3-2*q);m.x=mixed(m.go.x0,m.go.x,e);m.y=mixed(m.go.y0,m.go.y,e);continue}
      if(m.busy)continue;const z=zone(m.z),R=size*.2;if(m.leave&&crack){m.x+=(crack.x-m.x)*dt*6;m.y+=(crack.y-m.y)*dt*6;if(Math.hypot(m.x-crack.x,m.y-crack.y)<size*.6){m.to=0;m.a*=.9}continue}
      if(m.rise&&m.y>z[1]+z[3]-R){m.y-=dt*C.h*.62;m.x+=Math.sin(clock/90+m.f)*.5;continue}if(m.fall&&m.y<z[1]+R){m.y+=dt*C.h*.5;continue}
      const go=m.z==="in"?.7:m.z==="wide"?1.5:1;m.x+=m.vx*dt*go;m.y+=m.vy*dt*go;
      if(m.x<z[0]+R){m.x=mixed(m.x,z[0]+R,.5);m.vx=Math.abs(m.vx)}else if(m.x>z[0]+z[2]-R){m.x=mixed(m.x,z[0]+z[2]-R,.5);m.vx=-Math.abs(m.vx)}if(m.y<z[1]+R){m.y=mixed(m.y,z[1]+R,.5);m.vy=Math.abs(m.vy)}else if(m.y>z[1]+z[3]-R){m.y=mixed(m.y,z[1]+z[3]-R,.5);m.vy=-Math.abs(m.vy)}}
    if(L.some(m=>m.out&&m.a<.03))L=L.filter(m=>!(m.out&&m.a<.03))}
  const sprite=(k,x,y,f,s)=>{if(k==="OH"){sprite("O",x,y,f,s);sprite("H",x+Math.cos(f*.5)*s*.17,y+Math.sin(f*.5)*s*.17,f,s);return}const n=((f|0)%A.N+A.N)%A.N;g.drawImage(A.img,n*A.T,A.at[k]*A.T,A.T,A.T,x-s/2,y-s/2,s,s)};
  function draw(){g.setTransform(D,0,0,D,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);const{x,y,w,h}=C;g.save();g.beginPath();g.roundRect(x-2,y-2,w+4,h+4,12);g.clip();
    if(kind!=="flame"){const c=heat(warm);g.fillStyle=rgba(c,.06+.14*warm);g.fillRect(x-2,y-2,w+4,h+4);g.globalAlpha=Math.min(1,.16*(1-warm));g.drawImage(soft.cool,x-w*.1,y-h*.1,w*1.2,h*1.9);g.globalAlpha=Math.min(1,.62*warm+hot*.3);g.drawImage(soft.warm,x-w*.1,y+h*.05,w*1.2,h*1.9);g.globalAlpha=1}
    if(kind==="flame"){const q=1+.05*Math.sin(clock/70)+.03*Math.sin(clock/31),k=front,z=w*.19*q;for(const[X,Y,S,a]of [[0,0,2.3,.5],[-.12,.1,1.6,.55],[.1,-.12,1.5,.55],[0,0,1,.95]]){g.globalAlpha=a*(.25+.75*k);g.drawImage(glow[id],x+w*.5+X*z-z*S,y+h/2+Y*z-h*.36*S,2*z*S,h*.72*S)}g.globalAlpha=.55*k*warm;g.drawImage(glow.red,x+w*.5-z*2,y,z*4,h);g.globalAlpha=1}
    if(id==="water"){const t=y+top();if(!pic){g.fillStyle="rgba(70,160,205,.2)";g.fillRect(x-2,t,w+4,h-top()+4);g.fillStyle="rgba(190,236,255,.5)";g.fillRect(x-2,t,w+4,1.5)}if(!pic){plate(x+w*.045,y+h*.2,w*.03,h*.76);plate(x+w*.925,y+h*.2,w*.03,h*.76)}dash(x+w/2,y+10,y+h)}
    if(id==="cell"&&!pic){for(const X of [-.062,.034]){g.fillStyle="#26323b";g.fillRect(x+w*(.5+X),y+18,w*.028,h-18);g.fillStyle="rgba(255,255,255,.12)";g.fillRect(x+w*(.5+X),y+18,1,h-18)}g.fillStyle="rgba(214,232,240,.42)";g.fillRect(x+w*.4665,y+18,w*.067,h-18)}
    if(kind==="cell"&&!line)wire();
    if(kind==="bed"&&(!pic||dull>0))grains();if(kind==="bed"&&warm>.05){g.globalAlpha=.1+.35*warm*(on?1:.6);g.drawImage(glow.red,x,y+h-C.h*.2,w,C.h*.34);g.globalAlpha=1}
    if(A)for(const m of L)if(m.fresh&&!m.out){const R=size*.8;g.globalAlpha=.42*m.a;g.drawImage(glow.gold,m.x-R,m.y-R,2*R,2*R)}
    if(A)for(const m of L){if(m.a<.02)continue;g.globalAlpha=Math.min(1,m.a);sprite(m.k,m.x,m.y,m.f,m.k.length===1||m.k==="OH"?size*.94:size)}
    for(const s of fx){const q=(clock-s.t)/s.d;if(q<0||q>1)continue;const R=size*s.s*(.5+1.1*q);g.globalAlpha=(1-q)*(1-q);g.drawImage(glow[s.c],s.x-R,s.y-R,2*R,2*R)}fx=fx.filter(s=>clock-s.t<s.d);
    if(flash>0){g.globalAlpha=flash;g.fillStyle="#ffe7c2";g.fillRect(x-2,y-2,w+4,h+4)}g.restore();g.globalAlpha=1;if(kind==="cell"&&line)current();if(crack)rip()}
  // with the picture: only the electrons on the painted wire, and the light of the lamp. They never swim through the water
  function current(){const l=line.map(([u,v])=>[X(u),Y(v)]);if(id==="water")l.reverse();if(id==="cell"&&lamp>.02){const a=X(.5),b=Y(.05),R=16+60*lamp;g.globalAlpha=Math.min(1,.2+lamp);g.drawImage(glow.gold,a-R,b-R,2*R,2*R);g.globalAlpha=1}
    const seg=l.slice(1).map((p,n)=>Math.hypot(p[0]-l[n][0],p[1]-l[n][1])),len=seg.reduce((a,b)=>a+b,0),n=Math.max(4,Math.round(len/(17-7*amp)));for(let e=0;e<n;e++){let d=((e/n)*len+flow)%len,q=0;while(d>seg[q]&&q<seg.length-1)d-=seg[q++];const f=d/(seg[q]||1),a=mixed(l[q][0],l[q+1][0],f),b=mixed(l[q][1],l[q+1][1],f);g.fillStyle="rgba(6,19,32,.7)";g.beginPath();g.arc(a,b,3.2,0,TAU);g.fill();g.fillStyle="#ffe45c";g.beginPath();g.arc(a,b,2.2,0,TAU);g.fill()}}
  function plate(x,y,w,h){const f=g.createLinearGradient(x,0,x+w,0);f.addColorStop(0,"#c7d3dc");f.addColorStop(.4,"#7f93a3");f.addColorStop(1,"#465a69");g.fillStyle=f;g.fillRect(x,y,w,h)}
  function dash(x,a,b){g.strokeStyle="rgba(230,240,246,.5)";g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.moveTo(x,a);g.lineTo(x,b);g.stroke();g.setLineDash([])}
  // the wire: electrons run from the plate that gives them to the one that takes them (water: right to left; cell: left to right through the lamp)
  function wire(){const{x,y,w,h}=C,l=id==="water"?[x+w*.06,x+w*.94]:[x+w*.452,x+w*.548],yy=y+8,yb=y+(id==="water"?h*.2:18),pts=id==="water"?[[l[1],yb],[l[1],yy],[l[0],yy],[l[0],yb]]:[[l[0],yb],[l[0]-w*.1,yb-2],[l[0]-w*.1,yy],[l[1]+w*.1,yy],[l[1]+w*.1,yb-2],[l[1],yb]];g.strokeStyle="#c98a4b";g.lineWidth=2.4;g.lineJoin="round";g.beginPath();pts.forEach((p,n)=>n?g.lineTo(...p):g.moveTo(...p));g.stroke();
    const seg=pts.slice(1).map((p,n)=>Math.hypot(p[0]-pts[n][0],p[1]-pts[n][1])),len=seg.reduce((a,b)=>a+b,0),n=Math.max(3,Math.round(len/(15-7*amp)));g.fillStyle="#ffe45c";for(let e=0;e<n;e++){let d=((e/n)*len+flow)%len,s=0;while(d>seg[s]&&s<seg.length-1)d-=seg[s++];const q=d/(seg[s]||1);g.beginPath();g.arc(mixed(pts[s][0],pts[s+1][0],q),mixed(pts[s][1],pts[s+1][1],q),2.1,0,TAU);g.fill()}
    const X=x+w/2;if(id==="cell"){if(lamp>.02){const R=10+46*lamp;g.globalAlpha=.9*Math.min(1,.25+lamp);g.drawImage(glow.gold,X-R,yy+4-R,2*R,2*R);g.globalAlpha=1}g.fillStyle=lamp>.02?"#fff3cf":"#31485a";g.beginPath();g.arc(X,yy+3,6,0,TAU);g.fill();g.strokeStyle="#d8e4ec";g.lineWidth=1.4;g.stroke()}else{g.fillStyle="#0a1c2a";g.fillRect(X-13,yy-6,26,13);g.fillStyle="#d8e4ec";g.fillRect(X-5,yy-6,2.4,13);g.fillRect(X+3,yy-3.500,2.4,8)}}
  function grains(){const{x,y,w,h}=C,b=C.h*.13,s=b*.42,l=id==="methanol"?["#b8693a","#8a4a26","#5e3018"]:id==="gas"?["#8d9aa3","#66747e","#404c55"]:["#6a5a55","#4b3f3c","#2e2727"];for(let q=0;q<3;q++)for(let n=0;n*s*1.5<w+s;n++){const X=x+n*s*1.5+(q%2)*s*.75,Y=y+h-s*.55-q*s*.9;g.fillStyle=l[(n*7+q*3)%3];g.beginPath();g.ellipse(X,Y,s*(dull?1.05:.82),s*(dull?.62:.7),(n%3)*.4,0,TAU);g.fill();g.fillStyle="rgba(255,255,255,.16)";g.beginPath();g.arc(X-s*.24,Y-s*.24,s*.2,0,TAU);g.fill()}}
  function rip(){g.strokeStyle="#ffd9a8";g.lineWidth=2.2;g.lineJoin="round";for(const l of crack.l){g.beginPath();l.forEach((p,n)=>n?g.lineTo(C.x+p[0]*C.w,C.y+p[1]*C.h):g.moveTo(C.x+p[0]*C.w,C.y+p[1]*C.h));g.stroke()}}
  function step(ms){clock+=ms;const dt=ms/1000;warm+=(want-warm)*Math.min(1,dt*5);front+=((on?1:.32)-front)*Math.min(1,dt*6);if(on){const o=on;o.t+=ms;if(o.t>=RUN)o.fast=true;let n=0;while(on===o&&jobs.length&&(o.fast||jobs[0].t<=clock)&&n++<3000)jobs.shift().f();if(on===o&&o.fast)finish()}
    if(!on){while(idle.length&&idle[0].t<=clock)idle.shift().f();if(living&&(beat-=ms)<0){beat=1500;both()}}
    flash=Math.max(0,flash-dt*4.5);hot+=((on&&/heat|hot/.test(on.res?.why||"")?1:0)-hot)*Math.min(1,dt*3);const want2=on&&on.t>WARM?1:0;flow+=dt*(6+150*amp)*(want2?1:id==="cell"&&lamp>.02?.35:0);lamp+=((on&&on.t<WARM?0:lampTo)-lamp)*Math.min(1,dt*5);move(dt)}
  let lampTo=0;const peak=id==="cell"?Math.max(...r.got.flat().filter(x=>x>0)):1;
  function finish(){const o=on;for(const m of L){m.busy=0;m.go=null;m.job=null;m.kept=0;if(m.z==="out")m.z="wide"}jobs=[];on=null;if(o)o.ok()}
  function loop(t){raf=0;if(dead||still)return;const ms=Math.min(50,t-last||16);last=t;if(!document.hidden){step(ms);draw()}raf=requestAnimationFrame(loop)}
  const show=()=>{if(still){for(const m of L)m.a=m.out?0:1;L=L.filter(m=>!m.out);warm=want;front=.8;draw()}};
  const obs=new ResizeObserver(()=>{if(dead)return;layout();draw()});
  layout();obs.observe(host);pictures().then(a=>{A=a;if(!dead)draw()});
  (async()=>{try{const{BOX,ACT,WIRE}=await mod(),i=await load("v-"+id);if(dead)return;pic=i;box=BOX[id];act=ACT&&ACT[id]||null;line=WIRE&&WIRE[id]||null;layout();draw()}catch{}})();
  if(!still)raf=requestAnimationFrame(t=>{last=t;loop(t)});
  const heatOf=()=>TonX?at.i/(nx-1):at.j/(ny-1);
  const api={canvas:cv,get busy(){return!!on},
    set(p){if(p.i!==undefined)at={i:p.i,j:p.j};want=.06+.94*heatOf();amp=kind==="cell"?at.i/(nx-1):0;if(on)return;rest();crack=null;dull=0;lampTo=0;refill();show()},
    // one trial; res: what race.js gave back for it. burst: it heats up, and then it breaks
    run(res){rest();crack=null;dull=0;at={i:res.i,j:res.j};want=.06+.94*heatOf();amp=kind==="cell"?at.i/(nx-1):0;refill();const p=plan(id,at.i,at.j);
      if(still){if(!res.burst){L=[];for(const k in p.end)for(let n=0;n<p.end[k];n++)born(k,kind==="flame"?"out":id==="water"?(k==="H2"?"gl":k==="O2"?"gr":"liq"):id==="cell"?(k==="H2"?"left":k==="H2O"?"drop":"right"):"all").a=1;lampTo=lamp=id==="cell"?res.got/peak:0}show();return new Promise(ok=>setTimeout(ok,250))}
      return new Promise(ok=>{on={ok,t:0,res,fast:false,tick(){host.dispatchEvent(new CustomEvent("o1:pop"))}};if(res.burst){jobs=[];later(clock+900,()=>{const o=on;on=null;jobs=[];api.burst();o.ok()});return}
        lampTo=id==="cell"?res.got/peak:0;const t=clock;jobs=[];(kind==="bed"?bedRun:kind==="flame"?flameRun:cellRun)(p,res);for(const x of jobs)x.t+=t;jobs.sort((a,b)=>a.t-b.t)})},
    skip(){if(on)on.fast=true},
    // part: how much of what the balance allows was reached. Only near the balance as many fall apart as join; true if it is so
    alive(part){const y=kind==="bed"&&(id==="gas"||part>.85);living=y&&!still;beat=1400;return y},      // gas: the model of the furnace is the balance itself
    burst(){rest();const k=r.limit?.kind;for(const m of L){m.busy=0;m.go=null}if(k==="copper"){dull=1;spark(C.x+C.w*.5,C.y+C.h,"red",7,900);want=1;return show()}
      const sx=k==="mixed"?.5:.985,sy=k==="mixed"?.06:.42;flash=still?0:1;crack={x:C.x+C.w*sx,y:C.y+C.h*sy,l:[0,1,2].map(n=>{let a=k==="mixed"?.5+n*.9:2.4+n*.75,p=[sx,sy];const l=[p];for(let q=0;q<4;q++){a+=rnd(.7,-.7);p=[p[0]+Math.cos(a)*.055,p[1]+Math.sin(a)*.13];l.push(p)}return l})};
      for(const m of L)if(Math.random()<.82)m.leave=1;host.classList.remove("boom");void host.offsetWidth;if(!still)host.classList.add("boom");want=0;show()},
    idle(){if(on)on.fast=true},
    // how many molecules in the picture are the one that counts; where the result is a part of the raw material, how many of that have turned (from)
    made(){const p=plan(id,at.i,at.j),e=p.end,k=GOAL[id],f={methanol:"CO2",gas:"CH4"}[id];return f?{k,from:f,n:id==="gas"?p.start[f]-e[f]:e[k]||0,of:p.start[f]}:{k,n:e[k]||0,of:Object.values(e).reduce((a,b)=>a+b,0)}},
    counts(){const o={};for(const m of L)if(!m.out&&!m.leave)o[m.k]=(o[m.k]||0)+1;return o},
    stop(){dead=true;cancelAnimationFrame(raf);obs.disconnect();cv.remove();under.remove()}};
  return api}
/* made by a program from /assets/js/game/one/vessel.js, sha256 58a5483be621a1c9 */
