// People of the living map: they walk from home to work and back along the streets of the town in view, and some stand and talk. The figures themselves are in crowd.js; here are also a crane for the building
// sites, a ring and a flag. They are drawings of the game. How many people walk follows the size of the town; no figure stands for a counted number of people.
import {rand,blocksOf} from "./town.js";
import {districtLots,frontage} from "./districts.js";
import {marketPeople} from "./streets.js";
// Values of act in the instanced figure shader. Keep the simulation usable
// without a renderer so the routes can be checked against the packed map.
export const STAND=0,WALK=1,WORK=2,CHEER=3,DIG=4,WAVE=5,RIDE=6,CYCLE=7,SERVE=8;
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
// PLOTV draws the quarter .022 above its base. Leave just enough room
// for the depth bias. People walking on the pavement clear the kerb.
const PAVEMENT=.023;

// ---------- things made of a few boxes (kit.js)
export function figures({box,quad,make}){
  make("crane",()=>{box(-.10,.10,-.10,.10,0,.08,8);box(-.045,.045,-.045,.045,.08,2.1,28);box(-.07,.07,-.07,.07,2.1,2.28,11);box(-1.35,.55,-.03,.03,2.28,2.35,28);box(.36,.56,-.07,.07,2.12,2.28,9);box(-.03,.03,-.03,.03,2.35,2.62,28);box(-1.0,-.985,-.008,.008,1.35,2.28,10);box(-1.06,-.92,-.05,.05,1.25,1.36,53)});
  make("ring",()=>{const n=28,r0=.80,r1=1;for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319,c=Math.cos,s=Math.sin;quad([[r0*c(a),r0*s(a),0],[r1*c(a),r1*s(a),0],[r1*c(b),r1*s(b),0],[r0*c(b),r0*s(b),0]],[0,0],29,0,[255,255,255,255])}});
  // the tokens of the four companies of the main game: a disc, a triangle, a square and a leaf of painted wood. Kind 9 takes the colour of the company
  const token=(n,L)=>make(n,()=>{const q=L.length,H1=.13,at=(i,k,z)=>[L[i%q][0]*k,L[i%q][1]*k,z];
    for(let i=0;i<q;i++){const a=at(i,1.10,0),b=at(i+1,1.10,0),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[1]-a[1])/l,y=(a[0]-b[0])/l,t=Math.abs(x)+Math.abs(y);quad([a,b,at(i+1,1.10,H1),at(i,1.10,H1)],[x/t,y/t],34,0,[120,120,200,200]);quad([at(i,1.10,H1),at(i+1,1.10,H1),at(i+1,1,H1+.02),at(i,1,H1+.02)],[0,0],34,0,[235,235,235,235]);quad([[0,0,H1+.02],at(i,1,H1+.02),at(i+1,1,H1+.02),[0,0,H1+.02]],[0,0],0,9,[255,235,235,255])}});
  const arc=(x,y,r,a,b,n)=>Array.from({length:n},(_,i)=>{const w=a+(b-a)*i/(n-1);return[x+r*Math.cos(w),y+r*Math.sin(w)]}),PI=Math.PI;
  token("co0",arc(0,0,1,0,2*PI*23/24,24));
  token("co1",[0,1,2].flatMap(i=>{const w=PI/2+i*2*PI/3;return arc(.98*Math.cos(w),.98*Math.sin(w)-.08,.24,w-PI/3,w+PI/3,6)}));
  token("co2",[0,1,2,3].flatMap(i=>{const w=PI/4+i*PI/2;return arc(.92*Math.cos(w),.92*Math.sin(w),.24,w-PI/4,w+PI/4,5)}));
  token("co3",[[.96,.96],...arc(0,0,.96,PI/2,2*PI,19)]);
  // the flag of Denmark on a white pole
  make("dannebrog",()=>{box(-.022,.022,-.022,.022,0,2.62,0);box(-.04,.04,-.04,.04,2.62,2.70,50);const x0=.03,z0=1.86,w=.94,h=.71,a=.30,b=.12;for(const[p,q,r,s]of[[0,a,0,(h-b)/2],[0,a,(h+b)/2,h],[a+b,w,0,(h-b)/2],[a+b,w,(h+b)/2,h]])box(x0+p,x0+q,-.012,.012,z0+r,z0+s,27,0,0,235);box(x0+a,x0+a+b,-.014,.014,z0,z0+h,0,0,0,240);box(x0,x0+w,-.013,.013,z0+(h-b)/2,z0+(h+b)/2,0,0,0,240)});
}
// height and half width of a model, for things that are carried over the map
export function sizeOf(H,A,n){
  const m=H.models[n];if(m.size)return m.size;const[a,c]=m.i,I=A["m.I"],P=A["m.P"];let h=0,w=0;for(let i=a;i<a+c;i++){const v=I[i]*3;h=Math.max(h,P[v+2]);w=Math.max(w,Math.abs(P[v]),Math.abs(P[v+1]))}return m.size=[h/32767*8,w/32767*8];
}

// ---------- ways through a town: the corners of its blocks are joined by the streets between them
const PITCH=3.05,COLS=[[[.66,.30,.24],[.30,.42,.60],[.74,.57,.28],[.38,.50,.34],[.54,.38,.30]],[[.40,.42,.50],[.58,.44,.40],[.62,.58,.50],[.36,.46,.44],[.50,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.90,.80,.52],[.44,.66,.50],[.92,.92,.90],[.56,.42,.66]]];
// dryWay: whether the way between two points stays on land
function net(tw,n,dryWay){
  const c=Math.cos(tw.a/1000),s=Math.sin(tw.a/1000),ox=tw.b[0][0]/100,oy=tw.b[0][1]/100,cell=b=>{const x=b[0]/100-ox,y=b[1]/100-oy;return[Math.round((x*c+y*s)/PITCH),Math.round((-x*s+y*c)/PITCH)]};
  const node=new Map(),key=(i,j)=>i*4096+j,at=(i,j,z)=>{const k=key(i,j);let q=node.get(k);if(!q){const u=(i-.5)*PITCH,v=(j-.5)*PITCH;node.set(k,q={x:ox+u*c-v*s,y:oy+u*s+v*c,z,to:new Set()})}return q},B=[];
  for(let k=0;k<n;k++){const b=tw.b[k],[i,j]=cell(b),z=b[2]/100,q=[at(i,j,z),at(i+1,j,z),at(i+1,j+1,z),at(i,j+1,z)];for(let e=0;e<4;e++){const o=q[(e+1)%4];if(dryWay([q[e].x,q[e].y],[o.x,o.y])){q[e].to.add(o);o.to.add(q[e])}}B.push({z:b[3],q})}
  return{B,all:[...node.values()].filter(q=>q.to.size)};
}
function route(a,b){                                                // the shortest way along the streets
  if(a===b)return[a];const from=new Map([[a,null]]),Q=[a];for(let i=0;i<Q.length;i++){const p=Q[i];if(p===b)break;for(const n of p.to)if(!from.has(n)){from.set(n,p);Q.push(n)}}
  if(!from.has(b))return null;const o=[];for(let p=b;p;p=from.get(p))o.push(p);return o.reverse();
}
// The walkers of town i: v = view of the area; sites = places of work outside the streets [x, y, z] (farms, stations, plants)
// in the clothes of their time: from 1850, 1900, 1950 and 1990 on
const WHO=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],time=t=>t<5?0:t<10?1:t<14?2:3;
export const HANDS=t=>t<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];           // the crews
export function walkers(tw,v,i,small,t=0,dry=()=>true,dryWay=()=>true){
  const n=blocksOf(tw,v),T=net(tw,n,dryWay),home=T.B.filter(b=>b.z>0&&b.z<4||b.z===5),work=T.B.filter(b=>b.z===4||b.z===0||b.z===1),out=[],C=COLS[v.age<2?0:v.age<4?1:2],sites=[...tw.s.H.slice(0,v.age<3?7:3),...(v.k.coal||v.k.gasst||v.k.woodst||v.k.oilst||v.k.nuclear?tw.s.S.slice(0,1):[])].map(p=>[p[0]/100,p[1]/100,p[2]/100]);
  for(let k=0;k<n;k++){
    const b=tw.b[k];
    if(b[3]!==0)continue;
    for(const [j,p] of marketPeople(tw,b,v,small).entries()){
      if(!dry(p.at[0],p.at[1]))continue;
      const person=anybody(t,b[5]+j,v.age);
      if(p.job==="serve")person.m=WHO[time(t)][j===0?2:1];
      person.k=p.scale*(/girl|boy/.test(person.m)?.63:.90);
      out.push({...person,at:p.at,job:p.job});
    }
  }
  const most=Math.round((small?46:80)*clamp(.35+n/22,.4,1.5));if(!home.length||!work.length)return out;
  for(let j=0;j<most;j++){
    const h=home[Math.floor(rand(i*97+j,11)*home.length)],a=h.q[Math.floor(rand(i*97+j,12)*4)],field=rand(i*97+j,13)<(v.age<2?.42:v.age<4?.18:.07)&&sites.length;let w=null,end=null;
    if(field){end=sites[Math.floor(rand(i*97+j,14)*sites.length)];let bd=1e9;for(const q of T.all){const d=Math.hypot(q.x-end[0],q.y-end[1]);if(d<bd){bd=d;w=q}}if(!w||!dryWay([w.x,w.y],end))continue}else w=work[Math.floor(rand(i*97+j,15)*work.length)].q[Math.floor(rand(i*97+j,16)*4)];
    const R=route(a,w);if(!R||R.length+(end?1:0)<2)continue;const side=(rand(i*97+j,17)<.5?-1:1)*(.361+.03*rand(i*97+j,37)),p=R.map((q,k)=>{const e=R[Math.min(R.length-1,k+1)],b=R[Math.max(0,k-1)],l=Math.hypot(e.x-b.x,e.y-b.y)||1;return[q.x-(e.y-b.y)/l*side,q.y+(e.x-b.x)/l*side,q.z]});if(end)p.push([end[0]+(rand(j,18)-.5)*1.2,end[1]+(rand(j,19)-.5)*1.2,end[2]]);
    const L=[0];for(let k=1;k<p.length;k++)L.push(L[k-1]+Math.hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]));const len=L[L.length-1];
    const m=field&&t<5?"farmer":WHO[time(t)][Math.floor(rand(j,20)*6)];
    const speed=.149+.083*rand(j,21),rest=3+7*rand(j,22);
    out.push({m,p,L,len,v:speed,rest,s:0,phase:rand(i*97+j,23)*(2*len/speed+2*rest),c:C[Math.floor(rand(j,24)*C.length)],k:(/girl|boy/.test(m)?.68:.95)+.12*rand(j,25)});
  }
  // some stand on the pavement near a corner and talk
  const ca=Math.cos(tw.a/1000),sa=Math.sin(tw.a/1000);
  // Friends at the fountain and people arriving for appointments. They use
  // the same rig, seasonal poses and era-specific clothing as other walkers.
  for(const [k,{type}] of districtLots(tw,v)){
    const b=tw.b[k], u=type==="parks"?.05:type==="services"?-.39:.82;
    const y=type==="parks"?-.87:type==="services"?-1.10:-1.19;
    const angle=frontage(tw),cs=Math.cos(angle),sn=Math.sin(angle);
    for(const side of [-1,1]){
      const x=u+side*.185,dir=angle+(side>0?Math.PI:0);
      const who=anybody(t,i*97+k*2+side,v.age);
      out.push({...who,at:[b[0]/100+x*cs-y*sn,b[1]/100+x*sn+y*cs,b[2]/100+.07,dir]});
    }
  }
  if(T.all.length)for(let j=0;j<(small?7:12);j++){const q=T.all[Math.floor(rand(i*53+j,31)*T.all.length)],e=rand(i*53+j,32)<.5?-1:1,f=rand(i*53+j,38)<.5?-1:1,turned=rand(i*53+j,39)<.5,at=l=>{const u=turned?f*l:e*.345,v=turned?e*.345:f*l;return[q.x+u*ca-v*sa,q.y+u*sa+v*ca]},A=at(.62),B=at(1.10);if(!dry(...A)||!dry(...B))continue;
    const a=Math.atan2(B[1]-A[1],B[0]-A[0]);for(const s of[1,-1]){const p=s>0?A:B;out.push({m:WHO[time(t)][Math.floor(rand(j*2+(s>0?1:0),33)*5)],at:[p[0],p[1],q.z+PAVEMENT,a+(s>0?0:Math.PI)],phase:9*rand(j*2+(s>0?1:0),34),c:C[Math.floor(rand(j*2+(s>0?1:0),35)*C.length)],k:.95+.12*rand(j,36)})}}
  // Two blocks sharing a street corner need not have the same elevation.
  // Keep the feet on the actual pavement and ease onto raised foundation
  // edges before the crossing, particularly on the hills of Bornholm.
  if(n>tw.core){
    const lots=tw.b.slice(tw.core,n);
    const pavement=(x,y,z)=>{
      let level=-Infinity;
      for(const b of lots){
        const dx=x-b[0]/100,dy=y-b[1]/100;
        const edge=Math.max(Math.abs(dx*ca+dy*sa),Math.abs(dy*ca-dx*sa))-PITCH*.5;
        if(edge>=.30)continue;
        const top=b[2]/100+.05;
        if(edge<=0)level=Math.max(level,top);
        else if(top>z)level=Math.max(level,z+(top-z)*(1-edge/.30));
      }
      return level===-Infinity?z:level;
    };
    for(const w of out){
      if(w.at)w.at[2]=pavement(w.at[0],w.at[1],w.at[2]);
      else w.pavement=pavement;
    }
  }
  return out;
}
// somebody of the time t: the figure, the colour of the clothes and the height
export const anybody=(t,j,age=0)=>{const m=WHO[time(t)][Math.floor(rand(j,40)*6)],C=COLS[age<2?0:age<4?1:2];return{m,c:C[Math.floor(rand(j,41)*C.length)],k:(/girl|boy/.test(m)?.68:.95)+.12*rand(j,42),phase:9*rand(j,43)}};
// where a walker is at time T: home, on the way, at work, on the way back; null while it is inside. Gives the place, the direction, how much of it comes out of a door, the way so far, and what it does
export function placeOf(w,T){
  if(w.job){
    const [x,y,z,a]=w.at,serve=w.job==="serve",cycle=Math.sin(T*.82+w.phase);
    // Both sides look between the goods and each other. The selling hand
    // reaches across the table and customers only occasionally reach back.
    return [x,y,z,a+.18*cycle,1,0,serve||cycle>.64?SERVE:STAND];
  }
  if(w.at){
    const [x,y,z,a]=w.at,phase=w.phase||0;
    // Cargo workers rest between jobs. Neighbours turn to watch the street
    // and wave in short bursts instead of holding a hand up for five seconds.
    const wave=Math.sin(T*.43+phase*3)>.941;
    const act=w.act!==undefined?(Math.sin(T*.59+phase)>.84?STAND:w.act):wave?WAVE:STAND;
    return [x,y,z,a+(act===STAND?.17:.06)*Math.sin(T*.72+phase),1,0,act];
  }
  const walk=w.len/w.v,cycle=2*walk+2*w.rest;let t=(T+w.phase)%cycle,d,back=false;if(t<w.rest)return null;t-=w.rest;if(t<walk)d=t*w.v;else{t-=walk;if(t<w.rest)return null;t-=w.rest;d=w.len-t*w.v;back=true}
  const L=w.L;let a=0;while(a<L.length-2&&L[a+1]<d)a++;const p=w.p[a],q=w.p[a+1],l=L[a+1]-L[a]||1,f=clamp((d-L[a])/l,0,1);
  let dx=q[0]-p[0],dy=q[1]-p[1],x=p[0]+dx*f,y=p[1]+dy*f;
  const z=p[2]+(q[2]-p[2])*f+PAVEMENT;
  // Follow a short quadratic arc at a junction instead of snapping through
  // a right angle. The tangent also steers the body as it leaves the kerb.
  const j=f<.5?a:a+1;
  if(j>0&&j<L.length-1){
    const l0=L[j]-L[j-1],l1=L[j+1]-L[j],r=Math.min(.29,l0*.49,l1*.49);
    if(Math.abs(d-L[j])<r){
      const b=w.p[j],c=w.p[j-1],e=w.p[j+1],u=.5+.5*(d-L[j])/r,v=1-u;
      const ax=(b[0]-c[0])/l0,ay=(b[1]-c[1])/l0,bx=(e[0]-b[0])/l1,by=(e[1]-b[1])/l1;
      x=b[0]+r*(u*u*bx-v*v*ax);y=b[1]+r*(u*u*by-v*v*ay);
      dx=v*ax+u*bx;dy=v*ay+u*by;
    }
  }
  return[x,y,w.pavement?w.pavement(x,y,z):z,Math.atan2(dy,dx)+(back?Math.PI:0),Math.min(1,d*3,(w.len-d)*3),back?w.len-d:d,WALK];
}
