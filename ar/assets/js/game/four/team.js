import{$D,$P}from"../../i18n.js";// The main game: the habits of your team. Here the player says how the team thinks whenever it leads the company or sends its idle crews: 17 habits (habits.js), each in five steps. Before the team plays so in the running game,
// the computer can try it in whole games in the background (trial.js), against rivals of the same strength. When a whole game is over, what the player did stands beside what 4,000 games of the computer found
// (assets/data/main-game-habits.json, tools/game/four-learn.mjs). The module arrives when one of its windows opens for the first time.
import {ic} from "../icons.js";
import {K} from "./market.js";
import {HABITS,USUAL,did,usual} from "./habits.js";
import {crew} from "./trial.js";
import {token,pic,deg} from "./hud.js";

const MANY=12,KEEP=6,id=HABITS.map(h=>h[0]),num=x=>x>=100?String(Math.round(x/10)*10):x>=10?String(Math.round(x)):x.toFixed(Math.abs(x)<1?2:1).replace(/\.0+$/,"").replace("-","−");
/** What each habit is called, a picture of it, and what its number at the end of a game counts. */
export const HABIT={offices:["المكاتب",{k:"join"},"في النهاية"],campaigns:["الحملات",{k:"woo"},"في اللعبة كلها"],districts:["المساكن والمدارس والحدائق",{k:"dist",v:0},"في اللعبة كلها"],ways:["التدفئة والعمل والتنقّل",{k:"h",v:4},"تغييرات في اللعبة كلها"],stations:["محطات الكهرباء",{k:"n",v:K.gasst},"غيغاواط مبنية"],
  wind:["توربينات الرياح",{k:"n",v:K.wind},"غيغاواط مبنية"],sun:["الخلايا الشمسية",{k:"n",v:K.sun},"غيغاواط مبنية"],coal:["الفحم",{k:"n",v:K.coal},"غيغاواط مبنية"],oilgas:["النفط والغاز",{k:"n",v:K.oilst},"غيغاواط مبنية"],atom:["المفاعلات",{k:"n",v:K.nuclear},"غيغاواط مبنية"],bio:["الماء والخشب والغاز الحيوي",{k:"n",v:K.biogas},"غيغاواط مبنية"],battery:["البطاريات",{k:"n",v:K.battery},"غيغاواط مبنية"],
  molecules:["الهيدروجين والأمونيا والوقود",{k:"n",v:K.electro},"منشآت مبنية"],catch:["احتجاز CO₂",{k:"n",v:K.forest},"منشآت وغابات وأراضٍ رطبة"],green:["الحرص على خفض CO₂","co2","طن في السنة لكل شخص في 2050"],credit:["الدَّين","money","سنوات تحت الصفر"],price:["السعر","homes","درجات عن السعر المعتاد"]};
const GROUP=[["ما تفعله الفرق أولًا",["offices","campaigns","districts","ways","stations"]],["أي محطات ومنشآت",["wind","sun","coal","oilgas","atom","bio","battery","molecules","catch"]],["كيف تفكّر الشركة",["green","credit","price"]]];
const STEP=["قليل جدًا","قليل","كالمعتاد","كثير","كثير جدًا"],STEPS={credit:["ثلث ما يقرضه البنك","نصف ما يقرضه البنك","ثلثا ما يقرضه البنك","كالمعتاد","كل ما يقرضه البنك تقريبًا"],price:["منخفض جدًا","منخفض","كالمعتاد","مرتفع","مرتفع جدًا"]},word=(k,s)=>(STEPS[k]||STEP)[s];
/** Where the true part of games won most likely lies (95%), after w of n games: two wins and two losses are added (Agresti and Coull 1998, The American Statistician 52, 119-126). */
export const between=(w,n)=>{const p=(w+2)/(n+4),m=1.96*Math.sqrt(p*(1-p)/(n+4));return[Math.max(0,p-m),Math.min(1,p+m)]};
/** What the experiment says about a habit: +1 much of it won more often, −1 little did; and the same for a cooler Denmark when all four companies have it. 0: nothing that stands out from chance. */
export const says=h=>{const[a,b]=h.you.first,[c,d]=h.four.deg;return[Math.abs(a)>Math.max(b,.03)?Math.sign(a):0,Math.abs(c)>Math.max(d,.03)?-Math.sign(c):0]};
/** Five columns for the five groups of an experiment: height is how often the company came first, below it what the companies did. me: the group that is nearest to the player. */
export const columns=(h,me=-1)=>`<div class="hb-c" role="img" aria-label="${h.first.map(([p],i)=>`${num(h.did[i])}: ${Math.round(100*p)}%`).join(", ")}">${h.first.map(([p],i)=>`<span${i===me?' class="me"':""}><b>${$D(Math.round(100*p))}</b><i style="--h:${(100*p).toFixed(1)}"></i><em>${$D(num(h.did[i]))}</em></span>`).join("")}</div>`;

export function createTeam(X){
  let D=null,stop=null,box=null,seen="";const get=()=>X.habits.get(),S=get()||{h:USUAL.slice(),tries:[]},keep=()=>X.habits.set({h:S.h,tries:S.tries});
  const load=()=>D?Promise.resolve(D):fetch(X.up+"assets/data/main-game-habits.json").then(r=>{if(!r.ok)throw new Error("data");return r.json()}).then(d=>D=d);
  const level=()=>X.L.Z.level,code=()=>S.h.join(""),mine=()=>S.tries.find(t=>t.h===code()&&t.l===level()),won=t=>t.r.filter(x=>x[0]===0).length,own=()=>S.tries.filter(t=>!usual([...t.h].map(Number))).length,open=()=>own()>=3;
  const RIVAL=["منافسين هادئين","منافسين ثابتين","منافسين أقوياء"];
  // ---------- the result of the habits that are set now
  const cell=x=>x?`<li class="${x[0]<0?"hot":"c"+x[0]}">${x[0]<0?$D(ic("heat",15)):$D(token(x[0],15))}</li>`:"<li></li>";
  function result(){
    const t=mine(),n=t?t.r.length:0,all=stop?stop.to:Math.max(MANY,n),w=n?won(t):0,hot=n?t.r.filter(x=>x[0]<0).length:0,mean=n?t.r.reduce((s,x)=>s+x[1],0)/n:0,[a,b]=between(w,n);
    return`<ul class="hb-g" aria-hidden="true">${Array.from({length:all},(_,i)=>cell(t&&t.r[i])).join("")}</ul>${n?`<p class="big"><b>المركز الأول في ${$D(w)} من ${$P(n,"لعبة واحدة|لعبتين|# ألعاب|# لعبة")}</b><span>أدفأ بـ ${$D(deg(mean))} في المتوسط${hot?`، وفي ${$D(hot)} منها أدفأ من اللازم`:""}</span></p><p class="nt">بهذه العادات تأتي شركتك على الأرجح في المركز الأول في ${$D(Math.round(100*a))} إلى ${$D(Math.round(100*b))} من كل 100 لعبة.</p>`:`<p class="nt">${stop?"الألعاب الأولى جارية. تستغرق كل منها بضع ثوانٍ.":`لم تُجرَّب بعد. يستطيع الحاسوب أن يلعب ${$P(MANY,"لعبة كاملة واحدة|لعبتين كاملتين|# ألعاب كاملة|# لعبة كاملة")} بهذه العادات ضد ${$D(RIVAL[level()])}، في الخلفية.`}</p>`}`;
  }
  const foot=()=>`${stop?`<button type="button" class="m4-b" data-hb="stop" data-f="try">توقّف</button>`:`<button type="button" class="m4-b" data-hb="try" data-f="try">${mine()?`${$P(MANY,"لعبة أخرى|لعبتان أخريان|# ألعاب أخرى|# لعبة أخرى")}`:`العب ${$P(MANY,"لعبة واحدة|لعبتين|# ألعاب|# لعبة")}`}</button>`}${X.ended||X.L.self?"":`<button type="button" class="m4-b alt" data-do="team" data-f="lead">دع الطاقم يقود</button>`}`;
  const draw=()=>{if(!box||!box.isConnected)return;box.querySelector(".hb-r").innerHTML=$D(result());const f=box.querySelector("footer"),k=f.contains(document.activeElement)?document.activeElement.dataset.f:"";const h=foot();if(h!==seen){seen=h;f.innerHTML=$D(h);if(k)f.querySelector(`[data-f="${k}"]`)?.focus({preventScroll:true})}box.querySelector(".hb-t").innerHTML=$D(tries());say()};
  const say=()=>{const t=mine();if(t&&!stop)X.say(`المركز الأول في ${$D(won(t))} من ${$P(t.r.length,"لعبة واحدة|لعبتين|# ألعاب|# لعبة")}`)};
  // ---------- the habits
  const hint=h=>{if(!D||!open())return"";const[a,b]=says(D.habits[id.indexOf(h)]),w=s=>h==="price"?s>0?"مرتفع":"منخفض":s>0?"كثير":"قليل";return a||b?`<small class="hb-s">${a?`<span>${$D(ic("medal",13))}<span class="vh">فاز أكثر:</span> ${$D(w(a))}</span>`:""}${b?`<span>${$D(ic("heat",13))}<span class="vh">أبرد حين يفعله الجميع:</span> ${$D(w(b))}</span>`:""}</small>`:""};
  const row=h=>{const j=id.indexOf(h),[n,p]=HABIT[h];return`<li data-h="${h}">${typeof p==="string"?`<i class="tk">${$D(ic(p,20))}</i>`:$D(pic(p))}<span class="n"><b>${$D(n)}</b><small class="w">${$D(word(h,S.h[j]))}</small>${$D(hint(h))}</span><span class="v" role="radiogroup" aria-label="${n}">${[0,1,2,3,4].map(s=>`<label><input type="radio" name="hb-${h}" value="${s}"${S.h[j]===s?" checked":""}><i style="--s:${s}"></i><span class="vh">${$D(word(h,s))}</span></label>`).join("")}</span></li>`};
  const rows=()=>GROUP.map(([t,l])=>`<h3>${$D(t)}</h3><ul class="hb-l">${l.map(row).join("")}</ul>`).join("");
  // ---------- earlier tries, and what the computer found
  const diff=h=>{const l=[...h].map((s,j)=>[+s-USUAL[j],j]).filter(x=>x[0]).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0])).slice(0,4);return l.length?l.map(([,j])=>`${HABIT[id[j]][0]}: ${word(id[j],+h[j])}`).join(" · "):"كالمعتاد"};
  const found=k=>{const s=D.sets.find(x=>x.id===k);return s.u.map(u=>Math.round((u-.1)/.2))};
  const SET={win:["العادات التي تفوز أكثر من غيرها","وُجدت في 6,600 لعبة للحاسوب."],both:["العادات التي تفوز وتُبقي الدنمارك باردة والنور مضاءً","وُجدت في الألعاب نفسها."],cool:["العادات التي لا تفكّر إلا في CO₂","وُجدت في الألعاب نفسها. وحين تتبعها الشركات الأربع كلها، تبقى منازل في الظلام."]};
  function tries(){
    const l=S.tries.filter(t=>t.r.length).slice().sort((a,b)=>won(b)/b.r.length-won(a)/a.r.length);
    return`${l.length?`<h3>محاولاتك</h3><ul class="hb-y">${l.map(t=>`<li><button type="button" class="op" data-hb="back" data-v="${t.h}"${t.h===code()?' aria-current="true"':""}><b>المركز الأول في ${$D(won(t))} من ${$P(t.r.length,"لعبة واحدة|لعبتين|# ألعاب|# لعبة")}،‏ ${$D(deg(t.r.reduce((s,x)=>s+x[1],0)/t.r.length))}</b><small>${$D(diff(t.h))}</small></button></li>`).join("")}</ul>`:""}<h3>ما وجده الحاسوب</h3>${D&&open()?`<ul class="hb-y">${Object.entries(SET).map(([k,[t,x]])=>`<li><button type="button" class="op" data-hb="back" data-v="${found(k).join("")}"><b>${$D(t)}</b><small>${$D(x)}</small></button></li>`).join("")}</ul><p class="nt">الميدالية تُظهر ما فاز أكثر حين فعلته شركة واحدة. وميزان الحرارة يُظهر ما أبقى الدنمارك أبرد حين فعلته الشركات الأربع كلها. <a href="game-lessons.html#main-game">كيف عُرف ذلك</a></p>`:`<p class="nt">جرّب ثلاث مجموعات من العادات تختارها بنفسك. عندها ترى هنا ما وجده الحاسوب في 6,600 لعبة.</p>`}<p><button type="button" class="m4-b alt" data-hb="back" data-v="${USUAL.join("")}">كل العادات كالمعتاد</button></p>`;
  }
  const body=()=>`<div class="bd m4-hb"><p class="ld">هكذا يفكّر طاقمك حين يقود شركتك، ورئيس عمّالك حين يتفرّغ فريق.</p><div class="hb-r" role="status">${$D(result())}</div><div class="hb-w">${$D(rows())}</div><div class="hb-t">${$D(tries())}</div></div><footer>${seen=foot()}</footer>`;
  // ---------- the games in the background
  function halt(){if(stop){stop.end();stop=null}}
  function go(){
    halt();let t=mine();if(!t){t={h:code(),l:level(),r:[]};S.tries.push(t);while(S.tries.length>KEEP)S.tries.splice(S.tries.indexOf(S.tries.filter(x=>x!==t).sort((a,b)=>won(a)/Math.max(1,a.r.length)-won(b)/Math.max(1,b.r.length))[0]),1)}
    const from=t.r.length,come={},h=S.h.slice(),me={to:from+MANY};stop=me;
    me.end=crew(Array.from({length:MANY},(_,i)=>[h,t.l,from+i]),(i,r)=>{if(stop!==me)return;come[i]=r;while(come[t.r.length])t.r.push(come[t.r.length]);keep();if(t.r.length>=me.to)halt();draw()},()=>{if(stop!==me)return;stop=null;draw();box?.querySelector(".hb-r")?.insertAdjacentHTML("beforeend","<p class=\"nt\">لا يستطيع هذا المتصفح أن يلعب ألعابًا في الخلفية.</p>")});
    box.querySelector(".bd").scrollTop=0;draw();
  }
  function choose(h){halt();S.h=h;keep();const w=box.querySelector(".hb-w");w.innerHTML=$D(rows());draw();box.querySelector(".bd").scrollTop=0}
  function click(e){const b=e.target.closest("[data-hb]");if(!b)return;const k=b.dataset.hb;if(k==="try")go();else if(k==="stop"){halt();draw()}else if(k==="back")choose([...b.dataset.v].map(Number))}
  function change(e){const i=e.target;if(!i.name?.startsWith("hb-"))return;const h=i.name.slice(3);S.h[id.indexOf(h)]=+i.value;halt();keep();i.closest("li").querySelector(".w").textContent=$D(word(h,+i.value));draw()}
  /** The window of the habits. left: what has to end when it closes. */
  function begin(dlg){box=dlg;dlg.addEventListener("click",click);dlg.addEventListener("change",change);load().then(()=>{if(box===dlg&&open()){dlg.querySelector(".hb-w").innerHTML=$D(rows());draw()}}).catch(()=>{});return()=>{halt();dlg.removeEventListener("click",click);dlg.removeEventListener("change",change);box=null}}
  // ---------- at the end of a whole game: what the player did, beside the games of the experiment
  const near=(l,v)=>l.reduce((b,x,i)=>Math.abs(x-v)<Math.abs(l[b]-v)?i:b,0);
  /** The habits with which the computer came first more often than with those of the player, the largest difference first. */
  const beside=(d,L)=>d.habits.map((h,j)=>{const v=did(L.co[0])[j],g=near(h.did,v),best=h.first.reduce((b,x,i)=>x[0]>h.first[b][0]?i:b,0);return{h,v,g,best,gain:h.first[best][0]-h.first[g][0]}}).filter(x=>says(x.h)[0]&&x.gain>=.05).sort((a,b)=>b.gain-a.gain).slice(0,4);
  const counted=L=>{const s=L.Z.co[0].stat;return!L.Z.game&&!!s.n&&(s.years||0)>=Math.floor(L.year)-1852};
  async function last(el){
    const L=X.L;if(!el||!counted(L))return;const d=await load();if(!el.isConnected||X.L!==L)return;const l=beside(d,L);
    el.innerHTML=`<h3>عاداتك</h3><p>في 4,000 لعبة قاد الحاسوب شركة واحدة بعادات اختيرت عشوائيًّا. ${l.length?"وجاءت في المركز الأول أكثر بعادات غير عاداتك:":"ولم تأتِ أي عادة غير عاداتك في المركز الأول بفارق واضح."}</p>${l.length?`<div class="hb-f">${l.map(x=>{const[n,,u]=HABIT[x.h.id];return`<figure><figcaption><b>${$D(n)}</b><small>${$D(u)}. أنت: ${$D(num(x.v))}</small></figcaption>${$D(columns(x.h,x.g))}</figure>`}).join("")}</div><p class="nt">فوق العمود: الألعاب التي فازت من كل 100. وتحته: ما فعلته تلك الشركات في المتوسط. والعمود الملوّن هو الأقرب إليك.</p>`:""}<p><button type="button" class="m4-b alt" data-do="habits" data-f="hb">عادات طاقمك</button></p>`;
  }
  return{body,begin,last,beside,get state(){return S}};
}
/* made by a program from /assets/js/game/four/team.js, sha256 3b8886bc38d8a15f */
