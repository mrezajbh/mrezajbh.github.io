// One tube of an ozone maker on the bench. Outside a tube of steel with water behind it, its front replaced by a mesh of wire so that one sees the light; inside a tube of glass with metal on its inner side; between them the gap
// for the oxygen, drawn much wider than it is. The sparks jump only while the figure on the chart runs along its steep sides, and the whole cycle is slowed down thirteen thousand times. The ozone bubbles through a column of
// water. How many sparks one sees, and how bright they are, is a picture, not a measurement.
import {at,ry,size,chain,curve} from "./rig.js";
import {bench,fresh,dial,hand,lying,bolts,seeds,clamp} from "./parts.js";
const PI=Math.PI,X0=-1.10,X1=.78,L=X1-X0,Z=1.24,RS=.40,CX=1.60,CY=.06,TX=-1.78,TY=-.10,GX=1.02,GZ=Z+.66;
export const cam={x:.0,y:0,z:1.12,half:1.40,wide:2.42,d:10.5,az:-15,el:9},box={x:0,y:0,r:2.8,h:2.8};
// porcelain with ribs, standing on z = 0
const ribs=(k,r,h,n)=>{const P=[[0,0],[r*.62,0]];for(let i=0;i<n;i++){const z=h*(i+.2)/n;P.push([r*.62,z],[r,z+h*.18/n],[r*.98,z+h*.30/n],[r*.62,z+h*.52/n])}P.push([r*.5,h],[0,h]);k.lathe(P,24)};
export function make(k){
  bench(k);
  // the steel: only its far half, with the water jacket behind it; the cut edges closed
  k.use("steel",0);lying(k,X0,X1,0,Z,[[RS,0],[.455,0],[.455,L],[RS,L],[RS,0]],44,1);k.use("blue");lying(k,X0+.12,X1-.12,0,Z,[[.455,0],[.57,.02],[.58,.04],[.58,L-.28],[.57,L-.26],[.455,L-.24]],44,1);
  for(const s of[-1,1]){k.use("steel").on(at((X0+X1)/2,0,s>0?Z+RS:Z-.455),()=>k.box(L,.012,.055,.001));k.use("blue").on(at((X0+X1)/2,.004,s>0?Z+.456:Z-.578),()=>k.box(L-.26,.012,.122,.001))}
  // the mesh in front
  k.use("steel");for(let i=0;i<=24;i++){const x=X0+.05+(L-.10)*i/24;k.pipe(Array.from({length:15},(_,j)=>{const a=-PI/2+PI*j/14;return[x,-(RS+.006)*Math.cos(a),Z+(RS+.006)*Math.sin(a)]}),.0042,4,false)}
  for(let j=1;j<12;j++){const a=-PI/2+PI*j/12;k.pipe([[X0,-(RS+.013)*Math.cos(a),Z+(RS+.013)*Math.sin(a)],[X1,-(RS+.013)*Math.cos(a),Z+(RS+.013)*Math.sin(a)]],.0042,4,false)}
  // the flanges and the caps of white plastic
  for(const[x,d]of[[X0,-1],[X1,1]]){k.use("iron");lying(k,Math.min(x,x+d*.07),Math.max(x,x+d*.07),0,Z,[[.36,0],[.62,0],[.63,.01],[.63,.06],[.62,.07],[.36,.07],[.36,0]],48);bolts(k,x+d*.07,0,Z,.55,12,.022,d)}
  k.use("white");k.on(chain(at(X0-.07,0,Z),ry(-PI/2)),()=>k.lathe([[0,0],[.47,0],[.47,.13],[.44,.17],[.12,.17],[0,.17]],44));k.on(chain(at(X1+.07,0,Z),ry(PI/2)),()=>k.lathe([[0,0],[.47,0],[.47,.13],[.44,.17],[.10,.17],[0,.17]],44));
  // the high voltage: porcelain, a rod of brass, the cable, the transformer with its ribs
  k.use("brick").on(chain(at(X0-.24,0,Z),ry(-PI/2)),()=>ribs(k,.105,.30,4));k.use("brass").rod([X0-.54,0,Z],[X0-.64,0,Z],.022);k.on(at(X0-.65,0,Z),()=>k.ball(.045,16));
  k.use("green").on(at(TX,TY,.05),()=>k.box(.62,.48,.56,.02));for(let i=0;i<9;i++)for(const s of[-1,1])k.on(at(TX-.26+.065*i,TY+s*.265,.10),()=>k.box(.018,.07,.44,.003));k.use("iron").on(at(TX,TY,0),()=>k.box(.66,.50,.05,.008));k.on(at(TX,TY,.61),()=>k.box(.66,.52,.035,.006));
  for(const s of[-1,1]){k.use("brick").on(at(TX+s*.16,TY,.645),()=>ribs(k,.075,.24,3));k.use("brass").on(at(TX+s*.16,TY,.885),()=>k.ball(.034,14))}
  k.use("red").pipe(curve([[TX+.16,TY,.90],[TX+.20,TY+.01,1.02],[TX+.12,TY+.05,1.16],[X0-.70,0,Z+.02],[X0-.65,0,Z]],8),.016,8);k.use("black").pipe(curve([[TX-.16,TY,.90],[TX-.20,TY+.10,1.04],[TX-.02,TY+.40,1.06],[X0-.10,.44,.82],[X0+.10,.40,.90],[X0+.16,.30,Z-.50]],8),.014,8);
  // two stands
  for(const x of[X0+.34,X1-.34]){k.use("iron").on(at(x,.02,0),()=>k.box(.34,.44,.05,.008));for(const s of[-1,1])k.rod([x+s*.09,.10,.04],[x+s*.05,.16,Z-.54],.026)}
  // the bottle of oxygen: white shoulder, valve, thin pipe of copper into the left cap
  const BX=-1.98,BY=.62;k.use("blue").on(at(BX,BY,0),()=>k.lathe([[0,0],[.17,0],[.185,.02],[.185,1.22]],32));k.use("white").on(at(BX,BY,1.22),()=>k.lathe([[.185,0],[.18,.07],[.14,.17],[.075,.24],[.06,.27],[.06,.32],[0,.32]],32));k.use("brass").on(at(BX,BY,1.54),()=>k.cyl(.036,.14,{n:14}));k.rod([BX-.01,BY-.10,1.62],[BX,BY,1.62],.024);k.use("black").on(at(BX,BY,1.70),()=>k.cyl(.065,.03,{n:18}));
  k.use("copper").pipe(curve([[BX+.03,BY-.02,1.62],[BX+.22,BY-.10,1.66],[BX+.50,.22,1.80],[X0-.20,.10,1.84],[X0-.15,.06,Z+.62],[X0-.15,.04,Z+.44]],9),.017,10);
  // the gauge on the right cap
  k.use("brass").rod([GX-.06,0,Z+.44],[GX-.06,0,GZ-.14],.018);dial(k,GX-.06,-.03,GZ,.155,11);
  // the pipe to the water, the column, a tap and a glass
  k.use("steel").pipe(curve([[X1+.20,0,Z-.10],[X1+.36,0,Z-.12],[X1+.43,0,Z-.42],[X1+.43,.01,.40],[X1+.50,.03,.16],[CX-.18,CY,.13],[CX,CY,.13]],9),.028,12);k.use("iron").on(at(CX,CY,0),()=>k.cyl(.33,.09,{n:40}));k.use("brass").on(at(CX,CY,.12),()=>k.cyl(.13,.035,{n:28}));
  k.use("water").on(at(CX,CY,.095),()=>k.lathe([[0,0],[.262,0],[.262,1.62],[0,1.62]],40));k.use("glass").on(at(CX,CY,.09),()=>k.lathe([[.275,0],[.275,1.95],[.285,1.965],[.292,1.95],[.292,0]],44));k.use("iron").on(at(CX,CY,2.03),()=>k.lathe([[0,.06],[.20,.055],[.305,.03],[.315,.02],[.315,0],[.295,0]],40));k.use("steel").pipe(curve([[CX,CY,2.08],[CX,CY,2.20],[CX+.08,CY+.05,2.28],[CX+.30,CY+.16,2.29]],7),.024,10);
  k.use("brass").rod([CX,CY-.27,.34],[CX,CY-.43,.34],.026);k.rod([CX,CY-.40,.35],[CX,CY-.40,.25],.02);k.on(at(CX,CY-.35,.36),()=>k.cyl(.018,.07,{n:10}));k.rod([CX-.055,CY-.35,.43],[CX+.055,CY-.35,.43],.012);
  k.use("water").on(at(CX,CY-.42,.012),()=>k.lathe([[0,0],[.062,0],[.074,.13],[0,.13]],24));k.use("glass").on(at(CX,CY-.42,0),()=>k.lathe([[0,0],[.066,0],[.070,.012],[.084,.19],[.080,.19],[.066,.014],[0,.014]],28));
  // node 1: the glass tube with its metal; it grows and shrinks with the gap
  k.use("lead",1).on(chain(at(-L/2-.05,0,0),ry(PI/2)),()=>k.lathe([[0,0],[.362,0],[.372,.01],[.372,L+.09],[.362,L+.10],[0,L+.10]],48));k.use("glass",1).on(chain(at(-L/2-.06,0,0),ry(PI/2)),()=>k.lathe([[RS,0],[RS,L+.12]],52));
}
const N=150,Q=seeds(N,6),B=seeds(46,4);
export const state=()=>({lit:0,t:0,n:0,p:Q.map(q=>[q[0],q[1],q[2],q[3]]),flow:0});
export function run(rig,M,S,dt){
  const L0=fresh(rig.live),o=S.o,on=o.on?1:0;M.t+=dt;rig.t=M.t;rig.tone=[.50,.50,.58];M.lit+=((S.now[2]?1:0)-M.lit)*Math.min(1,dt*11);const g=.055+.155*(S.gap-.1)/.5,rg=RS-g,power=clamp(S.lit/.35,0,1.6),fire=on*(.30+.70*M.lit);
  rig.node(1,chain(at((X0+X1)/2,0,Z),size(1,rg/RS,rg/RS)));
  rig.glow(1,.66,.40,1,2.6+2.2*M.lit);rig.glow(2,.86,.70,1,3.4);
  // sparks: thin threads from the glass to the steel, each for a short while; more of them when more power goes in
  const D=[],want=on*Math.min(N,10+110*power);M.n+=(want-M.n)*Math.min(1,dt*4);
  for(let i=0;i<N&&i<M.n;i++){const q=M.p[i];q[3]-=dt*(1.4+Q[i][4]*2.2);if(q[3]<0){q[3]=1;q[0]=(q[0]+.137+.31*Q[i][5])%1;q[1]=(q[1]+.618+.21*Q[i][4])%1}
    const x=X0+.07+(L-.14)*q[0],a=(-.56+1.12*q[1])*PI,w=Math.min(1,q[3]*5,(1-q[3])*7+.2)*fire;if(w<.08)continue;const c=Math.cos(a),s=Math.sin(a),P=[];for(let j=0;j<=3;j++){const r=rg+.004+(RS-rg-.008)*j/3,b=j===1||j===2?.014*Math.sin(M.t*31+i*7+j*2.4):0;P.push([x+b,-r*c,Z+r*s+b*.5])}
    L0.use(i%5?"glow":"glow2",0).pipe(P,.0030+.0034*w,4,false);D.push({x,y:-(rg+.012)*c,z:Z+(rg+.012)*s,s:.040+.030*w,a:.42*w,b:.42,c:0,k:5})}
  // the glow of the gap as a whole
  for(let i=0;i<46;i++){const q=B[i],a=(-.5+q[1])*PI*1.02,r=rg+g*.5;D.push({x:X0+.06+(L-.12)*(i+.5)/46,y:-r*Math.cos(a),z:Z+r*Math.sin(a),s:.24+.10*q[2],a:(.10+.34*Math.min(1,power))*fire*(1+.14*Math.sin(M.t*(7+5*q[3])+i)),b:.05,c:0,k:5})}
  // bubbles in the column: as many as the gas that comes, which is always the same; they start with the machine
  for(let i=0;i<34;i++){const q=Q[i],w=(M.t*(.20+.10*q[1])+q[0])%1,a=6.283*q[2]+w*2.2,r=.03+.17*Math.sqrt(q[3])*Math.min(1,.35+w*1.6);D.push({x:CX+r*Math.cos(a),y:CY+r*Math.sin(a),z:.19+1.50*w,s:.017+.013*q[4],a:.62,b:.5,k:1})}
  rig.dots=D;hand(L0,GX-.06,-.03,GZ,.155,-2.2+4.4*S.bar/2.5,"red");
}
