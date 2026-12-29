// The plasma torch: carbon dioxide from a bottle swirls up a tube of quartz, microwaves come through a square duct and light it. Behind the flame a cooled throat of copper slides up and down: close to the flame it cools
// fast. A ring of small jets blows cold gas in. How bright the flame is, where the throat stands and how much blows in follow the knobs. Drawn after no particular torch.
import {at,ry,rz,size,chain,curve} from "../../../../../assets/js/game/lab/rig.js";
import {bench,fresh,dial,hand,seeds,clamp} from "../../../../../assets/js/game/lab/parts.js";
import {TOPS,torch} from "./e-torch.js";
const PI=Math.PI,X=-.18,R=.17,Z0=.44,Z1=2.02,GX=-1.70,GY=.30,DX=.92,DY=-.34,BEST=torch(TOPS.p,TOPS.r,TOPS.m).eff;
export const cam={x:.10,y:0,z:1.13,half:1.36,wide:2.42,d:10.5,az:-17,el:10},box={x:0,y:0,r:2.75,h:2.9};
export function make(k){
  bench(k);
  // the bottle with its valve and gauge
  k.use("grey",0).on(at(GX,GY,0),()=>k.lathe([[.21,0],[.215,.03],[.215,1.28],[.19,1.42],[.10,1.52],[.075,1.56],[0,1.56]],36));k.use("cream").on(at(GX,GY,1.02),()=>k.ring(.214,.218,.16,{n:40}));k.use("brass").on(at(GX,GY,1.55),()=>k.cyl(.052,.16,{n:16}));k.rod([GX-.02,GY,1.64],[GX+.22,GY,1.64],.03);k.on(at(GX,GY,1.70),()=>k.wheel(.085,{w:.022,t:.018,spokes:4,hub:.02,sw:.008,n:28}));dial(k,GX+.17,GY-.05,1.75,.085,7);
  k.use("copper").pipe(curve([[GX+.22,GY,1.64],[GX+.40,GY,1.58],[GX+.46,GY,1.1],[GX+.52,GY,.62],[X-.62,.16,.50],[X-.17,.12,.53]],9),.022,12);k.use("iron");for(const z of[.42,1.12])k.on(at(GX,GY,z),()=>k.ring(.216,.232,.05,{n:36}));k.on(at(GX,GY+.24,0),()=>k.box(.30,.05,1.24,.01));
  // the foot and the head where the gas swirls in
  k.use("iron").on(at(X,0,0),()=>k.lathe([[.36,0],[.36,.035],[.13,.08],[.095,.30],[0,.30]],36));k.use("brass").on(at(X,0,.30),()=>k.lathe([[.20,0],[.24,.02],[.24,.12],[.21,.17],[R+.02,.19],[R+.02,.23],[0,.23]],40));for(const s of[-1,1])k.rod([X+s*.13,s*.24,.41],[X+s*.13,s*.02,.41],.026);
  // the square duct of the microwaves from its head to the tube, and the short piece behind it
  const zc=.90,h=.27,d=.46;k.use("steel").on(at(X-.70,0,zc-h/2),()=>k.box(1.02,d,h,.008));k.on(at(X+.44,0,zc-h/2),()=>k.box(.50,d,h,.008));for(const[x,w]of[[X-1.20,.05],[X-.30,.045],[X+.24,.045],[X+.70,.05]]){k.on(at(x,0,zc-h/2-.045),()=>k.box(w,d+.09,h+.09,.006))}
  k.use("iron");for(const x of[X-1.20,X+.70])for(const y of[-.24,.24])for(const z of[-.13,.13])k.rod([x-.035,y,zc+z],[x+.035,y,zc+z],.013);
  k.use("steel");for(const s of[-1,1])k.on(at(X,0,s>0?zc+h/2-.01:zc-h/2-.10),()=>k.ring(R+.012,R+.05,.11,{n:36}));for(const y of[-1,1])k.on(at(X-.03,y*(d/2-.012),zc-h/2),()=>k.box(.54,.024,h,.004));
  // the head with the tube that makes the microwaves: a red case with slits
  k.use("red").on(at(X-1.40,0,.62),()=>k.box(.36,.56,.60,.03));k.use("black");for(let i=0;i<6;i++)k.on(at(X-1.40,-.282,.72+i*.065),()=>k.box(.24,.01,.026,.003));k.use("iron");for(const y of[-.2,.2])k.on(at(X-1.40,y,0),()=>k.box(.30,.07,.62,.01));k.use("dark").on(at(X+.58,0,0),()=>k.box(.10,.30,zc-h/2-.04,.01));
  // the quartz tube, its upper head, and the way out to the glass balloon
  k.use("glass").on(at(X,0,Z0),()=>k.lathe([[R,0],[R,Z1-Z0]],40));k.use("brass").on(at(X,0,Z1-.02),()=>k.lathe([[R-.03,0],[R+.05,0],[R+.06,.02],[R+.06,.10],[R+.02,.13],[.07,.17],[0,.17]],40));
  k.use("steel");for(const y of[-.27,.27])for(const x of[-.26,.26])k.rod([X+x,y*.62,.36],[X+x,y*.62,Z1+.06],.011);
  k.use("copper").pipe(curve([[X,0,Z1+.12],[X+.02,0,Z1+.26],[X+.24,.02,Z1+.34],[X+.62,.05,Z1+.28],[1.12,.10,1.98],[1.16,.10,1.72]],9),.030,12);
  k.use("glass").on(at(1.16,.10,1.18),()=>k.on(at(0,0,.30),()=>k.lathe([[.001,-.30],[.12,-.275],[.22,-.205],[.285,-.09],[.30,0],[.285,.09],[.22,.205],[.12,.275],[.055,.31],[.05,.40],[.065,.42]],36)));k.use("brass").on(at(1.16,.10,1.66),()=>k.cyl(.062,.08,{n:20}));k.use("iron").on(at(1.16,.10,1.13),()=>k.ring(.15,.18,.03,{n:32}));k.rod([1.42,.24,0],[1.42,.24,1.62],.016);k.rod([1.42,.24,1.145],[1.30,.17,1.145],.012);k.on(at(1.42,.24,0),()=>k.box(.26,.26,.03,.006));
  // the meter
  k.use("green").on(at(DX,DY,0),()=>k.box(.36,.20,.12,.014));k.use("steel").rod([DX,DY,.1],[DX,DY,.42],.022);dial(k,DX,DY-.02,.56,.19,11);
  // node 1 and 2: the flame; node 3: the throat of copper with its ring of jets
  const plume=[[.0,0],[.060,.02],[.104,.10],[.122,.26],[.108,.46],[.072,.70],[.034,.90],[0,1]];k.use("glow",1).lathe(plume,28);k.use("glow2",2).lathe(plume.map(([r,z])=>[r*.62,.05+z*.72]),24);
  k.use("copper",3).lathe([[R-.012,0],[R-.012,.20],[.045,.20],[.045,.12],[.075,.07],[R-.03,0],[R-.012,0]].reverse(),36);k.use("brass").on(at(0,0,-.055),()=>k.ring(R-.045,R-.012,.045,{n:36}));for(let i=0;i<8;i++)k.on(chain(rz(i*PI/4),at(R-.05,0,-.035),ry(-PI/2-.5)),()=>k.cyl(.010,.05,{n:8}));
  k.use("glow3",4).ball(1,14);
}
const N=70,Q=seeds(N,4);
export const state=()=>({t:0,n:0,z:1.7,g:Q.map(q=>q[0])});
const mixc=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// the colour of the flame: from red over yellow and white to a blue tinge. A picture, not a measurement
const tint=T=>{const s=[[1800,[1,.16,.02]],[2600,[1,.38,.07]],[3200,[1,.66,.25]],[3900,[1,.90,.66]],[4800,[.82,.92,1.05]],[6000,[.62,.80,1.25]]];let i=1;while(i<s.length-1&&T>s[i][0])i++;return mixc(s[i-1][1],s[i][1],clamp((T-s[i-1][0])/(s[i][0]-s[i-1][0]),0,1))};
export function run(rig,M,S,dt){
  const L=fresh(rig.live);M.t+=dt;rig.t=M.t;rig.tone=[.50,.50,.56];const T=S.T,p=clamp((S.p-.8)/5.2,0,1),fl=1+.05*Math.sin(M.t*31)+.04*Math.sin(M.t*47+1),len=(.42+.62*Math.sqrt(p))*fl,wide=.72+.50*p,c=tint(T),b=clamp((T-1900)/2600,0,1);
  rig.glow(1,c[0],c[1],c[2],.35+1.3*b);const h=tint(T+900);rig.glow(2,h[0],h[1],h[2],1.2+2.6*b);const jit=.006*Math.sin(M.t*23);
  rig.node(1,chain(at(X+jit,jit*.6,.66),size(wide,wide,len)));rig.node(2,chain(at(X+jit,jit*.6,.68),size(wide,wide,len)));
  // the throat: near the flame for fast cooling, far away for slow cooling
  const top=.66+len*.93,far=1.80,z=far-(far-Math.max(1.30,Math.min(1.66,top+.04)))*(S.cold||0);M.z+=(z-M.z)*Math.min(1,dt*6);rig.node(3,at(X,0,M.z));rig.node(4,size(.0001));
  L.use("copper",0);for(const s of[-1,1])L.pipe([[X+.05*s,.10,M.z+.17],[X+.05*s,.22,M.z+.20],[X+.10*s,.36,M.z+.05],[X+.16*s,.46,1.0],[X+.18*s,.52,.3],[X+.18*s,.52,.02]],.016,8);
  if((S.mix||0)>.01){L.use("brass").pipe([[X-.13,-.02,M.z-.03],[X-.27,-.06,M.z-.03],[X-.36,-.02,M.z-.10],[X-.50,.12,M.z-.30],[GX+.46,GY,1.1]],.013,8)}
  // gas: swirls round the flame, goes through the throat; the balloon fills with a haze as thick as the share of CO
  const D=[],co=S.o.eff/BEST;for(let i=0;i<N;i++){const q=Q[i];let g=M.g[i]+=dt*(.22+.10*q[1])*(1+(M.z<.1?0:0));if(g>1)M.g[i]=g-=1;if(i<46){const zz=.50+g*(Z1-.56),a=6.28*q[2]+M.t*(5.5+2*q[3])+g*9,near=Math.abs(zz-(M.z+.13))<.13?.30:1,r=(R-.035)*(near<1?near:.86);D.push({x:X+r*Math.cos(a),y:r*Math.sin(a),z:zz,s:.018+.012*q[1],a:.40*Math.min(1,g*9,(1-g)*9),b:1,k:0})}
    else if(i<58){const w=(M.t*(.6+.5*q[1])+q[0])%1;if(q[3]<(S.mix||0)){const a=6.28*q[2],r=(R-.05)*(1-w*.75);D.push({x:X+r*Math.cos(a),y:r*Math.sin(a),z:M.z-.05-.10*w,s:.016+.02*w,a:.75*(1-w),b:1.1,k:0})}}
    else{const w=(M.t*(.10+.06*q[1])+q[0])%1,a=6.28*q[2]+M.t*.3,r=.20*Math.sqrt(q[3]);D.push({x:1.16+r*Math.cos(a),y:.10+r*Math.sin(a),z:1.30+.36*w,s:.09+.03*q[1],a:.34*co*Math.sin(PI*w),b:1,k:0})}}
  // sparks in the flame
  for(let i=0;i<16;i++){const q=Q[i],w=(M.t*(1.3+q[1])+q[2])%1;D.push({x:X+.05*(q[0]-.5)*wide*2*(1-w),y:.05*(q[3]-.5)*2,z:.72+len*w,s:.016*(1-w*.5),a:.8*b*(1-w),b:.9,c:.8,k:3})}
  D.push({x:X,y:-.02,z:.70+len*.42,s:.62+.22*b,a:.34*b,b:clamp(c[1]*.8,0,1),c:c[2]*.45,k:3});rig.dots=D;hand(L,DX,DY-.02,.56,.19,-2.2+4.4*clamp(M.n+=(co-M.n)*Math.min(1,dt*5),0,1));
}
/* made by a program from /assets/js/game/lab/m-torch.js, sha256 d1d33f9e9f7b1d0a */
