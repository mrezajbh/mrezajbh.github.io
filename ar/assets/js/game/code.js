// A game as a short text: only what the player changed, decade by decade. Every saved game is played again from this text, so nobody can write a result by hand.
// One action has four characters: who (area 0-12, cable 13-36, all areas 63), what, value (two digits of base 64). Decades are divided by ".",
// "~" at the start of a decade: the plan of that decade came from the adviser or from the button "as Denmark did".
// Who = 40-52 (area + 40) and 53 (all areas): the kinds of plants from the 27th on, so that all older texts keep their meaning.
// What = 62: the crews of builders that work in an area in this decade (0 to 3; one crew is not written down).
// A decade that was played by the clock (live.js) begins with "r", or with "~r" when the player gave no order for it and the crews worked by themselves. Its actions have a fifth character: after how much of the decade the thing stands, in steps of two months; "_" where no time counts.
// Texts of the second edition begin with "v2.", or with "v2w3." when the game was played in world 3 (worlds.js); a text without it comes from the first edition and is read with its numbers.
import * as E from "./engine.js";
export const VERSION=2,HEAD="v2.";
const D="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",V=Object.fromEntries([...D].map((c,i)=>[c,i]));
const {A,NK,N}=E,SET=["h","w","r","i","d","f"],MAX=[E.HEAT.length,E.WORK.length,E.TRAVEL.length,E.INSUL.length,4,E.FARM.length],EVERY=63,FIRST=26,UP=40;
// what the second character means: 0 and up a kind of plant to build, then the choices, a cable inside Denmark, a pioneer, and a kind of plant to close
const NEW={kinds:28,set:28,sets:6,link:34,pio:35,close:36,crew:62},OLD={kinds:19,set:19,sets:5,link:24,pio:25,close:32,crew:-1};
const ROW={h:NK,w:NK+1,r:NK+2,i:NK+3,f:NK+4};                              // where the times of a choice stand in P.at (engine.js)
// Rule of the games by the clock: a crew needs two years for a thing, one year (WORKS steps) where a treasure of the land helps, and there are never more than HANDS crews.
// So in the first m steps of a decade no more things can be ready than these crews can make.
export const HANDS=20,WORKS=6;
export const isLive=text=>/(^|\.)~?r/.test(text);
export function encodeTurn(s,P,helped=false){
  const Q=E.plan(s),o=[],C=NEW,T=P.at,time=(j,a)=>T&&T[j*A+a]<=E.TICKS?T[j*A+a]:63,act=(who,what,v,m=63)=>D[who]+D[what]+D[v>>6]+D[v&63]+(T?D[m]:"");
  if(P.pio>=0)o.push(act(0,C.pio,P.pio));
  SET.forEach((k,j)=>{const c=[];for(let a=0;a<A;a++)if(P[k][a]!==Q[k][a])c.push(a);
    const m=a=>k==="d"?63:time(ROW[k],a);if(c.length===A&&c.every(a=>P[k][a]===P[k][0]&&m(a)===m(0)))o.push(act(EVERY,C.set+j,P[k][0],m(0)));else for(const a of c)o.push(act(a,C.set+j,P[k][a],m(a)))});
  for(let l=0;l<P.link.length;l++)if(P.link[l]!==Q.link[l])o.push(act(13+l,C.link,P.link[l]));
  for(let k=0;k<NK;k++){const n=[],up=k<FIRST?0:UP,j=k<FIRST?k:k-FIRST;for(let a=0;a<A;a++)n.push(P.n[k*A+a]);
    if(n[0]>0&&n.every((v,a)=>v===n[0]&&time(k,a)===time(k,0)))o.push(act(up?up+A:EVERY,j,n[0],time(k,0)));else n.forEach((v,a)=>{if(v>0)o.push(act(up+a,j,v,time(k,a)));else if(v<0)o.push(act(up+a,C.close+j,Math.min(4095,-v)))})}
  if(P.crew)for(let a=0;a<A;a++)if(P.crew[a]!==1)o.push(act(a,C.crew,P.crew[a]));
  return(helped?"~":"")+(T?"r":"")+o.join("");
}
export function decodeTurn(s,text,version=VERSION){
  const P=E.plan(s),C=version===1?OLD:NEW;let i=0,helped=false;if(text[0]==="~"){helped=true;i=1}const live=version!==1&&text[i]==="r",step=live?5:4;if(live){P.at=E.times();i++}
  if((text.length-i)%step)throw new Error("length");
  const stands=(j,L,m)=>{if(!live||m===63)return;if(m>E.TICKS)throw new Error("time");for(const a of L)P.at[j*A+a]=m};
  for(;i<text.length;i+=step){
    const[w,k,x,y,m]=[0,1,2,3,4].map(j=>j<step?V[text[i+j]]:63);if([w,k,x,y,m].some(v=>v===undefined))throw new Error("character");const v=x*64+y;
    if(k===C.pio){if(v>=E.TECH.length)throw new Error("technology");P.pio=v;continue}
    if(k===C.link){if(w<13||w-13>=P.link.length||v>1)throw new Error("cable");P.link[w-13]=v;continue}
    if(k===C.crew){if(w>=A||v>=E.CREW.length)throw new Error("crew");(P.crew=P.crew||new Uint8Array(A).fill(1))[w]=v;continue}
    const more=version!==1&&w>=UP&&w<=UP+A,L=w===EVERY||more&&w===UP+A?[...Array(A).keys()]:more?[w-UP]:w<A?[w]:null;if(!L)throw new Error("area");
    if(!more&&k>=C.set&&k<C.set+C.sets){const j=k-C.set;if(v>=MAX[j])throw new Error("choice");for(const a of L)P[SET[j]][a]=v;if(SET[j]!=="d")stands(ROW[SET[j]],L,m);continue}
    const kind=(k>=C.close?k-C.close:k)+(more?FIRST:0);if(more?kind>=NK||k>=C.set&&k<C.close:kind>=Math.min(FIRST,C.kinds))throw new Error("kind");for(const a of L)P.n[kind*A+a]=k>=C.close?-v:v;if(k<C.close)stands(kind,L,m);
  }
  if(live){const n=new Uint16Array(E.TICKS+1);for(const m of P.at)if(m<=E.TICKS)n[m]++;let c=0;n.forEach((x,m)=>{c+=x;if(c>HANDS*(Math.floor(m/WORKS)+1))throw new Error("hands")})}
  if(P.crew&&P.crew.reduce((c,x)=>c+x,0)!==A)throw new Error("crews");      // builders move, they do not multiply
  P.helped=helped;return P;
}
// A whole game: its decades joined to one text, and the text taken apart again
export const join=(T,world=0)=>(world?`v2w${world}.`:HEAD)+T.join(".");
export const split=text=>{const m=/^v2(?:w([1-9]\d?))?\./.exec(text);return m?{version:2,world:+(m[1]||0),turns:text.length>m[0].length?text.slice(m[0].length).split("."):[""]}:{version:1,world:0,turns:text.split(".")}};
// Play a text from 1850 in its world; returns the state after its last decade
export function replay(text,each){
  const{version,world,turns}=split(text);if(turns.length>N)throw new Error("decades");let s=E.start(world);
  for(const x of turns){const P=decodeTurn(s,x,version);s=E.step(s,P);if(each)each(s,P)}
  return s;
}
/* made by a program from /assets/js/game/code.js, sha256 1fbca748da6ba627 */
