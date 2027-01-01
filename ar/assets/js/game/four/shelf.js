import{$D,$P}from"../../i18n.js";// The main game: the shelf at the lower edge. The foreman's ideas and all pieces lie on it as cards. A card is pulled onto a town, or tapped and then a town is tapped. A bubble says what the piece would change there.
import {ic,star} from "../icons.js";
import {sig,esc,pct} from "../fmt.js";
import {G} from "../data.js";
import * as E from "../engine.js";
import {sound} from "../../../../../assets/js/game/sound.js";
import * as M from "./market.js";
import * as V from "./advice.js";
import * as Y from "./say.js";
import * as GM from "./games.js";
import {sign,techOf} from "./explain.js";
import {pic,token,eur,sized} from "./hud.js";
const {A,KINDS,TECH,TI}=E,ALL=[...Array(A).keys()],K=M.K;
const POWER=["windmill","watermill","turbine","coal","oilst","gasst","woodst","wind","sea","sun","nuclear","h2st"],WORKS=["abroad","battery","biogas","electro","efuel","ammonia","capture","forest","wet","soec","dac","solheat","geo","char","arc","pyro","split"];
export const yrs=y=>y<1.05?"سنة واحدة":`${$P(sig(y,2),"سنة واحدة|سنتان|# سنوات|# سنة")}`;
export const twh=x=>Math.abs(x)>=.9995?`⁦${$D(sig(x,2))} TWh⁩`:`⁦${$D(sig(x*1000,2))} GWh⁩`;
// one line for each thing that a choice changes
export function lines(X,p,a){
  const {m,o}=V.weigh(X.L,p,a),s=[];
  const d=p.k==="n"?X.L.plans(p.v,0):0;if(d)s.push(["up","research",`مخطّط من الآلة يجعلها أرخص بنسبة ${$D(pct(1-X.L.deft(p.v,0)))}. المخطّطات الباقية: ${$D(d)}`]);
  for(const[k,v,w,u,z]of o){
    if(k==="gain")s.push([v>=0?"up":"dn","money",v>=0?`ربح نحو ${$D(eur(v))} في السنة`:`تكلفة نحو ${$D(eur(-v))} في السنة`]);
    else if(k==="later")s.push([w>=0?"up":"dn","money",v>=0?`ربح نحو ${$D(eur(v))} في السنة الآن، وحتى ${$D(eur(w))} حين لا ينقص شيء`:w>=0?`تكلفة نحو ${$D(eur(-v))} في السنة الآن، وربح حتى ${$D(eur(w))} حين لا ينقص شيء`:`تكلفة نحو ${$D(eur(-v))} في السنة الآن، و${$D(eur(-w))} حتى حين لا ينقص شيء`]);
    else if(k==="lack")s.push(["dn","ptx",Y.LACKS[v]]);
    else if(k==="cover"){const f=x=>pct(Math.min(9.99,x));s.push([v<1?"up":"","bolt",`محطاتك تغطّي ${$D(f(w))} من أحلك مساء لمنازلك، والآن ${$D(f(v))}`])}
    else if(k==="co2")s.push([v>0?"dn":"up","co2",v>0?`CO₂ أكثر بـ ${$D(sig(v,2))} مليون طن في السنة`:`CO₂ أقل بـ ${$D(sig(-v,2))} مليون طن في السنة`]);
    else if(k==="مجانًا")s.push(["","homes",`${$D(pct(v))} من المنازل هنا بلا شركة بعد`]);
    else if(k==="others")s.push(["","flag",v===0?"لا شركة أخرى هنا":v===1?"شركة أخرى واحدة هنا":`${$P(v,"شركة أخرى واحدة|شركتان أخريان|# شركات أخرى|# شركة أخرى")} هنا`]);
    else if(k==="rent"){if(v<-.005)s.push(["dn","money",`المكتب يكلّف ${$D(eur(-v))} في السنة`])}
    else if(k==="share")s.push(["","homes",`${$D(pct(v))} من المنازل لك`]);
    else if(k==="leader")s.push(["","c"+w,`في الصدارة ${$D(Y.WHO[X.L.co[w].who])} بنسبة ${$D(pct(v))}`]);
    else if(k==="toll")s.push(["up","money",`رسم العبور يدرّ ${$D(eur(v))} في السنة`]);
    else if(k==="prices")s.push(["","link",`الكهرباء تكلّف ⁨${$D(sig(v,2))} €⁩ في ${$D(esc(Y.AREA[u]))} و⁨${$D(sig(w,2))} €⁩ في ${$D(esc(Y.AREA[z]))}، لكل MWh`]);
    else if(k==="save")s.push([v>=0?"up":"dn","homes",v>=0?`المنازل توفّر ${$D(eur(v))} في السنة، وتحصل أنت على ثلثها`:`المنازل تدفع ${$D(eur(-v))} أكثر في السنة، وتتحمّل أنت ثلثها`]);
    else if(k==="heal")s.push(["up","grow","هذا ما ينقص البلدة"]);
    else if(k==="win")s.push(["up","homes",`${$D(pct(v))} من المنازل هنا لك في عام ${$D(u)}، و${$D(pct(w))} من دونه`]);
  }
  return{m,s};
}
export function createShelf(X){
  const el=document.createElement("section"),bub=document.createElement("div"),ghost=document.createElement("div"),{app,stage,small,calm}=X;
  el.className="m4-dock";el.setAttribute("aria-label","القطع");bub.className="m4-bub";bub.hidden=true;bub.setAttribute("role","group");bub.setAttribute("aria-label","القطعة");ghost.className="m4-gh";ghost.setAttribute("aria-hidden","true");
  el.innerHTML="<div class=\"m4-here\" hidden></div><div class=\"m4-tabs\" role=\"tablist\" aria-label=\"أنواع القطع\"></div><div class=\"m4-cards\" role=\"tabpanel\" id=\"m4-cards\"></div><div class=\"m4-tm\"><span>طاقمك يقود شركتك.</span><button type=\"button\" class=\"m4-b\" data-do=\"lead\" data-f=\"lead\">قُدها بنفسك</button><button type=\"button\" class=\"m4-b alt\" data-do=\"habits\" data-f=\"hb\">العادات</button></div><div class=\"m4-fin\"><button type=\"button\" class=\"m4-b\" data-do=\"end\">النتيجة</button><button type=\"button\" class=\"m4-b alt\" data-do=\"again\">العب من جديد</button></div>";app.append($D(el),$D(bub),$D(ghost));
  const here=el.querySelector(".m4-here"),tabs=el.querySelector(".m4-tabs"),strip=el.querySelector(".m4-cards");let tab="ideas",open=true,armed=null,at=-1,shown="",d=null,held=false,I=[];
  // ---------- what lies on a shelf now: pieces that the company knows, and those that everybody will know next
  function pieces(t){
    const L=X.L,know=L.know(0),y=L.year,out=[],soon=[],n=(k,o={})=>out.push({k:"n",v:K[k],...o});
    if(t==="power"||t==="works"){for(const k of t==="power"?POWER:WORKS){const v=K[k];if((k==="windmill"||k==="watermill")&&y>1930)continue;if(k==="nuclear"&&L.Z.law.atom!==1&&y>1960)continue;if(k==="coal"&&L.Z.law.coal)continue;const need=E.PNEED[v].filter(i=>!know[i]);if(!need.length)n(k);else if(need.length===1&&TECH[need[0]][2]<=L.t+2&&TECH[need[0]][1]<=L.t+1)soon.push({k:"n",v,lock:need[0]})}if(t==="works"){}return[...out,...soon]}
    if(t==="homes"){const B=L.now(),mine=X.sel>=0?[X.sel]:L.leads(0);for(const k of["h","w","r","i","f"])for(let v=1;v<(k==="i"||k==="f"?5:k==="h"?9:k==="w"?7:6);v++){if(k==="f"&&v===1)continue;const need=E.REQ[k][v].filter(i=>!know[i]);if(need.length){if(need.length===1&&TECH[need[0]][2]<=L.t+1&&TECH[need[0]][1]<=L.t+1)soon.push({k,v,lock:need[0]});continue}if(k!=="f"&&mine.length&&mine.every(a=>k==="i"?B.n.i[a]>=v:k==="r"&&B.n.r[a]>v))continue;out.push({k,v})}return[...out,...soon]}
    if(t==="town"){out.push({k:"join"},{k:"woo"},{k:"dist",v:0},{k:"dist",v:1},{k:"dist",v:2});for(const a of ALL)if(L.Z.has[a]<0&&(X.sel<0||X.sel===a)&&(L.co[0].on[a]||X.sel===a))out.push({k:"land",v:a});if(know[TI.power])for(let i=0;i<G.links.length;i++){const[u,v]=G.links[i];if(L.S.link[i]||!(L.co[0].on[u]||L.co[0].on[v])||L.Z.run.some(r=>r.job.p.k==="link"&&r.job.i===i))continue;if(X.sel>=0&&X.sel!==u&&X.sel!==v)continue;out.push({k:"link",i})}return out}
    return out;
  }
  const same=(p,q)=>p&&q&&V.keyOf(p)===V.keyOf(q),townOf=p=>p.k==="land"?p.v:p.k==="link"?G.links[p.i][X.L.co[0].on[G.links[p.i][0]]?0:1]:-1;
  const can=(p,a)=>{const m=X.L.may(0,p,a);return m.ok||m.why==="money"},where=p=>townOf(p)>=0?[townOf(p)]:ALL.filter(a=>can(p,a));
  function line(p){
    const L=X.L;if(p.lock!==undefined)return`<span class="ln">للجميع في ${$D(1850+10*TECH[p.lock][2])}</span>`;const T=X.sel>=0&&townOf(p)<0?[X.sel]:where(p),M1=T.map(a=>L.may(0,p,a)).filter(m=>m.ok||m.why==="money");
    if(!M1.length)return`<span class="ln no">${X.sel>=0?"ليس هنا":"لا مكان له الآن"}</span>`;const c=Math.min(...M1.map(m=>m.cost)),ok=M1.some(m=>m.ok);return`<span class="ln${ok?"":" no"}">${c<.05?"مجانًا":$D(eur(c))}</span>`;
  }
  const name2=p=>p.k==="link"?`${Y.SHORT[G.links[p.i][0]]} – ${Y.SHORT[G.links[p.i][1]]}`:Y.nameOf(p);
  function card(p){const poor=/ln no/.test(line(p)),L=X.L,n=p.lock===undefined&&X.sel<0&&townOf(p)<0?where(p).length:0;return`<button type="button" class="m4-card${p.lock!==undefined?" lock":""}${poor?" poor":""}" data-do="piece" data-v="${V.keyOf(p)}" data-f="p${V.keyOf(p)}" aria-pressed="${same(armed,p)}"><span class="pict">${$D(pic(p))}${p.lock!==undefined?`<i class="lk">${$D(ic("research",13))}</i>`:(X.letters.keeps(p)?$D(X.letters.mark()):"")}${$D(X.shop.tag(p))}</span><b>${$D(esc(name2(p)))}</b>${$D(line(p))}</button>`}
  const WORD=["مقبولة","جيدة","قوية"];
  function idea(o,i){return`<button type="button" class="m4-card idea" data-do="idea" data-v="${i}" data-f="id${i}" aria-pressed="${!!armed&&same(armed,o.p)&&at===o.a}"><span class="pict">${$D(pic(o.p))}${o.star?`<i class="sr">${$D(star(1))}<span class="vh">يقرّب هدفًا من أهداف هذا العصر</span></i>`:(X.letters.keeps(o.p)?$D(X.letters.mark()):"")}${$D(X.shop.tag(o.p))}</span><b>${$D(esc(name2(o.p)))}</b><span class="tw">${o.p.k==="link"?"":$D(esc(Y.SHORT[o.a]))}</span><span class="ln">${o.m.cost<.05?"مجانًا":$D(eur(o.m.cost))}<i class="wd w${o.mark}">${$D(WORD[o.mark])}</i></span></button>`}
  function library(){
    const L=X.L,l=L.co[0].lib,C=L.choices(0),need=L.learn(0);
    const x=X.lab.now(),room=`<button type="button" class="m4-card book lab${x?" new":""}" data-do="lab" data-v="${x?x[0]:""}" data-f="lab"><span class="pict"><i class="lv-t flask"></i></span><b>المختبر</b><span class="ln">${x?"جاهز لك":"13 تجربة"}</span></button>`;
    const book=`<button type="button" class="m4-card book" data-do="how" data-v="" data-f="hb"><span class="pict"><i class="lv-t book"></i><i class="lk">${$D(ic("info",15))}</i></span><b>كتاب التقنيات</b><span class="ln">كيف يعمل كل شيء</span></button>`;
    return room+book+C.map(i=>({i,left:(TECH[i][2]-L.t)*10-L.Z.y,on:l.i===i})).filter(x=>x.on||x.left>need*.6).sort((a,b)=>b.on-a.on||a.left-b.left).map(x=>`<button type="button" class="m4-card book${x.on?" on":""}" data-do="learn" data-v="${x.i}" data-f="lb${x.i}" aria-pressed="${x.on}"${x.on?` style="--p:${L.co[0].lib.p.toFixed(2)}"`:""}><span class="pict"><i class="lv-t book"></i></span><b>${$D(esc(TECHS(x.i)))}</b><span class="ln">${x.on?`المتبقي: ${$D(yrs(Math.max(.1,(1-l.p)*need)))}`:`للجميع في ${$D(1850+10*TECH[x.i][2])}`}</span></button>`).join("");
  }
  const TECHS=i=>Y.techOf(i);
  // ---------- draw
  function draw(force){
    if(!X.L||d&&d.on)return;const L=X.L;if(X.sel>=0)drawHere();else if(!here.hidden){here.hidden=true;here.innerHTML=""}
    let cards="";if(open){if(tab==="ideas"){I=V.ideas(L,small()?5:7,0,X.sel);const g=L.Z.game?GM.open(L,L.now()):[];for(const o of I)o.star=g.some(x=>x[2]({...o.p,a:o.a},L,0,L.now(),o.m)>0);cards=I.map(idea).join("")||`<p class="m4-em">${X.sel>=0?"ليس لدى رئيس العمّال فكرة لهذه البلدة الآن.":"ليس لدى رئيس العمّال فكرة الآن. ادّخر بعض المال، أو انظر إلى الرفوف الأخرى."}</p>`}else if(tab==="lib")cards=library();else cards=pieces(tab).map(card).join("")||"<p class=\"m4-em\">لا شيء هنا في هذه السنوات.</p>"}
    const idle=L.co[0].lib.i<0&&L.choices(0).length>0||!!X.lab.now(),html=tab+open+X.sel+cards+idle;if(html===shown&&!force)return;const x=strip.scrollLeft,keep=shown.startsWith(tab),f=el.contains(document.activeElement)?document.activeElement.dataset.f:null;shown=html;
    tabs.innerHTML=$D(Y.SHELF.map(([k,n])=>`<button type="button" role="tab" aria-controls="m4-cards" aria-selected="${open&&k===tab}" data-do="tab" data-v="${k}" data-f="tb${k}"${k==="lib"&&idle?' class="dot"':""}>${$D(ic({ideas:"crew",power:"power",homes:"homes",town:"town",works:"ptx",lib:"research"}[k],20))}<span>${$D(n)}</span></button>`).join(""));
    strip.innerHTML=$D(cards);strip.hidden=!open;strip.scrollLeft=keep?x:0;if(f)el.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true});X.pads();
  }
  // the town that is chosen: who leads it, and the homes of each company
  function drawHere(){
    const L=X.L,a=X.sel,l=L.lead[a],B=L.now(),s=V.lacks(L,a,B),S=L.co.map(p=>L.share[p.c][a]),stop=Y.LACK[s]||"";
    const h=`<button type="button" class="nm" data-do="town" data-v="${a}" data-f="hr"><b>${l>=0?$D(token(l,16)):""}${$D(esc(Y.AREA[a]))}</b><span class="br" role="img" aria-label="${L.co.map(p=>`${Y.BRIEF[p.who]} ${pct(S[p.c])}`).join(", ")}">${S.map((x,c)=>`<i class="c${c}" style="--w:${x.toFixed(3)}"></i>`).join("")}</span><small>${$D(stop)||(l===0?"أنت تتصدّر هذه البلدة":(l>0?`في صدارة هذه البلدة: ${$D(Y.WHO[L.co[l].who])}`:"لا أحد يتصدّر هذه البلدة"))}</small></button>${stage.map&&!stage.map.flat?`<button type="button" class="m4-ib" data-do="street" data-v="${a}" data-f="street" aria-label="ادخل إلى شوارع ${$D(esc(Y.AREA[a]))}">${$D(ic("walk",22))}</button>`:""}<button type="button" class="m4-ib" data-do="unsel" data-f="unsel" aria-label="أخفِ البلدة">${$D(ic("close",20))}</button>`;
    if(here.dataset.h!==h){here.dataset.h=h;here.innerHTML=$D(h)}here.hidden=false;
  }
  // ---------- the bubble: what the piece in the hand would change
  function bubble(p,a,hand){
    const L=X.L;if(!p){bub.hidden=true;app.classList.remove("m4-w");return}const lock=p.lock!==undefined,m=a>=0?lines(X,p,a):null,ok=m&&(m.m.ok||m.m.why==="money"),two=p.k==="link",head=a>=0&&!two?`${name2(p)}: ${Y.AREA[a]}`:name2(p),wait=L.co[0].crews.every(w=>w.state!=="idle");
    const how=ok?[m.m.cost<.05?"لا يكلّف شيئًا":eur(m.m.cost),yrs(m.m.years),m.m.gw?sized(p.v,m.m.gw):""].filter(Boolean).join(" · "):"";
    const body=`<span class="hd">${$D(pic(p))}<b>${$D(esc(head))}</b>${hand?"":`${$D(sign(p))}<button type="button" class="m4-ib" data-do="unarm" data-f="unarm" aria-label="أعِده">${$D(ic("close",18))}</button>`}</span>${ok||two&&hand?"":`<span class="ds">${$D(esc(Y.does(p)))}</span>`}${Y.shut(p)?`<span class="no">${$D(Y.CLOSED)}</span>`:""}${lock?`<span class="no">يعرفه الجميع ابتداءً من ${$D(1850+10*TECH[p.lock][2])}. تستطيع مكتبتك أن تتعلّمه أبكر، وحتى ذلك الحين لا يجوز لأحد غيرك أن يبنيه.</span>`:""}${ok?`<span class="fxs">${m.s.map(([c,i,t])=>`<span class="${c}">${/^c\d$/.test(i)?$D(token(+i[1],14)):$D(ic(i==="bolt"?"power":i,15))}${$D(t)}</span>`).join("")}</span>${hand?`<span class="am">${$D(how)}</span>`:""}`:(m&&!lock?`<span class="no">${m.m.why==="know"?$D(Y.know(m.m.i)):$D(Y.WHY[m.m.why])}</span>`:"")}`;
    const act=hand?"":lock?L.choices(0).includes(p.lock)?`<span class="r"><button type="button" class="m4-b" data-do="learn" data-v="${p.lock}" data-f="go">تعلّمه الآن</button></span>`:"":ok?`<span class="r"><button type="button" class="m4-b" data-do="send" data-f="go">${wait?"ضعه في قائمة الانتظار":(m.m.ok?"أرسل فريقًا":"اطلبه وادّخر")}</button><span class="am">${$D(how)}</span></span>`:`<span class="r"><em>${where(p).length?"انقر على بلدة مضيئة":"لا بلدة تستطيع الحصول عليه الآن"}</em></span>`;
    const h=body+act;if(bub.dataset.h!==h){bub.dataset.h=h;const f=bub.contains(document.activeElement)?document.activeElement.dataset.f:null;bub.innerHTML=$D(h);if(f)bub.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true})}bub.className="m4-bub"+(hand?" hand":"");bub.hidden=false;app.classList.add("m4-w");if(!hand)X.pads();
  }
  function arm(p,a=-1){sound.play("pick");if(same(armed,p)&&a===at){disarm();return}X.hud.quiet();armed=p;at=a>=0?a:townOf(p)>=0?townOf(p):X.sel;app.classList.add("arm");paint();bubble(p,at,false);stage.hover(at);draw(true);if(at>=0&&stage.mark)stage.mark(at)}
  function disarm(){if(!armed&&bub.hidden)return;const f=X.keys&&bub.contains(document.activeElement),p=armed;armed=null;at=-1;app.classList.remove("arm");stage.paint(null);stage.hover(-1);if(held){stage.letGo(-1);held=false}bubble(null);stage.mark&&stage.mark(X.sel);draw(true);X.pads();if(f)first(p)}
  // with the keyboard the focus goes on to the first piece of the shelf, never back to the top of the page
  // the keyboard goes back to the card of the piece that was in the hand, or to the first one
  function first(p){const q=s=>el.querySelector(s),i=p&&tab==="ideas"?I.findIndex(o=>same(o.p,p)):-1;(i>=0&&q(`[data-f="id${i}"]`)||p&&q(`[data-f="p${V.keyOf(p)}"]`)||q(".m4-card")||q(".m4-tabs button"))?.focus({preventScroll:true})}
  const paint=()=>stage.paint(armed&&armed.lock===undefined&&townOf(armed)<0?V.levels(X.L,armed):null);
  // the order itself
  function send(p,a){
    const L=X.L,m=L.may(0,p,a);if(!(m.ok||m.why==="money")){sound.play("no");X.hud.tell(m.why==="know"?Y.know(m.i):Y.WHY[m.why],{now:1});return false}
    const o=L.order(0,[{p:p.k==="link"?{k:"link",i:p.i}:{k:p.k,v:p.v},a}]);if(!o)return false;sound.play("go");V.stale();const j=o.jobs[0],w=L.co[0].crews.find(w=>w.job===j);X.done(p,a,o,w);return true;
  }
  // a tap on the map or on a name while a piece is in the hand
  function tap(a){if(!armed)return false;if(armed.lock!==undefined)return true;const t=townOf(armed);if(t>=0){return true}if(a<0){return true}at=a;stage.hover(a);bubble(armed,a,false);if(!can(armed,a))sound.play("no");return true}
  // ---------- pulled by a finger or the mouse
  function start(p,e,from,a){if(e.button||d||p.lock!==undefined)return;d={p,from,a0:a,id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,touch:e.pointerType!=="mouse",on:false,a:-3};addEventListener("pointermove",move);addEventListener("pointerup",end);addEventListener("pointercancel",end)}
  function move(e){if(!d||e.pointerId!==d.id)return;d.x=e.clientX;d.y=e.clientY;const dx=d.x-d.x0,dy=d.y-d.y0;if(!d.on){if(!(d.touch?-dy>9&&-dy>Math.abs(dx)*.7:Math.hypot(dx,dy)>5))return;take()}carry()}
  function take(){d.on=true;if(armed){armed=null;app.classList.remove("arm")}bubble(null);app.classList.add("hand");d.from.classList.add("lift");getSelection()?.removeAllRanges();const L=V.levels(X.L,d.p);d.ok=L.map(x=>x>=0);if(townOf(d.p)<0)stage.paint(L);else{d.ok=ALL.map(a=>a===townOf(d.p));stage.paint(d.ok.map(x=>x?1:-1))}d.model=stage.hold(d.p.k==="n"?KINDS[d.p.v]:d.p.k,X.L.t);ghost.innerHTML=$D(pic(d.p));ghost.classList.add("on");d.dock=el.getBoundingClientRect();sound.play("pick")}
  let raf=0;const carry=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(!d||!d.on)return;const x=d.x,y=d.y-(d.touch?56:0),low=d.y>d.dock.top;let a=-2;if(!low){a=stage.at(x,y,d.ok,d.p.k==="n"&&(d.p.v===K.sea||d.p.v===K.abroad)?30:10).a;if(a<0)a=-2}ghost.style.transform=`translate(${x}px,${y}px)`;ghost.classList.toggle("off",!!d.model&&!low);stage.holdAt(x,y);if(a!==d.a){d.a=a;stage.hover(a);bubble(d.p,a<0?-1:a,true)}})};
  function end(e){
    if(!d||e.pointerId!==d.id)return;removeEventListener("pointermove",move);removeEventListener("pointerup",end);removeEventListener("pointercancel",end);const q=d;d=null;q.from.classList.remove("lift");if(!q.on)return;app.classList.remove("hand");ghost.classList.remove("on","off");stage.paint(null);stage.hover(-1);bubble(null);click=performance.now();
    if(e.type==="pointerup"&&q.a>=0&&can(q.p,q.a)){stage.letGo(q.a,"");send(q.p,q.a)}else stage.letGo(-1);draw(true);X.pads();
  }
  let click=0;
  const parse=v=>{const all=[...pieces("power"),...pieces("works"),...pieces("homes"),...pieces("town")];return all.find(p=>V.keyOf(p)===v)};
  strip.addEventListener("pointerdown",e=>{const b=e.target.closest(".m4-card");if(!b||["learn","lab","how"].includes(b.dataset.do))return;const o=b.dataset.do==="idea"?I[+b.dataset.v]:null,p=o?o.p:parse(b.dataset.v);if(p)start(p,e,b,o?o.a:-1)});
  strip.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&strip.scrollWidth>strip.clientWidth){strip.scrollLeft+=getComputedStyle(strip).direction==="rtl"?-e.deltaY:e.deltaY;e.preventDefault()}},{passive:false});
  // the map below the mouse while a piece is chosen
  function hover(i){if(!armed||d||townOf(armed)>=0||armed.lock!==undefined)return;stage.hover(i)}
  const DO={
    tab(v){if(v===tab)open=!open;else{tab=v;open=true}disarm();draw(true);sound.play("tap")},
    piece(v){if(performance.now()-click<250)return;const p=parse(v);if(p)arm(p)},
    idea(v){if(performance.now()-click<250)return;const o=I[+v];if(o)arm(o.p,o.a)},
    unarm(){disarm()},send(){const p=armed,a=at;if(!p)return;if(send(p,a))disarm()},
    learn(v){const L=X.L,i=+v;if(L.co[0].lib.i===i)return;L.study(0,i);sound.play("learn");if(armed)disarm();X.hud.tell(`مكتبتك تتعلّم هذا الآن: ${$D(Y.techOf(i))}. <u>كيف يعمل</u>`,{act:["how",techOf(i)],big:1,now:1});draw(true)}};
  return{el,bub,DO,draw,arm,disarm,first,tap,hover,send,show(t){tab=t;open=true;draw(true)},get armed(){return armed},get busy(){return!!armed||!!(d&&d.on)},get tab(){return tab},get open(){return open},refresh(){if(armed){paint();bubble(armed,at,false)}},get ideas(){return I}};
}
/* made by a program from /assets/js/game/four/shelf.js, sha256 5da40484fa564610 */
