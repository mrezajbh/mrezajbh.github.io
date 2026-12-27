// The workbench of the laboratory: a small program that draws machines in 3D and lets them move. A machine is put together from turned, sawn and bent parts (class Kit); each part hangs on a
// node, and the experiment turns and moves the nodes (class Rig). The light comes from one window, with real shadows. Nothing here knows physics: what moves, and how fast, comes from physics.js.
// Directions: x to the right, y away from the viewer, z up.
// ---------- turns and places: twelve numbers, three rows of four
export const ONE=[1,0,0,0,0,1,0,0,0,0,1,0];
export const mul=(a,b)=>{const o=new Array(12);for(let r=0;r<12;r+=4)for(let c=0;c<4;c++)o[r+c]=a[r]*b[c]+a[r+1]*b[4+c]+a[r+2]*b[8+c]+(c===3?a[r+3]:0);return o};
export const at=(x=0,y=0,z=0)=>[1,0,0,x,0,1,0,y,0,0,1,z],size=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0];
export const rx=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,-s,0,0,s,c,0]},ry=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,0,1,0,0,-s,0,c,0]},rz=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,0,s,c,0,0,0,0,1,0]};
export const chain=(...m)=>m.reduce(mul),put=(m,p)=>[0,4,8].map(r=>m[r]*p[0]+m[r+1]*p[1]+m[r+2]*p[2]+m[r+3]);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(a[0],a[1],a[2])||1e-9;return[a[0]/l,a[1]/l,a[2]/l]};
// a frame whose z axis runs from a to b
export const along=(a,b)=>{const z=unit(sub(b,a)),x=unit(cross(Math.abs(z[1])<.95?[0,1,0]:[1,0,0],z)),y=cross(z,x);return[x[0],y[0],z[0],a[0],x[1],y[1],z[1],a[1],x[2],y[2],z[2],a[2]]};
export const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
// a smooth line through points
export function curve(P,n=8){const o=[],g=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];o.push([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}o.push(P[P.length-1]);return o}
// ---------- materials: colour, metal, how rough, what grain
const hex=c=>[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});
const WOOD=1,PAINT=2,TURNED=3,STONE=4,BRICK=5,CLOTH=6,DIAL=7,GLASS=8,WATER=9,MIST=10,LIGHT=11;
export const MATS={
  oak:["#a67a48",0,.55,WOOD,1],pine:["#cba874",0,.6,WOOD,1.1],dark:["#5c3a20",0,.42,WOOD,1],wet:["#6b4c30",0,.34,WOOD,1.2],bench:["#8a5c36",0,.44,WOOD,.6],
  iron:["#2b2f33",.15,.5,PAINT,1],green:["#1e4a3a",0,.34,PAINT,1],red:["#8e2a1f",0,.36,PAINT,1],blue:["#1f4568",0,.36,PAINT,1],cream:["#e6dcc3",0,.45,PAINT,1],grey:["#7d868c",0,.42,PAINT,1],white:["#eef0ee",0,.38,PAINT,1],black:["#17191b",0,.38,PAINT,1],
  steel:["#c3c8cc",1,.24,TURNED,1],brass:["#d9a94a",1,.26,TURNED,1],copper:["#d5784f",1,.28,TURNED,1],lead:["#8d9499",1,.5,PAINT,1],
  stone:["#a39c90",0,.9,STONE,1],brick:["#9a4a35",0,.88,BRICK,1],cloth:["#e9e0cb",0,.95,CLOTH,1],leather:["#5a3a22",0,.62,CLOTH,2.2],paper:["#f4ead2",0,.9,DIAL,1],felt:["#28513f",0,1,CLOTH,3],
  glass:["#dff0ee",0,.04,GLASS,1],water:["#6fa6a4",0,.05,WATER,1],sea:["#2f6f8c",0,.06,WATER,0],steam:["#ffffff",0,1,MIST,1],glow:["#ffb454",0,1,LIGHT,1],glow2:["#ffb454",0,1,LIGHT,2],glow3:["#ffb454",0,1,LIGHT,3],glow4:["#ffb454",0,1,LIGHT,4],glow5:["#ffb454",0,1,LIGHT,5],     // five lamps, each with its own strength (Rig.glow)
};
const NAMES=Object.keys(MATS),MID=Object.fromEntries(NAMES.map((n,i)=>[n,i])),CLEAR=new Set(NAMES.filter(n=>MATS[n][3]>=GLASS&&MATS[n][3]<LIGHT));
// ---------- parts
export class Kit{
  constructor(){this.v=[];this.i=[];this.j=[];this.m=ONE;this.k=0;this.n=0;this.d=this.i;this.count=0}
  // from here on: this material, this node
  use(mat,node){if(mat){this.k=MID[mat];this.d=CLEAR.has(mat)?this.j:this.i}if(node!==undefined)this.n=node;return this}
  // everything that f makes is turned and moved by m
  on(m,f){const o=this.m;this.m=mul(o,m);f(this);this.m=o;return this}
  pt(p,n,q){const m=this.m,a=p[0],b=p[1],c=p[2],x=n[0],y=n[1],z=n[2],g=q||p;let u=m[0]*x+m[1]*y+m[2]*z,v=m[4]*x+m[5]*y+m[6]*z,w=m[8]*x+m[9]*y+m[10]*z;const l=Math.hypot(u,v,w)||1;this.v.push(m[0]*a+m[1]*b+m[2]*c+m[3],m[4]*a+m[5]*b+m[6]*c+m[7],m[8]*a+m[9]*b+m[10]*c+m[11],u/l,v/l,w/l,g[0],g[1],g[2],this.k,this.n);return this.count++}
  tri(a,b,c){this.d.push(a,b,c)}
  quad(a,b,c,d){this.d.push(a,b,c,a,c,d)}
  // a box that stands on z = 0, its middle at x = y = 0, with soft edges; the grain runs along its longest side
  box(w,d,h,b=Math.min(w,d,h)*.08){
    const s=[w/2,d/2,h/2],L=w>=d&&w>=h?[0,1,2]:d>=h?[1,0,2]:[2,1,0],I={},o=(this.count*7.31)%5;b=Math.min(b,...s.map(x=>x*.9));
    for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])for(let a=0;a<3;a++){const g=[x,y,z],p=g.map((e,i)=>e*(s[i]-(i===a?0:b))),n=[0,0,0];n[a]=g[a];p[2]+=h/2;const r=[p[0],p[1],p[2]-h/2];I[[x,y,z,a]]=this.pt(p,n,[r[L[0]]+o,r[L[1]]+o*.37,r[L[2]]+o*.61])}
    for(let a=0;a<3;a++){const[b1,c1]=[(a+1)%3,(a+2)%3],K=(s0,u,v)=>{const g=[0,0,0];g[a]=s0;g[b1]=u;g[c1]=v;return I[[...g,a]]};for(const q of[-1,1])this.quad(K(q,-1,-1),K(q,1,-1),K(q,1,1),K(q,-1,1));
      for(const u of[-1,1])for(const v of[-1,1]){const G=(t,ax)=>{const g=[0,0,0];g[a]=t;g[b1]=u;g[c1]=v;return I[[...g,ax]]};this.quad(G(-1,b1),G(1,b1),G(1,c1),G(-1,c1))}}
    for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])this.tri(I[[x,y,z,0]],I[[x,y,z,1]],I[[x,y,z,2]]);return this}
  // a plank or bar from a to b
  bar(a,b,w,d,e){const l=far(a,b);return this.on(along(a,b),()=>this.box(w,d,l,e))}
  // turned on a lathe: P = [[radius, height] …] from the foot to the top; soft where the outline bends by less than about 40 degrees
  lathe(P,n=32,from=0,to=2*Math.PI){
    const m=P.length,N=[];for(let i=0;i<m-1;i++){const a=P[i+1][0]-P[i][0],b=P[i+1][1]-P[i][1],l=Math.hypot(a,b)||1;N.push([b/l,-a/l])}
    const ring=(p,q)=>{const r=[];for(let j=0;j<=n;j++){const t=from+(to-from)*j/n,c=Math.cos(t),s=Math.sin(t);r.push(this.pt([p[0]*c,p[0]*s,p[1]],[q[0]*c,q[0]*s,q[1]]))}return r};
    const mix=(a,b)=>{if(!a||!b||a[0]*b[0]+a[1]*b[1]<.76)return null;const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};let top=ring(P[0],N[0]);
    for(let i=0;i<m-1;i++){const s=mix(N[i],N[i+1]),up=ring(P[i+1],s||N[i]);for(let j=0;j<n;j++)this.quad(top[j],top[j+1],up[j+1],up[j]);top=i<m-2?s?up:ring(P[i+1],N[i+1]):null}return this}
  cyl(r,h,o={}){const{b=Math.min(r,h)*.08,n=Math.max(12,Math.min(48,Math.round(14+r*40))),r2=r}=o;return this.lathe([[0,0],[r-b,0],[r,b],[r2,h-b],[r2-b,h],[0,h]],n)}
  // a ring with the inner radius a and the outer radius c
  ring(a,c,h,o={}){const{b=Math.min(c-a,h)*.12,n=48}=o;return this.lathe([[a+b,0],[c-b,0],[c,b],[c,h-b],[c-b,h],[a+b,h],[a,h-b],[a,b],[a+b,0]],n)}
  ball(r,n=20,k=1){const P=[];for(let i=0;i<=n/2;i++){const t=-Math.PI/2+Math.PI*i/(n/2);P.push([Math.max(0,r*Math.cos(t)),r*k*Math.sin(t)])}return this.lathe(P,n)}
  // a round bar or pipe between two points, with straight ends
  rod(a,b,r,o={}){return this.on(along(a,b),()=>this.cyl(r,far(a,b),{b:r*.15,n:Math.max(8,Math.min(28,Math.round(8+r*60))),...o}))}
  // a pipe along a line of points
  pipe(P,r,n=10,ends=true){
    let t=unit(sub(P[1],P[0])),u=unit(cross(Math.abs(t[2])<.9?[0,0,1]:[1,0,0],t)),len=0,old=null;const R=typeof r==="function"?r:()=>r;
    P.forEach((p,i)=>{const d=unit(sub(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)]));u=unit(sub(u,d.map(x=>x*dot(u,d))));const v=cross(d,u);if(i)len+=far(p,P[i-1]);const ring=[],q=R(i/(P.length-1));for(let j=0;j<=n;j++){const a=2*Math.PI*j/n,c=Math.cos(a),s=Math.sin(a),k=[0,1,2].map(e=>u[e]*c+v[e]*s);ring.push(this.pt([0,1,2].map(e=>p[e]+k[e]*q),k,[len,c*q,s*q]))}
      if(old)for(let j=0;j<n;j++)this.quad(old[j],old[j+1],ring[j+1],ring[j]);old=ring;if(ends&&(i===0||i===P.length-1)){const w=i?d:d.map(x=>-x),m=this.pt(p,w),e=[];for(let j=0;j<=n;j++){const a=2*Math.PI*j/n;e.push(this.pt([0,1,2].map(z=>p[z]+(u[z]*Math.cos(a)+v[z]*Math.sin(a))*q),w))}for(let j=0;j<n;j++)this.tri(m,e[j],e[j+1])}});return this}
  // a flat shape with thickness h: P = corners [x, y] counted against the clock, hole = the same for one hole; soft edges
  plate(P,h,b=h*.12){
    const m=P.length,E=P.map((p,i)=>{const q=P[(i+1)%m],x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y)||1;return[y/l,-x/l]}),In=P.map((p,i)=>{const a=E[(i+m-1)%m],c=E[i],x=a[0]+c[0],y=a[1]+c[1],k=1/Math.max(.35,1+a[0]*c[0]+a[1]*c[1]);return[p[0]-x*b*k,p[1]-y*b*k]});
    for(const[z,s]of[[0,-1],[h,1]]){const T=In.map(p=>this.pt([p[0],p[1],z],[0,0,s]));for(const[a,c,d]of ears(In))this.tri(T[a],T[c],T[d]);P.forEach((p,i)=>{const j=(i+1)%m,e=E[i];const g=(q,w,n)=>this.pt([q[0],q[1],w],n);this.quad(T[i],T[j],g(P[j],z-s*b,[e[0],e[1],0]),g(P[i],z-s*b,[e[0],e[1],0]))})}
    P.forEach((p,i)=>{const j=(i+1)%m,e=E[i],a=E[(i+m-1)%m],c=E[j],n1=a[0]*e[0]+a[1]*e[1]>.8?unit([a[0]+e[0],a[1]+e[1],0]):[e[0],e[1],0],n2=c[0]*e[0]+c[1]*e[1]>.8?unit([c[0]+e[0],c[1]+e[1],0]):[e[0],e[1],0],q=P[j];this.quad(this.pt([p[0],p[1],b],n1),this.pt([q[0],q[1],b],n2),this.pt([q[0],q[1],h-b],n2),this.pt([p[0],p[1],h-b],n1))});return this}
  // a wheel around the z axis, its middle at z = 0: rim, spokes, hub
  wheel(r,o={}){const{w=r*.16,t=r*.12,spokes=6,hub=r*.16,sw=r*.07,hw=w*1.5,n=64}=o;this.on(at(0,0,-w/2),()=>this.ring(r-t,r,w,{n}));this.on(at(0,0,-hw/2),()=>this.cyl(hub,hw,{n:24}));for(let i=0;i<spokes;i++){const a=2*Math.PI*i/spokes;this.on(rz(a),()=>this.on(chain(at(hub*.8,0,0),ry(Math.PI/2)),()=>this.lathe([[sw,0],[sw*.72,(r-t-hub)*.5],[sw*.85,r-t-hub*.8+t*.3]],10)))}return this}
  // a flat sheet through rows of points, for water and cloth: q = [along, across]
  sheet(R){const I=[];R.forEach((row,i)=>{const L=[];row.forEach((p,j)=>{const a=R[Math.max(0,i-1)][j],b=R[Math.min(R.length-1,i+1)][j],c=row[Math.max(0,j-1)],d=row[Math.min(row.length-1,j+1)];L.push(this.pt(p,unit(cross(sub(d,c),sub(b,a))),[p[3]??i*.1,j/(row.length-1),p[4]??0]))});if(i)for(let j=0;j<row.length-1;j++)this.quad(I[i-1][j],I[i-1][j+1],L[j+1],L[j]);I.push(L)});return this}
}
// triangles of a flat shape: ears are cut off one by one
function ears(P){const I=P.map((_,i)=>i),T=[],X=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);let g=0;while(I.length>3&&g++<4000){let ok=false;for(let i=0;i<I.length;i++){const a=I[(i+I.length-1)%I.length],b=I[i],c=I[(i+1)%I.length];if(X(a,b,c)<=1e-12)continue;if(I.some(p=>p!==a&&p!==b&&p!==c&&X(a,b,p)>=0&&X(b,c,p)>=0&&X(c,a,p)>=0))continue;T.push([a,b,c]);I.splice(i,1);ok=true;break}if(!ok)I.splice(0,1)}T.push([I[0],I[1],I[2]]);return T}
export const circle=(r,n=24,x=0,y=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(2*Math.PI*i/n),y+r*Math.sin(2*Math.PI*i/n)]);
// the outline around two circles: for rods and levers
export function link(l,r1,r2,n=10){const P=[],a=Math.acos(Math.max(-1,Math.min(1,(r1-r2)/l)));for(let i=0;i<=n;i++){const t=a+(2*Math.PI-2*a)*i/n;P.push([r1*Math.cos(t),r1*Math.sin(t)])}for(let i=0;i<=n;i++){const t=-a+2*a*i/n;P.push([l+r2*Math.cos(t),r2*Math.sin(t)])}return P}
// ---------- light
const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;`;
const VS=`${HEAD}
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 q;layout(location=3)in vec2 k;uniform vec4 N[96];uniform mat4 V;uniform mat4 K;out vec3 vP,vN,vQ;flat out int vM;out vec3 vK;
void main(){int i=int(k.y+.5)*3;vec4 h=vec4(p,1.);vec3 x=vec3(dot(N[i],h),dot(N[i+1],h),dot(N[i+2],h));vP=x;vN=vec3(dot(N[i].xyz,n),dot(N[i+1].xyz,n),dot(N[i+2].xyz,n));vQ=q;vM=int(k.x+.5);vec4 s=K*vec4(x,1.);vK=s.xyz*.5+.5;gl_Position=V*vec4(x,1.);}`;
const DEPTH=`${HEAD}
void main(){}`;
const LIB=`
const vec3 W=vec3(-.7683,-.4610,.4440),SUN=vec3(-.5865,-.4998,.6373);uniform sampler2D uT;uniform vec3 uTone;
vec3 env(vec3 d,float r){
 vec3 c=mix(vec3(.15,.088,.045)*(1.+.8*smoothstep(-1.,0.,d.z)),mix(vec3(.17,.145,.125),vec3(.33,.31,.29),smoothstep(0.,.9,d.z)),smoothstep(-.10-r*.5,.04+r*.5,d.z));
 float k=dot(d,W);if(k>.02){vec3 X=vec3(.5145,-.8575,0.),Y=vec3(.3807,.2284,.8960);vec2 p=vec2(dot(d,X),dot(d,Y))/k;float s=.014+r*.95,w=smoothstep(s,-s,abs(p.x)-.60)*smoothstep(s,-s,abs(p.y)-.74);
  float b=min(smoothstep(.012,.03+s,abs(p.x)),smoothstep(.012,.03+s,abs(abs(p.y)-.25)));b=mix(b,1.,smoothstep(.04,.35,r));c+=vec3(1.06,1.,.91)*(7.5/(1.+16.*r*r))*w*b*smoothstep(0.,.3,k);}
 c+=vec3(.46,.43,.39)*smoothstep(.15,1.,-d.y)*smoothstep(-.55,.25,d.z);float g=dot(d,vec3(.7384,.5021,.4502));c+=vec3(.60,.70,.86)*(1.9/(1.+5.*r))*smoothstep(.86-.5*r,.985,g);return c*uTone;}
vec3 amb(vec3 n){float w=max(dot(n,W)*.5+.5,0.);vec3 c=mix(vec3(.155,.100,.062),vec3(.265,.255,.250),n.z*.5+.5);c+=vec3(.86,.82,.75)*.62*w*w*w;c+=vec3(.42,.50,.62)*.20*pow(max(dot(n,vec3(.7384,.5021,.4502))*.5+.5,0.),3.);return c*uTone;}
vec3 film(vec3 x){x*=.92;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);x=clamp(x,0.,1.);return mix(x*12.92,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));}
float tri(vec3 q,vec3 n,float s){vec3 a=abs(n);a/=a.x+a.y+a.z;return texture(uT,q.yz*s).r*a.x+texture(uT,q.zx*s).r*a.y+texture(uT,q.xy*s).r*a.z;}
`;
const FS=`${HEAD}
in vec3 vP,vN,vQ;flat in int vM;in vec3 vK;uniform vec4 A[32];uniform vec4 B[32];uniform vec3 E;uniform sampler2DShadow uS;uniform sampler2D uH;uniform vec4 uR;uniform vec4 uHot[8];uniform float t;out vec4 f;${LIB}
float shade(vec3 g){float ndl=dot(g,SUN);vec3 s=vK;s.z-=.0016+.004*(1.-max(ndl,0.));if(any(lessThan(s.xy,vec2(0.)))||any(greaterThan(s.xy,vec2(1.))))return 1.;float a=0.;const float d=1./1024.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)a+=texture(uS,vec3(s.xy+vec2(i,j)*d*1.35,s.z));return a/9.;}
float hollow(vec3 p,vec3 n){vec3 c=p+n*.16;c.z=p.z+n.z*.05;float o=0.;for(int i=0;i<10;i++){float a=float(i)*2.39996,r=.045*sqrt(float(i)+.6);vec2 q=c.xy+vec2(cos(a),sin(a))*r*2.3;float h=uR.w-texture(uH,(q-uR.xy)/uR.z*.5+.5).r*uR.w*1.5;o+=smoothstep(.0,.30,h-c.z-.012)*(1.-float(i)*.055);}return 1.-.80*o/7.5;}
void main(){
 vec4 a=A[vM],b=B[vM];int kind=int(b.y+.5);vec3 e=normalize(E-vP),g=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(g,e)<0.)g=-g;vec3 n=normalize(vN);if(dot(n,g)<0.)n=-n;vec3 c=a.rgb;float m=a.a,r=b.x,s=b.z;vec3 q=vQ;float dust=tri(q,g,1.7);
 if(kind==1){vec3 w=q*s;vec2 bend=textureLod(uT,vec2(w.x*.055,w.y*.10+w.z*.07),3.6).rg-.5;float ring=length(w.yz*vec2(1.,.55)+bend*.75+vec2(.31,.57))*9.+textureLod(uT,vec2(w.x*.05,w.y*.5+w.z*.4),2.6).b*.9;float v=fract(ring);v=smoothstep(0.,.72,v)*smoothstep(1.,.86,v);float fine=texture(uT,vec2(w.x*.16,(w.y+w.z*1.31)*5.)).g,big=textureLod(uT,q.xy*.05+q.z*.03,3.).r;c*=mix(1.12,.70,v)*mix(.80,1.16,fine)*mix(.86,1.12,big);r+=.12*v-.07*fine;n=normalize(n+(fine-.5)*.07*vec3(.3,1.,.7));}
 else if(kind==2){float z=tri(q,g,3.1);c*=.86+.28*z;c=mix(c,c*.7+.03,smoothstep(.62,.80,dust)*.35);r+=(z-.5)*.22;n=normalize(n+(vec3(tri(q+.31,g,5.),tri(q+.77,g,5.),tri(q+1.7,g,5.))-.5)*.10);}
 else if(kind==3){float z=texture(uT,vec2(q.z*3.3+length(q.xy)*2.1,.37)).g;r=clamp(r+(z-.5)*.16+(dust-.5)*.26,.10,.8);c*=mix(1.,.80,smoothstep(.55,.85,dust));n=normalize(n+(z-.5)*.045*g.yzx);}
 else if(kind==4){float z=tri(q,g,2.6),y=tri(q+3.,g,9.);c*=.66+.5*z+.24*y;n=normalize(n+(vec3(tri(q+.2,g,6.),tri(q+.6,g,6.),tri(q+1.1,g,6.))-.5)*.7);}
 else if(kind==5){vec2 u=abs(g.z)>.7?q.xy:abs(g.x)>abs(g.y)?q.yz:q.xz;u*=vec2(5.2,14.)*s;u.x+=.5*mod(floor(u.y),2.);vec2 h=abs(fract(u)-.5);float j=max(smoothstep(.43,.48,h.x),smoothstep(.38,.46,h.y));float id=texture(uT,floor(u)*.137+.03).r;c=mix(c*(.62+.75*id),vec3(.50,.46,.40),j)*(.8+.4*tri(q,g,8.));r=.9;}
 else if(kind==6){vec2 u=(abs(g.z)>.6?q.xy:abs(g.x)>abs(g.y)?q.yz:q.xz)*70.*s;c*=.80+.16*(sin(u.x)*sin(u.y))+.24*dust;}
 else if(kind==7)c*=.93+.12*dust;
 else if(kind==11){vec4 h=uHot[clamp(int(b.z+.5),0,7)];f=vec4(film(h.rgb*h.a+a.rgb*.03),1.);return;}
 float o=hollow(vP,g),ndl=max(dot(n,SUN),0.),sh=ndl>0.?shade(g):0.,nv=max(dot(n,e),.02);r=clamp(r,.06,1.);vec3 F0=mix(vec3(.04),c,m),l=normalize(SUN+e);float nh=max(dot(n,l),0.),lh=max(dot(SUN,l),0.),al=r*r,al2=al*al,D=al2/(3.1416*pow(nh*nh*(al2-1.)+1.,2.)),k=(r+1.)*(r+1.)/8.,G=1./((nv*(1.-k)+k)*(ndl*(1.-k)+k)*4.);
 vec3 F=F0+(1.-F0)*pow(1.-lh,5.),Fe=F0+(max(vec3(1.-r),F0)-F0)*pow(1.-nv,5.),sun=vec3(2.85,2.66,2.34)*uTone;
 vec3 x=c*(1.-m)*(amb(n)*o+sun*ndl*sh*.62)+D*G*F*sun*ndl*sh*min(1.,.55+.45*r)+env(reflect(-e,n),r)*Fe*mix(.35,1.,o)*mix(1.,.55+.45*sh,.35);
 f=vec4(film(x),1.);}`;
// glass, water, steam: seen through
const FG=`${HEAD}
in vec3 vP,vN,vQ;flat in int vM;in vec3 vK;uniform vec4 A[32];uniform vec4 B[32];uniform vec3 E;uniform float t;uniform vec4 uMist;out vec4 f;${LIB}
void main(){vec4 a=A[vM],b=B[vM];int kind=int(b.y+.5);vec3 e=normalize(E-vP),n=normalize(vN);if(dot(n,e)<0.)n=-n;
 if(kind==10){float v=max(dot(n,e),0.);float w=.72+.56*texture(uT,vQ.xy*.8+vec2(t*.05,-t*.13)).r;float al=uMist.a*smoothstep(0.,.9,v)*w;f=vec4(film(uMist.rgb*(.78+.4*max(dot(n,W),0.)))*al,al);return;}
 float w=0.;if(kind==9){vec2 u=vec2(vQ.x*1.1-t*vQ.z,vQ.y*2.2);vec2 h=texture(uT,u*.42).rg+texture(uT,u*1.1+.3).gb-1.;n=normalize(n+vec3(h*.42,0.)*(.35+min(1.,abs(vQ.z))*.65));w=smoothstep(.60,.92,texture(uT,vec2(vQ.x*.55-t*vQ.z*.8,vQ.y*1.4)).r+.16*abs(vQ.y-.5)*min(1.,abs(vQ.z)));w*=b.z;}
 float nv=max(dot(n,e),0.),F=.03+.97*pow(1.-nv,5.);vec3 l=normalize(SUN+e),R=env(reflect(-e,n),kind==9?.10:.05);float sp=pow(max(dot(n,l),0.),kind==9?260.:700.);
 if(kind==9){float al=mix(.42,.82,F)+.40*w;al=min(al,.94);vec3 c=mix(a.rgb*(amb(n)*1.15+.10),vec3(.80,.85,.86)*(.55+.65*max(dot(n,SUN),0.)),w*.85)+R*F*1.05+vec3(3.,2.8,2.5)*sp;f=vec4(film(c)*al,al);}
 else{float al=clamp(F*.9+.055+.10*pow(1.-nv,2.),0.,1.);vec3 c=R*F+vec3(5.,4.7,4.2)*sp;float q=clamp(max(c.r,max(c.g,c.b)),0.,1.);f=vec4(film(c*1.15+a.rgb*.035),max(al*.8,q*.55));}}`;
// small round things: 0 puffs of steam, 1 drops, 2 bubbles, 3 sparks (red to yellow), 4 green lamps
const VD=`${HEAD}
layout(location=0)in vec2 c;layout(location=1)in vec4 p;layout(location=2)in vec4 k;uniform mat4 V;uniform vec3 X,Y;out vec2 u;out vec4 w;void main(){u=c;w=k;gl_Position=V*vec4(p.xyz+(X*c.x+Y*c.y)*p.w,1.);}`;
const FD=`${HEAD}
in vec2 u;in vec4 w;out vec4 f;void main(){float d=length(u);if(d>1.)discard;int k=int(w.w+.5);
 if(k==0){float s=pow(1.-d,1.4)*w.r;f=vec4(vec3(.93,.95,.97)*s*w.g,s);}
 else if(k==1){float s=smoothstep(1.,.65,d),h=smoothstep(.45,0.,length(u-vec2(-.32,.36)));float al=s*w.r;f=vec4((vec3(.58,.72,.74)*.62+h*.9+.25*smoothstep(.6,1.,d))*al,al);}
 else if(k==2){float s=smoothstep(1.,.86,d),r=smoothstep(.55,.95,d),h=smoothstep(.34,.04,length(u-vec2(-.36,.42)));float al=s*(.16+.62*r+.8*h)*w.r;f=vec4(vec3(.86,.96,.98)*al,al);}
 else if(k==4){float s=pow(1.-d,2.2)*w.r;f=vec4((vec3(.16,1.,.42)+.7*smoothstep(.45,0.,d))*s,0.);}
 else if(k==5){float s=pow(1.-d,2.2)*w.r;f=vec4(vec3(.42+.58*w.g,.26+.5*w.b,1.)*s,0.);}
 else if(k==6){float s=pow(1.-d,1.4)*w.r;f=vec4(vec3(.52,.19,.045)*s*w.g,s);}
 else{float s=pow(1.-d,2.2)*w.r;f=vec4(vec3(1.,.42+.4*w.g,.12+.6*w.b)*s,0.);}}`;
// ---------- the drawing surface
function program(gl,v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error([...gl.getAttachedShaders(p)].map(o=>gl.getShaderInfoLog(o)).join(" ")||gl.getProgramInfoLog(p)||"shader");const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace("[0]","");u[k]=gl.getUniformLocation(p,k)}return{p,u}}
// noise that repeats without a seam, four layers in one picture
function noise(gl){
  const S=256,d=new Uint8Array(S*S*4);let r=1234567;const rnd=()=>(r=(r*1103515245+12345)&0x7fffffff)/0x7fffffff;
  for(let c=0;c<4;c++){const o=new Float32Array(S*S);let amp=1,sum=0;for(let g=c===1?64:8;g<=128;g*=2){const v=Float32Array.from({length:g*g},rnd),k=S/g;for(let y=0;y<S;y++){const fy=y/k,y0=fy|0,ty=fy-y0,sy=ty*ty*(3-2*ty),a=y0%g*g,b=(y0+1)%g*g;for(let x=0;x<S;x++){const fx=x/k,x0=fx|0,tx=fx-x0,sx=tx*tx*(3-2*tx),i=x0%g,j=(x0+1)%g;o[y*S+x]+=amp*((v[a+i]*(1-sx)+v[a+j]*sx)*(1-sy)+(v[b+i]*(1-sx)+v[b+j]*sx)*sy)}}sum+=amp;amp*=.55}for(let i=0;i<S*S;i++)d[i*4+c]=Math.max(0,Math.min(255,((o[i]/sum-.5)*1.7+.5)*255))}
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,S,S,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return t}
const FLOATS=11,LIVE=9000;
export class Rig{
  constructor(canvas){
    const gl=this.gl=canvas.getContext("webgl2",{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)throw new Error("no webgl2");this.c=canvas;this.solid=program(gl,VS,FS);this.deep=program(gl,VS,DEPTH);this.clear=program(gl,VS,FG);this.dot=program(gl,VD,FD);this.T=noise(gl);
    const depth=(n,cmp)=>{const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,n,n);const q=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);q(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);q(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const l=cmp?gl.LINEAR:gl.NEAREST;q(gl.TEXTURE_MIN_FILTER,l);q(gl.TEXTURE_MAG_FILTER,l);if(cmp){q(gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);q(gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL)}gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{t,f,n}};
    this.S=depth(1024,true);this.H=depth(256,false);const A=new Float32Array(128),B=new Float32Array(128);NAMES.forEach((k,i)=>{const[c,m,r,d,s]=MATS[k];A.set([...hex(c),m],i*4);B.set([r,d,s,0],i*4)});this.A=A;this.B=B;
    this.nodes=new Float32Array(384);for(let i=0;i<32;i++)this.nodes.set(ONE,i*12);this.live=new Kit();this.dots=[];this.hot=new Float32Array(32);this.mist=[1,1,1,.5];this.tone=[1,1,1];this.box={x:0,y:0,r:2.2,h:2.6};this.t=0;
    this.fix=this.mesh(0);this.mov=this.mesh(LIVE);const q=gl.createVertexArray();gl.bindVertexArray(q);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    this.db=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.db);for(const i of[1,2]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,(i-1)*16);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);this.dv=q;
    canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();this.lost=true});
  }
  mesh(n){const gl=this.gl,m={a:gl.createVertexArray(),v:gl.createBuffer(),i:gl.createBuffer(),n:0,o:0,c:0};gl.bindVertexArray(m.a);gl.bindBuffer(gl.ARRAY_BUFFER,m.v);if(n)gl.bufferData(gl.ARRAY_BUFFER,n*FLOATS*4,gl.DYNAMIC_DRAW);[3,3,3,2].reduce((o,k,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,k,gl.FLOAT,false,FLOATS*4,o);return o+k*4},0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);if(n)gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,n*24,gl.DYNAMIC_DRAW);gl.bindVertexArray(null);return m}
  fill(m,k,once){const gl=this.gl,v=new Float32Array(k.v),i=new Uint32Array(k.i.length+k.j.length);i.set(k.i);i.set(k.j,k.i.length);m.o=k.i.length;m.c=k.j.length;gl.bindVertexArray(m.a);gl.bindBuffer(gl.ARRAY_BUFFER,m.v);if(once){gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,i,gl.STATIC_DRAW)}else{gl.bufferSubData(gl.ARRAY_BUFFER,0,v);gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,i)}gl.bindVertexArray(null)}
  // the parts of a machine that keep their shape
  set(kit){this.fill(this.fix,kit,true);this.points=kit.count}
  node(i,m){this.nodes.set(m,i*12)}
  // light of a glowing part (material "glow", its number in the grain): colour and strength
  glow(i,r,g,b,k){this.hot.set([r,g,b,k],i*4)}
  gone(){const gl=this.gl;this.lost=true;gl.getExtension("WEBGL_lose_context")?.loseContext()}
  // cam: the point it looks at, half of the height that is seen, distance, turn and height in degrees
  view(w,h){const{x=0,y=0,z=.8,half=1.4,d=9,az=-20,el=14}=this.cam||{},R=Math.PI/180,e=el*R,a=az*R,E=[x+d*Math.cos(e)*Math.sin(a),y-d*Math.cos(e)*Math.cos(a),z+d*Math.sin(e)],f=unit(sub([x,y,z],E)),r=unit(cross(f,[0,0,1])),u=cross(r,f),sy=d/half,sx=sy*h/w,n=Math.max(.3,d-5),F=d+7,A=(F+n)/(n-F),B=2*F*n/(n-F);
    return{E,r,u,m:new Float32Array([r[0]*sx,u[0]*sy,-f[0]*A,f[0],r[1]*sx,u[1]*sy,-f[1]*A,f[1],r[2]*sx,u[2]*sy,-f[2]*A,f[2],-dot(r,E)*sx,-dot(u,E)*sy,dot(f,E)*A+B,-dot(f,E)])}}
  // where a point of the bench is on the drawing surface: 0 to 1 from the left and from the top
  spot(p){const m=this.view(this.c.width||1,this.c.height||1).m,q=[0,1,3].map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12]);return[q[0]/q[2]*.5+.5,.5-q[1]/q[2]*.5]}
  // the other way: the point at the height z that lies under a place of the drawing surface
  pick(u,v,z){const w=this.c.width||1,h=this.c.height||1,c=this.view(w,h),{x=0,y=0,z:z0=.8,half=1.4,d=9}=this.cam||{},f=unit(sub([x,y,z0],c.E)),a=(2*u-1)*half*w/h/d,b=(1-2*v)*half/d,q=[0,1,2].map(i=>f[i]+c.r[i]*a+c.u[i]*b);if(Math.abs(q[2])<1e-6)return null;const s=(z-c.E[2])/q[2];return s>0?[c.E[0]+q[0]*s,c.E[1]+q[1]*s,z]:null}
  // another colour for a material of this machine
  dye(n,r,g,b){const i=MID[n]*4;this.A[i]=r;this.A[i+1]=g;this.A[i+2]=b}
  // light from a direction as a picture of depths: m = square around the machine
  lamp(z,y0){const b=this.box,x=unit(cross(y0,z)),y=cross(z,x),c=[b.x,b.y,b.h*.32],r=b.r,D=b.r+b.h;return new Float32Array([x[0]/r,y[0]/r,-z[0]/D,0,x[1]/r,y[1]/r,-z[1]/D,0,x[2]/r,y[2]/r,-z[2]/D,0,-dot(x,c)/r,-dot(y,c)/r,dot(z,c)/D,1])}
  draw(){
    if(this.lost)return false;const gl=this.gl,w=this.c.width,h=this.c.height;if(!w||!h)return true;this.fill(this.mov,this.live,false);
    const cam=this.view(w,h),K=this.lamp([-.5865,-.4998,.6373],[0,0,1]),b=this.box,H=b.h*1.5,up=new Float32Array([1/b.r,0,0,0,0,1/b.r,0,0,0,0,-2/H,0,-b.x/b.r,-b.y/b.r,2*b.h/H-1,1]);
    const go=(p,V,clear)=>{gl.useProgram(p.p);gl.uniform4fv(p.u.N,this.nodes);gl.uniformMatrix4fv(p.u.V,false,V);if(p.u.K)gl.uniformMatrix4fv(p.u.K,false,K);for(const m of[this.fix,this.mov]){const n=clear?m.c:m.o;if(!n)continue;gl.bindVertexArray(m.a);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,clear?m.o*4:0)}};
    gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.CULL_FACE);for(const[M,V]of[[this.S,K],[this.H,up]]){gl.bindFramebuffer(gl.FRAMEBUFFER,M.f);gl.viewport(0,0,M.n,M.n);gl.clear(gl.DEPTH_BUFFER_BIT);go(this.deep,V)}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const tex=(i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)};tex(0,this.T);tex(1,this.S.t);tex(2,this.H.t);
    for(const p of[this.solid,this.clear]){const u=p.u;gl.useProgram(p.p);gl.uniform4fv(u.A,this.A);gl.uniform4fv(u.B,this.B);gl.uniform3fv(u.E,cam.E);gl.uniform1i(u.uT,0);gl.uniform3fv(u.uTone,this.tone);if(u.uS)gl.uniform1i(u.uS,1);if(u.uH)gl.uniform1i(u.uH,2);if(u.uR)gl.uniform4f(u.uR,b.x,b.y,b.r,b.h);if(u.uHot)gl.uniform4fv(u.uHot,this.hot);if(u.t)gl.uniform1f(u.t,this.t%600);if(u.uMist)gl.uniform4fv(u.uMist,this.mist)}
    go(this.solid,cam.m);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);go(this.clear,cam.m,true);gl.cullFace(gl.BACK);go(this.clear,cam.m,true);gl.disable(gl.CULL_FACE);
    const D=this.dots;if(D.length){const a=new Float32Array(D.length*8);D.forEach((d,i)=>a.set([d.x,d.y,d.z,d.s,d.a,d.b??1,d.c??1,d.k],i*8));gl.useProgram(this.dot.p);gl.uniformMatrix4fv(this.dot.u.V,false,cam.m);gl.uniform3fv(this.dot.u.X,cam.r);gl.uniform3fv(this.dot.u.Y,cam.u);gl.bindVertexArray(this.dv);gl.bindBuffer(gl.ARRAY_BUFFER,this.db);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,D.length)}
    gl.bindVertexArray(null);gl.depthMask(true);gl.disable(gl.BLEND);return true}
}
