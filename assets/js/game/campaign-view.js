// The campaign lives in the same HUD slot and dialog as a mission. All
// labels are local, and all values displayed here come from campaign.js.
import {deadlines, targets as t} from './campaign.js';
export {createCampaign, scenario} from './campaign.js';

const copy={
  en:{
    game:'Power the coast', steps:['Generation','Demand','Delivery'],
    titles:['Power the coast','Who gets the power?','Keep your promise'],
    intro:[
      'Start with Denmark in 2020. Choose one project and finish it before the deadline to earn its reward.',
      'Commit to one customer. What you install now determines the final challenge.',
      'Keep the power on while you meet the last targets. All must hold at the same time.'
    ],
    names:{sea:'Offshore wind',sun:'Solar fields',homes:'Heat pumps',hydrogen:'Electrolysers',roads:'Electric transport',fleet:'Ammonia for ships'},
    aim:{
      sea:`Build new offshore wind farms in ${t.sea} towns.`,
      sun:`Build new solar fields in ${t.sun} towns.`,
      homes:`Heat ${t.homes} towns with heat pumps. Next, electrify their cars.`,
      hydrogen:`Install electrolysers in ${t.hydrogen} towns. Next, fuel the fleet.`,
      roads:`Get heat pumps and electric cars into ${t.roads} towns and cut emissions by ${t.cut}% from the start.`,
      fleet:'Make ammonia from hydrogen. Farms get fertiliser first. The surplus goes to ships.'
    },
    bonus:{sea:'Earn an extra crew',sun:'Get one year of income early'},
    earned:{sea:'An extra crew has joined you.',sun:'You received one year of income early.'},
    hints:{
      sea:'Select Wind, sea under Power. Build on several coasts at once. Extra capacity at the same site counts once.',
      sun:'Select Solar under Power. Spread the fields across different towns. Bigger fields at the same site count once.',
      homes:'Select Heat pumps under Homes. District heat pumps count too. Add offshore wind before demand rises.',
      hydrogen:'Select Electrolyser under Power-to-X. Add offshore wind too. The plants only run on surplus power.',
      roads:'Select Electric cars under Travel in towns with heat pumps. Add offshore wind if power falls short.',
      fleet:'Select Ammonia under Power-to-X. Add more offshore wind and electrolysers if fuel deliveries stall.'
    },
    units:{sea:'New offshore sites',sun:'New solar sites',homes:'Heat pump towns',hydrogen:'New electrolyser sites',roads:'Heat pumps + EVs',fleet:'Marine ammonia / year',supply:'Power demand met',cut:'Net emissions cut'},
    select:'Choose a route',final:'Start final stage',brief:'View objectives',resume:'Back to map',leave:'Exit campaign',again:'Play again',
    won:'Coast powered',lost:'Deadline missed',proof:'Ship deliveries count only the fuel left after deducting all e-fuels. This gives a lower bound for ammonia.',
    winText:'Your network met every target. Try a different route with the other customer.',
    failText:'Time ran out with targets still to meet. Build in several towns at once to put more crews to work.',
    rules:'Game rules · This run leaves your saved game intact.',art:'Illustration',
    build:'Tap a piece, then a town or All my towns. Tap the goal to request one-time aid.',
    aid:'Use one now or save both options for later. You get one choice for the whole campaign.',
    rush:n=>`Finish active jobs (${n})`,advance:'Draw a year of income early',
    used:{rush:'Aid used · Work fast-tracked',advance:'Aid used · Income advanced'},
    stage:(n,y)=>`Stage ${n} of ${deadlines.length} · By ${y}`,
    due:y=>`By ${y}`,plan:'With orders'
  },
  da:{
    game:'Giv kysten strøm',steps:['Produktion','Forbrug','Levering'],
    titles:['Giv kysten strøm','Hvem får strømmen?','Hold dit løfte'],
    intro:[
      'Begynd i Danmark i 2020. Vælg et projekt, og gør det færdigt inden fristen for at få belønningen.',
      'Vælg en kunde. Det, du bygger nu, bestemmer den sidste udfordring.',
      'Hold lyset tændt, mens du når de sidste mål. Alle mål skal være opfyldt samtidig.'
    ],
    names:{sea:'Havvind',sun:'Solcellemarker',homes:'Varmepumper',hydrogen:'Elektrolysører',roads:'Elbiler',fleet:'Ammoniak til skibe'},
    aim:{
      sea:`Byg nye havvindmølleparker i ${t.sea} byer.`,
      sun:`Byg nye solcellemarker i ${t.sun} byer.`,
      homes:`Giv ${t.homes} byer varmepumper. Bagefter skal bilerne køre på el.`,
      hydrogen:`Byg elektrolysører i ${t.hydrogen} byer. Bagefter skal flåden have brændstof.`,
      roads:`Giv ${t.roads} byer både varmepumper og elbiler, og sænk udledningen med ${t.cut} % i forhold til starten.`,
      fleet:'Lav ammoniak af brint. Først får landbruget gødning. Resten går til skibene.'
    },
    bonus:{sea:'Få et ekstra byggehold',sun:'Få et års indtægt på forskud'},
    earned:{sea:'Du har fået et ekstra byggehold.',sun:'Du har fået et års indtægt på forskud.'},
    hints:{
      sea:'Vælg Vind, hav under Strøm. Byg ved flere kyster på én gang. Hver by tæller kun én gang.',
      sun:'Vælg Sol under Strøm. Fordel markerne på flere byer. Hver by tæller kun én gang.',
      homes:'Vælg Varmepumper under Boliger. Fjernvarme med varmepumper tæller også. Byg havvind, før forbruget stiger.',
      hydrogen:'Vælg Elektrolysør under Power-to-X. Byg også havvind. Anlæggene bruger kun overskudsstrøm.',
      roads:'Vælg Elbiler under Rejser i byer med varmepumper. Byg havvind, hvis der mangler strøm.',
      fleet:'Vælg Ammoniak under Power-to-X. Byg mere havvind og flere elektrolysører, hvis leverancerne går i stå.'
    },
    units:{sea:'Byer med ny havvind',sun:'Nye solcellemarker',homes:'Byer med varmepumper',hydrogen:'Nye elektrolyseanlæg',roads:'Varmepumper + elbiler',fleet:'Ammoniak til søs pr. år',supply:'Dækket elbehov',cut:'Fald i nettoudledning'},
    select:'Vælg en vej',final:'Start sidste etape',brief:'Vis målene',resume:'Tilbage til kortet',leave:'Afslut kampagnen',again:'Spil igen',
    won:'Kysten har strøm',lost:'Fristen er overskredet',proof:'Fra skibenes leverancer trækkes al produktion af e-brændstoffer. Det giver en nedre grænse for ammoniak.',
    winText:'Dit net nåede alle mål. Prøv en ny vej med den anden kunde.',
    failText:'Tiden løb fra dig. Byg i flere byer på én gang for at sætte flere hold i arbejde.',
    rules:'Spilleregler · Dit gemte spil bevares.',art:'Illustration',
    build:'Tryk på en brik og så på en by eller Alle mine byer. Tryk på målet for at få hjælp én gang.',
    aid:'Vælg en hjælp nu, eller gem begge muligheder til senere. Du kan kun få hjælp én gang i hele kampagnen.',
    rush:n=>`Færdiggør aktive opgaver (${n})`,advance:'Få et års indtægt på forskud',
    used:{rush:'Hjælp brugt · Arbejdet fremskyndet',advance:'Hjælp brugt · Forskud udbetalt'},
    stage:(n,y)=>`Etape ${n} af ${deadlines.length} · Senest ${y}`,
    due:y=>`Senest ${y}`,plan:'Med ordrer'
  },
  ar:{
    game:'أمدّ الساحل بالكهرباء',steps:['التوليد','الطلب','التسليم'],
    titles:['أمدّ الساحل بالكهرباء','لمن توصل الكهرباء؟','أوفِ بوعدك'],
    intro:[
      'ابدأ بالدنمارك عام 2020. اختر مشروعًا وأنجزه في الموعد المحدد لتحصل على مكافأته.',
      'اختر عميلًا واحدًا. ما تبنيه الآن يحدد التحدي الأخير.',
      'حافظ على إمدادات الكهرباء وحقق الأهداف الأخيرة كلها في آن واحد.'
    ],
    names:{sea:'الرياح البحرية',sun:'حقول الألواح الشمسية',homes:'المضخات الحرارية',hydrogen:'المحلّلات الكهربائية',roads:'السيارات الكهربائية',fleet:'أمونيا للسفن'},
    aim:{
      sea:`ابنِ مزارع رياح بحرية جديدة في ${t.sea} بلدات.`,
      sun:`أنشئ حقولًا شمسية جديدة في ${t.sun} بلدات.`,
      homes:`وفّر التدفئة بالمضخات الحرارية في ${t.homes} بلدات. بعدها حوّل سياراتها إلى الكهرباء.`,
      hydrogen:`ابنِ محلّلات كهربائية في ${t.hydrogen} بلدات. بعدها زوّد الأسطول بالوقود.`,
      roads:`وفّر المضخات الحرارية والسيارات الكهربائية معًا في ${t.roads} بلدات وخفّض الانبعاثات بنسبة ${t.cut}٪ مقارنة بالبداية.`,
      fleet:'أنتج الأمونيا من الهيدروجين. يحصل المزارعون على السماد أولًا ويذهب الفائض إلى السفن.'
    },
    bonus:{sea:'احصل على فريق بناء إضافي',sun:'احصل على دخل عام مقدّمًا'},
    earned:{sea:'انضم إليك فريق بناء إضافي.',sun:'حصلت على دخل عام مقدّمًا.'},
    hints:{
      sea:'اختر الرياح، البحر من قسم الكهرباء. ابنِ في عدة بلدات ساحلية معًا. تُحسب كل بلدة مرة واحدة.',
      sun:'اختر الشمس من قسم الكهرباء. وزّع الحقول على عدة بلدات. تُحسب كل بلدة مرة واحدة.',
      homes:'اختر المضخات الحرارية من قسم المنازل. تُحسب أيضًا مضخات تدفئة المناطق. ابنِ توربينات رياح بحرية قبل زيادة الطلب.',
      hydrogen:'اختر المحلّل الكهربائي من قسم Power-to-X. ابنِ توربينات رياح بحرية أيضًا. تعمل المحلّلات بفائض الكهرباء فقط.',
      roads:'اختر السيارات الكهربائية من قسم التنقّل في البلدات ذات المضخات الحرارية. أضف توربينات رياح بحرية إذا نقصت الكهرباء.',
      fleet:'اختر الأمونيا من قسم Power-to-X. زِد عدد توربينات الرياح البحرية والمحلّلات الكهربائية إذا تعثّر تسليم الوقود.'
    },
    units:{sea:'مواقع رياح بحرية جديدة',sun:'مواقع شمسية جديدة',homes:'بلدات بمضخات حرارية',hydrogen:'مواقع تحليل كهربائي جديدة',roads:'مضخات وسيارات كهربائية',fleet:'أمونيا السفن سنويًا',supply:'تغطية الطلب على الكهرباء',cut:'انخفاض صافي الانبعاثات'},
    select:'اختر المسار',final:'ابدأ المرحلة الأخيرة',brief:'اعرض الأهداف',resume:'العودة إلى الخريطة',leave:'مغادرة الحملة',again:'العب مجددًا',
    won:'وصلت الكهرباء إلى الساحل',lost:'انتهت المهلة',proof:'نطرح كل إنتاج الوقود الكهربائي من إمدادات السفن لنحصل على حد أدنى لكمية الأمونيا.',
    winText:'حققت شبكتك كل الأهداف. جرّب مسارًا مختلفًا مع العميل الآخر.',
    failText:'انتهت المهلة قبل تحقيق الهدف. ابنِ في عدة بلدات معًا لتشغيل مزيد من الفرق.',
    rules:'قواعد اللعبة · تبقى لعبتك المحفوظة كما هي.',art:'رسم توضيحي',
    build:'اضغط على قطعة ثم بلدة أو كل بلداتي. اضغط على الهدف لطلب المساعدة مرة واحدة.',
    aid:'اختر الآن أو احتفظ بالخيارين لوقت لاحق. يمكنك طلب المساعدة مرة واحدة فقط خلال الحملة.',
    rush:n=>`أنهِ الأعمال الجارية (${n})`,advance:'احصل على دخل عام مقدّمًا',
    used:{rush:'استُخدمت المساعدة · تسريع الأعمال',advance:'استُخدمت المساعدة · دخل مقدّم'},
    stage:(n,y)=>`المرحلة ${n} من ${deadlines.length} · بحلول ${y}`,
    due:y=>`بحلول ${y}`,plan:'مع الطلبات'
  }
};

const lang=()=>typeof document==='undefined'?'en':document.documentElement.lang;
export const exitLabel=()=> (copy[lang()]||copy.en).leave;
const ratio=r=>Math.max(0,Math.min(1,r.have/r.target));
const number=(n,language,digits=0)=>n.toFixed(digits).replace('.',language==='da'?',':'.');
function value(row,language,amount=row.have){
  const digits=row.id==='fleet'?2:['cut','supply'].includes(row.id)?1:0;
  // Keep the distinction between e.g. 98.99% and a 99% target visible.
  const below=amount<row.target-1e-9 && +amount.toFixed(digits)>=row.target;
  const n=(below?'&lt;':'')+number(amount,language,digits);
  return row.id==='fleet'?n+' TWh':['cut','supply'].includes(row.id)?n+'%':n;
}
const pair=(r,l)=>`<bdi dir="ltr">${value(r,l).replace(' TWh','')} / ${value(r,l,r.target)}</bdi>`;
const tick='<span class="cp-ok" aria-hidden="true">✓</span>';
const arrow='<span class="cp-arrow" aria-hidden="true">→</span>';

export function strip(run,language=lang()){
  const w=copy[language]||copy.en, row=run.rows.find(r=>!r.done)||run.rows[0];
  const title=w[run.result]||(run.choice?w.select:w.units[row.id]);
  const detail=run.result?w.game:run.choice?w.steps[run.stage-1]:pair(row,language);
  const fraction=run.choice?0:Math.floor(100*run.rows.reduce((a,r)=>a+ratio(r),0)/run.rows.length);
  return `<button type="button" class="cp-strip" data-do="lv" data-v="brief" data-f="lvbrief" title="${w.brief}">
    <span class="cp-n" dir="ltr">${run.stage}/${deadlines.length}</span>
    <b>${title}</b><span class="cp-more">${arrow}</span>
    <span class="cp-meter" aria-hidden="true"><i style="inline-size:${fraction}%"></i></span>
    <small>${detail}</small><small>${w.due(run.deadline)}</small>
  </button>`;
}

function track(run,w){
  return `<ol class="cp-track">${w.steps.map((name,i)=>{
    const done=run.log[i],current=run.stage===i+1;
    return `<li${done?' class="cp-complete"':current?' aria-current="step"':''}>
      ${done?tick:i+1} ${done?w.names[done.id]:name}
    </li>`;
  }).join('')}</ol>`;
}

function card(id,w){
  return `<button type="button" data-do="lv" data-v="route:${id}" data-f="cp-${id}" class="cp-choice cp-${id}">
    <span class="cp-image"><small>${w.art}</small></span>
    <span class="cp-body"><b>${w.names[id]}${arrow}</b><span>${w.aim[id]}</span>
    ${w.bonus[id]?`<strong>${w.bonus[id]}</strong>`:''}</span>
  </button>`;
}

function metrics(rows,w,l){
  return `<ul class="cp-metrics">${rows.map(r=>{
    const preview=r.planned!=null && value(r,l,r.planned)!==value(r,l);
    return `<li><span>${r.done?tick:''}${w.units[r.id]}</span><b>${pair(r,l)}</b>
      <span class="cp-meter" aria-hidden="true"><i style="inline-size:${100*ratio(r)}%"></i></span>
      ${preview?`<small>${w.plan} <bdi dir="ltr">${value(r,l,r.planned)}</bdi></small>`:''}</li>`;
  }).join('')}</ul>`;
}

function assistance(run,w){
  if(run.aid)return `<p class="cp-earned">${tick}${w.used[run.aid]}</p>`;
  if(run.result||run.choice)return '';
  const action=(id,label,enabled)=>`<button type="button" data-do="lv" data-v="assist:${id}" data-f="cp-${id}"${enabled?'':' disabled'}>${label}</button>`;
  return `<div class="cp-aid"><p>${w.aid}</p>
    ${action('rush',w.rush(run.working),run.working)}
    ${action('advance',w.advance,run.canAdvance)}</div>`;
}

export function panel(run,language=lang()){
  const w=copy[language]||copy.en;
  const final=run.choice && run.options.length===1;
  const choosing=run.choice&&!final, id=final?run.options[0]:run.route;
  const head=w[run.result]||(choosing?w.titles[run.stage-1]:w.names[id]);
  const intro=run.result?w[run.result==='won'?'winText':'failText']:run.choice?w.intro[run.stage-1]:w.aim[id];
  const button=(action,v,text)=>`<button type="button" class="g-b lv-b1" data-do="${action}" data-v="${v}" data-f="cp-action">${text}${arrow}</button>`;
  const action=run.result?button('campaign','',w.again):final?button('lv','route:'+id,w.final):!choosing?button('lv','shut1',w.resume):'';
  return `<section class="cp-board">
    <small class="cp-eyebrow">${w.stage(run.stage,run.deadline)}</small>
    <h2 tabindex="-1" data-f="head">${head}</h2>
    ${track(run,w)}
    ${run.choice && run.stage===2?`<p class="cp-earned">${tick}${w.earned[run.log[0].id]}</p>`:''}
    <p>${intro}</p>
    ${choosing?`<div class="cp-options">${run.options.map(k=>card(k,w)).join('')}</div>`
    :`${final?`<p>${w.aim[id]}</p>`:''}${metrics(run.rows,w,language)}
    ${!run.result||run.result==='lost'?`<p class="cp-hint">${w.hints[id]}</p>`:''}
    ${id==='fleet'?`<p class="cp-proof">${w.proof}</p>`:''}`}
    ${run.choice&&run.stage===1?`<p class="cp-instructions">${w.build}</p>`:assistance(run,w)}
    <footer>${action}<button type="button" data-do="close" class="g-lnk" data-f="cp-exit">${w.leave}</button></footer>
    <small class="cp-rules">${w.rules}</small>
  </section>`;
}
