// What many games teach. Used for the games of the computer players and, once a day, for the games that visitors saved.
// X = one row of features for each game (features.mjs), Y = one row of results (OUT), cols = the columns of X.
import {FIELDS,LIST,OUT} from "./features.mjs";
import * as T from "./trees.mjs";
const O=OUT.length,J=Object.fromEntries(OUT.map((x,i)=>[x,i]));
export const out=(Y,i,k)=>Y[i*O+J[k]];
export const goals=(Y,i)=>[out(Y,i,"cities")>=13,out(Y,i,"wel")>=.99,out(Y,i,"net")<=0,out(Y,i,"deg")<1.5];
// A game did well when at least ten of the 13 towns are modern and the living standard is at least 90% of the real one. Without this rule a poor country would count as a green one.
export const well=(Y,i)=>out(Y,i,"cities")>=10&&out(Y,i,"wel")>=.9;
export const which=(Y,test)=>{const L=[];for(let i=0;i<Y.length/O;i++)if(test(Y,i))L.push(i);return L};
export const part=(Y,L)=>{const c=[0,0,0,0,0];for(const i of L){const g=goals(Y,i);g.forEach((x,k)=>{if(x)c[k]++});if(g.every(Boolean))c[4]++}return c};   // games that reach goal 1, 2, 3, 4 and all four
// counts of the games in bins of one or two results
export function bins(Y,L,k,from,step,n){const c=Array(n).fill(0);for(const i of L)c[Math.max(0,Math.min(n-1,Math.floor((out(Y,i,k)-from)/step+1e-9)))]++;return c}
export function plane(Y,L,a,b){const c={};for(const i of L){const x=Math.max(0,Math.min(a.n-1,Math.floor((out(Y,i,a.k)-a.from)/a.step+1e-9))),y=Math.max(0,Math.min(b.n-1,Math.floor((out(Y,i,b.k)-b.from)/b.step+1e-9)));c[x+","+y]=(c[x+","+y]||0)+1}return Object.entries(c).map(([q,v])=>[...q.split(",").map(Number),v])}
// A model that predicts a result from the choices alone: trained on four fifths of the games, tested on the rest.
// worth[field][era]: how much of the explained spread is lost when the choices of a field in an era are mixed among the test games.
export function model(X,Y,cols,L,k,{max=40000,seed=3,...opt}={}){
  const R=T.dice(seed),l=L.slice(),F0=cols.length,keep=cols.map((c,j)=>j).filter(j=>!cols[j].result),F=keep.length;
  for(let i=l.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[l[i],l[j]]=[l[j],l[i]]}l.length=Math.min(max,l.length);
  const rows=new Float32Array(l.length*F),y=new Float32Array(l.length);l.forEach((g,i)=>{keep.forEach((j,q)=>rows[i*F+q]=X[g*F0+j]);y[i]=out(Y,g,k)});
  const cut=Math.floor(l.length*.8),B=T.bin(rows,F,T.edges(rows.subarray(0,cut*F),F)),M=T.train(B.subarray(0,cut*F),F,y.subarray(0,cut),{trees:200,depth:5,rate:.1,...opt}),te=B.subarray(cut*F),yt=y.subarray(cut);
  const eras=1+Math.max(...cols.map(c=>c.e)),g=test=>keep.map((j,q)=>[cols[j],q]).filter(([c])=>test(c)).map(x=>x[1]),w=test=>{const q=g(test);return q.length?T.worth(M,te,F,yt,q):null};
  return{r2:T.r2(yt,T.all(M,te,F)),train:cut,test:l.length-cut,worth:FIELDS.map((_,f)=>Array.from({length:eras},(_,e)=>w(c=>c.e===e&&LIST[c.f][1]===f))),
    fields:FIELDS.map((_,f)=>w(c=>LIST[c.f][1]===f)),eras:Array.from({length:eras},(_,e)=>w(c=>c.e===e)),single:keep.map((j,q)=>[j,T.worth(M,te,F,yt,[q])]).sort((a,b)=>b[1]-a[1])};
}
// Mean of every column in the greenest part of the games and in all of them, and how far the two are apart in units of the spread
export function common(X,Y,cols,L,share=.1){
  const F=cols.length,l=L.slice().sort((a,b)=>out(Y,a,"deg")-out(Y,b,"deg")),top=l.slice(0,Math.max(1,Math.round(l.length*share))),mean=(S,j)=>S.reduce((c,i)=>c+X[i*F+j],0)/S.length;
  return cols.map((c,j)=>{const m=mean(l,j),sd=Math.sqrt(l.reduce((q,i)=>q+(X[i*F+j]-m)**2,0)/l.length),t=mean(top,j);return{j,top:t,all:m,gap:sd>1e-9?(t-m)/sd:0}});
}
