// The board of "The dilemma of six": one pot, six players, ten rounds. The rules stand in dilemma.js. The figures are those that a player of the game can choose from (invented, illustrations).
import {Group,MANNER,manner,REAL,RISK,GOAL,ROUNDS,MONEY,GIFTS,SIX,expect} from "./dilemma.js";
import {$,num,still,store} from "./kit.js";
const NAMES=["Omid","Fiona","Kofi","Maya","Inge","Jonas","Amina","Samuel"],PATH="assets/img/game/cast/",AVIF=CSS.supports("background-image",'image-set(url("a.avif") type("image/avif"))'),SHEET=AVIF?`image-set(url(${PATH}you.avif) type("image/avif"),url(${PATH}you.webp) type("image/webp"))`:`url(${PATH}you.webp)`;
const dice=()=>Math.random();
// told(danger): the page writes it into its address
export function six(box,{danger=.9,told=()=>{}}={}){
  let risk=RISK.includes(danger)?danger:.9,g=null,who=[],busy=false;const st=store("game1-theory"),log=st.six||[];
  const me=()=>{try{const v=+localStorage.getItem("game1-you");return v>0&&v<9?v-1:0}catch{return 0}};
  box.innerHTML=`<div class="th-win th-6"><div class="th-top"><div class="th-seg" role="group" aria-label="Chance to lose everything if the goal is missed">${RISK.map(r=>`<button type="button" data-r="${r}">${num(100*r)}% danger</button>`).join("")}</div></div>
   <div class="th-bd"><div class="th-pot"><div class="th-gl"><i class="lv"></i><i class="go"><span>goal €${GOAL}</span></i><i class="pl"></i></div><b class="th-eu"></b><span class="th-rd"></span></div><ol class="th-pp"></ol></div>
   <div class="th-act"><p class="th-tx" aria-live="polite"></p><div class="th-bt"></div></div></div>`;
  const pp=$(".th-pp",box),bt=$(".th-bt",box),tx=$(".th-tx",box);
  const face=(p,m)=>`<i class="fc" style="background-image:${SHEET.replace(/"/g,"'")};--x:${p};--y:${m}"></i>`;
  function fresh(r=risk){risk=r;told(risk);busy=false;const mine=me(),rest=[...Array(8).keys()].filter(i=>i!==mine);for(let i=rest.length-1;i>0;i--){const j=Math.floor(dice()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}who=[mine,...rest.slice(0,SIX-1)];
    g=new Group([null,...who.slice(1).map(()=>manner(risk,dice))],risk);for(const b of box.querySelectorAll(".th-seg button"))b.setAttribute("aria-pressed",+b.dataset.r===risk);
    pp.innerHTML=who.map((p,i)=>`<li${i?"":' class="me"'}>${face(p,0)}<span class="n">${i?NAMES[p]:"You"}</span><span class="rs" aria-hidden="true">${"<i></i>".repeat(ROUNDS)}</span><b>€${MONEY}</b><em></em></li>`).join("");
    tx.innerHTML=`Six people have €${MONEY} each. In ten rounds each gives €0, €2 or €4 to the pot for the climate. With €${GOAL} in it everybody keeps the rest. If not, everybody loses the rest with a chance of ${num(100*risk)}%.`;ask();look()}
  function ask(){bt.innerHTML=GIFTS.map(x=>`<button type="button" data-x="${x}"${x>g.left[0]?" disabled":""}>Give €${x}</button>`).join("");for(const b of bt.children)b.onclick=()=>round(+b.dataset.x)}
  function look(){const h=v=>100*Math.min(1,v/(GOAL*1.16))+"%";$(".th-gl .lv",box).style.height=h(g.pot);$(".th-gl .go",box).style.bottom=h(GOAL);$(".th-gl .pl",box).style.bottom=h(GOAL/ROUNDS*g.round);$(".th-eu",box).textContent="€"+g.pot;$(".th-rd",box).textContent=g.round<ROUNDS?`round ${g.round+1} of ${ROUNDS}`:"all rounds played";
    [...pp.children].forEach((li,i)=>{$("b",li).textContent="€"+g.left[i];[...li.querySelectorAll(".rs i")].forEach((c,r)=>{const x=g.gave[i][r];c.className=x===undefined?"":"g"+x})})}
  function round(x){if(busy||g.over)return;const now=g.play(x);look();
    [...pp.children].forEach((li,i)=>{const e=$("em",li);e.textContent=now[i]?"+"+now[i]:"0";e.className="";void e.offsetWidth;e.className="go"});
    const sum=now.reduce((a,b)=>a+b,0),plan=GOAL/ROUNDS*g.round;
    if(!g.over){tx.innerHTML=`The six gave €${sum}. The pot has €${g.pot}, ${g.pot>=plan?g.pot>plan?`€${g.pot-plan} more than planned`:"just as planned":`€${plan-g.pot} less than planned`}.`;ask();return}
    bt.innerHTML="";if(g.won)finish(true,false);else throwDice()}
  // the goal is missed: a wheel decides
  function throwDice(){busy=true;const lose=dice()<risk,a=360*risk,at=lose?a*(.06+.88*dice()):a+(360-a)*(.1+.8*dice()),turn=still()?0:1440;
    tx.innerHTML=`€${GOAL-g.pot} are missing. Now chance decides.`;bt.innerHTML=`<div class="th-wl" role="img" aria-label="A wheel, ${num(100*risk)}% of it red"><i style="--a:${a}deg"></i><u style="transform:rotate(${turn?0:at}deg)"></u></div>`;const u=$(".th-wl u",bt);
    if(turn)requestAnimationFrame(()=>requestAnimationFrame(()=>{u.style.transform=`rotate(${turn+at}deg)`}));setTimeout(()=>{busy=false;finish(false,lose)},turn?3300:900)}
  function finish(won,lost){const mine=g.gave[0].reduce((a,b)=>a+b,0),keep=lost?0:g.left[0];log.push([risk,g.pot,mine,keep]);while(log.length>60)log.shift();st.six=log;store("game1-theory",st);
    [...pp.children].forEach((li,i)=>{$(".fc",li).style.setProperty("--y",lost?2:1);if(lost)$("b",li).textContent="€0";const e=$("em",li);e.className="kd";e.textContent=i?MANNER[g.kinds[i]].name:""});
    const R=REAL[risk],full=expect(mine,true,risk),none=expect(0,false,risk);
    tx.innerHTML=(won?`<b class="ok">Goal reached.</b> You gave €${mine} and keep €${keep}.`:lost?`<b class="no">Everything is lost.</b> €${GOAL-g.pot} were missing.`:`<b class="ok">Lucky.</b> The goal was missed by €${GOAL-g.pot}, but chance was kind. You keep €${keep}.`)+
      `<span class="th-why">Your €${mine} with a full pot leave €${num(full)}. If nobody gave anything, you could expect €${num(none)}. Of ten real groups with ${num(100*risk)}% danger, ${[/*t*/"none",/*t*/"one",/*t*/"two",/*t*/"three",/*t*/"four",/*t*/"five"][R.won]} reached the goal; their pots held €${num(R.pot)} on average.</span>
      <span class="th-why kd">${[...new Set(g.kinds.slice(1))].map(k=>`<b>${MANNER[k].name}</b> ${MANNER[k].say}`).join(". ")}.</span>`;
    bt.innerHTML=`<button type="button" class="pri">Play again</button>`;bt.firstChild.onclick=()=>fresh();dots()}
  // the 30 real groups and the own games on one line for each danger
  function dots(){const o=box.parentNode.querySelector("[data-th=sixlog]");if(!o)return;const X=v=>100*Math.min(1,v/150);
    o.innerHTML=RISK.map(r=>{const R=REAL[r],L=log.filter(l=>l[0]===r);return `<div class="th-lg"><b>${num(100*r)}% danger</b><span class="ln"><i class="gl" style="left:${X(GOAL)}%"></i><i class="se" style="left:${X(R.pot-R.se)}%;width:${X(2*R.se)}%"></i><i class="mn" style="left:${X(R.pot)}%"></i>${L.map(l=>`<i class="my" style="left:${X(l[1])}%"></i>`).join("")}</span><em>€${num(R.pot)}</em></div>`}).join("")+`<p class="th-key"><span><i class="mn"></i>mean of ten real groups, with its standard error</span><span><i class="my"></i>your games</span><span><i class="gl"></i>goal, €${GOAL}</span></p>`}
  for(const b of box.querySelectorAll(".th-seg button"))b.onclick=()=>fresh(+b.dataset.r);
  fresh(risk);dots();return{round,fresh,get g(){return g},get busy(){return busy}};
}
