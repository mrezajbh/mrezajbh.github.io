import{$D,$P}from"../i18n.js";// "One electron in a gas" on the page of the theory: a window of 5 micrometres in which electrons fly, bounce and pass their energy on, with the field in the hand of the reader.
// Every path and every hit is worked out with electron.js. Rules of the picture: time runs 400 billion times slower, molecules are drawn far too large and only those that are hit, an electron that leaves on one side comes back on the other.
import {gas,balance,per100,kelvin,field,Swarm,MIX,GAM} from "../../../../assets/js/theory/electron.js";
import {$,num,store,still,seen} from "./kit.js";

const HIGH=5e-6,SLOW=4e11,LONG=1.1,FLY=30,MOST=48;
export const COL=["#8c9aa5","#d28e05","#9b86f2","#16a88c","#e9605c"],NAMES=["دفعات، دورانات","الاهتزاز","الحالات المثارة","تفكيك الأكسجين","إلكترونات جديدة"],
  GASES={N2:"النيتروجين",air:"الهواء",O2:"الأكسجين"},LOW=1,TOP=600;
const lg=Math.log10,toTd=s=>+(10**(s/1000*lg(TOP/LOW))*LOW).toPrecision(3),toS=td=>Math.round(1000*lg(td/LOW)/lg(TOP/LOW));

// ---------- the three tasks. best: from the balance itself; near: how much of it is enough (a rule of the page)
export const TASKS=[
  {id:"swing",gas:"N2",title:"اجعل النيتروجين يهتز",ask:"أعطِ 98% على الأقل من الطاقة لاهتزاز النيتروجين.",of:r=>r.share[1],ok:x=>x>=.98,say:x=>`${$D(num(100*x,1))}% يذهب إلى الاهتزاز`},
  {id:"split",gas:"O2",title:"تفكيك الأكسجين",ask:"فكّك أكبر عدد تستطيعه من جزيئات الأكسجين بالطاقة نفسها.",of:(r,g)=>per100(g,r,3),ok:x=>x>=10.7,say:x=>`${$D(num(x,1))} جزيء مفكَّك لكل 100 إلكترون فولت`},
  {id:"break",gas:"air",title:"اخترق الهواء",ask:"جِد المجال الذي يُصنع عنده من الإلكترونات بقدر ما يُلتقط.",of:r=>r.caught>0?r.made/r.caught:r.made>0?1/0:0,ok:x=>x>.93&&x<1.075,say:x=>x<.01?"تكاد لا توجد إلكترونات جديدة":x>99?"إلكترونات جديدة أكثر بكثير من الملتقطة":`${$D(num(x,2))} إلكترون جديد لكل إلكترون يُلتقط`}];

// ---------- the picture
class View{
  constructor(cv,sw){this.cv=cv;this.c=cv.getContext("2d");this.sw=sw;this.now=0;this.E=[];this.hits=[];this.size();for(let i=0;i<FLY;i++)this.E.push(this.fresh(Math.random()*this.w,Math.random()*HIGH,2))}
  size(){const r=this.cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);this.W=Math.max(1,r.width);this.H=Math.max(1,r.height);this.cv.width=Math.round(this.W*d);this.cv.height=Math.round(this.H*d);this.c.setTransform(d,0,0,d,0,0);this.k=this.H/HIGH;this.w=this.W/this.k}
  fresh(x,z,mean){const v=new Float64Array(3);this.sw.aim(v,0,mean);return{x,z,v,wait:this.sw.wait(),way:[[x,z,this.now,mean]]}}
  hit(e){const s=this.sw,x=this.energy(e),k=s.strike(x);if(k<0)return true;
    const kind=s.kind(k),left=s.after(k,x);e.way.push([e.x,e.z,this.now,x]);this.hits.push({x:e.x,z:e.z,kind,push:k<s.B,t:this.now,a:Math.random()*Math.PI});
    if(!left)return false;s.aim(e.v,0,left);if(kind===4){const n=this.fresh(e.x,e.z,left);if(this.E.length<MOST)this.born.push(n)}return true}
  energy(e){return(e.v[0]**2+e.v[1]**2+e.v[2]**2)/(GAM*GAM)}
  // dt: seconds on the wall
  move(dt){
    this.now+=dt;const T=dt/SLOW,a=this.sw.a;this.born=[];
    this.E=this.E.filter(e=>{let t=T;for(;;){const f=Math.min(t,e.wait);e.x+=e.v[0]*f;e.z+=e.v[2]*f+a/2*f*f;e.v[2]+=a*f;e.wait-=f;t-=f;
        // out on one side, in on the other
        let far=false;if(e.x<0||e.x>this.w){e.x-=Math.floor(e.x/this.w)*this.w;far=true}if(e.z<0||e.z>HIGH){e.z-=Math.floor(e.z/HIGH)*HIGH;far=true}if(far)e.way.push(null,[e.x,e.z,this.now,0]);
        if(e.wait>0)break;e.wait=this.sw.wait();if(!this.hit(e))return false;if(t<=0)break}
      while(e.way.length>1&&(!e.way[0]||(e.way[1]?e.way[1][2]:e.way[0][2])<this.now-LONG))e.way.shift();return true});
    this.E.push(...this.born);while(this.E.length>MOST)this.E.shift();
    // where all are caught new ones come in from below, as if a light had freed them from the plate
    while(this.E.length<FLY-6)this.E.push(this.fresh(Math.random()*this.w,0,1));
    this.hits=this.hits.filter(h=>this.now-h.t<(h.kind>3?1.6:h.kind?LONG:.45))}
  draw(){
    const{c,W,H,k,now}=this,X=x=>x*k,Y=z=>H-z*k;c.globalCompositeOperation="source-over";c.clearRect(0,0,W,H);
    c.lineCap="round";c.globalCompositeOperation="lighter";
    for(const e of this.E){const L=e.way;for(let i=0;i<L.length;i++){const p=L[i];if(!p)continue;const q=i+1<L.length?L[i+1]:[e.x,e.z,now,this.energy(e)];if(!q)continue;const age=(now-q[2])/LONG;if(age>=1)continue;const h=Math.min(1,Math.sqrt((q[3]??0)/14)),a=1-age;c.strokeStyle=`rgba(${70+185*h|0},${150+88*h|0},${230-22*h|0},${(.5+.35*h)*a})`;c.lineWidth=1.2+.9*h;c.beginPath();c.moveTo(X(p[0]),Y(p[1]));c.lineTo(X(q[0]),Y(q[1]));c.stroke()}}
    for(const h of this.hits)this.mark(c,X(h.x),Y(h.z),h,now-h.t);
    for(const e of this.E){const x=X(e.x),y=Y(e.z);c.fillStyle="rgba(120,200,255,.20)";c.beginPath();c.arc(x,y,5.5,0,7);c.fill();c.fillStyle="#eaf7ff";c.beginPath();c.arc(x,y,2,0,7);c.fill()}
  }
  mark(c,x,y,h,t){
    const two=(d,r,f,a)=>{const u=Math.cos(h.a)*d/2,v=Math.sin(h.a)*d/2;c.globalAlpha=a;c.fillStyle=f;for(const s of[-1,1]){c.beginPath();c.arc(x+s*u,y+s*v,r,0,7);c.fill()}c.globalAlpha=1};
    if(h.push){const a=1-t/.45;c.globalAlpha=.55*a;c.fillStyle=COL[0];c.beginPath();c.arc(x,y,1.8,0,7);c.fill();c.globalAlpha=1;return}
    const a=Math.max(0,1-t/LONG);
    if(h.kind===0)two(5,2.2,COL[0],.6*Math.max(0,1-t/.45));
    if(h.kind===1){two(6.5+3*Math.sin(t*44)*a,3.1,COL[1],a)}
    if(h.kind===2){const r=6+17*Math.sqrt(t/LONG),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(165,140,255,"+.85*a+")");g.addColorStop(1,"rgba(140,110,255,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();two(6,2.6,"#d9ceff",a)}
    if(h.kind===3)two(6+38*t,3.1,COL[3],a);
    if(h.kind>3){const b=Math.max(0,1-t/1.6),f=h.kind===4?COL[4]:"#5aa9e6",y1=y+(h.kind===4?3:-3)*t;if(t<.3&&h.kind===4){const r=4+46*t;c.globalAlpha=1-t/.3;c.strokeStyle="#ffd9d2";c.lineWidth=1.4;c.beginPath();for(let i=0;i<8;i++){const z=i*Math.PI/4;c.moveTo(x+Math.cos(z)*r*.45,y+Math.sin(z)*r*.45);c.lineTo(x+Math.cos(z)*r,y+Math.sin(z)*r)}c.stroke()}
      c.globalAlpha=b;c.strokeStyle=f;c.lineWidth=1.6;c.beginPath();c.arc(x,y1,5.6,0,7);c.moveTo(x-2.7,y1);c.lineTo(x+2.7,y1);if(h.kind===4){c.moveTo(x,y1-2.7);c.lineTo(x,y1+2.7)}c.stroke();c.globalAlpha=1}
  }
}

// ---------- the charts
let W=520;const H=236,x0=36,y0=206,y1=10,T0=1,T1=1000,wide=()=>W-8,fx=td=>x0+(wide()-x0)*lg(td/T0)/lg(T1/T0),fy=v=>y0-(y0-y1)*v;
function areas(L,cols){                                                                    // the shares over the field, stacked to one
  let o="",names="",low=L.map(()=>0);const s=cols.indexOf("warm");
  for(let k=0;k<5;k++){const up=L.map((r,i)=>low[i]+r[s+k]),t=L.map((r,i)=>1);const a=L.map((r,i)=>`${fx(r[0]).toFixed(1)} ${fy(Math.min(1,up[i])).toFixed(1)}`),b=L.map((r,i)=>`${fx(r[0]).toFixed(1)} ${fy(Math.min(1,low[i])).toFixed(1)}`).reverse();if(L.some(r=>r[s+k]>.004))o+=`<path d="M${a.join("L")}L${b.join("L")}Z" fill="${COL[k]}"/>`;
    // the name stands where the share is thick enough for as long as the word is
    const half=NAMES[k].length*3.2+2;let best=[0];for(let i=0;i<L.length;i++){const X=fx(L[i][0]);if(X-half<x0||X+half>wide())continue;let lo=0,hi=1;for(let j=0;j<L.length;j++)if(Math.abs(fx(L[j][0])-X)<=half){lo=Math.max(lo,low[j]);hi=Math.min(hi,up[j])}if(hi-lo>best[0])best=[hi-lo,X,(hi+lo)/2]}
    if(best[0]>.085)names+=`<text class="th-an" x="${best[1].toFixed(1)}" y="${(fy(best[2])+4.5).toFixed(1)}" text-anchor="middle">${$D(NAMES[k])}</text>`;low=up}
  return o+names}
const grid=()=>[0,.25,.5,.75,1].map(v=>`<path class="th-g" d="M${x0} ${fy(v)}H${wide()}"/><text x="${x0-6}" y="${fy(v)+4}" text-anchor="end">${$D(v*100)}</text>`).join("")+[1,10,100,1000].map(t=>`<path class="th-g" d="M${fx(t)} ${y1}V${y0+4}"/><text x="${fx(t)}" y="${y0+17}" text-anchor="${t===1000?"end":t===1?"start":"middle"}">${$D(num(t))}</text>`).join("");

// told(gas, field): the page writes both into its address
export function chamber(box,data,cross,{gas:first="air",at=60,told=()=>{}}={}){
  const J=data.electron,G={},ga=k=>G[k]??=gas(cross,MIX[k]),st=store("game1-theory"),won=new Set(st.electron||[]);
  let gk="air",td=60,res=null,sw=null,view=null,run=true,on=false,near=false,last=0,burn=0,raf=0;
  box.innerHTML=`<div class="th-win th-e"><div class="th-top"><div class="th-seg" role="group" aria-label="الغاز">${Object.entries(GASES).map(([k,t])=>`<button type="button" data-g="${k}" aria-pressed="${k===gk}">${$D(t)}</button>`).join("")}</div><button type="button" class="th-stop" aria-pressed="false" aria-label="أوقف الصورة"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="p1" d="M6 4v12M14 4v12"/><path class="p2" d="M6.5 4l9 6-9 6z"/></svg></button></div>
   <a class="th-co2-link" href="#co2-electrons">استكشف انتقال CO₂ ↓</a>
   <div class="th-view"><canvas role="img" aria-label="إلكترونات تطير عبر غاز بين لوحين، وتضرب الجزيئات وتنقل إليها طاقتها"></canvas><p class="th-pl a" aria-hidden="true">+</p><p class="th-pl b" aria-hidden="true">−</p><p class="th-ra"><b></b><span></span></p><p class="th-rb"><b></b><span></span></p><p class="th-rc"></p><p class="th-sc" aria-hidden="true"><i></i>⁦1 µm⁩</p></div>
   <div class="th-sh"><div class="th-bar" aria-hidden="true">${COL.map(c=>`<i style="background:${c}"></i>`).join("")}</div><ul>${NAMES.map((n,i)=>`<li><i style="background:${COL[i]}"></i><span>${$D(n)}</span><b></b></li>`).join("")}</ul></div>
   <label class="th-f"><span>المجال الكهربائي <b></b><em></em></span><input type="range" min="0" max="1000" step="1" aria-label="المجال الكهربائي بوحدة townsend"></label>
   <div class="th-mk" aria-hidden="true"><span style="--a:${toS(5)/10}%;--b:${toS(100)/10}%">الميكروويف، القوس المنزلق</span><span style="--a:${toS(110)/10}%;--b:100%">التفريغ الصامت</span></div>
   <div class="th-tasks">${TASKS.map((t,i)=>`<div class="th-task${won.has(t.id)?" won":""}" data-t="${t.id}"><button type="button"><svg class="th-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.500l6.600-.9z"/></svg><b>${$D(t.title)}</b><span>${$D(t.ask)}</span></button><p class="th-now" aria-live="polite"></p></div>`).join("")}</div></div>
  <div class="th-two"><figure class="th-ch" data-c="share"><figcaption><b>أين تذهب الطاقة، لكل مجال</b><span class="th-unit">% من الطاقة</span></figcaption><div class="th-svg"></div><p class="th-ax">المجال الكهربائي،‏ townsend. انقر على الرسم لضبطه.</p></figure>
   <figure class="th-ch" data-c="many"><figcaption><b>كم إلكترونًا يملك كم من الطاقة</b><span class="th-unit">حصة الإلكترونات لكل إلكترون فولت</span></figcaption><div class="th-svg"></div><p class="th-ax">الطاقة، إلكترون فولت</p><p class="th-key"><span><i class="ln"></i>توازن كل الإلكترونات</span><span><i class="dt"></i><em>معدود بالنرد</em></span></p></figure></div>`;
  const cv=$("canvas",box),rg=$("input",box),bars=[...box.querySelectorAll(".th-bar i")],li=[...box.querySelectorAll(".th-sh li b")],lis=[...box.querySelectorAll(".th-sh li")];

  function look(){                                                                        // everything that follows from the field
    const g=ga(gk);res=balance(g,td,{n:240});$(".th-f b",box).textContent=`⁦${$D(num(td,td<10?1:0))} Td⁩`;$(".th-f em",box).textContent=`⁨${$D(num(field(td)/1e5,td<40?1:0))} kV/cm⁩ عند ⁨1 atm⁩`;
    res.share.forEach((x,i)=>{bars[i].style.width=100*Math.max(0,x)+"%";li[i].textContent=x>0&&x<.005?"⁨<0.5%⁩":`${$D(num(100*x))}%`;lis[i].classList.toggle("no",x<.0005);if(i===3)lis[i].classList.toggle("off",gk==="N2")});
    $(".th-ra b",box).textContent=`⁦${$D(num(res.mean,1))} eV⁩`;$(".th-ra span",box).textContent=`مثل ⁨${$D(num(+(kelvin(res.mean)-273).toPrecision(2)))} °C⁩`;$(".th-rb b",box).textContent=`⁦${$D(num(res.drift/1e3))} km/s⁩`;$(".th-rb span",box).textContent="نحو الموجب";
    const q=res.made/res.caught,way=res.drift/(res.made*sw.N);
    $(".th-rc",box).textContent=gk==="N2"||!(res.caught>0)?(res.made<1e-21?"لا إلكترونات جديدة":(way>1e-3?`إلكترون جديد كل ⁨${$D(num(1e3*way,way<1e-2?1:0))} mm⁩`:`إلكترون جديد كل ⁨${$D(num(1e6*way))} µm⁩`)):(q<.01?"عاجلًا أو آجلًا يُلتقط كل إلكترون":(q<.93?`${$D(num(q,2))} إلكترون جديد لكل إلكترون مُلتقَط`:(q<1.075?"إلكترونات جديدة بقدر الملتقطة":`${$D(num(q,q<10?1:0))} إلكترون جديد لكل إلكترون مُلتقَط`)));
    mark();lines()}
  function set(k,v,done){const other=k!==gk;gk=k;td=v;for(const b of box.querySelectorAll(".th-seg button"))b.setAttribute("aria-pressed",b.dataset.g===gk);rg.value=toS(td);
    if(other||!sw){sw=new Swarm(ga(gk),td,{n:300,seed:1+Date.now()%1e6});if(view)view.sw=sw;$('[data-c=share] .th-svg',box).innerHTML=$D(frame())}sw.set(td);sw.clear();burn=360;look();told(gk,td);if(done)judge();if(view)go()}

  const fit=()=>{const w=Math.round($(".th-svg",box).clientWidth)||W;if(w===W&&$("[data-c=share] svg",box))return;W=w;$("[data-c=share] .th-svg",box).innerHTML=$D(frame());if(res){mark();lines()}};
  // chart one: the shares, with the field of the hand as a line
  const frame=()=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="حصص طاقة الإلكترونات في ${$D(GASES[gk].toLowerCase())} من 1 إلى ⁨1,000 townsend⁩. والجدول أدناه فيه الأرقام.">${$D(areas(J[gk],J.cols))}<g class="th-gr">${$D(grid())}</g><path class="th-hand"/><circle class="th-hd" r="5"/><rect class="th-hit" x="${x0}" y="${y1}" width="${wide()-x0}" height="${y0-y1}"/></svg>`;
  function mark(){const p=$("[data-c=share] .th-hand",box);if(!p)return;const x=fx(td).toFixed(1);p.setAttribute("d",`M${x} ${y1-4}V${y0}`);const c=$(".th-hd",box);c.setAttribute("cx",x);c.setAttribute("cy",y1-4)}
  // chart two: the distribution, on a scale where each line is ten times the next. Marks: what the energy is enough for
  const NEED={N2:[[.29,/*t*/"يهتز"],[6.17,/*t*/"يُثار"],[15.6,"إلكترون جديد"]],air:[[.29,"N₂ يهتز"],[6,"O₂ يتفكك"],[12.06,"إلكترون جديد"]],O2:[[.19,/*t*/"يهتز"],[6,/*t*/"يتفكك"],[12.06,"إلكترون جديد"]]};
  let sc=null;
  function lines(){
    const top=td<30?6:td<90?14:24,lo=-6,hi=.5,X=x=>x0+(wide()-x0)*x/top,Y=v=>y0-(y0-y1)*(Math.max(lo,lg(v))-lo)/(hi-lo),r=res;sc={X,Y,top};let d="";
    for(let i=0;i<r.c.length&&r.c[i]<top;i++){const v=r.F[i]*Math.sqrt(r.c[i]);if(v<10**lo){if(d)break;continue}d+=`${(d?"L":"M")+(X(r.c[i]).toFixed(1))} ${Y(v).toFixed(1)}`}
    const s=top>20?4:top>10?2:1;let gr="",end=-9;for(let v=0;v<=top;v+=s)gr+=`<text x="${X(v)}" y="${y0+17}" text-anchor="middle">${$D(v)}</text>`;for(let e=0;e>=lo;e--)gr+=`<path class="th-g" d="M${x0} ${Y(10**e)}H${wide()}"/>${e%2?"":`<text x="${x0-6}" y="${Y(10**e)+4}" text-anchor="end">${e===0?"1":(e===-2?"1%":(e===-4?"0.01%":"10⁻⁶"))}</text>`}`;
    $("[data-c=many] .th-svg",box).innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="توزيع طاقة الإلكترونات"><g class="th-gr">${$D(gr)}${NEED[gk].filter(q=>q[0]<top-.5).map(([u,t])=>{const w=t.length*6.6,far=X(u)+6+w>wide(),l=far?X(u)-4-w:X(u)+4,low=l<end+6;end=l+w;return`<path class="th-ne" d="M${X(u)} ${y1}V${y0}"/><text class="th-nt" x="${X(u)+(far?-4:4)}" y="${y1+(low?26:11)}"${far?' text-anchor="end"':""}>${$D(t)}</text>`}).join("")}</g><g class="th-dots"></g><path class="th-ln" d="${d}"/></svg>`}
  function dots(){const g=$(".th-dots",box);if(!g||!sw.look)return;let o="",at=0,e=0,m=0;const step=sc.top/34;                     // the counted energies, put together in 34 steps
    for(let i=0;i<sw.hist.length;i++){const x=((i+1)/60)**2;m+=sw.hist[i];if(x>=e+step||i===sw.hist.length-1){const a=e,b=x;if(m>3){const v=m/sw.look/(b-a);o+=`<circle cx="${sc.X((a+b)/2).toFixed(1)}" cy="${sc.Y(v).toFixed(1)}" r="3.1"/>`}m=0;e=b;if(e>sc.top)break}}
    g.innerHTML=$D(o);$(".th-key em",box).textContent=`معدود بالنرد،‏ ${sw.look<1e6?`${$D(num(sw.look/1e3))} ألف`:`${$D(num(sw.look/1e6,1))} مليون`} رمية`}

  // ---------- the tasks. A task counts when the hand lets go of the slider
  function judge(){for(const t of TASKS){const b=$(`[data-t=${t.id}]`,box),p=$(".th-now",b);if(t.gas!==gk){if(!won.has(t.id))p.textContent="";continue}const x=t.of(res,ga(gk));
      if(t.ok(x)&&!won.has(t.id)){won.add(t.id);b.classList.add("won","pop");st.electron=[...won];store("game1-theory",st)}p.textContent=`⁦${$D(num(td,td<10?1:0))} Td: ${$D(t.say(x))}.⁩`}}
  for(const b of box.querySelectorAll(".th-seg button"))b.onclick=()=>set(b.dataset.g,td,true);
  for(const b of box.querySelectorAll(".th-task button"))b.onclick=()=>{const t=TASKS.find(t=>t.id===b.parentNode.dataset.t);set(t.gas,td,true);$(".th-win",box).scrollIntoView({block:"center",behavior:still()?"auto":"smooth"})};
  rg.oninput=()=>set(gk,toTd(+rg.value));rg.onchange=()=>set(gk,toTd(+rg.value),true);
  $("[data-c=share]",box).addEventListener("click",e=>{const s=$("[data-c=share] svg",box);if(!s||!s.contains(e.target))return;const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W;if(x<x0-4||x>wide()+4)return;set(gk,Math.min(TOP,Math.max(LOW,+(T0*10**((x-x0)/(wide()-x0)*lg(T1/T0))).toPrecision(3))),true)});
  const stop=$(".th-stop",box);stop.onclick=()=>{run=!run;stop.setAttribute("aria-pressed",!run);stop.setAttribute("aria-label",run?"أوقف الصورة":"شغّل الصورة");go()};

  // ---------- the clock: only while the window is in view
  const calm=()=>{if(!view)return;view.E=[];view.hits=[];view.now=0;for(let i=0;i<FLY;i++)view.E.push(view.fresh(Math.random()*view.w,Math.random()*HIGH,res.mean));for(let i=0;i<60;i++)view.move(.012);view.draw()};   // with less motion: the paths of a moment, standing still
  function frameOf(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(!(on||near)||document.hidden)return;if(on&&run){view.move(dt);view.draw()}if(sw.look<4e7)work();else if(!on||!run)return;raf=requestAnimationFrame(frameOf)}
  let n=0;function work(){const t=performance.now();if(burn>0){while(burn>0&&performance.now()-t<3){sw.run(2);burn--}if(!burn)sw.clear();return}while(performance.now()-t<2.2)sw.run(2);if(++n%24===0)dots()}
  function go(){if(!view){view=new View(cv,sw);scale()}if(still()){calm();while(burn-->0)sw.run(2);sw.clear();for(let i=0;i<500;i++)sw.run(2);dots();return}if((on||near)&&!raf){last=performance.now();raf=requestAnimationFrame(frameOf)}}
  const scale=()=>{$(".th-sc i",box).style.width=1e-6*view.k+"px"};
  addEventListener("resize",()=>{fit();if(!view)return;const w=cv.getBoundingClientRect();if(Math.abs(w.width-view.W)<1&&Math.abs(w.height-view.H)<1)return;view.size();scale();if(still()||!run)view.draw()});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)go()});
  fit();set(GASES[first]?first:"air",Math.min(600,Math.max(1,at)));for(const t of TASKS)if(won.has(t.id))$(`[data-t=${t.id}] .th-now`,box).textContent="حُلّت.";
  seen(cv,x=>{on=x;if(x)go()});seen($("[data-c=many]",box),x=>{near=x;if(x)go()});
  return{set,get state(){return{gk,td,res,sw,view}}};
}
/* made by a program from /assets/js/theory/chamber.js, sha256 e52012db299bac16 */
