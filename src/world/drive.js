// What drives through the streets of the town in view: horse carts, bicycles, cars, lorries and buses. The town's way to travel in the game decides: horses, engines that burn petrol and diesel
// and smoke, or motors without smoke. Everything keeps to the right, stays behind the one in front, waits at a crossing until it is free and lets people pass.
// They are drawings of the game: no real makes, and no vehicle stands for a counted number.
import {rand} from "./town.js";
import {trafficModels,bodyOf} from "./transit.js";
import {coachwork} from "./coachwork.js";
export {streetBody,wheelPhase} from "./coachwork.js";
const PITCH=3.05,LANE=.145,CUT=.37,RUN=PITCH-2*CUT,clamp=(x,a,b)=>x<a?a:x>b?b:x;
// how large a vehicle is drawn, its length in the street, its speed
export const FLEET={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.80],bikeb:[1,.36,.78],boxbike:[1,.50,.74]};

// ---------- models. x is forward, z is up; the bicycles are drawn for a rider of the height 1
export function vehicles(kit){
  const {make,box,round,tube,rod,hue}=kit;
  trafficModels(kit);
  coachwork(kit);
  const DARK=34,BAY=46,GLASS=32,LAMP=47,STEEL=11,PLANK=3,RED=27,RUBBER=hue("#2b2d31"),CREAM=hue("#f3ead6"),WICKER=hue("#c79a5b"),GREEN=hue("#5fd08a");
  const wheel=(x,y,z,r,w,hub=STEEL)=>{tube(1,[x,y-w,z],r,r,2*w,RUBBER,{n:12,k:25});const o=y<0?-1:1;tube(1,[x,y+o*w-(o<0?.003:0),z],r*.58,r*.58,.003,hub,{n:8,k:26})};
  // an open wheel: a tyre with a few spokes
  const spoked=(x,y,z,r)=>{const n=14,q=(a,R,o)=>[x+R*Math.cos(a),y+o,z+R*Math.sin(a)];for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319;rod(q(a,r,0),q(b,r,0),.016,RUBBER,4,.016,25)}for(let i=0;i<3;i++){const a=i*1.0472+.3;rod(q(a,r,0),q(a+3.14159,r,0),.005,STEEL,3,.005,26)}rod([x,y-.022,z],[x,y+.022,z],.018,STEEL,5,.018,26)};
  const steer=(x,z)=>{rod([x,-.105,z],[x,.105,z],.011,STEEL,4);for(const o of[-1,1])rod([x-.002,o*.105,z],[x-.045,o*.115,z-.004],.014,RUBBER,4)};
  const bike=basket=>()=>{
    const f=(a,b,r=.014)=>rod(a,b,r,0,5,r,9);spoked(-.225,0,.150,.150);spoked(.235,0,.150,.150);
    f([-.225,.014,.150],[-.030,.014,.140]);f([-.030,0,.140],[-.092,0,.345]);f([-.030,0,.140],[.150,0,.330]);f([-.085,0,.320],[.148,0,.345]);f([-.225,0,.150],[-.088,0,.330],.010);f([.143,0,.405],[.235,0,.150],.015);rod([.143,0,.400],[.128,0,.455],.011,STEEL,4);steer(.122,.458);
    box(-.150,-.030,-.034,.034,.345,.372,BAY,0,.008);box(-.330,-.130,-.030,.030,.312,.322,DARK);tube(1,[-.030,-.028,.140],.036,.036,.056,DARK,{n:8});
    if(basket){box(.205,.335,-.070,.070,.325,.425,WICKER,27,-.012);box(.211,.329,-.064,.064,.4255,.4265,BAY)}};
  make("bike",bike(false));make("bikeb",bike(true));
  // a bicycle with a large box in front, in which a child sits
  make("boxbike",()=>{
    const f=(a,b,r=.014)=>rod(a,b,r,0,5,r,9);spoked(-.300,0,.150,.150);for(const o of[-1,1])spoked(.300,o*.205,.130,.130);
    f([-.300,.014,.150],[-.110,.014,.140]);f([-.110,0,.140],[-.165,0,.345]);f([-.110,0,.140],[.080,0,.230]);f([-.300,0,.150],[-.160,0,.330],.010);rod([.080,0,.230],[.045,0,.440],.013,STEEL,4);steer(.040,.446);
    box(-.225,-.105,-.034,.034,.345,.372,BAY,0,.008);tube(1,[-.110,-.028,.140],.036,.036,.056,DARK,{n:8});
    box(.095,.505,-.165,.165,.105,.300,0,9,-.018);box(.112,.488,-.150,.150,.3005,.3015,BAY);rod([.300,-.185,.130],[.300,.185,.130],.012,DARK,4)});
  // a car of the first half of the century: high, with a bonnet, wings over the wheels and lamps that stand free
  make("oldcar",()=>{
    box(-.100,.096,-.032,.032,.024,.036,DARK);box(-.104,.026,-.039,.039,.034,.070,0,9,.002);box(.026,.090,-.024,.024,.034,.064,0,9,.004);box(.089,.094,-.021,.021,.030,.062,STEEL,0,.002);
    box(-.094,.020,-.036,.036,.070,.098,GLASS,24,.003);for(const x of[-.094,-.038,.016])for(const o of[-1,1])box(x,x+.006,o<0?-.0385:.034,o<0?-.034:.0385,.070,.098,0,9);box(-.101,.028,-.040,.040,.098,.107,BAY,0,.006);
    for(const o of[-1,1]){const y0=o<0?-.054:.034,y1=o<0?-.034:.054;for(const x of[.060,-.066]){box(x-.034,x+.034,y0,y1,.046,.055,0,9,.004);wheel(x,o*.045,.025,.025,.006,CREAM)}box(-.040,.034,y0,y1,.026,.031,DARK);tube(0,[.078,o*.031,.060],.0085,.010,.014,STEEL,{n:8,cap:LAMP})}
    tube(0,[-.112,0,.056],.021,.021,.008,RUBBER,{n:12});tube(0,[-.114,0,.056],.012,.012,.003,CREAM,{n:8})});
  // a bus: a row of windows between two bands of colour, an empty sign over the front window
  make("bus",()=>{
    box(-.205,.205,-.052,.052,.026,.072,0,9,.002);box(-.202,.202,-.050,.050,.072,.108,GLASS,24);for(const x of[-.202,-.137,-.072,-.007,.058,.123,.194])box(x,x+.008,-.0515,.0515,.072,.108,CREAM);box(-.205,.205,-.052,.052,.106,.123,CREAM,0,.007);
    box(-.206,.206,-.0528,.0528,.068,.0725,CREAM);box(.2045,.2065,-.030,.030,.109,.118,LAMP,0,.001);for(const o of[-1,1]){box(.2045,.2070,o*.036-.008,o*.036+.008,.036,.046,LAMP,13);box(-.2070,-.2045,o*.036-.008,o*.036+.008,.036,.046,RED,31);for(const x of[.128,-.118])wheel(x,o*.046,.026,.026,.008)}});
  // a small cloud from an engine; a post at which cars are charged
  make("puff",()=>{const L=[];for(let j=0;j<=6;j++){const a=(j/6-.5)*3.14159;L.push([Math.cos(a),Math.sin(a),0])}round(L,{n:8,k:9})});
  make("charger",()=>{box(-.030,.030,-.022,.022,0,.300,CREAM,0,.003);box(.0295,.0320,-.014,.014,.205,.265,GREEN);box(-.034,.034,-.026,.026,.300,.314,DARK);rod([.028,0,.150],[.070,.012,.055],.008,DARK,4);rod([.070,.012,.055],[.030,.030,.120],.008,DARK,4)});
}

// ---------- the lanes: once around every whole block, clockwise, so that each lane lies in the street of its own block and has the houses at its right side
export function lanesOf(tw,n,dry){
  const c=Math.cos(tw.a/1000),s=Math.sin(tw.a/1000),ox=tw.b[0][0]/100,oy=tw.b[0][1]/100,nodes=new Map(),arcs=[];
  const at=(i,j,z)=>{const k=i*4096+j;let q=nodes.get(k);if(!q){const u=(i-.5)*PITCH,v=(j-.5)*PITCH;nodes.set(k,q={x:ox+u*c-v*s,y:oy+u*s+v*c,z,out:[],by:null})}return q};
  for(let k=0;k<n;k++){
    const b=tw.b[k];if(b[4]!==15)continue;const x=b[0]/100-ox,y=b[1]/100-oy,i=Math.round((x*c+y*s)/PITCH),j=Math.round((-x*s+y*c)/PITCH),z=b[2]/100,q=[at(i,j+1,z),at(i+1,j+1,z),at(i+1,j,z),at(i,j,z)];
    const L=q.map((A,e)=>{const B=q[(e+1)%4],d=[(B.x-A.x)/PITCH,(B.y-A.y)/PITCH];return{A,B,d,r:[d[1],-d[0]],z,on:[]}});
    if(L.every(a=>[.1,.5,.9].every(f=>dry(a.A.x+a.d[0]*f*PITCH+a.r[0]*.2,a.A.y+a.d[1]*f*PITCH+a.r[1]*.2))))for(const a of L){a.A.out.push(a);arcs.push(a)}
  }
  return arcs;
}
// the bend from one lane into the next: how long it is and how strongly it is pulled along both directions
function bend(a,b){const f=a.d[0]*b.d[0]+a.d[1]*b.d[1],r=a.r[0]*b.d[0]+a.r[1]*b.d[1];return f>.5?[2*CUT,2*CUT]:f<-.5?[3.14159*LANE,4*LANE]:r>0?[1.5708*(CUT-LANE),1.657*(CUT-LANE)]:[1.5708*(CUT+LANE),1.657*(CUT+LANE)]}
// where a vehicle is that has gone s along its lane, and where it looks
function place(v,s){
  const a=v.a,b=v.to;if(s<=RUN){const q=CUT+s;return[a.A.x+a.d[0]*q+a.r[0]*LANE,a.A.y+a.d[1]*q+a.r[1]*LANE,Math.atan2(a.d[1],a.d[0])]}
  const[l,m]=v.bend,t=clamp((s-RUN)/l,0,1),B=a.B,x0=B.x-a.d[0]*CUT+a.r[0]*LANE,y0=B.y-a.d[1]*CUT+a.r[1]*LANE,x1=B.x+b.d[0]*CUT+b.r[0]*LANE,y1=B.y+b.d[1]*CUT+b.r[1]*LANE,t2=t*t,t3=t2*t,h0=2*t3-3*t2+1,h1=t3-2*t2+t,h2=3*t2-2*t3,h3=t3-t2,g0=6*t2-6*t,g1=3*t2-4*t+1,g3=3*t2-2*t;
  return[h0*x0+h1*m*a.d[0]+h2*x1+h3*m*b.d[0],h0*y0+h1*m*a.d[1]+h2*y1+h3*m*b.d[1],Math.atan2(g0*(y0-y1)+g1*m*a.d[1]+g3*m*b.d[1],g0*(x0-x1)+g1*m*a.d[0]+g3*m*b.d[0])];
}
const pal=l=>l.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));
const PAINT={old:pal(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:pal(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:pal(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:pal(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:pal(["#e3a52f"]),newbus:pal(["#4fb889"]),box:pal(["#d8543f","#3d7fb5","#e9b949"])};
// the vehicles of a town: t = decade, ride = how its people travel (0 horses, 1 steam trains, 2 and 3 petrol cars, 4 electric cars and diesel lorries, 5 all electric)
export function fleetOf(arcs,i,t,ride,small,site){
  const V=[];if(arcs.length<4)return V;const cars=ride>1,share=cars?t<8?.24:t<11?.34:.46:t<4?.20:.34,n=Math.min(small?34:52,Math.max(2,Math.round(arcs.length*share)));
  for(let j=0;j<n;j++){
    const x=rand(i*61+j,71),y=rand(i*61+j,72);let k="cart";
    if(cars){const b=t<11?.34:t<16?.24:.36,l=.11,o=t<8?0:.07,h=t<9?.12:0;k=x<b?t>=14&&x<b*.34?"boxbike":y<.5?"bike":"bikeb":x<b+l?"lorry":x<b+l+o?"bus":x<b+l+o+h?"cart":t<11?"oldcar":"car"}else if(t>=4&&x<(t<5?.30:.62))k=y<.6?"bike":"bikeb";
    const clean=ride===5||ride===4&&k==="car",C=k==="oldcar"?PAINT.old:k==="car"?clean?PAINT.clean:PAINT.petrol:k.startsWith("bike")?PAINT.bike:k==="boxbike"?PAINT.box:k==="bus"?ride===5?PAINT.newbus:PAINT.bus:PAINT.petrol,a=arcs[Math.floor((j+.15+.7*rand(i*61+j,73))/n*arcs.length)%arcs.length],F=FLEET[k];
    if(a.on.some(v=>v.k!==undefined))continue;
    const v={id:i*61+j,k,a,s:.3+1.2*y,f:F[2]*(.94+.12*rand(i*61+j,74)),now:0,way:9*y,turns:0,big:0,len:F[1],size:F[0],c:C[Math.floor(rand(i*61+j,75)*C.length)],smoke:cars&&!clean&&/car|lorry|bus/.test(k),wait:0,hold:0,free:0};
    v.model=bodyOf(k,t,site?.k,rand(v.id,76));
    choose(v);a.on.push(v);V.push(v);
  }
  for(const a of arcs)a.on.length=0;return V;
}
function choose(v){const o=v.a.B.out,l=o.filter(b=>b.d[0]*v.a.d[0]+b.d[1]*v.a.d[1]>-.5),L=l.length?l:o,on=L.find(b=>b.d[0]*v.a.d[0]+b.d[1]*v.a.d[1]>.5),r=rand(v.id*7+v.turns++,81);v.to=on&&r<.5?on:L[Math.floor(rand(v.id*7+v.turns,82)*L.length)];v.bend=bend(v.a,v.to)}
// one step: people = [who, x, y, …] of those who are walking now; stop(v): somebody talks with the rider
export function drive(V,dt,people,stop){
  for(const v of V)v.a.on.push(v);
  for(const v of V){
    const front=v.s+v.len/2,L=v.bend[0],B=v.a.B;let room=9;
    for(const u of v.a.on)if(u!==v&&u.s>v.s)room=Math.min(room,u.s-u.len/2-front);
    if(v.s>RUN-1.6)for(const u of v.to.on)if(u!==v)room=Math.min(room,RUN+L+u.s-u.len/2-front);
    // a crossing belongs to one of them at a time
    if(B.out.length>1&&v.s<RUN){if(front>RUN-.55&&B.by!==v){if(!B.by||v.hold>4.5){B.by=v;v.at=B;v.hold=0}else{v.hold+=dt;room=Math.min(room,RUN-.06-front)}}}
    if(v.at&&v.at!==B&&v.s-v.len/2>-.02){if(v.at.by===v)v.at.by=null;v.at=null}
    // people go first
    v.free-=dt;if(v.free<0&&v.p){const c=Math.cos(v.p[2]),n=Math.sin(v.p[2]);let near=9;for(const q of people){const x=q[1]-v.p[0],y=q[2]-v.p[1],f=x*c+y*n;if(f>v.len*.35&&f<v.len/2+.55&&Math.abs(y*c-x*n)<.19)near=Math.min(near,f-v.len/2-.14)}if(near<9){room=Math.min(room,near);v.wait+=dt;if(v.wait>2.8){v.wait=0;v.free=2.5}}else v.wait=Math.max(0,v.wait-dt)}
    const want=stop&&stop(v)?0:v.f*(v.s>RUN?.8:1)*clamp((room-.10)/.45,0,1);v.now+=clamp(want-v.now,-5*dt,1.5*dt);if(v.now<0)v.now=0;const go=v.now*dt;v.s+=go;v.way+=go;v.big=Math.min(1,v.big+dt*1.5);
    if(v.s>=RUN+L){v.s-=RUN+L;v.a=v.to;choose(v)}
  }
  for(const v of V){v.a.on.length=0;v.p=place(v,v.s);v.z=v.a.z}
}
