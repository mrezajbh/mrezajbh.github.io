import{$D,$P}from"../i18n.js";// The board of "The dilemma of six": one pot, six players, ten rounds. The rules stand in dilemma.js. The figures are those that a player of the game can choose from (invented, illustrations).
import {Group,MANNER,manner,REAL,RISK,GOAL,ROUNDS,MONEY,GIFTS,SIX,expect} from "./dilemma.js";
import {$,num,still,store} from "./kit.js";
const NAMES=["أوميد","فيونا","كوفي","مايا","إنغه","يوناس","أمينة","صموئيل"],PATH="../assets/img/game/cast/",AVIF=CSS.supports("background-image",'image-set(url("a.avif") type("image/avif"))'),SHEET=AVIF?`image-set(url(${PATH}you.avif) type("image/avif"),url(${PATH}you.webp) type("image/webp"))`:`url(${PATH}you.webp)`;
const dice=()=>Math.random();
// told(danger): the page writes it into its address
export function six(box,{danger=.9,told=()=>{}}={}){
  let risk=RISK.includes(danger)?danger:.9,g=null,who=[],busy=false;const st=store("game1-theory"),log=st.six||[];
  const me=()=>{try{const v=+localStorage.getItem("game1-you");return v>0&&v<9?v-1:0}catch{return 0}};
  box.innerHTML=`<div class="th-win th-6"><div class="th-top"><div class="th-seg" role="group" aria-label="احتمال خسارة كل شيء إذا لم يُبلَغ الهدف">${RISK.map(r=>`<button type="button" data-r="${r}">خطر ${$D(num(100*r))}%</button>`).join("")}</div></div>
   <div class="th-bd"><div class="th-pot"><div class="th-gl"><i class="lv"></i><i class="go"><span>الهدف ⁨€${$D(GOAL)}⁩</span></i><i class="pl"></i></div><b class="th-eu"></b><span class="th-rd"></span></div><ol class="th-pp"></ol></div>
   <div class="th-act"><p class="th-tx" aria-live="polite"></p><div class="th-bt"></div></div></div>`;
  const pp=$(".th-pp",box),bt=$(".th-bt",box),tx=$(".th-tx",box);
  const face=(p,m)=>`<i class="fc" style="background-image:${SHEET.replace(/"/g,"'")};--x:${p};--y:${m}"></i>`;
  function fresh(r=risk){risk=r;told(risk);busy=false;const mine=me(),rest=[...Array(8).keys()].filter(i=>i!==mine);for(let i=rest.length-1;i>0;i--){const j=Math.floor(dice()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}who=[mine,...rest.slice(0,SIX-1)];
    g=new Group([null,...who.slice(1).map(()=>manner(risk,dice))],risk);for(const b of box.querySelectorAll(".th-seg button"))b.setAttribute("aria-pressed",+b.dataset.r===risk);
    pp.innerHTML=$D(who.map((p,i)=>`<li${i?"":' class="me"'}>${$D(face(p,0))}<span class="n">${i?$D(NAMES[p]):"أنت"}</span><span class="rs" aria-hidden="true">${"<i></i>".repeat(ROUNDS)}</span><b>€${$D(MONEY)}</b><em></em></li>`).join(""));
    tx.innerHTML=`ستة أشخاص لدى كل منهم ⁨€${$D(MONEY)}⁩. في عشر جولات يعطي كل واحد ⁨€0⁩ أو ⁨€2⁩ أو ⁨€4⁩ لصندوق المناخ. فإذا كان فيه ⁨€${$D(GOAL)}⁩ احتفظ الجميع بالباقي. وإلا خسر الجميع الباقي باحتمال ${$D(num(100*risk))}%.`;ask();look()}
  function ask(){bt.innerHTML=$D(GIFTS.map(x=>`<button type="button" data-x="${x}"${x>g.left[0]?" disabled":""}>أعطِ ⁨€${$D(x)}⁩</button>`).join(""));for(const b of bt.children)b.onclick=()=>round(+b.dataset.x)}
  function look(){const h=v=>100*Math.min(1,v/(GOAL*1.16))+"%";$(".th-gl .lv",box).style.height=h(g.pot);$(".th-gl .go",box).style.bottom=h(GOAL);$(".th-gl .pl",box).style.bottom=h(GOAL/ROUNDS*g.round);$(".th-eu",box).textContent=`€${$D(g.pot)}`;$(".th-rd",box).textContent=g.round<ROUNDS?`الجولة ${$D(g.round+1)} من ${$D(ROUNDS)}`:"لُعبت كل الجولات";
    [...pp.children].forEach((li,i)=>{$("b",li).textContent=`€${$D(g.left[i])}`;[...li.querySelectorAll(".rs i")].forEach((c,r)=>{const x=g.gave[i][r];c.className=x===undefined?"":"g"+x})})}
  function round(x){if(busy||g.over)return;const now=g.play(x);look();
    [...pp.children].forEach((li,i)=>{const e=$("em",li);e.textContent=now[i]?`⁨+${$D(now[i])}⁩`:"0";e.className="";void e.offsetWidth;e.className="go"});
    const sum=now.reduce((a,b)=>a+b,0),plan=GOAL/ROUNDS*g.round;
    if(!g.over){tx.innerHTML=`الستة أعطوا ⁨€${$D(sum)}⁩. في الصندوق ⁨€${$D(g.pot)}⁩،‏ ${g.pot>=plan?(g.pot>plan?`أكثر من المخطَّط بـ ⁨€${$D(g.pot-plan)}⁩`:"تمامًا كما خُطِّط"):`أقل من المخطَّط بـ ⁨€${$D(plan-g.pot)}⁩`}.`;ask();return}
    bt.innerHTML="";if(g.won)finish(true,false);else throwDice()}
  // the goal is missed: a wheel decides
  function throwDice(){busy=true;const lose=dice()<risk,a=360*risk,at=lose?a*(.06+.88*dice()):a+(360-a)*(.1+.8*dice()),turn=still()?0:1440;
    tx.innerHTML=`ينقص ⁨€${$D(GOAL-g.pot)}⁩. الآن تقرّر الصدفة.`;bt.innerHTML=`<div class="th-wl" role="img" aria-label="عجلة،‏ ${$D(num(100*risk))}% منها أحمر"><i style="--a:${a}deg"></i><u style="transform:rotate(${turn?0:at}deg)"></u></div>`;const u=$(".th-wl u",bt);
    if(turn)requestAnimationFrame(()=>requestAnimationFrame(()=>{u.style.transform=`rotate(${turn+at}deg)`}));setTimeout(()=>{busy=false;finish(false,lose)},turn?3300:900)}
  function finish(won,lost){const mine=g.gave[0].reduce((a,b)=>a+b,0),keep=lost?0:g.left[0];log.push([risk,g.pot,mine,keep]);while(log.length>60)log.shift();st.six=log;store("game1-theory",st);
    [...pp.children].forEach((li,i)=>{$(".fc",li).style.setProperty("--y",lost?2:1);if(lost)$("b",li).textContent="€0";const e=$("em",li);e.className="kd";e.textContent=i?$D(MANNER[g.kinds[i]].name):""});
    const R=REAL[risk],full=expect(mine,true,risk),none=expect(0,false,risk);
    tx.innerHTML=`${won?`<b class="ok">بُلِغ الهدف.</b> أعطيتَ ⁨€${$D(mine)}⁩ وتحتفظ بـ ⁨€${$D(keep)}⁩.`:(lost?`<b class="no">ضاع كل شيء.</b> كان ينقص ⁨€${$D(GOAL-g.pot)}⁩.`:`<b class="ok">حالفك الحظ.</b> لم يُبلَغ الهدف بفارق ⁨€${$D(GOAL-g.pot)}⁩، لكن الصدفة كانت رحيمة. تحتفظ بـ ⁨€${$D(keep)}⁩.`)}<span class="th-why">مبلغك ⁨€${$D(mine)}⁩ مع صندوق ممتلئ يترك ⁨€${$D(num(full))}⁩. ولو لم يعطِ أحد شيئًا لأمكنك أن تتوقع ⁨€${$D(num(none))}⁩. ومن عشر مجموعات حقيقية مع خطر ${$D(num(100*risk))}%، التي بلغت الهدف: ${$D([/*t*/"ولا واحدة",/*t*/"واحدة",/*t*/"اثنتان",/*t*/"ثلاث",/*t*/"أربع",/*t*/"خمس"][R.won])}؛ وكان في صناديقها ⁨€${$D(num(R.pot))}⁩ في المتوسط.</span>
      <span class="th-why kd">${[...new Set(g.kinds.slice(1))].map(k=>`<b>${$D(MANNER[k].name)}</b> ${$D(MANNER[k].say)}`).join(". ")}.</span>`;
    bt.innerHTML=`<button type="button" class="pri">العب من جديد</button>`;bt.firstChild.onclick=()=>fresh();dots()}
  // the 30 real groups and the own games on one line for each danger
  function dots(){const o=box.parentNode.querySelector("[data-th=sixlog]");if(!o)return;const X=v=>100*Math.min(1,v/150);
    o.innerHTML=`${RISK.map(r=>{const R=REAL[r],L=log.filter(l=>l[0]===r);return `<div class="th-lg"><b>خطر ${$D(num(100*r))}%</b><span class="ln"><i class="gl" style="left:${X(GOAL)}%"></i><i class="se" style="left:${X(R.pot-R.se)}%;width:${X(2*R.se)}%"></i><i class="mn" style="left:${X(R.pot)}%"></i>${L.map(l=>`<i class="my" style="left:${X(l[1])}%"></i>`).join("")}</span><em>€${$D(num(R.pot))}</em></div>`}).join("")}<p class="th-key"><span><i class="mn"></i>متوسط عشر مجموعات حقيقية، مع خطئه المعياري</span><span><i class="my"></i>ألعابك</span><span><i class="gl"></i>الهدف،‏ ⁨€${$D(GOAL)}⁩</span></p>`}
  for(const b of box.querySelectorAll(".th-seg button"))b.onclick=()=>fresh(+b.dataset.r);
  fresh(risk);dots();return{round,fresh,get g(){return g},get busy(){return busy}};
}
/* made by a program from /assets/js/theory/six.js, sha256 668705a47c928c1f */
