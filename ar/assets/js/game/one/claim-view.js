import{$D,$P}from"../../i18n.js";// One Denmark, level 2: what a rival claims before a vote, an auction or the tender (claimStep), and the tender of 2023 (tender). The rules stand in mol.js, the claims with their sources in claim-data.js, the words of the tender in cards-mol.js.
// A claim takes ten to fifteen seconds: one sentence, three answers, then what is right. The answer is always shown, also when the player lets it pass: a false sentence that stands alone would be remembered as true.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as G from "./game.js";
import * as M from "./mol.js";
import {emblem,ic,num,plus,still} from "./kit.js";
import * as T from "./cards.js";
import {CLAIMS} from "./claim-data.js";
import {TENDER} from "./cards-mol.js";
import {stage,go,face,name,save,skipper,skippable,story} from "./scenes.js";

const link=s=>{const[n,u]=Array.isArray(s)?s:[s.text||s.name,s.url];return`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`};

// ---------- a claim
export async function claimStep(m,ctx){
  const S=ctx.S,x=CLAIMS.find(q=>q.id===m.claim);if(!x||m.calls)return;
  const c=Math.max(1,S.co.findIndex(o=>o.style===x.who)),call=M.RULE2.call,who=name(S,c),before=S.co.map(o=>o.trust);
  const st=stage(ctx,{id:"claim",title:"هل هذا صحيح؟",sub:m.type==="law"?`كلمة ${$D(who)} قبل التصويت.`:m.type==="tender"?`كلمة ${$D(who)} قبل المناقصة.`:`كلمة ${$D(who)} قبل المزاد.`,pic:"claim",
    body:`<figure class="o1-cl-say">${$D(face(S.co[c],"o1-cl-big"))}<blockquote><p>${$D(x.say)}</p></blockquote></figure><p class="o1-rule o1-cl-note">الشخصيات خيالية. أما الجواب فحقيقي وله مصدر.</p><div class="o1-cl-end"><p class="o1-cl-stake">${$D(ic("hand",20))}<span>احكم عليه. الحكم الصحيح: ⁨<b>+${$D(call)}</b>⁩ ثقة. الحكم الخاطئ: ⁨<b dir="ltr">−${$D(call)}</b>⁩.</span></p></div>`,
    foot:`<div class="o1-cl-ask" role="group" aria-label="حكمك"><button type="button" class="o1-b o1-cl-b yes" data-to="1">${$D(ic("check",22))}<span>هذا صحيح</span></button><button type="button" class="o1-b o1-cl-b no" data-to="0">${$D(ic("close",22))}<span>هذا غير صحيح</span></button></div>${$D(go("التزم الصمت","pass","quiet"))}`});
  st.snd("open");const a=await st.press(false),mine=a==="pass"?null:+a,o=G.answerClaim(S,m,0,mine);if(!o)return st.close();save(ctx);
  // the stamp falls on the sentence, then who judged how, then why it is so
  const ok=o.ok[0],diff=q=>Math.round(S.co[q].trust-before[q]),said=q=>q===c?/*t*/"مصدر القول":o.ok[q]===null?/*t*/"بلا جواب":(o.ok[q]?o.true:1-o.true)?/*t*/"صحيح":/*t*/"غير صحيح",sign=q=>q===c?ic("tag",18):o.ok[q]===null?"":ic((o.ok[q]?o.true:1-o.true)?"check":"close",20);
  const answer=x.answer.replace(/^(True|Not true|Sandt|Ikke sandt|صحيح|غير صحيح)\.\s*/,"");
  st.e.classList.add("told");st.title(ok===null?"الجواب الصحيح":ok?"أصبتَ":"أخطأتَ",o.true?"القول صحيح.":"القول غير صحيح.");
  st.q(".o1-cl-say").classList.add("small",o.true?"yes":"no");st.q(".o1-cl-say blockquote").insertAdjacentHTML("beforeend",o.true?`<span class="o1-cl-stamp yes">صحيح</span>`:`<span class="o1-cl-stamp no">غير صحيح</span>`);
  st.q(".o1-cl-note").remove();st.q(".o1-cl-end").outerHTML=`<div class="o1-cl-why ${o.true?"yes":"no"}"><p>${$D(answer)}</p><ul class="o1-cl-links">${(x.src||[]).map(q=>`<li>${$D(link(q))}</li>`).join("")}</ul></div><ul class="o1-cl-four" aria-label="كيف حكم الأربعة">${[0,1,2,3].map(q=>`<li data-c="${q}" class="${o.ok[q]===null?"none":o.ok[q]?"good":"bad"}">${$D(face(S.co[q],"s"))}<small class="o1-cl-call">${$D(sign(q))}${$D(said(q))}</small><b dir="ltr">${diff(q)?$D(plus(diff(q))):"0"}<span class="vh"> ثقة</span></b></li>`).join("")}</ul>`;
  st.set(undefined,go(m.type==="law"?"إلى التصويت":m.type==="tender"?"إلى المناقصة":"إلى المزاد"));st.top();st.up();
  st.snd(ok===null?"vote":ok?"claim-yes":"claim-no");st.say(`${st.h2.textContent}. ${x.answer}`);await st.press();await st.close()}

// ---------- the tender: the state helps green fuel; who asks for the least gets the help
export async function tender(m,ctx){
  const S=ctx.S,w=TENDER,lack=(()=>{try{return M.lacks(S,0)}catch{return null}})(),L=lack===null?null:Math.round(lack),cap=m.cap,own=S.plants.filter(p=>p.c===0&&R.KIND[p.k].good==="fuel").length+S.works.filter(q=>q.c===0&&R.KIND[q.k]&&R.KIND[q.k].good==="fuel").length,at=v=>Math.max(0,Math.min(100,100*v/cap)),law=C.agenda?Object.entries(C.agenda(S)).find(([y,t])=>+y>S.y&&t==="law"):null;
  let ask=Math.max(0,Math.min(cap,Math.round((L===null||L>cap?cap:L)*.75)));
  const hint=L===null?"<p>ليس لديك اليوم موقع لمصنع ميثانول. ومع ذلك تستطيع أن تشارك.</p>":L>cap?`<p>مصنع ميثانول تملكه سينقصه نحو ⁨<b class="o1-num">${$D(L)} €</b>⁩ لكل MWh. وهذا أكثر مما تعطيه الدولة.</p>`:L>0?`<p>مصنع ميثانول تملكه سينقصه نحو ⁨<b class="o1-num">${$D(L)} €</b>⁩ لكل MWh.</p>`:"<p>مصنع ميثانول تملكه سيكون مربحًا حتى من دون دعم.</p>";
  const st=stage(ctx,{id:"tender",title:w.title,sub:w.ask,pic:"tender",
    body:`<div class="o1-s-facts o1-td-f"><div><b>حتى ⁨${$D(cap)} €⁩</b><small>لكل MWh من الوقود</small></div><div><b>${$P(m.years,"سنة واحدة|سنتان|# سنوات|# سنة")}</b><small>لكل الوقود الذي تنتجه</small></div></div>
    <div class="o1-s-block o1-s-worth o1-td-w">${$D(hint)}${law?`<p class="o1-soft">إذا طلبتَ أقل، تدفع الباقي بنفسك. وفي ${$D(law[0])} قد يساعد قانون أيضًا.</p>`:`<p class="o1-soft">إذا طلبتَ أقل، تدفع الباقي بنفسك.</p>`}</div>
    <div class="o1-s-bidbox"><div class="o1-stepper"><button type="button" class="o1-i" data-d="-1" aria-label="اطلب يورو واحدًا أقل">${$D(ic("minus",22))}</button><output aria-live="polite"></output><button type="button" class="o1-i" data-d="1" aria-label="اطلب يورو واحدًا أكثر">${$D(ic("plus",22))}</button></div>
    <div class="o1-s-slide"><input type="range" min="0" max="${cap}" step="1" aria-label="الدعم الذي تطلبه">${L!==null&&L>0&&L<=cap?`<i class="o1-s-mark" style="--x:${at(L)}"><small>ما ينقصك</small></i>`:""}</div><div class="o1-s-ends"><small>لا شيء</small><small>الحد الأقصى: ⁨${$D(cap)} €⁩</small></div></div>
    <p class="o1-rule">كل شركة تطلب مرة واحدة، سرًّا. وأقل طلب يحصل على الدعم.</p>${$D(story({story:w.story,src:(w.src||[]).map(q=>Array.isArray(q)?q:[q.text||q.name,q.url]),note:w.note}))}`,
    foot:`<div class="o1-s-two">${$D(go("امتنع عن المشاركة","no","alt"))}${$D(go("","ask"))}</div>`});
  st.snd("open");const out=st.q("output"),r=st.q("input[type=range]"),b=st.q('[data-to="ask"]'),show=()=>{ask=Math.max(0,Math.min(cap,ask));out.innerHTML=`<span class="o1-td-n"><b dir="ltr">${$D(ask)} €</b></span>`;b.innerHTML=`<span>اختم الطلب ⁨${$D(ask)} €⁩</span>`;r.value=ask;r.style.setProperty("--v",at(ask)+"%");r.setAttribute("aria-valuetext",`⁨${$D(ask)} €⁩ لكل MWh`)};
  r.addEventListener("input",()=>{ask=+r.value;show();st.snd("bid",{pitch:Math.round(at(ask)/9),gain:.5})});for(const q of st.e.querySelectorAll("[data-d]"))q.addEventListener("click",()=>{ask+=+q.dataset.d;show();st.snd("bid",{pitch:Math.round(at(ask)/9)})});show();
  const mine=await st.press(false)==="ask"?ask:null,x=G.answerTender(S,m,0,mine);save(ctx);
  // the envelopes open from the highest to the lowest; who asks for nothing at all stays closed and says so
  const has=c=>x.asks[c]!==null&&x.asks[c]!==undefined,order=[0,1,2,3].sort((a,b)=>has(a)-has(b)||x.asks[b]-x.asks[a]||(a===x.c)-(b===x.c)),top=Math.max(1,...x.asks.filter(v=>v!==null&&v!==undefined));
  st.title(w.title,"المظاريف الأربعة مختومة. الأدنى يفوز.");st.e.classList.add("show");
  st.set(`<div class="o1-s-bids" role="group" aria-label="المظاريف الأربعة">${[0,1,2,3].map(c=>`<div class="o1-s-bid" data-c="${c}" style="--c:var(--o1-${S.co[c].style})"><div class="o1-s-env"><span class="f">${$D(emblem(S.co[c],30))}</span><span class="b">${has(c)?`<b dir="ltr">${$D(x.asks[c])} €</b>`:"<small>لا مشاركة</small>"}</span></div><div class="o1-s-pole"></div>${$D(face(S.co[c],"s"))}<small>${$D(T.CO[S.co[c].style].short)}</small></div>`).join("")}</div><div class="o1-s-say" hidden></div>`,skipper);skippable(st);await st.wait(700);
  for(const c of order){const d=st.q(`.o1-s-bid[data-c="${c}"]`),last=c===order[3];await st.wait(last?1100:620);if(last&&x.c>=0)d.classList.add("tense"),await st.wait(300);d.style.setProperty("--h",has(c)?Math.max(.06,x.asks[c]/top):0);d.classList.add("open");st.snd(has(c)?"bid":"vote",{pitch:9-3*order.indexOf(c),pan:(c-1.5)/2});await st.wait(420)}
  const y=st.q(".o1-s-say"),v=x.c,to=S.y+m.years,rest=x.asks.filter((q,c)=>c!==v&&has(c)),near=rest.length?Math.min(...rest):null;let t;
  if(v<0)t="<p>لا أحد يشارك. المال يبقى لدى الدولة.</p>";
  else{st.q(`.o1-s-bid[data-c="${v}"]`).classList.add("won");st.snd("hammer");
    t=v===0?`<p>الدعم لك: ⁨<b>${$D(x.help)} €</b>⁩ لكل MWh من الوقود حتى ${$D(to)}.</p>${own?(near!==null&&near>x.help?`<p class="o1-soft">الطلب التالي كان أعلى بـ ⁨${$D(near-x.help)} €⁩.</p>`:""):`<p class="o1-soft">ليس لديك بعد مصنع للوقود. ابنِ واحدًا لتستفيد من الدعم.</p>`}`
      :`<p>شركة ${$D(name(S,v))} تحصل على ⁨<b>${$D(x.help)} €</b>⁩ لكل MWh من الوقود حتى ${$D(to)}.</p>${mine===null?`<p class="o1-soft">لم تشارك.</p>`:(mine===x.help?`<p class="o1-soft">طلبتَ المبلغ نفسه. الشركة الأصغر تحصل على الدعم.</p>`:`<p class="o1-soft">كان طلبك أعلى بـ ⁨${$D(mine-x.help)} €⁩.</p>`)}`;
    if(v===0){await st.wait(350);st.snd("won")}}
  st.top();y.innerHTML=$D(t);y.hidden=false;if(v===0)y.classList.add("good");st.title(w.title,"انتهت المناقصة.");st.say(t);st.set(undefined,go("تابِع"));st.calm();await st.press();await st.close()}
/* made by a program from /assets/js/game/one/claim-view.js, sha256 f44c540a06520f68 */
