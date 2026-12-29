// A CAD design taken apart while the page scrolls: a sequence of studio pictures on a canvas; the parts get their names at the end.
// site.js writes the section with its last picture and the names; this script adds the movement and sets the names beside their parts.
// With reduced motion, data saver, a slow line or a browser without AVIF the last picture stands still, with the same names.
// Pictures: assets/apart/<design>/<step>-<width>.avif, 2000 pixels wide, 1200 for phones; the two ends also 2880.
const NS="http://www.w3.org/2000/svg";
const clamp=(v,a,b)=>v<a?a:v>b?b:v,part=(p,a,b)=>clamp((p-a)/(b-a),0,1),soft=t=>t*t*(3-2*t);

// can this browser show AVIF? (a picture of 2 by 2 pixels)
const avif=()=>new Promise(r=>{const i=new Image();i.onload=()=>r(i.width===2);i.onerror=()=>r(false);i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAJQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAALW1kYXQSAAoIGAA2iAhoNCAyFxxHh4Xd0000wsAAAJA1jjx2WQOsIJag"});

// #viewer follows the sequence. A direct link scrolls past it, sometimes
// after load. Exclude the strip left under the fixed header at that anchor.
export function watchFrames(root,load,win=window){
  const direct=win.location.hash==="#viewer";
  const inset=direct?Math.ceil(parseFloat(win.getComputedStyle(root.ownerDocument.documentElement).scrollPaddingTop)||0)+24:0;
  let timer;
  function observe(){
    win.clearTimeout(timer);
    win.removeEventListener("scroll",settle);
    const rootMargin=direct?`-${inset}px 0px 900px 0px`:"900px";
    new win.IntersectionObserver((entries,observer)=>{
      if(entries[entries.length-1].isIntersecting){observer.disconnect();load()}
    },{rootMargin}).observe(root);
  }
  function settle(){
    win.clearTimeout(timer);
    if(root.getBoundingClientRect().bottom<=inset)return observe();
    // History restoration can leave the visitor inside the sequence instead.
    timer=win.setTimeout(observe,500);
  }
  if(!direct)return observe();
  win.addEventListener("scroll",settle,{passive:true});
  settle();
}

export async function mountApart(root,id,d){
  if(!root||!d)return;
  const inn=root.querySelector(".ap-in"),hd=root.querySelector(".ap-hd"),box=root.querySelector(".ap-l"),still=root.querySelector(".ap-still"),ratio=d.w/d.h,n=d.n;
  const svg=document.createElementNS(NS,"svg");svg.setAttribute("aria-hidden","true");box.prepend(svg);
  const labs=[...box.querySelectorAll("li")].map((li,i)=>({li,s:d.lab[i][3],x:d.lab[i][4],y:d.lab[i][5]}));
  const line=navigator.connection,calm=matchMedia("(prefers-reduced-motion:reduce)").matches||!("IntersectionObserver" in window)||!!line&&(line.saveData||/2g|3g/.test(line.effectiveType||""))||!await avif();
  let geo=null;

  /* ---------- names: one row above and one below the parts, pushed apart until none touches another ---------- */
  function names(){const {pw,ph}=geo;svg.textContent="";const gap=geo.pw<1100?12:22,m=10;
    for(const l of labs){l.li.style.left=l.li.style.top="0";l.w=Math.ceil(l.li.getBoundingClientRect().width);l.h=l.li.offsetHeight}
    for(const s of ["up","down"]){const L=labs.filter(l=>l.s===s).sort((a,b)=>a.x-b.x),n=L.length;if(!n)continue;
      // least movement from the parts: groups of touching names move as one
      const G=L.map(l=>({a:[l],c:l.x*pw,w:l.w}));for(let i=1;i<G.length;){const p=G[i-1],q=G[i];if(p.c+p.w/2+gap>q.c-q.w/2){const w=p.w+gap+q.w,at=(p.a.length*(p.c+(w-p.w)/2)+q.a.length*(q.c-(w-q.w)/2))/(p.a.length+q.a.length);G.splice(i-1,2,{a:[...p.a,...q.a],c:at,w});i=Math.max(1,i-1)}else i++;for(const g of G)g.c=clamp(g.c,g.w/2+m,Math.max(g.w/2+m,pw-g.w/2-m))}
      for(const g of G){let x=g.c-g.w/2;for(const l of g.a){l.c=x+l.w/2;x+=l.w+gap}}
      const tall=Math.max(...L.map(l=>l.h)),row=s==="up"?Math.max(2,Math.max(ph*.125,d.top*ph-58)-tall):Math.min(ph-tall-2,Math.min(ph*.885,d.bot*ph+52));
      if(s==="down")geo.low=row;
      for(const l of L){const up=s==="up",ax=l.x*pw,ay=l.y*ph,top=up?row+tall-l.h:row,e=up?row+tall+5:row-5,k=up?Math.min(e+12,ay-5):Math.max(e-12,ay+5);
        l.li.style.left=(l.c-l.w/2).toFixed(1)+"px";l.li.style.top=top.toFixed(1)+"px";
        const p=document.createElementNS(NS,"path"),c=document.createElementNS(NS,"circle");p.setAttribute("d",`M${l.c.toFixed(1)} ${e.toFixed(1)}V${k.toFixed(1)}L${ax.toFixed(1)} ${ay.toFixed(1)}`);c.setAttribute("cx",ax.toFixed(1));c.setAttribute("cy",ay.toFixed(1));c.setAttribute("r","3.4");svg.append(p,c)}}}
  function size(pw,ph){box.style.width=pw+"px";box.style.height=ph+"px";svg.setAttribute("viewBox",`0 0 ${pw} ${ph}`);svg.setAttribute("width",pw);svg.setAttribute("height",ph)}

  if(calm){root.classList.add("calm","on");const go=()=>{const r=still.getBoundingClientRect();if(!r.width)return;geo={pw:r.width,ph:r.width/ratio};size(geo.pw,geo.ph);names()};new ResizeObserver(go).observe(still);go();return}

  /* ---------- picture: as wide as the window; on narrow windows larger than the window and moved sideways ---------- */
  const cv=document.createElement("canvas"),ctx=cv.getContext("2d"),pics=new Array(n),big={},strip=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c.getContext("2d",{alpha:false})},wide=strip(48,1),high=strip(1,48);cv.setAttribute("aria-hidden","true");inn.prepend(cv);
  // a trace of grain, about one step of brightness, hides the steps in the soft shades of the backdrop
  const grain=(()=>{const c=strip(160,160),q=c.createImageData(160,160);for(let i=0;i<q.data.length;i+=4){const r=Math.random();q.data[i]=q.data[i+1]=q.data[i+2]=r<.5?0:255;q.data[i+3]=Math.random()*2.4}const t=document.createElement("canvas");t.width=t.height=160;t.getContext("2d").putImageData(q,0,0);return ctx.createPattern(t,"repeat")})();
  root.classList.add("run");
  let cur=0,raf=0,last=-1,then=0;
  function place(){const W=inn.clientWidth,H=inn.clientHeight;if(!W||!H)return;const k=Math.min(2,window.devicePixelRatio||1),top=parseFloat(getComputedStyle(root).getPropertyValue("--hdr"))||0,free=H-top;
    const pw=W<900&&H>W?Math.max(W,Math.min(free*.66,560)*ratio):Math.min(W,free*ratio),ph=pw/ratio;geo={W,H,k,pw,ph,y:top+(free-ph)/2,z:Math.min(1,Math.max(W/pw,W*.92/(d.shut*pw)))};
    const cw=Math.round(W*k),ch=Math.round(H*k);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
    root.classList.toggle("tiny",ph<430);size(pw,ph);names();geo.hb=hd.offsetTop+hd.offsetHeight;last=-1}
  // white text needs a dark ground: on a dark backdrop the light goes down behind the heading, later behind the lower names (full from edge to y1, gone at y2)
  const dark=root.classList.contains("dk"),dim=(a,edge,y1,y2)=>{const {H,k}=geo,g=ctx.createLinearGradient(0,y1*k,0,y2*k);for(const [t,f] of [[0,1],[.25,.84],[.5,.5],[.75,.16],[1,0]])g.addColorStop(t,`rgb(${[139,99,68].map(v=>Math.round(255-v*a*f))})`);
    ctx.globalCompositeOperation="multiply";ctx.fillStyle=g;ctx.fillRect(0,Math.min(edge,y2)*k,cv.width,Math.abs(y2-edge)*k);ctx.globalCompositeOperation="source-over"};
  const near=i=>{for(let k=0;k<n;k++){if(pics[i-k])return i-k;if(pics[i+k])return i+k}return -1};
  function draw(p){if(!geo)return;const q=part(p,.05,.6),i=near(Math.round((soft(q)+q)/2*(n-1)));
    const {W,H,k}=geo,z=geo.pw>W+1?geo.z+(1-geo.z)*soft(part(p,.08,.55)):1,pw=geo.pw*z,ph=geo.ph*z,y=geo.y+(geo.ph-ph)/2,over=pw-W,
      x=over>1?-over*(p<.6?.5-.5*soft(part(p,.2,.6)):soft(part(p,.68,.98))):-over/2;
    box.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;root.classList.toggle("on",p>.6);const seen=1-part(p,.26,.42),lit=dark?part(p,.5,.64):0;hd.style.opacity=seen.toFixed(3);
    if(i<0)return;const im=(i===0||i===n-1)&&big[i]||pics[i],key=[i,im===pics[i],x,z,dark&&seen,lit].join();if(key===last)return;last=key;
    const iw=im.naturalWidth,ih=im.naturalHeight,X=x*k,Y=y*k,w=pw*k,h=ph*k,CW=W*k,CH=H*k;ctx.imageSmoothingQuality="high";
    // the backdrop goes on beyond the picture: colours of its outer rows and columns, drawn out through a tiny canvas, so that no grain is drawn out with them
    const row=(sy,y0,y1)=>{wide.drawImage(im,0,sy,iw,3,0,0,48,1);ctx.drawImage(wide.canvas,X,y0,w,y1-y0)},col=(sx,x0,x1)=>{high.drawImage(cv,Math.round(sx),0,3,CH,0,0,1,48);ctx.drawImage(high.canvas,x0,0,x1-x0,CH)};
    if(Y>0)row(0,0,Y+1);if(Y+h<CH)row(ih-3,Y+h-1,CH);
    ctx.drawImage(im,X,Y,w,h);
    if(X>0){col(X+1,0,X+1);col(X+w-5,X+w-1,CW)}
    if(dark&&seen)dim(.62*seen,0,geo.hb,geo.hb+Math.min(260,H*.3));
    if(lit&&geo.low)dim(.55*lit,H,geo.y+geo.low-14,geo.y+geo.low-14-geo.ph*.34);
    ctx.fillStyle=grain;ctx.fillRect(0,0,CW,CH)}
  const where=()=>{const r=root.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-inn.clientHeight),0,1)};
  function tick(now){raf=0;const to=where(),dt=then?Math.min(60,now-then):16;then=now;cur+=(to-cur)*(1-Math.exp(-dt/75));if(Math.abs(to-cur)<.0005)cur=to;draw(cur);if(cur!==to)raf=requestAnimationFrame(tick);else then=0}
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};

  /* ---------- loading: both ends, then every fourth, every second, all; phones stop at every second ---------- */
  function load(){const pw=geo&&geo.W*geo.k<=1250?1200:2000,file=x=>`assets/apart/${id}/${/\d/.test(x)?x+"-"+pw:x+"-2880"}.avif`,one=(x,done)=>{const im=new Image();im.decoding="async";im.onload=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>done(im))};im.onerror=()=>done(null);im.src=file(x)};
    const step=geo&&geo.W<900?2:1,order=[0,n-1];for(let g=8;g>=step;g/=2)for(let i=0;i<n;i+=g)if(!order.includes(i))order.push(i);
    let busy=0;const next=()=>{while(busy<5&&order.length){const i=order.shift();busy++;one(String(i).padStart(2,"0"),im=>{busy--;if(im){pics[i]=im;kick()}next()})}
      if(!busy&&!order.length&&geo&&geo.W*geo.k>2100)for(const [i,x] of [[0,"start"],[n-1,"end"]])if(!big[i])one(x,im=>{if(im){big[i]=im;kick()}})};next()}
  place();cur=where();draw(cur);new ResizeObserver(()=>{place();kick()}).observe(inn);addEventListener("scroll",kick,{passive:true});
  const start=()=>watchFrames(root,load);
  document.readyState==="complete"?start():addEventListener("load",start,{once:true})}
