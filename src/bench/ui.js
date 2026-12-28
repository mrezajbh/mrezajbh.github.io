// Process bench: the interface. Tabs, inputs, result tiles, charts and tables.
// Text goes into the page with textContent only.
import {UNITS,defaults} from "./units.js";
import {fx,sg} from "./fmt.js";
import {makeStage} from "./stage.js";
import {playable} from "../sweep.js";

const NS="http://www.w3.org/2000/svg";
const set=(e,a)=>{for(const k in a){const v=a[k];if(v==null||v===false)continue;
  if(k==="text")e.textContent=v;else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?"":v)}return e};
const add=(e,k)=>{for(const c of k.flat(3))if(c!=null&&c!==false&&c!=="")e.append(c);return e};
const h=(t,a,...k)=>add(set(document.createElement(t),a||{}),k);
const s=(t,a,...k)=>add(set(document.createElementNS(NS,t),a||{}),k);
const COL=["var(--s1)","var(--s2)","var(--s3)","var(--s4)"];
let uid=0;

/* ---------- scales and ticks ---------- */
const lg=Math.log10;
const scale=(ax,lo,hi)=>ax.log?v=>lo+(lg(v)-lg(ax.min))/(lg(ax.max)-lg(ax.min))*(hi-lo):v=>lo+(v-ax.min)/(ax.max-ax.min)*(hi-lo);
const unscale=(ax,lo,hi)=>ax.log?p=>10**(lg(ax.min)+(p-lo)/(hi-lo)*(lg(ax.max)-lg(ax.min))):p=>ax.min+(p-lo)/(hi-lo)*(ax.max-ax.min);
const niceStep=(span,n)=>{const raw=span/n,p=10**Math.floor(lg(raw)),f=raw/p;return (f<1.5?1:f<3?2:f<7?5:10)*p};
function ticks(ax,n=5){
  if(ax.log){const a=Math.floor(lg(ax.min)+1e-9),b=Math.ceil(lg(ax.max)-1e-9),m=b-a<4&&!ax.decades?[1,2,5]:[1],out=[];   // few decades: also 2 and 5
    for(let e=a;e<=b;e++)for(const k of m){const v=+(k*10**e).toPrecision(12);if(v>=ax.min*(1-1e-9)&&v<=ax.max*(1+1e-9))out.push(v)}return out}
  const st=niceStep(ax.max-ax.min,n),out=[];for(let v=Math.ceil(ax.min/st-1e-9)*st;v<=ax.max+st*1e-6;v+=st)out.push(+v.toPrecision(12));return out}
const tickFmt=(ax,tk)=>{if(ax.tf||ax.f)return ax.tf||ax.f;if(ax.log)return v=>sg(v,1);
  const st=tk.length>1?Math.abs(tk[1]-tk[0]):1,d=Math.max(0,-Math.floor(lg(st)+1e-9));return v=>fx(v,d)};
const valFmt=ax=>ax.f||(v=>fx(v,ax.d==null?2:ax.d));
function interp(pts,x,log){const n=pts.length;if(!n||x<pts[0][0]||x>pts[n-1][0])return null;
  let lo=0,hi=n-1;while(hi-lo>1){const m=(lo+hi)>>1;if(pts[m][0]<=x)lo=m;else hi=m}
  const [x0,y0]=pts[lo],[x1,y1]=pts[hi];if(x1===x0)return y0;
  const t=log?(Math.log(x)-Math.log(x0))/(Math.log(x1)-Math.log(x0)):(x-x0)/(x1-x0);return y0+t*(y1-y0)}

/* ---------- lines that take time: computed in slices, the last result stays on screen meanwhile ---------- */
function queueLazy(host,l){const st=host._lz;if(st.pending===l.lazy.key)return;st.pending=l.lazy.key;clearTimeout(st.timer);
  const {key,xs,f}=l.lazy,out=[];let i=0;
  const step=()=>{const t0=performance.now();while(i<xs.length&&performance.now()-t0<10){out.push([xs[i],f(xs[i])]);i++}
    if(st.pending!==key)return;
    if(i<xs.length)st.timer=setTimeout(step,0);else{st[l.n]={key,pts:out};st.pending=null;if(host.isConnected)drawChart(host,host._c)}};
  st.timer=setTimeout(step,80)}

/* ---------- line chart with crosshair, legend and table view ----------
   lines: the model, or a measured series (marks: its points; fill: the area above zero; tag: in a wide chart its name stands at its right end, and the legend goes when all have one); cloud: measured curves, thin and neutral;
   scat: published results, one mark each (hollow with a catalyst), [x, y, name]; dots: single values from papers, [x, y, name, standard deviation] */
const reach=(c,x)=>{const v=c.cloud.sets.map(p=>interp(p,x)).filter(y=>y!=null);return v.length?[Math.min(...v),Math.max(...v),v.length]:null};   // lowest, highest and number of measured curves at x
function drawChart(host,c){
  host._c=c;host._lz=host._lz||{};
  if(!host._plot){host.textContent="";   // header, legend and table shell: built once per chart
    host._h=h(host._ht||"h4");host._sub=h("p",{class:"sub"});host._lg=h("ul",{class:"b-lg"});host._plot=h("div",{class:"b-plot"});
    host._tv=h("details",{class:"b-tv"},h("summary",{text:"Data table"}),host._tw=h("div",{class:"tw"}));
    host._tv.addEventListener("toggle",()=>{if(host._tv.open)host._fill()});
    add(host,[host._h,host._sub,host._lg,host._plot,host._tv])}
  const lines=c.lines.map(l=>{if(!l.lazy)return l;const e=host._lz[l.n];if(e&&e.key===l.lazy.key)return {...l,pts:e.pts};queueLazy(host,l);return {...l,pts:e?e.pts:[],stale:true}});
  const W=Math.max(260,Math.round(host._plot.clientWidth)),small=W<440,H=small?236:276;
  const X={...c.x},Y={...c.y};
  if(Y.max==null){let m=0;for(const l of lines)for(const p of l.pts)if(p[1]>m)m=p[1];if(c.now&&c.now.y>m)m=c.now.y;for(const r of c.refs||[])if(r.y>m)m=r.y;for(const p of c.cloud?c.cloud.sets:[])for(const q of p)if(q[1]>m)m=q[1];
    const st=niceStep((m-Y.min)||1,4);Y.max=Y.min+Math.ceil((m-Y.min)/st-1e-9)*st;if(Y.max-m<st*0.12)Y.max+=st}
  const yt=ticks(Y,small?4:5),xt0=ticks(X,small?4:6),yf=tickFmt(Y,yt),xf=tickFmt(X,xt0);
  const ml=Math.max(34,12+6.7*Math.max(...yt.map(v=>yf(v).length))),mr=18,mt=30,mb=40,x0=ml,x1=W-mr,y0=H-mb,y1=mt;
  const sx=scale(X,x0,x1),sy=scale(Y,y0,y1),ux=unscale(X,x0,x1),vx=valFmt(X),vy=valFmt(Y);
  const xt=[];for(const v of xt0)if(!xt.length||sx(v)-sx(xt[xt.length-1])>=(small?46:54))xt.push(v);   // drop labels that would touch
  const id="bch"+(++uid),clampY=y=>Math.max(Y.min,Math.min(Y.max,y));

  host._h.textContent=c.t;host._sub.textContent=c.sub||"";
  const lgd=host._lg,tags=!small;lgd.textContent="";
  if((lines.length+(c.dots||[]).length>1||c.band||c.cloud||c.scat)&&!(tags&&lines.every(l=>l.tag))){
    for(const l of lines)lgd.append(h("li",null,h("i",{style:`--c:${COL[l.c]}`}),l.n));
    if(c.cloud)lgd.append(h("li",null,h("i",{class:"cl"}),c.cloud.n));
    for(const [k,n,p] of c.scat?c.scat.sets:[])if(p.length)lgd.append(h("li",null,h("i",{class:"sc"+(k?" h":"")}),n));
    for(const d of c.dots||[])lgd.append(h("li",null,h("i",{class:"d",style:`--c:${COL[d.c]}`}),d.n));
    if(c.band)lgd.append(h("li",null,h("i",{class:"bd"}),c.band.l));
    if(c.now)lgd.append(h("li",null,h("i",{class:"o"}),"Your operating point"))}
  lgd.hidden=!lgd.childElementCount;

  const svg=s("svg",{class:"b-svg",viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:"img",tabindex:"0","aria-label":`${c.t}. ${c.sub||""} Use the left and right arrow keys to read values, or open the data table below.`});
  svg.append(s("clipPath",{id},s("rect",{x:x0,y:y1-2,width:x1-x0,height:y0-y1+4})),s("clipPath",{id:id+"m"},s("rect",{x:x0-5,y:y1-5,width:x1-x0+10,height:y0-y1+10})));   // m: marks on the edge stay whole
  /* grid and axes */
  for(const v of yt){const y=sy(v);svg.append(s("line",{class:v===Y.min?"ax":"g",x1:x0,x2:x1,y1:y,y2:y}),s("text",{x:x0-8,y,dy:"0.32em","text-anchor":"end",text:yf(v)}))}
  if(yt[0]!==Y.min)svg.append(s("line",{class:"ax",x1:x0,x2:x1,y1:y0,y2:y0}));
  for(const v of xt){const x=sx(v),last=x>x1-18;svg.append(s("line",{class:"ax",x1:x,x2:x,y1:y0,y2:y0+4}),s("text",{x:last?x1:x,y:y0+17,"text-anchor":last?"end":"middle",text:xf(v)}))}
  svg.append(s("text",{class:"at",x:0,y:13,text:Y.l}),s("text",{class:"at",x:(x0+x1)/2,y:H-5,"text-anchor":"middle",text:X.l}));
  /* literature band */
  if(c.band){const b=c.band,bx=sx(b.x0),bw=sx(b.x1)-bx,by=sy(b.y1),bh=sy(b.y0)-by;
    svg.append(s("rect",{class:"band",x:bx,y:by,width:bw,height:bh,rx:3}))}
  /* measured curves and published results: neutral, under everything else */
  if(c.cloud){const q=s("g",{class:"cl","clip-path":`url(#${id})`});for(const p of c.cloud.sets)q.append(s("path",{d:"M"+p.map(([x,y])=>sx(x).toFixed(1)+","+sy(y).toFixed(1)).join("L")}));svg.append(q)}
  const spots=[];
  if(c.scat){const q=s("g",{"clip-path":`url(#${id}m)`});for(const [k,,p] of c.scat.sets)for(const [x,y,n] of p){const o=s("circle",{class:"sc"+(k?" h":""),cx:sx(x).toFixed(1),cy:sy(y).toFixed(1),r:k?3:3.4});q.append(o);spots.push([sx(x),sy(y),x,y,k,o,n])}svg.append(q)}
  /* reference lines: under the data lines */
  const refLabels=[];
  for(const r of c.refs||[]){
    if(r.y!=null){const y=sy(r.y),up=y-y1>20;svg.append(s("line",{class:"ref",x1:x0,x2:x1,y1:y,y2:y}));refLabels.push(s("text",{class:"rl",x:x1-2,y:up?y-6:y+14,"text-anchor":"end",text:r.l}))}
    else{const x=sx(r.x),right=x<x1-150;svg.append(s("line",{class:"ref",x1:x,x2:x,y1:y0,y2:y1}));refLabels.push(s("text",{class:"rl",x:right?x+6:x-6,y:y1+11,"text-anchor":right?"start":"end",text:r.l}))}}
  /* data lines */
  const g=s("g",{"clip-path":`url(#${id})`});svg.append(g);
  const path=pts=>{let d="",pen=false;for(const [x,y] of pts){if(!Number.isFinite(y)||(X.log&&x<=0)||(Y.log&&y<=0)){pen=false;continue}d+=(pen?"L":"M")+sx(x).toFixed(1)+","+sy(y).toFixed(1);pen=true}return d};
  for(const l of lines)if(l.fill){let d="";l.pts.forEach(([x,y],i)=>{const q=l.pts[i-1];if(q&&q[1]>0&&y<=0)d+="L"+sx(q[0]+(x-q[0])*q[1]/(q[1]-y)).toFixed(1)+","+sy(0).toFixed(1);if(y>0)d+=(d?"L":`M${sx(x).toFixed(1)},${sy(0).toFixed(1)}L`)+sx(x).toFixed(1)+","+sy(y).toFixed(1)});if(d)g.append(s("path",{class:"ar",d:d+"Z",fill:COL[l.c]}))}
  for(const l of lines){if(l.pre)g.append(s("path",{class:"ln",d:path(l.pre),stroke:COL[l.c]}));
    if(l.pts.length)g.append(s("path",{class:"ln",d:path(l.pts),stroke:COL[l.c],opacity:l.stale?0.35:null}));
    if(l.marks){const q=s("g",{"clip-path":`url(#${id}m)`});for(const [x,y] of l.pts)q.append(s("circle",{class:"mk",cx:sx(x).toFixed(1),cy:sy(y).toFixed(1),r:3.2,fill:COL[l.c]}));svg.append(q)}
    if(l.tag&&tags){const [x,y]=l.pts[l.pts.length-1],y2=interp(l.pts,ux(sx(x)-6.8*l.n.length),X.log)||y;refLabels.push(s("text",{class:"rl",x:sx(x)-2,y:Math.min(sy(y),sy(y2))-7,"text-anchor":"end",text:l.n}))}}
  for(const t of refLabels)svg.append(t);
  /* markers */
  const dia=(x,y,r)=>`M${x},${y-r}L${x+r},${y}L${x},${y+r}L${x-r},${y}Z`;
  for(const d of c.dots||[])for(const [px,py,,sd] of d.pts){const x=sx(px),y=sy(py);
    if(sd){const a=sy(py+sd),b=sy(py-sd);svg.append(s("path",{class:"eb",d:`M${x},${a}V${b}M${x-5},${a}h10M${x-5},${b}h10`,stroke:COL[d.c]}))}
    svg.append(d.shape==="d"?s("path",{class:"pt",d:dia(x,y,6),fill:COL[d.c]}):s("circle",{class:"pt",cx:x,cy:y,r:4.5,fill:COL[d.c]}))}
  if(c.end){const y=sy(c.end.y);svg.append(s("circle",{class:"pt",cx:x0,cy:y,r:4.5,fill:COL[1]}),s("text",{class:"nl",x:x0+10,y:y>y1+24?y-9:y+17,text:c.end.l}))}
  if(c.now&&Number.isFinite(c.now.y)){const x=sx(c.now.x),y=sy(clampY(c.now.y)),left=x>x1-(small?96:130),low=y<y1+22;
    svg.append(s("circle",{class:"halo",cx:x,cy:y,r:9}),s("circle",{class:"now",cx:x,cy:y,r:5}),s("text",{class:"nl",x:left?x-12:x+12,y:low?y+18:y-10,"text-anchor":left?"end":"start",text:c.now.l}))}
  /* crosshair layer */
  const cross=s("line",{class:"ch",y1,y2:y0,visibility:"hidden"}),marks=s("g",{visibility:"hidden"});svg.append(cross,marks);
  const tt=host._tt||(host._tt=h("div",{class:"b-tt",hidden:true}));
  const old=host._plot.querySelector("svg");if(old)old.replaceWith(svg);else host._plot.append(svg);if(!tt.isConnected)host._plot.append(tt);

  let cx=null;
  let hot=null;const heat=o=>{if(hot)hot[5].classList.remove("on");hot=o;if(o)o[5].classList.add("on")};
  const hide=()=>{cx=null;heat(null);cross.setAttribute("visibility","hidden");marks.setAttribute("visibility","hidden");tt.hidden=true};
  const showAt=(xv,near)=>{heat(near||null);cx=Math.max(X.min,Math.min(X.max,xv));const px=sx(cx);
    cross.setAttribute("x1",px);cross.setAttribute("x2",px);cross.setAttribute("visibility","visible");
    marks.textContent="";tt.textContent="";tt.append(h("div",{class:"x",text:`${X.l}: ${vx(cx)}`}));let rows=0;
    for(const l of lines){const y=interp(l.pts,cx,X.log);if(y==null||!Number.isFinite(y))continue;rows++;
      marks.append(s("circle",{class:"pt",cx:px,cy:sy(clampY(y)),r:4,fill:COL[l.c]}));
      tt.append(h("div",{class:"r"},h("i",{style:`--c:${COL[l.c]}`}),h("b",{text:vy(y)}),h("span",{text:l.n})))}
    const m=c.cloud&&reach(c,cx);if(m){rows++;tt.append(h("div",{class:"r"},h("i",{class:"cl"}),h("b",{text:m[2]>1?`${vy(m[0])} to ${vy(m[1])}`:vy(m[0])}),h("span",{text:`measured, ${m[2]} curve${m[2]>1?"s":""}`})))}
    if(near){rows++;tt.append(h("div",{class:"r"},h("i",{class:"sc"+(near[4]?" h":"")}),h("b",{text:c.scat.say(near[2],near[3])}),h("span",{text:near[6]||"published result"+(near[4]?", with a catalyst":"")})))}
    for(const d of c.dots||[])for(const [dx,dy,dn,sd] of d.pts)if(Math.abs(sx(dx)-px)<14){rows++;tt.append(h("div",{class:"r"},h("i",{class:"d",style:`--c:${COL[d.c]}`}),h("b",{text:vy(dy)+(sd?` ± ${vy(sd)}`:"")}),h("span",{text:dn||d.n})))}
    for(const r of c.refs||[])if(r.y!=null)tt.append(h("div",{class:"r"},h("i",{class:"ref"}),h("b",{text:vy(r.y)}),h("span",{text:r.l.replace(/,\s*[\d.,]+\s*\S*$/,"")})));
    if(!rows)tt.append(h("div",{class:"r"},h("span",{text:"No line at this value"})));
    marks.setAttribute("visibility","visible");tt.hidden=false;   // measured at the left edge, where nothing squeezes it
    tt.style.left="0px";const tw=tt.offsetWidth,right=px+14+tw<=W;tt.style.left=(right?px+14:Math.max(0,px-14-tw))+"px";tt.style.top=(y1+2)+"px"};
  const at=ev=>{const r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*W,y=(ev.clientY-r.top)/r.height*H;let best=null,d=16*16;
    for(const o of spots){const q=(o[0]-x)**2+(o[1]-y)**2;if(q<d){d=q;best=o}}showAt(best?best[2]:ux(x),best)};   // a published result close to the pointer is named
  svg.addEventListener("pointermove",at);
  svg.addEventListener("pointerdown",at);
  svg.addEventListener("pointerleave",()=>{if(document.activeElement!==svg)hide()});
  svg.addEventListener("focus",()=>{if(cx==null&&svg.matches(":focus-visible"))showAt(c.now?c.now.x:ux((x0+x1)/2))});
  svg.addEventListener("blur",hide);
  svg.addEventListener("keydown",ev=>{const stp=(x1-x0)/40,p=sx(cx==null?(c.now?c.now.x:ux((x0+x1)/2)):cx);
    const to={ArrowLeft:p-stp,ArrowRight:p+stp,Home:x0,End:x1}[ev.key];
    if(to!=null){ev.preventDefault();showAt(ux(Math.max(x0,Math.min(x1,to))))}else if(ev.key==="Escape")hide()});

  /* table view: the same numbers without a pointer */
  function fillTable(){const tw=host._tw;tw.textContent="";const n=11,xs=Array.from({length:n},(_,i)=>ux(x0+(x1-x0)*i/(n-1)));
    const t=h("table",null,h("caption",{text:c.t}),h("thead",null,h("tr",null,h("th",{scope:"col",text:X.l}),lines.map(l=>h("th",{scope:"col",text:l.n+(lines.length===1&&!c.cloud?" · "+Y.l:"")})),c.cloud?["Measured, lowest","Measured, highest","Measured curves"].map(t=>h("th",{scope:"col",text:t})):null)));
    const tb=h("tbody");for(const x of xs){const ys=lines.map(l=>interp(l.pts,x,X.log)),ok=y=>y!=null&&Number.isFinite(y),m=c.cloud&&reach(c,x);if(!ys.some(ok)&&!m)continue;   // no line reaches this value: leave the row out
      tb.append(h("tr",null,h("th",{scope:"row",text:vx(x)}),ys.map(y=>h("td",{text:ok(y)?vy(y):"–"})),c.cloud?(m?[vy(m[0]),vy(m[1]),m[2]]:["–","–","0"]).map(t=>h("td",{text:t})):null))}
    t.append(tb);tw.append(t);
    const pts=[];if(c.now&&Number.isFinite(c.now.y))pts.push(["Your operating point",vx(c.now.x),vy(c.now.y)]);if(c.end)pts.push(["After cooling","300 K",vy(c.end.y)]);
    for(const d of c.dots||[])for(const [dx,dy,dn,sd] of d.pts)pts.push([dn||d.n,vx(dx),vy(dy)+(sd?` ± ${vy(sd)}`:"")]);
    for(const r of c.refs||[])pts.push([r.l,r.x!=null?vx(r.x):"–",r.y!=null?vy(r.y):"–"]);
    if(c.band)pts.push([c.band.l,`${vx(c.band.x0)} to ${vx(c.band.x1)}`,`${vy(c.band.y0)} to ${vy(c.band.y1)}`]);
    if(pts.length)tw.append(h("table",{class:"pts"},h("caption",{text:"Points and reference values"}),h("thead",null,h("tr",null,h("th",{scope:"col",text:"Item"}),h("th",{scope:"col",text:X.l}),h("th",{scope:"col",text:Y.l}))),
      h("tbody",null,pts.map(p=>h("tr",null,h("th",{scope:"row",text:p[0]}),h("td",{text:p[1]}),h("td",{text:p[2]}))))));
    if(c.scat)tw.append(h("div",{class:"long",tabindex:"0",role:"region","aria-label":"Published results"},h("table",{class:"pts"},h("caption",{text:c.scat.cap}),h("thead",null,h("tr",null,["Published result",X.l,Y.l].map(t=>h("th",{scope:"col",text:t})))),
      h("tbody",null,c.scat.sets.flatMap(([,n,p])=>p.map(q=>[q[2]||n,q[0],q[1]])).sort((a,b)=>a[1]-b[1]).map(p=>h("tr",null,h("th",{scope:"row",text:p[0]}),h("td",{text:vx(p[1])}),h("td",{text:vy(p[2])})))))))}
  host._fill=fillTable;if(host._tv.open)fillTable();
}

/* ---------- one whole split into parts: a tall segmented bar ---------- */
function drawBar(host,b){
  const tot=b.parts.reduce((a,p)=>a+Math.max(0,p.v),0),val=v=>fx(v,b.d);
  if(!host._bar){host.textContent="";host._h=h(host._ht||"h4");host._sub=h("p",{class:"sub"});host._bar=h("div",{class:"b-sb",role:"group"});host._lg=h("ul",{class:"b-lg sw"});host._tt=h("div",{class:"b-tt",hidden:true});
    host._tv=h("details",{class:"b-tv"},h("summary",{text:"Data table"}),host._tw=h("div",{class:"tw"}));
    add(host,[host._h,host._sub,h("div",{class:"b-plot"},host._bar,host._tt),host._lg,host._tv])}
  host._h.textContent=b.t;host._sub.textContent=`${b.sub}. Total ${val(tot)} ${b.unit}`;
  const bar=host._bar,tt=host._tt;bar.textContent="";host._lg.textContent="";bar.setAttribute("aria-label",b.t);
  const items=[];
  for(const p of b.parts){if(!(p.v>0))continue;const share=100*p.v/tot,lab=h("span",{text:val(p.v)});
    const blk=h("div",{class:"blk",tabindex:"0",style:`flex:${p.v.toFixed(5)} 1 0;--c:${COL[p.c]}`,role:"img","aria-label":`${p.n}: ${val(p.v)} ${b.unit}, ${fx(share,0)}% of the total`},lab);
    const on=()=>{tt.textContent="";tt.append(h("div",{class:"r"},h("i",{class:"sq",style:`--c:${COL[p.c]}`}),h("b",{text:`${val(p.v)} ${b.unit}`}),h("span",{text:p.n})),h("div",{class:"x",text:`${fx(share,0)}% of the total`}));
      tt.hidden=false;tt.style.left="0px";const l=blk.offsetLeft+blk.offsetWidth/2-tt.offsetWidth/2;tt.style.left=Math.max(0,Math.min(bar.offsetWidth-tt.offsetWidth,l))+"px";tt.style.top="36px"};
    const off=()=>{tt.hidden=true};
    blk.addEventListener("pointerenter",on);blk.addEventListener("pointerleave",off);blk.addEventListener("focus",on);blk.addEventListener("blur",off);
    bar.append(blk);items.push([p,blk,lab])}
  for(const [p,blk,lab] of items){const fits=lab.offsetWidth+18<=blk.clientWidth;blk.classList.toggle("nolab",!fits);
    host._lg.append(h("li",null,h("i",{style:`--c:${COL[p.c]}`}),p.n,fits?null:h("b",{text:` ${val(p.v)} ${b.unit}`})))}
  const tw=host._tw;tw.textContent="";
  tw.append(h("table",null,h("caption",{text:b.t}),h("thead",null,h("tr",null,h("th",{scope:"col",text:"Part"}),h("th",{scope:"col",text:b.unit}),h("th",{scope:"col",text:"Share"}))),
    h("tbody",null,b.parts.map(p=>h("tr",null,h("th",{scope:"row",text:p.n}),h("td",{text:val(p.v)}),h("td",{text:fx(100*p.v/tot,0)+"%"}))))));
}

/* ---------- the bench ----------
   On the home page it holds all units behind tabs. On the page of one unit (data-solo on the root) it holds that unit alone:
   the address of the page keeps the inputs, and the page's own section with the equations moves into the panel, where the inputs stay in view. */
export function mountBench(root){
  const solo=root.dataset.solo!=null,H4=solo?"h2":"h4",H5=solo?"h3":"h5";   // the name of the unit is the h1 of its own page, so the headings below stand two levels higher there
  const vals=new Map(UNITS.map(u=>[u.id,defaults(u)]));
  const inputs=u=>u.groups.flatMap(g=>g.inputs),dec=x=>(String(x).split(".")[1]||"").length;
  const onStep=(i,x)=>+Math.min(i.max,Math.max(i.min,i.min+Math.round((x-i.min)/i.step)*i.step)).toFixed(Math.max(dec(i.step),dec(i.min)));   // a number from a link: inside the range of its slider and on one of its steps
  // a link can carry inputs of its unit: index.html?unit=ga&geo=flat#bench, tool-pem-fuel-cell.html?j=1.2&T=80
  const qs=new URLSearchParams(location.search),qu=UNITS.find(u=>u.id===(solo?root.dataset.unit:qs.get("unit")));
  if(qu)for(const i of inputs(qu)){const q=qs.get(i.id);if(q==null||q.trim()==="")continue;
    if(i.opts){for(const [val] of i.opts)if(String(val)===q)vals.get(qu.id)[i.id]=val}
    else if(Number.isFinite(+q))vals.get(qu.id)[i.id]=onStep(i,+q)}
  let unit=null,els=null,raf=0,rest=0;const accOpen={};
  // the page of one unit: its address holds every input that is not at its default. Written when the inputs rest, because Safari allows 100 changes of the address in 30 s
  const address=()=>{const v=vals.get(unit.id),d=defaults(unit),q=new URLSearchParams();
    for(const i of inputs(unit))if(String(v[i.id])!==String(d[i.id])&&(!i.when||i.when(v)))q.set(i.id,v[i.id]);
    const t=q.toString();return location.pathname+(t?"?"+t:"")+location.hash};
  const write=()=>{rest=0;try{history.replaceState(null,"",address())}catch(e){}};
  const keep=now=>{clearTimeout(rest);if(now)write();else rest=setTimeout(write,350)};
  if(solo)addEventListener("pagehide",()=>{if(rest){clearTimeout(rest);write()}});
  const how=solo?document.getElementById(root.dataset.how||"method"):null,method=how&&how.querySelector(".b-eqs")&&how.querySelector(".b-notes")?how:null;
  const narrow=matchMedia("(max-width:900px)");
  // a section that folds; on narrow screens the long ones start folded
  const acc=(key,title,long,...kids)=>{const d=h("details",{class:"b-sec b-acc"},h("summary",null,h(H4,{text:title})),kids);d.open=key in accOpen?accOpen[key]:!(long&&narrow.matches);
    d.addEventListener("toggle",()=>{accOpen[key]=d.open});return d};
  root.textContent="";root.classList.add("live");
  const tabs=h("div",{class:"b-tabs",role:"tablist","aria-label":"Choose a unit"});
  if(!solo)UNITS.forEach(u=>tabs.append(h("button",{type:"button",role:"tab",id:"bench-tab-"+u.id,"aria-controls":"bench-panel","aria-selected":"false",tabindex:"-1","data-u":u.id,style:`--c:${u.c}`},
    h("i"),h("span",{text:u.n}))));
  const panel=h("div",solo?{class:"b-panel"}:{class:"b-panel",role:"tabpanel",id:"bench-panel"});
  add(root,solo?[panel]:[tabs,panel]);
  const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const stage=makeStage({reduce});
  const toScene=k=>{window.dispatchEvent(new CustomEvent("lab:select",{detail:k}));window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})};
  const queue=()=>{if(!raf)raf=requestAnimationFrame(update)};
  // a chart redraws at its new width when its column changes size
  const ro=new ResizeObserver(es=>{for(const e of es){const el=e.target,w=el.clientWidth;if(el._draw&&w&&w!==el._w&&el.isConnected){el._w=w;el._draw()}}});

  function slider(u,i,v){const id=`b-${u.id}-${i.id}`,out=h("output",{class:"b-val",for:id}),inp=h("input",{type:"range",id,min:i.min,max:i.max,step:i.step});
    inp.value=v[i.id];
    const sync=()=>{const x=+inp.value,[a,b]=i.fmt?i.fmt(x):[fx(x,i.d||0),i.u||""];out.textContent=a;if(b)out.append(h("small",{text:" "+b}));
      inp.setAttribute("aria-valuetext",b?`${a} ${b}`:a);inp.style.setProperty("--p",((x-i.min)/(i.max-i.min)*100).toFixed(2)+"%")};
    inp.addEventListener("input",()=>{v[i.id]=+inp.value;sync();queue()});sync();
    const f=h("div",{class:"b-f"},h("label",{for:id,text:i.l}),out,inp);if(i.play){const b=playable(inp);if(b)f.append(b)}   // play: this slider can be played through its range
    return f}
  function choice(u,i,v){const name=`b-${u.id}-${i.id}`,row=h("div",{class:"b-seg",role:"radiogroup","aria-label":i.l});
    for(const [val,lab] of i.opts){const id=`${name}-${val}`,r=h("input",{type:"radio",name,id,value:val});r.checked=String(v[i.id])===String(val);
      r.addEventListener("change",()=>{v[i.id]=typeof i.def==="number"?+val:val;queue()});row.append(r,h("label",{for:id,text:lab}))}
    return h("div",{class:"b-f"},h("span",{class:"b-l",text:i.l}),row)}

  function build(u){const v=vals.get(u.id);panel.textContent="";if(!solo)panel.setAttribute("aria-labelledby","bench-tab-"+u.id);panel.style.setProperty("--c",u.c);
    const acts=stage.acts;acts.textContent="";
    if(!solo){   // on the page of one unit these links stand in its own sections below
      if(u.stop&&document.getElementById("hero"))acts.append(h("button",{type:"button",class:"b-btn",onclick:()=>toScene(u.stop)},"Show in the 3D scene ↑"));
      if(u.page)acts.append(h("a",{class:"b-lnk",href:u.page,text:"Own page with checks\u00a0→"}));
      for(const [l,href] of u.links||[])acts.append(h("a",{class:"b-lnk",href,text:l+"\u00a0→"}))}
    const link=solo?h("button",{type:"button",class:"b-reset"},"Copy link"):null;
    if(link)link.addEventListener("click",async()=>{keep(true);try{await navigator.clipboard.writeText(location.href);link.textContent="Link copied"}catch(e){link.textContent="Copy the address of this page"}setTimeout(()=>{link.textContent="Copy link"},2400)});
    const when=[],form=h("form",{class:"b-form","aria-label":"Inputs for "+u.n,onsubmit:e=>e.preventDefault()},
      u.groups.map(g=>h("fieldset",null,h("legend",{text:g.h}),g.inputs.map(i=>{const f=i.opts?choice(u,i,v):slider(u,i,v);if(i.when)when.push([f,i]);return f}))),
      h("div",{class:"b-btns"},h("button",{type:"button",class:"b-reset",onclick:()=>{vals.set(u.id,defaults(u));build(u);update()}},"Reset inputs"),link));
    stage.txt.textContent="";add(stage.txt,[h("p",{class:"b-kick",text:u.kick}),h(solo?"h1":"h3",{text:solo&&root.dataset.title||u.n}),h("p",{class:"b-lede",text:u.lede})]);
    els={when,key:h("div",{class:"b-tiles key"}),warn:h("p",{class:"b-warn",role:"status",hidden:true}),more:h("div",{class:"b-tiles"}),charts:h("div",{class:"b-charts"}),hosts:new Map(),
      bal:h("div",{class:"b-bal"}),rx:h("ul",{class:"b-rx"}),eqs:method?method.querySelector(".b-eqs"):h("div",{class:"b-eqs"}),notes:method?method.querySelector(".b-notes"):h("div",{class:"b-notes"})};
    if(method){method.classList.add("b-sec","b-how");const at=method.querySelector(".b-at");if(at)at.textContent="The equations of this calculator, each with its value at your inputs.";const def=method.querySelector(".b-def");if(def)def.remove()}
    add(panel,[
      stage.el,stage.bar,
      h("div",{class:"b-grid"},
        h("div",{class:"b-in"},form),
        h("div",{class:"b-key"},els.key,els.warn),
        h("div",{class:"b-out"},els.more,els.charts,
          h("div",{class:"b-two"},
            h("section",{class:"b-sec"},h(H4,{text:"Balance"}),els.bal),
            h("section",{class:"b-sec"},h(H4,{text:"Reactions"}),els.rx)),
          method||acc("eq","Equations and kinetics, with the values now",true,els.eqs,els.notes),
          solo?null:acc("src","Sources and limits",true,
            h("ol",{class:"b-src"},u.src.map(x=>h("li",null,h("a",{href:x.href,rel:"noopener",text:x.t}),h("span",{class:"use"},"Used for: "+x.use,x.data?h("a",{href:x.data,rel:"noopener",text:"Open data"}):null)))),
            h("p",{class:"b-lim"},h("b",{text:"Limits. "}),u.lim)),
          !solo&&u.posts&&u.posts.length?acc("posts","My LinkedIn posts on this",true,
            h("ul",{class:"b-posts"},u.posts.map(([t,href])=>h("li",null,h("a",{href,rel:"noopener"},h("span",{text:t}),h("small",{text:"LinkedIn ↗"})))))):null))])}

  const tile=t=>h("div",{class:"b-tile"},h("div",{class:"l",text:t.l}),h("div",{class:"v"},t.v,t.u?h("small",{text:t.u}):null),t.s?h("div",{class:"s",text:t.s}):null);
  const row=([n,v,u])=>h("li",null,h("span",{text:n}),h("b",null,v,u?h("small",{text:" "+u}):null));
  function update(){raf=0;const u=unit,v=vals.get(u.id),r=u.run(v);
    stage.update(r.stage,`Illustration: ${u.n}, cut open, with its streams`);
    for(const [f,i] of els.when)f.hidden=!i.when(v);
    els.key.textContent="";add(els.key,r.tiles.slice(0,4).map(tile));
    els.more.textContent="";add(els.more,r.tiles.slice(4).map(tile));els.more.hidden=r.tiles.length<=4;
    els.warn.hidden=!r.warn;els.warn.textContent=r.warn?"⚠ Check the inputs. "+r.warn:"";
    const want=[...r.charts.map(c=>["c:"+c.id,c,drawChart]),...(r.bars||[]).map(b=>["b:"+b.id,b,drawBar])];
    for(const [k,el] of els.hosts)if(!want.some(w=>w[0]===k)){el.remove();els.hosts.delete(k)}
    for(const [k] of want)if(!els.hosts.has(k)){const el=h("figure",{class:"b-chart"});el._ht=H4;els.hosts.set(k,el);els.charts.append(el);ro.observe(el);el.dispatchEvent(new CustomEvent("chart:new",{bubbles:true}))}
    for(const [k,spec,draw] of want){const el=els.hosts.get(k);el._draw=()=>draw(el,el._spec);el._spec=spec;el._w=el.clientWidth;draw(el,spec)}
    els.bal.textContent="";add(els.bal,[h("div",null,h(H5,{text:"In"}),h("ul",null,r.balance.in.map(row))),h("div",null,h(H5,{text:"Out"}),h("ul",null,r.balance.out.map(row)))]);
    els.rx.textContent="";add(els.rx,u.rx(v).map(([n,e])=>h("li",null,h("span",{text:n}),h("code",{text:e}))));
    els.eqs.textContent="";add(els.eqs,r.eqs.map(e=>h("div",{class:"b-eq"},h("span",{class:"l",text:e.l}),h("code",{class:"e",text:e.e}),h("span",{class:"v",text:e.v}))));
    const was=els.notes.querySelector("details.b-tv"),open=!!(was&&was.open);els.notes.textContent="";
    if(r.pars)els.notes.append(set(h("details",{class:"b-tv"},h("summary",{text:"Other parameters of the model"}),h("div",{class:"tw"},h("table",null,h("tbody",null,r.pars.map(p=>h("tr",null,h("th",{scope:"row",text:p[0]}),h("td",{text:p[1]}))))))),open?{open:""}:{}));
    for(const n of r.notes||[])els.notes.append(h("p",{class:"b-note",text:n}));
    if(solo)keep()}

  function show(id,scroll){const u=UNITS.find(x=>x.id===id)||UNITS[1];unit=u;
    for(const b of tabs.children){const on=b.dataset.u===u.id;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1}
    build(u);update();
    if(scroll){const sec=root.closest("section")||root;sec.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})}}
  tabs.addEventListener("click",ev=>{const b=ev.target.closest("button[data-u]");if(b)show(b.dataset.u)});
  tabs.addEventListener("keydown",ev=>{const list=[...tabs.children],i=list.indexOf(document.activeElement);if(i<0)return;
    const j={ArrowRight:(i+1)%list.length,ArrowLeft:(i-1+list.length)%list.length,Home:0,End:list.length-1}[ev.key];
    if(j!=null){ev.preventDefault();list[j].focus();show(list[j].dataset.u)}});

  show(root.dataset.unit||"pem");
  return {show:(id)=>show(id,true),units:UNITS.map(u=>u.id)};
}
