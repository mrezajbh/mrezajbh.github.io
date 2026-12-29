// The furnace of Birkeland and Eyde, opened: the front half with its magnet is taken off, so that one sees the disc of lightning between the two copper tubes. After the description and the figures of Birkeland, 1906: tubes of
// copper with water inside, their tips close together; a flat chamber of firebrick, air through the holes of its wall, a channel around it for the hot gas, a shield of cast steel that closes the ring of the magnet. The size of the
// disc follows the magnet, its light the temperature, the wheel of the blower the air. The glass on the right turns brown as the nitric oxide takes up more oxygen. How bright and how brown is a picture, not a measurement.
import {at,rx,rz,size,chain,curve} from "../../../../../assets/js/game/lab/rig.js";
import {bench,fresh,dial,hand,seeds,clamp} from "../../../../../assets/js/game/lab/parts.js";
import {BESTA} from "./e-arc.js";
const PI=Math.PI,X=-.20,Y=.22,Z=1.22,YF=-.02,GX=1.62,GY=.16,DX=1.02,DY=-.62,BX=-1.86,BY=.30;
export const cam={x:.02,y:0,z:1.16,half:1.44,wide:2.44,d:10.5,az:-16,el:9},box={x:0,y:0,r:2.8,h:2.9};
// something round that faces the viewer: heights run from the back to the front
const face=(k,y,f)=>k.on(chain(at(X,y,Z),rx(PI/2)),f);
export function make(k){
  bench(k);
  // the shield of cast steel, the firebrick, the channel for the hot gas
  k.use("green",0);face(k,Y+.30,()=>k.lathe([[0,0],[.42,0],[.52,.03],[.90,.16],[1.03,.22],[1.06,.26],[1.06,.62],[1.10,.64],[1.10,.72],[1.06,.74],[.985,.74],[.985,.24],[0,.24]],64));
  k.use("stone");face(k,Y,()=>k.lathe([[0,0],[.76,0]],56));k.use("brick");face(k,Y,()=>k.lathe([[.76,0],[.76,.40],[.845,.40],[.845,.06],[.915,.06],[.915,.42],[.985,.42]],56));k.use("black");face(k,Y,()=>k.ring(.85,.91,.012,{n:56}));
  for(const[r,n]of[[.17,6],[.33,12],[.49,18],[.65,24]])for(let i=0;i<n;i++){const a=2*PI*(i+.5*(n%4?1:0))/n;face(k,Y-.0005,()=>k.on(at(r*Math.cos(a),r*Math.sin(a),0),()=>k.cyl(.0165,.004,{n:10,b:.0005})))}
  k.use("iron");for(let i=0;i<20;i++){const a=2*PI*(i+.5)/20;face(k,Y-.42,()=>k.on(at(1.075*Math.cos(a),1.075*Math.sin(a),0),()=>k.cyl(.020,.022,{n:8})))}
  for(const s of[-1,1]){k.use("iron").on(at(X+s*.58,Y+.02,0),()=>k.box(.20,.62,.10,.012));k.on(at(X+s*.58,Y+.04,.08),()=>k.box(.10,.50,.36,.012))}
  // the electrodes: copper tubes bent back at their tips, in sleeves of porcelain, with hoses for the water
  for(const s of[-1,1]){const t=[[X+s*1.36,YF,Z+.052],[X+s*.16,YF,Z+.052],[X+s*.075,YF,Z+.040],[X+s*.034,YF,Z],[X+s*.075,YF,Z-.040],[X+s*.16,YF,Z-.052],[X+s*1.36,YF,Z-.052]];k.use("copper").pipe([t[0],...curve(t.slice(1,6),6),t[6]],.019,12);
    k.use("white");for(const z of[.052,-.052])k.rod([X+s*.97,YF,Z+z],[X+s*1.24,YF,Z+z],.040);k.use("dark").on(at(X+s*1.29,YF+.02,Z-.16),()=>k.box(.05,.10,.32,.01));k.use("iron").rod([X+s*1.29,YF+.06,0],[X+s*1.29,YF+.06,Z-.10],.022);k.on(at(X+s*1.29,YF+.06,0),()=>k.box(.20,.24,.03,.008));
    k.use("black");for(const z of[.052,-.052])k.pipe(curve([[X+s*1.36,YF,Z+z],[X+s*1.46,YF+.02,Z+z-.05],[X+s*(1.50+z*.4),YF+.14,Z-.5],[X+s*(1.52+z*.6),YF+.34,.02]],7),.016,8);
    // the cable that brings the current
    k.use("red").pipe(curve([[X+s*1.32,YF-.02,Z+.02],[X+s*1.40,YF-.10,Z-.30],[X+s*1.36,YF-.14,.55],[X+s*1.18,YF-.10,.04],[X+s*.95,YF+.10,.018]],8),.013,8)}
  // the blower: two lobes in a case of iron, its pipe to the back of the furnace
  k.use("iron").on(at(BX,BY,0),()=>k.box(.62,.50,.09,.012));k.use("blue");for(const z of[.30,.56])k.on(chain(at(BX,BY+.20,z),rx(PI/2)),()=>k.lathe([[0,0],[.21,0],[.225,.015],[.225,.385],[.21,.40],[0,.40]],36));k.on(at(BX,BY,.30),()=>k.box(.45,.40,.26,.004));
  k.use("brass");for(const z of[.30,.56])k.on(chain(at(BX,BY-.20,z),rx(PI/2)),()=>k.cyl(.05,.05,{n:18}));k.use("grey").pipe(curve([[BX,BY+.06,.78],[BX+.02,BY+.10,1.02],[BX+.22,BY+.24,1.16],[X-.62,Y+.42,1.16],[X-.30,Y+.40,1.18],[X-.24,Y+.26,1.2]],8),.075,14);
  // the way out: from the channel over the top to the glass
  k.use("grey").pipe(curve([[X+.60,Y+.02,Z+.80],[X+.70,Y+.02,Z+1.06],[X+1.02,Y+.02,Z+1.16],[GX-.16,GY+.02,Z+1.10],[GX,GY,Z+.96],[GX,GY,Z+.74]],8),.070,14);k.use("brass").on(at(GX,GY,1.86),()=>k.cyl(.115,.10,{n:24}));
  k.use("glass").on(at(GX,GY,.62),()=>k.lathe([[.001,0],[.16,.012],[.29,.09],[.345,.24],[.35,.40],[.35,.86],[.32,1.02],[.22,1.14],[.105,1.21],[.105,1.27]],40));k.use("iron").on(at(GX,GY,.58),()=>k.ring(.24,.30,.04,{n:36}));for(let i=0;i<3;i++){const a=2*PI*i/3+.5;k.rod([GX+.27*Math.cos(a),GY+.27*Math.sin(a),.60],[GX+.36*Math.cos(a),GY+.36*Math.sin(a),0],.018)}
  k.use("brass").rod([GX,GY,.62],[GX,GY,.50],.028);k.on(chain(at(GX,GY-.03,.53),rx(PI/2)),()=>k.wheel(.05,{w:.018,t:.012,spokes:4,hub:.014,sw:.006,n:20}));
  // the meter
  k.use("green").on(at(DX,DY,0),()=>k.box(.36,.20,.12,.014));k.use("steel").rod([DX,DY,.1],[DX,DY,.42],.022);dial(k,DX,DY-.02,.56,.19,11);
  // node 1: the belt wheel of the blower
  k.use("red",1).wheel(.20,{w:.07,t:.03,spokes:5,hub:.04,sw:.016,n:40});
  // node 2: the hot kernel between the two tips
  k.use("glow2",2).ball(1,16);
}
const N=96,Q=seeds(N,4);
export const state=()=>({t:0,n:0,turn:0,a:Array.from({length:12},(_,i)=>i/12)});
const mixc=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// the colour of the flame: from orange over yellow to white with a tinge of blue. A picture, not a measurement
const tint=T=>{const s=[[1500,[1,.26,.04]],[2300,[1,.48,.11]],[2800,[1,.72,.32]],[3400,[1,.90,.70]],[4300,[.80,.90,1.10]]];let i=1;while(i<s.length-1&&T>s[i][0])i++;return mixc(s[i-1][1],s[i][1],clamp((T-s[i-1][0])/(s[i][0]-s[i-1][0]),0,1))};
export function run(rig,M,S,dt){
  const L=fresh(rig.live);M.t+=dt;rig.t=M.t;rig.tone=[.46,.46,.53];rig.dye("stone",.085,.058,.044);const T=S.h,c=tint(T),R=.30+.42*Math.sqrt(clamp(S.big,0,1)),b=clamp((T-1400)/2300,0,1);
  M.turn-=dt*(3+9*S.air);rig.node(1,chain(at(BX,BY-.27,.56),rx(PI/2),rz(M.turn)));
  // the disc: arcs run from the tips outwards, one after the other up and down; what the eye keeps of them is the disc. Here they run many times slower than fifty times a second
  const lamp=["glow","glow3","glow4","glow5"];for(let i=0;i<4;i++){const h=.55+.45*Math.sin(M.t*(17+5*i)+i*2.1);rig.glow([1,3,4,5][i],c[0],c[1],c[2],(.9+3.0*b)*(.72+.28*h))}
  const D=[];for(let i=0;i<12;i++){let g=M.a[i]+=dt*1.0;if(g>1){g=M.a[i]-=1}const up=i%2?-1:1,r=.03+(R-.03)*Math.pow(g,.62),fade=Math.min(1,g*8,(1-g)*5),P=[];if(fade<.06)continue;
    for(let j=0;j<=20;j++){const a=PI*j/20,w=1+.016*Math.sin(j*.9+M.t*13+i)*Math.sin(a)+.010*Math.sin(j*2.1-M.t*23+i*3)*Math.sin(a);P.push([X-r*w*Math.cos(a)*1.04,YF-.030+.012*Math.sin(j*1.7+M.t*9+i),Z+up*r*w*Math.sin(a)*.98])}
    L.use(lamp[i%4],0).pipe(P,.0068*fade*(1.2-.5*g)+.001,5,false)}
  const k0=tint(T+700);rig.glow(2,k0[0],k0[1],k0[2],2.2+2.4*b);rig.node(2,chain(at(X,YF-.012,Z),size(.030+.006*Math.sin(M.t*37),.022,.040+.008*Math.sin(M.t*29))));
  // the glow of the disc: soft lights in rings, brighter near the middle
  const G=(c[1]-.42)/.4,B=Math.max(0,(c[2]-.12)/.6),near=Math.pow(.52/R,1.3);for(let i=0;i<46;i++){const q=Q[i],r=R*Math.sqrt((i+.5)/46)*.93,a=i*2.39996+M.t*.25;D.push({x:X+r*Math.cos(a),y:YF-.01,z:Z+r*Math.sin(a),s:R*(.36+.10*q[1]),a:(.10+.14*b)*near*(1.15-.50*r/R)*(1+.16*Math.sin(M.t*(9+6*q[2])+6*q[3])),b:G,c:B,k:3})}
  D.push({x:X,y:YF-.05,z:Z,s:R*1.75,a:(.22+.26*b)*near,b:G,c:B,k:3},{x:X,y:YF-.05,z:Z,s:R*.62,a:.22+.16*b,b:G+.2,c:B+.2,k:3});
  // cold air out of the holes of the wall, quick when it cools quickly; it runs outwards into the channel
  for(let i=46;i<N;i++){const q=Q[i];if(q[3]>.35+.65*S.air)continue;const g=(M.t*(.35+1.5*S.fast+.3*q[1])+q[0])%1,a=6.283*q[2],r=R*(.55+.35*q[1])+(.90-R*(.55+.35*q[1]))*g;D.push({x:X+r*Math.cos(a),y:Y-.03-.16*Math.sin(PI*Math.min(1,g*1.1)),z:Z+r*Math.sin(a),s:.022+.030*g,a:(.20+.34*S.fast)*Math.min(1,g*7,(1-g)*4),b:1,k:0})}
  // brown gas in the glass: as thick as the share of nitric oxide
  const share=clamp(S.o.share/.0125,0,1);M.n+=(share-M.n)*Math.min(1,dt*2.2);for(let i=0;i<34;i++){const q=Q[i],w=(M.t*(.05+.05*q[1])+q[0])%1,a=6.283*q[2]+M.t*.22,r=.235*Math.sqrt(q[3]);D.push({x:GX+r*Math.cos(a),y:GY+r*Math.sin(a),z:.78+.86*w,s:.15+.05*q[1],a:(.03+.80*M.n)*Math.sin(PI*Math.min(1,w*1.05)),b:1,k:6})}
  rig.dots=D;hand(L,DX,DY-.02,.56,.19,-2.2+4.4*clamp(S.o.g/BESTA,0,1));
}
/* made by a program from /assets/js/game/lab/m-arc.js, sha256 4532a0c0ca6abd0e */
