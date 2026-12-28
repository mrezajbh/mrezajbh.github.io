import{$D,$P}from"./i18n.js";// The charts of the page Literature and data: published results of CO2 plasmas, published results of catalysts that make methanol from CO2,
// and one year of wind and solar power hour by hour. load(el) fetches the data of a chart and draws it; literature.js calls it when the tab of the chart is opened.
import {e,formulas,UNIT_PAGE} from "./site.js";
import {limit} from "../../../assets/js/methanol-limit.js";
const num=v=>v.toLocaleString("en-US"),many=(n,w)=>`${$P(num(n),w)}`;
const sig=(v,n=3)=>{const d=Math.max(0,n-1-Math.floor(Math.log10(Math.abs(v))));return (+v.toPrecision(n)).toLocaleString("en-US",{maximumFractionDigits:Math.min(d,6)})};
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const NS="http://www.w3.org/2000/svg";
const S=(t,a={},...k)=>{const x=document.createElementNS(NS,t);for(const n in a)if(a[n]!=null)x.setAttribute(n,a[n]);x.append(...[...k].map(v=>$D(v)));return x};
const inner=box=>Math.round(box.clientWidth-parseFloat(getComputedStyle(box).paddingLeft)*2);
// tooltip beside the point x, y of a drawing of the width W
function place(tt,box,svg,W,x,y){
 tt.hidden=false;tt.style.left="0px";const R=svg.getBoundingClientRect(),Q=box.getBoundingClientRect(),k=R.width/W,w=tt.offsetWidth,h=tt.offsetHeight,X=x*k+R.left-Q.left,Y=y*k+R.top-Q.top;
 tt.style.left=Math.max(4,X+16+w<=box.clientWidth-4?X+16:X-16-w)+"px";// the note stays beside the drawing, also where the box holds more under it
 tt.style.top=Math.max(4,Math.min(Math.min(box.clientHeight,R.bottom-Q.top+(parseFloat(getComputedStyle(box).paddingBottom)||0))-h-4,Y-h/2))+"px"}
const resized=(box,f)=>{let w=box.clientWidth;new ResizeObserver(()=>{if(box.clientWidth!==w){w=box.clientWidth;f()}}).observe(box)};
const tile=(name,value,unit="")=>`<div><dt>${$D(name)}</dt><dd>${$D(value)}${unit&&`<small> ${$D(unit)}</small>`}</dd></div>`;

/* ---------- scatter chart with a button for every series, one row of filter buttons and a text that sums up the marks in view ----------
 o: label, group and all (names for the buttons), series [[key, name]], marks [{x, y, k: series, c: class of the filter}], hollow (class drawn as rings), filter {label, items [[class, name, sign]]},
 X and Y {at: value to 0..1, ticks, name, lines}, size(W, small) to {H, x0, x1, y0, y1}; back(q) and front(q) draw behind and over the marks, tone(q, class) follows the filter,
 tip(mark), sum(marks, series, class) and, where a mark can be kept, more(mark) return HTML;
 own: a result that the visitor types in, drawn as a diamond and kept in the address of the page: param (its name in the address), add, name, hint and outside (texts),
 fields [[key, label, least, most, placeholder]], link(values, key) fills a field that follows from the others and returns its key, refuse(values) gives the reason why values cannot be,
 point(values) gives {x, y} or null, to(point) gives a second value {y, name} at the same x that a dashed line joins to the result, pack and unpack write and read the address,
 say(point, marks in view) returns HTML */
function scatter(el,o){
 const {series,marks,X,Y}=o,classes=[...new Set(marks.map(p=>p.c))].sort().reverse(),q={id:el.id};
 let type=null,cat="all",hot=null,kept=null,mark,guide,groups;
 el.innerHTML=`<div class="lc-p"><svg class="lc-svg" role="img" tabindex="0" aria-label="${e(o.label)}"></svg><div class="b-tt" hidden></div>${o.own?`<details class="lc-o"><summary>${$D(e(o.own.add))}</summary><div class="lc-of">${o.own.fields.map(([k,n,lo,hi,ph])=>`<label>${$D(e(n))}<input type="number" inputmode="decimal" step="any" min="${lo}"${hi===""?"":` max="${hi}"`}${ph==null?"":` placeholder="${ph}"`} data-f="${k}"></label>`).join("")}<p class="lc-om" aria-live="polite"></p><button type="button" class="lc-ox" hidden>إزالة نتيجتي</button></div></details>`:""}</div>
 <div class="lc-s"><div class="lc-l" role="group" aria-label="${e(o.group)}"><button type="button" data-k="" aria-pressed="true"><i class="all"></i><span>${$D(e(o.all))}</span><b>${$D(num(marks.length))}</b></button>${series.map(([k,n])=>`<button type="button" data-k="${k}" class="k-${k}" aria-pressed="false"><i></i><span>${$D(e(n))}</span><b>${$D(num(marks.filter(p=>p.k===k).length))}</b></button>`).join("")}</div>
 <div class="lc-c" role="group" aria-label="${e(o.filter.label)}">${o.filter.items.map(([c,n,i],j)=>`<button type="button" data-c="${c}" aria-pressed="${!j}">${i==null?"":`<i${i?` class="${i}"`:""}></i>`}${$D(e(n))}</button>`).join("")}</div>
 <div class="lc-r" aria-live="polite"></div></div>`;el.firstChild.dispatchEvent(new CustomEvent("chart:new",{bubbles:true}));   // the site's script draws a new chart in from the left
 const svg=el.querySelector("svg"),tt=el.querySelector(".b-tt"),read=el.querySelector(".lc-r"),box=svg.parentElement;
 const active=()=>marks.filter(p=>(!type||p.k===type)&&(cat==="all"||p.c===cat));
 const own=o.own,form=el.querySelector(".lc-o"),val={};let mine=null,my=null,wr=0,why="";
 function showOwn(){
  const inside=!!mine&&[X.at(mine.x),Y.at(mine.y)].every(t=>t>=0&&t<=1);
  if(my){my.setAttribute("visibility",inside?"visible":"hidden");
   if(inside){const x=q.sx(mine.x),y=q.sy(mine.y),r=q.small?6:7,left=x>q.x1-104,[g,d,t,u]=my.children,to=own.to?.(mine),v=to&&Y.at(to.y)>=0&&Y.at(to.y)<=1?q.sy(to.y):null,far=v!=null&&Math.abs(v-y)>=17;
    d.setAttribute("d",`M${x},${y-r}L${x+r},${y}L${x},${y+r}L${x-r},${y}Z`);g.setAttribute("d",v==null?"":`M${x},${y}V${v}M${x-7},${v}H${x+7}`);u.textContent=far?$D(to.name):"";
    for(const [n,h] of [[t,y],[u,far?v:y]]){n.setAttribute("x",left?x-r-6:x+r+6);n.setAttribute("y",h);n.setAttribute("text-anchor",left?"end":"start")}}}
  const out=form.querySelector(".lc-om");out.innerHTML=$D(mine?own.say(mine,active())+(inside?"":` ${e(own.outside)}`):e(why||own.hint));formulas(out);form.querySelector(".lc-ox").hidden=!mine;form.toggleAttribute("data-has",!!mine)}
 function draw(){
  const W=inner(box);if(W<200)return;const small=W<620;Object.assign(q,{W,small},o.size(W,small));const {H,x0,x1,y0,y1,id}=q,sx=q.sx=v=>x0+X.at(v)*(x1-x0),sy=q.sy=v=>y0-Y.at(v)*(y0-y1);
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("width",W);svg.setAttribute("height",H);
  svg.replaceChildren(S("clipPath",{id:id+"-c"},S("rect",{x:x0,y:y1,width:x1-x0,height:y0-y1})),S("clipPath",{id:id+"-m"},S("rect",{x:x0-5,y:y1-5,width:x1-x0+10,height:y0-y1+10})));
  q.clip=`url(#${id}-c)`;const g=S("g",{class:"gr"});
  Y.ticks.forEach((v,i)=>g.append(S("line",{x1:x0,x2:x1,y1:sy(v),y2:sy(v),class:i?null:"ax"}),S("text",{x:x0-9,y:sy(v),dy:".32em","text-anchor":"end"},String(v))));
  X.ticks.forEach((v,i)=>{const end=X.at(v)===1;g.append(S("line",{x1:sx(v),x2:sx(v),y1:X.lines?y1:y0,y2:X.lines?y0:y0+5,class:i&&X.lines?null:"ax"}),S("text",{x:end?x1:sx(v),y:y0+19,"text-anchor":end?"end":"middle"},String(v)))});
  g.append(S("text",{class:"at",x:0,y:14},Y.name),S("text",{class:"at",x:(x0+x1)/2,y:H-5,"text-anchor":"middle"},X.name));svg.append($D(g));
  o.back?.(q,svg);
  groups=S("g",{"clip-path":`url(#${id}-m)`});const r=small?2.7:3.5;
  for(const [k] of [...series].reverse())for(const c of classes){const h=c===o.hollow,G=S("g",{class:`ps k-${k}${h?" h":""}`,"data-k":k,"data-c":c});for(const p of marks)if(p.k===k&&p.c===c)G.append(S("circle",{cx:sx(p.x).toFixed(1),cy:sy(p.y).toFixed(1),r:h?r-.2:r}));groups.append($D(G))}
  svg.append($D(groups));o.front?.(q,svg);
  if(own){my=S("g",{class:"own",visibility:"hidden"},S("path",{class:"to"}),S("path",{class:"d"}),S("text",{class:"rl",dy:".32em"},own.name),S("text",{class:"rl",dy:".32em"}));svg.append($D(my))}
  guide=S("path",{class:"gu",visibility:"hidden"});mark=S("circle",{class:"on",r:r+3.5,visibility:"hidden"});svg.append($D(guide),$D(mark));tone();hot?point(hot):off();if(own)showOwn();
 }
 function tone(){el.dataset.type=type||"";groups.querySelectorAll(".ps").forEach(g=>g.classList.toggle("off",!((!type||g.dataset.k===type)&&(cat==="all"||g.dataset.c===cat))));if(type)groups.append(...[...groups.querySelectorAll(`[data-k="${type}"]`)].map(v=>$D(v)));o.tone?.(q,cat,svg)}
 function say(){const A=active();read.innerHTML=$D(kept?o.more(kept):A.length?o.sum(A,series.find(t=>t[0]===type),cat):"<p>لا توجد في الشكل نتائج من هذا النوع.</p>");formulas(read);if(own)showOwn()}
 const ring=p=>{mark.setAttribute("cx",q.sx(p.x));mark.setAttribute("cy",q.sy(p.y));mark.setAttribute("class",`on k-${p.k}`);mark.setAttribute("visibility","visible")};
 function off(){hot=null;tt.hidden=true;if(!mark)return;guide.setAttribute("visibility","hidden");if(kept)ring(kept);else mark.setAttribute("visibility","hidden")}
 function point(p){hot=p;ring(p);const x=q.sx(p.x),y=q.sy(p.y);guide.setAttribute("d",`M${q.x0},${y}H${x}V${q.y0}`);guide.setAttribute("visibility","visible");tt.innerHTML=$D(o.tip(p));formulas(tt);place(tt,box,svg,q.W,x,y)}
 const near=ev=>{const r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*q.W,y=(ev.clientY-r.top)/r.height*q.H;let best=null,d=(ev.pointerType==="mouse"?20:30)**2;for(const p of active()){const w=(q.sx(p.x)-x)**2+(q.sy(p.y)-y)**2;if(w<d){d=w;best=p}}best?best!==hot&&point(best):off()};
 const keep=p=>{if(!o.more)return;kept=p;say();if(!p)off()};
 svg.addEventListener("pointermove",near);svg.addEventListener("pointerdown",near);svg.addEventListener("pointerleave",ev=>{if(ev.pointerType==="mouse")off()});svg.addEventListener("blur",off);svg.addEventListener("click",()=>keep(hot));
 svg.addEventListener("keydown",ev=>{const A=active().sort((a,b)=>a.x-b.x||a.y-b.y),i=A.indexOf(hot),to={ArrowRight:i+1,ArrowUp:i+1,ArrowLeft:i-1,ArrowDown:i-1,PageDown:i+25,PageUp:i-25,Home:0,End:A.length-1}[ev.key];
  if(to!=null&&A.length){ev.preventDefault();point(A[Math.max(0,Math.min(A.length-1,to))])}else if(ev.key==="Enter"&&hot)keep(hot);else if(ev.key==="Escape"){off();if(kept)keep(null)}});
 el.addEventListener("click",ev=>{const b=ev.target.closest(".lc-l button,.lc-c button");if(!b)return;kept=null;if(b.dataset.c)cat=b.dataset.c;else type=b.dataset.k&&b.dataset.k!==type?b.dataset.k:null;off();
  el.querySelectorAll(".lc-l button").forEach(x=>x.setAttribute("aria-pressed",(x.dataset.k||null)===type));el.querySelectorAll(".lc-c button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.c===cat));tone();say()});
 if(own){const inputs=[...form.querySelectorAll("input")];formulas(form);
  // only a field that follows from the others is written by the page; what the visitor typed stays as typed
  const show=(i,n)=>{const v=val[i.dataset.f];i.value=Number.isFinite(v)?String(+v.toPrecision(n)):""};
  const set=k=>{const d=own.link?.(val,k),i=d&&inputs.find(i=>i.dataset.f===d);why=own.refuse?.(val)||"";mine=why?null:own.point(val);if(i&&i!==document.activeElement)show(i,4);showOwn()};
  // written a moment after the last key, and a browser that refuses the write does no harm
  const put=()=>{clearTimeout(wr);wr=setTimeout(()=>{try{const u=new URLSearchParams(location.search);if(mine)u.set(own.param,own.pack(val));else u.delete(own.param);const t=u.toString();history.replaceState(null,"",location.pathname+(t?"?"+t:"")+location.hash)}catch{}},300)};
  form.addEventListener("input",ev=>{const i=ev.target.closest("input");if(!i)return;val[i.dataset.f]=i.value.trim()===""?NaN:+i.value;set(i.dataset.f);put()});
  form.querySelector(".lc-ox").addEventListener("click",()=>{for(const k in val)delete val[k];for(const i of inputs)i.value="";set();put();inputs[0].focus()});
  const first=new URLSearchParams(location.search).get(own.param);
  if(first){Object.assign(val,own.unpack(first));if(own.point(val)&&!own.refuse?.(val)){form.open=true;for(const i of inputs)show(i,6);set()}else for(const k in val)delete val[k]}}
 draw();say();resized(box,()=>{off();draw()});
}
const lg=Math.log10,row=(b,t,i="")=>`<div class="r">${$D(i)}<b>${$D(b)}</b>${t?`<span>${$D(t)}</span>`:""}</div>`;

/* ---------- published results of CO2 plasmas: energy efficiency against conversion, both on logarithmic scales ---------- */
const TYPES=[["dbd","حاجز عازل","dbd","dbd"],["mw","الميكروويف","microwave","mw"],["gda","القوس المنزلق","gliding-arc","ga"],["nrp","نبضات النانوثانية"],["rf","التردد الراديوي"],["corona","الكورونا"],["spark","الشرارة"],["other","أخرى"]];
const EV=2.93;                                                          // eV per molecule: standard enthalpy of CO2 splitting, 283 kJ/mol
function plasma(el,D){
 const marks=TYPES.flatMap(([k])=>[...D[k].p.map(p=>({x:p[0],y:p[1],k,c:"0"})),...D[k].c.map(p=>({x:p[0],y:p[1],k,c:"1"}))]),at=v=>(lg(v)+1)/3,ticks=[.1,1,10,100];
 scatter(el,{series:TYPES,marks,hollow:"1",group:"نوع البلازما",all:"كل أنواع البلازما",
  label:`مخطط نقطي يضم ${$D(num(marks.length))} من النتائج المنشورة لبلازما CO₂: كفاءة الطاقة مقابل التحويل، وكلاهما على مقياس لوغاريتمي. استخدم مفاتيح الأسهم للتنقل بين النتائج؛ ويلخّصها الجدول أدناه.`,
  filter:{label:"المحفّز",items:[["all","الكل"],["0","بلازما فقط",""],["1","مع محفّز","h"]]},
  X:{at,ticks,name:"تحويل CO₂ (%)",lines:true},Y:{at,ticks,name:"كفاءة الطاقة (%)"},
  size:(W,small)=>{const H=Math.round(small?Math.max(380,W*1.12):Math.min(660,Math.max(480,W*.72)));return{H,x0:44,x1:W-58,y0:H-46,y1:small?54:56}},
  // lines of the same energy input per CO2 molecule fed: efficiency = conversion x 2.93 eV / energy input; their values stand outside the plot, where each line leaves it
  back({W,small,x1,y1,sx,sy,clip},svg){const L=S("g",{class:"iso"}),I=S("g",{"clip-path":clip});L.append($D(I));
   for(const s of [.01,.1,1,10,100,1000]){const f=v=>v*EV/s,top=100/EV*s<100;I.append(S("line",{x1:sx(.1),y1:sy(f(.1)),x2:sx(100),y2:sy(f(100))}));
    L.append($D(top?S("text",{x:sx(100/EV*s),y:y1-8,"text-anchor":"middle"},`⁦${$D(num(s))} eV⁩`):S("text",{x:x1+7,y:sy(f(100)),dy:".32em"},`⁦${$D(num(s))} eV⁩`)))}
   L.append(S("text",{class:"at",x:W,y:14,"text-anchor":"end"},small?"الطاقة لكل جزيء CO₂":"الطاقة المُدخلة لكل جزيء CO₂ (الخطوط المائلة)"));svg.append($D(L))},
  front({small,x0,x1,sx,sy,clip},svg){svg.append(S("g",{class:"refs"},S("line",{class:"tg",x1:x0,x2:x1,y1:sy(60),y2:sy(60)}),
    S("path",{id:"lc-th",class:"th","clip-path":clip,d:"M"+D.thermal.map(([a,b])=>sx(a).toFixed(1)+","+sy(b).toFixed(1)).join("L")})),
   S("text",{class:"rl",x:x0+8,y:sy(60)-7},"هدف الكفاءة،‏ 60%"),S("text",{class:"rl",dy:"-7"},Object.assign(S("textPath",{href:"#lc-th",startOffset:small?"2%":"3%"}),{textContent:small?"التفكيك الحراري":"التفكيك الحراري عند ⁨1 bar⁩، بلا فقد لـ CO عند التبريد"})))},
  // a result of the visitor: the efficiency follows from the conversion and the energy input by the rule of the sloped lines, and the other way round
  own:{param:"mp",add:"أضف نتيجتك",name:"نتيجتك",outside:"تقع خارج محاور الشكل.",
   hint:"اكتب التحويل ثم إما كفاءة الطاقة أو الطاقة المُدخلة. تُرسم نتيجتك كمعيّن بين النتائج المنشورة.",
   fields:[["c","تحويل CO₂ (%)",0,100],["e","كفاءة الطاقة (%)",0,""],["s","أو الطاقة المُدخلة (eV لكل جزيء CO₂)",0,""]],
   link(v,k){if(k==="e"||k==="s")v.b=k;const ok=v.c>0;if(v.b==="s"){v.e=ok&&v.s>0?v.c*EV/v.s:NaN;return "e"}v.s=ok&&v.e>0?EV*v.c/v.e:NaN;return "s"},
   refuse:v=>v.c>100?"لا يمكن أن يزيد التحويل على 100%.":v.c<0||v.e<0||v.s<0?"لا يمكن أن تكون القيم سالبة.":"",
   point:v=>v.c>0&&v.e>0?{x:v.c,y:v.e}:null,
   pack:v=>[v.c,v.e].map(x=>+x.toPrecision(6)).join("_"),unpack:t=>{const [c,f]=t.split("_").map(Number);return{c,e:f,s:EV*c/f}},
   say(p,A){const a=A.filter(m=>m.x>p.x).length,b=A.filter(m=>m.y>p.y).length,c=A.filter(m=>m.x>p.x&&m.y>p.y).length;
    return `<b>تحويل ${$D(sig(p.x))}% بكفاءة ${$D(sig(p.y))}%</b> أي ⁨${$D(sig(EV*p.x/p.y))} eV⁩ لكل جزيء CO₂. ${A.length?`من ${$D(many(A.length,"نتيجة منشورة واحدة|نتيجتين منشورتين|# نتائج منشورة|# نتيجة منشورة"))} في العرض: ${$D(num(a))} بتحويل أعلى، و${$D(num(b))} بكفاءة أعلى، و${$D(num(c))} بالاثنين معًا.`:"لا توجد في العرض نتائج منشورة من هذا النوع."}`}},
  tip:p=>`<div class="r k-${p.k}"><i class="sc${p.c==="1"?" h":""}"></i><b>${$D(e(TYPES.find(t=>t[0]===p.k)[1]))}</b>${p.c==="1"?"<span>مع محفّز</span>":""}</div>${$D(row(sig(p.x)+"%","CO₂ محوَّل"))}${$D(row(sig(p.y)+"%","كفاءة الطاقة"))}${$D(row(`⁦${$D(sig(EV*p.x/p.y,2))} eV⁩`,"الطاقة المُدخلة لكل جزيء CO₂"))}`,
  sum(A,t,c){return `<p><b>${t?$D(e(t[1])):"كل أنواع البلازما"}${c==="0"?"، بلازما فقط":(c==="1"?"، مع محفّز":"")}</b>${$D(many(A.length,"نتيجة واحدة|نتيجتان|# نتائج|# نتيجة"))}${c==="all"?`، منها ${$D(num(A.filter(p=>p.c==="1").length))} مع محفّز`:""}</p>
  <dl>${$D(tile("وسيط<br>التحويل",sig(median(A.map(p=>p.x)),2)+"%"))}${$D(tile("وسيط<br>الكفاءة",sig(median(A.map(p=>p.y)),2)+"%"))}</dl>${t&&t[2]?`<p class="lk"><a href="#${t[2]}">أوراق أساسية</a><a href="${UNIT_PAGE[t[3]]}">حاسبة</a></p>`:""}`}});
}

/* ---------- published results of catalysts that make methanol from CO2: yield against temperature, with the yield at equilibrium ---------- */
const METAL=["cu","in","pd","ot"],BANDS=[["a","حتى ⁨20 bar⁩",[10,20]],["b","⁦30 bar⁩",[30]],["c","36 إلى ⁨45 bar⁩",[40]],["d","⁨50 bar⁩ وأكثر",[50,80]]];
function methanol(el,D){
 const marks=D.points.map(([x,y,p,h,g,n,conv,sel,lim,name])=>({x,y,p,h,conv,sel,lim,name,k:METAL[g],c:p<=20?"a":p<36?"b":p<50?"c":"d",w:D.papers[n]})),P=Object.keys(D.limit);
 const where=p=>`⁨${$D(p.x)} °C⁩،‏ ⁨${$D(p.p)} bar⁩،‏ ⁨${$D(p.h)} H₂⁩ لكل CO₂`,x0=150,x1=410;
 scatter(el,{series:D.groups.map((n,i)=>[METAL[i],n==="أخرى"?"محفّزات أخرى":n]),marks,group:"المكوّن النشط في المحفّز",all:"كل المحفّزات",
  label:`مخطط نقطي يضم ${$D(num(marks.length))} من النتائج المنشورة لمحفّزات تصنع الميثانول من CO₂: مردود الميثانول مقابل درجة الحرارة، مع أعلى مردود عند الاتزان لعدة ضغوط. استخدم مفاتيح الأسهم للتنقل بين النتائج ومفتاح Enter لتثبيت إحداها؛ ويلخّصها الجدول أدناه.`,
  filter:{label:"الضغط",items:[["all","كل الضغوط"],...BANDS.map(b=>b.slice(0,2))]},
  X:{at:v=>(v-x0)/(x1-x0),ticks:[150,200,250,300,350,400],name:"درجة الحرارة ⁦(°C)⁩"},Y:{at:v=>v/25,ticks:[0,5,10,15,20,25],name:"مردود الميثانول (% من CO₂ المُغذّى)"},
  size:(W,small)=>{const H=Math.round(small?Math.max(380,W*1.12):Math.min(620,Math.max(460,W*.66)));return{H,x0:34,x1:W-54,y0:H-46,y1:small?30:32}},
  back({small,x1:r,y1,sx,sy,clip,id},svg){const G=S("g",{class:"eq"});
   for(const p of P){const L=D.limit[p],a=L.findIndex(v=>v[0]>x1),[t0,v0]=L[a-1],[t1,v1]=L[a],end=v0+(v1-v0)*(x1-t0)/(t1-t0);   // height of the curve where it leaves the plot
    G.append(S("g",{"data-p":p},S("path",{"clip-path":clip,d:"M"+L.map(([t,v])=>sx(t).toFixed(1)+","+sy(v).toFixed(1)).join("L")}),S("text",{x:r+7,y:sy(end),dy:".32em"},`⁦${$D(p)} bar⁩`)))}
   svg.append($D(G),S("text",{class:"rl",x:r,y:y1+18,"text-anchor":"end"},small?"الخطوط: الحد عند الاتزان":"الخطوط: أعلى مردود عند الاتزان، حسب الضغط"))},
  tone(q,c,svg){const on=c==="all"?["10","30","50","80"]:BANDS.find(b=>b[0]===c)[2].map(String);svg.querySelectorAll(".eq [data-p]").forEach(g=>{g.style.display=on.includes(g.dataset.p)?"":"none"})},
  // a result of the visitor, with the limit at equilibrium for its own temperature, pressure and gas mixture (the polynomials of the lines hold from 200 to 1000 K)
  own:{param:"mm",add:"أضف نتيجتك",name:"نتيجتك",outside:"تقع خارج محاور الشكل.",
   hint:"اكتب درجة الحرارة ومردود الميثانول في اختبارك، والضغط لحساب الحد عند الاتزان. تُرسم نتيجتك كمعيّن بين النتائج المنشورة.",
   fields:[["t","درجة الحرارة ⁦(°C)⁩",-73,726],["p","الضغط (bar)",0,""],["h","H₂ لكل CO₂ في التغذية",0,"",3],["y","مردود الميثانول (% من CO₂ المُغذّى)",0,100]],
   refuse:v=>v.y>100?"لا يمكن أن يزيد المردود على 100%.":v.y<0||v.p<0||v.h<0?"لا يمكن أن يكون المردود أو الضغط أو خليط الغاز سالبًا.":v.t< -273.15?"لا يمكن أن تقل درجة الحرارة عن ⁨−273.15 °C⁩.":"",
   point:v=>Number.isFinite(v.t)&&v.y>=0?{x:v.t,y:v.y,p:v.p,h:v.h>0?v.h:3}:null,
   to:p=>{const y=p.p>0?100*limit(D.thermo,p.x+273.15,p.p,p.h):NaN;return y>=0?{y,name:"حدّها"}:null},
   pack:v=>[v.t,v.y,v.p>0?v.p:"",v.h>0?v.h:""].map(x=>x===""?x:+x.toPrecision(6)).join("_"),unpack:t=>{const [a,y,b,h]=t.split("_").map(x=>x===""||x==null?NaN:+x);return{t:a,y,p:b,h}},
   say(p,A){const hi=A.filter(m=>m.y>p.y).length,N=A.filter(m=>Math.abs(m.x-p.x)<=10),nh=N.filter(m=>m.y>p.y).length,lim=p.p>0?100*limit(D.thermo,p.x+273.15,p.p,p.h):NaN;
    return `<b>تحوّل ${$D(sig(p.y))}% من CO₂ إلى ميثانول عند ⁨${$D(sig(p.x).replace("-","−"))} °C${p.p>0?` و⁨${$D(sig(p.p))} bar⁩`:""}⁩</b> ${lim>=0?`الحد عند الاتزان لهذه الظروف ولنسبة ⁨${$D(sig(p.h))} H₂⁩ لكل CO₂ هو ⁨${$D(sig(lim))}%${p.y>lim?"، وهذا المردود يقع فوقه":(lim>0?`؛ وهذا المردود ${$D(sig(100*p.y/lim))}% منه`:"")}⁩. `:(p.p>0?`تصلح كثيرات الحدود الخاصة بالحد من ${$D(num(Math.ceil(D.thermo.T[0]-273.15)).replace("-","−"))} إلى ⁨${$D(num(Math.floor(D.thermo.T[1]-273.15)))} °C⁩، لذلك لا يُعطى حد هنا. `:"اكتب الضغط للحصول على الحد عند الاتزان. ")}${A.length?`من ${$D(many(A.length,"نتيجة منشورة واحدة|نتيجتين منشورتين|# نتائج منشورة|# نتيجة منشورة"))} في العرض،‏ ${$D(num(hi))} بمردود أعلى. ${N.length?`ضمن ⁨10 °C⁩ من درجة الحرارة هذه توجد ${$D(num(N.length))}، منها ${$D(num(nh))} بمردود أعلى.`:"لا تقع أي منها ضمن ⁨10 °C⁩ من درجة الحرارة هذه."}`:"لا توجد في العرض نتائج منشورة من هذا النوع."}`}},
  tip:p=>`<div class="r k-${p.k}"><i class="sc"></i><b class="nm">${$D(e(p.name))}</b></div>${$D(row(sig(p.y)+"%","مردود الميثانول"))}${p.conv==null||p.sel==null?"":$D(row(sig(p.conv)+"%",`محوَّل، منه ${$D(sig(p.sel))}% إلى ميثانول`))}<p class="x">${$D(where(p))}</p><p class="x">${$D(e(p.w[0]))}</p>`,
  sum(A,t){const m=A.reduce((a,b)=>b.y>a.y?b:a);return `<p>⁨<b>${t?$D(e(t[1])):"كل المحفّزات"}</b>${$D(many(A.length,"نتيجة واحدة|نتيجتان|# نتائج|# نتيجة"))}⁩ من ${$D(many(new Set(A.map(p=>p.w[1])).size,"ورقة واحدة|ورقتين|# أوراق|# ورقة"))}</p>
  <dl>${$D(tile("وسيط<br>المردود",sig(median(A.map(p=>p.y)),2)+"%"))}${$D(tile("أعلى<br>مردود",sig(m.y,3)+"%"))}</dl><p class="mo">الأعلى عند ⁨${$D(where(m))} (${$D(e(m.w[0]))})⁩</p><p class="lk"><a href="#methanol">أوراق أساسية</a></p>`},
  more:p=>`<p><b class="nm">${$D(e(p.name))}</b>${$D(where(p))}</p><dl>${$D(tile("مردود<br>الميثانول",sig(p.y)+"%"))}${$D(tile("الاتزان،<br>الظروف نفسها",sig(p.lim)+"%"))}</dl><p class="lk"><a href="https://doi.org/${e(p.w[1])}">${$D(e(p.w[0]))}</a></p>`});
}

/* ---------- a year of wind and solar power: one cell per hour, and the energy of every month ---------- */
const MONTH=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const RAMP={                                                             // near zero to high; the share turns from grey to blue where wind and solar exceed the consumption
 light:{low:["#eef0f2","#bfc6ce"],share:["#9dc8f7","#519ced","#2370cd","#0e3d7e"],wind:["#eaf6f3","#7fdac5","#00b894","#007a62","#00493b"],solar:["#fbf4e4","#fad27a","#f2a600","#a97000","#5e3c00"]},
 dark:{low:["#22272d","#56616c"],share:["#1b64be","#338ced","#84b9f3","#cce3fd"],wind:["#20292b","#0a5c4e","#00a888","#66d9c3","#d6f7ef"],solar:["#292620","#6f4c08","#d28e05","#f3c463","#fdeecb"]}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(R,t)=>{const u=Math.max(0,Math.min(1,t))*(R.length-1),i=Math.min(R.length-2,Math.floor(u)),a=rgb(R[i]),b=rgb(R[i+1]);return a.map((v,k)=>Math.round(v+(b[k]-v)*(u-i)))};
function year(el,D){
 const {wind,solar,use}=D,N=wind.length,days=N/24,share=wind.map((w,i)=>(w+solar[i])/use[i]),sum=a=>a.reduce((x,y)=>x+y,0),gw=v=>(v/1000).toFixed(2),t0=Date.parse(D.start)+36e5;   // hours of the day are counted in UTC+1 the whole year
 const date=i=>new Date(t0+i*36e5),top=a=>a.reduce((b,v,i)=>v>a[b]?i:b,0),day=i=>`${date(i).getUTCDate()} ${MONTH[date(i).getUTCMonth()]}`,hour=i=>`من ⁨${$D(date(i).getUTCHours())}:00⁩ إلى ⁨${$D(date(i).getUTCHours()+1)}:00⁩`;
 const M=MONTH.map((n,m)=>{const a=(Date.UTC(date(0).getUTCFullYear(),m)-t0)/36e5,b=(Date.UTC(date(0).getUTCFullYear(),m+1)-t0)/36e5,f=x=>sum(x.slice(a,b));return{n,a:a/24,b:b/24,w:f(wind),s:f(solar),u:f(use)}});
 const over=share.filter(v=>v>1).length,extra=sum(wind.map((w,i)=>Math.max(0,w+solar[i]-use[i]))),hiW=top(wind),hiS=top(solar),hi=top(share);
 const VIEW={share:{n:"الحصة من الاستهلاك",b:Math.round(100*(sum(wind)+sum(solar))/sum(use))+"%",v:share,max:Math.max(...share),
   r:`<p><b>أكثر مما استهلكته المنطقة</b>الساعات الزرقاء: تجاوزت طاقة الرياح والشمس الاستهلاك كله</p><dl>${$D(tile("ساعات<br>من السنة",num(over)))}${$D(tile("الطاقة فوق<br>الاستهلاك",sig(extra/1e6),"TWh"))}</dl><p class="mo">أعلى حصة: ${$D(Math.round(100*share[hi]))}%،‏ ${$D(day(hi))}،‏ ${$D(hour(hi))}</p>`,
   ticks:[[0,"0"],[.5,"50%"],[1,"100%"],[1.5,"150%"]]},
  wind:{n:"طاقة الرياح",b:`⁦${$D(sig(sum(wind)/1e6))} TWh⁩`,v:wind,max:5000,r:`<p><b>طاقة الرياح</b>المتوسط ⁨${$D(gw(sum(wind)/N))} GW⁩ على مدار السنة</p><dl>${$D(tile("أعلى<br>ساعة",gw(wind[hiW]),"GW"))}${$D(tile("الحصة من<br>الاستهلاك",Math.round(100*sum(wind)/sum(use))+"%"))}</dl><p class="mo">الأعلى في ${$D(day(hiW))}،‏ ${$D(hour(hiW))}</p>`,ticks:[[0,"0"],[1000,"1"],[2000,"2"],[3000,"3"],[4000,"4"],[5000,"⁦5 GW⁩"]]},
  solar:{n:"الطاقة الشمسية",b:`⁦${$D(sig(sum(solar)/1e6))} TWh⁩`,v:solar,max:3000,r:`<p><b>الطاقة الشمسية</b>المتوسط ⁨${$D(gw(sum(solar)/N))} GW⁩ على مدار السنة</p><dl>${$D(tile("أعلى<br>ساعة",gw(solar[hiS]),"GW"))}${$D(tile("الحصة من<br>الاستهلاك",Math.round(100*sum(solar)/sum(use))+"%"))}</dl><p class="mo">الأعلى في ${$D(day(hiS))}،‏ ${$D(hour(hiS))}</p>`,ticks:[[0,"0"],[1000,"1"],[2000,"2"],[3000,"⁦3 GW⁩"]]}};
 let view="share",hot=null,paper=false;const q={};
 el.innerHTML=`<div class="lc-p"><svg class="lc-svg yr" role="img" tabindex="0" aria-label="خريطة لساعات عام ${$D(date(0).getUTCFullYear())} وعددها ${$D(num(N))} في غرب الدنمارك: طاقة الرياح والشمس كحصة من استهلاك الكهرباء، وتحتها طاقة كل شهر. استخدم مفاتيح الأسهم للتنقل بين الساعات؛ ويعطي الجدول أدناه الأشهر."></svg><div class="b-tt" hidden></div></div>
 <div class="lc-s"><div class="lc-l" role="group" aria-label="ما تُظهره الخريطة">${Object.entries(VIEW).map(([k,v],i)=>`<button type="button" data-v="${k}" class="v-${k}" aria-pressed="${!i}"><i></i><span>${$D(v.n)}</span><b>${$D(v.b)}</b></button>`).join("")}</div><div class="yr-k"></div><div class="lc-r" aria-live="polite"></div></div>`;el.firstChild.dispatchEvent(new CustomEvent("chart:new",{bubbles:true}));   // the site's script draws a new chart in from the left
 const svg=el.querySelector("svg"),tt=el.querySelector(".b-tt"),box=svg.parentElement,key=el.querySelector(".yr-k"),read=el.querySelector(".lc-r");
 const dark=()=>{const t=document.documentElement.dataset.theme;return !paper&&(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)};
 const tint=(R,v)=>view!=="share"?mix(R[view],v/VIEW[view].max):v<=1?mix(R.low,v):mix(R.share,(v-1)/(VIEW.share.max-1));
 // the hours as a picture: one pixel per hour, enlarged to whole pixels of the screen
 function picture(w,h,turn){const R=RAMP[dark()?"dark":"light"],V=VIEW[view].v,nx=turn?24:days,ny=turn?days:24,a=Object.assign(document.createElement("canvas"),{width:nx,height:ny}),c=a.getContext("2d"),I=c.createImageData(nx,ny);
  for(let i=0;i<N;i++){const d=i/24|0,u=i%24,k=4*(turn?d*24+u:u*days+d);I.data.set([...tint(R,V[i]),255],k)}c.putImageData(I,0,0);
  const s=Math.min(3,devicePixelRatio||1),b=Object.assign(document.createElement("canvas"),{width:nx*Math.ceil(w*s/nx),height:ny*Math.ceil(h*s/ny)}),g=b.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(a,0,0,b.width,b.height);return b.toDataURL()}
 function draw(){
  const W=inner(box);if(W<200)return;const turn=W<620,x0=turn?40:34,x1=W-(turn?2:4),y1=turn?44:30,mh=turn?days*2:Math.round(Math.max(300,Math.min(400,W*.4))),y0=y1+mh,bh=turn?150:132,b1=y0+(turn?66:62),b0=b1+bh,H=b0+24;
  Object.assign(q,{W,H,turn,x0,x1,y0,y1,b0,b1});svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("width",W);svg.setAttribute("height",H);
  const day2=v=>turn?y1+v/days*mh:x0+v/days*(x1-x0),hr=v=>turn?x0+v/24*(x1-x0):y1+v/24*mh,g=S("g",{class:"gr"}),im=S("image",{x:x0,y:y1,width:x1-x0,height:mh,preserveAspectRatio:"none",href:picture(x1-x0,mh,turn)}),lines=S("g",{class:"cut"}),bx=v=>x0+v/days*(x1-x0),max=2500,sy=v=>b0-v/1000/max*bh;
  Object.assign(q,{day2,hr,bx,sy});
  g.append(S("text",{class:"at",x:0,y:14},"ساعة اليوم (UTC+1)"));
  for(const h of [0,6,12,18,24])g.append($D(turn?S("text",{x:hr(h),y:y1-8,"text-anchor":h===24?"end":h?"middle":"start"},String(h)):S("text",{x:x0-9,y:hr(h),dy:h===24?"0":h?".32em":".7em","text-anchor":"end"},String(h))));
  for(const m of M){const c=(m.a+m.b)/2;if(m.a)lines.append($D(turn?S("line",{x1:x0,x2:x1,y1:day2(m.a),y2:day2(m.a)}):S("line",{x1:day2(m.a),x2:day2(m.a),y1,y2:y0})));
   g.append($D(turn?S("text",{x:0,y:day2(c),dy:".32em"},m.n.slice(0,3)):S("text",{x:day2(c),y:y0+18,"text-anchor":"middle"},W<860?m.n.slice(0,3):m.n)))}
  // energy of every month: wind and solar power stacked, the consumption as a line over the column
  const B=S("g",{class:"mo-b"});g.append(S("text",{class:"at",x:0,y:b1-(turn?36:14)},"الطاقة في الشهر (TWh)"));
  for(const v of [0,1,2])g.append(S("line",{x1:x0,x2:x1,y1:sy(v*1e6),y2:sy(v*1e6),class:v?null:"ax"}),S("text",{x:x0-9,y:sy(v*1e6),dy:".32em","text-anchor":"end"},String(v)));
  M.forEach((m,i)=>{const a=bx(m.a),w=bx(m.b)-a,cw=Math.min(w-(turn?5:10),46),x=a+(w-cw)/2,y=sy(m.w),z=sy(m.w+m.s);
   B.append(S("rect",{class:"w",x,y,width:cw,height:b0-y}),S("path",{class:"s",d:`M${x},${y-2}V${z+3}Q${x},${z} ${x+3},${z}H${x+cw-3}Q${x+cw},${z} ${x+cw},${z+3}V${y-2}Z`}),S("line",{class:"u",x1:x-3,x2:x+cw+3,y1:sy(m.u),y2:sy(m.u)}));
   g.append(S("text",{x:a+w/2,y:b0+18,"text-anchor":"middle"},turn?m.n[0]:m.n.slice(0,3)))});
  const L=S("g",{class:"lg"});let lx=x1;for(const [k,n] of [["u","الاستهلاك"],["s","الشمس"],["w","الرياح"]]){const t=S("text",{x:lx,y:b1-14,"text-anchor":"end"},n);L.append($D(t));svg.replaceChildren($D(L));const w=t.getComputedTextLength();lx-=w+8;L.append($D(k==="u"?S("line",{class:"u",x1:lx-16,x2:lx,y1:b1-18.5,y2:b1-18.5}):S("rect",{class:k,x:lx-11,y:b1-24,width:11,height:11,rx:2})));lx-=k==="u"?34:29}
  q.box=S("rect",{class:"cur",visibility:"hidden"});q.col=S("rect",{class:"cur",visibility:"hidden"});svg.replaceChildren($D(g),$D(im),$D(lines),$D(B),$D(L),$D(q.box),$D(q.col));legend();if(hot!=null)point(hot);
 }
 function legend(){const v=VIEW[view],R=RAMP[dark()?"dark":"light"],n=48,st=Array.from({length:n+1},(_,i)=>{const t=i/n*v.max;return `rgb(${tint(R,t).join()}) ${(i/n*100).toFixed(1)}%`});
  const cut=100/v.max,css=view==="share"?`linear-gradient(90deg,rgb(${mix(R.low,0).join()}) 0,rgb(${mix(R.low,1).join()}) ${cut}%,rgb(${mix(R.share,0).join()}) ${cut}%,${R.share.slice(1).map((c,i)=>`${c} ${cut+(100-cut)*(i+1)/(R.share.length-1)}%`).join()})`:`linear-gradient(90deg,${st.join()})`;
  key.innerHTML=`<i style="background:${css}"></i>${v.ticks.map(([t,s],i)=>`<span style="left:${100*t/v.max}%"${i?i===v.ticks.length-1&&t===v.max?' class="z"':"":' class="a"'}>${$D(s)}</span>`).join("")}`;key.setAttribute("role","img");key.setAttribute("aria-label",`مقياس الألوان من ${$D(v.ticks[0][1])} إلى ${$D(v.ticks.at(-1)[1])}`)}
 const say=()=>{read.innerHTML=`${$D(VIEW[view].r)}<p class="lk"><a href="#wind-solar">أوراق أساسية</a><a href="\${UNIT_PAGE.plant}">حاسبة</a></p>`};
 const off=()=>{hot=null;tt.hidden=true;for(const x of [q.box,q.col])x?.setAttribute("visibility","hidden")};
 const set=(r,x,y,w,h)=>{for(const [k,v] of Object.entries({x,y,width:w,height:h}))r.setAttribute(k,v);r.setAttribute("visibility","visible")};
 const rows=(w,s,u,f)=>`${row(f(w),"wind",'<i class="sq w"></i>')}${row(f(s),"solar",'<i class="sq s"></i>')}${row(f(u),"الاستهلاك",'<i class="u"></i>')}${row(Math.round(100*(w+s)/u)+"%","من الاستهلاك")}`;
 function point(p){off();hot=p;let x,y;
  if(p<0){const m=M[-p-1],a=q.bx(m.a),w=q.bx(m.b)-a;set(q.col,a+1,q.b1,w-2,q.b0-q.b1);tt.innerHTML=`<p class="x">${$D(m.n)} ${$D(date(0).getUTCFullYear())}</p>${$D(rows(m.w,m.s,m.u,v=>`⁦${$D((v/1e6).toFixed(2))} TWh⁩`))}`;x=a+w/2;y=(q.b0+q.b1)/2}
  else{const d=p/24|0,h=p%24,a=q.day2(d),b=q.day2(d+1),c=q.hr(h),f=q.hr(h+1);q.turn?set(q.box,c,a-1,f-c,b-a+2):set(q.box,a-1,c,b-a+2,f-c);tt.innerHTML=`<p class="x">${$D(day(p))}, ${$D(hour(p))}</p>${$D(rows(wind[p],solar[p],use[p],v=>`⁦${$D(gw(v))} GW⁩`))}`;x=q.turn?(c+f)/2:(a+b)/2;y=q.turn?(a+b)/2:(c+f)/2}
  place(tt,box,svg,q.W,x,y)}
 const near=ev=>{const r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*q.W,y=(ev.clientY-r.top)/r.height*q.H,u=(x-q.x0)/(q.x1-q.x0);if(u<0||u>=1)return off();
  if(y>=q.y1&&y<q.y0){const v=(y-q.y1)/(q.y0-q.y1),d=Math.floor((q.turn?v:u)*days),h=Math.floor((q.turn?u:v)*24),p=d*24+h;if(p!==hot)point(p)}
  else if(y>=q.b1&&y<=q.b0+22){const d=u*days,p=-1-M.findIndex(m=>d>=m.a&&d<m.b);if(p!==hot)point(p)}else off()};
 svg.addEventListener("pointermove",near);svg.addEventListener("pointerdown",near);svg.addEventListener("pointerleave",ev=>{if(ev.pointerType==="mouse")off()});svg.addEventListener("blur",off);
 svg.addEventListener("keydown",ev=>{const k=hot==null||hot<0?null:hot,[a,b]=q.turn?[1,24]:[24,1],s={ArrowRight:a,ArrowLeft:-a,ArrowDown:b,ArrowUp:-b,PageDown:24*7,PageUp:-24*7}[ev.key];
  if(s||ev.key==="Home"||ev.key==="End"){ev.preventDefault();point(ev.key==="Home"?0:ev.key==="End"?N-1:k==null?0:Math.max(0,Math.min(N-1,k+s)))}else if(ev.key==="Escape")off()});
 el.addEventListener("click",ev=>{const b=ev.target.closest(".lc-l button");if(!b)return;view=b.dataset.v;el.querySelectorAll(".lc-l button").forEach(x=>x.setAttribute("aria-pressed",x===b));off();draw();say()});
 draw();say();resized(box,()=>{off();draw()});addEventListener("themechange",draw);
 addEventListener("beforeprint",()=>{paper=true;draw()});addEventListener("afterprint",()=>{paper=false;draw()});
}

const CHART={lchart:["co2-plasma",plasma],lmeoh:["co2-methanol",methanol],lyear:["west-denmark-2025",year]};
export const load=el=>fetch(`../assets/data/${CHART[el.id][0]}.json`).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(D=>CHART[el.id][1](el,D)).catch(err=>{console.warn(err);el.classList.add("none")});
export {S,num,inner,place,resized};   // for models.js
/* made by a program from /assets/js/charts.js, sha256 cea399c042ac8a0b */
