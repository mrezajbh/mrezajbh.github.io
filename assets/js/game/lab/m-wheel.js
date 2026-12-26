// The machine of the first experiment: a wheel in three kinds, a tank above it, a brake with weights. Sizes follow the bench of John Smeaton (a wheel of 24 inches under a descent of 30 inches);
// one unit here is 12.4 inches. The water in each bucket is a real amount: it lies level, and it runs out as soon as the turning bucket cannot hold it.
import {at,rx,ry,size,chain,curve,far} from "./rig.js";
import {bench,fresh} from "./parts.js";
const R=.97,IN=.76,X=.12,Z=1.16,W=.40,N=36,LEVEL=Z-R+2.5*R,HIDE=size(0),PI=Math.PI,UNIT=.3048/.97;       // LEVEL: the water in the tank
export const cam={x:-.02,y:0,z:1.30,half:1.60,wide:2.5,d:10.5,az:-17,el:9},box={x:0,y:0,r:2.75,h:2.9};
// one bucket as an outline in the plane of the wheel: two boards and the piece of the sole between them
const A=2*PI/N,pol=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],ELBOW=.865,board=a=>[pol(IN,a),pol(ELBOW,a),pol(R-.01,a+A*1.05)];
const CELL=(()=>{const a=board(0),b=board(A);return[a[0],a[1],a[2],b[2],b[1],b[0]]})();
export function make(k){
  bench(k);
  // the stand: two frames, a bearing in each
  for(const s of[-1,1]){const y=s*.40;k.use("oak",0);k.bar([X-.62,y,0],[X-.07,y,Z-.10],.10,.09);k.bar([X+.62,y,0],[X+.07,y,Z-.10],.10,.09);k.bar([X-.40,y,.42],[X+.40,y,.42],.08,.07);k.on(at(X,y,Z-.16),()=>k.box(.30,.12,.13));k.use("iron").on(chain(at(X,y+.065*1,Z),rx(PI/2)),()=>k.ring(.05,.105,.13));}
  k.use("oak").bar([X-.60,-.40,.04],[X-.60,.40,.04],.07,.07);k.bar([X+.60,-.40,.04],[X+.60,.40,.04],.07,.07);
  // the tank on its legs
  const T=[-1.88,.72,.62];k.use("pine");for(const x of[-1,1])for(const y of[-1,1])k.on(at(T[0]+x*T[1]*.44,y*T[2]*.42,0),()=>k.box(.09,.09,LEVEL-.52));k.bar([T[0]-.36,-.26,.6],[T[0]+.36,-.26,1.5],.05,.05);k.bar([T[0]-.36,.26,.6],[T[0]+.36,.26,1.5],.05,.05);
  k.use("wet").on(at(T[0],0,LEVEL-.54),()=>k.box(T[1],T[2],.05));for(const y of[-1,1])for(let i=0;i<3;i++)k.on(at(T[0],y*(T[2]/2-.02),LEVEL-.49+i*.205),()=>k.box(T[1],.04,.20,.012));for(const x of[-1,1])for(let i=0;i<3;i++)if(x<0||i)k.on(at(T[0]+x*(T[1]/2-.02),0,LEVEL-.49+i*.205),()=>k.box(.04,T[2],.20,.012));
  k.use("iron");for(const z of[-.42,.02])for(const y of[-1,1])k.bar([T[0]-T[1]/2-.01,y*(T[2]/2+.006),LEVEL+z],[T[0]+T[1]/2+.01,y*(T[2]/2+.006),LEVEL+z],.014,.045,.004);k.use("dark").on(at(T[0]+T[1]/2+.035,0,LEVEL-.40),()=>k.box(.03,.30,.62));k.on(at(T[0]+T[1]/2+.035,0,LEVEL+.20),()=>k.box(.045,.44,.06));
  // the basin below
  k.use("wet").on(at(.62,0,0),()=>k.box(3.7,1.02,.035));for(const y of[-1,1])k.on(at(.62,y*.50,.03),()=>k.box(3.7,.045,.20,.012));for(const x of[-1,1])k.on(at(.62+x*1.83,0,.03),()=>k.box(.045,1.0,.20,.012));
  // node 1: the wheel with buckets; the shroud in front is of glass, so that the water is seen
  const spokes=(r,y)=>{for(let i=0;i<8;i++)k.on(chain(at(0,y,0),ry(i*PI/4)),()=>k.on(at(0,0,.08),()=>k.box(.075,.05,r-.08,.012)))},ring=(a,b,y,h,m)=>k.use(m).on(chain(at(0,y+h/2,0),rx(PI/2)),()=>k.ring(a,b,h,{n:72}));
  k.use("oak",1);spokes(IN-.01,-W/2+.03);spokes(IN-.01,W/2-.03);ring(IN-.05,IN+.004,0,W-.02,"pine");ring(IN-.05,R,W/2,.03,"oak");ring(IN-.055,IN+.03,-W/2,.035,"oak");k.use("glass").on(chain(at(0,-W/2+.004,0),rx(PI/2)),()=>k.ring(IN,R,.012,{n:72,b:.002}));ring(R-.004,R+.012,-W/2,.02,"brass");
  k.use("pine");for(let i=0;i<N;i++){const b=board(i*A);for(let j=0;j<2;j++){const[p,q]=[b[j],b[j+1]];k.on(chain(at(p[0],0,p[1]),ry(PI/2-Math.atan2(q[1]-p[1],q[0]-p[0]))),()=>k.box(.014,W-.03,Math.hypot(q[0]-p[0],q[1]-p[1]),.003))}}
  // node 2: the wheel with flat boards, for the stream below
  k.use("oak",2);spokes(.72,-W/2+.05);spokes(.72,W/2-.05);for(const y of[-W/2+.05,W/2-.05])ring(.68,.76,y,.05,"oak");k.use("pine");for(let i=0;i<24;i++)k.on(ry(i*PI/12),()=>k.on(at(0,0,.70),()=>k.box(.02,W-.02,R-.70,.004)));
  // node 3: what turns with every wheel: axle, hub, drum of the brake with one bright mark
  k.use("dark",3).on(chain(at(0,.24,0),rx(PI/2)),()=>k.cyl(.115,.48,{n:8,b:.01}));k.use("steel").on(chain(at(0,.62,0),rx(PI/2)),()=>k.cyl(.034,1.42));k.use("brass").on(chain(at(0,-.56,0),rx(PI/2)),()=>k.lathe([[.034,0],[.20,0],[.20,.012],[.185,.018],[.185,.112],[.20,.118],[.20,.13],[.034,.13]],48));k.use("iron");for(let i=0;i<6;i++)k.on(chain(at(0,-.695,0),ry(i*PI/3)),()=>k.on(at(.12,0,0),()=>k.on(rx(PI/2),()=>k.cyl(.012,.012))));
  // nodes 4 to 6: the three ways of the water: above, to the middle, below
  const way=(P,n,w=.42)=>{k.use("wet",n);const C=curve(P,9);for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],l=far(a,b)+.004,t=Math.atan2(b[2]-a[2],b[0]-a[0]);k.on(chain(at(a[0],0,a[2]),ry(-t)),()=>{k.use("wet",n);k.on(at(l/2,0,-.03),()=>k.box(l,w,.03,.002));for(const s of[-1,1])k.on(at(l/2,s*w/2,-.03),()=>k.box(l,.03,s<0?.034:.17,.002))})}};
  way(PATH[2],4);k.use("oak");for(const y of[-1,1])k.bar([-1.02,y*.27,0],[-1.02,y*.27,LEVEL-.46],.055,.055);k.bar([-1.02,-.27,LEVEL-.47],[-1.02,.27,LEVEL-.47],.05,.05);way(PATH[1],5);way(PATH[0],6);
  // the curved floor that keeps the water at the wheel (kinds "mid" and "below")
  for(const[n,a0,a1]of[[5,PI*.985,PI*1.5],[6,PI*1.36,PI*1.56]]){k.use("wet",n);const m=n===5?14:6;for(let i=0;i<m;i++){const a=a0+(a1-a0)*(i+.5)/m,l=(a1-a0)/m*(R+.05)+.004;k.on(chain(at(X+(R+.045)*Math.cos(a),0,Z+(R+.045)*Math.sin(a)),ry(-a)),()=>k.on(at(.015,0,-l/2),()=>k.box(.03,W+.09,l,.002)))}}
}
// the way of the water from the tank to the wheel, for each kind of wheel (points [x, y, z])
const GATE=-1.49,PATH=[
  [[GATE,0,LEVEL-.44],[-1.30,0,LEVEL-.62],[-.98,0,1.05],[-.66,0,.36],[-.34,0,.185],[X-.14,0,Z-R-.035]],
  [[GATE,0,LEVEL-.44],[-1.34,0,LEVEL-.50],[-1.10,0,LEVEL-.78],[X-R-.075,0,Z+.33],[X-R-.05,0,Z+.02]],
  [[GATE,0,LEVEL-.42],[-1.1,0,LEVEL-.425],[-.5,0,LEVEL-.435],[X-.10,0,LEVEL-.445]]];
const LINE=PATH.map(p=>curve(p,7));
// ---------- the running machine. S: {k: kind, u: speed of the rim in m/s, v: speed of the water where it meets the wheel, take, load: 0 to 1 on the brake}
export function state(){return{a:0,w:new Float64Array(N),drops:[],turn:1,t:0,sway:0}}
const cellAt=(i,a,dir)=>{const c=Math.cos(a+i*A),s=Math.sin(a+i*A);return CELL.map(([x,y])=>{const X0=x*c-y*s,Y0=x*s+y*c;return[dir*X0,Y0]})};
const area=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return Math.abs(a)/2};
const under=(P,z)=>{const o=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if(p[1]<=z)o.push(p);if((p[1]<=z)!==(q[1]<=z)){const t=(z-p[1])/(q[1]-p[1]);o.push([p[0]+(q[0]-p[0])*t,z])}}return o};
const FULLCELL=area(CELL);
export function run(rig,M,S,dt){
  const k=S.k,dir=k===2?-1:1,L=rig.live,om=S.u*.97/.3048/1;M.t+=dt;rig.t=M.t;                                   // dir: 1 = against the clock (the water comes from the left and below)
  M.a+=dir*om*dt;const turn=ry(-M.a),here=at(X,0,Z);
  rig.node(1,k?chain(here,turn,k===2?size(-1,1,1):size(1)):HIDE);rig.node(2,k?HIDE:chain(here,turn));rig.node(3,chain(here,turn));rig.node(4,k===2?at():HIDE);rig.node(5,k===1?at():HIDE);rig.node(6,k===0?at():HIDE);
  fresh(L);const V=S.v/UNIT;
  // a stream with thickness: points, width, thickness at each point, speed for the ripples
  const stream=(P,w,h,sp,x0=0)=>{L.use("water",0);const lay=(f)=>P.map((p,i)=>f(p,i));const nor=(i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[2]-a[2])||1;return[-(b[2]-a[2])/l,(b[0]-a[0])/l]};let s=x0;const Q=P.map((p,i)=>{if(i)s+=far(p,P[i-1]);return s}),H=i=>typeof h==="function"?h(i/(P.length-1)):h,v=i=>typeof sp==="function"?sp(i/(P.length-1)):sp;
    const up=lay((p,i)=>{const n=nor(i);return[p[0]+n[0]*H(i),p[2]+n[1]*H(i)]});L.sheet(P.map((p,i)=>[-1,-.33,.33,1].map(e=>[up[i][0],e*w/2,up[i][1],Q[i],v(i)])));for(const e of[-1,1])L.sheet(P.map((p,i)=>[[p[0],e*w/2,p[2],Q[i],v(i)],[up[i][0],e*w/2,up[i][1],Q[i],v(i)]]))};
  // tank and basin
  const wave=(x,y)=>.006*Math.sin(x*5+M.t*2.1)+.005*Math.sin(y*7-M.t*1.7);
  L.use("water",0);L.sheet(Array.from({length:7},(_,i)=>Array.from({length:4},(_,j)=>{const x=-2.21+.66*i/6,y=-.27+.54*j/3;return[x,y,LEVEL+wave(x,y)*.6,x*1.4,.25]})));L.sheet(Array.from({length:15},(_,i)=>Array.from({length:5},(_,j)=>{const x=-1.18+3.6*i/14,y=-.475+.95*j/4;return[x,y,.155+wave(x,y)*1.5,x,.5]})));
  // down the chute: the thickness follows from the amount of water: width x thickness x speed stays the same
  const P=LINE[k],flow=.055*3.0,g=9.80665/UNIT,sp=t=>{const i=Math.min(P.length-1,Math.round(t*(P.length-1)));return Math.sqrt(Math.max(1.2,2*g*Math.max(.02,LEVEL-P[i][2])*(k===2?.92:1)))};stream(P,.38,t=>flow/sp(t),t=>sp(t)*.30);
  const end=P[P.length-1],spill=1-S.take;let hit;
  if(k===2){const v0=V*.96,F=[];for(let i=0;i<=8;i++){const t=i/8*.155;F.push([end[0]+v0*t,0,end[2]-.5*g*t*t])}const c=F.findIndex(p=>Math.hypot(p[0]-X,p[2]-Z)<R-.07);const G=c>0?F.slice(0,c+1):F;stream(G,.34,flow/v0*1.05,V*.3);hit=G[G.length-1]}
  else if(k===1){hit=[X-R+.03,0,Z];const a=[];for(let i=0;i<=16;i++){const q=PI*(1+.5*i/16);a.push([X+(R+.012)*Math.cos(q),0,Z+(R+.012)*Math.sin(q)])}stream(a,W+.03,.018,S.u/UNIT*.3)}
  else{hit=[X-.10,0,Z-R+.02];const a=[];for(let i=0;i<=10;i++)a.push([X-.14+i*.16,0,Z-R-.035-.004*i]);stream(a,W+.02,t=>flow/(V*(1-t)+Math.max(.8,S.u/UNIT)*t)*1.0,t=>(V*(1-t)+S.u/UNIT*t)*.3)}
  // the buckets
  if(k){const per=.44*FULLCELL,a0=M.a*dir;L.use("water",0);for(let i=0;i<N;i++){let c=cellAt(i,a0,1);if(dir<0)c=c.map(p=>[-p[0],p[1]]);const mx=c.reduce((s,p)=>s+p[0],0)/6,mz=c.reduce((s,p)=>s+p[1],0)/6,ang=Math.atan2(mz,mx);
      const lip=Math.min(c[2][1],c[3][1]),most=k===1&&mx<.02&&mz<0?FULLCELL:area(under(c,lip));let w=M.w[i];const near=k===2?ang<PI/2-.02&&ang>PI/2-.30:Math.abs(ang)>PI-.20;if(near&&S.v){const add=per*Math.min(1,S.take);w=Math.max(w,add*Math.min(1,most/add))}
      if(w>most){const lost=w-most;w=most;if(lost>FULLCELL*.004&&M.drops.length<260&&Math.random()<Math.min(1,lost/FULLCELL*26+.05)){const p=c[2][1]<c[3][1]?c[2]:c[3];drop(M,X+p[0],(Math.random()-.5)*W*.9,Z+p[1],-dir*S.u/UNIT*mz*.5,dir*S.u/UNIT*mx*.5)}}
      if(k===1&&mz<0&&mx>.05)w=0;M.w[i]=w;if(w>FULLCELL*.01){let a=Math.min(...c.map(p=>p[1])),b=Math.max(...c.map(p=>p[1]));for(let q=0;q<14;q++){const m=(a+b)/2;area(under(c,m))<w?a=m:b=m}const U=under(c,(a+b)/2);if(U.length>2){for(const y of[-W/2+.012]){const I=U.map(p=>L.pt([X+p[0],y,Z+p[1]],[0,-1,.15],[p[0]*2+i,.5,.2]));for(let j=1;j<I.length-1;j++)L.tri(I[0],I[j],I[j+1])}
        const T=U.filter(p=>Math.abs(p[1]-(a+b)/2)<1e-6);if(T.length>1){const q=T[0],r=T[T.length-1];L.sheet([[[X+q[0],-W/2+.012,Z+q[1],i,.3],[X+q[0],W/2-.02,Z+q[1],i,.3]],[[X+r[0],-W/2+.012,Z+r[1],i+.2,.3],[X+r[0],W/2-.02,Z+r[1],i+.2,.3]]])}}}}}
  // drops where the water meets the wheel, and what runs over when the wheel is too slow
  const busy=(S.v-S.u)/S.v,rate=(k===0?46:26)*Math.max(.1,busy)+spill*130;for(let n=rate*dt+Math.random();n>=1&&M.drops.length<300;n--){const y=(Math.random()-.5)*W*.92;if(k===2&&spill>.02&&Math.random()<.8)drop(M,hit[0]-.14+Math.random()*.2,y,hit[2]+.06,-.6-Math.random()*1.4,.4+Math.random()*.9);else if(k===0)drop(M,hit[0]+Math.random()*.25,y,hit[2]+.02,V*.12*Math.random()-.3,V*.13*(.3+Math.random()));else drop(M,hit[0],y,hit[2],(k===2?.4:-.2)*V*.2*Math.random(),V*.10*Math.random())}
  for(const d of M.drops){d.vz-=g*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;if(d.z<.16){if(d.f||d.vz>-3||d.x<-1.15||d.x>2.4){d.z=-9}else{d.f=1;d.vz*=-.22;d.vx*=.4;d.z=.165;d.s*=.7}}}M.drops=M.drops.filter(d=>d.z>-1);rig.dots=M.drops.map(d=>({x:d.x,y:d.y,z:d.z,s:d.s,a:.75,k:1}));
  // the brake: a belt over the drum; weights on one side, a spring to the bench on the other
  const by=-.625,r=.192,sag=.02*Math.sin(M.t*9)*Math.min(1,om*.3),q=dir>0?1:-1,xr=X+q*r,xl=X-q*r,zp=.62+sag;L.use("leather",0);const B=[];B.push([xl,by,.05]);for(let i=0;i<=12;i++){const a=PI*(i/12);B.push([X-q*r*Math.cos(a),by,Z+r*Math.sin(a)])}B.push([xr,by,zp+.30]);for(let i=0;i<B.length-1;i++)L.bar(B[i],[B[i+1][0]+1e-4,B[i+1][1],B[i+1][2]+1e-4],.014,.075,.003);
  L.use("steel");L.pipe(Array.from({length:44},(_,i)=>[xl+.035*Math.cos(i*.9),by+.035*Math.sin(i*.9),.06+i*.0062*(1+.25*S.load)]),.0075,5);L.rod([xr,by,zp+.31],[xr,by,zp+.02],.010);L.use("brass").on(at(xr,by,zp),()=>L.cyl(.135,.022,{n:28}));const n=Math.round(S.load*10);for(let i=0;i<n;i++)L.on(at(xr+.004*Math.sin(i*2.1),by,zp+.026+i*.030),()=>L.cyl(.115,.027,{n:28}));
}
function drop(M,x,y,z,vx,vz){M.drops.push({x,y,z,vx:vx+(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,vz:vz+(Math.random()-.5)*.4,s:.010+.014*Math.random()})}
