import{$D,$P,$Z}from"../../i18n.js";// The main game: the laboratory (lab/lab.js) as a part of it. Its stars bring the library ahead, each star once in a game. The clock and the map stand still meanwhile. In a contest at a machine (workshop.js) the four companies work at it side by side.
import {ic} from "../icons.js";
import {TI} from "../engine.js";
import {createCalls,CALLS} from "../lab/calls.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
export function createLab(X){
  const dlg=document.createElement("dialog");dlg.className="g-dlg d-labs";dlg.setAttribute("aria-label","Laboratoriet");dlg.innerHTML=$Z(`<button type="button" class="g-dx" data-do="outlab" aria-label="Luk">${$D(ic("close",20))}</button><div class="g-dc"></div>`);X.app.append($Z($D(dlg)));
  const box=dlg.querySelector(".g-dc");let calls=createCalls(TI,null),mod=null,trying=null,n=0,told="",race=null;
  const see=()=>{const L=X.L;return{S:L.S,y:L.Z.y,year:L.year,now:{last:{known:L.know(0)}}}};
  const put=(cls,html)=>{dlg.className="g-dlg "+cls;box.innerHTML=$Z($D(html));if(!dlg.open)dlg.showModal();box.scrollTop=0;box.querySelector('[data-f="head"]')?.focus({preventScroll:true})};
  // a new star of the player brings the library ahead, also one that was reached in a contest
  const hand={calm:X.calm,plain:()=>false,won(i,s){const f=X.pre||!X.L?0:calls.won(i,s);if(f){X.L.lift(0,f*RULE.star);X.L.flag()}return f},end(){if(!dlg.open||!box.querySelector(".la-w"))X.stage.stop(false)},
    brings:f=>f===1?"Dit bibliotek er en tredjedel af en teknologi længere fremme.":f===2?"Dit bibliotek er to tredjedele af en teknologi længere fremme.":"Dit bibliotek er en hel teknologi længere fremme."};
  async function open(id=""){
    const k=++n;X.sheets.shut();if(id)calls.open(id);mod=mod||import("../lab/lab.js").then(async m=>{await m.ready();return m});
    try{const m=await mod;if(k!==n)return;trying?.gone();trying=null;if(!m.X[id]){put("d-labs",m.list());return}put("d-lab",m.page(id));X.stage.stop(true);
      trying=m.begin(box.querySelector(".la-w"),id,{...hand,go:open,back:"Tilbage til spillet"});
    }catch(e){console.warn(e);mod=null;if(k===n)put("d-labs","<h2 tabindex=\"-1\" data-f=\"head\">Laboratoriet</h2><p>Det kom ikke frem. Prøv igen.</p>")}
  }
  // a contest: secs of time from the first move on, or none. r: what the others reach. done(share): called once, when the time is over or the player hands in
  async function contest({id,secs,r,done}){
    const k=++n;X.sheets.shut();calls.open(id);mod=mod||import("../lab/lab.js").then(async m=>{await m.ready();return m});let m;try{m=await mod}catch(e){console.warn(e);mod=null;return false}if(k!==n)return false;
    trying?.gone();put("d-lab d-mw",m.page(id));X.stage.stop(true);const w=box.querySelector(".la-w"),q=s=>w.querySelector(s),S=X.shop.strip(id,r,secs),back=document.createElement("button");w.prepend($Z($D(S.el)));back.type="button";back.className="la-b2 mw-b";back.dataset.do="handin";back.textContent="Aflevér";back.hidden=true;q(".la-r").append($Z($D(back)));q(".la-k input,.la-k button").focus({preventScroll:true});
    const T=trying=m.begin(w,id,{...hand,race:true,go(){},back:""}),x=m.X[id];let t=0,on=false,last=performance.now(),timer=0,late=0;
    const first=()=>{on=true};for(const s of[".la-k",".la-go",".la-g",x.take?".la-c":".la-go"])for(const e of["pointerdown","keydown","input"])q(s).addEventListener(e,first,{once:true});
    const top=()=>T.S.top||0,over=()=>{if(!race||race.T!==T)return;race=null;clearInterval(timer);const y=done(top());S.el.classList.add("over");S.show(top(),secs,true);if(!y)return;
      w.classList.add("mw-over");T.close();const f=q(".la-f");f.insertAdjacentHTML("afterbegin",$Z(X.shop.result(id)));f.scrollTop=0;f.querySelector("h3").focus({preventScroll:true})};
    timer=setInterval(()=>{const a=performance.now(),dt=Math.min(.5,(a-last)/1000);last=a;if(!race||race.T!==T){clearInterval(timer);return}if(on&&secs&&!document.hidden)t+=dt;S.show(top(),t,on||!secs);back.hidden=!(top()>0);if(x.shots&&!T.S.left&&T.S.pts.length)late+=dt;if(secs&&t>=secs&&!T.S.run||late>1.2)over()},200);
    race={T,id,over,begun:()=>on||top()>0};S.show(0,0,!secs);return true;
  }
  dlg.addEventListener("close",()=>{if(race&&race.begun()){const r=race;r.over();X.shop.leave(r.id)}race=null;n++;trying?.gone();trying=null;box.innerHTML="";X.stage.stop(false);X.awake()});
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  return{open,contest,handin(){race?.over()},shut(){if(dlg.open)dlg.close()},get open_(){return dlg.open},
    // the experiment that is ready in these years: [name, …, …, what the engineer says], or null
    now(){const c=X.L&&!X.pre?calls.now(see()):null;return c&&X.L.Z.mach.open&&X.L.Z.mach.open.id===c[0]?null:c},
    // a new one: said once
    news(){const c=this.now();if(!c||told===c[0])return null;told=c[0];return c},
    start(v){calls=createCalls(TI,v||null);told=v?.told||""},save:()=>({...calls.save(),told})};
}
/* made by a program from /assets/js/game/four/labroom.js, sha256 c697a4bcf55b0f5a */
