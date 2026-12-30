import{$D,$P}from"../../i18n.js";// One Denmark: the first screen, the choice of the home region, what happens when a company is broke, and the end of a game with its charts.
import * as R from "./rules.js";
import * as G from "./game.js";
import {REGION,W as BW,H as BH,INSET} from "../../../../../assets/js/game/one/map.js";
import {emblem,ic,el,num,plus,pct,still} from "./kit.js";
import * as T from "./cards.js";
import {stage,go,choice,face,name,coin,picture,care,skipper,skippable} from "./scenes.js";
import {shares,account,xOf} from "./charts.js";

// the strength of the rivals that was chosen last; a first game has calm ones
const LAST="game-one-level",strength=()=>{try{const v=localStorage.getItem(LAST);return v===null?0:Math.max(0,Math.min(2,Math.round(+v)||0))}catch{return 0}},keep=v=>{try{localStorage.setItem(LAST,v)}catch{}return v};
const HOMES=[8,11,4,0],STYLE=["you","engineer","treasurer","forester"],seed=()=>1+Math.floor(Math.random()*1e6);
// the rivals live where they always live; if the player wants one of these regions, that rival moves to the player's usual one
const settle=r=>[r,...HOMES.slice(1).map(h=>h===r?HOMES[0]:h)];

// ---------- the first screen
export async function start(ctx){
  const old=ctx.saved,y=old&&(old.y||ctx.S&&ctx.S.y),snd=ctx.sound;snd&&snd.scene&&snd.scene("title");
  for(;;){
    const st=stage({...ctx,S:null},{id:"start",title:"دنمارك واحدة",sub:"",cls:"title",top:false,pic:el(picture("title-t",{w:1500,h:1950,wide:"title-w",cls:"tall",other:"title"})),
      body:`<p class="o1-s-lead">أربع شركات طاقة تتقاسم بلدًا واحدًا من 1850 إلى 2050. اكسب أكثر التيجان قبل أن ينفد رصيد CO2.</p><ul class="o1-s-foes">${["you","engineer","treasurer","forester"].map(s=>`<li>${$D(face(s))}<small>${$D(T.CO[s].short)}</small></li>`).join("")}</ul>`,
      foot:`${old?$D(go(y?`<span>تابِع من ${$D(y)}</span>`:"تابِع","resume")):""}<div class="o1-s-two even">${$D(go("اختر منطقة","choose","alt"))}${$D(go(old?"لعبة جديدة":"العب","play",old?"alt":""))}</div>`});
    st.e.prepend(el(land([],-1,"o1-s-back")));const x=await st.press(false);
    if(x!=="choose"){await st.close();return x==="resume"?"resume":{homes:[...HOMES],seed:seed(),level:strength()}}
    await st.close();const c=await home(ctx,HOMES[0],ctx.pickRegion?ctx.board:null);if(c)return c}}
// Denmark as 13 shapes: a quiet picture behind the title, and the map on which the home region is chosen
const land=(marks,on,cls="",tap=false)=>`<svg class="o1-s-land ${cls}" viewBox="150 40 3750 3340" ${tap?"role=\"group\" aria-label=\"المناطق الـ ⁨13\"⁩":'aria-hidden="true"'}><rect x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="60" class="in"/>${REGION.map((q,r)=>`<path d="${q.d}" class="${r===on?"on":""}"${tap?` data-r="${r}"`:""}/>`).join("")}${marks.map(([s,r])=>{const[x,y]=REGION[r].at;return`<g transform="translate(${x-95} ${y-95}) scale(7.9)"><circle cx="12" cy="12" r="15" fill="#081624"/><g style="color:var(--o1-${s})" fill="currentColor">${$D(emblem(s).replace(/<svg[^>]*>|<\/svg>/g,""))}</g></g>`}).join("")}</svg>`;
const LEVEL=[["هادئون","كثيرًا ما يخطئون التقدير، ورصيد CO2 أكبر."],["ثابتون","يخططون جيدًا."],["أقوياء","أخطاؤهم قليلة، ورصيد CO2 أصغر."]];
// what the region is like as a beginning; all of it comes from the numbers of the game (people, places for stations, neighbours)
const LIKE=["كان سكانها في 1850 أكثر من أي مكان آخر.","رياح كثيرة، لكن المنطقة تنمو ببطء.","نهر يدير طاحونة ماء ليلًا ونهارًا.","نهر، وخمس مناطق مجاورة تتوسع فيها.","تنمو بسرعة، وفيها متسع لكل شيء تقريبًا.","رياح كثيرة، ولاحقًا كابل إلى الخارج.","نهر، وخمس مناطق مجاورة تتوسع فيها.","عند الحدود. ولاحقًا كابل إلى الخارج.","في وسط البلاد. مكان جيد للتعلّم.","صغيرة لكنها تنمو، وكوبنهاغن قريبة.","حقلان لطواحين الهواء، ولاحقًا كابل إلى الخارج.","المدينة التي تنمو أكثر من غيرها. الكل يريدها.","جزيرة قليلة المنازل، بعيدة عن غيرها."];
function about(r){
  const p=R.PLACES[r],a=R.people(r,1850),b=R.people(r,2050),n=(Math.round(a*1000)*1000).toLocaleString("en-US"),chip=(i,k,s)=>`<li>${$D(ic(i,18))}<b>${$D(k)}</b><small>${$D(s)}</small></li>`;
  return`<ul class="o1-s-has" aria-label="فيها متسع لـ">${$D(chip("co",p.p,p.p===1?"محطة كبيرة":"محطات كبيرة"))}${$D(chip("wm",p.f,p.f===1?"حقل":"حقول"))}${p.w?$D(chip("ww",p.w,"نهر")):""}${p.s?$D(chip("se",p.s,"بحر")):""}</ul><p class="o1-soft">${$D(n)} نسمة، ويتضاعف العدد ${$D(num(b/a))} مرة حتى 2050.</p>`}
// with the board every tap on a region shows what it is like; without it a map of its own stands in the sheet
async function home(ctx,r,B){
  let level=strength(),open=true;
  const st=stage({...ctx,S:null},{id:"home",title:R.NAMES[r],sub:LIKE[r],size:B?"half":"full",top:false,open:!!B,cls:B?"home board":"home",
    body:`${B?"":'<div class="o1-s-map"></div>'}<div class="o1-s-about" aria-live="polite"></div><div class="o1-s-hl"><h3 class="o1-s-h">ما مدى قوة الآخرين؟</h3><small class="o1-s-lv"></small></div><div class="o1-seg" role="group" aria-label="ما مدى قوة الآخرين؟">${LEVEL.map(([n],i)=>`<button type="button" data-l="${i}" aria-pressed="${i===level}">${$D(n)}</button>`).join("")}</div>`,
    foot:`<div class="o1-s-two">${$D(go("رجوع","back","alt"))}${$D(go("ابدأ","play"))}</div>`});
  const rivals=()=>{const h=settle(r);return[["engineer",h[1]],["treasurer",h[2]],["forester",h[3]],["you",h[0]]]},choose=n=>{r=n;st.snd("tap");show()};
  const show=()=>{const m=st.q(".o1-s-map");if(m){m.innerHTML=$D(land(rivals(),r,"",true));for(const p of m.querySelectorAll("[data-r]")){const n=+p.dataset.r;p.setAttribute("tabindex","0");p.setAttribute("role","button");p.setAttribute("aria-label",$D(R.NAMES[n]));p.setAttribute("aria-pressed",n===r);const f=()=>{choose(n);st.q(`[data-r="${n}"]`).focus({preventScroll:true})};p.addEventListener("click",f);p.addEventListener("keydown",v=>{if(v.key==="Enter"||v.key===" "){v.preventDefault();f()}})}}
    if(B){const S=G.begin({seed:7,homes:settle(r),level:1});S.last=R.year(R.copy(S),true).last;B.set&&B.set(S,{quiet:true});B.mark&&B.mark({regions:R.NAMES.map((_,q)=>({r:q,text:q===r?"أنت":""})),lines:[]})}
    st.title(R.NAMES[r],LIKE[r]);const f=HOMES.indexOf(r);st.q(".o1-s-about").innerHTML=about(r)+(f>0?`<p class="o1-soft">شركة ${$D(T.CO[STYLE[f]].name)} تبدأ في ${$D(R.NAMES[HOMES[0]])} بدلًا من ذلك.</p>`:"");st.q(".o1-s-lv").textContent=$D(LEVEL[level][1])};
  show();let hint=null;if(B){const z=st.e.parentElement,b=z.querySelector(".o1-board");hint=el("<p class=\"o1-s-hint\">انقر على المنطقة التي تريد أن تبدأ فيها.</p>");z.append($D(hint));z.classList.add("pick");hint.style.top=Math.max(8,b?b.getBoundingClientRect().top-z.getBoundingClientRect().top-hint.offsetHeight-4:8)+"px";B.go&&B.go(null,st.view());(async()=>{while(open){const n=await ctx.pickRegion();if(open&&Number.isInteger(n)&&n>=0&&n<R.NR&&n!==r)choose(n)}})()}
  for(const b of st.e.querySelectorAll("[data-l]"))b.addEventListener("click",()=>{level=+b.dataset.l;for(const x of st.e.querySelectorAll("[data-l]"))x.setAttribute("aria-pressed",x===b);st.snd("tap");st.q(".o1-s-lv").textContent=$D(LEVEL[level][1])});
  const x=await st.press(false);open=false;if(hint){hint.parentElement.classList.remove("pick");hint.remove()}if(B){B.mark&&B.mark(null);B.go&&B.go(null)}await st.close();return x==="back"?null:{homes:settle(r),seed:seed(),level:keep(level)}}

// ---------- broke: what happened, what cost the most, how it goes on
const COST={fuel:["fuel","الوقود"],bought:["power","كهرباء من السوق"],hire:["shield","كهرباء مستأجرة"],keep:["work","العناية بالمحطات"],lines:["mast","الخطوط"],interest:["money","الفوائد"]};
export async function broke(ctx){
  const S=ctx.S,n=(S.news.find(x=>x[0]==="broke"&&x[1].c===0)||[0,{n:0}])[1].n,a=S.last&&S.last.acc[0]||{},l=Object.keys(COST).map(k=>[k,-(a[k]||0)]).filter(x=>x[1]>0).sort((p,q)=>q[1]-p[1]).slice(0,3),top=l.length?l[0][1]:1,ICONS={fuel:"heat",bought:"power",hire:"shield",keep:"crew",lines:"mast",interest:"money"};
  const st=stage(ctx,{id:"broke",title:"شركتك مفلسة",sub:"زاد دَينك على نفقات سنتين.",pic:"",cls:"broke",
    body:`<div class="o1-s-say bad"><p>${n===0?"غادرك نصف منازلك.":(n===1?"باع المجلس إحدى محطاتك، وغادرك نصف منازلك.":`باع المجلس ${$P(n,"محطة واحدة|محطتين|# محطات|# محطة")} من محطاتك، وغادرك نصف منازلك.`)}</p><p class="o1-soft">تبدأ من جديد بلا دَين.</p></div>${l.length?`<h3 class="o1-s-h">أكثر ما كلّفك في السنة الماضية</h3><ul class="o1-s-costs">${l.map(([k,v])=>`<li>${$D(ic(ICONS[k],22))}<b>${$D(COST[k][1])}</b><span class="o1-meter"><i style="width:${Math.max(3,100*v/top)}%"></i></span><span class="o1-num">${$D(num(v))}</span></li>`).join("")}</ul>`:""}<h3 class="o1-s-h">ما يفيد الآن</h3><ul class="o1-s-tips"><li>${$D(ic("clock",22))}<p>أعطِ أمرًا واحدًا في كل مرة إلى أن يصبح مالُك فوق الصفر.</p></li><li>${$D(ic("tag",22))}<p>رفع السعر درجة واحدة يجلب المال. ستتذمر منازلك قليلًا.</p></li><li>${$D(ic("co",22))}<p>الشركة الصغيرة تدفع نصف ثمن المحطة الجديدة.</p></li></ul>`,foot:go("ابدأ من جديد")});
  st.snd("lost");await st.press();await st.close()}

// ---------- the end
const span=(S,a,b)=>{const p=S.hist.find(x=>x[0]===a),q=S.hist.find(x=>x[0]===b);return p&&q?q[5]-p[5]:0};
function reasons(S,how){                                           // what decided the game: at most three sentences, all made from the numbers of this game
  const l=[],h=S.hist||[],t=G.table(S),win=t[0].c,all=[0,1,2,3].map(c=>S.co[c].crowns),count=(c,k)=>all[c].filter(x=>x[1]===k).length,late=S.y>=2050?[0,1,2,3].map(c=>R.sum(all[c].filter(x=>x[0]===2050).map(x=>x[2]))):[0,0,0,0],before=t.map(x=>({c:x.c,p:x.points-late[x.c]})).sort((a,b)=>b.p-a.p);
  if(how==="lost"){
    const g=[[1850,1890],[1890,1930],[1930,1970],[1970,2010],[2010,2050]].map(([a,b],i)=>{const f=h.filter(x=>x[0]>=a&&x[0]<=b);return[f.length>1?f[f.length-1][5]-(i?f[0][5]:0):0,a,Math.min(b,S.y)]}).sort((a,b)=>b[0]-a[0])[0];
    if(g&&g[0]>0)l.push(`<p>معظم CO2 انبعث بين ${$D(g[1])} و${$D(g[2])}: ${$D(num(g[0],3))} مليون طن.</p>`);
    const p=S.done.co2,q=S.done.coal;l.push(!p||!p[1]?"<p>لم يضع المجلس سعرًا على CO2 قط.</p>":"<p>سعر CO2 جاء متأخرًا أو كان أقل مما يلزم.</p>");if(q&&!q[1])l.push("<p>صوّت المجلس لصالح الاستمرار في الفحم.</p>");
    const k=S.plants.filter(x=>R.KIND[x.k].fuel==="coal").length;if(k)l.push(k===1?"<p>محطة فحم واحدة كانت لا تزال تعمل في النهاية.</p>":`<p>${$P(k,"محطة فحم واحدة كانت لا تزال تعمل|محطتا فحم كانتا لا تزالان تعملان|# محطات فحم كانت لا تزال تعمل|# محطة فحم كانت لا تزال تعمل")} في النهاية.</p>`);return l.slice(0,3)}
  const w=win===0;
  if(before[0].c!==win&&late[win])l.push(w?`<p>شركة ${$D(name(S,before[0].c))} تصدّرت حتى الأسبوع الأخير، الذي أعطاك ${$P(late[0],"نقطة واحدة|نقطتين|# نقاط|# نقطة")}.</p>`:before[0].c===0?`<p>كنت المتصدّر حتى الأسبوع الأخير، الذي أعطى غيرك ${$P(late[win],"نقطة واحدة|نقطتين|# نقاط|# نقطة")}.</p>`:`<p>شركة ${$D(name(S,win))} كانت متأخرة حتى الأسبوع الأخير، الذي أعطاها ${$P(late[win],"نقطة واحدة|نقطتين|# نقاط|# نقطة")}.</p>`);
  else{const k=["big","safe","cheap","clean"].map(k=>[count(win,k),k]).sort((a,b)=>b[0]-a[0])[0];if(k[0]>1)l.push(w?{big:`<p>كنت الأكبر ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`,safe:`<p>كنت الأكثر أمانًا ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`,cheap:`<p>كنت الأرخص ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`,clean:`<p>كنت الأنظف ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`}[k[1]]:{big:`<p>شركة ${$D(name(S,win))} كانت الأكبر ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`,safe:`<p>شركة ${$D(name(S,win))} كانت الأكثر أمانًا ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`,cheap:`<p>شركة ${$D(name(S,win))} كانت الأرخص ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`,clean:`<p>شركة ${$D(name(S,win))} كانت الأنظف ${$P(k[0],"مرة واحدة|مرتين|# مرات|# مرة")}.</p>`}[k[1]])}
  if(h.length){const top=h.reduce((a,b)=>b[1]>a[1]?b:a),end=100*R.homesOf(S,0);const mis=["big","safe","cheap","clean"].filter(k=>!count(0,k));
    if(!w&&mis.length&&mis.length<4){const k=mis[0];l.push({big:"<p>لم تكن شركتك الأكبر قط.</p>",safe:"<p>لم تكسب قط تاج الكهرباء الأكثر أمانًا.</p>",cheap:"<p>لم تكسب قط تاج السعر الأدنى.</p>",clean:"<p>لم تكسب قط تاج الهواء الأنظف.</p>"}[k])}
    l.push(top[1]/10-end>3?`<p>في ${$D(top[0])} كنت تخدم ${$D(Math.round(top[1]/10))}% من كل المنازل، وفي النهاية ${$D(Math.round(end))}%.</p>`:`<p>في النهاية تخدم ${$D(Math.round(end))}% من كل المنازل، كما في أفضل سنواتك.</p>`)}
  const coal=S.done.coal,left=R.limit(S)-S.used;l.push(coal&&coal[1]&&left<500?`<p>قانون سنة ${$D(coal[0])} ضد الفحم أنقذ رصيد CO2.</p>`:`<p>بقي ${$D(num(left,3))} مليون طن في رصيد CO2.</p>`);return l.slice(0,3)}
export async function end(ctx,how){
  const S=ctx.S,t=G.table(S),lost=how==="lost",win=t[0].c,place=t.findIndex(x=>x.c===0),E=T.END||{},styles=S.co.map(o=>o.style),h=[...(S.hist||[]).filter(x=>x[0]<S.y),G.row(S)];ctx.sound&&ctx.sound.end&&ctx.sound.end(!lost&&win===0);
  const title=lost?E.lost&&E.lost.title||"نفد رصيد CO2":win===0?E.first&&E.first.title||"أنت الفائز":`الفائز: ${$D(name(S,win))}`,sub=lost?`في ${$D(S.y)} تخسر الشركات الأربع كلها.`:win===0?E.first&&E.first.text||"200 سنة، ولم يفعلها أحد أفضل منك.":place===3?E.last&&E.last.text||"أنت الرابع من أربعة.":place===2?E.third&&E.third.text||"أنت الثالث من أربعة.":E.second&&E.second.text||"أنت الثاني من أربعة.";
  const crowns=c=>{const n={};for(const[,k]of S.co[c].crowns)n[k]=(n[k]||0)+1;const I={big:"hm",safe:"shield",cheap:"tag",clean:"leaf"};return Object.keys(I).filter(k=>n[k]).map(k=>`<span>${$D(ic(I[k],16))}${$D(n[k])}</span>`).join("")||"<span>بلا تاج</span>"};
  const row=(x,i)=>`<li class="o1-s-fin${x.c===0?" me":""}" data-i="${i}"><b class="o1-s-pl">${lost?"":($D(i+1))}</b>${$D(face(S.co[x.c]))}<div><b>${$D(T.CO[S.co[x.c].style].name)}</b><small class="o1-s-cr">${$D(crowns(x.c))}</small></div><span class="o1-s-hm"><b>${$D(pct(x.homes))}</b><small>المنازل</small></span><span class="o1-s-pt"><b>${$D(x.points)}</b><small>${x.points===1?"نقطة":"نقاط"}</small></span></li>`;
  const st=stage(ctx,{id:"end",title,sub,pic:lost?"lost":"won",cls:"end "+(lost?"lost":"won"),top:false,
    body:`<ol class="o1-s-table">${t.map(row).join("")}</ol><div class="o1-s-more"><h3 class="o1-s-h">ما حسم اللعبة</h3><div class="o1-s-why">${reasons(S,how).join("")}</div>${h.length>2?`<h3 class="o1-s-h">المنازل خلال 200 سنة</h3><div class="o1-s-chart a"></div><h3 class="o1-s-h">رصيد CO2 <small>الحد ${$D(num(R.limit(S),4))} مليون طن</small></h3><div class="o1-s-chart b"></div><div class="o1-s-read" aria-hidden="true"></div><div class="o1-s-slide y"><input type="range" min="0" max="${h.length-1}" value="${h.length-1}" step="1" aria-label="السنة"></div><details class="o1-s-tab"><summary>الأرقام في جدول</summary><div><table><thead><tr><th scope="col">السنة</th>${styles.map(s=>`<th scope="col">${$D(T.CO[s].short)}</th>`).join("")}<th scope="col">CO2</th></tr></thead><tbody>${h.filter((r,i)=>i%4===1||i===h.length-1).map(r=>`<tr><th scope="row">${$D(r[0])}</th>${[1,2,3,4].map(i=>`<td>${$D(Math.round(r[i]/10))}%</td>`).join("")}<td>${$D(num(r[5],3))}</td></tr>`).join("")}</tbody></table></div></details>`:""}<button type="button" class="o1-b quiet" data-to="look">انظر إلى اللوحة</button></div>`,
    foot:skipper});skippable(st);
  const paint=()=>{const w=Math.min(620,st.body.clientWidth-parseFloat(getComputedStyle(st.body).paddingLeft)*2);if(h.length<3||w<50)return;st.q(".o1-s-chart.a").innerHTML=$D(shares(h,styles,{w,h:170}));st.q(".o1-s-chart.b").innerHTML=$D(account(h,R.limit(S),{w,h:112}));const r=st.q('input[type="range"]'),read=()=>{const q=h[+r.value],x=xOf(h,q[0],w);for(const u of st.e.querySelectorAll(".o1-s-chart .cu")){u.setAttribute("x1",x);u.setAttribute("x2",x)}r.style.setProperty("--v",100*r.value/(h.length-1)+"%");st.q(".o1-s-read").innerHTML=`<b>${$D(q[0])}</b>${styles.map((s,c)=>`<span>${$D(emblem(s,14))}${$D(Math.round(q[1+c]/10))}%</span>`).join("")}<span>${$D(ic("co2",18))}${$D(num(q[5],3))}</span>`;r.setAttribute("aria-valuetext",`${$D(q[0])}: لك ${$D(Math.round(q[1]/10))}% من كل المنازل، وCO2 حتى الآن ${$D(num(q[5],3))} مليون طن`)};r.oninput=read;read();
    for(const u of st.e.querySelectorAll(".o1-s-chart svg")){const f=v=>{const b=u.getBoundingClientRect();r.value=Math.round(Math.max(0,Math.min(1,(v.clientX-b.left)/(b.width-34)))*(h.length-1));read()};u.addEventListener("pointerdown",f);u.addEventListener("pointermove",v=>{if(v.pointerType==="mouse"||v.buttons)f(v)})}};
  paint();addEventListener("resize",paint);
  // the table fills from the fourth to the first
  const more=st.q(".o1-s-more"),rows=[...st.e.querySelectorAll(".o1-s-fin")];st.e.classList.add("wait");more.hidden=true;
  if(lost){st.snd("lost");await st.wait(900);rows.forEach(r=>r.classList.add("on"))}else for(let i=3;i>=0;i--){await st.wait(i===0?1300:650);rows[i].classList.add("on");st.snd(i?"vote":t[0].c===0?"won":"crown",{pitch:(3-i)*2})}
  await st.wait(500);st.e.classList.remove("wait");more.hidden=false;st.set(undefined,`<div class="o1-s-two">${$D(go("منطقة أخرى","new","alt"))}${$D(go("العب من جديد","again"))}</div>`);paint();st.say(`${title}. ${sub}`);st.calm();const x=await st.press();removeEventListener("resize",paint);await st.close();return x}
/* made by a program from /assets/js/game/one/end-view.js, sha256 01928376f3a660fc */
