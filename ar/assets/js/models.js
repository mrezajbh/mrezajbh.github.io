import{$D,$P}from"./i18n.js";// My codes that agree with their sources, running on the project pages: the network of the electrolyzer stack, the oxidation of hydrogen on platinum,
// water, conductivity and voltage loss in Nafion, one aerated tank of a waste water plant, and carbon monoxide on CuCl/Y. load(el) builds the model that the box names (data-model); texts, tables and sources stand in the page itself.
import {e,formulas,calm} from "./site.js";
import {S,num,inner,place,resized} from "./charts.js";
const fix=(v,n)=>v.toLocaleString("en-US",{minimumFractionDigits:n,maximumFractionDigits:n});
const minus=s=>String(s).replace("-","−");
const row=(b,t,i="")=>`<div class="r">${$D(i)}<b>${$D(b)}</b>${t?`<span>${$D(t)}</span>`:""}</div>`;
const slider=(id,label,o)=>`<div class="b-f"><label for="${id}">${$D(label)}</label><output class="b-val" for="${id}"></output><input type="range" id="${id}" min="${o.min}" max="${o.max}" step="${o.step}" value="${o.at}"></div>`;
const setRange=(i,html)=>{i.style.setProperty("--p",(100*(i.value-i.min)/(i.max-i.min))+"%");const o=i.previousElementSibling;o.innerHTML=$D(html);i.setAttribute("aria-valuetext",o.textContent)};

/* ---------- a chart of lines and points over one axis ----------
 make({W, small}) returns {H, X and Y {min, max, ticks, name, show}, bands [[from, to, name]], lines [{d: [[x, y]], c: class, end: name at the right end}], points [{x, y, c: class}], now: x of the choice,
 xs: places the pointer can stop at, marks(i): [[y, class]] on the guide, tip(i): text of the tooltip}; pick(i, x) is called when a place is chosen */
function plot(box,label,make,pick){
 box.innerHTML=`<svg class="lc-svg" role="img" tabindex="0" aria-label="${e(label)}"></svg><div class="b-tt" hidden></div>`;
 const svg=box.firstChild,tt=box.lastChild,id=box.id;let P,q,hot=null,over;
 function draw(){
  const W=inner(box);if(W<160)return;const small=W<460;P=make({W,small});
  const {X,Y,H}=P,x0=P.left??(small?40:46),x1=W-(P.right??10),y1=32,y0=H-46,sx=v=>x0+(v-X.min)/(X.max-X.min)*(x1-x0),sy=v=>y0-(v-Y.min)/(Y.max-Y.min)*(y0-y1),show=(a,v)=>a.show?a.show(v):minus(num(v));
  q={W,H,x0,x1,y0,y1,sx,sy};svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("width",W);svg.setAttribute("height",H);
  const g=S("g",{class:"gr"}),D=S("g",{"clip-path":`url(#${id}-c)`}),T=S("g");
  for(const [a,b,n] of P.bands||[]){g.append(S("rect",{class:"bd",x:sx(a),y:y1,width:sx(b)-sx(a),height:y0-y1}));if(n)T.append(S("text",{class:"bn",x:(sx(a)+sx(b))/2,y:y0-9,"text-anchor":"middle"},n))}
  for(const v of Y.ticks)g.append(S("line",{x1:x0,x2:x1,y1:sy(v),y2:sy(v),class:v===(Y.min<0?0:Y.min)?"ax":null}),S("text",{x:x0-9,y:sy(v),dy:".32em","text-anchor":"end"},show(Y,v)));
  for(const v of X.ticks)g.append(S("line",{x1:sx(v),x2:sx(v),y1:y0,y2:y0+5}),S("text",{x:sx(v),y:y0+19,"text-anchor":v===X.max?"end":"middle"},show(X,v)));
  if(Y.min!==0)g.append(S("line",{x1:x0,x2:x1,y1:y0,y2:y0,class:"ax"}));
  g.append(S("text",{class:"at",x:0,y:14},Y.name),S("text",{class:"at",x:(x0+x1)/2,y:H-5,"text-anchor":"middle"},X.name));
  for(const p of P.points||[])D.append(S("circle",{class:p.c,cx:sx(p.x).toFixed(1),cy:sy(p.y).toFixed(1),r:small?3:3.75}));
  for(const l of P.lines){D.append(S("path",{class:"ln "+l.c,d:"M"+l.d.map(([x,y])=>sx(x).toFixed(1)+","+sy(y).toFixed(1)).join("L")}));if(l.end){const [x,y]=l.d.at(-1);T.append(S("text",{class:"rl "+l.c,x:sx(x)+7,y:sy(y),dy:".32em"},l.end))}}
  const now=S("g",{class:"now"});if(P.now!=null){now.append(S("line",{x1:sx(P.now),x2:sx(P.now),y1,y2:y0}));for(const [y,c] of P.nowMarks||[])now.append(S("circle",{class:c,cx:sx(P.now),cy:sy(y),r:5.5}))}
  over=S("g",{class:"hov",visibility:"hidden"});
  svg.replaceChildren(S("clipPath",{id:id+"-c"},S("rect",{x:x0-6,y:y1-6,width:x1-x0+12,height:y0-y1+12})),$D(g),$D(D),$D(T),$D(now),$D(over));hot==null?0:point(hot);
 }
 const off=()=>{hot=null;tt.hidden=true;over?.setAttribute("visibility","hidden")};
 function point(i){hot=i;const x=q.sx(P.xs[i]),M=P.marks(i);over.replaceChildren(S("line",{x1:x,x2:x,y1:q.y1,y2:q.y0}),...[...M.filter(([y])=>y>=P.Y.min&&y<=P.Y.max).map(([y,c])=>S("circle",{class:c,cx:x,cy:q.sy(y),r:5}))].map(v=>$D(v)));over.setAttribute("visibility","visible");
  tt.innerHTML=$D(P.tip(i));formulas(tt);place(tt,box,svg,q.W,x,Math.max(q.y1,Math.min(q.y0,q.sy(M[0][0]))))}
 const at=ev=>{const r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*q.W,y=(ev.clientY-r.top)/r.height*q.H;if(x<q.x0-12||x>q.x1+12||y<q.y1-12||y>q.y0+30)return null;let b=0;P.xs.forEach((v,i)=>{if(Math.abs(q.sx(v)-x)<Math.abs(q.sx(P.xs[b])-x))b=i});return b};
 const near=ev=>{const i=at(ev);i==null?off():i!==hot&&point(i)};
 svg.addEventListener("pointermove",near);svg.addEventListener("pointerdown",near);svg.addEventListener("pointerleave",ev=>{if(ev.pointerType==="mouse")off()});svg.addEventListener("blur",off);
 svg.addEventListener("click",ev=>{const i=at(ev);if(i!=null)pick?.(i,P.xs[i])});if(pick)svg.classList.add("pick");
 svg.addEventListener("keydown",ev=>{const n=P.xs.length-1,start=P.now==null?0:P.xs.reduce((b,v,i)=>Math.abs(v-P.now)<Math.abs(P.xs[b]-P.now)?i:b,0),i=hot??start,d=hot==null?0:1,to={ArrowRight:i+d,ArrowUp:i+d,ArrowLeft:i-d,ArrowDown:i-d,PageDown:i+10,PageUp:i-10,Home:0,End:n}[ev.key];
  if(to!=null){ev.preventDefault();point(Math.max(0,Math.min(n,to)))}else if(ev.key==="Enter"&&hot!=null)pick?.(hot,P.xs[hot]);else if(ev.key==="Escape")off()});
 draw();resized(box,()=>{off();draw()});addEventListener("beforeprint",()=>{off();draw()});
 return draw;
}

/* ---------- the electrolyzer stack: network with two layers of 64 neurons ---------- */
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export function network(D){
 const W=new Float32Array(bytes(D.weights).buffer),[n0,n1,n2,n3]=D.shape;let at=0;const cut=n=>W.subarray(at,at+=n);
 const w1=cut(n0*n1),b1=cut(n1),w2=cut(n1*n2),b2=cut(n2),w3=cut(n2*n3),b3=cut(n3);
 // one pass: the inputs scaled to 0..1, two layers that hand on positive signals only, the results scaled back to their units
 const run=x=>{const u=x.map((v,i)=>(v-D.xmin[i])/(D.xmax[i]-D.xmin[i])),a=new Float64Array(n1),c=new Float64Array(n2),y=new Float64Array(n3);
  for(let j=0;j<n1;j++){let s=b1[j];for(let i=0;i<n0;i++)s+=u[i]*w1[i*n1+j];a[j]=s>0?s:0}
  for(let k=0;k<n2;k++){let s=b2[k];for(let j=0;j<n1;j++)s+=a[j]*w2[j*n2+k];c[k]=s>0?s:0}
  for(let m=0;m<n3;m++){let s=b3[m];for(let k=0;k<n2;k++)s+=c[k]*w3[k*n3+m];y[m]=D.min[m]+s*(D.max[m]-D.min[m])}
  return {u,a,c,y}};
 return Object.assign(run,{w1,w2,w3});
}
// the results the page shows: column of the dataset, name, unit, factor to that unit, digits, axis of the chart. The factors follow from the energy balance of the dataset (230 cells).
const RESULT=[["ESTACK","جهد الخلية","V",1/230,3,[1.4,2.3],[1.4,1.6,1.8,2,2.2],1],["SYSPOW","قدرة المكدس","MW",1e-3,2,[0,25],[0,5,10,15,20,25],0],["WFH2","الهيدروجين المنتَج","kg/h",1,1,[0,430],[0,100,200,300,400],0],["SPECPOW2","الطاقة لكل kg من H2","kWh/kg",1/3600,1,[35,60],[35,40,45,50,55,60],0],
 ["EFFLHVE1","الكفاءة (LHV)","%",10,1,[50,90],[50,60,70,80,90],0],["TCELL","درجة حرارة المكدس","⁦°C⁩",1,1,[70,115],[70,80,90,100,110],0],["EACTE1","فقد التنشيط","V",.1,3,[.2,.65],[.2,.3,.4,.5,.6],1],["EOHME3","الفقد الأومي","V",1e-3,3,[0,.45],[0,.1,.2,.3,.4],1]];
function net(el,D){
 const run=network(D),G=D.grid,pts=new Uint16Array(bytes(D.points).buffer),bits=bytes(D.test),R=RESULT.map(r=>({m:D.outputs.indexOf(r[0]),s:D.show.indexOf(r[0]),n:r[1],u:r[2],f:r[3],d:r[4],y:r[5],t:r[6],td:r[7]}));
 const held=i=>bits[i>>3]>>(7-(i&7))&1,index=(a,b,c)=>a*100+b*5+c,aspen=(r,i)=>(D.min[r.m]+pts[r.s*5000+i]/65535*(D.max[r.m]-D.min[r.m]))*r.f,by=(r,y)=>y[r.m]*r.f,kA=v=>fix(v/1000,1)+" kA";
 // start: a point near the middle of the dataset that was held back for the test
 const at=[25,10,2];for(let k=0;k<20&&!held(index(...at));k++)at[0]=25+(k%2?-1:1)*Math.ceil(k/2);
 let pick=0;const X=()=>at.map((i,k)=>G[k][i]);
 el.innerHTML=`<div class="nn-i">${$D(slider("nn-a","التيار (V1)",{min:0,max:49,step:1,at:at[0]}))}${$D(slider("nn-b","التدفق الكتلي الكلي (V2)",{min:0,max:19,step:1,at:at[1]}))}${$D(slider("nn-c","مواصفة المكدس (V3E4)",{min:0,max:4,step:1,at:at[2]}))}</div>
 <div class="nn-n"><canvas role="img" aria-label="الشبكة: 3 مدخلات في الأعلى، وطبقتان من 64 عصبونًا، و16 ناتجًا في الأسفل. يمتلئ العصبون بقدر شدة إشارته، ويبيّن الخط ما تضيفه الإشارة إلى الناتج المختار أو تُنقصه منه."></canvas></div>
 <div class="nn-t" role="group" aria-label="النواتج. الناتج المختار مرسوم أدناه مقابل التيار">${R.map((r,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===pick}"><span class="l">${$D(e(r.n))}</span><b></b><span class="s"></span></button>`).join("")}</div>
 <ul class="b-lg nn-k"><li><i class="nu"></i>عصبون، مملوء بقدر شدة إشارته</li><li><i class="ad"></i>تضيف إلى الناتج المختار</li><li><i class="su"></i>تُنقص منه</li></ul>
 <div class="nn-p"><div class="nn-h"><h3></h3><ul class="b-lg"><li><i class="nl"></i>الشبكة</li><li><i class="ap"></i>Aspen Plus</li><li><i class="ap h"></i>Aspen Plus، محجوبة للاختبار</li></ul></div><div class="nn-c" id="nn-plot"></div>
 <details class="b-tv"><summary>جدول هذا المخطط</summary><div class="tw long"></div></details></div><p class="vh" aria-live="polite"></p>`;
 const $=s=>el.querySelector(s),range=[...el.querySelectorAll("input")],cv=$("canvas"),tiles=[...el.querySelectorAll(".nn-t button")],say=$("[aria-live]"),table=$("details");

 /* the drawing: the neurons of a layer stand in the order of the current at which they work most, so that a change of the current runs through them from left to right */
 const top={a:new Float64Array(64),c:new Float64Array(64)},mid={a:new Float64Array(64),c:new Float64Array(64)},sum={a:new Float64Array(64),c:new Float64Array(64)};
 for(let i=0;i<50;i+=7)for(const j of [0,6,13,19])for(const k of [0,2,4]){const r=run([G[0][i],G[1][j],G[2][k]]);for(const L of ["a","c"])r[L].forEach((v,n)=>{top[L][n]=Math.max(top[L][n],v);sum[L][n]+=v;mid[L][n]+=v*i})}
 const place64=L=>{const o=[...top[L].keys()].sort((x,y)=>(sum[L][x]?mid[L][x]/sum[L][x]:99)-(sum[L][y]?mid[L][y]/sum[L][y]:99)),p=[];o.forEach((n,k)=>p[n]=k);return p},pos={a:place64("a"),c:place64("c")};
 let ink={},from=X(),cur=X(),t0=0,raf=0;
 const colours=()=>{const c=getComputedStyle(el),v=n=>c.getPropertyValue(n).trim();ink={ink:v("--ink"),off:v("--line"),ring:v("--line2"),mute:v("--mute"),surf:v("--bsurf"),add:v("--s3"),sub:v("--s2"),font:c.fontFamily}};
 function paint(){
  const W=cv.parentElement.clientWidth;if(W<200)return;const wide=W>760,rows=W<520?4:2,cols=64/rows,H=wide?330:W<520?400:330,k=Math.min(2.5,devicePixelRatio||1),g=cv.getContext("2d");
  if(cv.width!==Math.round(W*k)||cv.height!==Math.round(H*k)){cv.width=Math.round(W*k);cv.height=Math.round(H*k);cv.style.height=H+"px"}
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
  const m=wide?34:14,step=(W-2*m)/(cols+.5),rad=Math.max(3.2,Math.min(8.5,step*.27)),gap=Math.min(26,step*.86),deep=(rows-1)*gap,free=(H-2*deep-14-26)/3,yA=14+free,yC=yA+deep+free,yO=H-13;
  const xy=(p,y)=>[m+step*(Math.floor(p/rows)+.5+(p%rows%2?.5:0)),y+(p%rows)*gap],A=pos.a.map(p=>xy(p,yA)),C=pos.c.map(p=>xy(p,yC)),I=[1,3,5].map(i=>[W*i/6,14]);
  // the eight results of the tiles stand over their tiles, the other eight between them
  const O=i=>{const r=R.findIndex(q=>q.m===i);if(tiles[0].offsetWidth*8>W*.96){const t=tiles[r<0?0:r];if(r>=0)return[t.offsetLeft+t.offsetWidth/2,yO];const n=[...Array(16).keys()].filter(q=>!R.some(z=>z.m===q)).indexOf(i);return[tiles[n].offsetLeft+(n?0:10),yO]}return[W*(i+.5)/16,yO]};
  const N=run(cur),out=R[pick].m,{w1,w2,w3}=run,one=O(out),line=(p,q,t,s)=>{g.strokeStyle=s>0?ink.add:ink.sub;g.globalAlpha=.05+.62*t;g.lineWidth=.55+2.1*t;const h=(q[1]-p[1])*.5;g.beginPath();g.moveTo(p[0],p[1]);g.bezierCurveTo(p[0],p[1]+h,q[0],q[1]-h,q[0],q[1]);g.stroke()};
  // what each signal adds to the chosen result: a network of this kind is a sum of such parts as long as the same neurons are active
  const last=[],second=[],first=[],g1=new Float64Array(64);
  for(let c=0;c<64;c++)if(N.c[c]>0){const w=w3[c*16+out];last.push([C[c],one,N.c[c]*w]);for(let a=0;a<64;a++)if(N.a[a]>0){const v=w2[a*64+c]*w;g1[a]+=v;second.push([A[a],C[c],N.a[a]*v])}}
  for(let a=0;a<64;a++)if(N.a[a]>0)for(let i=0;i<3;i++)first.push([I[i],A[a],N.u[i]*w1[i*64+a]*g1[a]]);
  g.lineCap="round";for(const [L,n] of [[first,192],[second,wide?300:180],[last,64]]){L.sort((x,y)=>Math.abs(y[2])-Math.abs(x[2]));const M=Math.abs(L[0]?.[2]||1);for(const [p,q,v] of L.slice(0,n).reverse()){const t=Math.abs(v)/M;if(t>.004)line(p,q,Math.pow(t,.8),v)}}
  const dot=(p,r,t,ring)=>{g.globalAlpha=1;g.fillStyle=ink.surf;g.beginPath();g.arc(p[0],p[1],r+1.5,0,7);g.fill();g.fillStyle=ink.off;g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill();if(t>0){g.globalAlpha=Math.min(1,.14+.86*t);g.fillStyle=ink.ink;g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill()}if(ring){g.globalAlpha=1;g.strokeStyle=ring;g.lineWidth=1.5;g.beginPath();g.arc(p[0],p[1],r,0,7);g.stroke()}};
  I.forEach((p,i)=>dot(p,7.5,N.u[i],ink.ink));A.forEach((p,n)=>dot(p,rad,top.a[n]?N.a[n]/top.a[n]:0,top.a[n]?null:ink.ring));C.forEach((p,n)=>dot(p,rad,top.c[n]?N.c[n]/top.c[n]:0,top.c[n]?null:ink.ring));
  for(let i=0;i<16;i++)if(i!==out)dot(O(i),R.some(q=>q.m===i)?5.5:3.5,R.some(q=>q.m===i)?.5:.18);dot(one,8,1);
  g.globalAlpha=1;g.font=`500 13px ${ink.font}`;g.lineJoin="round";g.lineWidth=5;g.strokeStyle=ink.surf;g.fillStyle=ink.mute;
  for(const [s,y] of [["64 عصبونًا",yA-rad-11],["64 عصبونًا",yC-rad-11]]){g.strokeText($D(s),wide?m+step*.5-rad:m,y);g.fillText($D(s),wide?m+step*.5-rad:m,y)}
 }
 // the inputs glide to a new choice, and the network runs at every step on the way
 let span=260;const glide=t=>{const p=Math.min(1,(t-t0)/span),q=1-(1-p)**3,to=X();cur=from.map((v,i)=>v+(to[i]-v)*q);paint();raf=p<1?requestAnimationFrame(glide):0};
 const go=(ms=260)=>{if(calm()){cur=X();return paint()}from=cur;t0=performance.now();span=ms;if(!raf)raf=requestAnimationFrame(glide)};

 const XS=Array.from({length:157},(_,i)=>1200+i*300);
 const chart=plot($(".nn-c"),"",({W,small})=>{const r=R[pick],i0=index(0,at[1],at[2]),pt=G[0].map((x,i)=>({x:x/1000,y:aspen(r,i0+i*100),c:held(i0+i*100)?"ap h":"ap"})),f=x=>by(r,run([x,G[1][at[1]],G[2][at[2]]]).y),onLine=G[0].map(f);
  return {H:Math.round(small?W*.86:Math.min(430,Math.max(340,W*.36))),X:{min:0,max:50,ticks:small?[0,10,20,30,40,50]:[0,5,10,15,20,25,30,35,40,45,50],name:"التيار (kA)"},Y:{min:r.y[0],max:r.y[1],ticks:r.t,name:`${r.n} (${r.u})`,show:v=>fix(v,r.td)},points:pt,lines:[{d:XS.map(x=>[x/1000,f(x)]),c:"net"}],now:G[0][at[0]]/1000,nowMarks:[[onLine[at[0]],"net"]],
   xs:G[0].map(x=>x/1000),marks:i=>[[onLine[i],"net"],[pt[i].y,pt[i].c]],tip:i=>`<p class="x">${$D(kA(G[0][i]))}${pt[i].c==="ap h"?"، محجوبة للاختبار":""}</p>${$D(row(fix(onLine[i],r.d)+" "+r.u,"network",'<i class="nl"></i>'))}${$D(row(fix(pt[i].y,r.d)+" "+r.u,"Aspen Plus",`<i class="${pt[i].c}"></i>`))}`}},
  i=>{at[0]=i;range[0].value=i;update()});
 const fill=()=>{if(!table.open)return;const r=R[pick],i0=index(0,at[1],at[2]);table.querySelector("div").innerHTML=`<table class="pts"><caption>⁨${$D(e(r.n))} (${$D(r.u)})⁩ عند V2 = ${$D(fix(G[1][at[1]],1))} وV3E4 = ${$D(fix(G[2][at[2]],2))}</caption><thead><tr><th scope="col">التيار</th><th scope="col">الشبكة</th><th scope="col">Aspen Plus</th><th scope="col">استُخدمت في</th></tr></thead><tbody>${G[0].map((x,i)=>`<tr><th scope="row">${$D(kA(x))}</th><td>${$D(fix(by(r,run([x,G[1][at[1]],G[2][at[2]]]).y),r.d))}</td><td>${$D(fix(aspen(r,i0+i*100),r.d))}</td><td>${held(i0+i*100)?"test":"training"}</td></tr>`).join("")}</tbody></table>`;formulas(table)};
 function update(ms){
  const x=X(),y=run(x).y,i=index(...at);setRange(range[0],kA(x[0]));setRange(range[1],fix(x[1],1));setRange(range[2],fix(x[2],2));
  R.forEach((r,k)=>{const b=tiles[k];b.setAttribute("aria-pressed",k===pick);b.querySelector("b").innerHTML=`${$D(fix(by(r,y),r.d))}<small> ${$D(r.u)}</small>`;b.querySelector(".s").textContent=`⁦Aspen Plus ${$D(fix(aspen(r,i),r.d))}⁩`});
  const r=R[pick];$(".nn-h h3").textContent=`${$D(r.n)} مقابل التيار`;formulas($(".nn-h h3"));$(".nn-c svg").setAttribute("aria-label",`مخطط خطي: ${$D(r.n.toLowerCase())} من الشبكة مقابل التيار، مع نقاط Aspen Plus وعددها 50 عند التدفق الكتلي ومواصفة المكدس نفسيهما. استخدم مفاتيح الأسهم للتنقل بين النقاط ومفتاح Enter لاختيار نقطة.`);
  chart();go(ms);fill();clearTimeout(update.t);update.t=setTimeout(()=>{say.textContent=`${$D(r.n)}: الشبكة ⁨${$D(fix(by(r,y),r.d))} ${$D(r.u)}⁩، وAspen Plus ${$D(fix(aspen(r,i),r.d))} ${$D(r.u)}.`},700);
 }
 el.addEventListener("input",ev=>{const k=range.indexOf(ev.target);if(k<0)return;at[k]=+ev.target.value;update()});
 el.addEventListener("click",ev=>{const b=ev.target.closest(".nn-t button");if(!b)return;pick=+b.dataset.r;update()});
 table.addEventListener("toggle",fill);
 colours();formulas($(".nn-t"));cur=[G[0][0],G[1][at[1]],G[2][at[2]]];update(1500);          // the first picture: the current rises to the start value
 resized(cv.parentElement,paint);addEventListener("themechange",()=>{colours();paint()});document.fonts?.ready.then(paint);
}

/* ---------- models that are equations: settings and values on the right, one or two charts on the left ----------
 o: id, controls [[key, name, {min, max, step, at}, value to show, value to compute with]], charts [[title, label, make(settings, size), key of the setting that a click changes]], values(settings): [[name, value, unit, remark]], key: legend */
function curves(el,o){
 el.innerHTML=`<div class="lc-p mc-p">${o.key?`<ul class="b-lg">${o.key.map(([c,n])=>`<li><i class="${c}"></i>${$D(n)}</li>`).join("")}</ul>`:""}<div class="mc-g">${o.charts.map(([h],i)=>`<figure><figcaption>${$D(h)}</figcaption><div class="mc-c" id="${o.id}-${i}"></div></figure>`).join("")}</div></div>
 <div class="lc-s"><div class="mc-i">${o.controls.map(([k,n,r])=>slider(`${o.id}-${k}`,n,r)).join("")}</div><div class="lc-r"><dl></dl></div></div>`;
 const range=[...el.querySelectorAll("input")],dl=el.querySelector("dl"),s={},read=()=>o.controls.forEach(([k,,,show,use],i)=>{const v=+range[i].value;s[k]=use?use(v):v;setRange(range[i],show(s[k]))});
 const set=(k,x)=>{range[o.controls.findIndex(c=>c[0]===k)].value=x;all()};
 read();const draw=o.charts.map(([,label,make,k],i)=>plot(document.getElementById(`${o.id}-${i}`),label,z=>make(s,z),k&&((_,x)=>set(k,x))));
 const all=()=>{read();draw.forEach(f=>f());dl.innerHTML=$D(o.values(s).map(([n,v,u,r])=>`<div><dt>${$D(n)}${r?`<small>${$D(r)}</small>`:""}</dt><dd>${$D(v)}<small> ${$D(u)}</small></dd></div>`).join(""));formulas(dl)};
 el.addEventListener("input",all);formulas(el);all();
}

/* the oxidation of hydrogen on platinum (Heyrovsky-Volmer), as in my code: equations 16 and 17 and Table 3, Global Fit 2, of Zalitis et al. 2015, doi:10.1016/j.electacta.2015.06.146 */
export const HOR={F:96485,R:8.314,K:2.6,k1:1.79e-6,k2:1.19e-6,al:.5,Ea:15500,
 rates(eta,T){const f=this.F/(this.R*T);return[Math.exp(this.al*f*eta),Math.exp(-(1-this.al)*f*eta)]},
 cover(eta,T,a){const {K,k1,k2}=this,[p,m]=this.rates(eta,T);return(k1*a*p+k2/K*m)/((k1*a+k2)*p+(K*k1*a+k2/K)*m)},
 current(eta,T,a){const {F,R,K,k1,k2,Ea}=this,[p,m]=this.rates(eta,T),th=this.cover(eta,T,a);return 1000*F*Math.exp(-Ea/R*(1/T-1/298))*((k1*a*(1-th)+k2*th)*p-(K*k1*a*th+k2/K*(1-th))*m)},   // mA per cm2 of platinum
 exchange(T,a){const h=1e-6;return(this.current(h,T,a)-this.current(-h,T,a))/(2*h)*this.R*T/this.F}};                                                                                                  // from the slope at 0 V
const ETA=Array.from({length:101},(_,i)=>i-50);
const hor=el=>curves(el,{id:"hor",key:[["nl","إعدادك"],["rf","⁨25 °C⁩ و⁨101 kPa⁩"],["bd","مجال الملاءمة في الورقة"]],
 controls:[["t","درجة الحرارة",{min:5,max:60,step:1,at:25},v=>`${$D(v)}<small> ⁦°C⁩</small>`],["p","ضغط الهيدروجين",{min:0,max:100,step:1,at:100},v=>`${$D(fix(v,v<9.95?1:0))}<small> kPa</small>`,v=>101**(v/100)],["e","فرط الجهد",{min:-50,max:50,step:1,at:10},v=>`${$D(minus(v))}<small> mV</small>`]],
 charts:[["التيار لكل cm² من البلاتين","مخطط خطي: كثافة التيار مقابل فرط الجهد من ⁨-50⁩ إلى ⁨50 mV⁩، عند درجة الحرارة وضغط الهيدروجين المختارين وعند ⁨25 °C⁩ و⁨101 kPa⁩",(s,{W,small})=>{const j=(x,T=s.t+273,a=s.p/101)=>HOR.current(x/1000,T,a);
   return {H:small?320:360,left:46,X:{min:-50,max:50,ticks:[-50,-25,0,25,50],name:"فرط الجهد (mV)"},Y:{min:-350,max:500,ticks:[-200,0,200,400],name:"كثافة التيار (mA/cm²)"},bands:[[-10,10]],lines:[{d:ETA.map(x=>[x,j(x,298,1)]),c:"ref"},{d:ETA.map(x=>[x,j(x)]),c:"net"}],now:s.e,nowMarks:[[j(s.e),"net"]],xs:ETA,marks:i=>[[j(ETA[i]),"net"]],tip:i=>`<p class="x">⁦${$D(minus(ETA[i]))} mV⁩</p>${$D(row(`⁦${$D(minus(fix(j(ETA[i]),1)))} mA/cm²⁩`,"",'<i class="nl"></i>'))}`}},"e"],
  ["البلاتين المغطى بالهيدروجين","مخطط خطي: حصة البلاتين المغطاة بالهيدروجين مقابل فرط الجهد من ⁨-50⁩ إلى ⁨50 mV⁩، عند درجة الحرارة وضغط الهيدروجين المختارين وعند ⁨25 °C⁩ و⁨101 kPa⁩",(s,{small})=>{const c=(x,T=s.t+273,a=s.p/101)=>100*HOR.cover(x/1000,T,a);
   return {H:small?320:360,left:46,X:{min:-50,max:50,ticks:[-50,-25,0,25,50],name:"فرط الجهد (mV)"},Y:{min:0,max:80,ticks:[0,20,40,60,80],name:"التغطية بالهيدروجين (%)"},bands:[[-10,10]],lines:[{d:ETA.map(x=>[x,c(x,298,1)]),c:"ref"},{d:ETA.map(x=>[x,c(x)]),c:"net"}],now:s.e,nowMarks:[[c(s.e),"net"]],xs:ETA,marks:i=>[[c(ETA[i]),"net"]],tip:i=>`<p class="x">⁦${$D(minus(ETA[i]))} mV⁩</p>${$D(row(fix(c(ETA[i]),1)+"%","",'<i class="nl"></i>'))}`}},"e"]],
 values:s=>{const T=s.t+273,a=s.p/101;const j=HOR.current(s.e/1000,T,a);return[["التيار لكل cm²<br>من البلاتين",minus(fix(j,Math.abs(j)<99.95?1:0)),"mA/cm²"],["البلاتين المغطى<br>بالهيدروجين",fix(100*HOR.cover(s.e/1000,T,a),1),"%"],["التيار لكل cm²<br>من القطب",minus(fix(j*.7476,Math.abs(j*.7476)<99.95?1:0)),"mA/cm²","⁨0.84 µg⁩ من البلاتين<br>لكل cm²"],["كثافة تيار التبادل",fix(HOR.exchange(T,a),HOR.exchange(T,a)<99.95?1:0),"mA/cm²","من الميل<br>عند ⁨0 mV⁩"]]}});

/* the diffusion of water in Nafion, as in my code: equation 20 of Goshtasbi et al. 2016, doi:10.1149/2.0871613jes; w: water molecules per sulfonic acid group, T in K, result in m2/s */
export const water=(w,T)=>5.39e-6*(1+2.7e-3*w*w)*(1+Math.tanh((w-2.6225)/.8728))*Math.exp(-3343/T);
/* the same after Springer et al. 1991, as listed by Vetter and Schumacher 2019 (Table 3), doi:10.1016/j.jpowsour.2019.227018; for water contents above 4 */
export const springer=(w,T)=>1e-10*(2.563-.33*w+.0264*w*w-6.71e-4*w**3)*Math.exp(2416*(1/303-1/T));
const WS=Array.from({length:81},(_,i)=>4+i/10),TS=Array.from({length:61},(_,i)=>30+i);
const nafion=el=>{const D=(w,t)=>water(w,t+273.15)*1e10,Q=(w,t)=>springer(w,t+273.15)*1e10,Y={min:0,max:16,ticks:[0,4,8,12,16],name:"الانتشارية (⁨10⁻¹⁰ m²/s⁩)"};
 curves(el,{id:"naf",key:[["nl","Goshtasbi وآخرون 2016"],["ol","Springer وآخرون 1991"]],controls:[["w","محتوى الماء λ",{min:4,max:12,step:.1,at:8},v=>fix(v,1)],["t","درجة الحرارة",{min:30,max:90,step:1,at:60},v=>`${$D(v)}<small> ⁦°C⁩</small>`]],
  charts:[["مقابل محتوى الماء","مخطط خطي: انتشارية الماء في Nafion مقابل محتوى الماء من 4 إلى 12، عند درجة الحرارة المختارة وعند 30 و50 و70 و⁨90 °C⁩",(s,{small})=>({H:small?320:360,right:50,X:{min:4,max:12,ticks:[4,6,8,10,12],name:"محتوى الماء λ"},Y,lines:[...[30,50,70,90].map(t=>({d:WS.map(w=>[w,D(w,t)]),c:"ref",end:`⁦${$D(t)} °C⁩`})),{d:WS.map(w=>[w,Q(w,s.t)]),c:"nit"},{d:WS.map(w=>[w,D(w,s.t)]),c:"net"}],now:s.w,nowMarks:[[Q(s.w,s.t),"nit"],[D(s.w,s.t),"net"]],xs:WS,marks:i=>[[D(WS[i],s.t),"net"],[Q(WS[i],s.t),"nit"]],tip:i=>`<p class="x">λ = ${$D(fix(WS[i],1))}،‏ ⁨${$D(s.t)} °C⁩</p>${$D(row(`⁦${$D(fix(D(WS[i],s.t),2))} · 10⁻¹⁰ m²/s⁩`,"Goshtasbi",'<i class="nl"></i>'))}${$D(row(`⁦${$D(fix(Q(WS[i],s.t),2))} · 10⁻¹⁰ m²/s⁩`,"Springer",'<i class="ol"></i>'))}`}),"w"],
   ["مقابل درجة الحرارة","مخطط خطي: انتشارية الماء في Nafion مقابل درجة الحرارة من 30 إلى ⁨90 °C⁩، عند محتوى الماء المختار وعند محتوى ماء 4 و12",(s,{small})=>({H:small?320:360,right:50,X:{min:30,max:90,ticks:[30,45,60,75,90],name:"درجة الحرارة ⁦(°C)⁩"},Y,lines:[...[4,12].map(w=>({d:TS.map(t=>[t,D(w,t)]),c:"ref",end:"λ = "+w})),{d:TS.map(t=>[t,Q(s.w,t)]),c:"nit"},{d:TS.map(t=>[t,D(s.w,t)]),c:"net"}],now:s.t,nowMarks:[[Q(s.w,s.t),"nit"],[D(s.w,s.t),"net"]],xs:TS,marks:i=>[[D(s.w,TS[i]),"net"],[Q(s.w,TS[i]),"nit"]],tip:i=>`<p class="x">⁨${$D(TS[i])} °C⁩،‏ λ = ${$D(fix(s.w,1))}</p>${$D(row(`⁦${$D(fix(D(s.w,TS[i]),2))} · 10⁻¹⁰ m²/s⁩`,"Goshtasbi",'<i class="nl"></i>'))}${$D(row(`⁦${$D(fix(Q(s.w,TS[i]),2))} · 10⁻¹⁰ m²/s⁩`,"Springer",'<i class="ol"></i>'))}`}),"t"]],
  values:s=>[["Goshtasbi وآخرون",fix(D(s.w,s.t),2),"· 10⁻¹⁰ m²/s"],["Springer وآخرون",fix(Q(s.w,s.t),2),"· 10⁻¹⁰ m²/s"]]})};

/* the membrane of my ohmic model in the form of Springer et al. 1991: water content and vapour pressure as listed by Dickinson and Smith 2020 (equations 21 and 18), doi:10.3390/membranes10110310,
 conductivity as listed by Vetter and Schumacher 2019 (Table 2); a: relative humidity from 0 to 1, T in K, t in °C */
export const MEM={water:a=>.043+17.81*a-39.85*a*a+36*a**3,sigma(a,T){return(.5139*this.water(a)-.326)*Math.exp(1268*(1/303-1/T))},          // S/m
 steam:t=>101.325*10**(-2.1794+.02953*t-9.1837e-5*t*t+1.4454e-7*t**3),loss(i,d,a,T){return 10*i*d/this.sigma(a,T)}};                         // kPa; mV for i in A/cm2 and d in µm
const HS=Array.from({length:81},(_,i)=>20+i),IS=Array.from({length:41},(_,i)=>i/20);
const membrane=el=>{const G=(h,t)=>MEM.sigma(h/100,t+273.15),U=(i,s,h=s.h)=>MEM.loss(i,s.d,h/100,s.t+273.15),mV=v=>`⁦${$D(fix(v,v<99.95?1:0))} mV⁩`;
 curves(el,{id:"mem",key:[["nl","إعدادك"],["rf","درجات حرارة أخرى، أو رطوبة 100%"]],controls:[["t","درجة الحرارة",{min:30,max:90,step:1,at:80},v=>`${$D(v)}<small> ⁦°C⁩</small>`],["h","الرطوبة النسبية للغاز",{min:20,max:100,step:1,at:80},v=>`${$D(v)}<small>%</small>`],["d","سماكة الغشاء",{min:15,max:200,step:5,at:50},v=>`${$D(v)}<small> µm</small>`],["i","كثافة التيار",{min:0,max:2,step:.05,at:1},v=>`${$D(fix(v,2))}<small> ⁦A/cm²⁩</small>`]],
  charts:[["موصلية الغشاء","مخطط خطي: موصلية Nafion مقابل الرطوبة النسبية من 20 إلى 100%، عند درجة الحرارة المختارة وعند 30 و60 و⁨90 °C⁩",(s,{small})=>({H:small?320:360,right:50,X:{min:20,max:100,ticks:[20,40,60,80,100],name:"الرطوبة النسبية (%)"},Y:{min:0,max:15,ticks:[0,3,6,9,12,15],name:"الموصلية (S/m)"},lines:[...[30,60,90].map(t=>({d:HS.map(h=>[h,G(h,t)]),c:"ref",end:`⁦${$D(t)} °C⁩`})),{d:HS.map(h=>[h,G(h,s.t)]),c:"net"}],now:s.h,nowMarks:[[G(s.h,s.t),"net"]],xs:HS,marks:i=>[[G(HS[i],s.t),"net"]],tip:i=>`<p class="x">رطوبة ${$D(HS[i])}%،‏ ⁨${$D(s.t)} °C⁩</p>${$D(row(`⁦${$D(fix(G(HS[i],s.t),2))} S/m⁩`,"",'<i class="nl"></i>'))}`}),"h"],
   ["الجهد المفقود فيه","مخطط خطي: الجهد المفقود في الغشاء مقابل كثافة التيار من 0 إلى ⁨2 A/cm²⁩، عند الإعداد المختار وعند رطوبة 100%",(s,{small})=>{const top=[20,50,100,200,500,1000,2000,5000].find(v=>v>=U(2,s))||10000;return{H:small?320:360,right:50,X:{min:0,max:2,ticks:[0,.5,1,1.5,2],name:"كثافة التيار (A/cm²)"},Y:{min:0,max:top,ticks:[0,1,2,3,4,5].map(k=>k*top/5),name:"الجهد المفقود (mV)"},lines:[...(s.h<100?[{d:IS.map(i=>[i,U(i,s,100)]),c:"ref",end:"100%"}]:[]),{d:IS.map(i=>[i,U(i,s)]),c:"net",end:s.h+"%"}],now:s.i,nowMarks:[[U(s.i,s),"net"]],xs:IS,marks:i=>[[U(IS[i],s),"net"]],tip:i=>`<p class="x">⁦${$D(fix(IS[i],2))} A/cm²⁩</p>${$D(row(mV(U(IS[i],s)),"",'<i class="nl"></i>'))}`}},"i"]],
  values:s=>{const g=G(s.h,s.t),u=U(s.i,s);return[["الجهد المفقود في الغشاء",fix(u,u<99.95?1:0),"mV"],["الموصلية",fix(g,g<9.95?2:1),"S/m"],["جزيئات الماء لكل مجموعة حمضية،‏ λ",fix(MEM.water(s.h/100),1),""],["بخار الماء في الغاز",fix(MEM.steam(s.t)*s.h/100,1),"kPa"]]}})};

/* one aerated tank with the activated sludge model no. 1 (ASM1), as in the corrected copy of my code: matrix, influent, volume and flow of the benchmark BSM1 (report LTH-IEA-7229),
 original parameters at 20 °C with their temperature factors (Hauduc et al. 2011, Petersen et al. 2002). steady(T, kla, age) returns the state in which nothing changes any more */
export const ASM={V:5999,Q:18446,sat:8,feed:[69.5,202.32,28.17,0,0,0,31.56,6.95,10.59,30,51.2,7],solid:[0,1,1,1,0,0,0,0,1,0,1,0],
 par(T){const k=(v,f)=>v*f**(T-20);return{YH:.67,YA:.24,fP:.08,iB:.086,iP:.06,mH:k(6,1.072),KS:20,KO:.2,KN:.5,bH:k(.62,1.12),mA:k(.8,1.103),KA:1,KOA:.4,bA:k(.15,1.116),ng:.8,ka:k(.08,1.072),kh:k(3,1.116),KX:k(.03,1.116),nh:.4}},
 // change of the twelve components by the eight processes, g/(m3 d); order: S_S, X_S, X_BH, X_BA, S_O, S_NO, S_NH, S_ND, X_ND, S_I, X_I, S_ALK
 react(c,p){const [s,xs,bh,ba,o,no,nh,nd,xnd]=c,m=s/(p.KS+s),a=o/(p.KO+o),x=p.KO/(p.KO+o)*no/(p.KN+no),r1=p.mH*m*a*bh,r2=p.mH*m*x*p.ng*bh,r3=p.mA*nh/(p.KA+nh)*o/(p.KOA+o)*ba,r4=p.bH*bh,r5=p.bA*ba,r6=p.ka*nd*bh,r7=p.kh*xs/(p.KX*bh+xs)*(a+p.nh*x)*bh,r8=r7*xnd/xs,N=p.iB-p.fP*p.iP,y=(1-p.YH)/(2.86*p.YH);
  return[r7-(r1+r2)/p.YH,(1-p.fP)*(r4+r5)-r7,r1+r2-r4,r3-r5,-(1-p.YH)/p.YH*r1-(4.57-p.YA)/p.YA*r3,r3/p.YA-y*r2,r6-p.iB*(r1+r2)-(p.iB+1/p.YA)*r3,r8-r6,N*(r4+r5)-r8,0,p.fP*(r4+r5),-p.iB/14*r1+(y/14-p.iB/14)*r2-(p.iB/14+1/(7*p.YA))*r3+r6/14]},
 steady(T,kla,age){const p=this.par(T),n=9,D=this.solid.map(z=>z?1/age:this.Q/this.V),F=this.feed.map(v=>v*this.Q/this.V),f=c=>{const d=this.react(c,p);for(let i=0;i<12;i++)d[i]+=F[i]-D[i]*c[i];d[4]+=kla*(this.sat-c[4]);return d};
  let c=[5,80,2000,150,2,10,5,1,4],dt=.02;
  for(let k=0;k<200;k++){const y=f(c);if(dt>1e4&&Math.max(...y.slice(0,n).map(Math.abs))<1e-7)break;                                   // implicit steps in time that grow, so that the tank ends in the state it would really reach
   const A=c.map((v,j)=>{const h=1e-6*Math.max(1e-3,v),q=c.slice();q[j]+=h;const z=f(q);return z.slice(0,n).map((w,i)=>(w-y[i])/h)}),M=c.map((_,i)=>[...c.map((_,j)=>(i===j?1/dt:0)-A[j][i]),y[i]]);
   for(let i=0;i<n;i++){let b=i;for(let r=i+1;r<n;r++)if(Math.abs(M[r][i])>Math.abs(M[b][i]))b=r;[M[i],M[b]]=[M[b],M[i]];for(let r=i+1;r<n;r++){const g=M[r][i]/M[i][i];if(g)for(let j=i;j<=n;j++)M[r][j]-=g*M[i][j]}}
   const s=[];for(let i=n-1;i>=0;i--){let v=M[i][n];for(let j=i+1;j<n;j++)v-=M[i][j]*s[j];s[i]=v/M[i][i]}
   const bad=c.some((v,i)=>v+s[i]<0&&v>1e-6&&v+s[i]<-.5*v);if(bad&&dt>1e-6){dt/=4;continue}
   c=c.map((v,i)=>Math.max(1e-12,v+s[i]));dt*=1.8}
  const d=this.react(c,p);return[...c,this.feed[9],(F[10]+d[10])/D[10],(F[11]+d[11])/D[11]]}};
const AGE=Array.from({length:29},(_,i)=>i+2),KLA=Array.from({length:27},(_,i)=>100+10*i);
const tank=el=>{const seen=new Map(),at=(t,k,a)=>{const id=t+"/"+k+"/"+a;if(!seen.has(id))seen.set(id,ASM.steady(t,k,a));return seen.get(id)},S2=[["net",6,"NH₄⁺","ammonium","nl"],["nit",5,"NO₃⁻","nitrate","ol"]];
 const chart=(X,xs,f,now,x)=>({H:360,right:46,X,Y:{min:0,max:50,ticks:[0,10,20,30,40,50],name:"النيتروجين في الماء الخارج (g/m³)"},lines:S2.map(([c,i,n])=>({d:xs.map(x=>[x,f(x)[i]]),c,end:n})),now,nowMarks:S2.map(([c,i])=>[f(now)[i],c]),xs,marks:k=>S2.map(([c,i])=>[f(xs[k])[i],c]),tip:k=>`<p class="x">${$D(x(xs[k]))}</p>${S2.map(([,i,,n,l])=>row(`⁦${$D(fix(f(xs[k])[i],1))} g/m³⁩`,n,`<i class="${l}"></i>`)).join("")}`});
 curves(el,{id:"asm",key:[["nl","الأمونيوم"],["ol","النترات"]],controls:[["k","التهوية (معامل انتقال الأكسجين)",{min:100,max:360,step:10,at:240},v=>`${$D(v)}<small> في اليوم</small>`],["a","عمر الحمأة",{min:2,max:30,step:1,at:15},v=>`${$D(v)}<small> يوم</small>`],["t","درجة الحرارة",{min:10,max:20,step:1,at:20},v=>`${$D(v)}<small> ⁦°C⁩</small>`]],
  charts:[["مقابل عمر الحمأة","مخطط خطي: الأمونيوم والنترات في الماء الخارج مقابل عمر الحمأة من 2 إلى 30 يومًا، عند التهوية ودرجة الحرارة المختارتين",s=>chart({min:2,max:30,ticks:[2,5,10,15,20,25,30],name:"عمر الحمأة (يوم)"},AGE,a=>at(s.t,s.k,a),s.a,a=>`${$P(a,"يوم واحد|يومان|# أيام|# يومًا")}`),"a"],
   ["مقابل التهوية","مخطط خطي: الأمونيوم والنترات في الماء الخارج مقابل معامل انتقال الأكسجين من 100 إلى 360 في اليوم، عند عمر الحمأة ودرجة الحرارة المختارين",s=>chart({min:100,max:360,ticks:[100,150,200,250,300,360],name:"معامل انتقال الأكسجين (⁨1/⁩يوم)"},KLA,k=>at(s.t,k,s.a),s.k,k=>`${$D(k)} في اليوم`),"k"]],
  values:s=>{const c=at(s.t,s.k,s.a);return[["الأمونيوم في الماء الخارج",fix(c[6],2),"g N/m³"],["النترات في الماء الخارج",fix(c[5],1),"g N/m³"],["الأكسجين في الحوض",fix(c[4],2),"g/m³"],["المواد الصلبة في الحوض",fix(.75e-3*(c[1]+c[2]+c[3]+c[10]),1),"kg/m³"],["المادة العضوية الذائبة في الماء الخارج",fix(c[0]+c[9],1),"⁦g COD/m³⁩"]]}})};

/* carbon monoxide on CuCl/Y: the Langmuir and the Sips equation with the constants of Gao et al. 2016, doi:10.1016/j.cej.2016.01.054, one set for each temperature in K;
 the exponent 1/n as in equation 3 of doi:10.1039/C6RA03116A; p in kPa, amounts in mmol/g */
export const CUY={L:{303:[2.99,.0979],313:[2.84,.086],323:[2.66,.0792],333:[2.56,.058]},S:{303:[2.99,.0961,.993],313:[2.78,.0562,.859],323:[2.6,.0479,.84],333:[2.49,.0352,.848]},
 langmuir(p,T){const [q,b]=this.L[T];return q*b*p/(1+b*p)},sips(p,T){const [q,b,n]=this.S[T],x=b*p**(1/n);return q*x/(1+x)}};
const CT=[303,313,323,333],PS=[...Array(20).keys(),...Array.from({length:97},(_,i)=>20+5*i)];
const cuy=el=>{const Y={min:0,max:3.5,ticks:[0,.5,1,1.5,2,2.5,3,3.5],name:"CO المأخوذ (mmol/g)"},both=(p,t)=>[[CUY.langmuir(p,t),"net"],[CUY.sips(p,t),"nit"]],
  two=(p,t)=>both(p,t).map(([q,c])=>row(`⁦${$D(fix(q,2))} mmol/g⁩`,c==="net"?"Langmuir":"Sips",`<i class="${c==="net"?"nl":"ol"}"></i>`)).join(""),pair=(P,f)=>["sips","langmuir"].map(k=>({d:P.map(x=>f(k,x)),c:k==="sips"?"nit":"net"}));
 curves(el,{id:"cuy",key:[["nl","Langmuir"],["ol","Sips"],["rf","درجات حرارة أخرى (Langmuir)"]],controls:[["t","درجة الحرارة",{min:303,max:333,step:10,at:313},v=>`${$D(v)}<small> K</small>`],["p","ضغط CO",{min:0,max:500,step:5,at:100},v=>`${$D(v)}<small> kPa</small>`]],
  charts:[["مقابل الضغط","مخطط خطي: أول أكسيد الكربون الذي يأخذه CuCl/Y مقابل الضغط من 0 إلى ⁨500 kPa⁩، بمعادلتي Langmuir وSips عند درجة الحرارة المختارة، وبمعادلة Langmuir عند الدرجات الثلاث الأخرى",(s,{small})=>{const O=CT.filter(t=>t!==s.t);return{H:small?320:360,right:50,X:{min:0,max:500,ticks:[0,100,200,300,400,500],name:"ضغط CO (kPa)"},Y,lines:[...O.map((t,i)=>({d:PS.map(p=>[p,CUY.langmuir(p,t)]),c:"ref",end:i===1?"":`⁦${$D(t)} K⁩`})),...pair(PS,(k,p)=>[p,CUY[k](p,s.t)])],now:s.p,nowMarks:both(s.p,s.t).reverse(),xs:PS,marks:i=>both(PS[i],s.t),tip:i=>`<p class="x">⁦${$D(PS[i])} kPa, ${$D(s.t)} K⁩</p>${$D(two(PS[i],s.t))}`}},"p"],
   ["مقابل درجة الحرارة","مخطط خطي: أول أكسيد الكربون الذي يأخذه CuCl/Y عند الضغط المختار وعند 303 و313 و323 و⁨333 K⁩، بمعادلتي Langmuir وSips",(s,{small})=>({H:small?320:360,X:{min:303,max:333,ticks:CT,name:"درجة الحرارة (K)"},Y,lines:pair(CT,(k,t)=>[t,CUY[k](s.p,t)]),points:CT.flatMap(t=>both(s.p,t).reverse().map(([y,c])=>({x:t,y,c}))),now:s.t,nowMarks:both(s.p,s.t).reverse(),xs:CT,marks:i=>both(s.p,CT[i]),tip:i=>`<p class="x">⁦${$D(CT[i])} K, ${$D(s.p)} kPa⁩</p>${$D(two(s.p,CT[i]))}`}),"t"]],
  values:s=>{const q=CUY.langmuir(s.p,s.t);return[["معادلة Langmuir",fix(q,2),"mmol/g"],["معادلة Sips",fix(CUY.sips(s.p,s.t),2),"mmol/g"],["الضغط عند نصف الحمولة (Langmuir)",fix(1/CUY.L[s.t][1],1),"kPa"],["CO في ⁨1 kg⁩ من المازّ (Langmuir)",fix(28.01*q,0),"g"]]}})};

const MODEL={net:["pem-stack",net],hor:[null,hor],nafion:[null,nafion],membrane:[null,membrane],tank:[null,tank],cuy:[null,cuy]};
export const load=el=>{const [file,build]=MODEL[el.dataset.model];return (file?fetch(`../assets/data/${file}.json`).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}):Promise.resolve()).then(D=>build(el,D)).catch(err=>{console.warn(err);el.classList.add("none")})};
/* made by a program from /assets/js/models.js, sha256 4a6904d5343bf20e */
