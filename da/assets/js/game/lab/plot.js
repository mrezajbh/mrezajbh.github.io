import{$D,$P,$Z}from"../../i18n.js";// A small chart for a running machine: axes once, then lines, points and words that change from picture to picture. Text is drawn in the size of the page, so it stays sharp and readable.
const NS="http://www.w3.org/2000/svg",make=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append($Z($D(e)));return e},r1=x=>Math.round(x*10)/10;
export class Plot{
  // o: {x: [from, to], y: [from, to], xt, yt: marks, xl, yl: names of the axes, fx, fy: how a mark is written, label: what the chart shows, for those who hear it, pad: [top, right, bottom, left]}
  constructor(el,o){this.el=el;this.o=o;this.keys=new Map;this.svg=make("svg",{role:"img","aria-label":o.label||""},el);this.back=make("g",{},this.svg);this.body=make("g",{},this.svg);this.see=new ResizeObserver(()=>{if(!el.isConnected){this.see.disconnect();return}this.size()});this.see.observe(el);this.size()}
  size(){const w=this.el.clientWidth||340,h=this.el.clientHeight||150;if(w===this.w&&h===this.h)return;this.w=w;this.h=h;this.svg.setAttribute("viewBox",`0 0 ${w} ${h}`);this.axes();const l=[...this.keys.values()];for(const k of l)if(k.again)k.again()}
  set(o){Object.assign(this.o,o);this.axes();for(const k of[...this.keys.values()])if(k.again)k.again()}
  get pad(){return this.o.pad||[20,12,30,34]}
  X(v){const[a,b]=this.o.x,p=this.pad;return p[3]+(v-a)/(b-a)*(this.w-p[1]-p[3])}
  Y(v){const[a,b]=this.o.y,p=this.pad;return this.h-p[2]-(v-a)/(b-a)*(this.h-p[0]-p[2])}
  // the value under a place on the page
  at(cx,cy){const r=this.svg.getBoundingClientRect(),p=this.pad,[a,b]=this.o.x,[c,d]=this.o.y,k=this.w/r.width;return[a+((cx-r.left)*k-p[3])/(this.w-p[1]-p[3])*(b-a),c+(this.h-p[2]-(cy-r.top)*k)/(this.h-p[0]-p[2])*(d-c)]}
  axes(){
    const o=this.o,p=this.pad,b=this.back,fx=o.fx||String,fy=o.fy||String;b.textContent="";const y0=this.h-p[2],x1=this.w-p[1];
    for(const v of o.yt||[]){const y=r1(this.Y(v));make("line",{x1:p[3],x2:x1,y1:y,y2:y,class:"la-gd"},b);make("text",{x:p[3]-6,y:y+4,"text-anchor":"end"},b).textContent=$Z($D(fy(v)))}
    make("line",{x1:p[3],x2:x1,y1:y0,y2:y0,class:"la-ax"},b);for(const v of o.xt||[]){const x=r1(this.X(v));make("line",{x1:x,x2:x,y1:y0,y2:y0+4,class:"la-ax"},b);make("text",{x,y:y0+15,"text-anchor":"middle"},b).textContent=$Z($D(fx(v)))}
    if(o.yl)make("text",{x:Math.min(p[3],8),y:12,class:"la-nm"},b).textContent=$Z($D(o.yl));if(o.xl)make("text",{x:x1,y:this.h-2,"text-anchor":"end",class:"la-nm"},b).textContent=$Z($D(o.xl));
  }
  get(k,n,cls){let e=this.keys.get(k);if(!e){e={e:make(n,{},this.body)};this.keys.set(k,e)}if(e.cls!==cls){e.cls=cls;e.e.setAttribute("class",cls||"")}return e}
  // a line through points [x, y]; close: the area down to the value `close`
  line(k,P,cls,close){const e=this.get(k,"path",cls);e.again=()=>{let d="";P.forEach((p,i)=>{d+=`${(i?"L":"M")+(r1(this.X(p[0])))} ${r1(this.Y(p[1]))}`});if(close!==undefined&&P.length){const y=r1(this.Y(close));d+=`L${r1(this.X(P[P.length-1][0]))} ${y}L${r1(this.X(P[0][0]))} ${y}Z`}e.e.setAttribute("d",d)};e.again();return e.e}
  shape(k,P,cls){const e=this.get(k,"path",cls);e.again=()=>{e.e.setAttribute("d",P.length?`${P.map((p,i)=>`${(i?"L":"M")+(r1(this.X(p[0])))} ${r1(this.Y(p[1]))}`).join("")}Z`:"")};e.again();return e.e}
  box(k,x0,x1,y0,y1,cls){return this.shape(k,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],cls)}
  dot(k,x,y,r,cls){const e=this.get(k,"circle",cls);e.again=()=>{e.e.setAttribute("cx",r1(this.X(x)));e.e.setAttribute("cy",r1(this.Y(y)));e.e.setAttribute("r",r)};e.again();return e.e}
  // points as small crosses, for what somebody else measured
  cross(k,P,cls,s=4){const e=this.get(k,"path",cls);e.again=()=>{e.e.setAttribute("d",P.map(([x,y])=>{const a=r1(this.X(x)),b=r1(this.Y(y));return`M${a-s} ${b-s}l${2*s} ${2*s}M${a-s} ${b+s}l${2*s} ${-2*s}`}).join(""))};e.again();return e.e}
  // words at a value; dx, dy: a small step away from it in pixels
  word(k,x,y,t,cls="",dx=0,dy=0,to="start"){const e=this.get(k,"text",cls);e.again=()=>{e.e.setAttribute("x",r1(this.X(x)+dx));e.e.setAttribute("y",r1(this.Y(y)+dy));e.e.setAttribute("text-anchor",to)};if(e.t!==t){e.t=t;e.e.textContent=$Z($D(t))}e.again();return e.e}
  drop(...k){for(const x of k){const e=this.keys.get(x);if(e){e.e.remove();this.keys.delete(x)}}}
}
/* made by a program from /assets/js/game/lab/plot.js, sha256 f370b60b439c7132 */
