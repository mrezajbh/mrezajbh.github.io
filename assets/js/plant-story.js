import {flight,progressAt} from './plant-tour.js';

// Only the compact fallback uses the Blender plates. Every live stop shares #stage.
const scenes=[
  ['coast','story'],['wind','wind'],['solar','solar'],
  ['storage','batteries'],['datacenter','datacenter'],['cooling','cooling'],
  ['crew','operators'],['road','transport'],['port','shipping'],['bunkering','bunkering']
];
export const views=scenes.map(([name])=>name);
export const bookmarks=scenes.map(([,slug])=>'#plant-'+slug);
const ordinal=n=>String(n).padStart(2,'0');
export const sceneCount=index=>ordinal(index+1)+' / '+ordinal(views.length);
export const stories={
  en:{
    scroll:'Scroll to explore',again:'Start again',step:'Next stop',
    manual:'Camera motion is off. Choose a stop.',loading:'Loading model',fallback:'Manual tour',
    dismiss:'Close scenes',prev:'Previous scene',next:'Next scene',
    jump:'Choose a scene',
    shots:[
      ['Overview',null,null,'A coastal plant with offshore turbines, solar panels and a road along the processing area.'],
      ['Wind','Offshore wind','Power cables run from the wind turbines to a platform, then ashore to the plant.','Wind turbines and an offshore platform at sunrise.'],
      ['Solar','Solar power','On land, rows of photovoltaic cells turn sunlight into electricity. The panels feed the same plant as the turbines.','Rows of blue solar panels beside the offshore wind farm.'],
      ['Batteries','Battery stations','When the turbines and panels produce more power than the site needs, the batteries charge. They can supply power when the wind drops.','A technician checks a transformer beside rows of white battery cabinets.'],
      ['Servers','Data center','Electricity powers the servers and heats the chips inside. The blue pipes bring coolant to the racks. The copper pipes carry heat away.','Rows of server racks with blue and copper pipes, gauges and hoses.'],
      ['Cooling','The cooling loop','On the roof, fans draw air across coils to cool the liquid. It flows back to the data center to pick up more heat.','Banks of rooftop fans above finned coils connected to blue and copper pipes.'],
      ['Operators','Inside the plant','Two operators inspect the electrolyzer. Here, electricity splits water into hydrogen and oxygen.','One operator points at the electrolyzer while a colleague checks a tablet.'],
      ['Transport','On the road','A tanker passes the processing units. Cars and trucks share the road along the edge of the site.','A white tanker truck and two cars on the coastal plant road.'],
      ['Shipping','Ammonia at sea','Hydrogen can be combined with nitrogen to make ammonia. At this imagined export terminal, a loading arm connects the quay to a carrier.','An ammonia carrier alongside storage tanks, cranes and a marine loading arm.'],
      ['Bunkering','Ammonia bunkering','Here the ammonia is fuel for the ship. A bunker vessel alongside the container ship transfers it through a hose between the decks.','A crane holds an orange hose between an ammonia bunker vessel and a container ship.']
    ]
  },
  da:{
    scroll:'Rul for at udforske',again:'Start forfra',step:'Næste stop',
    manual:'Kamerabevægelse er slået fra. Vælg et stop.',loading:'Indlæser model',fallback:'Manuel tur',
    dismiss:'Luk scenevalg',prev:'Forrige scene',next:'Næste scene',
    jump:'Vælg en scene',
    shots:[
      ['Overblik',null,null,'Et anlæg ved kysten med havvindmøller, solceller og en vej langs procesanlægget.'],
      ['Vind','Havvind','Kabler fører strømmen fra havvindmøllerne til en platform og derfra ind til anlægget på land.','Vindmøller og en platform på havet ved solopgang.'],
      ['Sol','Solenergi','På land omdanner rækker af solceller sollys til strøm. Solceller og vindmøller leverer strøm til det samme anlæg.','Rækker af blå solpaneler ved havvindmølleparken.'],
      ['Batterier','Batterianlæg','Når vindmøller og solceller leverer mere strøm, end der er brug for, lades batterierne op. De kan levere strøm igen, når vinden lægger sig.','En tekniker ser en transformer efter ved rækker af hvide batteriskabe.'],
      ['Servere','Datacenter','Strømmen driver serverne og opvarmer deres chips. De blå rør fører kølevæske til serverne, og kobberrørene leder varmen væk.','Rækker af servere med blå rør, kobberrør, manometre og slanger.'],
      ['Køling','Kølekredsløbet','På taget trækker ventilatorer luft gennem kølefladerne. Den afkølede væske løber tilbage til datacentret og optager igen varme.','Ventilatorer over køleflader på taget med blå rør og kobberrør.'],
      ['Drift','Inde i anlægget','To operatører ser elektrolysøren efter. Her bruges elektricitet til at spalte vand til brint og ilt.','En operatør peger på elektrolysøren, mens en kollega kigger på en tablet.'],
      ['Transport','På vejen','En tankvogn kører forbi procesanlæggene. Personbiler og lastbiler deler vejen langs kanten af området.','En hvid tankvogn og to personbiler på vejen ved kysten.'],
      ['Skib','Ammoniak til søs','Brint og kvælstof kan omdannes til ammoniak. På denne tænkte eksportterminal forbinder en lastearm kajen med et tankskib.','Et ammoniakskib ligger ved kajen med lagertanke, kraner og en lastearm.'],
      ['Bunkring','Bunkring af ammoniak','Her er ammoniakken skibets brændstof. Et bunkerskib ligger langs siden af containerskibet og overfører ammoniak gennem en slange mellem dækkene.','En kran holder en orange slange mellem et bunkerskib med ammoniak og et containerskib.']
    ]
  },
  ar:{
    scroll:'مرّر للاستكشاف',again:'ابدأ من جديد',step:'المحطة التالية',
    manual:'حركة الكاميرا متوقفة. اختر مشهدًا.',loading:'جارٍ تحميل النموذج',fallback:'جولة يدوية',
    dismiss:'إغلاق قائمة المشاهد',prev:'المشهد السابق',next:'المشهد التالي',
    jump:'اختر مشهدًا',
    shots:[
      ['المحطة',null,null,'محطة ساحلية بها توربينات رياح بحرية وألواح شمسية وطريق بجانب وحدات المعالجة.'],
      ['الرياح','رياح البحر','تنقل الكابلات الكهرباء من توربينات الرياح إلى منصة بحرية، ثم إلى المحطة على اليابسة.','توربينات الرياح والمنصة البحرية عند شروق الشمس.'],
      ['الشمس','الطاقة الشمسية','تحوّل صفوف الخلايا الكهروضوئية ضوء الشمس إلى كهرباء. وتغذّي الألواح المحطة نفسها التي تغذّيها توربينات الرياح.','صفوف من الألواح الشمسية الزرقاء قرب مزرعة الرياح البحرية.'],
      ['البطاريات','محطات البطاريات','تُشحن البطاريات عندما يتجاوز إنتاج التوربينات والألواح الشمسية حاجة الموقع إلى الكهرباء. وعندما تخفّ الرياح، يمكن للبطاريات أن تمدّ الموقع بالكهرباء.','فنّي يفحص محوّلًا كهربائيًا بجانب صفوف من خزائن البطاريات البيضاء.'],
      ['الخوادم','مركز البيانات','تشغّل الكهرباء الخوادم فتسخن الرقائق داخلها. تنقل الأنابيب الزرقاء سائل التبريد إلى رفوف الخوادم، وتحمل الأنابيب النحاسية الحرارة بعيدًا عنها.','صفوف من الخوادم بجانب أنابيب زرقاء ونحاسية ومقاييس ضغط وخراطيم.'],
      ['التبريد','دائرة التبريد','على السطح، تسحب المراوح الهواء عبر ملفات التبريد لخفض حرارة السائل. ثم يعود السائل إلى مركز البيانات ليمتصّ المزيد من الحرارة.','مجموعات من المراوح فوق ملفات تبريد على السطح متصلة بأنابيب زرقاء ونحاسية.'],
      ['التشغيل','داخل المحطة','يفحص اثنان من فريق التشغيل المحلّل الكهربائي. هنا تفصل الكهرباء الماء إلى هيدروجين وأكسجين.','أحد المشغّلين يشير إلى المحلّل الكهربائي وزميله يتفقّد جهازًا لوحيًا.'],
      ['النقل','على الطريق','تمرّ شاحنة صهريج بجانب وحدات المعالجة على الطريق الذي تشترك فيه السيارات والشاحنات عند طرف المحطة.','شاحنة صهريج بيضاء وسيارتان على طريق المحطة الساحلي.'],
      ['الشحن','شحن الأمونيا','يمكن إنتاج الأمونيا من الهيدروجين والنيتروجين. في نموذج محطة التصدير هذا، تربط ذراع التحميل الرصيف بناقلة الأمونيا.','ناقلة أمونيا راسية بجانب خزانات ورافعات وذراع تحميل.'],
      ['التموين','تزويد السفن بالأمونيا','هنا تستخدم سفينة الحاويات الأمونيا وقودًا. ترسو سفينة تموين بجانبها وتنقل إليها الأمونيا عبر خرطوم يصل بين السفينتين.','رافعة تحمل خرطومًا برتقاليًا يصل سفينة تموين بالأمونيا بسفينة حاويات.']
    ]
  }
};

export function sceneImage(index,width){
  if(!views[index]||![960,1600,2400].includes(width))throw new RangeError('Invalid plant scene');
  return new URL('../img/plant/story/'+views[index]+'-'+width+'.webp',import.meta.url).href;
}

export function neighboring(index,direction){
  return (index+direction+views.length)%views.length;
}

const symbols={
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  down:'M12 3v18m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',
  prev:'M14 5L7 12l7 7',next:'M10 5l7 7-7 7',close:'M5 5l14 14m0-14L5 19'
};
function icon(key){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  path.setAttribute('d',symbols[key]);svg.append(path);return svg;
}
function make(tag,cls='',text=''){
  return Object.assign(document.createElement(tag),{className:cls,textContent:text});
}
function btn(name,cls,key){
  const b=make('button',cls);b.type='button';
  if(key){b.title=name;b.setAttribute('aria-label',name);b.append(icon(key))}
  return b;
}

export function plantStory(host,research,load){
  if(!host||host.querySelector('.ps-strip'))return;
  const w=stories[document.documentElement.lang]||stories.en,rtl=document.documentElement.dir==='rtl';
  const $=q=>host.querySelector(q),art=$('.ps-art'),foot=$('.ps-foot'),frame=$('.ps-frame'),poster=art.querySelector('img');
  const cover=poster.src;
  const title=$('.ps-storyline h2'),body=$('.ps-storyline p'),first=[title.textContent,body.textContent];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width: 1099px)');
  const stage=research.querySelector('#stage'),home=document.createComment('research viewer');
  const connection=navigator.connection,save=connection?.saveData;
  const status=make('span','ps-count');status.dir='ltr';
  const meta=make('div','ps-meta'),hint=make('span','ps-hint',w.loading);
  const primary=btn('','ps-go'),strip=make('div','ps-strip');
  const bar=make('div','ps-bar'),meter=make('div','ps-meter');
  const back=btn(w.prev,'ps-round ps-direction','prev'),forward=btn(w.next,'ps-round ps-direction','next');
  const menu=make('dialog','ps-menu'),dismiss=btn(w.dismiss,'ps-round','close'),choose=btn('','ps-choose');
  let active=-1,position=0,live,borrowed=false,loading=false,failed=!!save,tick=0;
  // A direct link below the tour must not acquire several screens of extra
  // height while the browser is still scrolling to its initial fragment.
  let deferred=!['','#main','#studio','#plant-tour',...bookmarks].includes(location.hash);
  let previousY=scrollY;
  const last=views.length-1;
  meta.append(status,$('.ps-tag'),hint);$('.ps-main').prepend(meta);
  $('.ps-actions').prepend(primary);foot.append(meter,bar);
  const links=w.shots.map(([name],i)=>{
    const b=btn('','ps-tab');
    b.append(make('span','ps-number',ordinal(i+1)),make('span','ps-name',name));
    b.onclick=()=>{if(menu.open)menu.close();select(i)};strip.append(b);return b;
  });
  menu.setAttribute('aria-label',w.jump);
  menu.append(make('strong','',w.jump),dismiss);host.append(menu);
  choose.setAttribute('aria-haspopup','dialog');choose.append(icon('grid'),make('span','',w.jump));
  choose.onclick=()=>{menu.showModal();links[active].focus()};
  dismiss.onclick=()=>menu.close();
  menu.onclick=e=>{
    if(e.target!==menu)return;
    const r=menu.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close();
  };
  strip.setAttribute('role','group');strip.setAttribute('aria-label',w.jump);
  bar.append(strip,choose,back,forward);
  function layout(){
    const picker=compact.matches&&typeof menu.showModal==='function';
    const fromTab=links.includes(document.activeElement);
    const fromPicker=menu.open||document.activeElement===choose;
    choose.hidden=!picker;
    if(picker){
      menu.append(strip);
      if(fromTab)choose.focus({preventScroll:true});
    }else{
      if(menu.open)menu.close();
      bar.prepend(strip);
      if(fromPicker)links[active].focus({preventScroll:true});
    }
  }
  compact.addEventListener('change',layout);layout();
  const manual=()=>reduced.matches||failed;
  function paint(i){
    active=i;
    const [,headline,desc,alt]=w.shots[i];
    status.textContent=sceneCount(i);
    title.textContent=headline||first[0];body.textContent=desc||first[1];
    links.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    host.dataset.view=views[i];
    primary.replaceChildren(make('span','',i===last?w.again:i||manual()?w.step:w.scroll),
      icon(i===last?'up':manual()?'next':'down'));
    if(failed){
      const source=i?sceneImage(i,960):cover;
      if(poster.src!==source)poster.src=source;
      poster.alt=alt;
    }
  }
  // One WebGL canvas. Leave the research text and controls where the lab expects
  // them and hand its camera back as soon as the opening section is out of sight.
  function claim(){
    if(!live||borrowed)return;
    stage.replaceWith(home);art.append(stage);borrowed=true;
    live.size();live.present(flight(position));
    live.draw?.(performance.now());
    host.classList.add('ps-ready');
  }
  function release(){
    if(!borrowed)return;
    borrowed=false;home.replaceWith(stage);live.size();
    const stop=research.querySelector('#dock [aria-pressed="true"]')?.dataset.k;
    if(stop)live.show(stop);
    else live.present(flight(0));
    live.present(null);
    host.classList.remove('ps-ready');
  }
  function update(p){
    const changed=Math.abs(p-position)>.00001;
    position=p;
    const i=Math.round(p);
    if(active!==i)paint(i);
    meter.style.setProperty('--pos',(100*(p+1)/views.length)+'%');
    if(borrowed&&changed)live.present(flight(p));
  }
  function distance(){
    const top=parseFloat(getComputedStyle(frame).top)||0;
    const start=host.getBoundingClientRect().top;
    return {start,top,travel:host.offsetHeight-frame.offsetHeight};
  }
  let pinnedTravel=0;
  function sync(){
    tick=0;
    const {start,top,travel}=distance();
    const returning=scrollY<previousY;
    previousY=scrollY;
    if(deferred&&returning&&start+host.offsetHeight>top+24){
      deferred=false;
      if(!manual()){
        // Enter from the last stop without shifting the visible profile.
        // A direct jump to the page top instead opens the overview.
        host.classList.add('ps-track');
        if(scrollY>1)window.scrollTo({top:previousY+distance().travel,behavior:'instant'});
        schedule();return;
      }
    }
    pinnedTravel=!manual()&&start<=top+1&&start+travel>=top-1?travel:0;
    if(start+host.offsetHeight<=top+1||start>innerHeight+50){release();return}
    if(!manual()&&!deferred)update(progressAt(start,top,travel));
    if(!failed&&!loading){
      loading=true;
      load().then(api=>{
        if(!api?.present){unavailable();return}
        live=api;hint.textContent='';sync();
      }).catch(unavailable);
    }
    claim();
  }
  function schedule(){if(!tick)tick=requestAnimationFrame(sync)}
  function scrollToPosition(p,{start,top,travel}){
    const dest=scrollY+start-top+travel*p/last;
    window.scrollTo({top:dest,behavior:'instant'});
  }
  // Rotation changes the distance of the scroll track. Preserve a mid-flight
  // view only while pinned, leaving the profile and research pages untouched.
  function resize(){
    if(pinnedTravel&&!manual()){
      const current=distance();
      if(Math.abs(current.travel-pinnedTravel)>1)scrollToPosition(position,current);
    }
    schedule();
  }
  function mode(){
    host.classList.toggle('ps-track',!manual()&&!deferred);
    host.classList.toggle('ps-fallback',failed);
    hint.textContent=failed?w.fallback:live?'':w.loading;
    paint(active<0?0:active);
  }
  function unavailable(){
    const {start,top,travel}=distance(),y=scrollY;
    failed=true;
    mode();
    // A skip during loading should stay at the same place below the model.
    if(travel>0&&start<top)window.scrollTo({top:y-Math.min(top-start,travel),behavior:'instant'});
  }
  function bookmarkAt(hash){
    history.replaceState(history.state,'',hash);
    // Replacing a bookmark skips hashchange. Keep the category menu in sync.
    window.dispatchEvent(new Event('site:locationchange'));
  }
  function select(index,bookmark=true){
    const i=Math.max(0,Math.min(index,last));
    if(deferred){deferred=false;mode()}
    if(bookmark)bookmarkAt(bookmarks[i]);
    // Native scrolling keeps wheel, page keys, scrollbar and touch in sync.
    scrollToPosition(i,distance());
    if(borrowed&&position===i)live.present(flight(i));
    update(i);schedule();
  }
  const jump=()=>{
    const i=location.hash==='#plant-tour'?0:bookmarks.indexOf(location.hash);
    if(i>=0)select(i,false);
  };
  primary.onclick=()=>select(active===last?0:active+1);
  back.onclick=()=>select(neighboring(active,-1));
  forward.onclick=()=>select(neighboring(active,1));
  host.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||menu.open)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();select(neighboring(active,(e.key==='ArrowRight')!==rtl?1:-1));
    }
  });
  // Skip the entire pinned range without animating through every chapter.
  for(const a of host.querySelectorAll('a[href="#profile"]'))a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    e.preventDefault();bookmarkAt('#profile');
    const profile=document.getElementById('profile');
    profile.tabIndex=-1;profile.focus({preventScroll:true});
    window.scrollTo({top:scrollY+profile.getBoundingClientRect().top-distance().top,behavior:'instant'});
  });
  reduced.addEventListener('change',()=>{
    const wasHere=host.getBoundingClientRect().bottom>0;
    mode();if(wasHere)select(active,false);
  });
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('hashchange',jump);
  stage.addEventListener('webglcontextlost',()=>host.classList.remove('ps-ready'),true);
  stage.addEventListener('webglcontextrestored',()=>{if(borrowed)host.classList.add('ps-ready')},true);
  mode();jump();sync();
}
