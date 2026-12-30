// One Denmark, level 2: what a rival claims before a vote, an auction or the tender (claimStep), and the tender of 2023 (tender). The rules stand in mol.js, the claims with their sources in claim-data.js, the words of the tender in cards-mol.js.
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

const link=s=>{const[n,u]=Array.isArray(s)?s:[s.text||s.name,s.url];return`<a href="${u}" target="_blank" rel="noopener">${n}</a>`};

// ---------- a claim
export async function claimStep(m,ctx){
  const S=ctx.S,x=CLAIMS.find(q=>q.id===m.claim);if(!x||m.calls)return;
  const c=Math.max(1,S.co.findIndex(o=>o.style===x.who)),call=M.RULE2.call,who=name(S,c),before=S.co.map(o=>o.trust);
  const st=stage(ctx,{id:"claim",title:"Is that true?",sub:m.type==="law"?`${who} speaks before the vote.`:m.type==="tender"?`${who} speaks before the tender.`:`${who} speaks before the auction.`,pic:"claim",
    body:`<figure class="o1-cl-say">${face(S.co[c],"o1-cl-big")}<blockquote><p>${x.say}</p></blockquote></figure><p class="o1-rule o1-cl-note">The characters are invented. The answer is real and has a source.</p><div class="o1-cl-end"><p class="o1-cl-stake">${ic("hand",20)}<span>Judge it. Right: <b>+${call}</b> trust. Wrong: <b dir="ltr">−${call}</b>.</span></p></div>`,
    foot:`<div class="o1-cl-ask" role="group" aria-label="Your judgement"><button type="button" class="o1-b o1-cl-b yes" data-to="1">${ic("check",22)}<span>That is true</span></button><button type="button" class="o1-b o1-cl-b no" data-to="0">${ic("close",22)}<span>That is not true</span></button></div>${go("Say nothing","pass","quiet")}`});
  st.snd("open");const a=await st.press(false),mine=a==="pass"?null:+a,o=G.answerClaim(S,m,0,mine);if(!o)return st.close();save(ctx);
  // the stamp falls on the sentence, then who judged how, then why it is so
  const ok=o.ok[0],diff=q=>Math.round(S.co[q].trust-before[q]),said=q=>q===c?/*t*/"said it":o.ok[q]===null?/*t*/"said nothing":(o.ok[q]?o.true:1-o.true)?/*t*/"true":/*t*/"not true",sign=q=>q===c?ic("tag",18):o.ok[q]===null?"":ic((o.ok[q]?o.true:1-o.true)?"check":"close",20);
  const answer=x.answer.replace(/^(True|Not true|Sandt|Ikke sandt|صحيح|غير صحيح)\.\s*/,"");
  st.e.classList.add("told");st.title(ok===null?"What is right":ok?"You are right":"You are wrong",o.true?"The claim is true.":"The claim is not true.");
  st.q(".o1-cl-say").classList.add("small",o.true?"yes":"no");st.q(".o1-cl-say blockquote").insertAdjacentHTML("beforeend",o.true?`<span class="o1-cl-stamp yes">True</span>`:`<span class="o1-cl-stamp no">Not true</span>`);
  st.q(".o1-cl-note").remove();st.q(".o1-cl-end").outerHTML=`<div class="o1-cl-why ${o.true?"yes":"no"}"><p>${answer}</p><ul class="o1-cl-links">${(x.src||[]).map(q=>`<li>${link(q)}</li>`).join("")}</ul></div><ul class="o1-cl-four" aria-label="How the four judged">${[0,1,2,3].map(q=>`<li data-c="${q}" class="${o.ok[q]===null?"none":o.ok[q]?"good":"bad"}">${face(S.co[q],"s")}<small class="o1-cl-call">${sign(q)}${said(q)}</small><b dir="ltr">${diff(q)?plus(diff(q)):"0"}<span class="vh"> trust</span></b></li>`).join("")}</ul>`;
  st.set(undefined,go(m.type==="law"?"On to the vote":m.type==="tender"?"On to the tender":"On to the auction"));st.top();st.up();
  st.snd(ok===null?"vote":ok?"claim-yes":"claim-no");st.say(`${st.h2.textContent}. ${x.answer}`);await st.press();await st.close()}

// ---------- the tender: the state helps green fuel; who asks for the least gets the help
export async function tender(m,ctx){
  const S=ctx.S,w=TENDER,lack=(()=>{try{return M.lacks(S,0)}catch{return null}})(),L=lack===null?null:Math.round(lack),cap=m.cap,own=S.plants.filter(p=>p.c===0&&R.KIND[p.k].good==="fuel").length+S.works.filter(q=>q.c===0&&R.KIND[q.k]&&R.KIND[q.k].good==="fuel").length,at=v=>Math.max(0,Math.min(100,100*v/cap)),law=C.agenda?Object.entries(C.agenda(S)).find(([y,t])=>+y>S.y&&t==="law"):null;
  let ask=Math.max(0,Math.min(cap,Math.round((L===null||L>cap?cap:L)*.75)));
  const hint=L===null?"<p>You have no place for a methanol works today. You can still take part.</p>":L>cap?`<p>A methanol works of yours would lack about <b class="o1-num">${L} €</b> for each MWh. That is more than the state gives.</p>`:L>0?`<p>A methanol works of yours would lack about <b class="o1-num">${L} €</b> for each MWh.</p>`:"<p>A methanol works of yours would pay even without help.</p>";
  const st=stage(ctx,{id:"tender",title:w.title,sub:w.ask,pic:"tender",
    body:`<div class="o1-s-facts o1-td-f"><div><b>up to ${cap} €</b><small>for each MWh of fuel</small></div><div><b>${m.years} years</b><small>for all fuel you make</small></div></div>
    <div class="o1-s-block o1-s-worth o1-td-w">${hint}${law?`<p class="o1-soft">Ask for less, and you pay the rest yourself. In ${law[0]} a law may help too.</p>`:`<p class="o1-soft">Ask for less, and you pay the rest yourself.</p>`}</div>
    <div class="o1-s-bidbox"><div class="o1-stepper"><button type="button" class="o1-i" data-d="-1" aria-label="Ask for one euro less">${ic("minus",22)}</button><output aria-live="polite"></output><button type="button" class="o1-i" data-d="1" aria-label="Ask for one euro more">${ic("plus",22)}</button></div>
    <div class="o1-s-slide"><input type="range" min="0" max="${cap}" step="1" aria-label="The help that you ask for">${L!==null&&L>0&&L<=cap?`<i class="o1-s-mark" style="--x:${at(L)}"><small>what you lack</small></i>`:""}</div><div class="o1-s-ends"><small>nothing</small><small>the most: ${cap} €</small></div></div>
    <p class="o1-rule">Everybody asks once, in secret. Whoever asks for the least gets the help.</p>${story({story:w.story,src:(w.src||[]).map(q=>Array.isArray(q)?q:[q.text||q.name,q.url]),note:w.note})}`,
    foot:`<div class="o1-s-two">${go("Take no part","no","alt")}${go("","ask")}</div>`});
  st.snd("open");const out=st.q("output"),r=st.q("input[type=range]"),b=st.q('[data-to="ask"]'),show=()=>{ask=Math.max(0,Math.min(cap,ask));out.innerHTML=`<span class="o1-td-n"><b dir="ltr">${ask} €</b></span>`;b.innerHTML=`<span>Seal ${ask} €</span>`;r.value=ask;r.style.setProperty("--v",at(ask)+"%");r.setAttribute("aria-valuetext",`${ask} € for each MWh`)};
  r.addEventListener("input",()=>{ask=+r.value;show();st.snd("bid",{pitch:Math.round(at(ask)/9),gain:.5})});for(const q of st.e.querySelectorAll("[data-d]"))q.addEventListener("click",()=>{ask+=+q.dataset.d;show();st.snd("bid",{pitch:Math.round(at(ask)/9)})});show();
  const mine=await st.press(false)==="ask"?ask:null,x=G.answerTender(S,m,0,mine);save(ctx);
  // the envelopes open from the highest to the lowest; who asks for nothing at all stays closed and says so
  const has=c=>x.asks[c]!==null&&x.asks[c]!==undefined,order=[0,1,2,3].sort((a,b)=>has(a)-has(b)||x.asks[b]-x.asks[a]||(a===x.c)-(b===x.c)),top=Math.max(1,...x.asks.filter(v=>v!==null&&v!==undefined));
  st.title(w.title,"The four envelopes are sealed. The lowest wins.");st.e.classList.add("show");
  st.set(`<div class="o1-s-bids" role="group" aria-label="The four envelopes">${[0,1,2,3].map(c=>`<div class="o1-s-bid" data-c="${c}" style="--c:var(--o1-${S.co[c].style})"><div class="o1-s-env"><span class="f">${emblem(S.co[c],30)}</span><span class="b">${has(c)?`<b dir="ltr">${x.asks[c]} €</b>`:"<small>no part</small>"}</span></div><div class="o1-s-pole"></div>${face(S.co[c],"s")}<small>${T.CO[S.co[c].style].short}</small></div>`).join("")}</div><div class="o1-s-say" hidden></div>`,skipper);skippable(st);await st.wait(700);
  for(const c of order){const d=st.q(`.o1-s-bid[data-c="${c}"]`),last=c===order[3];await st.wait(last?1100:620);if(last&&x.c>=0)d.classList.add("tense"),await st.wait(300);d.style.setProperty("--h",has(c)?Math.max(.06,x.asks[c]/top):0);d.classList.add("open");st.snd(has(c)?"bid":"vote",{pitch:9-3*order.indexOf(c),pan:(c-1.5)/2});await st.wait(420)}
  const y=st.q(".o1-s-say"),v=x.c,to=S.y+m.years,rest=x.asks.filter((q,c)=>c!==v&&has(c)),near=rest.length?Math.min(...rest):null;let t;
  if(v<0)t="<p>Nobody takes part. The money stays with the state.</p>";
  else{st.q(`.o1-s-bid[data-c="${v}"]`).classList.add("won");st.snd("hammer");
    t=v===0?`<p>The help is yours: <b>${x.help} €</b> for each MWh of fuel until ${to}.</p>${own?near!==null&&near>x.help?`<p class="o1-soft">The next one asked for ${near-x.help} € more.</p>`:"":`<p class="o1-soft">You have no works for fuel yet. Build one to use it.</p>`}`
      :`<p>${name(S,v)} gets <b>${x.help} €</b> for each MWh of fuel until ${to}.</p>${mine===null?`<p class="o1-soft">You took no part.</p>`:mine===x.help?`<p class="o1-soft">You asked for the same. The smaller company gets it.</p>`:`<p class="o1-soft">You asked for ${mine-x.help} € more.</p>`}`;
    if(v===0){await st.wait(350);st.snd("won")}}
  st.top();y.innerHTML=t;y.hidden=false;if(v===0)y.classList.add("good");st.title(w.title,"The tender is over.");st.say(t);st.set(undefined,go("Go on"));st.calm();await st.press();await st.close()}
