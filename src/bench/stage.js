// Stage of the process bench: the studio picture of a unit, with its streams moving through it.
// Molecules enter, react and leave at the molar rates of the calculation, on one scale per picture ("one molecule drawn stands for x mol").
// The numbers come from units.js (the `stage` part of a result); this file only draws. Text goes in with textContent only.
import {SCENES} from "./scenes.js";
import {sg} from "./fmt.js";

const DIR="assets/img/bench/",PHONE="(max-width:720px)",TAU=2*Math.PI;
const VIEWS=16,CELL=.3,KINDS=["h2","o2","h2o","co2","co","n2","nh3","ch3oh","hp","o"];   // rows of the sheet molecules.webp; one cell in scene units
const SPEED={e:1.7,hp:.5};                                                                // scene units per second, all others 0.8
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};

/* ---------- the scale: 1, 2 or 5 times a power of ten, so that the largest stream shows about four molecules per second ---------- */
function pick(n,cur){if(!(n>0))return cur||1;if(cur&&n/cur>=1.6&&n/cur<=7)return cur;
  const p=10**Math.floor(Math.log10(n/3.6));let best=p,d=9;for(const m of [1,2,5,10]){const q=Math.abs(Math.log(n/(m*p)/3.6));if(q<d){d=q;best=m*p}}return +best.toPrecision(1)}
const molText=x=>x>=1000?`${sg(x/1000,1)} kmol`:x>=.01?`${sg(x,1)} mol`:x>=1e-5?`${sg(x*1e3,1)} mmol`:`${sg(x*1e6,1)} µmol`;

/* ---------- streams of one unit ---------- */
class Streams{
  constructor(id){this.sc=SCENES[id];this.k=this.sc.k||1;this.parts=[];this.wait=[];this.acc={};this.mem={};this.flash=[];this.t=0;this.scale=0;this.spec=null;
    this.go=(path,kind,delay=0,to)=>{if(this.sc.paths[path])this.wait.push({path,kind,to,t:this.t+delay})}}
  set(spec){this.spec=spec;this.scale=pick(spec.top,this.scale)}
  add(path,kind,to){const q=this.sc.paths[path];this.parts.push({path,q,kind,to,u:0,v:(SPEED[kind]||.8)*this.k/q.L,o:Math.random()*2-1,a:Math.random()*1.1-.55,f:Math.random()*VIEWS,w:(Math.random()<.5?-1:1)*(4+4*Math.random())})}
  step(dt){const {spec,scale}=this;if(!spec)return;this.t+=dt;
    for(const [path,kind,rate] of spec.src){const key=path+kind;let a=(this.acc[key]??=Math.random())+Math.max(0,rate||0)/scale*dt;
      while(a>=1){a-=1;this.go(path,kind,Math.random()*.3*Math.min(1,scale/rate))}this.acc[key]=a}                             // exact count, slightly uneven spacing
    for(let i=this.wait.length;i--;)if(this.wait[i].t<=this.t){const w=this.wait[i];this.wait.splice(i,1);this.add(w.path,w.kind,w.to)}
    for(let i=this.parts.length;i--;){const m=this.parts[i];m.u+=m.v*dt;m.f+=m.w*dt;if(m.to&&m.u>.5){m.kind=m.to;m.to=null;this.flash.push({q:m.q,u:m.u,t:this.t})}
      if(m.u>=1){this.parts.splice(i,1);const E=spec.end;if(E[m.path]&&E[m.path](m.kind,this.go,this.mem))this.flash.push({q:m.q,u:.995,t:this.t})}}
    this.flash=this.flash.filter(f=>this.t-f.t<.45)}
  warm(){for(let i=0;i<170;i++)this.step(.08);this.flash=[]}
}

/* ---------- small pictures drawn once ---------- */
function dotSprite(stops){const c=document.createElement("canvas");c.width=c.height=48;const x=c.getContext("2d"),g=x.createRadialGradient(24,24,0,24,24,24);for(const [p,k] of stops)g.addColorStop(p,k);x.fillStyle=g;x.fillRect(0,0,48,48);return c}
// smooth noise in one dimension
const hash=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const noise=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return (hash(i)*(1-u)+hash(i+1)*u)*2-1};

export function makeStage({reduce=false}={}){
  const root=el("div","b-stage"),pic=el("div","b-pic"),cv=el("canvas"),tags=el("div","b-tags"),txt=el("div","b-txt"),ctx=cv.getContext("2d");
  const bar=el("div","b-bar"),play=el("button","b-play"),leg=el("p","b-leg"),acts=el("div","b-acts");
  cv.setAttribute("aria-hidden","true");tags.setAttribute("aria-hidden","true");play.type="button";
  pic.append(cv,tags);root.append(pic,txt);bar.append(play,leg,acts);
  let sheet=null,rotor=null,dot=null,glow=null;
  let id="",sc=null,box=null,st=null,on=null,still=reduce,seen=false,raf=0,last=0,geo=null,ready=false,rows=[],angle=0,skip=0;

  const icon=()=>{play.setAttribute("aria-label",still?"Play the animation":"Pause the animation");play.title=still?"Play":"Pause";
    play.innerHTML=`<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="${still?"M4 2.2v11.6L13.5 8z":"M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"}"/></svg>`};
  play.addEventListener("click",()=>{still=!still;icon();kick()});icon();

  const load=src=>{const i=new Image();i.decoding="async";i.src=src;return i};
  function sprites(){if(sheet)return;sheet=load(DIR+"molecules.webp");sheet.onload=()=>{if(still)draw()};
    dot=dotSprite([[0,"rgba(255,255,255,1)"],[.24,"rgba(255,246,190,1)"],[.42,"rgba(255,206,70,.75)"],[1,"rgba(255,170,30,0)"]]);
    glow=dotSprite([[0,"rgba(255,255,255,.95)"],[.35,"rgba(255,255,255,.4)"],[1,"rgba(255,255,255,0)"]])}

  /* ---------- picture of a unit ---------- */
  function picture(name,alt,c){const p=document.createElement("picture"),i=document.createElement("img"),f=DIR+name;
    for(const o of [{type:"image/avif",media:PHONE,srcset:`${f}-m.avif`},{media:PHONE,srcset:`${f}-m.webp`},{type:"image/avif",sizes:"(max-width:1160px) 143vw, 1280px",srcset:`${f}-s.avif 1280w, ${f}.avif 2560w`}])
      p.append(Object.assign(document.createElement("source"),o));
    i.alt=alt;i.decoding="async";i.draggable=false;if(c)p.className=c;p.append(i);i.src=`${f}-s.webp`;return p}
  function show(scene,alt){if(scene===id)return;id=scene;sc=SCENES[scene];sprites();if(sc.rot&&sc.rot.length&&!rotor){rotor=load(DIR+"rotor.webp");rotor.onload=()=>{if(still)draw()}}
    st=new Streams(scene);ready=false;const old=box;box=el("div","b-sc");box.append(picture(scene+(sc.off?"-off":""),alt));on=null;
    if(sc.off){on=picture(scene,"","on");box.append(on)}
    root.style.setProperty("--k",sc.bg);root.style.setProperty("--x0",sc.win[0]);root.style.setProperty("--xw",+(sc.win[1]-sc.win[0]).toFixed(4));
    pic.insertBefore(box,cv);tags.textContent="";rows=[];tags.classList.remove("in");ctx.clearRect(0,0,cv.width,cv.height);
    const mine=box,done=()=>{if(box!==mine)return;ready=true;mine.classList.add("in");tags.classList.add("in");if(old)setTimeout(()=>old.remove(),reduce?0:420);place();kick()};
    if(!old)mine.classList.add("in");
    const wait=[...mine.querySelectorAll("img")].map(i=>i.decode?i.decode().catch(()=>{}):null);Promise.race([Promise.all(wait),new Promise(r=>setTimeout(r,2500))]).then(done)}

  /* ---------- geometry in device pixels ---------- */
  function place(){if(!box||!box.isConnected)return;const r=pic.getBoundingClientRect(),g=box.getBoundingClientRect();if(!r.width||!g.width)return;
    const d=Math.min(2,window.devicePixelRatio||1),W=g.width*d,H=g.height*d,ox=(g.left-r.left)*d,oy=(g.top-r.top)*d,vw=Math.round(r.width*d),vh=Math.round(r.height*d);
    if(cv.width!==vw||cv.height!==vh){cv.width=vw;cv.height=vh}
    geo={d,W,H,ox,oy,vw,vh,id};
    for(const n in sc.paths){const q=sc.paths[n];q.X=q.p.map(p=>p[0]*W+ox);q.Y=q.p.map(p=>p[1]*H+oy);q.S=q.p.map(p=>p[2]*W);q.U=q.p.map(p=>p[3]);q.N=normals(q);
      if(q.pipe){const [a,b,rr]=q.pipe;q.hi=[-.62,.7].map(f=>{const P=new Path2D();let first=true;
        for(let i=0;i<=72;i++){const [x,y,s,nx,ny]=at(q,a+(b-a)*i/72),k=f*rr*s;first?P.moveTo(x+nx*k,y+ny*k):P.lineTo(x+nx*k,y+ny*k);first=false}return P});q.hw=Math.max(1,rr*.1*q.S[0])}}
    label()}
  // across the path at each of its points; stays on the same side through a bend and points down in the longest level part
  function normals(q){const n=q.X.length-1,N=[];let l=0;for(let i=0;i<n;i++){const dx=q.X[i+1]-q.X[i],dy=q.Y[i+1]-q.Y[i],L=Math.hypot(dx,dy)||1;N.push([-dy/L,dx/L,Math.abs(dx)]);if(N[i][2]>N[l][2])l=i}
    const turn=v=>{v[0]*=-1;v[1]*=-1},follow=(v,w)=>{if(v[0]*w[0]+v[1]*w[1]<0)turn(v)};if(N[l][1]<0)turn(N[l]);
    for(let i=l+1;i<n;i++)follow(N[i],N[i-1]);for(let i=l-1;i>=0;i--)follow(N[i],N[i+1]);
    return q.X.map((_,i)=>{const v=N[Math.max(0,i-1)],w=N[Math.min(n-1,i)],x=v[0]+w[0],y=v[1]+w[1],L=Math.hypot(x,y)||1;return [x/L,y/L]})}
  const out=[0,0,0,0,0];
  function at(q,u){const U=q.U,n=U.length;let i=1;while(i<n-1&&U[i]<u)i++;const f=clamp((u-U[i-1])/(U[i]-U[i-1]||1),0,1),x0=q.X[i-1],y0=q.Y[i-1],dx=q.X[i]-x0,dy=q.Y[i]-y0;
    out[0]=x0+dx*f;out[1]=y0+dy*f;out[2]=q.S[i-1]+(q.S[i]-q.S[i-1])*f;const v=q.N[i-1],w=q.N[i],nx=v[0]+(w[0]-v[0])*f,ny=v[1]+(w[1]-v[1])*f,L=Math.hypot(nx,ny)||1;out[3]=nx/L;out[4]=ny/L;return out}
  const fade=(q,u)=>{let a=Math.min(1,u/.035,(1-u)/.035);for(const [b,e] of q.hid)if(u>b-.02&&u<e+.02)a=Math.min(a,u<b?(b-u)/.02:u>e?(u-e)/.02:0);return a<0?0:a};

  /* ---------- labels: at the outer end of each stream, or at a mark of the scene ---------- */
  function build(list){tags.textContent="";rows=list.map(([where,side,items])=>{const t=el("div","b-tag "+side),vals=items.map(([k,n,v,u])=>{const r=el("div","r");
      if(k==="e")r.append(el("i","e"));else if(k){const i=el("i","mo");i.style.setProperty("--m",KINDS.indexOf(k)/(KINDS.length-1));r.append(i)}
      const nm=el("span","n",n),b=el("b",null,v),s=el("small",null,u?" "+u:"");b.append(s);r.append(nm,b);t.append(r);return {nm,b,s}});tags.append(t);return {where,side,t,vals}})}
  function text(list){const key=list.map(l=>l[0]+l[2].map(i=>i[0]).join()).join("|");if(tags._key!==id+key||!rows.length){build(list);tags._key=id+key}
    list.forEach((l,i)=>l[2].forEach(([,n,v,u],j)=>{const q=rows[i].vals[j];q.nm.textContent=n;q.b.firstChild.nodeValue=v;q.s.textContent=u?" "+u:""}))}
  // name plates on the front of the base, turned with it
  function plates(){const L=sc.lines&&sc.lines.plate;if(!L)return;const {d}=geo,a=pt(L,0),b=pt(L,1),k=Math.atan2(b[1]-a[1],b[0]-a[0]);
    for(const r of rows)if(r.side==="p"){const p=pt(L,+r.where);r.t.style.left=(p[0]/d).toFixed(1)+"px";r.t.style.top=(p[1]/d).toFixed(1)+"px";r.t.style.transform=`translate(-50%,-50%) rotate(${k.toFixed(4)}rad)`}}
  function label(){if(!geo||geo.id!==id)return;plates();const {d,vw,W,H,ox,oy}=geo,pad=vw/d<560?8:14;
    for(const r of rows){const q=sc.paths[r.where],m=sc.marks[r.where];let x,y;
      if(q){const n=q.X.length-1,left=r.side[0]==="l",e=left?(q.X[0]<q.X[n]?0:n):(q.X[0]>q.X[n]?0:n);x=left?Math.max(q.X[e],pad*d):Math.min(q.X[e],vw-pad*d);
        let best=0,bd=1e9;for(let i=0;i<=60;i++){const p=at(q,i/60),k=Math.abs(p[0]-x);if(k<bd){bd=k;best=i/60}}const p=at(q,best);y=p[1]-((q.pipe?q.pipe[2]*1.2:.05)*p[2])-3*d}
      else if(m){x=m[0]*W+ox;y=m[1]*H+oy;const w=r.t.offsetWidth*d,o={c:.5,e:1,r:1}[r.side[0]]||0;x=clamp(x,pad*d+o*w,Math.max(pad*d+o*w,vw-pad*d-(1-o)*w))}else continue;   // the name stays inside the picture
      if("lrc".includes(r.side[0]))y=Math.max(y,r.t.offsetHeight*d+5*d);   // whole name below the upper edge
      r.t.style.left=(x/d).toFixed(1)+"px";r.t.style.top=(y/d).toFixed(1)+"px"}}

  /* ---------- drawing ---------- */
  const line=(P,w,c)=>{ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()};
  function bolt(P,w,a){if(a<=0)return;ctx.globalCompositeOperation="lighter";ctx.lineJoin=ctx.lineCap="round";ctx.globalAlpha=a;
    line(P,w*9,"rgba(120,60,255,.10)");line(P,w*5,"rgba(160,100,255,.20)");line(P,w*2.4,"rgba(205,165,255,.55)");ctx.globalCompositeOperation="source-over";line(P,w,"rgba(255,248,255,.98)");ctx.globalAlpha=1}
  const pt=(L,t)=>{const n=L.length-1,f=clamp(t,0,1)*n,i=Math.min(n-1,Math.floor(f)),k=f-i;return [(L[i][0]+(L[i+1][0]-L[i][0])*k)*geo.W+geo.ox,(L[i][1]+(L[i+1][1]-L[i][1])*k)*geo.H+geo.oy]};
  const FX={
    // arc that starts at the narrow end of the blades, is blown along them, grows and starts again
    "ga-flat":(t,g)=>{const T=1.5,L=sc.lines;for(let j=0;j<2;j++){const n=t/T+j*.5,cyc=Math.floor(n),f=n-cyc,p=.03+.86*f**1.15,a=pt(L.k1,p),b=pt(L.k2,p),gap=b[1]-a[1],P=[];
      for(let i=0;i<=26;i++){const w=i/26,e=4*w*(1-w),z=noise(w*7+cyc*13.7+t*2.2)*.09+noise(w*19+cyc*5.1-t*3.1)*.045;P.push([a[0]+(b[0]-a[0])*w+gap*(e*(.16+.5*f)+z*Math.min(1,e*2)),a[1]+(b[1]-a[1])*w+gap*.02*noise(w*11+t)*e])}
      bolt(P,geo.W*.0011*(1.25-.5*f)*(.75+.5*g),Math.min(1,f*9,(1-f)*5)*(.55+.45*g))}},
    // arc along the axis of the vortex
    "ga-gap":(t,g)=>{const [a,b]=[pt(sc.lines.axis,0),pt(sc.lines.axis,1)],P=[],A=geo.H*.021;for(let i=0;i<=44;i++){const w=i/44,e=Math.min(1,6*w*(1-w));P.push([a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w+A*e*(noise(w*6-t*2.6)+.55*noise(w*17+t*3.4))])}bolt(P,geo.W*.0014*(.75+.5*g),.6+.4*g)},
    // short filaments across the gap
    dbd:(t,g)=>{const N=Math.round(5+13*g),L=sc.lines;for(let j=0;j<N;j++){const n=t/.62+j/N,c=Math.floor(n),f=n-c,s=c*31+j*7.3,x=.04+.92*hash(s),th=hash(s+3.1)*TAU,co=Math.cos(th),P=[];
      for(let i=0;i<=5;i++){const w=.22+.78*i/5,k=pt(L.axis,x+.012*noise(s+i*2.3)),m=pt(L.wall,x);P.push([k[0]+geo.W*.0022*noise(s*1.7+i),k[1]+(m[1]-k[1])*w*co])}
      bolt(P,geo.W*.0007,Math.sin(Math.PI*f)*.85)}},
    // brighter patches carried along the hot zone
    mw:(t,g)=>{const q=sc.paths.hot;ctx.globalCompositeOperation="lighter";for(let j=0;j<4;j++){const f=(t*.55+j/4)%1,p=at(q,.2+.62*f),s=p[2];ctx.globalAlpha=Math.sin(Math.PI*f)*.26*g;ctx.drawImage(glow,p[0]-.22*s,p[1]-.1*s,.44*s,.2*s)}ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1}
  };
  function draw(){if(!sc||!st)return;if(!geo||geo.id!==id){place();if(!geo||geo.id!==id)return}   // not measured yet, for example while the panel is hidden
    const {W,H,ox,oy,vw,vh}=geo,t=st.t,g=st.spec?st.spec.glow??1:1;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,vw,vh);
    if(rotor&&rotor.complete&&rotor.naturalWidth)(sc.rot||[]).forEach((r,i)=>{const [x,y,ux,uy,vx,vy]=r,k=1/.98,X=[ux*W*k,uy*H*k],Y=[-vx*W*k,-vy*H*k],c=Math.cos(angle+i*.75),s=Math.sin(angle+i*.75);
      ctx.setTransform(X[0]*c+Y[0]*s,X[1]*c+Y[1]*s,-X[0]*s+Y[0]*c,-X[1]*s+Y[1]*c,x*W+ox,y*H+oy);ctx.drawImage(rotor,-1,-1,2,2)});
    ctx.setTransform(1,0,0,1,0,0);const fxn=FX[id];if(fxn&&(!st.spec||st.spec.lit!==false))fxn(t,g);
    if(sheet&&sheet.naturalWidth){const C=sheet.naturalWidth/VIEWS,cell=CELL*st.k**.8;
      for(const m of st.parts){const a=fade(m.q,m.u);if(a<.02)continue;const p=at(m.q,m.u),s=p[2],o=m.o*(m.q.j||.06)*st.k*s,x=p[0]+p[3]*o,y=p[1]+p[4]*o;ctx.globalAlpha=a;
        if(m.kind==="e"){const z=.17*s*st.k**.6;ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(dot,x-z/2,y-z/2,z,z);continue}
        const k=KINDS.indexOf(m.kind),z=cell*s*(m.kind==="hp"?.62:m.kind==="o"?.62:1),c=Math.cos(m.a),n=Math.sin(m.a),v=((Math.floor(m.f)%VIEWS)+VIEWS)%VIEWS;
        ctx.setTransform(c,n,-n,c,x,y);ctx.drawImage(sheet,v*C,k*C,C,C,-z/2,-z/2,z,z)}}
    ctx.setTransform(1,0,0,1,0,0);
    ctx.globalCompositeOperation="lighter";for(const f of st.flash){const p=at(f.q,Math.min(.99,f.u)),k=(t-f.t)/.45,z=(.16+.3*k)*p[2]*st.k**.6;ctx.globalAlpha=.55*(1-k);ctx.drawImage(glow,p[0]-z/2,p[1]-z/2,z,z)}ctx.globalCompositeOperation="source-over";
    ctx.lineCap="round";for(const n in sc.paths){const q=sc.paths[n];if(!q.hi)continue;ctx.lineWidth=q.hw;ctx.strokeStyle="#fff";ctx.globalAlpha=.34;ctx.stroke(q.hi[0]);ctx.globalAlpha=.13;ctx.stroke(q.hi[1])}   // reflections on the glass, over the molecules
    ctx.globalAlpha=1}
  function frame(now){raf=0;if(still||!seen||!ready||document.hidden||!root.isConnected){last=0;return}
    const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;st.step(dt);angle=(angle+(st.spec&&st.spec.spin||0)*dt)%(TAU*8);
    if(skip>0)skip--;else{const t0=performance.now();draw();if(performance.now()-t0>14)skip=1}                                                             // slow machine: every second picture
    raf=requestAnimationFrame(frame)}
  function kick(){if(!ready)return;if(still||!seen){draw();return}if(!raf){last=0;raf=requestAnimationFrame(frame)}}
  if("IntersectionObserver" in window)new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;kick()},{rootMargin:"60px"}).observe(pic);else seen=true;
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)kick()});
  new ResizeObserver(()=>{place();if(ready&&(still||!raf))draw()}).observe(pic);

  /* ---------- new inputs ---------- */
  function update(spec,alt){show(spec.scene,alt);const first=!st.spec;st.set(spec);if(first)st.warm();text(spec.tags);if(ready)label();
    if(on){on.style.opacity=(spec.lit===false?0:clamp(.3+.7*(spec.glow??1),0,1)).toFixed(3)}
    leg.textContent="";leg.append(el("b",null,`One molecule drawn stands for ${molText(st.scale)}.`)," "+(spec.note||"The numbers of molecules follow the molar flows; sizes and speeds are not to scale."));
    if(still||!raf)kick()}
  return {el:root,bar,txt,acts,update,preload:n=>{const s=SCENES[n];if(s&&n!==id)picture(n+(s.off?"-off":""),"")},peek:()=>st};
}
