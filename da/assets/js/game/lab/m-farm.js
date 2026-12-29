// The sea table: a tray of water with nine small wind turbines that one takes with the finger and puts somewhere else. The smoke behind each rotor drifts with the wind of its wake, as slow and as wide as the
// equation says; the turbines themselves are drawn twice as large as they would be on this sea.
import {at,rx,ry,rz,size,chain} from "../../../../../assets/js/game/lab/rig.js";
import {bench,fresh,seeds,clamp} from "../../../../../assets/js/game/lab/parts.js";
import {FIELD,WRECK,WAKE,V80} from "./e-farm.js";
const PI=Math.PI,K=.00222,W=1.72,D=1.60,Z=.10,HUB=.40,R=.185,CX=-.06,VX=2.10,VY=-1.74;                          // metres to the units of the bench; half of the tray; height of the water; the turbines
const X=x=>CX+x*K,Y=y=>y*K*.92,back=(x,y)=>[(x-CX)/K,y/K/.92];
export const cam={x:.62,y:-.10,z:.10,half:1.50,wide:2.70,d:10.5,az:-14,el:47,lo:22,hi:72},box={x:0,y:0,r:2.75,h:1.5};
export function make(k){
  k.use("bench",0).on(at(0,0,-.16),()=>k.box(6.4,4.2,.16,.02));
  // the tray: painted deep blue inside, a frame of oak, brass at the corners
  k.use("blue").on(at(CX,0,0),()=>k.box(2*W,2*D,.03,.004));k.use("oak");for(const s of[-1,1]){k.on(at(CX,s*(D+.05),0),()=>k.box(2*W+.24,.11,.19,.018));k.on(at(CX+s*(W+.06),0,0),()=>k.box(.11,2*D+.02,.19,.018))}
  k.use("brass");for(const a of[-1,1])for(const b of[-1,1])k.on(at(CX+a*(W+.055),b*(D+.05),.185),()=>k.box(.16,.15,.014,.004));
  k.use("sea");{const N=8,rows=[];for(let i=0;i<=N;i++){const y=-D+2*D*i/N,r=[];for(let j=0;j<=N;j++)r.push([CX-W+2*W*j/N,y,Z,y*1.1,.06]);rows.push(r)}k.sheet(rows)}
  // the border of the field: buoys and a line between them; the wreck, with its own ring of buoys
  const B=FIELD.map(p=>[X(p[0]),Y(p[1]),Z+.02]);k.use("cream");B.forEach((p,i)=>{const q=B[(i+1)%B.length],n=Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/.115);for(let j=1;j<n;j++){const t=j/n;k.on(at(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,Z+.004),()=>k.ball(.013,8))}});
  for(const p of B){k.use("red").on(at(p[0],p[1],Z-.01),()=>k.lathe([[0,0],[.034,.006],[.042,.03],[.018,.085],[.010,.13],[0,.135]],14))}
  const[wx,wy,wr]=WRECK;for(let i=0;i<9;i++){const a=2*PI*i/9;k.use("glow").on(at(X(wx+wr*Math.cos(a)),Y(wy+wr*Math.sin(a)),Z),()=>k.ball(.019,10))}
  k.on(chain(at(X(wx)-.02,Y(wy),Z-.015),rz(.6),rx(.42),ry(.10)),()=>{k.use("dark").plate([[-.20,-.045],[.10,-.055],[.21,0],[.10,.055],[-.20,.045]],.07,.008);k.use("wet").on(at(-.10,0,.07),()=>k.box(.09,.06,.045,.006));k.use("iron").rod([.04,0,.05],[.04,0,.25],.007)});
  // north: a small N of brass in the far frame; the vane shows where the wind goes
  k.use("brass").on(at(CX,D+.05,.192),()=>{k.on(at(-.028,0,0),()=>k.box(.012,.07,.008,.002));k.on(at(.028,0,0),()=>k.box(.012,.07,.008,.002));k.bar([-.026,.030,.004],[.026,-.030,.004],.012,.008,.001)});
  k.use("dark").on(at(VX,VY,0),()=>k.lathe([[.15,0],[.15,.03],[.05,.06],[.03,.12],[0,.12]],22));k.use("steel").on(at(VX,VY,.1),()=>k.cyl(.012,.42,{n:12}));
  k.use("brass",19);k.rod([-.19,0,0],[.17,0,0],.011);k.on(chain(at(.16,0,0),ry(PI/2)),()=>k.lathe([[.045,0],[0,.10]],14));k.on(chain(at(-.13,0,0),rx(PI/2),at(0,0,-.006)),()=>k.plate([[-.10,-.055],[.02,0],[-.10,.055],[-.06,0]],.012,.002));k.on(at(0,0,-.03),()=>k.ball(.022,12));
  // nine turbines: node 1 to 9 = foot, tower and nacelle, turned into the wind; node 10 to 18 = rotor
  for(let n=1;n<=9;n++){k.use("brass",n).on(at(0,0,0),()=>k.lathe([[.030,-.06],[.030,.035],[.018,.045],[0,.045]],14));k.use("white").on(at(0,0,.04),()=>k.lathe([[.0165,0],[.010,HUB-.05],[0,HUB-.05]],12));k.on(at(0,0,HUB),()=>k.on(ry(PI/2),()=>k.lathe([[0,-.028],[.017,-.026],[.021,.0],[.019,.055],[0,.062]],12)));
    k.use("white",9+n);k.on(ry(-PI/2),()=>k.lathe([[.016,-.012],[.014,.012],[0,.024]],10));for(let i=0;i<3;i++)k.on(rx(2*PI*i/3),()=>k.on(chain(at(-.004,0,.008),size(.34,1,1)),()=>k.lathe([[.010,0],[.017,.03],[.012,.10],[.005,R-.01],[0,R]],7)))}
}
const N=20,Q=seeds(9*N,3);
export const state=()=>({t:0,a:Array(9).fill(0),w:270,z:Array(9).fill(0),u:Array(9).fill(9)});
export function run(rig,M,S,dt){
  const L=fresh(rig.live);M.t+=dt;rig.t=M.t;let d=((S.w-M.w+540)%360)-180;M.w+=d*Math.min(1,dt*7);const a=(270-M.w)*PI/180,dx=Math.cos(a),dy=Math.sin(a);                                       // the wind blows to (dx, dy)
  rig.glow(1,1,.55,.12,.75+.25*Math.sin(M.t*2.4));const P=S.Q,U=S.u,dots=[];rig.node(19,chain(at(VX,VY,.55),rz(a+.06*Math.sin(M.t*2.1))));
  for(let i=0;i<9;i++){const held=S.held===i,up=held?.10:0;M.z[i]+=(up-M.z[i])*Math.min(1,dt*12);M.a[i]+=dt*(U[i]/9)*7;const x=X(P[i][0]),y=Y(P[i][1]),z=Z+M.z[i],s=held||S.pick===i?1.16:1;rig.node(1+i,chain(at(x,y,z),rz(a),size(s)));rig.node(10+i,chain(at(x,y,z),rz(a),size(s),at(-.034,0,HUB),rx(M.a[i]+i)));
    // a ring on the water under the turbine that one holds; red where nobody may stand
    if(held||S.pick===i){L.use(S.bad&&held?"red":"brass",0).on(at(x,y,Z+.006),()=>L.ring(.085,.10,.008,{n:26}))}
    // smoke of the wake: starts at the rotor, drifts with the slow wind, spreads as the wake does
    for(let j=0;j<N;j++){const q=Q[i*N+j],g=M.s?.[i*N+j]??(M.s??=Float32Array.from({length:9*N},(_,n)=>Q[n][0]))[i*N+j],w=1-Math.sqrt(1-.8),far=1150*g,wide=V80.D/2+WAKE*far,v=1-w*(V80.D/2/wide)**2;let n=g+dt*v*(U[i]/9)*.21;if(n>1)n-=1;M.s[i*N+j]=n;
      const c=2*(q[1]-.5)*wide*1.55,px=P[i][0]+dx*far-dy*c,py=P[i][1]+dy*far+dx*c,sx=X(px),sy=Y(py);if(Math.abs(sx-CX)>W-.02||Math.abs(sy)>D-.02)continue;dots.push({x:sx,y:sy,z:z+HUB*(.60+.42*(q[2]-.5)),s:.050+.095*g,a:.95*Math.min(1,.25+(1-v)/w)*(1-g*g*g)*Math.min(1,g*16)*(U[i]/9),b:1,k:0})}}
  rig.dots=dots;
}
// ---------- hands on the sea: which turbine lies under the finger, and where the finger is on the water
export function grab(rig,S,u,v){const r=rig.c.width/rig.c.height;let b=-1,m=.013;S.Q.forEach((p,i)=>{for(const h of[.02,HUB*.55,HUB]){const q=rig.spot([X(p[0]),Y(p[1]),Z+h]),d=((q[0]-u)*r)**2+(q[1]-v)**2;if(d<m){m=d;b=i}}});return b}
export function reach(rig,u,v,h=Z){const p=rig.pick(u,v,h);return p&&back(p[0],p[1])}
/* made by a program from /assets/js/game/lab/m-farm.js, sha256 70952b08e337aad8 */
