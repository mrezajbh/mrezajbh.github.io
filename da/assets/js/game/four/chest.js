import{$D,$P,$Z}from"../../i18n.js";// Four companies on one Denmark: the letters of the chest. Every ten years somebody of a family puts one thing and one letter into an old chest (story.js) and asks each company for its word: one of three promises for the next ten years.
// A word is kept when, before the next letter, the crews of the company have finished so many orders of a kind, the library has learned so many things, or so many years went as promised. A kept word brings trust and a seal at once, a bold one two seals; a broken one costs trust. The most seals of an age win a crown (council.js).
// Nobody has to promise. The letters, and what they tell about Denmark, are those of the older game; the promises, their numbers and what they bring are rules of this game. No page here; the words stand in say.js.
import * as E from "../engine.js";
import {G} from "../data.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
import * as M from "./market.js";
const {A,NK,KINDS}=E,{clamp,sum}=M,CO=[0,1,2,3],ALL=[...Array(A).keys()];
const way=(k,...v)=>p=>p.k===k&&(!v.length||v.includes(p.v)),st=(...n)=>p=>p.k==="n"&&n.includes(KINDS[p.v]);
// which orders count for a promise
export const DOES={
  mills:st("windmill","watermill"),school:way("dist",1),park:way("dist",2),build:way("dist"),people:way("woo"),office:way("join"),forest:st("forest"),
  train:way("r",1),ecar:way("r",4,5),farm:way("f"),motor:way("w",2,3,4,5,6),cable:way("link"),
  station:st("coal","oilst","gasst","woodst","turbine"),wood:st("woodst"),gasst:st("gasst"),atom:st("nuclear"),wind:st("wind"),sea:st("sea"),sun:st("sun"),abroad:st("abroad"),
  oil:way("h",2),gas:way("h",3,7),pipes:way("h",5,6,7,8),straw:way("h",6),pump:way("h",4,8),walls:way("i"),
  biogas:st("biogas"),fuel:st("efuel","electro","soec"),ammonia:st("ammonia","electro","soec"),catch:st("capture","dac")};      // works without hydrogen stand idle, so the electrolysers for them count too
// what can be promised. m: orders that the crews finish; book: things that the library learns; f: years that go as promised
export const WORD={...Object.fromEntries(Object.entries(DOES).map(([k,m])=>[k,{m}])),study:{book:1},low:{f:(L,c)=>L.co[c].price<0}};
// what each letter can ask for: two fair promises (1 seal), and a bold one (2 seals). Of each list the first that the company of the player can do is asked of all four: kind, number, and how often computer companies kept it in trial games
export const LETTER=[
  [["school",2,.7],["people",2,.9],["mills",3,.4]],
  [["train",2,.8],["school",1,.5],["park",1,.6],,["forest",1,.2]],
  [["park",3,.9],["mills",3,.7],["school",3,.8],,["forest",1,.6]],
  [["people",5,.8],["school",2,.9],["mills",2,.8],,["school",4,.8],["park",4,.8],["mills",4,.4]],
  [["station",3,.9],["people",4,.9],["school",2,.8],,["cable",5,.6],["people",6,.6]],
  [["station",5,.9],["wood",2,.9],["motor",2,.8],["school",2,.8],,["wind",1,.9],["motor",4,.6]],
  [["wood",2,.9],["low",8,.9],["motor",2,.9],,["motor",4,.6],["wood",4,.5]],
  [["people",4,.7],["motor",2,.9],["abroad",2,.6],,["pipes",2,.7],["abroad",3,.5]],
  [["oil",3,.8],["build",2,.6],["oil",2,.9],["people",4,.5],,["forest",2,.5]],
  [["low",8,.9],["forest",2,.8],["people",5,.5],,["straw",2,.7],["forest",4,.3]],
  [["study",2,.9],["office",2,.9],["people",5,.8],,["pump",3,.5],["abroad",3,.5]],
  [["abroad",2,.8],["pump",2,.7],["people",5,.6],,["pipes",3,.5],["pipes",2,.7]],
  [["low",8,.8],["straw",2,.8],["pump",2,.9],,["atom",1,.9],["forest",5,.5]],
  [["gas",3,.8],["forest",3,.8],["gas",2,.9],,["wind",1,.8]],
  [["walls",2,.9],["biogas",2,.9],["gas",3,.9],,["wind",2,.6]],
  [["gasst",2,.8],["abroad",2,.8],["biogas",3,.8],,["sea",3,.8]],
  [["sun",3,.7],["pump",2,.8],["biogas",3,.8],,["forest",5,.5]],
  [["ammonia",2,.7],["biogas",3,.8],["ecar",2,.9],,["fuel",3,.5],["wind",4,.9]],
  [["fuel",2,.9],["farm",3,.9],["farm",2,.9],["ecar",2,.9],,["catch",4,.5]],
  [["walls",3,.9],["sun",3,.8],["walls",2,.9],["catch",2,.9],,["forest",5,.5]]];
export const chest=()=>({open:-1,q:null,now:[null,null,null,null],log:{}});
// where a company could do such a thing today, the cheapest place first, how often (n), and the years of a crew. A town counts once for each way of living
export function where(L,c,m,B=L.now()){
  const o=[],Z=L.Z,know=L.know(c),add=(p,a,n=1)=>{
    if(n<1||!m({...p,a}))return;const x=L.may(c,p,a);if(!x.ok&&x.why!=="money")return;
    const id=p.k==="n"?`${$D(p.v)}n${$D(a)}`:p.k==="link"?"l"+p.i:p.k==="dist"?"d"+p.v+a:p.k+a,y=o.find(z=>z.id===id);
    if(!y)o.push({id,cost:x.cost,years:x.years,n:p.k==="n"?Math.min(9,Math.floor(L.room(p.v,a)/x.gw+1e-6)):n});else if(x.cost<y.cost)Object.assign(y,{cost:x.cost,years:x.years})};
  for(const a of ALL){
    add({k:"join"},a);if(!L.co[c].on[a])continue;add({k:"woo"},a,2);for(let k=0;k<NK;k++)add({k:"n",v:k},a);if(L.lead[a]!==c)continue;
    for(let v=0;v<3;v++)add({k:"dist",v},a,Math.min(2-Z.dist[a][v],6-sum(Z.dist[a])));
    for(let v=0;v<9;v++)add({k:"h",v},a);for(let v=1;v<7;v++)add({k:"w",v},a);for(let v=B.n.r[a]+1;v<6;v++)add({k:"r",v},a);for(let v=1;v<5;v++)add({k:"f",v},a);
    let n=0;for(let v=B.n.i[a]+1;v<5&&E.REQ.i[v].every(i=>know[i]);v++)n++;if(n)add({k:"i",v:B.n.i[a]+1},a,n)}
  for(let i=0;i<G.links.length;i++)add({k:"link",i},G.links[i][0]);return o.sort((x,y)=>x.cost-y.cost);
}
// a promise as this company could give it now: whether it can be done at all, in how many places, what the cheapest would cost, and how many years of one crew they take
export function ask(L,c,[k,n,hope,p]){
  const d=WORD[k];if(d.f)return{k,n,p,hope,ok:true,cost:0,years:0};
  if(d.book){const y=L.learn(c)*(n-L.co[c].lib.p);return{k,n,p,hope,ok:L.choices(c).length>=n&&y<9.5,cost:0,years:y}}
  const W=where(L,c,d.m);let left=n,cost=0,years=0;for(const x of W){const z=Math.min(left,x.n);cost+=z*x.cost;years+=z*x.years;left-=z;if(!left)break}
  return{k,n,p,hope,ok:!left,towns:W.length,cost,years};
}
// what the letter of this decade asks for: two fair promises and the bold one, no kind twice. When the player's company cannot do enough of them, the first ones of the list
export function three(L,t=L.t){
  const l=LETTER[t],z=l.findIndex(x=>!x),fair=l.slice(0,z<0?2:z),bold=l.slice(z<0?2:z+1),o=[],add=(Q,n,p)=>{for(const all of[false,true])for(const q of Q)if(n>0&&!o.some(x=>x[0]===q[0])&&(all||ask(L,0,q).ok)){o.push([...q,p]);n--}};
  add(bold,1,2);const b=o.pop();o.push(b);add(fair,2,1);return[...o.slice(1),b];
}
export const asks=(L,c=0)=>L.Z.chest.q.map(q=>ask(L,c,q));
// a company gives its word, or none (i: -1)
export function give(L,c,i){const z=L.Z.chest,q=z.q[i];z.now[c]=q?{i,k:q[0],n:q[1],p:q[3],done:0,kept:0}:{i:-1}}
// one step nearer. A word is kept as soon as it is fulfilled, and brings its seals at once
function near(Z,c,w){if(w.kept||++w.done<w.n)return null;const p=Z.co[c];w.kept=1;p.age=p.age||{dark:0,bill:0,air:0,n:0};p.age.seal=(p.age.seal||0)+w.p;p.trust=Math.min(100,p.trust+RULE.chest.trust);return w}
// the seals of this age, and who would win the crown for them: with equal seals whoever has more trust; nobody without one
export const seals=p=>p.age&&p.age.seal||0;
export function first(Z){let b=-1;for(const c of CO){const n=seals(Z.co[c]);if(n>0&&(b<0||n>seals(Z.co[b])||n===seals(Z.co[b])&&Z.co[c].trust>Z.co[b].trust))b=c}return b}
const now=(Z,c,f)=>{const w=Z.chest.now[c];return w&&w.i>=0&&f(WORD[w.k])?near(Z,c,w):null};
// an order is finished, a technology is learned, a year is over: the word that this keeps, or null
export const did=(Z,c,p)=>now(Z,c,d=>d.m&&d.m(p)),learnt=(Z,c)=>now(Z,c,d=>d.book),year=(L,c)=>now(L.Z,c,d=>d.f&&d.f(L,c));
// ten years are over: a word that was not kept costs trust, and all of them go into the chest. y: the year of their letter
export function judge(L,y){const Z=L.Z,z=Z.chest,o=[];if(!z.now.some(w=>w))return o;z.log[y]=z.now.slice();for(const c of CO){const w=z.now[c];if(w&&w.i>=0){if(!w.kept)Z.co[c].trust=Math.max(0,Z.co[c].trust-RULE.chest.trust);o.push([c,w])}z.now[c]=null}z.q=null;return o}
// how many words a company has kept since a year, and how many it has given. The open word counts as soon as it is kept
export const count=(Z,c,from=0)=>{const w=Z.chest.now[c],l=[...Object.entries(Z.chest.log).filter(([y])=>+y>=from).map(([,r])=>r[c]),w&&w.kept?w:null].filter(w=>w&&w.i>=0);return[l.filter(w=>w.kept).length,l.length]};
const IDLE=.15;      // how much an order counts for that wish when the works would only stand and wait for hydrogen
// a word that is still open, as a wish for the computer that plans (minds.js): key, how far it is, how much one order brings it nearer, its weight. It grows when the years run out
export const open=(L,c)=>{const w=L.Z.chest.now[c];if(!w||w.i<0||w.kept||!WORD[w.k].m)return[];const m=WORD[w.k].m;return[["!"+w.k,w.done/w.n,(p,L1,c1,B,x)=>m(p)?(x&&x.waits?IDLE:1)/w.n:0,RULE.chest.wish*KEEN[L.co[c].who]*w.p*(1+clamp((L.Z.y-2)/4,0,1))]]};
// does this order bring the open word of a company nearer?
export const keeps=(Z,c,p)=>{const w=Z.chest.now[c];return!!w&&w.i>=0&&!w.kept&&!!WORD[w.k].m&&WORD[w.k].m(p)};
// has this company promised low prices for these years?
export const low=(L,c)=>{const w=L.Z.chest.now[c];return!!w&&w.i>=0&&w.k==="low"};
// what a computer company promises: what its character likes, among the things that it can do and pay, that its crews have time for, and that others could keep. Whoever is behind in seals is bolder, and nobody likes to say what others have said before
// how much their word counts for each of them when they plan
export const KEEN={you:1.1,engineer:.7,treasurer:1,forester:1.2};
export const LIKE={engineer:{station:1.3,cable:1.2,motor:1.3,study:1.3,school:1.1,atom:1.3,fuel:1.3,ammonia:1.2,catch:1.2,abroad:1.1,gasst:1.1,sea:1.1},
  treasurer:{people:1.2,train:1.3,oil:1.3,gas:1.3,gasst:1.2,low:1.2,cable:1.1,abroad:1.2,sun:1.1,ecar:1.2,build:1.1,office:1.2},forester:{forest:1.3,mills:1.2,wind:1.2,sea:1.2,sun:1.3,straw:1.3,pump:1.2,walls:1.2,farm:1.3,biogas:1.2,park:1.3,wood:1.2}};
export function wish(L,c){
  const R=RULE.chest,p=L.co[c],like=LIKE[p.who]||{},back=Math.max(...CO.filter(i=>i!==c).map(i=>seals(L.co[i])))-seals(p),money=p.money+.5*L.credit(c)+6*Math.max(0,p.acc?p.acc.gain:0);let b=-1,v=R.dare;
  asks(L,c).forEach((x,i)=>{if(!x.ok)return;const too=CO.filter(j=>j!==c&&L.Z.chest.now[j]&&L.Z.chest.now[j].i===i).length,pay=x.cost>0?clamp(money/(R.sure*x.cost),0,1)**2:1,time=x.towns?clamp(R.time*p.crews.length/x.years,0,1):1,s=(x.p>1?back>0?2:1.4:1)*x.hope*(like[x.k]||1)*R.too**too*pay*time*(.8+.4*L.rnd());if(s>v){v=s;b=i}});return b;
}
/* made by a program from /assets/js/game/four/chest.js, sha256 1bcf0219b04fb600 */
