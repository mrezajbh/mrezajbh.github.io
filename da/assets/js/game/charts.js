import{$D,$P,$Z}from"../i18n.js";// The charts of the game: bars by decade with the real Denmark beside them, power by source, and lines by decade. Each has a note on hover and a table.
const NS="http://www.w3.org/2000/svg";
const S=(t,a={},...k)=>{const x=document.createElementNS(NS,t);for(const n in a)x.setAttribute(n,a[n]);x.append(...[...k].map(v=>$Z($D(v))));return x};
const step=m=>{const r=m/4,e=10**Math.floor(Math.log10(r));return[1,2,2.5,5,10].find(x=>x*e>=r*.999)*e};
function frame(el,o){
  const cap=el.querySelector("figcaption"),box=document.createElement("div"),tt=document.createElement("div");box.className="g-cv";tt.className="g-tt";tt.hidden=true;el.replaceChildren($Z($D(cap)),$Z($D(box)));
  if(o.key)box.insertAdjacentHTML("beforebegin",$Z(`<ul class="g-key">${o.key.map(([n,c])=>`<li><i class="${c}"></i>${$D(n)}</li>`).join("")}</ul>`));
  const d=document.createElement("details");d.className="g-tab";d.innerHTML=$Z(`<summary>Tabel</summary><div><table><thead><tr>${o.head.map(h=>`<th scope="col">${$D(h)}</th>`).join("")}</tr></thead><tbody>${o.rows.map(r=>`<tr>${r.map((v,i)=>i?`<td>${$D(v)}</td>`:`<th scope="row">${$D(v)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`);if(!o.mini)el.append($Z($D(d)));
  const svg=S("svg",{role:"img",tabindex:0,"aria-label":o.label});box.append($Z($D(svg)),$Z($D(tt)));let at=-1,q;
  const st=step(Math.max(o.hi-o.lo,1e-9)),lo=Math.floor(o.lo/st+1e-9)*st,hi=Math.max(st,Math.ceil(o.hi/st-1e-9)*st);
  function draw(){
    const W=box.clientWidth,H=o.mini?112:Math.round(Math.max(150,Math.min(o.high||210,W*.5)));if(W<120)return;const x0=38,x1=W-4,y0=H-22,y1=10,b=(x1-x0)/o.x.length,X=i=>x0+i*b,Y=v=>y0-(v-lo)/(hi-lo)*(y0-y1);q={X,Y,b,W,y0,y1};
    svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("height",H);const g=S("g",{class:"gr"});
    for(let v=lo;v<=hi+st/2;v+=st)g.append(S("line",{x1:x0,x2:x1,y1:Y(v),y2:Y(v),class:Math.abs(v)<st/9?"ax":""}),S("text",{x:x0-7,y:Y(v),dy:".32em","text-anchor":"end"},(+v.toPrecision(3)).toLocaleString("en-US",{maximumFractionDigits:6}).replace("-","−")));
    o.x.forEach((v,i)=>{if(v%(b*5<34?100:50)===0)g.append(S("text",{x:X(i),y:H-5},String(v)))});svg.replaceChildren($Z($D(g)),S("rect",{class:"hv",x:0,y:y1,width:b,height:y0-y1,visibility:"hidden"}));o.draw(q,svg);show(at);
  }
  function show(i){at=i;const r=svg.querySelector(".hv"),T=i<0?"":o.tip(i);if(!T){tt.hidden=true;r?.setAttribute("visibility","hidden");return}r.setAttribute("x",q.X(i));r.setAttribute("visibility","visible");tt.innerHTML=$Z($D(T));tt.hidden=false;const w=tt.offsetWidth,x=q.X(i)+q.b/2;tt.style.left=Math.max(0,Math.min(q.W-w,x<q.W/2?x+q.b:x-q.b-w))+"px"}
  const find=e=>{const r=svg.getBoundingClientRect(),i=Math.floor((e.clientX-r.left-q.X(0))/q.b);show(i>=0&&i<o.x.length?i:-1)};
  svg.addEventListener("pointermove",find);svg.addEventListener("pointerdown",find);svg.addEventListener("pointerleave",()=>show(-1));svg.addEventListener("blur",()=>show(-1));
  svg.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();let i=at<0&&d<0?o.x.length:at;do i+=d;while(i>=0&&i<o.x.length&&!o.tip(i));if(i>=0&&i<o.x.length)show(i)});
  draw();let w=box.clientWidth;new ResizeObserver(()=>{if(box.clientWidth!==w){w=box.clientWidth;draw()}}).observe(box);
}
// a bar with a round end away from the zero line
const bar=(x,w,a,b)=>{const r=Math.min(3,w/2,Math.abs(a-b)),d=b<a?1:-1;return`M${x},${a}V${b+d*r}Q${x},${b} ${x+r},${b}H${x+w-r}Q${x+w},${b} ${x+w},${b+d*r}V${a}Z`};
// range = a common scale for charts side by side; mini = a small one without a table of its own
const BOTH=["Dit Danmark","Med de virkelige valg"];
export function columns(el,{x,you,real,unit,f,name=BOTH,range,mini}){
  const all=range||[0,...you,...real.filter(v=>v!==null)];
  frame(el,{x,mini,lo:Math.min(...all),hi:Math.max(...all),label:mini?"Søjler for hvert årti i spillet.":"Søjler for hvert årti i spillet og en linje ved værdien med Danmarks virkelige valg. Tabellen nedenfor indeholder værdierne.",key:mini?null:[[name[0],"c1"],[name[1],"re"]],
    head:["Årti",name[0],name[1]],rows:x.map((v,i)=>[`${$D(v)} til ${$D(v+9)}`,you[i]===undefined?"":f(you[i]),real[i]===null?"":f(real[i])]).filter(r=>r[1]||r[2]),
    draw(q,s){const w=Math.max(3,q.b-3);you.forEach((v,i)=>s.append(S("path",{class:"c1",d:bar(q.X(i)+1.5,w,q.Y(0),q.Y(v))})));real.forEach((v,i)=>{if(v!==null)s.append(S("line",{class:"re",x1:q.X(i)+.5,x2:q.X(i)+q.b-.5,y1:q.Y(v),y2:q.Y(v)}))})},
    tip:i=>you[i]===undefined&&real[i]===null?"":`<b>${$D(x[i])} til ${$D(x[i]+9)}</b>${you[i]===undefined?"":`<span><i class="c1"></i>${$D(name[0])}: ${$D(f(you[i]))}</span>`}${real[i]===null?"":`<span><i class="re"></i>${$D(name[1])}: ${$D(f(real[i]))}</span>`}<small>${$D(unit)}</small>`});
}
// names = [label, class]; a row can hold values below zero (what is taken out of the air), they hang under the line. real = the net of the real Denmark
const BARS="Stablede søjler med hvert årtis strøm efter kilde. Tabellen nedenfor indeholder værdierne.",NOBARS="Endnu intet kraftværk.";
export function stack(el,{x,names,rows,unit,f,real,label=BARS,none=NOBARS}){
  const used=names.map((n,k)=>rows.some(r=>Math.abs(r[k])>1e-6)),sum=rows.map(r=>r.reduce((a,b)=>a+b,0)),up=rows.map(r=>r.reduce((a,b)=>a+Math.max(0,b),0)),R=(real||[]).filter(v=>v!==null);
  if(!used.some(Boolean)){el.insertAdjacentHTML("beforeend",$Z(`<p class="g-hint">${$D(none)}</p>`));return}
  const low=Math.min(0,...rows.map(r=>r.reduce((a,b)=>a+Math.min(0,b),0))),key=names.filter((_,k)=>used[k]);if(real)key.push(["Med de virkelige valg, alt i alt","re"]);
  frame(el,{x,lo:low,hi:Math.max(.001,...up,...R),label,key,
    head:["Årti",...names.filter((_,k)=>used[k]).map(n=>n[0]),"I alt",...real?["Med de virkelige valg"]:[]],rows:rows.map((r,i)=>[`${$D(x[i])} til ${$D(x[i]+9)}`,...r.filter((_,k)=>used[k]).map(f),f(sum[i]),...real?[real[i]===null?"":f(real[i])]:[]]),
    draw(q,s){const w=Math.max(3,q.b-3);rows.forEach((r,i)=>{let a=0,b=0;r.forEach((v,k)=>{const h=Math.abs(q.Y(0)-q.Y(v));if(h>.4)s.append(S("rect",{class:names[k][1],x:q.X(i)+1.5,width:w,y:v>0?q.Y(a+v):q.Y(b),height:Math.max(.6,h-(h>4?1.5:.3))}));if(v>0)a+=v;else b+=v})});
      (real||[]).forEach((v,i)=>{if(v!==null)s.append(S("line",{class:"re",x1:q.X(i)+.5,x2:q.X(i)+q.b-.5,y1:q.Y(v),y2:q.Y(v)}))})},
    tip:i=>{const you=rows[i]&&(up[i]>0||sum[i]<0);if(!you&&(!real||real[i]===null))return"";return`<b>${$D(x[i])} til ${$D(x[i]+9)}${you?`: ${$D(f(sum[i]))} ${$D(unit)}`:""}</b>${you?names.map((n,k)=>Math.abs(rows[i][k])>1e-6?`<span><i class="${n[1]}"></i>${$D(n[0])}: ${$D(f(rows[i][k]))}</span>`:"").reverse().join(""):""}${real&&real[i]!==null?`<span><i class="re"></i>Med de virkelige valg: ${$D(f(real[i]))}</span>`:""}`}});
}
// lines by decade: rows = [{name, tag, cls, v, from, at: [decade, value, anchor]}]; a line with "from" leaves the first line of the list there and has no values of its own before
export function curves(el,{x,rows,unit,f,label}){
  const all=rows.flatMap(r=>r.v),own=(r,i)=>i>(r.from??-1);
  frame(el,{x,high:264,lo:Math.min(0,...all),hi:Math.max(...all),label,key:rows.map(r=>[r.name,r.cls]),head:["Årti",...rows.map(r=>r.name)],rows:x.map((v,i)=>[`${$D(v)} til ${$D(v+9)}`,...rows.map(r=>own(r,i)?f(r.v[i]):"")]),
    draw(q,s){const X=i=>q.X(i)+q.b/2,n=x.length-1;for(const r of rows.slice().reverse()){const d="M"+r.v.map((v,i)=>[i,v]).slice(r.from||0).map(([i,v])=>`${X(i).toFixed(1)},${q.Y(v).toFixed(1)}`).join("L");s.append(S("path",{class:"lu",d}),S("path",{class:"ln "+r.cls,d}))}
      for(const r of rows){const[i,v,a]=r.at;s.append(S("circle",{class:"ld "+r.cls,cx:X(n),cy:q.Y(r.v[n]),r:4.5}),S("text",{class:"lt",x:X(i),y:q.Y(v),"text-anchor":a},r.tag))}},
    tip:i=>`<b>${$D(x[i])} til ${$D(x[i]+9)}</b>${rows.filter(r=>own(r,i)).map(r=>`<span><i class="${r.cls}"></i>${$D(r.name)}: ${$D(f(r.v[i]))}</span>`).join("")}<small>${$D(unit)}</small>`});
}
/* made by a program from /assets/js/game/charts.js, sha256 f9b9906d32f87c4b */
