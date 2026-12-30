import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the drawings of the scenes, as text for an SVG (no page needed). One scale each, thin marks, colours of the companies only together with their emblem.
import {WHO,ic,num} from "./kit.js";
const f=x=>Math.round(x*10)/10,lang=()=>globalThis.document?.documentElement.lang||"en";
export const emblemAt=(style,x,y,s=16)=>`<svg x="${f(x-s/2)}" y="${f(y-s/2)}" width="${s}" height="${s}" viewBox="0 0 24 24" style="color:${WHO[style].color}" fill="currentColor">${$D(WHO[style].shape)}</svg>`;

// ---------- the week: need against power, 56 steps of three hours
// Arabic with the digits 0 to 9, like all of the site
const locale=()=>({en:"en-GB",ar:"ar-u-nu-latn"})[lang()]||lang();
const day=(d,o)=>new Intl.DateTimeFormat(locale(),{timeZone:"UTC",...o}).format(new Date(Date.UTC(2025,0,1+d)));
export const dates=w=>{const d=Math.floor(w/8),x=new Intl.DateTimeFormat(locale(),{timeZone:"UTC",day:"numeric",month:"long",year:"numeric"}),a=new Date(Date.UTC(2025,0,1+d)),b=new Date(Date.UTC(2025,0,7+d));return x.formatRange?x.formatRange(a,b):x.format(a)};
export const weekday=(w,i,long)=>day(Math.floor((w+i)/8),{weekday:long?"long":"short"});
// need, have: 56 numbers; low: the same power without the station that may fail; id: for the part that is uncovered while the week runs
// hyd (level 2): the same power without the hydrogen stores; what lies between is theirs
export function weekChart({w=358,h=170,at=0,need,have,extra=0,low=null,hit=null,run=false,hyd=null}){
  const n=need.length,B=18,H=h-B,top=Math.max(...need)*1.12,cap=Math.min(Math.max(...have)+extra,Math.max(...need)*1.55),max=Math.max(top,cap),X=i=>f(i/(n-1)*w),Y=v=>f(H-Math.min(v,max*1.02)/max*(H-6)),line=a=>a.map((v,i)=>`${i?"L":"M"}${X(i)} ${Y(v)}`).join(""),area=(a,b)=>`${(line(a))+([...b.keys()].reverse().map(i=>`L${X(i)} ${Y(b[i])}`).join(""))}Z`,full=have.map(v=>v+extra),miss=full.map((v,i)=>Math.min(v,need[i]));
  let nights="",days="";for(let i=0;i<=n/8;i++){const a=X(Math.max(0,i*8-2)),b=X(Math.min(n-1,i*8+2));if(b>a)nights+=`<rect x="${a}" y="0" width="${f(b-a)}" height="${H}" fill="#04101c" opacity=".5"/>`;if(i<n/8)days+=`<text x="${f((i+.5)*w/(n/8))}" y="${h-3}" text-anchor="middle">${$D(weekday(at,i*8+4))}</text>`}
  const body=`<path class="pw" d="${area(full,full.map(()=>0))}"/>${extra?`<path class="ex" d="${area(full,have)}"/>`:""}${hyd?`<path class="hy" d="${area(full,hyd.map((v,i)=>Math.min(full[i],v+extra)))}"/>`:""}<path class="ms" d="${area(need,miss)}"/>${low?`<path class="lo" d="${line(low.map(v=>v+extra))}"/>`:""}<path class="pl" d="${line(full)}"/><path class="nl" d="${line(need)}"/>`;
  return`<svg class="o1-s-wk" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><defs><pattern id="o1-hx" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#ff8d78"/><rect width="2" height="6" fill="#7d1f14"/></pattern><clipPath id="o1-wc"><rect x="0" y="-4" width="${run?0:w}" height="${h+8}"/></clipPath></defs><g class="nt">${$D(nights)}</g>${hit?`<rect class="hb" x="${X(hit[0])}" y="0" width="${f(X(hit[1])-X(hit[0]))}" height="${H}" opacity="0"/>`:""}<line x1="0" x2="${w}" y1="${H}" y2="${H}" class="ax"/>${run?`<path class="nl gh" d="${line(need)}"/>`:""}<g clip-path="url(#o1-wc)">${$D(body)}</g><g class="tx">${$D(days)}</g>${run?`<line class="cu" x1="0" x2="0" y1="0" y2="${H}"/>`:""}</svg>`}

// ---------- 200 years: the homes of the four companies as layers, the player's at the bottom; the CO2 account below on the same years
export function shares(hist,styles,{w=358,h=170}={}){
  const R=34,W=w-R,B=18,H=h-B,X=y=>f((y-hist[0][0])/(hist[hist.length-1][0]-hist[0][0]||1)*W),Y=v=>f(H-v/1000*(H-4)),lay=[];let base=hist.map(()=>0);
  for(let c=0;c<4;c++){const t=hist.map((r,i)=>base[i]+r[1+c]);lay.push([styles[c],base,t]);base=t}
  const path=(b,t)=>`${(t.map((v,i)=>`${i?"L":"M"}${X(hist[i][0])} ${Y(v)}`).join(""))+([...b.keys()].reverse().map(i=>`L${X(hist[i][0])} ${Y(b[i])}`).join(""))}Z`,n=hist.length-1;
  return`<svg class="o1-s-hs" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><rect x="0" y="${Y(1000)}" width="${W}" height="${f(H-Y(1000))}" fill="#8fa3b5" opacity=".18"/>${lay.map(([s,b,t])=>`<path d="${path(b,t)}" fill="${WHO[s].color}" stroke="#0b1d2e" stroke-width="2" stroke-linejoin="round"/>`).join("")}<line x1="0" x2="${W}" y1="${H}" y2="${H}" class="ax"/>${lay.map(([s,b,t])=>t[n]-b[n]>70?emblemAt(s,W+16,Y((b[n]+t[n])/2),18):"").join("")}<g class="tx">${$D(ticks(hist,X,h))}</g><line class="cu" x1="${W}" x2="${W}" y1="0" y2="${H}"/></svg>`}
const ticks=(hist,X,h)=>{const a=hist[0][0],b=hist[hist.length-1][0],l=[1850,1900,1950,2000,2050].filter(y=>y>=a-6&&y<=b+1);return l.map((y,i)=>`<text x="${X(Math.max(a,Math.min(b,y)))}" y="${h-3}" text-anchor="${i===0?"start":y>=b-2?"end":"middle"}">${$D(y)}</text>`).join("")};
export function account(hist,limit,{w=358,h=110}={}){
  const R=34,W=w-R,B=18,H=h-B,max=Math.max(limit*1.06,hist[hist.length-1][5]*1.04),X=y=>f((y-hist[0][0])/(hist[hist.length-1][0]-hist[0][0]||1)*W),Y=v=>f(H-v/max*(H-4)),n=hist.length-1,line=hist.map((r,i)=>`${i?"L":"M"}${X(r[0])} ${Y(r[5])}`).join("");
  return`<svg class="o1-s-ac" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${line}L${X(hist[n][0])} ${H}L0 ${H}Z" class="co"/><path d="${line}" class="cl"/><line x1="0" x2="${W}" y1="${Y(limit)}" y2="${Y(limit)}" class="li"/><line x1="0" x2="${W}" y1="${H}" y2="${H}" class="ax"/><circle cx="${X(hist[n][0])}" cy="${Y(hist[n][5])}" r="5" class="ed"/><g class="tx">${$D(ticks(hist,X,h))}</g><line class="cu" x1="${W}" x2="${W}" y1="0" y2="${H}"/></svg>`}
export const xOf=(hist,y,w)=>f((y-hist[0][0])/(hist[hist.length-1][0]-hist[0][0]||1)*(w-34));
/* made by a program from /assets/js/game/one/charts.js, sha256 8e6892a3693b6d36 */
