// Keeps an unfinished game in this browser, and sends a finished one to the open data set when the player asks for it.
// Sent are only the choices (the text of code.js) and the version of the rules: no name, no address, no time other than the moment of saving.
import {VERSION} from "./code.js";
export const PROJECT="ptxgame-8e517";
const URL=`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/games`;
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
export const load=()=>get("game1"),keep=v=>put("game1",v);
export const mine=()=>get("game1-done")||[];
export function done(r){const L=mine().filter(x=>x.g!==r.g);L.unshift(r);put("game1-done",L.slice(0,12))}
export function mark(text,o){const L=mine(),x=L.find(y=>y.g===text);if(x){Object.assign(x,o);put("game1-done",L)}}
const id=()=>{const r=new Uint8Array(10);crypto.getRandomValues(r);return Date.now()+"-"+[...r].map(x=>"abcdefghijklmnopqrstuvwxyz0123456789"[x%36]).join("")};
export async function send(text,version=VERSION){
  const r=await fetch(`${URL}?documentId=${id()}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({fields:{v:{integerValue:String(version)},g:{stringValue:text}}})});
  if(!r.ok)throw new Error("not saved: "+r.status);
}
/* made by a program from /assets/js/game/store.js, sha256 5a06afba7c48452b */
