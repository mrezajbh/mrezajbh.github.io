// The persons of the game as figures that move: they breathe, blink, talk, gesture, walk and look at the pointer. All of them are invented, a program has drawn them.
// A file assets/img/game/actors/<name>.bin holds one figure: points with places, normals, colours, two bones each; five more mouths and hands; made by a program from the
// same models as the pictures in assets/img/game/cast. Colours hold the shade of folds and corners; the light of the studio comes from nine numbers per colour (spherical harmonics).
import {POSES} from "../../../../assets/js/game/poses.js";
const PATH="../assets/img/game/actors/",RAD=Math.PI/180,NECK=.10,FLOOR=-5.06+NECK;
export const PEOPLE=["treasurer","engineer","forester","foreman","you1","you2","you3","you4","you5","you6","you7","you8"];
// ---------- small mathematics: turns and places as twelve numbers, three rows of four
const mul=(a,b)=>{const o=new Array(12);for(let r=0;r<12;r+=4)for(let c=0;c<4;c++)o[r+c]=a[r]*b[c]+a[r+1]*b[4+c]+a[r+2]*b[8+c]+(c===3?a[r+3]:0);return o};
const turn=(x,y,z)=>{const ca=Math.cos(x*RAD),sa=Math.sin(x*RAD),cb=Math.cos(y*RAD),sb=Math.sin(y*RAD),cc=Math.cos(z*RAD),sc=Math.sin(z*RAD);return[cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa,0,sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa,0,-sb,cb*sa,cb*ca,0]};
const about=(R,c,t)=>{const o=R.slice();for(let r=0;r<3;r++)o[r*4+3]=c[r]-(R[r*4]*c[0]+R[r*4+1]*c[1]+R[r*4+2]*c[2])+(t?t[r]:0);return o};
const at=(M,p)=>[0,4,8].map(r=>M[r]*p[0]+M[r+1]*p[1]+M[r+2]*p[2]+M[r+3]),dir=(M,p)=>[0,4,8].map(r=>M[r]*p[0]+M[r+1]*p[1]+M[r+2]*p[2]);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),unit=a=>{const l=len(a)||1e-9;return[a[0]/l,a[1]/l,a[2]/l]},go=(a,d,t)=>[a[0]+d[0]*t,a[1]+d[1]*t,a[2]+d[2]*t];
// the smallest turn from one direction to another, and a turn made of rows, moved so that p comes to q
function rot(a,b){const v=cross(a,b),c=dot(a,b);if(c<-.9999){const x=unit(cross(a,Math.abs(a[1])<.9?[0,1,0]:[1,0,0]));return[2*x[0]*x[0]-1,2*x[0]*x[1],2*x[0]*x[2],0,2*x[1]*x[0],2*x[1]*x[1]-1,2*x[1]*x[2],0,2*x[2]*x[0],2*x[2]*x[1],2*x[2]*x[2]-1,0]}
  const k=1/(1+c);return[1-(v[1]*v[1]+v[2]*v[2])*k,-v[2]+v[0]*v[1]*k,v[1]+v[0]*v[2]*k,0,v[2]+v[0]*v[1]*k,1-(v[0]*v[0]+v[2]*v[2])*k,-v[0]+v[1]*v[2]*k,0,-v[1]+v[0]*v[2]*k,v[0]+v[1]*v[2]*k,1-(v[0]*v[0]+v[1]*v[1])*k,0]}
const bring=(R,p,q)=>{const o=R.slice(),d=dir(R,p);for(let r=0;r<3;r++)o[r*4+3]=q[r]-d[r];return o},bare=M=>{const o=M.slice();o[3]=o[7]=o[11]=0;return o};
// ---------- a figure from its file
const cache={};
export function figure(name){return cache[name]||=(async()=>{
  const r=await fetch(`${(PATH)+(name)}.bin`);if(!r.ok)throw new Error(name);const raw=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),hl=new DataView(raw.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+hl))),n=H.n,m=H.m;let o=4+hl;const next=k=>raw.subarray(o,o+=k);
  const buf=new ArrayBuffer(n*16),u16=new Uint16Array(buf),u8=new Uint8Array(buf),i8=new Int8Array(buf);     // 16 bytes a point: place 3 x 2 (13 bits), normal 2 x 1, colour and shine 4 x 1, bones 2 x 1, share 1, empty 1
  for(let k=0;k<3;k++){const l=next(n),h=next(n);for(let i=0,p=0;i<n;i++){const z=l[i]|h[i]<<8;p+=(z>>>1)^-(z&1);u16[i*8+k]=p}}
  const na=next(n),nb=next(n);for(let k=0;k<7;k++){const a=next(n);for(let i=0,p=0;i<n;i++){p=p+a[i]&255;u8[i*16+8+k]=p}}
  // triangles: an edge of one of the last triangles, and the third point counted back from the next new one
  const ed=next(m/3),pl=next(H.k),ph=next(H.k),idx=new Uint32Array(m),F=new Uint32Array(128);let fp=0,top=0,q=0;const point=()=>{const d=pl[q]|ph[q]<<8;q++;return d?top-d:top++},put=(a,b)=>{F[fp*2]=a;F[fp*2+1]=b;fp=fp+1&63};
  for(let i=0,t=0;i<m;i+=3,t++){const e=ed[t];let a,b;if(e){const f=fp-e&63;a=F[f*2];b=F[f*2+1]}else{a=point();b=point()}const c=point();idx[i]=a;idx[i+1]=b;idx[i+2]=c;if(!e)put(b,a);put(c,b);put(a,c)}
  // normals: those that follow from the triangles, and a small difference
  const G=new Float64Array(n*3);for(let i=0;i<m;i+=3){const a=idx[i]*8,b=idx[i+1]*8,c=idx[i+2]*8,e0=u16[b]-u16[a],e1=u16[b+1]-u16[a+1],e2=u16[b+2]-u16[a+2],f0=u16[c]-u16[a],f1=u16[c+1]-u16[a+1],f2=u16[c+2]-u16[a+2],x=e1*f2-e2*f1,y=e2*f0-e0*f2,z=e0*f1-e1*f0;for(let k=0;k<3;k++){const p=idx[i+k]*3;G[p]+=x;G[p+1]+=y;G[p+2]+=z}}
  for(let i=0;i<n;i++){let x=G[i*3],y=G[i*3+1];const z=G[i*3+2],l=Math.abs(x)+Math.abs(y)+Math.abs(z)||1;x/=l;y/=l;if(z<0)[x,y]=[(1-Math.abs(y))*(x<0?-1:1),(1-Math.abs(x))*(y<0?-1:1)];i8[i*16+6]=Math.round(x*127)+na[i];i8[i*16+7]=Math.round(y*127)+nb[i]}
  H.points=u8;H.idx=idx;H.at={};for(const[k,s,c]of H.chunks)H.at[k]=[s,c];H.ib={};H.bones.forEach((b,i)=>H.ib[b]=i);return H})().catch(e=>{delete cache[name];throw e})}
// ---------- the bones of a pose (the same steps as in the program that makes the pictures)
function bones(H,P){
  const J=H.joints,M={},out=H.bones.map(()=>null);M.root=about(turn(...P.hips),[0,.06,-3],P.root);M.chest=mul(M.root,about(turn(...P.chest),[0,.08,-2.65]));M.head=mul(M.chest,about(turn(...P.head),[0,.12,-1]));
  for(const[q,n]of[[-1,"R"],[1,"L"]]){
    const A=P["arm"+n],C=M.chest,S=at(C,[J["S"+n][0],J["S"+n][1],J["S"+n][2]+P.shrug]),a0=[H.adir[0]*q,H.adir[1],H.adir[2]],L1=H.La,L2=H.Lf;let W=at(C,A.at),D=sub(W,S);const dist=Math.min(len(D),(L1+L2)*.995);D=unit(D);W=go(S,D,dist);
    let h=dir(C,unit(A.el));h=unit(go(h,D,-dot(h,D)));const ca=Math.max(-1,Math.min(1,(L1*L1+dist*dist-L2*L2)/(2*L1*dist))),E=go(go(S,D,L1*ca),h,L1*Math.sqrt(1-ca*ca)),Rc=bare(C),u0=dir(Rc,a0),Ru=mul(rot(u0,unit(sub(E,S))),Rc),Rf=mul(rot(dir(Ru,a0),unit(sub(W,E))),Ru);
    M["uarm"+n]=bring(Ru,J["S"+n],S);M["farm"+n]=bring(Rf,J["E"+n],E);
    const fd=dir(Rc,unit(A.fing));let pn=dir(Rc,unit(A.palm));pn=unit(go(pn,fd,-dot(pn,fd)));const n0=[q*H.adir[2],0,-H.adir[0]],b0=cross(a0,n0),b1=cross(fd,pn),Rh=[0,1,2].flatMap(r=>[0,1,2].map(c=>fd[r]*a0[c]+pn[r]*n0[c]+b1[r]*b0[c]).concat(0));M["hand"+n]=bring(Rh,J["W"+n],W);
    const F=P["foot"+n],Hp=at(M.root,J["H"+n]),A0=J["A"+n],K0=J["K"+n],l1=len(sub(K0,J["H"+n])),l2=len(sub(A0,K0));let T=[A0[0]+F.at[0],A0[1]+F.at[1],A0[2]+F.at[2]];D=sub(T,Hp);const ds=Math.min(len(D),(l1+l2)*.9995);D=unit(D);T=go(Hp,D,ds);const y=F.yaw*RAD;h=[Math.sin(y),-Math.cos(y),0];h=unit(go(h,D,-dot(h,D)));
    const c2=Math.max(-1,Math.min(1,(l1*l1+ds*ds-l2*l2)/(2*l1*ds))),K=go(go(Hp,D,l1*c2),h,l1*Math.sqrt(1-c2*c2)),Y=turn(0,0,F.yaw*.6);M["thigh"+n]=bring(mul(rot(unit(sub(K0,J["H"+n])),unit(sub(K,Hp))),Y),J["H"+n],Hp);M["shin"+n]=bring(mul(rot(unit(sub(A0,K0)),unit(sub(T,K))),Y),K0,K);M["foot"+n]=bring(turn(F.pitch||0,0,F.yaw),A0,T);
    // the face: upper lid, brow, eye
    const[ex,ey,ez]=H.eye,c=[q*ex,ey,ez],t=P.tilt*q*RAD,ax=[Math.cos(t),0,Math.sin(t)],f=(33-P.lid)*RAD,s=Math.sin(f),k=Math.cos(f),o=1-k;M["lid"+n]=mul(M.head,about([k+ax[0]*ax[0]*o,-ax[2]*s,ax[0]*ax[2]*o,0,ax[2]*s,k,-ax[0]*s,0,ax[0]*ax[2]*o,ax[0]*s,k+ax[2]*ax[2]*o,0],c));
    M["eye"+n]=mul(M.head,about(mul(turn(0,0,P.look[0]),turn(-P.look[1],0,0)),c));const b=[q*H.brow[0],H.brow[1],H.brow[2]];M["brow"+n]=mul(M.head,about(turn(0,-(P.brow[1]+3)*q,0),b,[0,-.02*Math.max(0,P.brow[0]),P.brow[0]+(q>0?P.brow[2]:0)]))}
  H.bones.forEach((b,i)=>{const m=M[b];out[i]=m;if(!/head|lid|brow|eye/.test(b))m[11]+=NECK});return out;
}
// ---------- moods: lids, look, brows, mouth; the same numbers as in the pictures
const MOOD={calm:{lid:33,look:[0,0],brow:[0,-3,0],mouth:"calm"},smile:{lid:33,look:[0,0],brow:[.02,-4,0],mouth:"smile"},glad:{lid:33,look:[0,0],brow:[.06,-8,0],mouth:"glad"},sad:{lid:24,look:[0,-8],brow:[.03,-24,0],mouth:"sad"},cross:{lid:22,look:[0,0],brow:[-.055,21,0],mouth:"sad"},think:{lid:34,look:[-22,18],brow:[.03,-2,.09],mouth:"calm"}};
const REST=q=>({at:[q,-.18,-2.92],el:[q*.55,.8,-.1],fing:[q*.1,-.12,-1],palm:[-q,.1,0]}),full=p=>({root:p.root||[0,0,0],hips:p.hips||[0,0,0],chest:p.chest||[0,0,0],head:p.head||[0,0,0],shrug:p.shrug||0,armR:{...REST(-1),...p.armR},armL:{...REST(1),...p.armL},footR:{at:[0,0,0],yaw:0,...p.footR},footL:{at:[0,0,0],yaw:0,...p.footL},grips:p.grips||["relax","relax"]});
// what lies in one hand stays there while the rest of the body does something else: "book~talk" = the left arm of "book" and everything else of "talk" (mirrored when the right hand is full)
const SIDE={book:"L",plant:"L",tool:"R",toolup:"R"},neg=([x,y,z])=>[-x,y,z],flip=a=>({at:neg(a.at),el:neg(a.el),fing:neg(a.fing),palm:neg(a.palm)}),step=f=>({at:neg(f.at),yaw:-f.yaw}),lean=([x,y,z])=>[x,-y,-z],
  mirror=p=>({root:neg(p.root),hips:lean(p.hips),chest:lean(p.chest),head:lean(p.head),shrug:p.shrug,armR:flip(p.armL),armL:flip(p.armR),footR:step(p.footL),footL:step(p.footR),grips:[p.grips[1],p.grips[0]]});
const FULL={};export const pose=n=>FULL[n]||=(()=>{const[h,t]=n.split("~");if(!t)return full(POSES[h]||POSES.stand);const H=pose(h),s=SIDE[h],T=s==="R"?mirror(pose(t)):pose(t);return{...T,["arm"+s]:H["arm"+s],grips:s==="R"?[H.grips[0],T.grips[1]]:[T.grips[0],H.grips[1]]}})();
// what each person does: at rest, now and then, while speaking, and in each mood
const ALLWAYS={sad:["sad"],cross:["cross"]},hands=(h,o)=>({home:h,idle:[h+"~hip",h],talk:[h+"~talk",h+"~talk2",h+"~point"],think:[h+"~think"],...ALLWAYS,...o});
const WAYS={treasurer:hands("book",{glad:["book~wave","cheer"]}),engineer:hands("tool",{glad:["toolup","glad"]}),forester:hands("plant",{glad:["plant~wave","glad"]}),foreman:hands("tool",{glad:["toolup"]}),you:{home:"hip",idle:["stand","hip","hip"],talk:["talk","talk2","point"],think:["think"],glad:["cheer","wave","glad"],...ALLWAYS}};
const any=l=>l[Math.floor(Math.random()*l.length)];
const KEYS=[["root"],["hips"],["chest"],["head"],["shrug"],["armR","at"],["armR","el"],["armR","fing"],["armR","palm"],["armL","at"],["armL","el"],["armL","fing"],["armL","palm"],["footR","at"],["footR","yaw"],["footL","at"],["footL","yaw"]];
const flat=p=>KEYS.flatMap(([a,b])=>b?p[a][b]:p[a]),SIZE=flat(pose("stand")).length;
function deep(v){let i=0;const o={armR:{},armL:{},footR:{},footL:{}},s=pose("stand");for(const[a,b]of KEYS){const k=b?s[a][b]:s[a],x=Array.isArray(k)?[v[i++],v[i++],v[i++]]:v[i++];if(b)o[a][b]=x;else o[a]=x}return o}
// ---------- a person on the page
export class Person{
  constructor(H,o={}){
    this.H=H;this.ways=WAYS[H.name]||WAYS.you;this.x=o.x||0;this.y=o.y||0;this.yaw=o.yaw||0;this.size=o.size||1;const m=MOOD[o.mood]?o.mood:"calm",n=o.pose||(m==="calm"||m==="smile"?this.ways.home:any(this.ways[m]));
    this.v=Float64Array.from(flat(pose(n)));this.s=new Float64Array(SIZE);this.grips=pose(n).grips;this.held=n;this.to(n);this.mood=this.base=m;this.seed=o.seed??Math.random()*99;this.t=this.seed;this.shut=0;this.next=1+2*Math.random();this.look=[0,0];this.lookTo=[0,0];this.gaze=[0,0];this.gazeIn=1;
    this.face={...MOOD[m],look:[...MOOD[m].look],brow:[...MOOD[m].brow]};this.talkTill=0;this.mouth=MOOD[m].mouth;this.mouthIn=0;this.walk=0;this.step=0;this.jump=0;this.idleIn=4+6*Math.random();this.tilt=(H.f?5:1)-5*(H.old||0);
  }
  to(n){this.name=n;this.goal=flat(pose(n));this.want=pose(n).grips;this.since=0}
  // the pose that belongs to the mood
  rest(){this.to(this.mood==="calm"||this.mood==="smile"?this.ways.home:any(this.ways[this.mood]));this.idleIn=5+6*Math.random()}
  // speaks for so many milliseconds; the hands help
  talk(ms){this.talkTill=this.t+ms/1000;this.handIn=0}
  // a mood that stays, or one for so many milliseconds
  feel(m,ms){if(!MOOD[m])m="calm";if(ms)this.back=this.t+ms/1000;else{if(m===this.base&&!this.back)return;this.base=m;this.back=0}this.mood=m;this.rest()}
  hop(){this.jump=1}
  // once a frame: dt in seconds
  run(dt,calm){
    dt=Math.min(dt,.05);this.t+=dt;this.since+=dt;const t=this.t;if(this.back&&t>this.back){this.back=0;this.mood=this.base;this.rest()}
    const talking=t<this.talkTill;if(calm);else if(talking){this.handIn-=dt;if(this.handIn<0){this.handIn=1.2+1.3*Math.random();let n;do n=any([...this.ways.talk,this.ways.home]);while(n===this.name);this.to(n);this.spoke=true}}else if(this.spoke){this.spoke=false;this.rest()}else if(this.mood==="calm"&&!this.walk&&(this.idleIn-=dt)<0){this.idleIn=5+8*Math.random();this.to(any(this.ways.idle))}
    if(this.since>.12&&this.held!==this.name){this.grips=this.want;this.held=this.name}
    for(let i=0;i<SIZE;i++){const a=(this.goal[i]-this.v[i])*95-this.s[i]*15.5;this.s[i]+=a*dt;this.v[i]+=this.s[i]*dt}
    // blink, look around
    this.next-=dt;if(this.next<0){this.shut=1;this.next=1.8+3.6*Math.random()}this.shut=Math.max(0,this.shut-dt*6.5);this.gazeIn-=dt;if(this.gazeIn<0){this.gazeIn=.9+2.4*Math.random();this.gaze=Math.random()<.55?[0,0]:[(Math.random()-.5)*16,(Math.random()-.5)*7]}
    const F=MOOD[this.mood],k=1-Math.exp(-dt*11),f=this.face;f.lid+=(F.lid-f.lid)*k;for(let i=0;i<3;i++)f.brow[i]+=(F.brow[i]-f.brow[i])*k;for(let i=0;i<2;i++){f.look[i]+=(F.look[i]+(this.mood==="think"?0:this.gaze[i])-f.look[i])*(1-Math.exp(-dt*22));this.look[i]+=(this.lookTo[i]-this.look[i])*(1-Math.exp(-dt*6))}
    if(talking){this.mouthIn-=dt;if(this.mouthIn<0){this.mouthIn=.07+.075*Math.random();const l=this.mood==="glad"?["glad","talk","smile","glad"]:this.mood==="sad"||this.mood==="cross"?["sad","talk","oh","talk"]:["talk","oh","calm","talk","smile","talk"];let m;do m=any(l);while(m===this.mouth);this.mouth=m}}else this.mouth=F.mouth;
    if(this.walk)this.step+=dt*this.walk;this.jump=Math.max(0,this.jump-dt*2.1);
  }
  matrices(calm){
    const p=deep(this.v),t=this.t,a=calm?0:1,br=Math.sin(t*1.75)*a,f=this.face,talking=t<this.talkTill&&!calm,w=this.walk&&!calm,lk=this.look;
    p.chest[0]+=.8*br;p.root[2]+=.010*br;p.shrug+=.008*br;p.armR.at[2]+=.012*br;p.armL.at[2]+=.012*br;p.hips[1]+=.7*Math.sin(t*.61)*a;p.chest[1]+=.8*Math.sin(t*.61+2.6)*a;p.head[2]+=(2.6*Math.sin(t*.43+1)+1.4*Math.sin(t*.97))*a+lk[0]*.62;p.head[0]+=(1.0*Math.sin(t*.71+4)+(talking?2.2*Math.sin(t*9.3)*Math.sin(t*2.1):0))*a-lk[1]*.6;p.head[1]+=(1.3*Math.sin(t*.37)+(talking?1.6*Math.sin(t*3.3):0))*a;p.chest[2]+=lk[0]*.16;
    if(w){const s=Math.sin(this.step),c=Math.cos(this.step),L=.62;p.footR.at=[0,-L*s,.34*Math.max(0,c)];p.footL.at=[0,L*s,.34*Math.max(0,-c)];p.footR.pitch=-16*Math.max(0,c)*(s<0?-1:.6);p.footL.pitch=-16*Math.max(0,-c)*(s>0?-1:.6);p.root[2]+=-.10+.07*Math.abs(c);p.hips[2]+=6*s;p.chest[2]-=9*s;p.chest[0]+=3;const h=SIDE[this.name.split("~")[0]];if(h!=="R")p.armR.at=[-.96,-.20+.62*s,-2.78];if(h!=="L")p.armL.at=[.96,-.20-.62*s,-2.78]}
    if(this.jump>0&&!calm){const u=1-this.jump,h=u<.18?-.20*Math.sin(u/.18*3.1416/2):u<.75?-.20+.20*Math.min(1,(u-.18)/.1)+.42*Math.sin((u-.18)/.57*3.1416):-.12*Math.sin((u-.75)/.25*3.1416),z=Math.max(0,h);p.root[2]+=h;p.footR.at[2]+=z;p.footL.at[2]+=z}
    p.tilt=this.tilt;const hi=f.lid+Math.max(-6,Math.min(5,f.look[1]*.22)),sh=this.shut>.5?2*(1-this.shut):2*this.shut;p.lid=hi+(-13-hi)*Math.min(1,sh);p.look=[f.look[0]+lk[0]*.36,f.look[1]+lk[1]*.36];p.brow=f.brow;return bones(this.H,p);
  }
  // what is drawn: the body, one mouth, two hands, and what the person holds while the pose keeps hold of it
  parts(){const A=this.H.at,L=["body","face:"+(A["face:"+this.mouth]?this.mouth:"calm"),"handR:"+this.grips[0],"handL:"+this.grips[1]];if(this.H.hold&&SIDE[this.held.split("~")[0]]===this.H.hold[1])L.push("prop");return L.map(k=>A[k]).filter(Boolean)}
}
// ---------- drawing: one drawing surface for all places on the page; each place gets a copy of its picture
const VS=`#version 300 es
precision highp float;in vec3 p;in vec2 o;in vec4 c;in vec3 b;uniform vec4 B[63];uniform vec4 L;uniform mat4 V;uniform vec4 A;out vec3 vN,vC,vP;out float vG;
void main(){vec3 q=L.xyz+p*L.w;int i=int(b.x+.5)*3,j=int(b.y+.5)*3;float w=b.z;vec4 r0=mix(B[j],B[i],w),r1=mix(B[j+1],B[i+1],w),r2=mix(B[j+2],B[i+2],w);vec3 x=vec3(dot(r0,vec4(q,1.)),dot(r1,vec4(q,1.)),dot(r2,vec4(q,1.)));
vec2 e=max(o,-1.);vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);n=vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n));float cs=cos(A.w),sn=sin(A.w);x=vec3(cs*x.x-sn*x.y,sn*x.x+cs*x.y,x.z-(${FLOOR.toFixed(2)}))*A.z+vec3(A.xy,${FLOOR.toFixed(2)});vN=vec3(cs*n.x-sn*n.y,sn*n.x+cs*n.y,n.z);vC=c.rgb;vG=c.a;vP=x;gl_Position=V*vec4(x,1.);}`;
const FS=`#version 300 es
precision highp float;in vec3 vN,vC,vP;in float vG;uniform vec3 S[9];uniform vec3 E;out vec4 f;
vec3 lit(vec3 n){return max(S[0]+S[1]*n.x+S[2]*n.y+S[3]*n.z+S[4]*n.x*n.y+S[5]*n.y*n.z+S[6]*(3.*n.z*n.z-1.)+S[7]*n.x*n.z+S[8]*(n.x*n.x-n.y*n.y),.12);}
void main(){vec3 n=normalize(vN),e=normalize(E-vP);if(!gl_FrontFacing)n=-n;vec3 a=vC*vC*1.25,c=a*lit(n);float mt=smoothstep(.93,.99,vG),g=vG*vG,r=pow(1.-max(dot(n,e),0.),3.2);
vec3 m=reflect(-e,n);c=mix(c,a*(lit(m)*1.05+.9*pow(max(m.z*.5+.5,0.),6.)),mt*.8);float k=dot(c,vec3(.33));
vec3 h=normalize(normalize(vec3(-.52,-.69,.60))+e),h2=normalize(normalize(vec3(.50,.55,.62))+e);float w=mix(9.,150.,g);
c+=mix(vec3(1.,.96,.9),a*2.2+.25,mt)*pow(max(dot(n,h),0.),w)*(.04+.55*g+.5*mt)*min(1.,k*5.+.15);c+=vec3(.95,.98,1.)*r*(.10+.45*max(dot(n,h2),0.)+.25*max(n.z,0.))*min(1.,k*4.+.12)*(1.-.5*mt);
float x=min(c.r,min(c.g,c.b)),q=x<.08?x-6.25*x*x:.04;c-=q;float p=max(c.r,max(c.g,c.b));if(p>.76){float z=1.-.0576/(p+.24-.76);c*=z/p;c=mix(vec3(z),c,1./(.15*(p-z)+1.));}c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));f=vec4(c,1.);}`;
const VQ=`#version 300 es
in vec2 q;uniform mat4 V;uniform vec4 A;out vec2 u;void main(){u=q;gl_Position=V*vec4(A.x+q.x*A.z,A.y+q.y*A.z*.8,${(FLOOR+.004).toFixed(3)},1.);}`,FQ=`#version 300 es
precision mediump float;in vec2 u;uniform float a;out vec4 f;void main(){float d=length(u);f=vec4(0.,0.,0.,a*pow(max(0.,1.-d),1.6));}`;
let gl=null,cv=null,prog,quad,U={},Q={},lost=false;const geo=new Map;
function shader(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o)||"shader");gl.attachShader(p,o)}["p","o","c","b"].forEach((n,i)=>gl.bindAttribLocation(p,i,n));if(v===VQ)gl.bindAttribLocation(p,0,"q");gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)||"link");return p}
function start(){
  if(gl)return!lost;if(lost)return false;try{cv=document.createElement("canvas");gl=cv.getContext("webgl2",{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:"low-power"});if(!gl)throw new Error("no webgl2");cv.addEventListener("webglcontextlost",e=>{e.preventDefault();gl=null;geo.clear()});
    prog=shader(VS,FS);for(const n of["B","L","V","A","S","E"])U[n]=gl.getUniformLocation(prog,n);quad=shader(VQ,FQ);for(const n of["V","A","a"])Q[n]=gl.getUniformLocation(quad,n);const b=gl.createBuffer();Q.vao=gl.createVertexArray();gl.bindVertexArray(Q.vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);return true}catch(e){lost=true;gl=null;return false}
}
export const can=()=>typeof DecompressionStream!=="undefined"&&start();
function mesh(H){let g=geo.get(H);if(g)return g;g={vao:gl.createVertexArray()};gl.bindVertexArray(g.vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,H.points,gl.STATIC_DRAW);const a=(i,n,t,norm,o)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,norm,16,o)};a(0,3,gl.UNSIGNED_SHORT,true,0);a(1,2,gl.BYTE,true,6);a(2,4,gl.UNSIGNED_BYTE,true,8);
  // the bones are whole numbers, their share runs from 0 to 1: kept as three numbers
  const n=H.points.length/16,b=new Float32Array(n*3);for(let i=0;i<n;i++){b[i*3]=H.points[i*16+12];b[i*3+1]=H.points[i*16+13];b[i*3+2]=H.points[i*16+14]/255}gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,b,gl.STATIC_DRAW);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,H.idx,gl.STATIC_DRAW);gl.bindVertexArray(null);geo.set(H,g);return g}
// a camera that looks at the point (x, 0, z) from the distance d; half = half of the height that is seen; az, el in degrees
function camera(w,h,{x=0,z=-1.8,half=3.6,az=-17,el=6,d=30}){const e=el*RAD,a=az*RAD,E=[x+d*Math.cos(e)*Math.sin(a),-d*Math.cos(e)*Math.cos(a),z+d*Math.sin(e)],f=unit(sub([x,0,z],E)),r=unit(cross(f,[0,0,1])),u=cross(r,f),sy=d/half,sx=sy*h/w,n=d-9,F=d+14,A=(F+n)/(n-F),B=2*F*n/(n-F);
  const m=[r[0]*sx,u[0]*sy,-f[0]*A,f[0],r[1]*sx,u[1]*sy,-f[1]*A,f[1],r[2]*sx,u[2]*sy,-f[2]*A,f[2],-dot(r,E)*sx,-dot(u,E)*sy,dot(f,E)*A+B,-dot(f,E)];return{m:new Float32Array(m),E}}
export function draw(to,people,view,calm){
  if(!start())return false;const w=to.width,h=to.height;if(!w||!h)return true;if(cv.width<w||cv.height<h){cv.width=Math.max(cv.width,w);cv.height=Math.max(cv.height,h)}
  gl.viewport(0,0,w,h);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const c=camera(w,h,view);
  if(view.shadow!==0){gl.useProgram(quad);gl.bindVertexArray(Q.vao);gl.uniformMatrix4fv(Q.V,false,c.m);gl.uniform1f(Q.a,view.shadow??.5);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);for(const p of people){gl.uniform4f(Q.A,p.x,p.y-.05,1.35*p.size,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.disable(gl.BLEND)}
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.useProgram(prog);gl.uniformMatrix4fv(U.V,false,c.m);gl.uniform3fv(U.E,c.E);const B=new Float32Array(252);
  for(const p of people){const H=p.H,g=mesh(H),M=p.matrices(calm);M.forEach((m,i)=>B.set(m,i*12));gl.uniform4fv(U.B,B);gl.uniform4f(U.L,H.lo[0],H.lo[1],H.lo[2],H.span*65535/8191);gl.uniform4f(U.A,p.x,p.y,p.size,p.yaw*RAD);gl.uniform3fv(U.S,H.light||=new Float32Array(H.sh.flat()));gl.bindVertexArray(g.vao);for(const[s,n]of p.parts())gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,s*4)}
  gl.bindVertexArray(null);const x=to.getContext("2d");x.clearRect(0,0,w,h);x.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);return true;
}
/* made by a program from /assets/js/game/actor.js, sha256 255e7a72958ca8cf */
