import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the auction with sealed bids and the vote about a law. The rules are in council.js; here stands only what the player sees and touches.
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
  const reason=cover<1?`<p>Du mangler strøm til den hårdeste aften. Dette værk ville hjælpe dig.</p>`:cover<1.08?"<p>Du har lige strøm nok. Dette værk ville give dig sikkerhed.</p>":"<p>Du har strøm nok. Dette værk ville tjene penge på salg.</p>";
  const st=stage(ctx,{id:"lot",title:w.name,sub:w.line,pic:L.id,
    body:`<div class="o1-s-facts"><div><b>${$D(num(L.mw))} MW</b><small class="o1-s-k">${$D(ic(L.k,18))}${$D(k.name)}</small></div><div><b>${$D(L.y+L.build)}</b><small>klar til drift</small></div><div><b>${$D(num(L.cost))}</b><small>normal pris</small></div></div>
    <div class="o1-s-block o1-s-worth"><p>Cirka <b class="o1-num">${$D(num(worth))}</b> værd for dig.</p>${$D(reason)}</div>
    ${can?`<div class="o1-s-bidbox"><div class="o1-stepper"><button type="button" class="o1-i" data-d="-1" aria-label="Byd mindre">${$D(ic("minus",22))}</button><output aria-live="polite"></output><button type="button" class="o1-i" data-d="1" aria-label="Byd mere">${$D(ic("plus",22))}</button></div>
    <div class="o1-s-slide"><input type="range" min="0" max="100" step="any" aria-label="Dit bud">${off?`<i class="o1-s-mark" style="--x:${at(worth)}"><small>værdien</small></i>`:""}</div><div class="o1-s-ends"><small>laveste bud ${$D(num(low,3))}</small><small>${purse<=worth*1.5?`du kan højst betale ${$D(num(high,3))}`:$D(num(high,3))}</small></div></div>`:`<p class="o1-s-note">Det laveste bud er ${$D(num(low,3))}, og du kan højst betale ${$D(num(Math.max(0,purse),3))}. Denne gang kan du kun se på.</p>`}
    <p class="o1-rule">Alle byder én gang, i hemmelighed. Den højestbydende betaler sit bud og får pladsen med værket.</p>${$D(story(w))}`,
    foot:can?`<div class="o1-s-two">${$D(go("Byd ikke","no","alt"))}${$D(go("","bid"))}</div>`:go("Se de andre byde","no")});
  st.snd("open");
  if(can){const out=st.q("output"),r=st.q("input[type=range]"),b=st.q('[data-to="bid"]'),show=()=>{bid=Math.max(low,Math.min(high,bid));out.innerHTML=$Z(`<span class="o1-s-coin">${$D(ic("money",24))}${$D(num(bid,n))}</span>`);b.innerHTML=$Z(`<span>Byd ${$D(num(bid,n))}</span>`);r.value=at(bid);r.style.setProperty("--v",at(bid)+"%");r.setAttribute("aria-valuetext",$Z(`${$D(num(bid,n))} mio. €`));out.classList.toggle("over",bid>worth*1.02)};
    r.addEventListener("input",()=>{const x=low+(high-low)*r.value/100,s=Math.round(x/step)*step;bid=r.value<=0?low:r.value>=100?high:s;show();st.snd("bid",{pitch:Math.round(at(bid)/9),gain:.5})});
    for(const x of st.e.querySelectorAll("[data-d]"))x.addEventListener("click",()=>{bid=Math.round(bid/step+ +x.dataset.d)*step;show();st.snd("bid",{pitch:Math.round(at(bid)/9)})});show()}
  const mine=await st.press(false)==="bid"?bid:0,x=G.answerLot(S,L,0,mine);save(ctx);
  // the show: the envelopes lie on the table; the lowest is opened first and every bid climbs as high as it is
  const all=x.bids.filter(b=>b>0),fine=[3,4,5].find(d=>new Set(all.map(b=>num(b,d))).size===new Set(all).size)||5;   // as many digits as it takes to tell the bids apart
  const top=Math.max(...x.bids,1e-9),order=[0,1,2,3].sort((a,b)=>x.bids[a]-x.bids[b]||(a===x.c)-(b===x.c)),third=order.filter(c=>x.bids[c]>0);
  st.title(w.name,"Buddene er forseglet.");st.e.classList.add("show");
  st.set(`<div class="o1-s-bids" role="group" aria-label="De fire bud">${[0,1,2,3].map(c=>`<div class="o1-s-bid" data-c="${c}" style="--c:var(--o1-${S.co[c].style})"><div class="o1-s-env"><span class="f">${$D(emblem(S.co[c],30))}</span><span class="b">${x.bids[c]>0?`<b>${$D(num(x.bids[c],fine))}</b>`:"<small>intet bud</small>"}</span></div><div class="o1-s-pole"></div>${$D(face(S.co[c],"s"))}<small>${$D(T.CO[S.co[c].style].short)}</small></div>`).join("")}</div><div class="o1-s-say" hidden></div>${$D(story(w))}`,skipper);skippable(st);
  await st.wait(700);
  for(const c of order){const d=st.q(`.o1-s-bid[data-c="${c}"]`),b=x.bids[c],last=c===order[3];await st.wait(last?1150:b>0?650:420);if(last&&x.c>=0)d.classList.add("tense");
    d.style.setProperty("--h",Math.max(0,b/top));d.classList.add("open");st.snd(b>0?"bid":"vote",{pitch:Math.max(0,third.indexOf(c))*3,pan:(c-1.5)/2});await st.wait(b>0?520:260)}
  st.top();const y=st.q(".o1-s-say"),v=x.c;let t;
  if(v<0)t="<p>Ingen byder. Pladsen forbliver tom.</p>";
  else{st.q(`.o1-s-bid[data-c="${v}"]`).classList.add("won");st.snd("hammer");const next=Math.max(0,...x.bids.filter((_,c)=>c!==v));
    t=v===0?`<p>Den er din for <b>${$D(num(x.price,fine))}</b>.</p>${next>0?`<p class="o1-soft">Du betalte ${$D(num(x.price-next,2))} mere end det næsthøjeste bud. Værket kører fra ${$D(L.y+L.build)}.</p>`:`<p class="o1-soft">Ingen andre ville have den. Værket kører fra ${$D(L.y+L.build)}.</p>`}`
      :`<p>${$D(name(S,v))} får den for <b>${$D(num(x.price,fine))}</b>.</p>${mine>0?`<p class="o1-soft">Du manglede ${$D(num(x.price-mine,2))}.${x.price>worth?" Den kostede mere, end den var værd for dig.":""}</p>`:(says(S,v,"lead")?`<p class="o1-soft">“${$D(says(S,v,"lead"))}”</p>`:"")}`;
    if(v===0){await st.wait(350);st.snd("won")}}
  y.innerHTML=$Z($D(t));y.hidden=false;if(v===0)y.classList.add("good");st.say(t);st.title(w.name,v===0?"Du vinder auktionen.":v<0?"Auktionen er slut.":"Auktionen er slut.");st.set(undefined,go("Fortsæt"));st.calm();await st.press();await st.close()}

// ---------- a law
const LEAN=t=>{const s=Math.abs(t)>C.SELLS;return t>0?s?"Et sikkert ja":"Hælder til ja":s?"Et sikkert nej":"Hælder til nej"};
// the count as one bar of a hundred votes: yes from the left, no from the right, everybody with colour and emblem
// how the count is made up: what the companies give and what is left for the towns; if speaking moves more votes than the towns have, the other side gets thinner
function parts(B,sides,talk){const x=C.count(B,sides.map(v=>v?1:0),talk),sum=k=>[0,1,2,3].reduce((s,c)=>s+(sides[c]===k?B.votes[c]:0),0),y=sum(1),n=sum(0),no=x.no-(sides[0]===null?B.votes[0]:0);return{ty:Math.max(0,x.yes-y),tn:Math.max(0,no-n),fy:y>x.yes?x.yes/y:1,fn:n>no&&n>0?Math.max(0,no)/n:1}}
function bar(S,B,sides,talk,only){                                   // sides[c]: 1, 0 or null (the player has not chosen yet); only: the parts that have voted already
  const P=parts(B,sides,talk),has=c=>!only||only.includes(c);
  const seg=(c,cls="")=>has(c)&&B.votes[c]>0?`<i class="${cls}" style="width:${(B.votes[c]*(sides[c]===1?P.fy:P.fn)).toFixed(2)}%;background:var(--o1-${S.co[c].style})">${B.votes[c]>=9?$D(emblem(S.co[c],15,"ink")):""}</i>`:"",town=w=>has(4)&&w>.3?`<i class="town" style="width:${w.toFixed(2)}%"></i>`:"",all=k=>[1,2,3].filter(c=>sides[c]===k).map(c=>seg(c)).join("");
  return`<div class="o1-s-count" aria-hidden="true">${$D(town(P.ty))}${$D(all(1))}${sides[0]===1?$D(seg(0,"me")):""}${sides[0]===null&&!only?`<i class="q" style="width:${B.votes[0]}%">?</i>`:'<i class="gap"></i>'}${sides[0]===0?$D(seg(0,"me")):""}${$D(all(0))}${$D(town(P.tn))}<b class="half"></b></div>`}
const two=(y,n)=>{const a=Math.round(y);return[a,100-a]};
// what three of the laws also do in level 2; the numbers come from the rules (mol.js)
const YES2={co2:()=>"Et ton koster 40 €, eller 80 €, hvis selskaberne går stærkt ind for det. Fabrikker, der kører på koks eller gas, betaler også.",coal:()=>"Ingen nye kulkraftværker. I 2030 lukker de sidste, og fabrikker må ikke længere bruge koks.",
  green:q=>`Skibe og fly skal bruge ${$D(pct(q[0][1]))} grønt brændstof, og ${$D(pct(q[q.length-1][1]))} i ${$D(q[q.length-1][0])}. Det sælges til omkring seks gange olieprisen.`};
export async function law(B,ctx){
  const S=ctx.S,w=S.mol&&YES2[B.id]?{...T.LAWS[B.id],yes:YES2[B.id]((await import("./mol.js")).RULE2.quota)}:T.LAWS[B.id],me=B.votes[0],trust=S.co[0].trust,maxTalk=Math.min(2,Math.floor(trust/C.speech.trust)),bank=spare(S);let side=null,talk=0,paid=[];
  const opt=B.id==="co2"?(()=>{const t=R.copy(S);return C.pass(t,R.copy(B),true)})():1,fx=(()=>{try{return R.effect(S,0,t=>C.LAW[B.id].do(t,opt)).profit}catch{return 0}})(),big=Math.abs(fx)>.004*Math.abs(S.last.acc[0].homes);
  const row=c=>`<div class="o1-s-mp" data-c="${c}">${$D(face(S.co[c]))}<div><b>${$D(T.CO[S.co[c].style].name)}</b><small></small></div><b class="o1-s-v">${$D(B.votes[c])}</b><span class="o1-s-act"></span></div>`;
  const st=stage(ctx,{id:"law",title:w.name,sub:w.ask,pic:B.id,
    body:`<div class="o1-s-yn" role="group" aria-label="Din stemme"><button type="button" class="o1-s-vote yes" data-v="1" aria-pressed="false"><b>${$D(ic("check",20))}Ja</b><small>${$D(w.yes)}</small>${big?`<small class="o1-s-for ${fx>0?"o1-up":"o1-down"}">${$D(ic("money",14))}${$D(plus(fx))} om året for dig</small>`:""}</button><button type="button" class="o1-s-vote no" data-v="0" aria-pressed="false"><b>${$D(ic("close",20))}Nej</b><small>${$D(w.no)}</small></button></div>
    <div class="o1-s-cnt"></div><div class="o1-s-mps">${[1,2,3].map(row).join("")}<div class="o1-s-mp town" data-c="4">${$D(face("town","",S.y))}<div><b>Byerne</b><small></small></div><b class="o1-s-v">${$D(Math.max(0,B.town))}</b><span class="o1-s-act o1-s-talk"><button type="button" class="o1-i" data-t="-1" aria-label="Hold færre taler">${$D(ic("minus",20))}</button><output>0</output><button type="button" class="o1-i" data-t="1" aria-label="Hold tale i byerne en gang til">${$D(ic("plus",20))}</button></span></div></div>${$D(story(w))}`,
    foot:go("Vælg ja eller nej","go","wait")});
  st.snd("law");const main=st.q(".main"),cnt=st.q(".o1-s-cnt"),price=c=>C.bribe(S,B,c,side),owe=()=>paid.reduce((s,c)=>s+Math.max(0,price(c)),0),dir=()=>side===null?0:side?talk:-talk;
  const sides=()=>[side,...[1,2,3].map(c=>paid.includes(c)&&side!==null?side:B.think[c]>0?1:0)];
  const draw=()=>{const s=sides(),x=C.count(B,s.map(v=>v===null?0:v),dir()),yo=side===null?x.yes:x.yes,no=side===null?x.no-me:x.no,[a,b]=side===null?[Math.round(yo),Math.round(no)]:two(x.yes,x.no);let t;
    if(side===null)t=yo<=50&&no<=50?`<p><b>${$P(me,"Din ene stemme|Dine # stemmer")}</b> afgør det.</p>`:yo>50?"<p>Ja vinder uden dig.</p>":"<p>Nej vinder uden dig.</p>";
    else t=x.pass?`<p>Lige nu bliver loven <b>vedtaget</b>.</p>`:`<p>Lige nu bliver loven <b>forkastet</b>.</p>`;
    cnt.innerHTML=$Z(`<div class="o1-s-ends big"><b class="y">${$D(ic("check",16))}${$D(a)} ja</b>${$D(t)}<b class="n">${$D(b)} nej${$D(ic("close",16))}</b></div>${$D(bar(S,B,s,dir()))}`);cnt.className="o1-s-cnt "+(side===null?"":(x.pass?1:0)===side?"good":"bad");
    for(const c of [1,2,3]){const d=st.q(`.o1-s-mp[data-c="${c}"]`),p=side===null?null:price(c),on=paid.includes(c);d.dataset.s=s[c];d.querySelector("small").textContent=$Z(on?(side?"Stemmer ja for din skyld":"Stemmer nej for din skyld"):$D(LEAN(B.think[c])));
      const poor=p>0&&!on&&p+owe()>bank;d.querySelector(".o1-s-act").innerHTML=$Z($D(p===null?"":p===0?`<span class="o1-s-with">${$D(ic("check",20))}<small>med dig</small></span>`:p<0?`<span class="o1-s-with no">${$D(ic("lock",18))}<small>ikke til salg</small></span>`:`<button type="button" class="o1-s-ask" data-b="${c}" aria-pressed="${on}"${poor?" disabled":""}><span>${on?"Spurgt":"Spørg"}</span> ${$D(coin(p))}<span class="vh"> mio. € for stemmen fra ${$D(T.CO[S.co[c].style].name)}</span></button>`))}
    const tw=st.q(".o1-s-mp.town"),[ty]=two(100*(B.town*(1+B.lean)/2)/(B.town||1));tw.querySelector("small").innerHTML=$Z($D(talk?`${$D(talk*C.speech.trust)} tillid flytter ${$D(talk*C.speech.votes)} stemmer`:side===null||B.town<1?"Husstande uden selskab":"Hold tale: 10 tillid for 6 stemmer"));tw.querySelector("output").textContent=$Z(`${$D(talk)}×`);tw.classList.toggle("off",side===null);
    const m=tw.querySelector('[data-t="-1"]'),p=tw.querySelector('[data-t="1"]');m.disabled=side===null||!talk;p.disabled=side===null||talk>=maxTalk||B.town<1;
    main.disabled=side===null;const o=owe(),z=talk*C.speech.trust;main.innerHTML=$Z($D(side===null?"Vælg ja eller nej":`<span>${side?"Stem ja":"Stem nej"}${o||z?`<small>${o&&z?`for ${$D(num(o))} mio. € og ${$D(z)} tillid`:(o?`for ${$D(num(o))} mio. €`:`for ${$D(z)} tillid`)}</small>`:""}</span>`))};
  choice(st,".o1-s-vote",v=>{side=+v;paid=paid.filter(c=>price(c)>0);draw()});draw();
  const act=v=>{const b=v.target.closest("[data-b]"),t=v.target.closest("[data-t]");if(b&&!b.disabled){const c=+b.dataset.b;paid=paid.includes(c)?paid.filter(x=>x!==c):[...paid,c];st.snd("coin");draw();st.q(`[data-b="${c}"]`)?.focus({preventScroll:true})}if(t&&!t.disabled){talk=Math.max(0,Math.min(maxTalk,talk+ +t.dataset.t));st.snd("tap");draw()}};
  st.e.addEventListener("click",act);await st.press(false);st.e.removeEventListener("click",act);
  const r=G.answerLaw(S,B,0,!!side,dir(),paid);save(ctx);
  // the show: one vote after the other; the one that decides comes last
  const win=r.pass?1:0,part=c=>c===4?B.town:B.votes[c],rest=[1,2,3].sort((a,b)=>part(a)-part(b)),winners=rest.filter(c=>r.sides[c]===win),lastOne=winners.length?winners[winners.length-1]:rest[2],middle=rest.filter(c=>c!==lastOne);
  middle.sort((a,b)=>(r.sides[a]===win)-(r.sides[b]===win));const order=[0,...middle.slice(0,1),4,...middle.slice(1),lastOne],seen=[];
  st.e.classList.add("show");st.up();st.title(w.name,w.ask);st.q(".o1-s-yn").remove();st.q(".o1-s-mps").prepend(el(`<div class="o1-s-mp" data-c="0">${$D(face(S.co[0]))}<div><b>Du</b><small></small></div><b class="o1-s-v">${$D(me)}</b><span class="o1-s-act"></span></div>`));
  for(const d of st.e.querySelectorAll(".o1-s-mp")){delete d.dataset.s;d.querySelector("small").textContent="";d.querySelector(".o1-s-act").innerHTML='<span class="o1-s-paddle"></span>';d.classList.remove("off")}
  const Q=parts(B,r.sides,dir()),tally=()=>{let y=0,n=0;for(const c of seen)if(c===4){y+=Q.ty;n+=Q.tn}else r.sides[c]?y+=B.votes[c]*Q.fy:n+=B.votes[c]*Q.fn;return[y,n]};
  const paint=()=>{const[y,n]=tally(),done=seen.length===5,[a,b]=done?two(r.yes,r.no):[Math.round(y),Math.round(n)];cnt.className="o1-s-cnt";cnt.innerHTML=$Z(`<div class="o1-s-ends big"><b class="y">${$D(ic("check",16))}${$D(a)} ja</b><b class="n">${$D(b)} nej${$D(ic("close",16))}</b></div>${$D(bar(S,B,r.sides,dir(),seen))}`)};
  paint();st.set(undefined,skipper);skippable(st);await st.wait(650);
  for(const c of order){const d=st.q(`.o1-s-mp[data-c="${c}"]`);if(c!==4||B.town>0){await st.wait(c===lastOne?1300:620);d.classList.add("now");if(c===lastOne)await st.wait(300)}seen.push(c);const p=d.querySelector(".o1-s-paddle");
    if(c===4){const y=Math.round(Math.min(B.town,Q.ty));p.innerHTML=$Z(`<small>${$D(y)} ja, ${$D(B.town-y)} nej</small>`);p.className="o1-s-paddle both"}else{const y=r.sides[c]===1;p.innerHTML=$Z(`${$D(ic(y?"check":"close",22))}<b>${y?"Ja":"Nej"}</b>`);p.className="o1-s-paddle "+(y?"yes":"no")}
    d.classList.add("done");paint();if(c!==4||B.town>0)st.snd("vote",{pitch:seen.length*2,pan:(c-1.5)/2.5});await st.wait(260);d.classList.remove("now")}
  await st.wait(350);st.snd("hammer");st.top();
  // who decided: whose change of mind would have turned the result
  const gap=Math.abs(r.yes-r.no),flip=c=>r.sides[c]===win&&2*B.votes[c]>gap,mineWon=side===win,[y,n]=two(r.yes,r.no),before=C.count(B,r.sides,0).pass!==r.pass,sold=paid.find(c=>flip(c)),giant=[1,2,3].filter(flip).sort((a,b)=>B.votes[b]-B.votes[a])[0];
  const why=before?"<p>Dine ord i byerne afgjorde sagen.</p>":sold!==undefined?`<p>${$D(name(S,sold))} stemte med dig, og det afgjorde sagen.</p>`:mineWon&&flip(0)?`<p>${$P(me,"Din ene stemme|Dine # stemmer")} afgjorde sagen.</p>`:giant!==undefined&&!mineWon?`<p>${$D(name(S,giant))} afgjorde sagen med ${$P(B.votes[giant],"# stemme|# stemmer")}.</p>`:mineWon?"<p>Du stemte med flertallet.</p>":"<p>Dine stemmer var ikke nok.</p>";
  const now=B.id==="co2"&&r.pass?`<p>Hvert ton CO2 koster <b>${$D(S.law.co2)} €</b> fra nu af.</p>`:B.id==="coal"&&r.pass?(()=>{const q=S.plants.filter(p=>p.c===0&&p.k==="co").length;return q===1?`<p>Dit kulkraftværk lukker i <b>${$D(S.law.coal)}</b>.</p>`:q?`<p>Dine ${$D(q)} kulkraftværker lukker i <b>${$D(S.law.coal)}</b>.</p>`:`<p>Det sidste kulkraftværk lukker i <b>${$D(S.law.coal)}</b>. Du har ingen.</p>`})()+(S.mol&&S.plants.some(p=>p.c===0&&p.src==="coke")?"<p>Dine fabrikker, der kører på koks, skal have en anden brintkilde inden da.</p>":""):`<p>${r.pass?$D(w.yes):$D(w.no)}</p>`;
  st.title(r.pass?`Loven er vedtaget, ${$D(y)} mod ${$D(n)}`:`Loven er forkastet, ${$D(n)} mod ${$D(y)}`,w.name);
  for(const c of [1,2,3]){const t=says(S,c,r.sides[c]===win?"won":"lost"),p=st.q(`.o1-s-mp[data-c="${c}"] small`);if(t)p.textContent=$Z(`“${$D(t)}”`)}
  const box=el(`<div class="o1-s-say ${mineWon?"good":"plain"}">${$D(why)}<div class="o1-soft">${$D(now)}</div></div>`);st.q(".o1-s-cnt").after(box);st.q(".o1-s-cnt").classList.add(r.pass?"pass":"fail");st.up();st.say(st.h2.textContent+". "+box.textContent);if(mineWon){await st.wait(300);st.snd("won")}else{await st.wait(300);st.snd("lost")}
  st.set(undefined,go("Fortsæt"));st.calm();await st.press();await st.close()}
/* made by a program from /assets/js/game/one/council-view.js, sha256 6f049a72e2e00a80 */
