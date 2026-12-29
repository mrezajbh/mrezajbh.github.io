// The harbours of the living map: a straight quay for each town at the sea, what stands on it in each time, the wooden piers of 1850, the berths, and the people who work there.
// A program searched the places: open water in front of the whole quay, land behind it, the town close by. They are drawn for the game and are not the real harbours.
import {shippingModels} from "./shipping.js";
import {bodyOf} from "./transit.js";
import {parkedBody} from "./coachwork.js";
export const TILE=1.04;                                                  // side of one slab of the quay
const WHITE=[1,1,1],STONE=[[.66,.60,.50],[.63,.61,.57],[.66,.67,.66]],WALLS=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],ROOFS=[[.71,.33,.24],[.36,.40,.44]];

// ---------- the models (kit.js); the front of a quay looks to -y, x runs along it
export function docks(kit){
  const {make,box,round,tube,rod,quad,face}=kit;
  shippingModels(kit);
  const DARK=34,TIMBER=19,PLANK=20,SAFE=28,GREEN=31,STEEL=11,TANK=45;
  const slab=()=>{box(-.52,.52,0,1.04,-.72,.030,53,28,0,95);quad([[-.52,.0,.034],[.52,.0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],53,28,[250,250,250,250])};
  // a slab at the water: wall with tyres, bollards, the two rails of the cranes
  make("kai",()=>{
    slab();box(-.52,.52,-.016,.085,-.06,.052,8);box(-.52,.52,.092,.108,.034,.0375,SAFE,0,0,235);
    for(const y of[.170,.680]){box(-.52,.52,y-.028,y+.028,.034,.0365,10,0,0,230);box(-.52,.52,y-.009,y+.009,.036,.046,STEEL,0,0,235)}
    for(const x of[-.36,-.02,.32]){
      tube(1,[x,-.062,-.15],.082,.082,.046,DARK,{n:14,k:25});
      tube(1,[x,-.066,-.15],.036,.036,.004,53,{n:10,k:25});
      for(const d of [-1,1])rod([x+d*.042,-.043,-.092],[x+d*.062,-.009,.038],.006,STEEL,4,.006,26);
    }
    // Rungs stay between the fenders and below the path of the spreader.
    for(const x of [.105,.186])rod([x,-.041,-.54],[x,-.041,.051],.007,SAFE,5,.007,23);
    for(let j=0;j<8;j++)rod([.105,-.041,.035-j*.077],[.186,-.041,.035-j*.077],.005,SAFE,5,.005,23);
    for(const x of[-.26,.26]){
      box(x-.043,x+.043,.002,.07,.052,.059,10,26);
      tube(2,[x,.035,.059],.026,.026,.046,DARK,{n:10,k:26});
      tube(2,[x,.035,.105],.038,.034,.017,DARK,{n:10,k:26});
    }
    box(-.52,.52,.98,.988,.034,.0355,9,0,0,225)});
  make("apron",()=>{slab();box(-.004,.004,0,1.04,.034,.0352,9,0,0,225);box(-.52,.52,.516,.524,.034,.0352,9,0,0,225)});
  // coal between low walls of planks
  make("coalheap",()=>{for(const[x,y,r,h]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.40,-.05,.20,.14],[-.18,-.16,.17,.10],[.26,-.18,.18,.11]])round([[r,.0,DARK],[r*.86,h*.24,DARK],[r*.55,h*.62,DARK],[r*.24,h*.92,DARK],[0,h,DARK]],{x,y,n:7,sy:.92});box(-.60,.60,.33,.365,0,.13,TIMBER);for(const x of[-.60,.565])box(x,x+.035,-.30,.365,0,.13,TIMBER)});
  // crates, barrels and sacks
  make("goods",()=>{for(const[x,y,z,a]of[[-.38,.10,0,.20],[-.16,.13,0,.18],[-.30,.12,.20,.17],[.40,.12,0,.19]])box(x-a/2,x+a/2,y-a/2,y+a/2,z,z+a,PLANK+(z?1:0),0,.004);
    for(const[x,y]of[[.06,.16],[.20,.10],[.10,.0],[.24,-.05]])round([[.058,0,TIMBER],[.070,.075,PLANK],[.070,.085,DARK],[.058,.16,TIMBER],[0,.16,PLANK]],{x,y,n:9});
    for(const[x,y,z]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.10,-.14,0]])round([[.05,0,2],[.086,.03,2],[.080,.075,2],[.02,.105,2],[0,.105,2]],{x,y,z,n:8,sx:1.15,sy:.8})});
  // tanks for fuel that was made from wind: two round domes, a green band, pipes to the edge
  make("greentanks",()=>{for(const[x,y,r]of[[-.36,.10,.30],[.32,.14,.26]]){round([[r*1.12,0,8],[r*1.12,.04,8],[r,.04,TANK],[r,.30,TANK],[r,.30,GREEN],[r,.37,GREEN],[r,.37,TANK],[r*.86,.47,TANK],[r*.5,.55,TANK],[0,.58,TANK]],{x,y,n:18});rod([x,y,.57],[x,y,.64],.014,STEEL,5)}
    for(const y of[-.24,-.30]){tube(0,[-.55,y,.07],.020,.020,1.10,y<-.27?STEEL:GREEN,{n:7});for(const x of[-.40,0,.40])box(x-.012,x+.012,y-.012,y+.012,0,.06,10)}rod([-.36,-.20,.07],[-.36,-.24,.07],.02,GREEN,6);rod([.32,-.13,.07],[.32,-.24,.07],.02,GREEN,6)});
  // parts of wind turbines that wait for their ship: three blades on stands, two pieces of a tower
  make("windparts",()=>{for(const[y,z]of[[-.24,.14],[-.09,.14],[.06,.14]]){rod([-.80,y,z],[-.62,y,z],.034,0,8,.040);rod([-.62,y,z],[.20,y,z+.012],.040,0,8,.026);rod([.20,y,z+.012],[.82,y,z+.03],.026,0,8,.004)}
    for(const x of[-.66,.10])box(x-.02,x+.02,-.30,.12,0,.105,SAFE);for(const x of[-.44,.30]){tube(0,[x-.30,.30,.115],.115,.110,.60,TANK,{n:14,cap:10});for(const o of[-.2,.2])box(x+o-.02,x+o+.02,.20,.40,0,.03,SAFE)}});
  // a cargo ship of the years before the containers: two holds with their own derricks, the house in the middle; the bow looks to x
  make("motorship",()=>{
    const X=[-1.10,-1.02,-.80,-.40,.40,.72,.94,1.12],W=[.10,.17,.215,.225,.225,.18,.095,.006],top=x=>.155+.075*Math.max(0,(x-.35)/.77)**2+.030*Math.max(0,(-x-.6)/.5)**2;
    for(let i=0;i<X.length-1;i++){const[a,b]=[X[i],X[i+1]],[u,v]=[W[i],W[i+1]],h=top(a),k=top(b);
      for(const[z0,z1,y0,y1,c]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){const e=z1===1,l=e?h:z1,m=e?k:z1,A=x=>x*y0,B=x=>x*y1;face([[a,-A(u),z0],[b,-A(v),z0],[b,-B(v),m],[a,-B(u),l]],c);face([[b,A(v),z0],[a,A(u),z0],[a,B(u),l],[b,B(v),m]],c)}
      face([[a,-u,h-.022],[b,-v,k-.022],[b,v,k-.022],[a,u,h-.022]],PLANK)}
    face([[X[0],W[0]*.86,-.15],[X[0],-W[0]*.86,-.15],[X[0],-W[0],top(X[0])],[X[0],W[0],top(X[0])]],26);
    box(-.24,.20,-.185,.185,.13,.25,0);box(-.20,.16,-.165,.165,.25,.35,0);box(.0,.15,-.200,.200,.35,.43,0);box(.151,.154,-.17,.17,.375,.41,10);for(const y of[-.187,.187])box(-.20,.16,y-.001,y+.001,.175,.20,10);
    round([[.062,.35,28],[.058,.50,28],[.058,.50,10],[.056,.56,10],[0,.56,10]],{x:-.10,n:12,sx:1.25});
    for(const[x,d]of[[-.62,1],[.52,-1]]){for(const o of[-.17,.17]){box(x+o-.115,x+o+.115,-.105,.105,.12,.175,TIMBER);box(x+o-.10,x+o+.10,-.09,.09,.175,.188,2)}rod([x,0,.12],[x,0,.72],.016,7,6,.010);rod([x,-.09,.60],[x,.09,.60],.008,7,5);
      for(const o of[-.30,.30])for(const y of[-.05,.05])rod([x+Math.sign(o)*.02,y*.6,.24],[x+o,y*1.5,.52],.008,7,5,.006)}
    for(const y of[-.17,.17])round([[0,0,0],[.034,.012,0],[.040,.034,0],[0,.036,9]],{x:-.12,y,z:.355,n:8,sx:1.9,sy:.8})});
  // a mast with lamps
  make("floodlight",()=>{rod([0,0,0],[0,0,1.02],.018,10,6,.012);box(-.13,.13,-.022,.022,1.0,1.035,10);for(const x of[-.10,0,.10])box(x-.032,x+.032,-.045,-.018,.985,1.045,47,13)});
}

// ---------- places. K = harbour of a town in the packed map: p = middle of the edge, a = direction, L x D slabs, w = side (1 or -1) at which the ship comes in, s = how far the land lies behind the edge
// at the two berths, j = pier for boats, g = a bit of road to the town
export const place=(K,x,y)=>{const c=Math.cos(K.a/1000),s=Math.sin(K.a/1000);return[K.p[0]/100+x*c-y*s,K.p[1]/100+x*s+y*c]};
const half=K=>K.L*TILE/2,FRONT=.58,two=K=>K.L>5;
// berths: where ships lie, along the edge; the first one is kept free for the ship that comes and goes
export const berths=K=>two(K)?[K.w*half(K)/2,-K.w*half(K)/2]:[0];
export const berthOf=K=>place(K,berths(K)[0],-FRONT);
// which ship sails in which time: sails, steam, motor ships with their own derricks, and from the 1970s on containers; r = 0 to 1, green = share of fuel that is made from wind and sun
export const shipOf=(t,r,green=0)=>t<3?"sailship":t<7||t<10&&r<.45?"steamship":t<12?"motorship":r<green?"greenship":"cargo";
// Align a crane with the middle row of the ship that stays. The two
// container ship meshes have different bay spacing and both can face either way.
const craneX=(K,view,i,rand)=>{
  const ship=shipOf(view.t,rand(i*997,3*view.t),view.green);
  return berths(K)[1]+(rand(i*997,4)<.5?1:-1)*(ship==="greenship"?.22:-.18);
};
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const freight=[[.79,.31,.19],[.24,.46,.70],[.26,.55,.42]];
// The hoist first lifts clear of the bollards and quay wall, then traverses
// the beam. A symmetric return stroke gives both ends a short dwell.
export function quayActivity(map,view,T,cur,still,small,emit,rand){
  if(view.t<12||cur.d>(small?65:95))return;
  for(let i=0;i<map.towns.length;i++){
    const K=map.towns[i].kai;
    if(!K||!two(K)||view.areas[i].age<=2)continue;
    if(Math.hypot(cur.x-K.p[0]/100,cur.y-K.p[1]/100)>cur.d+10)continue;
    const x=craneX(K,view,i,rand),A=K.a/1000,ground=K.p[2]/100+.034;
    const t=still?4:8-Math.abs(8-(T+i*3.71)%16);
    const y=-FRONT+(.425+FRONT)*ease((t-2.5)/3);
    const z=.4+(ground+.46-.4)*ease((t-.5)/2)-.46*ease((t-5.5)/2);
    const [X,Y]=place(K,x,y),beam=ground+.85*1.2-.05;
    emit("trolley",X,Y,beam,1,A,WHITE,i);
    emit("liftBox",X,Y,z,1,A,freight[i%3],i);
    for(const d of [-1,1]){
      const [u,v]=place(K,x+d*.084,y);
      emit("hoistCable",u,v,z+.14,beam-z-.14,A,WHITE,i);
    }
  }
}
// everything of the harbour of town i
export function harbour(tw,v,view,i,put,rand,small){
  const K=tw.kai;if(!K)return;const t=view.t,A=K.a/1000,z=K.p[2]/100,h=half(K),R=j=>rand(i*997,j),B=berths(K);let q=0;
  const at=(m,x,y,s=1,a=0,C1=WHITE,C2=WHITE,up=.034)=>{const[X,Y]=place(K,x,y);put(`kai${i}.${m}${q++}`,m,X,Y,z+up,s,A+a,C1,C2,i,R(q))};
  // the pier for small boats, in every time
  if(K.j){const[x,y]=K.j;at("jetty",x/100,y/100+.8,1,0,WHITE,WHITE,-.02);for(const o of[-1,1])if(o<0||!small){const[X,Y]=place(K,x/100+o*.36,y/100+.55+.3*(o>0));put(`kai${i}.b${o}`,t<8?"sailship":"fishing",X,Y,0,t<8?.42:.80,A+Math.PI/2*(o>0?1:-1),WHITE,WHITE,i,.5)}}
  // the ship that stays at the quay
  if(B.length>1){const[X,Y]=place(K,B[1],-FRONT);put(`moor${i}`,shipOf(t,R(3*t),view.green),X,Y,0,1,A+(R(4)<.5?0:Math.PI),WHITE,WHITE,i,.5)}
  if(v.age<1){                                                         // wooden piers, before the quay is built
    K.s.forEach((s,b)=>{const l=Math.max(1.6,s/100+.22),n=Math.ceil(l/1.6);for(let j=0;j<n;j++)at("jetty",B[b],-.12+.8+(n>1?(l-1.6)*j/(n-1):0),1,0,WHITE,WHITE,-.02);at("goods",B[b]+.55,s/100+.55,.8)});return}
  const paving=STONE[t<5?0:t<11?1:2],new_=t>11&&v.age>2;
  for(let c=0;c<K.L;c++)for(let r=0;r<K.D;r++)at(r?"apron":"kai",-h+(c+.5)*TILE,r*TILE,1,0,paving,WHITE,0);
  if(K.g){const[x0,y0,x1,y1]=K.g,d=Math.hypot(x1-x0,y1-y0)/100,n=Math.max(1,Math.ceil((d+.1)/.5)),a=Math.atan2(y1-y0,x1-x0)-Math.PI/2;for(let j=0;j<n;j++){const f=(j+.0)/n;put(`kai${i}.g${j}`,"apron",(x0+(x1-x0)*f)/100,(y0+(y1-y0)*f)/100,z-.004,.52,a,[.45,.46,.48],WHITE,i,.5)}}
  const positions=new_?(two(K)?[B[0],craneX(K,view,i,rand)]:[0]):two(K)?[-h*.62,0,h*.62]:[-h*.45,h*.45];
  if(new_&&K.L>6)positions.push(0);
  for(const x of positions)at(new_?"crane2":"crane1",x,.425,new_?.85:1.05);
  // the row behind the cranes, and the houses at the back; what lies there follows from the game
  const coal=v.k.coal||v.hearthd>.6||v.stackd>.7||v.net==="coal",oil=t>6&&(v.ride>1&&v.ride<5||v.k.oilst||v.stackd===.55),wind=v.k.sea&&v.k.sea.length&&t>12,fuel=view.green>0||v.k.efuel||v.k.ammonia,store=[fuel&&"greentanks",oil&&(t<12?"oiltanks":"tanks"),oil&&t>11&&K.D>2&&two(K)&&"tanks"].filter(x=>x),deep=K.D>2,y1=deep?1.36:1.48,n1=Math.max(2,Math.floor((2*h+.1)/1.25)),slots=[...Array(n1)].map((_,j)=>-h+(j+.5)*2*h/n1),row=[];
  if(coal)row.push("coalheap");if(wind&&K.L>3)row.push("windparts");if(coal&&!new_&&n1>4)row.push("coalheap");
  while(row.length<n1)row.push(new_?"boxes":"goods");if(!deep){row[n1-1]="ware";if(n1>2&&store.length)row[n1-2]=store[0]}
  slots.forEach((x,j)=>{const m=row[(j*2+(j*2>=n1&&n1%2===0?1:0))%n1];m==="ware"?at(m,x,y1,.92,0,WALLS[1],ROOFS[0]):at(m,x,y1,m.endsWith("tanks")?.72:m==="boxes"?.96:m==="windparts"?.72:.94,m==="boxes"&&R(j)<.5?Math.PI:0)});
  if(deep){const n2=Math.max(2,Math.floor(2*h/1.42));for(let j=0;j<n2;j++){const x=-h+(j+.5)*2*h/n2,m=n2-1-j<n2-1?store[n2-1-j]:0;if(m)at(m,x,2.52,.76);else at("ware",x,2.50,.96,0,WALLS[(j+i)%3],ROOFS[j%2])}}
  if(t>4)for(const x of two(K)?[-h+.12,0,h-.12]:[-h+.12,h-.12])at("floodlight",x,.90);
  const parked=v.ride>1?bodyOf("lorry",t,v.k,R(9)):"cart";
  at(small?parked:parkedBody(parked),slots[0]+.62,deep?1.94:.98,v.ride>1?2.2:2.4,Math.PI*(R(8)<.5));
}
// who works at the harbour: they stand near the ships and the goods, and one of them looks at the visitor from time to time
export function dockers(tw,v,i,t,rand,small){
  const K=tw.kai;if(!K)return[];const h=half(K),B=berths(K),out=[],z=K.p[2]/100+(v.age<1?.0:.04),who=t<5?["farmer","man0","crew0"]:t<10?["worker1","crew0","man1"]:t<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],C=[[.30,.42,.60],[.38,.50,.34],[.74,.57,.28],[.54,.38,.30]];
  // Face the timber piles or the nearest stack and keep out of the hoist lane.
  const WORK=2,SERVE=8,stacks=K.D>2?.93:1.04; // figure actions in folk.js
  const S=v.age<1?B.map((x,j)=>[x,(K.s[j]??100)/100-.08,WORK,0]):(two(K)?
    [[h*.33,.29],[-h*.4,stacks,SERVE,Math.PI/2],[h*.92,.95],[-h*.90,.30],[-h*.28,.27],[h*.30,1.97]]:
    [[h*.22,.28],[-h*.86,.30],[h*.84,.94],[-h*.50,stacks,SERVE,Math.PI/2]]).slice(0,small?4:6);
  S.forEach(([x,y,act,yaw],j)=>{
    if(v.age>0&&K.D<3&&y>1.9)return;
    const [X,Y]=place(K,x,y),a=yaw??((j%2?.6:-Math.PI/2)+rand(i*71+j,3));
    out.push({m:who[j%3],at:[X,Y,z,K.a/1000+a],act,phase:9*rand(i*71+j,4),c:C[(i+j)%4],k:.97+.1*rand(j,5)});
  });
  return out;
}
