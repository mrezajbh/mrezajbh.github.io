// A played game in numbers that a model can learn from: what the choices were in each era, and what came out.
import * as E from "./engine.js";
const {N,A}=E;
export const ERAS=[["من 1850 إلى 1899",0,5],["من 1900 إلى 1949",5,10],["من 1950 إلى 1989",10,14],["من 1990 إلى 2019",14,17],["من 2020 إلى 2049",17,20]];
export const LATE=[["عقد 2020",17,18],["عقد 2030",18,19],["عقد 2040",19,20]];
export const FIELDS=["المنازل","العزل","العمل","التنقّل","المزارع","الكهرباء","Power-to-X","CO₂ المُزال","النمو والمال"];
const sum=v=>v.reduce((a,b)=>a+b,0),part=(R,of,test)=>{let x=0,all=0;for(let a=0;a<A;a++){const w=of(R.area[a].need);all+=w;if(test(a))x+=w}return all>1e-12?x/all:0};
const made=R=>sum(Object.entries(R.power).filter(([k])=>k!=="cur"&&k!=="miss"&&k!=="exp").map(x=>x[1])),from=(R,...k)=>{const m=made(R);return m>1e-9?sum(k.map(i=>R.power[i]))/m:0};
const stand=(s,k,t)=>sum(Array.from({length:A},(_,a)=>E.standing(s,E.KINDS.indexOf(k),a,t)));
// [id, field, name, first decade in which it can be anything but zero, value of a decade, unit, 1 = a result and not a choice: shown, but not given to the models]
export const LIST=[
 ["hp",0,"المنازل على المضخات الحرارية",8,R=>part(R,q=>q.heat,a=>R.h[a]===4||R.h[a]===8),"%"],
 ["net",0,"المنازل على تدفئة المناطق",5,R=>part(R,q=>q.heat,a=>R.h[a]>=5),"%"],
 ["hfos",0,"المنازل على الفحم أو النفط أو الغاز",0,R=>part(R,q=>q.heat,a=>[1,2,3,5,7].includes(R.h[a])),"%"],
 ["ins",1,"حرارة وفّرها العزل",10,R=>1-sum(R.area.map(a=>a.need.useful))/sum(R.area.map(a=>a.need.heat)),"%"],
 ["motor",2,"العمل الذي تنجزه المحركات الكهربائية",3,R=>part(R,q=>q.work,a=>R.w[a]>=2),"%"],
 ["clean",2,"حرارة المصانع من الكهرباء أو الخشب",3,R=>part(R,q=>q.boil,a=>R.w[a]>=5),"%"],
 ["rail",3,"التنقّل بالقطارات الكهربائية",3,R=>part(R,q=>q.travel,a=>R.r[a]>=3),"%"],
 ["ecar",3,"التنقّل بالسيارات الكهربائية",14,R=>part(R,q=>q.travel,a=>R.r[a]>=4),"%"],
 ["lorry",3,"النقل بالشاحنات الكهربائية",16,R=>part(R,q=>q.travel,a=>R.r[a]===5),"%"],
 ["farm",4,"روث سائل نظيف، علف أفضل، حقول تُدار بعناية",15,R=>part(R,q=>q.heat,a=>R.farm[a]>=2)-.5*part(R,q=>q.heat,a=>R.farm[a]===2),"%"],
 ["half",4,"نصف الحيوانات",0,R=>part(R,q=>q.heat,a=>R.farm[a]===1||R.farm[a]===4),"%"],
 ["nuke",5,"الكهرباء من المفاعلات",10,R=>from(R,"nuclear"),"%"],
 ["land",5,"الكهرباء من الرياح على اليابسة",4,R=>from(R,"wind"),"%"],
 ["sea",5,"الكهرباء من الرياح في البحر",14,R=>from(R,"sea"),"%"],
 ["sun",5,"الكهرباء من الشمس",12,R=>from(R,"sun"),"%"],
 ["wood",5,"الكهرباء من الخشب والقش",3,R=>from(R,"wood"),"%"],
 ["fire",5,"الكهرباء من الفحم والنفط والغاز",3,R=>from(R,"coal","oil","gas"),"%"],
 ["link",5,"الكابلات بين المناطق",3,(R,P,s)=>sum(Array.from(s.link))/s.link.length,"%"],
 ["abroad",5,"الكابلات إلى الجيران، كجزء من الممكن",6,(R,P,s)=>stand(s,"abroad",R.t)/sum(E.POT.map(x=>x.abroad)),"%"],
 ["warm",0,"حرارة الأنابيب من الشمس أو الأرض",13,(R,P,s)=>{const q=sum(R.area.map((a,i)=>R.h[i]>=5?a.need.useful:0));return q>1e-9?Math.min(1,(stand(s,"solheat",R.t)+stand(s,"geo",R.t))*8.76/q):0},"%"],
 ["bat",5,"البطاريات، كجزء من الحمل المتوسط",16,(R,P,s)=>R.el>1e-9?stand(s,"battery",R.t)*8.76/R.el:0,"%"],
 ["h2",6,"الهيدروجين، نسبةً إلى الكهرباء المنتَجة",4,R=>{const m=made(R);return m>1e-9?sum(R.grid.map(x=>x.h2))/m:0},"%"],
 ["efuel",6,"السفن والطائرات والآلات على الوقود الإلكتروني",15,R=>{const q=sum(R.area.map(a=>a.need.ships));return q>1e-9?Math.min(1,R.fuel.efuel/q):0},"%"],
 ["nh3",6,"الأسمدة والسفن على الأمونيا الخضراء",7,R=>{const q=sum(R.area.map(a=>a.need.nitro))*17/14*5.1667/1000+.15*sum(R.area.map(a=>a.need.ships));return q>1e-9?Math.min(1,R.fuel.ammonia/q):0},"%"],
 ["h2st",6,"الكهرباء من الهيدروجين",15,R=>from(R,"h2"),"%"],
 ["bio",6,"الغاز الحيوي، كجزء من الممكن",12,R=>R.fuel.bio/(8.76*sum(E.POT.map(x=>x.biogas))),"%"],
 ["store",7,"CO₂ إلى باطن الأرض، لكل شخص",14,R=>-R.co2.stored/R.pop,"t"],
 ["wet",7,"ترب خُثّ أُعيد ترطيبها",15,(R,P,s)=>stand(s,"wet",R.t)/sum(E.POT.map(x=>x.wet)),"%"],
 ["char",7,"قش حُوّل إلى فحم حيوي",17,(R,P,s)=>stand(s,"char",R.t)/sum(E.POT.map(x=>x.char)),"%"],
 ["trees",7,"الغابة الجديدة، كجزء من الأرض المتاحة",0,(R,P,s)=>stand(s,"forest",R.t)/sum(E.POT.map(x=>x.forest)),"%"],
 ["pio",8,"التقنيات الرائدة",0,(R,P)=>P.pio>=0?1:0,"%"],
 ["steps",8,"خطوات النمو",0,(R,P)=>sum(Array.from(P.d,(d,a)=>(d===3?1:d)*R.area[a].people))/R.pop,"step"],
 ["use",8,"الكهرباء التي يستعملها كل شخص",3,R=>R.el/R.pop,"MWh",1],
 ["spare",8,"كهرباء الرياح والشمس التي لا يستعملها أحد",4,R=>{const p=R.power,m=p.wind+p.sea+p.sun;return m>1e-9?Math.min(1,p.cur/m):0},"%",1],
 ["share",8,"الدخل المصروف على الطاقة",0,R=>R.share,"%",1]
];
// the columns of a row: every feature in every era in which it can happen
export const columns=eras=>eras.flatMap(([era,a,b],e)=>LIST.map((f,i)=>({f:i,e,era,id:f[0],field:f[1],name:f[2],unit:f[5],from:Math.max(a,f[3]),to:b,result:!!f[6]})).filter(c=>c.from<c.to));
export const FULL=columns(ERAS),SHORT=columns(LATE);
// what came out: warming, living standard, greenhouse gases of the 2040s (Mt a year), towns, energy bill, gases since the start (Mt), energy bill since the start
export const OUT=["deg","wel","net","cities","share","sum","pay"];
// play a game and take the notes: next(s) gives the plan of the next decade, or {plan, state} when the decade is played already; s0 is where the game starts
export function record(next,s0=E.start(),cols=FULL){
  let s=s0;const row=new Float32Array(cols.length),t0=s.t;let sum10=0;
  while(s.t<N){const q=next(s),P=q.plan||q;s=q.state||E.step(s,P);const R=s.last,t=R.t,v=LIST.map(f=>t>=f[3]?f[4](R,P,s):0);cols.forEach((c,j)=>{if(t>=c.from&&t<c.to)row[j]+=v[c.f]/(c.to-Math.max(c.from,t0))})}
  for(const x of s.co2.slice(t0))sum10+=10*x;
  const r=E.result(s);return{row,s,r,out:[r.deg,r.wel,r.net,r.cities,r.share,sum10,(s.paid-s0.paid)/(s.earned-s0.earned)]};
}
// the same decade by decade: {id: [value of the 1850s, ...]}, null where a choice is not known yet
const DEC=columns(Array.from({length:N},(_,t)=>[String(1850+10*t),t,t+1]));
export function decades(next,world=0){const{row}=record(next,E.start(world),DEC),o={};DEC.forEach((c,j)=>{(o[c.id]=o[c.id]||Array(N).fill(null))[c.e]=row[j]});return o}
/* made by a program from /assets/js/game/shares.js, sha256 85fce61025f488e2 */
