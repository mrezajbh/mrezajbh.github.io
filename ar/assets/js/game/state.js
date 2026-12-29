import{$D,$P}from"../i18n.js";// The game on the page: what is played, what is planned, and what a change would do. The rules stand in engine.js.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as L from "./policy.js";
import {eur,mt,pow,plus,sum} from "./fmt.js";
import {check,count} from "./goals.js";
import {facts} from "./medals.js";
export const {N,A,KINDS,NK,TECH,TI,REQ}=E,{K,ALL}=L,AREA=G.areas.map(a=>a.name);
// auto: the agent that plays on by itself (pilot.js); hand: who has played a decade in the place of the player; facts, rfacts: what the medals look at, in this game and in the real Denmark; won: the medals of this game; fresh: those that are new in the cabinet;
// phase: intro, letter, council, plan, run, report, end; mode: story or engineer; opt: the choice of the letter; who: the adviser whose plan is taken
export const g={S:E.start(),P:null,R:null,last:null,turns:[],power:[],gas:[],undo:[],stars:[],helped:false,at:-1,tab:"homes",view:"map",phase:"intro",mode:"story",opt:-1,who:"",own:false,said:[],adv:{},watch:0,sent:false,shown:false,path:[],degs:[],rstars:[],real:0,realIn:0,race:null,seen:"",wish:[],auto:"",hand:{},facts:[],rfacts:[],won:{},fresh:[]};
export const copyP=P=>({...P,h:P.h.slice(),w:P.w.slice(),r:P.r.slice(),i:P.i.slice(),d:P.d.slice(),f:P.f.slice(),link:P.link.slice(),n:P.n.slice(),...(P.crew?{crew:P.crew.slice()}:{}),...(P.at?{at:P.at.slice()}:{})});
export const people=t=>E.PEOPLE.map(p=>p[t]),trial=P=>E.step(g.S,P),scope=()=>g.at<0?ALL:[g.at],open=(k,know)=>scope().some(a=>E.unitOf(k,a,g.S.t)>0&&E.NEEDOF(k,a).every(i=>know[i]));
// can this kind stand in area a now, or does it stand there already?
export const may=(k,a)=>E.unitOf(k,a,g.S.t)>0&&(E.NEEDOF(k,a).every(i=>g.last.known[i])||E.standing(g.S,k,a,g.S.t)>0);
export const calc=()=>{g.R=trial(g.P);g.last=g.R.last};
export const AGES=["الماء والرياح","البخار","الكهرباء","النفط","النفط والغاز","الرياح والشمس","Power-to-X"];
export const era=(t,know)=>know[TI.efuel]&&know[TI.electro]&&t>=15?6:t>=14?5:t>=12?4:t>=10?3:know[TI.power]?2:know[TI.steam]&&t>=1?1:0;
export const stops=R=>R.area.filter(r=>r.asked>r.from+.01&&r.to<r.asked-.05).length,grows=R=>R.area.filter(r=>r.to>r.from+.95||r.to>=E.LAST-.05).length;
// does the growth of town a stop in this plan?
export const halts=a=>{const r=g.last.area[a];return r.asked>r.from+.01&&r.to<r.asked-.05};
// what a change does to this decade: money, greenhouse gases, towns that stop growing, missing power
export function effect(P){
  const R=trial(P).last,D=g.last,dm=R.ask-D.ask,dc=R.co2.net-D.co2.net,dt=stops(R)-stops(D),miss=sum(R.grid.map(x=>x.peak))-sum(D.grid.map(x=>x.peak)),few=sum(R.grid.map(x=>x.need))/8760,o=[];
  if(Math.abs(dm)>=.05)o.push(plus(dm,eur));if(Math.abs(dc)>=.0005)o.push(`⁨${$D(plus(dc,mt))} Mt CO₂e⁩ في السنة`);
  if(dt)o.push(dt<0?`<b class="up">${$P(-dt,"بلدة أخرى تستطيع أن تنمو|بلدتان أخريان تستطيعان أن تنموا|# بلدات أخرى تستطيع أن تنمو|# بلدة أخرى تستطيع أن تنمو")}</b>`:`<b class="dn">${$P(dt,"يوقف بلدة واحدة|يوقف بلدتين|يوقف # بلدات|يوقف # بلدة")}</b>`);if(miss>1e-7&&miss>few)o.push(`<b class="dn">يحتاج إلى ${$D(pow(2*miss))} من محطات جديدة</b>`);
  return o.length?o.join(" · "):"لا تغيير";
}
// the real Denmark, decade by decade: its greenhouse gases, and the warming if everyone had lived so. Computed when the game opens.
export function past(){
  const w=E.world(),run=(w,f)=>{let h=E.start(w);while(h.t<N){h=E.step(h,L.history(h));f&&f(h)}return h.deg};
  if(!g.path.length)g.real=run(0,h=>{g.path.push(h.last.co2.net);g.degs.push(h.deg);g.rstars.push(count(check(h,g.path)));g.rfacts.push(facts(h,g.path))});g.realIn=w?run(w):g.real;E.enter(w);
}
export const REAL=t=>t<=L.LASTREAL?g.path[t]:null,bill=t=>E.BILL[Math.min(t,E.BILL.length-1)];
/* made by a program from /assets/js/game/state.js, sha256 15bf9bed1551787f */
