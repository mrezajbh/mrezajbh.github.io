// People of the living map: small figures that walk from home to work and back along the streets of the town in view, builders, and a crane for the building sites.
// They are drawings of the game. How many figures walk follows the size of the town; no figure stands for a counted number of people.
import {rand,blocksOf} from "./town.js";
const clamp=(x,a,b)=>x<a?a:x>b?b:x;

// ---------- the figures: made of a few boxes, added to the packed models (position / 8 in 16 bits, normal in two bytes, colour of the palette, kind of surface, shade)
export function figures(H,A){
  const P=[],N=[],C=[],K=[],S=[],U=[],I=[],v0=A["m.P"].length/3,i0=A["m.I"].length,q=x=>Math.round(x/8*32767);
  const quad=(p,n,c,k,s)=>{const b=v0+P.length/3;for(const[i,x]of p.entries()){P.push(q(x[0]),q(x[1]),q(x[2]));N.push(n[0]*127,n[1]*127);C.push(c);K.push(k);S.push(s[i]);U.push(0,0)}I.push(b,b+1,b+2,b,b+2,b+3)};
  // a block: x, y and z from and to, colour, kind of surface; t = how much smaller the top is
  const box=(x0,x1,y0,y1,z0,z1,c,k=0,t=0,dark=150)=>{const X0=x0+t,X1=x1-t,Y0=y0+t,Y1=y1-t,s=[dark,dark,245,245];
    quad([[x0,y0,z0],[x1,y0,z0],[X1,Y0,z1],[X0,Y0,z1]],[0,-1],c,k,s);quad([[x1,y0,z0],[x1,y1,z0],[X1,Y1,z1],[X1,Y0,z1]],[1,0],c,k,s);quad([[x1,y1,z0],[x0,y1,z0],[X0,Y1,z1],[X1,Y1,z1]],[0,1],c,k,s);quad([[x0,y1,z0],[x0,y0,z0],[X0,Y0,z1],[X0,Y1,z1]],[-1,0],c,k,s);quad([[X0,Y0,z1],[X1,Y0,z1],[X1,Y1,z1],[X0,Y1,z1]],[0,0],c,k,[255,255,255,255])};
  // a turned body: rings of radius and height, seen from outside
  const oct=([x,y,z])=>{const l=Math.abs(x)+Math.abs(y)+Math.abs(z);x/=l;y/=l;return z>=0?[x,y]:[(1-Math.abs(y))*(x<0?-1:1),(1-Math.abs(x))*(y<0?-1:1)]};
  const turned=(L,c,k=0,ox=0,oy=0,n=10,dark=170)=>{for(let j=0;j<L.length-1;j++){const[r0,z0]=L[j],[r1,z1]=L[j+1],s0=j?235:dark,s1=245;for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319,m=(a+b)/2,p=(r,t,z)=>[ox+r*Math.cos(t),oy+r*Math.sin(t),z];quad([p(r0,a,z0),p(r0,b,z0),p(r1,b,z1),p(r1,a,z1)],oct([Math.cos(m)*(z1-z0),Math.sin(m)*(z1-z0),r0-r1+1e-4]),c,k,[s0,s0,s1,s1])}}};
  const make=(n,f)=>{const a=i0+I.length;f();H.models[n]={i:[a,i0+I.length-a],f:[40,20]}};
  const body=(legs,torso,k,head)=>{box(-.035,.035,-.045,-.006,0,.13,legs);box(-.035,.035,.006,.045,0,.13,legs);box(-.045,.045,-.06,.06,.12,.265,torso,k,.012);box(-.035,.035,-.034,.034,.27,.345,4,0,.006,210);head()};
  make("man",()=>body(10,0,9,()=>box(-.038,.036,-.038,.038,.33,.365,46)));
  make("woman",()=>{box(-.055,.055,-.06,.06,0,.17,0,9,.018);box(-.042,.042,-.05,.05,.16,.265,0,9,.01);box(-.034,.034,-.034,.034,.27,.345,4,0,.006,210);box(-.042,.034,-.04,.04,.30,.362,19)});
  make("builder",()=>{body(32,29,0,()=>{box(-.05,.06,-.048,.048,.335,.352,28);box(-.04,.04,-.04,.04,.35,.40,28,0,.012)});box(.02,.05,.06,.085,.02,.30,20)});
  // a builder as a game piece: shown large while a crew is carried to another town
  make("pawn",()=>{for(const[x,y,f]of[[0,-.10,1],[-.40,.20,.90],[.40,.20,.90]]){const t=(L,c)=>turned(L.map(([r,z])=>[r*f,z*f]),c,0,x,y,12);t([[.235,0],[.235,.05],[.20,.09]],32);t([[.20,.09],[.165,.34],[.175,.52],[.14,.62],[.05,.66]],29);t([[.182,.40],[.182,.45]],28);t([[.05,.63],[.125,.70],[.150,.79],[.135,.86]],4);t([[.20,.850],[.20,.872],[.160,.885],[.150,.96],[.10,1.02],[0,1.045]],28)}});
  make("crane",()=>{box(-.10,.10,-.10,.10,0,.08,8);box(-.045,.045,-.045,.045,.08,2.1,28);box(-.07,.07,-.07,.07,2.1,2.28,11);box(-1.35,.55,-.03,.03,2.28,2.35,28);box(.36,.56,-.07,.07,2.12,2.28,9);box(-.03,.03,-.03,.03,2.35,2.62,28);box(-1.0,-.985,-.008,.008,1.35,2.28,10);box(-1.06,-.92,-.05,.05,1.25,1.36,53)});
  make("ring",()=>{const n=28,r0=.80,r1=1;for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319,c=Math.cos,s=Math.sin;quad([[r0*c(a),r0*s(a),0],[r1*c(a),r1*s(a),0],[r1*c(b),r1*s(b),0],[r0*c(b),r0*s(b),0]],[0,0],29,0,[255,255,255,255])}});
  const join=(n,T,x)=>{const o=new T(A[n].length+x.length);o.set(A[n]);o.set(x,A[n].length);A[n]=o};
  join("m.P",Int16Array,P);join("m.N",Int8Array,N);join("m.C",Uint8Array,C);join("m.K",Uint8Array,K);join("m.S",Uint8Array,S);join("m.U",Int8Array,U);join("m.I",Uint16Array,I);
}
// height and half width of a model, for things that are carried over the map
export function sizeOf(H,A,n){
  const m=H.models[n];if(m.size)return m.size;const[a,c]=m.i,I=A["m.I"],P=A["m.P"];let h=0,w=0;for(let i=a;i<a+c;i++){const v=I[i]*3;h=Math.max(h,P[v+2]);w=Math.max(w,Math.abs(P[v]),Math.abs(P[v+1]))}return m.size=[h/32767*8,w/32767*8];
}

// ---------- ways through a town: the corners of its blocks are joined by the streets between them
const PITCH=3.05,COLS=[[[.42,.36,.30],[.55,.50,.42],[.36,.40,.46],[.62,.55,.44],[.33,.30,.28]],[[.40,.42,.50],[.58,.44,.40],[.62,.58,.50],[.36,.46,.44],[.50,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.90,.80,.52],[.44,.66,.50],[.92,.92,.90],[.56,.42,.66]]];
function net(tw,n){
  const c=Math.cos(tw.a/1000),s=Math.sin(tw.a/1000),ox=tw.b[0][0]/100,oy=tw.b[0][1]/100,cell=b=>{const x=b[0]/100-ox,y=b[1]/100-oy;return[Math.round((x*c+y*s)/PITCH),Math.round((-x*s+y*c)/PITCH)]};
  const node=new Map(),key=(i,j)=>i*4096+j,at=(i,j,z)=>{const k=key(i,j);let q=node.get(k);if(!q){const u=(i-.5)*PITCH,v=(j-.5)*PITCH;node.set(k,q={x:ox+u*c-v*s,y:oy+u*s+v*c,z,to:new Set()})}return q},B=[];
  for(let k=0;k<n;k++){const b=tw.b[k],[i,j]=cell(b),z=b[2]/100,q=[at(i,j,z),at(i+1,j,z),at(i+1,j+1,z),at(i,j+1,z)];for(let e=0;e<4;e++){q[e].to.add(q[(e+1)%4]);q[(e+1)%4].to.add(q[e])}B.push({z:b[3],q})}
  return{B,all:[...node.values()]};
}
function route(a,b){                                                // the shortest way along the streets
  if(a===b)return[a];const from=new Map([[a,null]]),Q=[a];for(let i=0;i<Q.length;i++){const p=Q[i];if(p===b)break;for(const n of p.to)if(!from.has(n)){from.set(n,p);Q.push(n)}}
  if(!from.has(b))return null;const o=[];for(let p=b;p;p=from.get(p))o.push(p);return o.reverse();
}
// The walkers of town i: v = view of the area; sites = places of work outside the streets [x, y, z] (farms, stations, plants)
export function walkers(tw,v,i,small){
  const n=blocksOf(tw,v),T=net(tw,n),home=T.B.filter(b=>b.z>0&&b.z<4||b.z===5),work=T.B.filter(b=>b.z===4||b.z===0||b.z===1),out=[],C=COLS[v.age<2?0:v.age<4?1:2],sites=[...tw.s.H.slice(0,v.age<3?7:3),...(v.k.coal||v.k.gasst||v.k.woodst||v.k.oilst||v.k.nuclear?tw.s.S.slice(0,1):[])].map(p=>[p[0]/100,p[1]/100,p[2]/100]);
  const most=Math.round((small?46:80)*clamp(.35+n/22,.4,1.5));if(!home.length||!work.length)return out;
  for(let j=0;j<most;j++){
    const h=home[Math.floor(rand(i*97+j,11)*home.length)],a=h.q[Math.floor(rand(i*97+j,12)*4)],field=rand(i*97+j,13)<(v.age<2?.42:v.age<4?.18:.07)&&sites.length;let w=null,end=null;
    if(field){end=sites[Math.floor(rand(i*97+j,14)*sites.length)];let bd=1e9;for(const q of T.all){const d=Math.hypot(q.x-end[0],q.y-end[1]);if(d<bd){bd=d;w=q}}}else w=work[Math.floor(rand(i*97+j,15)*work.length)].q[Math.floor(rand(i*97+j,16)*4)];
    const R=route(a,w);if(!R||R.length+(end?1:0)<2)continue;const side=(rand(i*97+j,17)-.5)*.5,p=R.map((q,k)=>{const e=R[Math.min(R.length-1,k+1)],b=R[Math.max(0,k-1)],l=Math.hypot(e.x-b.x,e.y-b.y)||1;return[q.x-(e.y-b.y)/l*side,q.y+(e.x-b.x)/l*side,q.z]});if(end)p.push([end[0]+(rand(j,18)-.5)*1.2,end[1]+(rand(j,19)-.5)*1.2,end[2]]);
    const L=[0];for(let k=1;k<p.length;k++)L.push(L[k-1]+Math.hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]));const len=L[L.length-1];
    out.push({m:rand(j,20)<.5?"man":"woman",p,L,len,v:.55+.35*rand(j,21),rest:3+7*rand(j,22),s:0,phase:rand(i*97+j,23)*(2*len/.7+16),c:C[Math.floor(rand(j,24)*C.length)],k:.95+.2*rand(j,25)});
  }
  return out;
}
// where a walker is at time T: home, on the way, at work, on the way back; null while it is inside
export function placeOf(w,T){
  const walk=w.len/w.v,cycle=2*walk+2*w.rest;let t=(T+w.phase)%cycle,d,back=false;if(t<w.rest)return null;t-=w.rest;if(t<walk)d=t*w.v;else{t-=walk;if(t<w.rest)return null;t-=w.rest;d=w.len-t*w.v;back=true}
  const L=w.L;let a=0;while(a<L.length-2&&L[a+1]<d)a++;const p=w.p[a],q=w.p[a+1],l=L[a+1]-L[a]||1,f=clamp((d-L[a])/l,0,1);
  return[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,p[2]+(q[2]-p[2])*f+.05+.022*Math.abs(Math.sin((T+w.phase)*9*w.v)),Math.atan2(q[1]-p[1],q[0]-p[0])+(back?Math.PI:0),Math.min(1,d*3,(w.len-d)*3)];
}
