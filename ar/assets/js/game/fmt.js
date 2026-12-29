import{$D,$P}from"../i18n.js";// Numbers and small helpers for the pages of the game.
import * as E from "./engine.js";
import {G} from "./data.js";
import {signed} from "./join.js";
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
export const sig=(x,n=2)=>{if(!x)return"0";const d=Math.max(0,n-1-Math.floor(Math.log10(Math.abs(x))));return(+x.toFixed(Math.min(6,d))).toLocaleString("en-US",{maximumFractionDigits:Math.min(6,d)}).replace("-","−")};
export const eur=m=>Math.abs(m)>=999.5?`${$D(sig(m/1000,Math.abs(m)>=99950?3:2))} مليار €`:Math.abs(m)<.05?"0 €":`${$D(sig(m,2))} مليون €`;
export const pow=g=>g>=.9995?`⁦${$D(sig(g,g>=10?3:2))} GW⁩`:g>=.0009995?`⁦${$D(sig(g*1e3,2))} MW⁩`:g>1e-9?`⁦${$D(sig(g*1e6,2))} kW⁩`:"0";
export const mt=x=>Math.abs(x)<.0005?"0":sig(x,Math.abs(x)>=10?3:2),pct=(x,d=0)=>(100*x).toFixed(d).replace("-","−")+"%";
export const plus=(x,f)=>signed(x>0?"+":"",f(x)),dec=t=>`${$D(1850+10*t)} إلى ${$D(1859+10*t)}`,sum=v=>v.reduce((a,b)=>a+b,0);
const STRAW=14.5/3.6;                                        // MWh in a tonne of straw at 15% water
export const amount=(k,v)=>{const n=E.KINDS[k];return n==="forest"||n==="wet"?`⁦${$D(sig(v,2))} km²⁩`:n==="capture"||n==="dac"?`⁨${$D(sig(v*8.76e-3,2))} Mt⁩ في السنة`:n==="char"?`⁨${$D(sig(v*G.plant.char.flh/1000/STRAW,2))} Mt⁩ من القش في السنة`:n==="solheat"||n==="geo"?`${$D(pow(v))} من الحرارة`:n==="pyro"?`${$D(pow(v))} من الميثان`:pow(v)};
// the size alone, without the words "of heat", "of straw a year" or "of methane" that amount() puts behind it (methane = true keeps "of methane"), and which kinds have such words
export const size=(k,v,methane)=>{const n=E.KINDS[k];return n==="char"?`⁦${$D(sig(v*G.plant.char.flh/1000/STRAW,2))} Mt⁩`:n==="solheat"||n==="geo"||(n==="pyro"&&!methane)?pow(v):amount(k,v)};
export const ofKind=k=>["char","solheat","geo","pyro"].includes(E.KINDS[k]);
export const nice=x=>{const e=Math.pow(10,Math.floor(Math.log10(x))),m=x/e;return(m>=5?5:m>=2?2:1)*e};
/* made by a program from /assets/js/game/fmt.js, sha256 e89d8ecb8e5e3981 */
