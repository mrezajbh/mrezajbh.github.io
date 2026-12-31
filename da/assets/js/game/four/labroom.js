import{$D,$P,$Z}from"../../i18n.js";// The main game: the laboratory (lab/lab.js) as a part of it. Its stars bring the library ahead, each star once in a game. The clock and the map stand still meanwhile.
import {ic} from "../icons.js";
import {TI} from "../engine.js";
import {createCalls,CALLS} from "../lab/calls.js";
import {RULE} from "../../../../../assets/js/game/four/rules.js";
export function createLab(X){
  const dlg=document.createElement("dialog");dlg.className="g-dlg d-labs";dlg.setAttribute("aria-label","Laboratoriet");dlg.innerHTML=$Z(`<button type="button" class="g-dx" data-do="outlab" aria-label="Luk">${$D(ic("close",20))}</button><div class="g-dc"></div>`);X.app.append($Z($D(dlg)));
  const box=dlg.querySelector(".g-dc");let calls=createCalls(TI,null),mod=null,trying=null,n=0,told="";
  const see=()=>{const L=X.L;return{S:L.S,y:L.Z.y,year:L.year,now:{last:{known:L.know(0)}}}};
  const put=(cls,html)=>{dlg.className="g-dlg "+cls;box.innerHTML=$Z($D(html));if(!dlg.open)dlg.showModal();box.scrollTop=0;box.querySelector('[data-f="head"]')?.focus({preventScroll:true})};
  async function open(id=""){
    const k=++n;X.sheets.shut();if(id)calls.open(id);mod=mod||import("../lab/lab.js").then(async m=>{await m.ready();return m});
    try{const m=await mod;if(k!==n)return;trying?.gone();trying=null;if(!m.X[id]){put("d-labs",m.list());return}put("d-lab",m.page(id));X.stage.stop(true);
      trying=m.begin(box.querySelector(".la-w"),id,{calm:X.calm,plain:()=>false,won(i,s){const f=X.pre||!X.L?0:calls.won(i,s);if(f){X.L.lift(0,f*RULE.star);X.L.flag()}return f},
        brings:f=>f===1?"Dit bibliotek er en tredjedel af en teknologi længere fremme.":f===2?"Dit bibliotek er to tredjedele af en teknologi længere fremme.":"Dit bibliotek er en hel teknologi længere fremme.",go:open,back:"Tilbage til spillet",end(){if(!dlg.open||!box.querySelector(".la-w"))X.stage.stop(false)}});
    }catch(e){console.warn(e);mod=null;if(k===n)put("d-labs","<h2 tabindex=\"-1\" data-f=\"head\">Laboratoriet</h2><p>Det kom ikke frem. Prøv igen.</p>")}
  }
  dlg.addEventListener("close",()=>{n++;trying?.gone();trying=null;box.innerHTML="";X.stage.stop(false);X.awake()});
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  return{open,shut(){if(dlg.open)dlg.close()},get open_(){return dlg.open},
    // the experiment that is ready in these years: [name, …, …, what the engineer says], or null
    now(){return X.L&&!X.pre?calls.now(see()):null},
    // a new one: said once
    news(){const c=this.now();if(!c||told===c[0])return null;told=c[0];return c},
    start(v){calls=createCalls(TI,v||null);told=v?.told||""},save:()=>({...calls.save(),told})};
}
/* made by a program from /assets/js/game/four/labroom.js, sha256 37992027b3396083 */
