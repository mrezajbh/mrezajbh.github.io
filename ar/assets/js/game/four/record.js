// A game of the main game as a short text: who came first, how warm it became, the habits of the player's company in numbers, a row for every ten years, and every order that was finished. About 2,000 characters for 200 years.
// The text holds choices and results only: no name, no address, no time of day. Nothing is sent from here.
import {HABITS,did} from "./habits.js";
import {places} from "./games.js";
import {VERSION} from "../../../../../assets/js/game/four/rules.js";

const B="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",KIND=["n","join","woo","dist","land","link","h","w","r","i","f"],clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const put=(x,n)=>{let s="",v=clamp(Math.round(x),0,64**n-1);for(let i=0;i<n;i++){s=B[v%64]+s;v=Math.floor(v/64)}return s},get=s=>[...s].reduce((v,c)=>v*64+B.indexOf(c),0),cut=(s,n)=>Array.from({length:Math.floor(s.length/n)},(_,i)=>s.slice(i*n,i*n+n));
const LESS=5000;                                                                              // a habit can be below zero (the price): this much is added to a hundred times its value
/** One finished order in five characters: the year in tenths, what was done, and the town (live.js writes them in a row). */
export const stamp=(y,p,a)=>put((y-1850)*10,2)+B[Math.max(0,KIND.indexOf(p.k))]+put(p.k==="link"?p.i||0:p.v||0,1)+put(a||0,1);
/** The text of a game that is over. hist: a row for every year of the page, {y, homes, points, deg}. */
export function write(L,hist=[]){
  const Z=L.Z,g=Z.game,lost=Z.over,s=Z.co[0].stat,R=places(L),T=Array.from({length:20},(_,i)=>1860+10*i).map(y=>hist.filter(h=>h.y<=y&&h.y>y-10).pop()).filter(Boolean);
  return["4a",put(VERSION,1)+put(Z.co[0].home,1)+put(Z.level,1)+put(L.S.world||0,1)+put(g?g.i+1:0,1),put(L.year-1850,2)+put(lost?0:R.indexOf(0)+1,1)+put(L.deg*100,2)+put(s.team||0,2),L.co.map(c=>put(c.points,2)).join(""),L.co.map(c=>put((c.acc?c.acc.homes:0)*1000,2)).join(""),
    did(L.co[0]).map(x=>put(x*100+LESS,3)).join(""),T.map(h=>put(h.y-1850,2)+h.homes.map(x=>put(x*1000,2)).join("")+h.points.map(x=>put(x,2)).join("")+put(h.deg*100,2)).join(""),s.l||""].join(".");
}
/** What such a text says, or null when it is not one. */
export function read(t){
  const P=String(t).split(".");if(P.length!==8||P[0]!=="4a"||!/^[A-Za-z0-9_-]*$/.test(P.join(""))||[5,7,8,8,3*HABITS.length].some((n,i)=>P[i+1].length!==n)||P[6].length%20||P[7].length%5)return null;
  const h=cut(P[1],1).map(get),e=P[2],row=s=>{const v=cut(s,2).map(get);return{y:1850+v[0],homes:v.slice(1,5).map(x=>x/1000),points:v.slice(5,9),deg:v[9]/100}};
  return{version:h[0],home:h[1],level:h[2],world:h[3],game:h[4]-1,year:1850+get(e.slice(0,2)),place:get(e[2]),deg:get(e.slice(3,5))/100,team:get(e.slice(5,7)),points:cut(P[3],2).map(get),homes:cut(P[4],2).map(x=>get(x)/1000),did:cut(P[5],3).map(x=>(get(x)-LESS)/100),rows:cut(P[6],20).map(row),orders:cut(P[7],5).map(s=>({y:1850+get(s.slice(0,2))/10,k:KIND[get(s[2])],v:get(s[3]),a:get(s[4])}))};
}
/* made by a program from /assets/js/game/four/record.js, sha256 0ab421374757e90b */
