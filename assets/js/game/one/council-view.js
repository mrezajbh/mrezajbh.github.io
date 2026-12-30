// One Denmark: the auction with sealed bids and the vote about a law. The rules are in council.js; here stands only what the player sees and touches.
import * as R from "./rules.js";
import * as C from "./council.js";
import * as G from "./game.js";
import {emblem,ic,el,num,plus,pct,still} from "./kit.js";
import * as T from "./cards.js";
import {stage,go,choice,face,name,coin,story,says,spare,save,skipper,skippable} from "./scenes.js";

// ---------- a lot: one bid, in secret; then the four bids turn over from low to high
const nice=x=>{const p=Math.pow(10,Math.floor(Math.log10(Math.max(1e-6,x)))),q=x/p;return(q<1.5?1:q<3.5?2:q<7.5?5:10)*p};
export async function lot(L,ctx){
  const S=ctx.S,w=T.LOTS[L.id],k=T.KINDS[L.k],worth=C.value(S,0,L),purse=spare(S),can=purse>=L.from,cover=S.last.acc[0].cover;
  const low=L.from,high=Math.max(low*1.02,Math.min(purse,Math.max(worth*1.5,low*1.6))),step=nice((high-low)/36);let bid=Math.min(high,Math.max(low,worth*.9)),n=3;
  const at=x=>Math.max(0,Math.min(100,100*(x-low)/(high-low))),off=worth<=high&&worth>=low;
  const reason=cover<1?`<p>You lack power for the hardest evening. This station would help you.</p>`:cover<1.08?"<p>You have just enough power. This station would make you safe.</p>":"<p>You have enough power. This station would earn by selling.</p>";
  const st=stage(ctx,{id:"lot",title:w.name,sub:w.line,pic:L.id,
    body:`<div class="o1-s-facts"><div><b>${num(L.mw)} MW</b><small class="o1-s-k">${ic(L.k,18)}${k.name}</small></div><div><b>${L.y+L.build}</b><small>ready to run</small></div><div><b>${num(L.cost)}</b><small>the usual price</small></div></div>
    <div class="o1-s-block o1-s-worth"><p>Worth about <b class="o1-num">${num(worth)}</b> to you.</p>${reason}</div>
    ${can?`<div class="o1-s-bidbox"><div class="o1-stepper"><button type="button" class="o1-i" data-d="-1" aria-label="Bid less">${ic("minus",22)}</button><output aria-live="polite"></output><button type="button" class="o1-i" data-d="1" aria-label="Bid more">${ic("plus",22)}</button></div>
    <div class="o1-s-slide"><input type="range" min="0" max="100" step="any" aria-label="Your bid">${off?`<i class="o1-s-mark" style="--x:${at(worth)}"><small>worth it</small></i>`:""}</div><div class="o1-s-ends"><small>lowest bid ${num(low,3)}</small><small>${purse<=worth*1.5?`all you can pay ${num(high,3)}`:num(high,3)}</small></div></div>`:`<p class="o1-s-note">The lowest bid is ${num(low,3)}, and you can pay ${num(Math.max(0,purse),3)} at most. You can only watch this time.</p>`}
    <p class="o1-rule">Everybody bids once, in secret. The highest bid pays what it says and gets the place with the station.</p>${story(w)}`,
    foot:can?`<div class="o1-s-two">${go("Do not bid","no","alt")}${go("","bid")}</div>`:go("Watch the others","no")});
  st.snd("open");
  if(can){const out=st.q("output"),r=st.q("input[type=range]"),b=st.q('[data-to="bid"]'),show=()=>{bid=Math.max(low,Math.min(high,bid));out.innerHTML=`<span class="o1-s-coin">${ic("money",24)}${num(bid,n)}</span>`;b.innerHTML=`<span>Seal ${num(bid,n)}</span>`;r.value=at(bid);r.style.setProperty("--v",at(bid)+"%");r.setAttribute("aria-valuetext",num(bid,n)+" million €");out.classList.toggle("over",bid>worth*1.02)};
    r.addEventListener("input",()=>{const x=low+(high-low)*r.value/100,s=Math.round(x/step)*step;bid=r.value<=0?low:r.value>=100?high:s;show();st.snd("bid",{pitch:Math.round(at(bid)/9),gain:.5})});
    for(const x of st.e.querySelectorAll("[data-d]"))x.addEventListener("click",()=>{bid=Math.round(bid/step+ +x.dataset.d)*step;show();st.snd("bid",{pitch:Math.round(at(bid)/9)})});show()}
  const mine=await st.press(false)==="bid"?bid:0,x=G.answerLot(S,L,0,mine);save(ctx);
  // the show: the envelopes lie on the table; the lowest is opened first and every bid climbs as high as it is
  const all=x.bids.filter(b=>b>0),fine=[3,4,5].find(d=>new Set(all.map(b=>num(b,d))).size===new Set(all).size)||5;   // as many digits as it takes to tell the bids apart
  const top=Math.max(...x.bids,1e-9),order=[0,1,2,3].sort((a,b)=>x.bids[a]-x.bids[b]||(a===x.c)-(b===x.c)),third=order.filter(c=>x.bids[c]>0);
  st.title(w.name,"The bids are sealed.");st.e.classList.add("show");
  st.set(`<div class="o1-s-bids" role="group" aria-label="The four bids">${[0,1,2,3].map(c=>`<div class="o1-s-bid" data-c="${c}" style="--c:var(--o1-${S.co[c].style})"><div class="o1-s-env"><span class="f">${emblem(S.co[c],30)}</span><span class="b">${x.bids[c]>0?`<b>${num(x.bids[c],fine)}</b>`:"<small>no bid</small>"}</span></div><div class="o1-s-pole"></div>${face(S.co[c],"s")}<small>${T.CO[S.co[c].style].short}</small></div>`).join("")}</div><div class="o1-s-say" hidden></div>${story(w)}`,skipper);skippable(st);
  await st.wait(700);
  for(const c of order){const d=st.q(`.o1-s-bid[data-c="${c}"]`),b=x.bids[c],last=c===order[3];await st.wait(last?1150:b>0?650:420);if(last&&x.c>=0)d.classList.add("tense");
    d.style.setProperty("--h",Math.max(0,b/top));d.classList.add("open");st.snd(b>0?"bid":"vote",{pitch:Math.max(0,third.indexOf(c))*3,pan:(c-1.5)/2});await st.wait(b>0?520:260)}
  st.top();const y=st.q(".o1-s-say"),v=x.c;let t;
  if(v<0)t="<p>Nobody bids. The place stays empty.</p>";
  else{st.q(`.o1-s-bid[data-c="${v}"]`).classList.add("won");st.snd("hammer");const next=Math.max(0,...x.bids.filter((_,c)=>c!==v));
    t=v===0?`<p>It is yours for <b>${num(x.price,fine)}</b>.</p>${next>0?`<p class="o1-soft">You paid ${num(x.price-next,2)} more than the next bid. The station runs from ${L.y+L.build}.</p>`:`<p class="o1-soft">Nobody else wanted it. The station runs from ${L.y+L.build}.</p>`}`
      :`<p>${name(S,v)} gets it for <b>${num(x.price,fine)}</b>.</p>${mine>0?`<p class="o1-soft">You were ${num(x.price-mine,2)} short.${x.price>worth?" It cost more than it was worth to you.":""}</p>`:says(S,v,"lead")?`<p class="o1-soft">“${says(S,v,"lead")}”</p>`:""}`;
    if(v===0){await st.wait(350);st.snd("won")}}
  y.innerHTML=t;y.hidden=false;if(v===0)y.classList.add("good");st.say(t);st.title(w.name,v===0?"You win the auction.":v<0?"The auction is over.":"The auction is over.");st.set(undefined,go("Go on"));st.calm();await st.press();await st.close()}

// ---------- a law
const LEAN=t=>{const s=Math.abs(t)>C.SELLS;return t>0?s?"Sure of yes":"Leans to yes":s?"Sure of no":"Leans to no"};
// the count as one bar of a hundred votes: yes from the left, no from the right, everybody with colour and emblem
// how the count is made up: what the companies give and what is left for the towns; if speaking moves more votes than the towns have, the other side gets thinner
function parts(B,sides,talk){const x=C.count(B,sides.map(v=>v?1:0),talk),sum=k=>[0,1,2,3].reduce((s,c)=>s+(sides[c]===k?B.votes[c]:0),0),y=sum(1),n=sum(0),no=x.no-(sides[0]===null?B.votes[0]:0);return{ty:Math.max(0,x.yes-y),tn:Math.max(0,no-n),fy:y>x.yes?x.yes/y:1,fn:n>no&&n>0?Math.max(0,no)/n:1}}
function bar(S,B,sides,talk,only){                                   // sides[c]: 1, 0 or null (the player has not chosen yet); only: the parts that have voted already
  const P=parts(B,sides,talk),has=c=>!only||only.includes(c);
  const seg=(c,cls="")=>has(c)&&B.votes[c]>0?`<i class="${cls}" style="width:${(B.votes[c]*(sides[c]===1?P.fy:P.fn)).toFixed(2)}%;background:var(--o1-${S.co[c].style})">${B.votes[c]>=9?emblem(S.co[c],15,"ink"):""}</i>`:"",town=w=>has(4)&&w>.3?`<i class="town" style="width:${w.toFixed(2)}%"></i>`:"",all=k=>[1,2,3].filter(c=>sides[c]===k).map(c=>seg(c)).join("");
  return`<div class="o1-s-count" aria-hidden="true">${town(P.ty)}${all(1)}${sides[0]===1?seg(0,"me"):""}${sides[0]===null&&!only?`<i class="q" style="width:${B.votes[0]}%">?</i>`:'<i class="gap"></i>'}${sides[0]===0?seg(0,"me"):""}${all(0)}${town(P.tn)}<b class="half"></b></div>`}
const two=(y,n)=>{const a=Math.round(y);return[a,100-a]};
// what three of the laws also do in level 2; the numbers come from the rules (mol.js)
const YES2={co2:()=>"A tonne costs 40 €, or 80 € if the companies want it strongly. Works on coke or gas pay too.",coal:()=>"No new coal stations. In 2030 the last ones close, and works may no longer use coke.",
  green:q=>`Ships and planes must take ${pct(q[0][1])} green fuel, and ${pct(q[q.length-1][1])} in ${q[q.length-1][0]}. It sells for about six times the price of oil.`};
export async function law(B,ctx){
  const S=ctx.S,w=S.mol&&YES2[B.id]?{...T.LAWS[B.id],yes:YES2[B.id]((await import("./mol.js")).RULE2.quota)}:T.LAWS[B.id],me=B.votes[0],trust=S.co[0].trust,maxTalk=Math.min(2,Math.floor(trust/C.speech.trust)),bank=spare(S);let side=null,talk=0,paid=[];
  const opt=B.id==="co2"?(()=>{const t=R.copy(S);return C.pass(t,R.copy(B),true)})():1,fx=(()=>{try{return R.effect(S,0,t=>C.LAW[B.id].do(t,opt)).profit}catch{return 0}})(),big=Math.abs(fx)>.004*Math.abs(S.last.acc[0].homes);
  const row=c=>`<div class="o1-s-mp" data-c="${c}">${face(S.co[c])}<div><b>${T.CO[S.co[c].style].name}</b><small></small></div><b class="o1-s-v">${B.votes[c]}</b><span class="o1-s-act"></span></div>`;
  const st=stage(ctx,{id:"law",title:w.name,sub:w.ask,pic:B.id,
    body:`<div class="o1-s-yn" role="group" aria-label="Your vote"><button type="button" class="o1-s-vote yes" data-v="1" aria-pressed="false"><b>${ic("check",20)}Yes</b><small>${w.yes}</small>${big?`<small class="o1-s-for ${fx>0?"o1-up":"o1-down"}">${ic("money",14)}${plus(fx)} a year for you</small>`:""}</button><button type="button" class="o1-s-vote no" data-v="0" aria-pressed="false"><b>${ic("close",20)}No</b><small>${w.no}</small></button></div>
    <div class="o1-s-cnt"></div><div class="o1-s-mps">${[1,2,3].map(row).join("")}<div class="o1-s-mp town" data-c="4">${face("town","",S.y)}<div><b>The towns</b><small></small></div><b class="o1-s-v">${Math.max(0,B.town)}</b><span class="o1-s-act o1-s-talk"><button type="button" class="o1-i" data-t="-1" aria-label="Speak less">${ic("minus",20)}</button><output>0</output><button type="button" class="o1-i" data-t="1" aria-label="Speak in the towns once more">${ic("plus",20)}</button></span></div></div>${story(w)}`,
    foot:go("Choose yes or no","go","wait")});
  st.snd("law");const main=st.q(".main"),cnt=st.q(".o1-s-cnt"),price=c=>C.bribe(S,B,c,side),owe=()=>paid.reduce((s,c)=>s+Math.max(0,price(c)),0),dir=()=>side===null?0:side?talk:-talk;
  const sides=()=>[side,...[1,2,3].map(c=>paid.includes(c)&&side!==null?side:B.think[c]>0?1:0)];
  const draw=()=>{const s=sides(),x=C.count(B,s.map(v=>v===null?0:v),dir()),yo=side===null?x.yes:x.yes,no=side===null?x.no-me:x.no,[a,b]=side===null?[Math.round(yo),Math.round(no)]:two(x.yes,x.no);let t;
    if(side===null)t=yo<=50&&no<=50?`<p>Your <b>${me} votes</b> decide.</p>`:yo>50?"<p>Yes wins without you.</p>":"<p>No wins without you.</p>";
    else t=x.pass?`<p>So far the law <b>passes</b>.</p>`:`<p>So far the law <b>fails</b>.</p>`;
    cnt.innerHTML=`<div class="o1-s-ends big"><b class="y">${ic("check",16)}${a} yes</b>${t}<b class="n">${b} no${ic("close",16)}</b></div>${bar(S,B,s,dir())}`;cnt.className="o1-s-cnt "+(side===null?"":(x.pass?1:0)===side?"good":"bad");
    for(const c of [1,2,3]){const d=st.q(`.o1-s-mp[data-c="${c}"]`),p=side===null?null:price(c),on=paid.includes(c);d.dataset.s=s[c];d.querySelector("small").textContent=on?side?"Will vote yes for you":"Will vote no for you":LEAN(B.think[c]);
      const poor=p>0&&!on&&p+owe()>bank;d.querySelector(".o1-s-act").innerHTML=p===null?"":p===0?`<span class="o1-s-with">${ic("check",20)}<small>with you</small></span>`:p<0?`<span class="o1-s-with no">${ic("lock",18)}<small>not for sale</small></span>`:`<button type="button" class="o1-s-ask" data-b="${c}" aria-pressed="${on}"${poor?" disabled":""}><span>${on?"Asked":"Ask"}</span> ${coin(p)}<span class="vh"> million € for the vote of ${T.CO[S.co[c].style].name}</span></button>`}
    const tw=st.q(".o1-s-mp.town"),[ty]=two(100*(B.town*(1+B.lean)/2)/(B.town||1));tw.querySelector("small").innerHTML=talk?`${talk*C.speech.trust} trust moves ${talk*C.speech.votes} votes`:side===null||B.town<1?"Homes without a company":"Speak: 10 trust for 6 votes";tw.querySelector("output").textContent=talk+"×";tw.classList.toggle("off",side===null);
    const m=tw.querySelector('[data-t="-1"]'),p=tw.querySelector('[data-t="1"]');m.disabled=side===null||!talk;p.disabled=side===null||talk>=maxTalk||B.town<1;
    main.disabled=side===null;const o=owe(),z=talk*C.speech.trust;main.innerHTML=side===null?"Choose yes or no":`<span>${side?"Vote yes":"Vote no"}${o||z?`<small>${o&&z?`for ${num(o)} million € and ${z} trust`:o?`for ${num(o)} million €`:`for ${z} trust`}</small>`:""}</span>`};
  choice(st,".o1-s-vote",v=>{side=+v;paid=paid.filter(c=>price(c)>0);draw()});draw();
  const act=v=>{const b=v.target.closest("[data-b]"),t=v.target.closest("[data-t]");if(b&&!b.disabled){const c=+b.dataset.b;paid=paid.includes(c)?paid.filter(x=>x!==c):[...paid,c];st.snd("coin");draw();st.q(`[data-b="${c}"]`)?.focus({preventScroll:true})}if(t&&!t.disabled){talk=Math.max(0,Math.min(maxTalk,talk+ +t.dataset.t));st.snd("tap");draw()}};
  st.e.addEventListener("click",act);await st.press(false);st.e.removeEventListener("click",act);
  const r=G.answerLaw(S,B,0,!!side,dir(),paid);save(ctx);
  // the show: one vote after the other; the one that decides comes last
  const win=r.pass?1:0,part=c=>c===4?B.town:B.votes[c],rest=[1,2,3].sort((a,b)=>part(a)-part(b)),winners=rest.filter(c=>r.sides[c]===win),lastOne=winners.length?winners[winners.length-1]:rest[2],middle=rest.filter(c=>c!==lastOne);
  middle.sort((a,b)=>(r.sides[a]===win)-(r.sides[b]===win));const order=[0,...middle.slice(0,1),4,...middle.slice(1),lastOne],seen=[];
  st.e.classList.add("show");st.up();st.title(w.name,w.ask);st.q(".o1-s-yn").remove();st.q(".o1-s-mps").prepend(el(`<div class="o1-s-mp" data-c="0">${face(S.co[0])}<div><b>You</b><small></small></div><b class="o1-s-v">${me}</b><span class="o1-s-act"></span></div>`));
  for(const d of st.e.querySelectorAll(".o1-s-mp")){delete d.dataset.s;d.querySelector("small").textContent="";d.querySelector(".o1-s-act").innerHTML='<span class="o1-s-paddle"></span>';d.classList.remove("off")}
  const Q=parts(B,r.sides,dir()),tally=()=>{let y=0,n=0;for(const c of seen)if(c===4){y+=Q.ty;n+=Q.tn}else r.sides[c]?y+=B.votes[c]*Q.fy:n+=B.votes[c]*Q.fn;return[y,n]};
  const paint=()=>{const[y,n]=tally(),done=seen.length===5,[a,b]=done?two(r.yes,r.no):[Math.round(y),Math.round(n)];cnt.className="o1-s-cnt";cnt.innerHTML=`<div class="o1-s-ends big"><b class="y">${ic("check",16)}${a} yes</b><b class="n">${b} no${ic("close",16)}</b></div>${bar(S,B,r.sides,dir(),seen)}`};
  paint();st.set(undefined,skipper);skippable(st);await st.wait(650);
  for(const c of order){const d=st.q(`.o1-s-mp[data-c="${c}"]`);if(c!==4||B.town>0){await st.wait(c===lastOne?1300:620);d.classList.add("now");if(c===lastOne)await st.wait(300)}seen.push(c);const p=d.querySelector(".o1-s-paddle");
    if(c===4){const y=Math.round(Math.min(B.town,Q.ty));p.innerHTML=`<small>${y} yes, ${B.town-y} no</small>`;p.className="o1-s-paddle both"}else{const y=r.sides[c]===1;p.innerHTML=`${ic(y?"check":"close",22)}<b>${y?"Yes":"No"}</b>`;p.className="o1-s-paddle "+(y?"yes":"no")}
    d.classList.add("done");paint();if(c!==4||B.town>0)st.snd("vote",{pitch:seen.length*2,pan:(c-1.5)/2.5});await st.wait(260);d.classList.remove("now")}
  await st.wait(350);st.snd("hammer");st.top();
  // who decided: whose change of mind would have turned the result
  const gap=Math.abs(r.yes-r.no),flip=c=>r.sides[c]===win&&2*B.votes[c]>gap,mineWon=side===win,[y,n]=two(r.yes,r.no),before=C.count(B,r.sides,0).pass!==r.pass,sold=paid.find(c=>flip(c)),giant=[1,2,3].filter(flip).sort((a,b)=>B.votes[b]-B.votes[a])[0];
  const why=before?"<p>Your words in the towns decided it.</p>":sold!==undefined?`<p>${name(S,sold)} voted with you, and that decided it.</p>`:mineWon&&flip(0)?`<p>Your ${me} votes decided it.</p>`:giant!==undefined&&!mineWon?`<p>${name(S,giant)} decided it with ${B.votes[giant]} votes.</p>`:mineWon?"<p>You voted with the majority.</p>":"<p>Your votes were not enough.</p>";
  const now=B.id==="co2"&&r.pass?`<p>Each tonne of CO2 costs <b>${S.law.co2} €</b> from now on.</p>`:B.id==="coal"&&r.pass?(()=>{const q=S.plants.filter(p=>p.c===0&&p.k==="co").length;return q===1?`<p>Your coal station closes in <b>${S.law.coal}</b>.</p>`:q?`<p>Your ${q} coal stations close in <b>${S.law.coal}</b>.</p>`:`<p>The last coal station closes in <b>${S.law.coal}</b>. You have none.</p>`})()+(S.mol&&S.plants.some(p=>p.c===0&&p.src==="coke")?"<p>Your works on coke need another source of hydrogen by then.</p>":""):`<p>${r.pass?w.yes:w.no}</p>`;
  st.title(r.pass?`The law passes, ${y} to ${n}`:`The law fails, ${n} to ${y}`,w.name);
  for(const c of [1,2,3]){const t=says(S,c,r.sides[c]===win?"won":"lost"),p=st.q(`.o1-s-mp[data-c="${c}"] small`);if(t)p.textContent=`“${t}”`}
  const box=el(`<div class="o1-s-say ${mineWon?"good":"plain"}">${why}<div class="o1-soft">${now}</div></div>`);st.q(".o1-s-cnt").after(box);st.q(".o1-s-cnt").classList.add(r.pass?"pass":"fail");st.up();st.say(st.h2.textContent+". "+box.textContent);if(mineWon){await st.wait(300);st.snd("won")}else{await st.wait(300);st.snd("lost")}
  st.set(undefined,go("Go on"));st.calm();await st.press();await st.close()}
