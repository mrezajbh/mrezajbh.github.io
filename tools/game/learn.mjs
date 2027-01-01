// Reads the games that visitors saved, plays each one again from its text, and writes what can be learned from them to assets/data/game-players.json.
// Runs once a day on GitHub (.github/workflows/game-lessons.yml). The pages read only this file, never the database.
//   node tools/game/learn.mjs                      read the database and write the file, if anything changed
//   node tools/game/learn.mjs --csv games.csv      also write every game as a row of a table, to train other models on
//   node tools/game/learn.mjs --file games.txt     take the games from a file, one text in each line, and print the result
import fs from "node:fs";
import {pathToFileURL} from "node:url";
import * as C from "../../assets/js/game/code.js";
import {N,start} from "../../assets/js/game/engine.js";
import {WORLDS} from "../../assets/js/game/worlds.js";
import {PROJECT} from "../../assets/js/game/store.js";
import {ERAS,FIELDS,FULL,OUT,record} from "./features.mjs";
import * as S from "./lessons.mjs";
const FILE=new URL("../../assets/data/game-players.json",import.meta.url),MOST=6000,FIRST=[2026,12];export const TEST=999;   // version 999: tests of the database, skipped; versions above 100 belong to the main game (four-players.mjs)
// games for the table of what the greenest have in common, and games that did well for a model: with fewer the numbers would only be chance
export const ENOUGH={common:40,model:400};

// ---------- reading: the newest month first, in pages of 300, at most MOST games
async function page(from,to,after){
  const name=id=>`projects/${PROJECT}/databases/(default)/documents/games/${id}`,q={from:[{collectionId:"games"}],orderBy:[{field:{fieldPath:"__name__"},direction:"ASCENDING"}],limit:300,
    startAt:{values:[{referenceValue:name(after||String(from))}],before:!after},endAt:{values:[{referenceValue:name(String(to))}],before:true}};
  for(let n=0;;n++){
    const r=await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:runQuery`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({structuredQuery:q})});
    if(r.ok)return(await r.json()).filter(x=>x.document).map(({document:d})=>({id:d.name.split("/").pop(),v:+d.fields.v.integerValue,g:d.fields.g.stringValue}));
    if(n===3)throw new Error("database: "+r.status);await new Promise(f=>setTimeout(f,4000*(n+1)));
  }
}
/** mine: which versions are asked for; without it those of the classic game. */
export async function read(now=new Date(),mine=v=>v<100){
  const L=[];let[y,m]=[now.getUTCFullYear(),now.getUTCMonth()+1];
  for(;(y>FIRST[0]||(y===FIRST[0]&&m>=FIRST[1]))&&L.length<MOST;m===1?(y--,m=12):m--){
    const from=Date.UTC(y,m-1,1),to=Date.UTC(y,m,1)+(now<Date.UTC(y,m,1)?864e5:0);let after="";
    for(;;){const l=await page(from,to,after);L.push(...l);if(l.length<300)break;after=l[l.length-1].id}
  }
  return L.filter(x=>mine(x.v));
}

// ---------- playing again: a text that breaks a rule, a double and a game without an own choice do not count, nor does a game that an agent played for the most part once the player had begun
// A game of the first edition is played again too, with the rules of today: its choices count, not what came out of them then.
// A game by the clock counts like the others. Ten years in which the player gave no order count as played by an agent, for the crews worked by themselves. How many games were played by the clock is written down,
// and the table for other models has a column for it, because the towns outside the border follow the real Denmark there.
// The findings are about the plain world. Games in the other worlds are counted apart: how many there are, and the coolest end with 13 towns and a full living standard.
export function study(list){
  const seen=new Set(),games=[],worlds=WORLDS.map(()=>({n:0,deg:null}));let refused=0,doubles=0,empty=0,aided=0;
  for(const{id,v,g}of list){
    const{version,world,turns:T}=C.split(g);if(v!==version){refused++;continue}if(seen.has(g)){doubles++;continue}seen.add(g);
    const own=T.filter(x=>x[0]!=="~").length;if(T.length!==N){refused++;continue}if(!own){empty++;continue}if(own*2<N-T.findIndex(x=>x[0]!=="~")){aided++;continue}
    try{const r=record(s=>C.decodeTurn(s,T[s.t],version),start(world)),o=k=>r.out[OUT.indexOf(k)],w=worlds[world];w.n++;if(o("cities")===13&&o("wel")>=.99&&(w.deg===null||o("deg")<w.deg))w.deg=+o("deg").toFixed(3);if(!world)games.push({id,g,own,clock:C.isLive(g),first:T.findIndex(x=>x[0]!=="~"),row:r.row,out:r.out})}catch(e){refused++}
  }
  const F=FULL.length,X=new Float32Array(games.length*F),Y=new Float32Array(games.length*OUT.length);games.forEach((x,i)=>{X.set(x.row,i*F);Y.set(x.out,i*OUT.length)});
  const all=games.map((_,i)=>i),well=S.which(Y,S.well),n3=x=>+x.toFixed(3),o=(i,k)=>S.out(Y,i,k),rank=i=>(o(i,"cities")<13?10:0)+(o(i,"wel")<.99?5:0)+(o(i,"net")>0?2:0)+o(i,"deg");
  const first={};for(const x of games)first[1850+10*x.first]=(first[1850+10*x.first]||0)+1;
  const R={v:C.VERSION,games:games.length,refused,doubles,empty,aided,clock:games.filter(x=>x.clock).length,worlds,first,goals:S.part(Y,all),well:well.length,warm:{from:0,step:.25,n:S.bins(Y,all,"deg",0,.25,20)},
    best:all.slice().sort((a,b)=>rank(a)-rank(b)).slice(0,10).map(i=>({deg:n3(o(i,"deg")),wel:n3(o(i,"wel")),net:+o(i,"net").toFixed(1),cities:o(i,"cities"),first:1850+10*games[i].first,g:games[i].g})),common:null,model:null};
  if(well.length>=ENOUGH.common)R.common=S.common(X,Y,FULL,well,.25).filter(c=>!FULL[c.j].result).sort((a,b)=>Math.abs(b.gap)-Math.abs(a.gap)).slice(0,12).map(c=>{const k=FULL[c.j];return{name:k.name,unit:k.unit,era:k.era,top:n3(c.top),all:n3(c.all)}});
  if(well.length>=ENOUGH.model){const M=S.model(X,Y,FULL,well,"deg",{least:Math.max(5,Math.round(well.length/400))});R.model={r2:n3(M.r2),train:M.train,test:M.test,fields:FIELDS,eras:ERAS.map(e=>e[0]),worth:M.worth.map(r=>r.map(x=>x===null?null:n3(x)))}}
  return{R,games};
}
export const table=games=>[["id","first_decade","own_decades","by_the_clock",...OUT,...FULL.map(c=>`${c.id} ${c.era.replace(" to ","-")}`)].join(","),...games.map(x=>[x.id,1850+10*x.first,x.own,+x.clock,...x.out.map(v=>+v.toFixed(5)),...Array.from(x.row,v=>+v.toFixed(5))].join(","))].join("\n")+"\n";

if(import.meta.url===pathToFileURL(process.argv[1]||"").href){
  const arg=k=>{const i=process.argv.indexOf(k);return i<0?null:process.argv[i+1]},file=arg("--file");
  const{R,games}=study(file?fs.readFileSync(file,"utf8").split("\n").filter(Boolean).map((g,i)=>({id:String(i),v:C.split(g).version,g})):await read());
  if(arg("--csv"))fs.writeFileSync(arg("--csv"),table(games));
  if(file)console.log(JSON.stringify(R));
  else{
    let old=null;try{old=JSON.parse(fs.readFileSync(FILE,"utf8"))}catch(e){}
    const same=old&&JSON.stringify({...old,made:0})===JSON.stringify({made:0,...R});
    if(!same)fs.writeFileSync(FILE,JSON.stringify({made:new Date().toISOString().slice(0,10),...R})+"\n");
    console.log(`${R.games} games (${R.refused} refused, ${R.doubles} doubles, ${R.empty} without an own choice, ${R.aided} played by an agent for the most part): ${same?"nothing new":"file written"}`);
  }
}
