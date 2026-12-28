import{$D,$P}from"../i18n.js";// The race of the machines towards the limits of nature: a year in the hand, twenty bars, and for each machine the sum behind its bar.
import {RACE,GROUPS,share,WARM,COLD,AIR} from "./limits.js";
import {$,num} from "./kit.js";
const N=20,Y0=1855;                                                                       // a value stands for the middle of its decade
const show=(m,v)=>m.unit==="%"?num(100*v,v<.1?1:0)+"%":m.unit==="×"?num(v,v<1?2:1):num(v,v<100?1:0);
const amount=(m,v)=>`<b>${$D(show(m,v))}</b>${m.unit==="%"||m.unit==="×"?"":` ${$D(m.unit)}`}`;   // a value with its unit is one piece, so that a language written from right to left keeps the two together
// How each limit comes about. v: value now, y: year
const SUM={
  steam:m=>`الفحم يستطيع أن يعطي ${$D(num(100*m.limit))}% من حرارته شغلًا: تلك هي طاقة Gibbs له. المحرك يصنع أولًا لهبًا ثم بخارًا، ويفقد معظمها في الطريق.`,
  coal:m=>`الفحم يستطيع أن يعطي ${$D(num(100*m.limit))}% من حرارته شغلًا: تلك هي طاقة Gibbs له. ولهب في هواء بارد يضيّع 28% منها قبل أن يُصنع أول بخار.`,
  gas:m=>`الميثان يستطيع أن يعطي ${$D(num(100*m.limit))}% من حرارته شغلًا: تلك هي طاقة Gibbs له. ولهب في هواء بارد يضيّع 29% منها.`,
  train:()=>`لا قانون يمنع أن يحرّك الوقود كله القطار. وللنفط وُضع الحد مساويًا لحرارته، كما هو تقريبًا للفحم والغاز.`,
  petrol:()=>`لا قانون يمنع أن يحرّك الوقود كله السيارة. هذه سيارة اليوم؛ واللعبة تحسب بها طوال الوقت.`,
  stove:m=>`حرارة عند ⁨${$D(WARM)} °C⁩ لا تساوي إلا شغلًا قليلًا. ومضخة حرارية مثالية تأخذ الشغل من الفحم كانت ستعطي ${$D(num(m.limit,1))} مرة من حرارة الفحم.`,
  oilb:m=>`لهب عند ⁨2,000 °C⁩ يصنع ماءً عند ⁨${$D(WARM)} °C⁩. ومضخة حرارية مثالية تأخذ الشغل من النفط كانت ستعطي ${$D(num(m.limit,1))} مرة من حرارته.`,
  gasb:m=>`تكاد الحرارة كلها تصل إلى الماء، ومع ذلك يضيع معظم قيمتها: مضخة حرارية مثالية كانت ستعطي ${$D(num(m.limit,1))} مرة قدر ذلك.`,
  hp:m=>`Carnot: الجانب الدافئ مقسومًا على الخطوة،‏ ⁨${$D(num(WARM+273.15,1))} K ÷ ${$D(WARM-COLD)} K = ${$D(num(m.limit,1))}⁩. وماء أبرد في المشعّات يجعل الخطوة أصغر.`,
  wind:()=>`Betz: دوّار يأخذ الرياح كلها كان سيوقفها، فلا تأتي رياح بعدها. والأفضل ⁨16/27⁩، أي 59.3%.`,
  sun:()=>`Shockley وQueisser: الضوء الأحمر يمرّ، والضوء الأزرق يحمل طاقة أكثر مما تستطيع الطبقة استعماله. وطبقة واحدة تنتهي عند 33.7%.`,
  ecar:()=>`لا قانون يمنع أن تحرّك الكهرباء كلها السيارة. ليس فيها لهب، فهي لا تفقد إلا في البطارية والأسلاك والمحرك.`,
  battery:()=>`لا قانون يمنع أن تعود الكهرباء كلها.`,
  electro:m=>`طاقة Gibbs للماء: ⁨237.1 kJ/mol ÷ 2.016 g/mol = ${$D(num(m.limit,1))} kWh/kg⁩. والخلايا تحتاج إلى جهد أعلى لتجعل التفاعل سريعًا.`,
  ammonia:m=>`من الهواء والماء: ⁨339.3 kJ/mol ÷ 17.03 g/mol = ${$D(num(m.limit,1))} kWh/kg⁩. ومعظم الفقد في المحلّل الكهربائي.`,
  efuel:m=>`من CO<sub>2</sub> والماء: ⁨706.4 kJ/mol ÷ 32.04 g/mol = ${$D(num(m.limit,1))} kWh/kg⁩. وشغل التقاط CO<sub>2</sub> غير محسوب فيه.`,
  dac:m=>`أقل شغل للفرز: R T ln(1/x) مع x = ${$D(num(100*AIR,2))}% من CO<sub>2</sub> يعطي ⁨19.4 kJ/mol⁩، أي ⁨${$D(num(m.limit))} kWh⁩ للطن.`,
  pyro:m=>`طاقة Gibbs للميثان: ⁨50.5 kJ⁩ لكل ⁨2 mol⁩ من الهيدروجين، أي ⁨${$D(num(m.limit,1))} kWh/kg⁩. البلازما تسخّن الغاز كله، وتلك الحرارة لا تُستعمل ثانية.`,
  split:m=>`طاقة Gibbs لـ CO<sub>2</sub>: ‏⁨257.2 kJ/mol ÷ 28.01 g/mol = ${$D(num(m.limit,2))} kWh/kg⁩ من CO. والباقي يسخّن الغاز، أو يحترق CO عائدًا إلى CO<sub>2</sub>.`,
  arc:m=>`طاقة Gibbs لأكسيد النيتريك: ⁨87.6 kJ/mol ÷ 14.007 g/mol = ${$D(num(m.limit,1))} kWh⁩ لكل kg من النيتروجين. القوس يسخّن الهواء كله، ولا يحترق منه إلا نسبة مئوية قليلة.`};

// told(year, open machine): the page writes both into its address
export function race(box,data,{year=2025,machine="",told=()=>{}}={}){
  const D=data.race;let y=Math.min(2050,Math.max(1850,year)),run=0,raf=0,open="";
  const at=(id,y)=>{const L=D[id],x=(y-Y0)/10,i=Math.max(0,Math.min(N-1,Math.floor(x))),j=Math.min(N-1,i+1);if(y<Y0)return L[0];const a=L[i],b=L[j];return a==null?null:b==null?a:a+(b-a)*Math.min(1,x-i)},
    first=id=>D[id].findIndex(v=>v!=null);
  box.innerHTML=`<div class="th-win th-r"><div class="th-top"><button type="button" class="th-stop th-play" aria-label="شغّل من 1850 إلى 2050"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="p1" d="M6 4v12M14 4v12"/><path class="p2" d="M6.5 4l9 6-9 6z"/></svg></button><b class="th-yr"></b><input type="range" min="1850" max="2050" step="1" aria-label="السنة"></div>
   <div class="th-rh" aria-hidden="true"><i><span>0</span><span>50%</span><span>الحد</span></i></div>
   ${GROUPS.map((g,k)=>`<div class="th-gp"><h3>${$D(g)}</h3>${RACE.filter(m=>m.g===k).map(m=>`<div class="th-m" data-m="${m.id}"><button type="button" aria-expanded="false"><span class="n">${$D(m.name)}</span><i class="tr"><u></u><i></i></i><b></b></button><div class="th-d" hidden></div></div>`).join("")}</div>`).join("")}</div>`;
  const rg=$("input",box),pl=$(".th-play",box),rows=Object.fromEntries(RACE.map(m=>{const e=$(`[data-m=${m.id}]`,box);return[m.id,{e,bar:$(".tr>i",e),old:$(".tr>u",e),b:$("button>b",e),d:$(".th-d",e)}]}));
  function card(m){const r=rows[m.id],v=at(m.id,y),f=first(m.id),a=D[m.id][f],z=D[m.id][N-1];
    r.d.innerHTML=`<p class="th-v">${v==null?`ليست موجودة بعد. تأتي في عقد ${$D(1850+10*f)}.`:`⁨${$D(amount(m,v))} ${$D(m.say.replace("CO2","CO<sub>2</sub>"))}⁩ في ${$D(Math.round(y))}. ⁨${m.way==="most"?"الطبيعة تسمح بـ":"الطبيعة تطلب"} ${$D(amount(m,m.limit))}⁩.`}</p><p>${$D(SUM[m.id](m))}</p><p class="th-go">${a===z?"":`${$D(num(100*share(m,a)))}% من الحد في عقد ${$D(1850+10*f)}، و${$D(num(100*share(m,z)))}% في عقد 2040. `}<a href="game-book.html#${m.book}">كيف يعمل</a></p>`}
  function draw(){$(".th-yr",box).textContent=$D(Math.round(y));rg.value=Math.round(y);for(const m of RACE){const r=rows[m.id],v=at(m.id,y),s=v==null?0:Math.min(1,share(m,v)),a=D[m.id][first(m.id)];r.e.classList.toggle("no",v==null);r.bar.style.width=100*s+"%";r.old.style.insetInlineStart=100*Math.min(1,share(m,a))+"%";r.b.textContent=v==null?"":`${$D(num(100*s))}%`}if(open)card(RACE.find(m=>m.id===open));if(!run)told(Math.round(y),open)}
  const stop=()=>{cancelAnimationFrame(raf);run=0;told(Math.round(y),open);pl.setAttribute("aria-pressed","true");pl.setAttribute("aria-label","شغّل من 1850 إلى 2050")};
  function play(){if(run)return stop();if(y>=2050)y=1850;else if(Math.round(y)===2025)y=1850;run=1;pl.setAttribute("aria-pressed","false");pl.setAttribute("aria-label","إيقاف");let last=performance.now();const go=t=>{if(!run)return;y=Math.min(2050,y+(t-last)/1000*13);last=t;draw();if(y>=2050)return stop();raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)}
  pl.onclick=play;pl.setAttribute("aria-pressed","true");rg.oninput=()=>{stop();y=+rg.value;draw()};
  for(const m of RACE)rows[m.id].e.querySelector("button").onclick=()=>{const was=open;if(was){rows[was].d.hidden=true;rows[was].e.querySelector("button").setAttribute("aria-expanded","false");rows[was].e.classList.remove("on")}open=was===m.id?"":m.id;if(open){card(m);rows[m.id].d.hidden=false;rows[m.id].e.querySelector("button").setAttribute("aria-expanded","true");rows[m.id].e.classList.add("on")}told(Math.round(y),open)};
  draw();if(rows[machine])rows[machine].e.querySelector("button").click();return{play,set:v=>{stop();y=v;draw()},open:id=>rows[id].e.querySelector("button").click()};
}
/* made by a program from /assets/js/theory/race.js, sha256 ed25f823913f814c */
