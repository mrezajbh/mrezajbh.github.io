import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the board as a plain drawing (SVG). Same interface as board.js; it stands in where a browser has no WebGL2 and in tests.
// What both boards share lives here too: which station stands on which place, who leads a region, where power flows, the camera with its gestures, the buttons and names of the towns, and the short effects.
import * as R from "./rules.js";
import {W,H,REGION,LINE,INSET,FIELD,PORT,HAVEN} from "../../../../../assets/js/game/one/map.js";
import {WHO,FREE,ic,el,emblem,esc} from "./kit.js";

export const FL=.906,UP=.423,RING=112,BASE=88,BOX={x:150,y:-24,w:3730,h:3450};      // FL: a circle on the ground seen from 25 degrees off the vertical; UP: what is left of an upright length; BOX: the part of the board that must be seen
const NR=R.NR,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

// ---------- the places. A station keeps its place while it lives; the station that replaces it takes the place over
const MORE={"11l":[[3405,2150]],"12s":[[3795,585]],"5s":[[205,2140]],"11p":[[3150,1815]]};      // places that an auction adds, where map.js has none
export const spot=(r,t,n)=>{const l=REGION[r][t]||[];if(n<l.length)return l[n];const m=(MORE[r+t]||[])[n-l.length];if(m)return m;const a=l[l.length-1]||REGION[r].at;return[a[0]+150*(n-l.length+1),a[1]+110*(n-l.length+1)]};
// the sign of a wish or of a waiting order stands beside its place, every company on its own side
export const beside=(a,c,i=0)=>[a[0]+[92,58,-58,0][c]+i*30,a[1]-[4,62,62,92][c]];
export function seating(){
  let sat=new Map(),sites=new Map(),plants=new Map();                       // id -> n, key of a site -> n, id -> plant of the last state
  const key=(w,i)=>[w.c,w.k,w.r,w.y0,w.over||0].join("_")+"#"+i;
  return{set(S){
    const now=new Map(),used={},take=(r,t,n)=>{(used[r+t]=used[r+t]||new Set()).add(n);return n},low=(r,t)=>{const u=used[r+t]||new Set();let n=0;while(u.has(n))n++;return n};
    const works=S.works.filter(w=>w.what==="plant"),count={},keys=works.map(w=>{const k=key(w,0);count[k]=(count[k]||0)+1;return key(w,count[k]-1)}),born=[];
    for(const p of S.plants){const t=R.KIND[p.k].place,q=plants.get(p.id),n=q&&q.r===p.r&&q.k===p.k&&q.y0===p.y0?sat.get(p.id):undefined;if(n!==undefined)now.set(p.id,take(p.r,t,n));else born.push(p)}
    const left=[...sites].filter(([k])=>!keys.includes(k));                  // sites that are gone: finished, so the new station stands there
    for(const p of born.sort((a,b)=>a.id-b.id)){const t=R.KIND[p.k].place,i=left.findIndex(([k,s])=>s.c===p.c&&s.k===p.k&&s.r===p.r);let n;
      if(i>=0){n=left[i][1].n;left.splice(i,1)}
      if(n===undefined||(used[p.r+t]||new Set()).has(n))n=low(p.r,t);now.set(p.id,take(p.r,t,n))}
    const next=new Map();works.forEach((w,i)=>{const t=R.KIND[w.k].place;let n;
      if(w.over&&now.has(w.over))n=now.get(w.over);else{const o=sites.get(keys[i]);n=o&&!(used[w.r+t]||new Set()).has(o.n)?o.n:low(w.r,t);take(w.r,t,n)}
      next.set(keys[i],{n,c:w.c,k:w.k,r:w.r,w})});
    sat=now;sites=next;plants=new Map(S.plants.map(p=>[p.id,p]));
    const free=(r,t)=>low(r,t);
    return{plants:S.plants.map(p=>{const t=R.KIND[p.k].place,n=now.get(p.id);return{p,t,n,at:spot(p.r,t,n)}}),
      works:[...next].map(([k,s])=>({key:k,w:s.w,n:s.n,at:spot(s.r,R.KIND[s.k].place,s.n),old:s.w.over&&now.has(s.w.over)})),free,
      // where an order would stand: on the station it replaces, on a free place, or on the last place of its kind
      want(o){const t=R.KIND[o.k].place,all=R.places(S,o.r)[t]||1;let n;if(o.over&&now.has(o.over))n=now.get(o.over);else{n=low(o.r,t);if(n>=all){const old=S.plants.filter(p=>p.r===o.r&&R.KIND[p.k].place===t&&!S.works.some(w=>w.over===p.id)).sort((a,b)=>(b.c===o.c)-(a.c===o.c)||a.y0-b.y0)[0];n=old?now.get(old.id):all-1}}return spot(o.r,t,n)}}}}}

// ---------- level 2 ("Molecules", only in a game with S.mol): the works in the yards for chemistry, the fields, the ships with green fuel
export const isWork=k=>!!(R.KIND[k]&&R.KIND[k].mol);
export const look=(k,src)=>k==="am"&&(src==="gas"||src==="water")?"am-"+src[0]:k;      // the picture of a works: ammonia works look different with coke, gas or water
// where the hydrogen of an order for ammonia works comes from, also when the order does not say it
export const source=(S,o)=>{if(o.k!=="am"||o.src)return o.src;try{return R.HOOK.source(S,o.c,"am",o.r)}catch(e){return undefined}};
// the part of last year in which a works ran: 1 all the time, 0 it stood still (power too dear, nothing left over, being changed). A store of hydrogen: did it work at all
export function running(S,p){const w=S.last&&S.last.mol&&S.last.mol.works[p.id];if(p.rest>=S.y)return 0;if(!w)return 1;if(p.k==="hy")return w.took>0||w.gave>0?1:0;return w.why==="rest"?1:w.why==="law"?0:w.hours>=6040?1:(w.hours||0)/8059}
const total=l=>(l||[]).reduce((a,b)=>a+b,0);
export const cover=S=>{const m=S.last&&S.last.mol;return m&&m.need&&m.need.bread>0?Math.min(1,total(m.home.bread)/m.need.bread):0};      // the part of the nitrogen for the fields that Denmark makes itself
// the fields: as many are golden as the part of the need that is covered at home. Those near the works that run come first; a field that is golden stays golden as long as there is enough for it. was -> gold: 0 pale to 1 golden; u: how far the last change has got
export function harvest(){const L=FIELD.flatMap((l,r)=>l.map(at=>({at,r,was:0,gold:0})));return(S,Z,u=1)=>{const n=cover(S)*L.length,W=Z.plants.filter(({p})=>isWork(p.k)&&R.KIND[p.k].good==="bread"&&running(S,p)>0).map(a=>a.at),far=L.map(f=>Math.min(9e3,...W.map(a=>Math.hypot(a[0]-f.at[0],(a[1]-f.at[1])/FL))));
  L.map((_,i)=>i).sort((a,b)=>(L[b].gold>.5)-(L[a].gold>.5)||far[a]-far[b]||a-b).forEach((i,j)=>{L[i].was+=(L[i].gold-L[i].was)*u;L[i].gold=Math.max(0,Math.min(1,n-j))});return L}}
// the harbours from which green fuel leaves: at most three, the largest first; sea: which of the three old ships sails there
export function ports(S){const m=S.last&&S.last.mol,h=new Map();if(!m)return[];for(const w of Object.values(m.works))if(w.good==="fuel"&&w.amount>0){const i=HAVEN[w.r];h.set(i,(h.get(i)||0)+w.amount)}return[...h].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([i])=>({way:PORT[i],sea:[0,1,0,0,0,2][i]}))}

// what stands in the yards, for the hit test; null in level 1
export const yards=(S,Z)=>S.mol?[...Z.plants.map(a=>[a.at,a.p]),...Z.works.map(a=>[a.at,a.w])].filter(a=>isWork(a[1].k)).map(([a,w])=>[a[0],a[1],w.r]):null;

// ---------- readings of the state
export const leader=(S,r)=>{let c=-1,m=.04,n=0;for(let i=0;i<R.NC;i++){const x=S.h[i][r];if(x>m+1e-6){n=m;m=x;c=i}else if(x>n)n=x}return{c,share:c<0?0:m,lead:c<0?0:m-n}};
// lines carry power from the cheaper to the dearer region; where the price is the same, from the region that makes more than it needs. S.last does not hold the flows themselves, so this is a reading of prices and not a measurement
export function flows(S){const L=S.last;if(!L||!L.price)return S.lines.map(()=>0);const pr=L.need.map((_,r)=>L.price.reduce((s,p,i)=>s+p[r]*R.WS[i],0)),more=L.need.map(x=>-x*8760/1e6);if(L.made&&L.made.length===S.plants.length)S.plants.forEach((p,i)=>{more[p.r]+=L.made[i]});
  return S.lines.map(l=>{const[a,b]=R.LINKS[l.l],d=pr[b]-pr[a];return Math.abs(d)>.01*(pr[a]+pr[b]+1e-9)?Math.sign(d):Math.sign(more[a]-more[b])||1})}
export const aged=(S,p)=>R.aged(S,p);
export const townAge=y=>y<1880?0:y<1920?1:y<1955?2:y<1995?3:4;
export const townSize=(r,y)=>{const p=R.people(r,y);return Math.max(.66,Math.min(1.12,.6+.36*Math.sqrt(p/.35)))};      // how large the town is drawn (rule of the drawing)
// points on LINE[l], one every few units: [x,y,length so far]
const curves=[];
export function curve(l){if(curves[l])return curves[l];const a=LINE[l].match(/-?[\d.]+/g).map(Number),P=[];let len=0,px=a[0],py=a[1];
  for(let i=0;i<=48;i++){const t=i/48,u=1-t,x=u*u*a[0]+2*u*t*a[2]+t*t*a[4],y=u*u*a[1]+2*u*t*a[3]+t*t*a[5];len+=Math.hypot(x-px,(y-py)/FL);px=x;py=y;P.push([x,y,len])}return curves[l]=P}
export const along=(l,t)=>{const P=curve(l),d=t*P[48][2];let i=1;while(i<48&&P[i][2]<d)i++;const a=P[i-1],b=P[i],f=(d-a[2])/(b[2]-a[2]||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};

// ---------- what lies over the drawing: camera, fingers, buttons, names, marks, effects
const CSS=`.o1b{position:absolute;inset:0;overflow:hidden;overflow:clip;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;background:#0c3145;cursor:grab}.o1b.grab{cursor:grabbing}
.o1b>canvas,.o1b>svg{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.o1b-t,.o1b-m,.o1b-f{position:absolute;inset:0;pointer-events:none}
.o1b button.o1b-r{position:absolute;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;background:none;border-radius:50%;color:#fff;cursor:pointer;pointer-events:auto;touch-action:none;text-align:center;font:650 13px/1.1 Archivo,system-ui,sans-serif;will-change:transform}
.o1b button.o1b-r:focus{outline:none}.o1b button.o1b-r:focus-visible{outline:3px solid #fff;outline-offset:1px;border-radius:50%;box-shadow:0 0 0 6px rgb(8 22 36/.75)}
.o1b-r span{position:absolute;left:50%;top:100%;transform:translate(-50%,1px);white-space:nowrap;opacity:0;transition:opacity .2s;pointer-events:none;text-shadow:0 0 2px #06131f,0 0 3px #06131f,0 1px 4px #06131f,0 0 7px #06131f,0 0 1px #06131f}
.o1b.named .o1b-r span{opacity:1}.o1b.near .o1b-r span{font-size:16px}.o1b.marks .o1b-r span{opacity:0}
.o1b-m b{position:absolute;left:0;top:0;padding:2px 8px 3px;border-radius:9px;background:#f4f8fb;color:#081624;font:700 13px/1.25 Archivo,system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 8px rgb(0 0 0/.45);transition:opacity .2s}.o1b-m b.off{background:rgb(9 24 38/.82);color:#b4c8d9;font-weight:600}
.o1b-f i{position:absolute;left:0;top:0;display:block;font-style:normal}.o1b-f svg{display:block;filter:drop-shadow(0 1px 2px rgb(3 12 20/.85))}.o1b-f .b{display:grid;place-items:center;padding:4px;border-radius:50%;background:#0b1c2b;box-shadow:0 0 0 1.5px rgb(255 255 255/.55),0 3px 9px rgb(0 0 0/.5)}.o1b-f .b svg{filter:none}.o1b-f .gold svg{fill:#ffcf5a;stroke:#6b4700;stroke-width:1.1}
.o1b-f .ring{border-radius:50%;border:3px solid currentColor;box-shadow:0 0 12px currentColor,inset 0 0 8px currentColor}
@media (prefers-reduced-motion:reduce){.o1b *{transition:none!important}}`;
let probe=null;const shapes=()=>{if(!probe){probe=document.createElement("canvas").getContext("2d");probe.P=REGION.map(q=>new Path2D(q.d))}return probe};
export function hit(u,v,k,on){                                          // the region at a point of the board; k: px for a unit; on (level 2): what stands in the yards for chemistry, [x,y,region]
  let best=-1,d=Math.max(150,22/k);
  if(on){let m=1;const near=(x,y,r,w)=>{const e=Math.hypot(u-x,(v-y)/FL)/w;if(e<m){m=e;best=r}};REGION.forEach((q,r)=>near(q.at[0],q.at[1],r,d));for(const[x,y,r]of on)near(x,y,r,Math.max(96,12.500/k))}      // a works close to a border or to a town belongs to its own region
  else REGION.forEach((q,r)=>{const e=Math.hypot(u-q.at[0],(v-q.at[1])/FL);if(e<d){d=e;best=r}});if(best>=0)return best;
  d=96;REGION.forEach((q,r)=>{for(const t of"pfwsl")for(const a of q[t]||[]){const e=Math.hypot(u-a[0],(v-a[1])/FL);if(e<d){d=e;best=r}}});if(best>=0)return best;
  if(u>INSET.x&&u<INSET.x+INSET.w&&v>INSET.y&&v<INSET.y+INSET.h)return 12;
  const g=shapes();for(let r=0;r<NR;r++)if(g.isPointInPath(g.P[r],u,v,"evenodd"))return r;
  g.lineWidth=Math.min(200,30/k);for(let r=0;r<NR;r++)if(g.isPointInStroke(g.P[r],u,v))return r;
  return -1}

export function frame(host,{me=0,still=false,onpick,names}={},moved=()=>{}){
  const root=el('<div class="o1b"></div>'),css=document.createElement("style");css.textContent=$Z($D(CSS));
  const T=el("<div class=\"o1b-t\" role=\"group\" aria-label=\"De 13 områder\"></div>"),M=el('<div class="o1b-m"></div>'),F=el('<div class="o1b-f" aria-hidden="true"></div>');root.append($Z($D(css)),$Z($D(T)),$Z($D(M)),$Z($D(F)));host.append($Z($D(root)));
  const APART=REGION.map((q,r)=>Math.min(...REGION.filter(x=>x!==q).map(x=>Math.max(Math.abs(x.at[0]-q.at[0]),Math.abs(x.at[1]-q.at[1])))));      // no button of a town covers the one of its neighbour
  const name=r=>names?names(r):R.NAMES[r],keys=REGION.map((q,r)=>{const b=el(`<button type="button" class="o1b-r" data-r="${r}"><span aria-hidden="true">${$D(esc(R.NAMES[r]))}</span></button>`);T.append($Z($D(b)));return b});
  const cam={x:BOX.x+BOX.w/2,y:BOX.y+BOX.h/2,z:1,cx:0,cy:0},A={root,cam,w:0,h:0,k0:.1,k:.1,ox:0,oy:0,moving:false,pad:{top:0,bottom:0,left:0,right:0}};let base={top:0,bottom:0,left:0,right:0},anim=null,glide=null,raf=0,dead=false,at=null;
  const now=()=>performance.now(),fit=p=>Math.max(.02,Math.min((A.w-p.left-p.right)/BOX.w,(A.h-p.top-p.bottom)/BOX.h)),rel=()=>cam.z*A.k0/fit(base);      // rel: how many times larger than the whole board
  const inside=()=>{const f=1-.78*Math.max(0,Math.min(1,(rel()-1)/.7)),hw=(A.w-A.pad.left-A.pad.right)/2/(A.k0*cam.z)*f,hh=(A.h-A.pad.top-A.pad.bottom)/2/(A.k0*cam.z)*f,c=(v,a,b)=>a>b?(a+b)/2:Math.max(a,Math.min(b,v));cam.x=c(cam.x,BOX.x+hw,BOX.x+BOX.w-hw);cam.y=c(cam.y,BOX.y+hh,BOX.y+BOX.h-hh)};
  // from the camera to pixels: x = ox + k u, y = oy + k v
  const place=()=>{A.k=A.k0*cam.z;const mx=(A.pad.left+A.w-A.pad.right)/2,my=(A.pad.top+A.h-A.pad.bottom)/2;A.ox=mx-A.k*cam.x;A.oy=my-A.k*cam.y;
    const most=Math.max(44,2*RING*1.12*A.k);REGION.forEach((q,r)=>{const b=keys[r],d=Math.min(most,A.k*APART[r]);b.style.transform=`translate(${(A.ox+A.k*q.at[0]).toFixed(1)}px,${(A.oy+A.k*q.at[1]).toFixed(1)}px)`;if(b.d!==d){b.d=d;b.style.width=b.style.height=d.toFixed(1)+"px";b.style.margin=`${(-d/2).toFixed(1)}px 0 0 ${(-d/2).toFixed(1)}px`;b.firstChild.style.top=(d/2+RING*1.2*FL*A.k).toFixed(1)+"px"}});
    root.classList.toggle("named",rel()>1.45||A.w>=700);root.classList.toggle("near",rel()>1.45&&A.w>=700);for(const m of M.children){const q=REGION[m.r].at;m.style.transform=`translate(${(A.ox+A.k*q[0]+m.dx).toFixed(1)}px,${(A.oy+A.k*q[1]+m.dy).toFixed(1)}px)`}
    moved()};
  // the marks get a free place beside their towns: below, above, right, left
  const lay=()=>{const Q=REGION.map(q=>[A.ox+A.k*q.at[0],A.oy+A.k*q.at[1]]),e=RING*1.15*A.k,used=Q.map(([x,y],r)=>[x-e,y-e,x+e,y+e,r]);
    for(const m of M.children){const[x,y]=Q[m.r],w=m.offsetWidth,h=m.offsetHeight;let best=null;for(const[dx,dy,c]of[[-w/2,e+2,0],[-w/2,-e-h-2,1],[e+2,-h/2,2],[-e-w-2,-h/2,2],[-w*.85,e+2,3],[-w*.15,e+2,3],[-w*.85,-e-h-2,4],[-w*.15,-e-h-2,4]]){
        const a=[x+dx,y+dy,x+dx+w,y+dy+h];let bad=c*4+Math.max(0,4-a[0])*60+Math.max(0,a[2]-A.w+4)*60+Math.max(0,A.pad.top+2-a[1])*60+Math.max(0,a[3]-A.h+A.pad.bottom+2)*60;for(const u of used)if(u[4]!==m.r){const o=Math.max(0,Math.min(a[2],u[2])-Math.max(a[0],u[0]))*Math.max(0,Math.min(a[3],u[3])-Math.max(a[1],u[1]));bad+=o*(u[4]<0?3:1)}
        if(!best||bad<best.bad)best={bad,dx,dy,a}}m.dx=best.dx;m.dy=best.dy;used.push([...best.a,-1])}place()};
  const tick=t=>{raf=0;if(dead)return;let go=false;
    if(anim){const f=anim.ms?Math.min(1,(t-anim.t0)/anim.ms):1,e=ease(f),z=Math.exp(Math.log(anim.a.z)+(Math.log(anim.b.z)-Math.log(anim.a.z))*e),mix=(p,q)=>p+(q-p)*e;
      const s=Math.abs(anim.b.z-anim.a.z)<1e-3?e:(1/z-1/anim.a.z)/(1/anim.b.z-1/anim.a.z);cam.z=z;cam.x=anim.a.x+(anim.b.x-anim.a.x)*s;cam.y=anim.a.y+(anim.b.y-anim.a.y)*s;for(const q of["top","bottom","left","right"])A.pad[q]=mix(anim.a.pad[q],anim.b.pad[q]);
      if(f>=1){const d=anim.done;anim=null;if(M.children.length)lay();d&&d()}else go=true;place()}
    else if(glide){const dt=Math.min(40,t-glide.t);glide.t=t;cam.x-=glide.vx*dt/A.k;cam.y-=glide.vy*dt/A.k;const q=Math.exp(-dt/140);glide.vx*=q;glide.vy*=q;inside();if(Math.hypot(glide.vx,glide.vy)<.02)glide=null;else go=true;place()}
    A.moving=go;if(go)raf=requestAnimationFrame(tick)};
  const run=()=>{A.moving=true;if(!raf)raf=requestAnimationFrame(tick)};
  // the middle of all that belongs to a region
  const mid=r=>{const q=REGION[r],l=[q.at,q.at,...["p","f","w","s","l",...(A.on?["c"]:[])].flatMap(t=>q[t]||[])],x=l.map(a=>a[0]),y=l.map(a=>a[1]);return{x:(Math.min(...x)+Math.max(...x))/2*.6+q.at[0]*.4,y:(Math.min(...y)+Math.max(...y))/2*.6+q.at[1]*.4,w:Math.max(...x)-Math.min(...x)+300,h:Math.max(...y)-Math.min(...y)+330}};
  A.go=(r,{top,bottom,left,right,ms=450}={})=>{glide=null;at=r===null||r===undefined?null:r;const p={top:top||0,bottom:bottom||0,left:left||0,right:right||0};let b;
    if(at===null){if(top===undefined&&bottom===undefined&&left===undefined&&right===undefined)Object.assign(p,base);else base={...p};A.k1=fit(p);b={x:BOX.x+BOX.w/2,y:BOX.y+BOX.h/2,z:A.k1/A.k0,pad:p}}
    else{const m=mid(at),k=fit(base),fw=A.w-p.left-p.right,fh=A.h-p.top-p.bottom,z=Math.max(1.7*k,Math.min(2.3*k,fw/m.w,fh/m.h));b={x:m.x,y:m.y,z:z/A.k0,pad:p}}
    if(still||!ms){Object.assign(cam,{x:b.x,y:b.y,z:b.z});A.pad=b.pad;anim=null;if(M.children.length)lay();place();return}
    anim={a:{x:cam.x,y:cam.y,z:cam.z,pad:{...A.pad}},b,t0:now(),ms};run()};
  A.zoom=(f,px,py)=>{anim=null;glide=null;const u=(px-A.ox)/A.k,v=(py-A.oy)/A.k,one_=fit(base)/A.k0,z=Math.max(one_,Math.min(3.5*one_,cam.z*f)),mx=(A.pad.left+A.w-A.pad.right)/2,my=(A.pad.top+A.h-A.pad.bottom)/2;cam.z=z;const k=A.k0*z;cam.x=u-(px-mx)/k;cam.y=v-(py-my)/k;inside();place()};
  A.xy=r=>[A.ox+A.k*REGION[r].at[0],A.oy+A.k*REGION[r].at[1]];A.px=(u,v)=>[A.ox+A.k*u,A.oy+A.k*v];
  const size=()=>{const w=host.clientWidth||1,h=host.clientHeight||1;if(w===A.w&&h===A.h)return;const first=!A.w,z=first?1:rel();A.w=w;A.h=h;A.k0=fit(base);if(first||at===null&&z<1.02)A.pad={...base},Object.assign(cam,{x:BOX.x+BOX.w/2,y:BOX.y+BOX.h/2,z:1});A.resized&&A.resized();if(M.children.length)lay();place()};
  const eye=new ResizeObserver(size);eye.observe(host);

  // fingers and mouse
  const P=new Map();let one=null,two=null,last=null,lifted=0;const pt=e=>{const b=root.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  const pick=r=>{onpick&&onpick(r)};
  root.addEventListener("pointerdown",e=>{if(e.button>0)return;const p=pt(e);P.set(e.pointerId,p);glide=null;if(P.size===1){one={p,t:now(),x:cam.x,y:cam.y,far:false,v:[0,0],q:p,qt:now()}}else if(P.size===2){one=null;const[a,b]=[...P.values()];two={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z:cam.z,m:[(a[0]+b[0])/2,(a[1]+b[1])/2]};anim=null}});
  let over=-1;const hover=r=>{if(r===over)return;over=r;root.style.cursor=r<0?"":"pointer";A.over&&A.over(r)};root.addEventListener("pointerleave",()=>hover(-1));
  root.addEventListener("pointermove",e=>{if(!P.has(e.pointerId)){if(e.pointerType==="mouse"&&!e.buttons){const p=pt(e);hover(hit((p[0]-A.ox)/A.k,(p[1]-A.oy)/A.k,A.k,A.on))}return}const p=pt(e);P.set(e.pointerId,p);
    if(two&&P.size>=2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1])||1,m=[(a[0]+b[0])/2,(a[1]+b[1])/2];cam.x-=(m[0]-two.m[0])/A.k;cam.y-=(m[1]-two.m[1])/A.k;two.m=m;place();A.zoom(two.z*d/two.d/cam.z,m[0],m[1]);return}
    if(!one)return;const dx=p[0]-one.p[0],dy=p[1]-one.p[1];if(!one.far&&Math.hypot(dx,dy)<10)return;
    if(!one.far){one.far=true;try{root.setPointerCapture(e.pointerId)}catch(x){}root.classList.add("grab");anim=null;one.x=cam.x;one.y=cam.y;one.p=p;return}
    if(rel()<1.02)return;cam.x=one.x-dx/A.k;cam.y=one.y-dy/A.k;inside();const t=now(),dt=Math.max(1,t-one.qt);one.v=[.7*one.v[0]+.3*(p[0]-one.q[0])/dt,.7*one.v[1]+.3*(p[1]-one.q[1])/dt];one.q=p;one.qt=t;place()});
  const lift=e=>{if(!P.has(e.pointerId))return;lifted=now();const p=pt(e);P.delete(e.pointerId);root.classList.remove("grab");
    if(two){if(P.size<2){two=null;const q=[...P.values()][0];if(q)one={p:q,t:0,x:cam.x,y:cam.y,far:true,v:[0,0],q,qt:now()}}return}
    if(!one)return;const o=one;one=null;if(e.type==="pointercancel")return;
    if(o.far){if(!still&&rel()>1.02&&now()-o.qt<60&&Math.hypot(...o.v)>.15){glide={vx:o.v[0],vy:o.v[1],t:now()};run()}return}
    if(now()-o.t>400)return;
    if(last&&now()-last.t<320&&Math.hypot(p[0]-last.p[0],p[1]-last.p[1])<32&&last.z>1.05){last=null;A.go(null);return}
    last={p,t:now(),z:rel()};pick(hit((p[0]-A.ox)/A.k,(p[1]-A.oy)/A.k,A.k,A.on))};
  root.addEventListener("pointerup",lift);root.addEventListener("pointercancel",lift);root.addEventListener("wheel",e=>{e.preventDefault();const p=pt(e);A.zoom(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.006),p[0],p[1])},{passive:false});
  for(const n of["gesturestart","contextmenu"])root.addEventListener(n,e=>e.preventDefault());root.addEventListener("scroll",()=>{root.scrollTop=root.scrollLeft=0});
  T.addEventListener("click",e=>{const b=e.target.closest(".o1b-r");if(b&&now()-lifted>500)pick(+b.dataset.r)});                                      // keyboard and screen reader; a finger or the mouse has been heard above
  T.addEventListener("focusin",e=>{const b=e.target.closest(".o1b-r");if(!b||!b.matches(":focus-visible"))return;const[x,y]=A.xy(+b.dataset.r);if(x<20||y<20||x>A.w-20||y>A.h-20)A.go(null)});
  T.addEventListener("keydown",e=>{                                        // arrows go to the next town in that direction
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],b=e.target.closest(".o1b-r");if(!d||!b)return;const a=REGION[+b.dataset.r].at;let best=null;REGION.forEach((q,r)=>{const x=q.at[0]-a[0],y=q.at[1]-a[1],f=x*d[0]+y*d[1],s=Math.abs(x*d[1])+Math.abs(y*d[0]);if(f>40){const n=f+2*s;if(!best||n<best[0])best=[n,r]}});if(best){e.preventDefault();keys[best[1]].focus()}});

  A.names=()=>keys.forEach((b,r)=>{const n=name(r);if(b.n!==n){b.n=n;b.setAttribute("aria-label",$Z($D(n)))}});
  A.mark=m=>{M.textContent="";root.classList.toggle("marks",!!(m&&m.regions&&m.regions.some(q=>q.text)));if(m&&m.regions)for(const q of m.regions)if(q.text){const b=document.createElement("b");b.textContent=$Z($D(q.text));b.r=q.r;b.dx=b.dy=0;if(q.off)b.className="off";M.append($Z($D(b)))}if(M.children.length)lay()};
  // short effects over a region: small signs that rise, fall or land, and a ring of light
  A.fx=(n,{r=0,c=me,S,at}={})=>{if(document.hidden||F.children.length>60)return;const o=S&&S.co[c]?S.co[c]:["you","engineer","treasurer","forester"][c]||"you",w=WHO[o.style||o]||WHO.you,[x,y]=at?A.px(at[0],at[1]):A.xy(r),rad=Math.max(13,RING*A.k);
    if(x<-60||y<-60||x>A.w+60||y>A.h+60)return;
    const add=(html,frames,opt)=>{const i=document.createElement("i");i.innerHTML=$Z($D(html));F.append($Z($D(i)));const an=i.animate(still?[{opacity:1,transform:frames[1].transform},{opacity:1,transform:frames[1].transform}]:frames,{duration:900,easing:"linear",fill:"both",...opt,...(still?{duration:900,delay:0}:{})});an.onfinish=()=>i.remove();return i};
    const to=(dx,dy,s=1)=>`translate(${(x+dx).toFixed(1)}px,${(y+dy).toFixed(1)}px) translate(-50%,-50%) scale(${s})`,sign=(q,s)=>`<span style="color:${q}">${$D(s)}</span>`,badge=(z,e="")=>`<span class="b" style="${e}">${$D(emblem(o,z))}</span>`,soft="cubic-bezier(.2,.75,.3,1)";
    const pulse=(col,big=2.1,ms=800)=>{if(still)return;const i=add("",[{opacity:.95,transform:to(0,0,.55)},{opacity:.8,offset:.35,transform:to(0,0,big*.75)},{opacity:0,transform:to(0,0,big)}],{duration:ms});i.className="ring";i.style.cssText+=`;width:${2*rad}px;height:${2*rad*FL}px;color:${col}`};
    const many=(q,k,up)=>{for(let j=0;j<k;j++){const a=(j-(k-1)/2)*Math.max(16,rad*.8),l=Math.max(7,rad*.4)*(j%2);add(q,up?[{opacity:0,transform:to(a*.4,0,.4),easing:soft},{opacity:1,offset:.28,transform:to(a*.85,-rad*1.2-l,1.15)},{opacity:1,offset:.75,transform:to(a,-rad*2.1-l,1)},{opacity:0,transform:to(a*1.1,-rad*2.6-l,.9)}]:[{opacity:0,transform:to(a*.6,-rad*1.1,.9)},{opacity:1,offset:.2,transform:to(a*.7,-rad*.8,1)},{opacity:.9,offset:.65,transform:to(a,rad*.8+l,.85)},{opacity:0,transform:to(a*1.1,rad*1.5+l,.6)}],{duration:1500,delay:j*110})}};
    if(n==="won"){pulse(w.color);many(badge(14),3,true)}
    else if(n==="lost")many(badge(12,"filter:saturate(.45) brightness(.9)"),2,false);
    else if(n==="coin")many(`<span class="b" style="color:#ffcf5a">${$D(ic("money",16))}</span>`,2,true);
    else if(n==="ready"){pulse(w.color,2.5,1000);add(badge(20),[{opacity:0,transform:to(0,-rad*.4,.3)},{opacity:1,offset:.3,transform:to(0,-rad*1.8,1.25)},{opacity:1,offset:.75,transform:to(0,-rad*1.9,1)},{opacity:0,transform:to(0,-rad*2.4,.9)}],{duration:1500})}
    else if(n==="took"){add(badge(30),[{opacity:0,transform:to(0,-rad*3.4,2.1)},{opacity:1,offset:.3,transform:to(0,0,.95)},{opacity:1,offset:.4,transform:to(0,0,1.15)},{opacity:1,offset:.75,transform:to(0,0,1)},{opacity:0,transform:to(0,0,1.2)}],{duration:1500});setTimeout(()=>dead||pulse(w.color,2.6,900),still?0:430)}
    else if(n==="dark"){pulse("#0b1a2b",2.2,1100);add(`<span class="b" style="color:#ffd166">${$D(ic("power",20))}</span>`,[{opacity:0,transform:to(0,-rad*1.4,.6)},{opacity:1,offset:.15,transform:to(0,-rad*1.7,1.1)},{opacity:.2,offset:.3,transform:to(0,-rad*1.7,1)},{opacity:1,offset:.42,transform:to(0,-rad*1.7,1)},{opacity:.15,offset:.6,transform:to(0,-rad*1.7,1)},{opacity:0,transform:to(0,-rad*1.7,1)}],{duration:1500})}
    else if(n==="crown"){pulse("#ffcf5a",3,1300);add(`<span style="position:relative;display:grid;place-items:center"><span class="gold" style="color:#ffcf5a">${$D(ic("crown",46))}</span><span style="position:absolute;top:88%">${$D(badge(16))}</span></span>`,[{opacity:0,transform:to(0,-rad*4,.5)},{opacity:1,offset:.22,transform:to(0,-rad*1.7,1.2)},{opacity:1,offset:.85,transform:to(0,-rad*1.7,1)},{opacity:0,transform:to(0,-rad*2.8,.9)}],{duration:2200})}};
  A.focus=()=>at;A.stop=()=>{dead=true;cancelAnimationFrame(raf);eye.disconnect();root.remove()};A.busy=()=>!!(anim||glide);
  A.names();return A}

// ---------- the drawing
const PAT={you:"",engineer:'<path d="M-15 15L15-15M0 72L72 0M57 87L87 57" stroke="#1b2f78" stroke-width="13" opacity=".55"/>',treasurer:'<path d="M12 12h20v20H12zM48 48h20v20H48z" fill="#5c4a00" opacity=".55"/>',forester:'<path d="M0 18q18-9 36 0t36 0M0 54q18-9 36 0t36 0" stroke="#0b5a48" stroke-width="11" fill="none" opacity=".5"/>'};
let uid=0;
export async function board(host,{me=0,still=false,onpick,names}={}){
  const id="o1p"+uid++,svg=el(`<svg viewBox="0 0 10 10" preserveAspectRatio="none" aria-hidden="true"><defs>${Object.entries(PAT).map(([n,d])=>`<pattern id="${id}${n}" width="72" height="72" patternUnits="userSpaceOnUse"><rect width="72" height="72" fill="${WHO[n].color}"/>${$D(d)}</pattern>`).join("")}</defs><rect class="sea" width="100%" height="100%" fill="#0f3a4d"/><g class="cam"></g><rect class="dim" width="100%" height="100%" fill="#050f22" opacity="0"/><g class="cam top"></g></svg>`);
  const[G,TOP]=svg.querySelectorAll(".cam"),dim=svg.querySelector(".dim"),A=frame(host,{me,still,onpick,names},()=>{const m=`matrix(${A.k} 0 0 ${A.k} ${A.ox} ${A.oy})`;G.setAttribute("transform",m);TOP.setAttribute("transform",m)});
  A.resized=()=>svg.setAttribute("viewBox",`0 0 ${A.w} ${A.h}`);A.root.prepend($Z($D(svg)));A.resized();
  G.innerHTML=$Z(`<style>.${id} .run{stroke-dasharray:26 210;animation:${id} 2.6s linear infinite}.${id} .run.b{animation-direction:reverse}.${id} .turn{animation:${id}t 9s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes ${id}{to{stroke-dashoffset:-236}}@keyframes ${id}t{to{transform:rotate(360deg)}}.${id} .gust{animation:${id}s 5s ease-in-out infinite alternate}.${id} .ripe{transition:opacity 1.8s ease}.${id} .soft{animation:${id}s 1.6s ease-in-out infinite alternate}@keyframes ${id}s{from{opacity:.45}to{opacity:.95}}${still?`.${id} *{animation:none!important}`:""}@media (prefers-reduced-motion:reduce){.${id} *{animation:none!important}}</style>
<rect x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="40" fill="#144a60" stroke="#c9dde6" stroke-width="7"/><g class="shade" transform="translate(16 22)" fill="#062330" opacity=".55">${REGION.map(q=>`<path d="${q.d}"/>`).join("")}</g><g class="land" fill="#cfc7a3" stroke="#6f6a4d" stroke-width="5" fill-rule="evenodd">${REGION.map(q=>`<path d="${q.d}"/>`).join("")}</g><g class="tint" fill-rule="evenodd"></g><g class="edge" fill="none" stroke="#1d2b33" stroke-width="7" stroke-linejoin="round" opacity=".55">${REGION.map(q=>`<path d="${q.d}"/>`).join("")}</g><g class="lamps"></g><g class="farms"></g><g class="rim" fill="none" stroke="#fff" stroke-width="16" stroke-linejoin="round"></g><g class="veil"></g>`);
  svg.querySelector("defs").insertAdjacentHTML("beforeend",$Z(`<radialGradient id="${id}w"><stop offset=".5" stop-color="#fff0b8" stop-opacity=".95"/><stop offset=".7" stop-color="#ffc861" stop-opacity=".5"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>`));svg.classList.add(id);TOP.innerHTML='<g class="wires" fill="none" stroke-linecap="round"></g><g class="sail"></g><g class="rings"></g><g class="set"></g><g class="plans"></g><g class="ghost"></g>';
  const g=n=>svg.querySelector("."+n),seat=seating(),crop=harvest();let S=null,Z=null,old=null,marked=null,ghosted=null,dark=[],nightly=0,flow=[],raf=0,busy=false,cold=0;
  const style=c=>S.co[c].style,col=c=>WHO[style(c)].color,ink=c=>WHO[style(c)].ink;
  const coin=([x,y],k,c,{r=BASE,op=1,dash=0,gray=0,ring=-1,turn=0,on=-1,src=""}={})=>{const s=r*1.16,ico=k?ic(k,s*1.36):"";return`<g opacity="${op}" transform="translate(${x} ${y})">${on>0?`<ellipse class="warm${on<1?" gust":""}" rx="${r*1.62}" ry="${r*1.62*FL}" fill="url(#${id}w)"/>`:""}<ellipse rx="${r}" ry="${r*FL}" cy="${r*.16}" fill="#04121c" opacity=".5"/><ellipse rx="${r}" ry="${r*FL}" fill="${dash?"#0d2234":gray?"#8d8f88":col(c)}" stroke="${dash?col(c):gray?col(c):"#0a1824"}" stroke-width="${dash||gray?13:8}" ${dash?'stroke-dasharray="30 20"':""} ${turn?'class="turn"':""}/>${ring>=0?`<g transform="scale(1 ${FL}) rotate(-90)"><circle r="${r+14}" fill="none" stroke="#fff" stroke-width="13" pathLength="1" stroke-dasharray="${ring} 2"/></g>`:""}<g transform="translate(${-s*.68} ${-s*.68})" style="color:${dash?col(c):gray?"#14202a":ink(c)}">${$D(ico)}</g>${src?`<g transform="translate(${r*.62} ${r*.5})"><circle r="${r*.4}" fill="${{coke:"#23262b",gas:"#e8a13a",water:"#4aa8e8"}[src]}" stroke="#0a1824" stroke-width="7"/></g>`:""}${on===0?`<ellipse rx="${r}" ry="${r*FL}" fill="#061320" opacity=".56"/>`:""}</g>`};
  // level 2: fields that turn golden, ships with a green tank
  const PATCH='<path d="M-46-22Q-45-32-34-33L36-37Q46-37 47-27L50 18Q50 28 40 29L-32 36Q-42 36-43 26Z"';
  function farms(){const e=g("farms");if(!S.mol){e.textContent=$Z(g("sail").textContent=$Z(g("sail").key=""));return}const L=crop(S,Z);if(!e.firstChild)e.innerHTML=$Z($D(L.map(f=>`<g transform="translate(${f.at[0]} ${f.at[1]})">${$D(PATCH)} fill="#a98d5c" stroke="#5c4a2c" stroke-width="5"/><path d="M-38-15L42-19M-36 1L45-3M-35 17L45 13" stroke="#7a6238" stroke-width="6" fill="none"/><g class="ripe">${$D(PATCH)} fill="#f3b52a" stroke="#6d5410" stroke-width="5"/><path d="M-38-15L42-19M-36 1L45-3M-35 17L45 13" stroke="#ffdf7a" stroke-width="7" stroke-dasharray="5 7" fill="none"/></g></g>`).join("")));
    [...e.children].forEach((q,i)=>q.lastChild.style.opacity=L[i].gold.toFixed(2));
    const P=ports(S).map(o=>o.way),key=P.map(p=>p[0]).join("|"),q=g("sail");if(q.key===key)return;q.key=key;q.innerHTML=$Z($D(P.map(l=>{const n=l.length,[x,y]=l[1],T=l.reduce((a,b,i)=>i?a+Math.hypot(b[0]-l[i-1][0],b[1]-l[i-1][1]):0,0)/26,left=l[n-1][0]<l[0][0];return`<g ${still?`transform="translate(${x} ${y})"`:""}><g transform="scale(${left?-1.1:1.1} 1.1)"><path d="M-62-2H64Q56 25 42 28H-44Q-58 22-62-2Z" fill="#a8232c" stroke="#0a1824" stroke-width="6"/><path d="M-60-1H62L59 8H-58Z" fill="#f4f7f8"/><path d="M-50-4V-36H-26V-4Z" fill="#f4f7f8" stroke="#0a1824" stroke-width="5"/><rect x="-17" y="-32" width="60" height="28" rx="14" fill="#2fa866" stroke="#0a1824" stroke-width="6"/></g>${still?"":`<animateMotion dur="${T.toFixed(0)}s" repeatCount="indefinite" path="M${l.map(a=>a.join(" ")).join("L")}"/>`}</g>`}).join("")))}
  const label=(c,x,y,s)=>`<svg x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${col(c)}" style="color:${col(c)}">${$D(WHO[style(c)].shape)}</svg>`;
  function tint(part=1){                                                   // the colours of the leaders; part: how far a new colour has flowed in from its town
    g("tint").innerHTML=$Z($D(REGION.map((q,r)=>{const L=leader(S,r),B=old?old[r]:L,f=(c,o,clip)=>c<0?"":`<path d="${q.d}" fill="url(#${id}${style(c)})" opacity="${o}" ${clip}/>`,a=x=>.3+.5*x.share;
      if(B.c===L.c||part>=1)return f(L.c,a(L),"");const R0=Math.max(...q.d.match(/\d+ \d+/g).map(s=>{const[x,y]=s.split(" ").map(Number);return Math.hypot(x-q.at[0],y-q.at[1])}));
      return `${$D(f(B.c,a(B),""))}<clipPath id="${id}c${r}"><circle cx="${q.at[0]}" cy="${q.at[1]}" r="${R0*part}"/></clipPath>${$D(f(L.c,a(L),`clip-path="url(#${id}c${r})"`))}`}).join("")))}
  const wire=(l,c,o=1,dash="",way=0)=>`<path d="${LINE[l]}" stroke="#04121c" stroke-width="26" opacity="${.55*o}"/><path d="${LINE[l]}" stroke="${col(c)}" stroke-width="12" opacity="${o}" ${dash?`stroke-dasharray="${dash}"`:""}/>${way?`<path class="run ${way<0?"b":""}" d="${LINE[l]}" stroke="#fffbe0" stroke-width="13"/>`:""}`;
  function rings(h){g("rings").innerHTML=$Z($D(REGION.map((q,r)=>{let a=0;const seg=(x,color,w)=>{if(x<.004)return"";const s=`<circle r="${RING-(w-26)/2+(w-26)/2}" fill="none" stroke="${color}" stroke-width="${w}" pathLength="1" stroke-dasharray="${Math.max(0,x-.006)} 2" stroke-dashoffset="${-a-.003}"/>`;a+=x;return s};
      const t=townAge(S.y),z=townSize(r,S.y),n=Math.round(3+z*5),town=Array.from({length:n},(_,i)=>{const x=((i*53)%100-50)*1.05*z,y=((i*37)%64-32)*z,w=20*z,hh=(16+((i*29)%20)+t*5)*z;return[y,`<path d="M${x-w} ${y}v${-hh}l${w}-${w*.8} ${w} ${w*.8}v${hh}z" fill="${["#c96f4a","#b9563c","#d9c6a0","#e3e0d4","#dfeaea"][t]}" stroke="#2a1a12" stroke-width="4"/>`]}).sort((p,q)=>p[0]-q[0]).map(p=>p[1]).join("");
      const segs=[0,1,2,3].map(c=>seg(h[c][r],col(c),c===me?36:26)).join("")+seg(Math.max(0,1-h.reduce((s,x)=>s+x[r],0)),FREE,20);
      return`<g transform="translate(${q.at[0]} ${q.at[1]})"><ellipse rx="${RING+20}" ry="${(RING+20)*FL}" cy="12" fill="#04121c" opacity=".5"/><ellipse rx="${RING+16}" ry="${(RING+16)*FL}" fill="#0b1c2a"/><g transform="scale(1 ${FL}) rotate(-90)">${$D(segs)}</g><ellipse rx="${RING-15}" ry="${(RING-15)*FL}" fill="#7d8a5c"/>${$D(town)}</g>`}).join("")))}
  function pieces(){g("wires").innerHTML=$Z(S.lines.map((l,i)=>wire(l.l,l.c,1,"",still?0:flow[i])).join("")+S.works.filter(w=>w.what==="line").map(w=>wire(w.l,w.c,.85,"34 26")).join(""));
    const out=[...Z.plants.filter(a=>!Z.works.some(w=>w.old&&w.w.over===a.p.id)).map(a=>[a.at[1],coin(a.at,a.p.k,a.p.c,{gray:R.aged(S,a.p),...(isWork(a.p.k)?{on:running(S,a.p),src:a.p.src||""}:{})})]),...Z.works.map(a=>[a.at[1],coin(a.at,a.w.k,a.w.c,{op:.92,dash:1,ring:Math.max(.04,Math.min(1,(S.y-a.w.y0)/Math.max(1,a.w.ready-a.w.y0)))})])];g("set").innerHTML=$Z($D(out.sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join("")));
    const plan=[];S.co.forEach((o,c)=>{for(const[i,q]of[...(c!==me&&o.plan?[o.plan]:[]),...(c===me?o.queue||[]:[])].entries()){if(q.l!==undefined&&q.k===undefined){const[x,y]=along(q.l,.5);plan.push(wire(q.l,c,.55,"14 30")+label(c,x,y,80))}else{const[x,y]=beside(Z.want({c,...q}),c,i);plan.push(`<g transform="translate(${x} ${y})"><ellipse rx="54" ry="${54*FL}" fill="#0d2234" stroke="${col(c)}" stroke-width="9" stroke-dasharray="20 13"/>${$D(label(c,0,0,60))}</g>`)}}});g("plans").innerHTML=$Z($D(plan.join("")))}
  function ghost(){const o=ghosted,q=g("ghost");q.innerHTML="";if(!o||!S)return;q.innerHTML=$Z(`<g class="soft">${o.l!==undefined&&o.k===undefined?$D(wire(o.l,o.c,.95,"44 24")):$D(coin(Z.want(o),o.k,o.c,{op:.95,ring:1,r:BASE*1.12,src:source(S,o)||""}))}</g>`)}
  function marks(){const m=marked,on=m&&m.regions?m.regions.filter(q=>!q.off).map(q=>q.r):[],f=A.focus();g("veil").innerHTML=$Z($D(m&&m.regions?REGION.map((q,r)=>on.includes(r)?"":`<path d="${q.d}" fill="#071826" fill-rule="evenodd" opacity=".62"/>`).join(""):""));g("rim").innerHTML=$Z($D([...new Set([...on,...(f===null?[]:[f])])].map(r=>`<path d="${REGION[r].d}"/>`).join("")));
    g("rings").querySelectorAll(":scope>g").forEach((q,r)=>q.setAttribute("opacity",m&&m.regions&&!on.includes(r)?.4:1));if(S&&m&&m.lines)g("wires").insertAdjacentHTML("beforeend",$Z(m.lines.map(l=>`<path d="${LINE[l]}" stroke="#fff" stroke-width="14" stroke-dasharray="40 26" class="soft"/>`).join("")))}
  function lamps(){dim.setAttribute("opacity",.66*nightly);g("sea").setAttribute("fill",cold>.3?"#123f52":"#0f3a4d");g("land").setAttribute("fill",cold>.02?"#e6ebea":"#cfc7a3");let q=svg.querySelector(".glow");if(!q){TOP.insertAdjacentHTML("afterbegin",$Z(`<radialGradient id="${id}g"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset=".45" stop-color="#ffb347" stop-opacity=".35"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient><g class="glow"></g>`));q=svg.querySelector(".glow")}
    q.innerHTML=$Z($D(!nightly||!S?"":REGION.map((a,r)=>`<circle cx="${a.at[0]}" cy="${a.at[1]}" r="${260+170*townSize(r,S.y)}" fill="url(#${id}g)" opacity="${(nightly*(1-(dark[r]||0))*Math.min(1,.35+(S.y-1850)/150)).toFixed(3)}"/>`).join("")))}
  const from=()=>S?S.h.map(h=>h.slice()):null;let h0=null;
  const B={set(T,{quiet=false}={}){const move=!quiet&&!still&&S&&!document.hidden;h0=move?from():null;old=move?REGION.map((_,r)=>leader(S,r)):null;S=T;Z=seat.set(S);A.on=yards(S,Z);flow=flows(S);A.names();farms();cancelAnimationFrame(raf);
      pieces();ghost();if(!move){old=null;busy=false;tint();rings(S.h);marks();lamps();return}
      const t0=performance.now(),fresh=old.some((a,r)=>a.c!==leader(S,r).c);busy=true;const step=t=>{const x=Math.max(0,Math.min(1,(t-t0)/900)),e=ease(x);if(fresh||x>=1)tint(e);rings(S.h.map((h,c)=>h.map((v,r)=>h0[c][r]+(v-h0[c][r])*e)));marks();if(x<1)raf=requestAnimationFrame(step);else{busy=false;old=null}};tint(0);step(t0);lamps()},
    go(r,o){A.go(r,o);marks()},mark(m){marked=m;A.mark(m);if(S){pieces();ghost()}marks()},ghost(o){ghosted=o;ghost()},night(x,o={}){nightly=x;if(o.dark)dark=o.dark;lamps()},weather({cold:q}={}){if(q!==undefined){cold=q;lamps()}},
    fx(n,o={}){A.fx(n,{...o,S})},xy:r=>A.xy(r),get busy(){return busy||A.busy()},stop(){cancelAnimationFrame(raf);A.stop()},flat:true};
  return B}
/* made by a program from /assets/js/game/one/flat.js, sha256 0fab6d2e98ae0f93 */
