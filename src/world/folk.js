// People of the living map: small wooden figures that walk from home to work and back along the streets of the town in view, builders, and a crane for the building sites.
// They are drawings of the game. How many figures walk follows the size of the town; no figure stands for a counted number of people.
import {rand,blocksOf} from "./town.js";
const clamp=(x,a,b)=>x<a?a:x>b?b:x;

// ---------- the figures: made of round bodies and a few boxes, added to the packed models (position / 8 in 16 bits, normal in two bytes, colour of the palette, kind of surface, shade)
export function figures(H,A){
  const P=[],N=[],C=[],K=[],S=[],U=[],I=[],v0=A["m.P"].length/3,i0=A["m.I"].length,q=x=>Math.round(x/8*32767);
  const quad=(p,n,c,k,s)=>{const b=v0+P.length/3;for(const[i,x]of p.entries()){P.push(q(x[0]),q(x[1]),q(x[2]));N.push(n[0]*127,n[1]*127);C.push(c);K.push(k);S.push(s[i]);U.push(0,0)}I.push(b,b+1,b+2,b,b+2,b+3)};
  // a block: x, y and z from and to, colour, kind of surface; t = how much smaller the top is
  const box=(x0,x1,y0,y1,z0,z1,c,k=0,t=0,dark=150)=>{const X0=x0+t,X1=x1-t,Y0=y0+t,Y1=y1-t,s=[dark,dark,245,245];
    quad([[x0,y0,z0],[x1,y0,z0],[X1,Y0,z1],[X0,Y0,z1]],[0,-1],c,k,s);quad([[x1,y0,z0],[x1,y1,z0],[X1,Y1,z1],[X1,Y0,z1]],[1,0],c,k,s);quad([[x1,y1,z0],[x0,y1,z0],[X0,Y1,z1],[X1,Y1,z1]],[0,1],c,k,s);quad([[x0,y1,z0],[x0,y0,z0],[X0,Y0,z1],[X0,Y1,z1]],[-1,0],c,k,s);quad([[X0,Y0,z1],[X1,Y0,z1],[X1,Y1,z1],[X0,Y1,z1]],[0,0],c,k,[255,255,255,255])};
  const oct=([x,y,z])=>{const l=Math.abs(x)+Math.abs(y)+Math.abs(z);x/=l;y/=l;return z>=0?[x,y]:[(1-Math.abs(y))*(x<0?-1:1),(1-Math.abs(x))*(y<0?-1:1)]};
  let model=0;const make=(n,f)=>{const a=model=i0+I.length;f();H.models[n]={i:[a,i0+I.length-a],f:[40,20]}};
  // ---------- painted wooden people, like the figures of the letters and the council. They look along x. A figure is one unit high, f = its size
  const hue=h=>{const i=H.pal.indexOf(h);return i<0?H.pal.push(h)-1:i},SKIN=[hue("#eec09a"),hue("#c98d5e"),hue("#7b5138")],RED=hue("#e08a72"),VIOLET=hue("#4a34a8");
  // a round surface has a normal at each corner: L = rings [radius, height, colour] from below, x, y, z = place, sx, sy = how wide along x and y
  const round=(L,{x=0,y=0,z=0,f=1,n=12,k=0,sx=1,sy=1,col}={})=>{
    const nr=L.map((_,j)=>{const a=L[Math.max(0,j-1)],b=L[Math.min(L.length-1,j+1)],r=b[1]-a[1],u=a[0]-b[0],l=Math.hypot(r,u)||1;return[r/l,u/l]});
    for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const A=[i/n*6.28319,(i+1)/n*6.28319],at=(a,m)=>[x+f*sx*L[m][0]*Math.cos(a),y+f*sy*L[m][0]*Math.sin(a),z+f*L[m][1]],no=(a,m)=>oct([nr[m][0]*Math.cos(a)/sx,nr[m][0]*Math.sin(a)/sy,nr[m][1]+1e-4]),c=col?col(j,(A[0]+A[1])/2):L[j][2];
      const b=v0+P.length/3,o=[[A[0],j],[A[1],j],[A[1],j+1],[A[0],j+1]];for(const[a,m]of o){P.push(...at(a,m).map(q));const e=no(a,m);N.push(e[0]*127,e[1]*127);C.push(c);K.push(Array.isArray(k)?k[j]:k);S.push(z+f*L[m][1]<.03?170:245);U.push(0,0)}I.push(b,b+1,b+2,b,b+2,b+3)}
  };
  const smile=(x,y,f,z,w)=>{const M=8,at=(i,o)=>{const u=i/M*2-1,a=u*w,h=-.112+.034*u*u+o*.010*(1-.75*u*u),r=.190*Math.sqrt(1-(h/.175)**2)+.004;return[[x+f*r*Math.cos(a),y+f*r*Math.sin(a),(z+h)*f],[Math.cos(a),Math.sin(a),-.35]]};
    for(let i=0;i<M;i++){const b=v0+P.length/3;for(const[p,m]of[at(i,-1),at(i+1,-1),at(i+1,1),at(i,1)]){P.push(...p.map(q));const e=oct(m);N.push(e[0]*127,e[1]*127);C.push(6);K.push(0);S.push(245);U.push(0,0)}I.push(b,b+1,b+2,b,b+2,b+3)}};
  // tips the model that is being made backwards and puts it on the ground again
  const lean=w=>{const c=Math.cos(w),s=Math.sin(w),at=I[model-i0]-v0;let low=1e9;for(let i=at;i<P.length/3;i++){const x=P[3*i],z=P[3*i+2];P[3*i]=Math.round(x*c-z*s);P[3*i+2]=Math.round(x*s+z*c);low=Math.min(low,P[3*i+2]);
      let a=N[2*i]/127,b=N[2*i+1]/127,d=1-Math.abs(a)-Math.abs(b);if(d<0)[a,b]=[(1-Math.abs(b))*(a<0?-1:1),(1-Math.abs(a))*(b<0?-1:1)];const e=oct([a*c-d*s,b,a*s+d*c]);N[2*i]=e[0]*127;N[2*i+1]=e[1]*127}for(let i=at;i<P.length/3;i++)P[3*i+2]-=low};
  // o: x, y, f place and size; skin, hair, hat ("cap", "scarf", "helmet", "bun", ""), hatc, top (colour, or -1 for the colour of the walker), legs, skirt, vest, stand, fine
  function peg({x=0,y=0,f=1,skin=SKIN[0],hair=19,hat="",hatc=46,top=-1,legs=10,skirt=false,vest=false,stand=0,beard=false,fine=false}){
    const n=fine?18:8,z0=stand?.075:0,F=z=>z0+z,at=(dx,dy,dz,rx,ry,rz,c,o={})=>round(Array.from({length:(o.m||4)+1-(o.from||0)},(_,j)=>{const a=((j+(o.from||0))/(o.m||4)-.5)*3.14159;return[Math.cos(a),Math.sin(a)*rz*f,c]}),{x:x+dx*f,y:y+dy*f,z:F(dz)*f,n:o.n||n,sx:rx*f,sy:ry*f,col:o.col,k:o.k||0});
    if(stand){round([[.27,0,stand],[.30,.012,stand],[.30,.045,stand],[.275,.057,21],[.262,.075,21],[0,.076,21]],{x,y,f,n})}
    const t=top<0?0:top,k=top<0?9:0,body=skirt?[[.285,0],[.275,.09],[.225,.27],[.215,.36],[.185,.45],[.09,.53]]:fine?[[.235,0],[.255,.03],[.262,.13],[.262,.20],[.258,.28],[.256,.31],[.245,.38],[.215,.45],[.16,.50],[.09,.53]]:[[.235,0],[.262,.14],[.258,.25],[.25,.32],[.205,.45],[.09,.53]];
    const low=skirt?0:fine?2:1,band=fine?4:2;      // rings below: trousers; band: the light stripe around a vest
    round(body.map(([r,z])=>[r,F(z)]),{x,y,f,n,k:body.map((_,j)=>j>=low&&!vest?k:0),col:(j,a)=>j<low?legs:!vest?t:j===band?33:j>=body.length-2?t:fine&&j>band&&Math.abs(Math.cos(a))>.72&&Math.abs(Math.cos(a))<.93?33:29});
    for(const e of[-1,1]){at(.015,e*.262,.335,.065,.055,.125,t,{n:fine?10:5,m:fine?5:3,k});at(.035,e*.272,.185,.045,.042,.045,skin,{n:fine?8:4,m:fine?4:2})}
    const z=.685;at(0,0,z,.185,.185,.175,skin,{m:fine?9:5,col:(j,a)=>{const h=((j+.5)/(fine?9:5)-.5)*3.14159,back=Math.cos(a)<(fine?-.05:.1);return hair>=0&&(back&&Math.sin(h)>-.55||Math.sin(h)>.62)?hair:beard&&!back&&Math.sin(h)<-.12?hair:skin}});
    if(fine){for(const e of[-1,1]){at(.174,e*.066,z+.002,.016,.021,.029,34,{n:8,m:4});at(.150,e*.105,z-.060,.022,.030,.024,RED,{n:8,m:4})}at(.194,0,z-.034,.028,.026,.028,skin,{n:8,m:4});smile(x,y,f,F(z),beard?.30:.40)}
    else for(const e of[-1,1])at(.170,e*.070,z,.022,.024,.032,34,{n:4,m:2});
    if(hat==="helmet"){at(0,0,z+.055,.215,.205,.175,hatc,{m:fine?8:4,from:fine?4:2});round([[.205,F(z+.040),hatc],[.245,F(z+.048),hatc],[.240,F(z+.066),hatc],[.19,F(z+.078),hatc]],{x:x+.016*f,y,f,n});if(fine)at(-.005,0,z+.185,.150,.022,.055,hatc,{n:10,m:4})}
    else if(hat==="cap"){at(-.012,0,z+.115,.205,.200,.080,hatc,{m:4});at(.150,0,z+.092,.085,.110,.014,hatc,{n:fine?12:6,m:2})}
    else if(hat==="scarf"){at(-.028,0,z+.012,.198,.205,.200,hatc,{m:fine?9:5,col:(j,a)=>Math.cos(a)>.62?skin:hatc});at(.02,0,z+.125,.175,.180,.085,hatc,{m:4})}
    else if(hat==="bun"){at(-.03,0,z+.185,.085,.085,.075,hair,{m:4});at(-.012,0,z+.050,.194,.196,.150,hair,{m:4,from:2})}
    else if(hat==="hair"){at(-.018,0,z+.045,.197,.197,.155,hair,{m:4,from:2})}
  }
  // who walks in the towns: with caps and scarves in the old times, bareheaded later. Their clothes take the colour of the walker
  const small=.42;make("man",()=>peg({f:small,hat:"cap",hatc:46,legs:10}));make("woman",()=>peg({f:small,hat:"scarf",hatc:1,skirt:true,hair:19}));
  make("man2",()=>peg({f:small,hat:"hair",hair:19,legs:32}));make("woman2",()=>peg({f:small,hat:"bun",hair:40,skin:SKIN[1],skirt:true}));
  make("builder",()=>{peg({f:.43,hat:"helmet",hatc:28,legs:32,top:30,vest:true});box(.02,.045,.118,.140,.02,.34,20)});
  // the builders as a game piece: shown large while a crew is carried to another town. They lean back, so that one sees their faces from above
  make("pawn",()=>{peg({x:.10,y:0,f:1,hat:"helmet",hatc:28,hair:19,top:26,legs:32,vest:true,stand:VIOLET,fine:true});peg({x:-.38,y:-.50,f:.95,hat:"helmet",hatc:28,hair:34,beard:true,skin:SKIN[2],top:17,legs:34,vest:true,stand:VIOLET,fine:true});peg({x:-.38,y:.50,f:.95,hat:"helmet",hatc:28,hair:21,top:6,legs:32,vest:true,stand:VIOLET,fine:true});lean(.42)});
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
const PITCH=3.05,COLS=[[[.66,.30,.24],[.30,.42,.60],[.74,.57,.28],[.38,.50,.34],[.54,.38,.30]],[[.40,.42,.50],[.58,.44,.40],[.62,.58,.50],[.36,.46,.44],[.50,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.90,.80,.52],[.44,.66,.50],[.92,.92,.90],[.56,.42,.66]]];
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
    out.push({m:(rand(j,20)<.5?"man":"woman")+(v.age<3?"":"2"),p,L,len,v:.55+.35*rand(j,21),rest:3+7*rand(j,22),s:0,phase:rand(i*97+j,23)*(2*len/.7+16),c:C[Math.floor(rand(j,24)*C.length)],k:.95+.2*rand(j,25)});
  }
  return out;
}
// where a walker is at time T: home, on the way, at work, on the way back; null while it is inside
export function placeOf(w,T){
  const walk=w.len/w.v,cycle=2*walk+2*w.rest;let t=(T+w.phase)%cycle,d,back=false;if(t<w.rest)return null;t-=w.rest;if(t<walk)d=t*w.v;else{t-=walk;if(t<w.rest)return null;t-=w.rest;d=w.len-t*w.v;back=true}
  const L=w.L;let a=0;while(a<L.length-2&&L[a+1]<d)a++;const p=w.p[a],q=w.p[a+1],l=L[a+1]-L[a]||1,f=clamp((d-L[a])/l,0,1);
  return[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,p[2]+(q[2]-p[2])*f+.05+.022*Math.abs(Math.sin((T+w.phase)*9*w.v)),Math.atan2(q[1]-p[1],q[0]-p[0])+(back?Math.PI:0),Math.min(1,d*3,(w.len-d)*3)];
}
