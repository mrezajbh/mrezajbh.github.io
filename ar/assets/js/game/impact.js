import{$D,$P}from"../i18n.js";// The three live meters. Use the same completed/ordered snapshots as the
// science missions, and send every investment through the normal crew queue.
import * as E from "./engine.js";
import {G} from "./data.js";
import {K, ALL, AREA} from "./state.js";
import {copyP} from "./live.js";
import {life, limit, check} from "./goals.js";
import {pic, short} from "./dock.js";
import {parse} from "./pieces.js";
import {face} from "./cast.js";
import {ic} from "./icons.js";
import {amount, esc, eur, mt, pct, sig} from "./fmt.js";
import {signed as withSign} from "./join.js";

const sum = list => list.reduce((a,b) => a+b, 0);
const decimals = (x, n) => (+x.toFixed(n)).toLocaleString("en-US", {maximumFractionDigits:n});
const signed = (x, f) => withSign(x > 0 ? "+" : x < 0 ? "−" : "", f(Math.abs(x)));
const change = (x, f) => Math.abs(x) < 1e-8 ? "لا تغيير" : signed(x, f);
const gas = v => Math.abs(v) >= .1 ? `⁦${$D(mt(v))} Mt⁩` : `⁦${$D(sig(v*1e6, 2))} t⁩`;
const people = x => Math.round(x*1e6).toLocaleString("en-US");
const plant = k => ({id:"k"+k, k:"n", v:k});
const button = (cmd, cls, label, content, other="") =>
  `<button type="button" class="${cls}" data-do="lv" data-v="${cmd}" data-f="lv${cmd}" aria-label="${esc(label)}" ${other}>${$D(content)}</button>`;

const pages = {
  life: ["مستوى المعيشة", "treasurer", "ما الذي يستطيع الناس تحمّله بعد دفع ثمن الطاقة؟ المؤشر يقارن الدخل المتبقي منذ 1850 بالمرجع الدنماركي التاريخي."],
  co2: ["غازات الدفيئة", "forester", "الدنمارك تُطلق غازات من الوقود والمزارع والصناعة. الغابات والتخزين والترب المستعادة يمكن أن تخفض المجموع الصافي."],
  heat: ["الاحترار العالمي", "forester", "كم كانت الأرض ستحترّ لو أطلق كل واحد بقدر ما يُطلقه ساكن في دنماركك؟ اللعبة تقيس التغير منذ 1850."]
};

// Orders that would replace another pending decision are not shortcuts.
const queued = (L,a,k,v) => L.orders.some(o => o.jobs.some(j => j.a===a && j.state!=="done" &&
  j.p.k===k && (k!=="n" || j.p.v===v)));
const measures = {
  insulate: ["i", [1,2,3,4], "اعزل المنازل"],
  pumps: ["h", [4], "ركّب مضخات حرارية"],
  farms: ["f", [3,2,1]]
};
const projects = {forest:K.forest, wind:K.wind, solar:K.sun, wet:K.wet};
const canWork = (L,a) => Number.isInteger(a) && a>=0 && a<E.A && !!L.joined[a] && L.S.t<E.N;

function option(L,type,a) {
  if (!canWork(L,a)) return null;
  const P=L.P, S=L.S, t=S.t, known=i=>!!L.now.last.known[i];
  if (type==="mend") {
    const fix=L.mends(a)?.list.find(o=>o.what.every(w=>{
      const {k,v}=parse(w.id);
      return !queued(L,a,k,v);
    }));
    if (!fix) return null;
    const pieces=fix.what.map(w=>parse(w.id));
    const name=pieces.map((p,i)=>short(p)+(fix.what[i].gw ? " · "+amount(p.v,fix.what[i].gw) : "")).join(" + ");
    return {type,a,p:pieces[0],name,Q:fix.Q,key:fix.key,build:fix.build};
  }
  if (Object.hasOwn(measures,type)) {
    const [k,choices,label]=measures[type];
    if (queued(L,a,k) || (k==="h" && [4,8].includes(P.h[a]))) return null;
    // Keep existing cuts to animal numbers and never undo a cleaner treatment.
    const values=k==="f" && P.f[a]===1 ? [4] : choices;
    const v=values.find(v=>(k==="h" || v>P[k][a]) && E.REQ[k][v].every(known));
    if (v===undefined) return null;
    const p=parse(k+v), Q=copyP(P);
    Q[k][a]=v;
    const name=k==="f" ? ["","خفّض الحيوانات إلى النصف","عالج الروث السائل","حسّن الروث السائل والعلف والحقول","حسّن العلف والترب، وأبقِ نصف الحيوانات"][v] :
      k==="i" ? `${$D(label)} · ‏المستوى ${$D(v)}` : label;
    // Crew estimates in live.js price a wall upgrade independently of
    // unrelated orders and changes to the town's growth policy.
    let build=0;
    if (k==="i") {
      const bare=E.plan(S), original=E.step(S,bare).last.cost.insulation;
      bare.i[a]=v;
      build=E.step(S,bare).last.cost.insulation-original;
    }
    return {type,a,p,name,Q,build};
  }
  if (!Object.hasOwn(projects,type)) return null;
  const k=projects[type], z=k*E.A+a, n=P.n[z], u=E.unitOf(k,a,t);
  if (!(u>0) || n<0 || n>=4000 || queued(L,a,"n",k) || !E.NEEDOF(k,a).every(known)) return null;
  const room=E.POT[a][E.KINDS[k]]-E.standing(S,k,a,t)-n*u;
  if (!(room>=u-1e-9) || E.quickly(S,k,a,P.n)<u-1e-9) return null;
  const Q=copyP(P), p=plant(k);
  Q.n[z]++;
  const name=`${{forest:"ازرع غابة",wind:"ابنِ توربينات رياح",solar:"ابنِ ألواحًا شمسية",wet:"استعِد الأرض الرطبة"}[type]} · ${amount(k,u)}`;
  return {type,a,p,Q,name,build:E.price(k,t,u,a,S,P.n)};
}

// A marginal change must use the same time basis as L.rate(true). The
// existing partial timings in L.P instead describe the accounting period.
function preview(L,o,all) {
  const Q=copyP(o.Q), P=L.P, base=all.last;
  const ready=(p,a)=>{
    const k=p.k==="n" ? p.v : E.NK+E.SETS.indexOf(p.k);
    if (p.k==="n" || E.SETS.includes(p.k)) Q.at[k*E.A+a]=0;
  };
  for (const {job} of L.works) ready(job.p,job.a);
  for (const order of L.orders) for (const j of order.jobs) ready(j.p,j.a);
  for (let i=0;i<Q.n.length;i++) if (Q.n[i]!==P.n[i]) Q.at[i]=0;
  for (const k of E.SETS) for (const a of ALL) if (Q[k][a]!==P[k][a]) ready({k},a);
  const next=E.step(L.S,Q), after=next.last;
  const service=base.area[o.a].stop;
  const restored=service ? after.area[o.a].cover[service]-base.area[o.a].cover[service] : 0;
  // Trees absorb carbon only in later years. Compare the next forest sinks
  // with no further orders, keeping delayed uptake separate from today's rate.
  let trees=0;
  if (o.type==="forest" && next.t<E.N) {
    const sink=s=>E.step(s,E.plan(s)).last.co2.forest;
    trees=sink(next)-sink(all);
  }
  return {...o,service,restored,trees,net:after.co2.net-base.co2.net, heat:(after.deg-base.deg)/10,
    living:(after.wel-base.wel)*100, cost:(after.ask-base.ask)/10/base.pop,
    shortage:after.short>base.short+1e-5,
    hit:after.area.some((x,i)=>x.to<base.area[i].to-.05)};
}

// Only run the model for a small number of candidates, once per board state.
const saved = new WeakMap();
function options(L) {
  const key=[L.S.t,L.rev,L.works.filter(w=>w.job.state==="done").length].join("/");
  const prev=saved.get(L);
  if (prev?.key===key) return prev;
  const now=L.rate(false), all=L.rate(true), R=all.last;
  const cities=ALL.filter(a=>L.joined[a]).sort((a,b)=>R.area[b].people-R.area[a].people);
  const by=weight=>cities.slice().sort((a,b)=>weight(b)-weight(a));
  const offers=[];
  function add(type,order) {
    for (const a of order) {
      const o=option(L,type,a);
      if (!o) continue;
      const x=preview(L,o,all);
      if (type==="mend" || x.trees<0 || x.net< -1e-6 || x.living>1e-6) offers.push(x);
      return;
    }
  }
  const lacks=L.lacks();
  if (lacks.length) add("mend",[lacks[0].a]);
  add("insulate",by(a=>R.area[a].need.useful));
  add("farms",by(a=>G.areas[a].farm));
  add("forest",by(a=>E.POT[a].forest-E.standing(L.S,K.forest,a,L.S.t)));
  add("wet",by(a=>E.POT[a].wet));
  add("wind",by(a=>G.areas[a].wind));
  add("solar",cities);
  add("pumps",cities.filter(a=>R.area[a].cover.light>=.995));
  const view={key,now,all,cities,offers};
  saved.set(L,view);
  return view;
}

export function applyImpact(L,type,a) {
  if (!L || L.S.t>=E.N) return false;
  if (type==="priority") {
    if (![0,1,2].includes(a) || L.habit===a) return false;
    L.habit=a;
    return true;
  }
  if (!canWork(L,a)) return false;
  const offer=options(L).offers.find(o=>o.type===type && o.a===a);
  if (!offer) return false;
  if (type==="mend") return !!L.mend(a,offer.key);
  const {p}=offer;
  return !!L.change(Q=>{
    if (p.k==="n") Q.n[p.v*E.A+a]++;
    else Q[p.k][a]=p.v;
  },p);
}

// The graphic is paired with numbers and column headings. Blue always
// represents existing infrastructure. Brass includes all queued projects.
function bars(x,y,min,max) {
  const pos=v=>1+118*(v-min)/(max-min), zero=pos(0);
  const rect=(v,h,cls)=>`<rect class="${cls}" x="${Math.min(zero,pos(v))}" y="${h}" width="${Math.abs(pos(v)-zero)}" height="6" rx="2"/>`;
  return `<svg viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 6H119M1 16H119" stroke="var(--line)" stroke-width="6"/>
    ${$D(rect(x,3,"ia-now"))}${$D(rect(y,13,"ia-plan"))}
    <path d="M${zero} 1v20" stroke="var(--mute)" vector-effect="non-scaling-stroke"/></svg>`;
}

const services=[["heat","حرارة المنازل"],["light","الإضاءة والأجهزة"],["work","العمل"],["boil","بخار الصناعة"],["travel","التنقّل"],["ships","وقود السفن والآلات"]];
function breakdown(kind,{now,all,cities}) {
  const built=now.last, later=all.last;
  let rows,heading,detail,fmt;
  if (kind==="life") {
    const coverage=(R,k)=>{
      const needed=sum(cities.map(a=>R.area[a].need[k]));
      return needed>1e-10 ? sum(cities.map(a=>R.area[a].need[k]*R.area[a].cover[k]))/needed : null;
    };
    rows=services.map(([k,n])=>[n,coverage(built,k),coverage(later,k)]).filter(r=>r[1]!==null || r[2]!==null);
    heading="الحاجات الملبّاة في بلداتك";
    detail="كل شريط يقيس كم تستطيع شبكتك أن تلبّي من الطلب.";
    fmt=x=>pct(x,x<1 && x>.98?1:0);
  } else if (kind==="co2") {
    const parts=[
      ["الوقود والواردات",x=>x.coal+x.oil+x.gas+x.peat+x.abroad],
      ["المزارع والأسمدة",x=>x.farms+x.fertiliser],
      ["الإسمنت والنفايات",x=>x.cement+x.waste],
      ["الأراضي القائمة",x=>x.land],
      ["امتصاص جديد وتخزين",x=>x.stored+x.forest+x.char+x.wet+x.carbon]
    ];
    rows=parts.map(([n,f])=>[n,f(built.co2),f(later.co2)]);
    heading="الانبعاثات الوطنية · ‏Mt من CO₂e في السنة";
    detail="القيم السالبة تخفض المجموع. اللعبة تحسب البلدات الـ 13 كلها، ومنها التي خارج شبكتك.";
    fmt=mt;
  } else {
    rows=[["CO₂ والغازات المفلورة","co2"],["الميثان","ch4"],["أكسيد النيتروز","n2o"]]
      .map(([n,k])=>[n,built.warm[k]/10,later.warm[k]/10]);
    heading="معدل الاحترار · ⁦°C⁩ في السنة";
    detail="الميثان يتحلل بسرعة نسبيًا. وخفض حادّ يمكن أن ينزل بمساهمته إلى ما دون الصفر.";
    fmt=x=>signed(x,v=>v.toFixed(4));
  }
  const numbers=rows.flatMap(r=>r.slice(1)), min=Math.min(0,...numbers), max=kind==="life"?1:Math.max(.000001,...numbers);
  const row=([n,x,y])=>`<tr><th scope="row">${$D(esc(n))}</th><td>${$D(bars(x||0,y||0,min,max))}</td><td>${x===null?"—":$D(fmt(x))}</td><td>${y===null?"—":$D(fmt(y))}</td></tr>`;
  return `<h3>${$D(heading)}</h3>
    <table class="ia-bars"><thead><tr><th colspan="2" scope="colgroup">المقياس</th><th scope="col">المبني</th><th scope="col">المطلوب</th></tr></thead>
    <tbody>${rows.map(row).join("")}</tbody></table>
    <p class="ia-muted">${$D(detail)}</p>`;
}

function indicators(L,kind,path,{now,all}) {
  const R=now.last, warming=L.S.deg+(L.now.deg-L.S.deg)*L.y/10;
  const target=limit(L.S.t,path), standard=life(now), goals=check(now,path);
  const carbonValue=x=>Math.abs(R.co2.net-target)<.05 ? decimals(x,4) : mt(x);
  const items=[
    ["life",pct(standard,Math.abs(standard-.99)<.0005 ? 3 : 1),"الهدف ⁨≥ 99%⁩",goals.treasurer],
    ["co2",`⁨${$D(carbonValue(R.co2.net))} Mt⁩ في السنة`,target>0?`أقل من ⁨${$D(carbonValue(target))} Mt⁩ في السنة`:"الهدف ⁨≤ 0 Mt⁩ في السنة",goals.forester],
    ["heat",`⁦${$D(warming.toFixed(warming<.1 || Math.abs(warming-1.5)<.005?3:2))} °C⁩`,"أقل من ⁨1.5 °C⁩",warming<1.5]
  ];
  const value=s=>kind==="life" ? "€"+decimals((s.wel-L.S.wel)/s.last.pop,0) :
    kind==="heat" ? `⁦${$D(signed(s.last.deg/10,v=>v.toFixed(4)))} °C⁩` : `⁦${$D(mt(s.last.co2.net))} Mt⁩`;
  const metric=kind==="life"?"الدخل بعد الطاقة لكل شخص كل سنة":kind==="heat"?"التغير في درجة الحرارة العالمية كل سنة":"صافي CO₂e كل سنة";
  return `<div class="ia-tabs">${items.map(([k,v,goal,ok])=>
    button("why:"+k,"ia-tab",`${pages[k][0]} ${v}، ${goal}`,
      `${$D(ic(k,23))}<span>${$D(pages[k][0])}</span><b>${$D(v)}</b><small class="${ok?"ia-good":"ia-bad"}">${$D(goal)}</small>`,
      k===kind?'aria-current="true"':"")).join("")}</div>
    <div class="ia-rise"><span>${$D(metric)}</span><strong>${$D(value(now))}</strong>${$D(ic("next",18))}<strong>${$D(value(all))}</strong>
    <small>المبني</small><small>مع الأوامر</small></div>`;
}

function card(L,o,kind) {
  const {a,p,type,name,build,net,cost,heat,living}=o, town=esc(AREA[a]);
  const tip=o.shortage?"قد يتجاوز ميزانية الطاقة":o.hit?"قد يبطئ نمو البلدة":build>L.money+1e-6?"ينتظر التمويل":"";
  const value=kind==="life"?change(living,v=>`${$P(sig(v,2),"نقطة واحدة|نقطتان|# نقاط|# نقطة")}`):kind==="co2"?change(net,gas):change(heat,v=>`⁦${$D(sig(v,2))} °C⁩`);
  const same=Math.abs(kind==="life"?living:kind==="co2"?net:heat)<1e-8;                 // the same test as in change(), so that no shown text is compared
  const delta=same?(kind==="life"?"في مستوى المعيشة":kind==="co2"?"في CO₂e في السنة":"في الاحترار في السنة"):(kind==="life"?"مستوى المعيشة":kind==="co2"?"CO₂e في السنة":"الاحترار في السنة");
  const good=kind==="life"?living>=0:kind==="co2"?net<=0:heat<=0;
  const effect=kind==="life" ? (Math.abs(net)<1e-8 ? "الانبعاثات بلا تغيير" : `⁨${$D(change(net,gas))} CO₂e⁩ في السنة`) :
    (Math.abs(cost)<1e-8 ? "التكلفة بلا تغيير" : `${$D(change(cost,v=>"€"+sig(v,2)))} لكل شخص في السنة`);
  const note=o.trees<0 ? `${$D(gas(-o.trees))} من CO₂ تُمتص سنويًا من ${$D(E.YEAR(L.S.t+1))}` :
    o.restored>.0005 ? `تغطية ${$D(services.find(([k])=>k===o.service)[1])} ⁨+${$D(decimals(100*o.restored,1))}⁩ نقطة` : "";
  const action="impact:"+type+":"+a;
  return `<article class="ia-option"><div class="ia-art">${$D(pic(p))}</div>
    <div class="ia-info">${$D(button("impact:town:"+a,"ia-town",`اعرض ${$D(AREA[a])}`,ic("town",15)+town+ic("next",14)))}
    <h4>${$D(esc(name))}</h4><span class="ia-delta ${good?"ia-good":"ia-bad"}">${$D(value)} <small>${$D(delta)}</small></span>
    ${note?`<span class="ia-muted ia-good">${$D(note)}</span>`:""}<span class="ia-muted">${$D(effect)}${tip?` · <em>${$D(tip)}</em>`:""}</span></div>
    ${$D(button(action,"ia-invest",`اطلب: ${$D(name)} في ${$D(AREA[a])}`,
      `<b>اطلب</b><span>${build>1e-6?$D(eur(build)):"بلا رسوم مسبقة"}</span>`))}
    </article>`;
}

const source = {
  life: `اللعبة تحدّ الإنفاق على الطاقة بـ 11% من الدخل. القاعدة تستند إلى <a href="https://doi.org/10.1016/j.enpol.2016.04.039" target="_blank" rel="noopener">Fizaine وCourt (2016)</a>. كل المال بيورو عام 2025.`,
  co2: `اللعبة تحسب طنًّا واحدًا من الميثان 28 طنًّا من CO₂e وطنًّا واحدًا من أكسيد النيتروز 265. انظر <a href="https://envs.au.dk/fileadmin/envs/Emission_inventories/GHG/GHG_table.htm" target="_blank" rel="noopener">الجرد الدنماركي</a>.`,
  heat: `اللعبة تستخدم ⁨0.45 °C⁩ لكل 1,000 مليار طن من CO₂، مع تعديل منفصل لتغيرات الميثان. انظر <a href="https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf" target="_blank" rel="noopener">IPCC (2021), D.1.1</a> و<a href="https://doi.org/10.1038/s41612-021-00169-8" target="_blank" rel="noopener">Smith وآخرين (2021)</a>.`
};

export function impact(L,kind,path) {
  if (!Object.hasOwn(pages,kind) || L.S.t>=E.N) return "";
  const view=options(L), {offers,cities,now,all}=view, [title,who,description]=pages[kind];
  const score=o=>kind==="life" ? -o.living : kind==="heat" ? o.heat : o.net;
  const compare=offers.slice().sort((a,b)=>kind==="life" && a.restored!==b.restored ? b.restored-a.restored : score(a)-score(b));
  const crew=["يدوي","أقل تكلفة","أقل انبعاثات"];
  const city=cities[0], pop=sum(cities.map(a=>now.last.area[a].people));
  const label=kind==="life" ? "النقاط تقيس التغير في مستوى المعيشة الحالي مقارنة بالمرجع الدنماركي." : "تغيرات التكلفة تشمل الطاقة والمعدات والبناء.";
  return `<div class="impact">
    <div class="ia-head">${$D(face(who,"think","","fg-big"))}
    <div><h2 tabindex="-1" data-f="head">${$D(title)}</h2><p>${$D(description)}</p></div></div>
    ${$D(indicators(L,kind,path,view))}
    <div class="ia-grid"><section>
      ${$D(breakdown(kind,view))}
      <div class="ia-count">${$D(ic("town",19))}${$P(cities.length,"بلدة واحدة|بلدتان|# بلدات|# بلدة")} · ‏${$D(people(pop))} نسمة ⁨<span>${$D(ic("money",19))}${$D(eur(Math.max(0,L.money)))}</span>⁩</div>
      <h3>حين تكون الفِرق بلا عمل</h3>
      <div class="ia-crews">${crew.map((n,i)=>button("impact:priority:"+i,"",n,n,`aria-pressed="${L.habit===i}"`)).join("")}</div>
      <p class="ia-muted">${$D(["الفِرق تنتظر أوامرك.","الفِرق تعالج النقص بأصغر فاتورة طاقة.","الفِرق تختار إصلاحات ميسورة بأقل انبعاثات."][L.habit])}</p>
    </section>
    <section><h3>قارن الاستثمارات المحلية</h3>
      <p class="ia-muted">كل خيار يعرض أثره فوق الأوامر الحالية. ${$D(label)}</p>
      ${compare.length?compare.slice(0,3).map(o=>card(L,o,kind)).join(""):`<p>لا توجد ترقيات أخرى تُقترح الآن.</p>${$D(button("impact:town:"+city,"g-b",`اعرض ${$D(AREA[city])}`,`اعرض ${$D(esc(AREA[city]))}`))}`}
    </section></div>
    <div class="ia-foot"><details><summary>كيف تعمل المقارنة</summary>
    <p>المبني يعرض النتيجة السنوية مع المشاريع المكتملة. المطلوب يفترض أن كل العمل المنتظر انتهى ويعمل سنة كاملة. النتائج الفعلية تعتمد على التوقيت والميزانيات والفِرق المتاحة. العدّادات في الأعلى تستخدم العمل المكتمل. والاحترار يتبع أيضًا توقيت البناء. ${$D(source[kind])}</p>
    <p>مع كل الأوامر، تكلّف الطاقة ${$D(pct(all.last.share,1))} من الدخل الوطني. ${kind==="life"?"هدف الـ 99% يستخدم الدخل التراكمي. والمشاريع المحلية تعرض أثرها على الفترة الحالية.":""}</p></details>
    <div class="ia-links">
      <button type="button" class="g-b" data-do="why" data-v="${kind}" data-f="iaHistory">${$D(ic("list",18))} ${L.S.log.length?"التاريخ والطريقة":"عن هذا العدّاد"}</button>
      ${kind==="heat"?`<button type="button" class="g-b" data-do="earth" data-f="earth1">${$D(ic("world",20))} استكشف نموذج الأرض</button>`:""}
    </div>
    </div>
  </div>`;
}
/* made by a program from /assets/js/game/impact.js, sha256 fd5195da7c4d2b53 */
