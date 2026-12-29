// Blender plates are independent of the WebGL renderer. Keep the first view and
// the link to the original plant usable even without JavaScript or WebGL.
// Independent illustrations lead back to the plant overview in the WebGL viewer.
const scenes=[
  ['coast','story',0],['wind','wind',1],['solar','solar',2],
  ['storage','batteries',0],['datacenter','datacenter',0],['cooling','cooling',0],
  ['crew','operators',3],['road','transport',4],['port','shipping',0],['bunkering','bunkering',0]
];
export const views=scenes.map(([name])=>name);
export const poses=scenes.map(([,,pose])=>pose);
export const bookmarks=scenes.map(([,slug])=>'#plant-'+slug);
const ordinal=n=>String(n).padStart(2,'0');
export const sceneCount=index=>ordinal(index+1)+' / '+ordinal(views.length);
export const stories={
  en:{
    model:'Plant in 3D',zoom:'Zoom in',fit:'Fit image',dismiss:'Close scenes',
    play:'Play tour',pause:'Pause',resume:'Resume',again:'Replay',prev:'Previous scene',next:'Next scene',
    expand:'View full image',close:'Close full image',jump:'Choose a scene',unavailable:'Could not load this view. Please try again.',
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
    model:'Anlæg i 3D',zoom:'Zoom ind',fit:'Vis hele billedet',dismiss:'Luk scenevalg',
    play:'Start turen',pause:'Pause',resume:'Fortsæt',again:'Spil igen',prev:'Forrige scene',next:'Næste scene',
    expand:'Vis hele billedet',close:'Luk billedet',jump:'Vælg en scene',unavailable:'Billedet kunne ikke indlæses. Prøv igen.',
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
    model:'المحطة ثلاثية الأبعاد',zoom:'تكبير',fit:'إظهار الصورة كاملة',dismiss:'إغلاق قائمة المشاهد',
    play:'ابدأ الجولة',pause:'إيقاف مؤقت',resume:'متابعة',again:'إعادة الجولة',prev:'المشهد السابق',next:'المشهد التالي',
    expand:'عرض الصورة كاملة',close:'إغلاق الصورة',jump:'اختر مشهدًا',unavailable:'تعذّر تحميل الصورة. حاول مرة أخرى.',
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
  zoom:'M4 12h16M12 4v16',fit:'M4 12h16',
  play:'M7 4L20 12 7 20Z',pause:'M7 5V19M17 5V19',prev:'M14 5L7 12l7 7',next:'M10 5l7 7-7 7',
  expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',close:'M5 5l14 14m0-14L5 19',
  cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10'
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

export function plantStory(host){
  if(!host||host.querySelector('.ps-strip'))return;
  const w=stories[document.documentElement.lang]||stories.en,rtl=document.documentElement.dir==='rtl';
  const $=q=>host.querySelector(q),art=$('.ps-art'),foot=$('.ps-foot'),live=$('.ps-live');
  const title=$('.ps-storyline h2'),body=$('.ps-storyline p'),first=[title.textContent,body.textContent];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const prev=()=>move(-1),next=()=>move(1);
  function arrows(){
    const a=btn(w.prev,'ps-round ps-direction','prev'),b=btn(w.next,'ps-round ps-direction','next');
    a.onclick=prev;b.onclick=next;return [a,b];
  }
  const play=btn('','ps-play'),strip=make('div','ps-strip'),expand=btn(w.expand,'ps-round ps-expand','expand');
  const status=make('span','ps-count');status.dir='ltr';
  const bar=make('div','ps-bar'),meta=make('div','ps-meta');
  const message=make('span','ps-error');message.setAttribute('role','status');
  const tag=$('.ps-tag');
  meta.append(status,tag,expand);foot.append(bar);host.querySelector('.ps-content').prepend(meta);
  const links=w.shots.map(([name],i)=>{
    const b=btn('','ps-tab');
    b.append(make('span','ps-number',ordinal(i+1)),make('span','ps-name',name));
    b.onclick=()=>{if(menu.open)menu.close();stop();show(i)};strip.append(b);return b;
  });
  const [back,forward]=arrows();
  strip.setAttribute('role','group');strip.setAttribute('aria-label',w.jump);
  const liveTitle=live.textContent,liveText=make('span','',liveTitle);
  const menu=make('dialog','ps-menu'),dismiss=btn(w.dismiss,'ps-round','close'),choose=btn('','ps-choose');
  menu.setAttribute('aria-label',w.jump);
  menu.append(make('strong','',w.jump),dismiss);host.append(menu);
  choose.setAttribute('aria-haspopup','dialog');choose.append(icon('grid'),make('span','',w.jump));
  choose.onclick=()=>{stop();menu.showModal();links[active].focus()};
  dismiss.onclick=()=>menu.close();
  menu.onclick=e=>{
    if(e.target!==menu)return;
    const r=menu.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close();
  };
  bar.append(strip,choose,back,forward);live.replaceChildren(icon('cube'),liveText);live.before(play);live.after(message);
  // Use the very same buttons in the mobile picker, including their active state.
  const compact=matchMedia('(max-width: 1040px)');
  function layout(){
    const picker=compact.matches&&typeof menu.showModal==='function';
    choose.hidden=!picker;
    if(picker)menu.append(strip);
    else{if(menu.open)menu.close();bar.prepend(strip)}
  }
  compact.addEventListener('change',layout);layout();
  const lightbox=make('dialog','ps-lightbox'),close=btn(w.close,'ps-round','close'),large=make('img');
  const fullCaption=make('div','ps-alt'),fullBar=make('div','ps-fullbar'),[left,right]=arrows();
  const pan=make('div','ps-pan'),zoom=btn(w.zoom,'ps-round ps-zoom','zoom');
  pan.append(large);
  lightbox.setAttribute('aria-label',w.expand);lightbox.append(pan,zoom,close,fullBar);
  fullBar.append(left,fullCaption,right);document.body.append(lightbox);
  expand.hidden=typeof lightbox.showModal!=='function';
  let active=0,desired=0,rev=0,playing=false,timer,paused=false,swipe;
  const duration=7500;
  function label(){
    const text=playing?w.pause:active===views.length-1?w.again:paused?w.resume:w.play;
    play.replaceChildren(icon(playing?'pause':'play'),make('span','',text));
    play.hidden=reduced.matches;
    play.classList.toggle('ps-playing',playing);
  }
  function stop(){
    clearTimeout(timer);
    if(playing)paused=true;
    playing=false;
    strip.classList.remove('ps-running');label();
  }
  function clock(){
    clearTimeout(timer);
    strip.classList.remove('ps-running');
    if(!playing)return;
    if(active===views.length-1){stop();return}
    strip.style.setProperty('--time',duration+'ms');
    strip.classList.add('ps-running');
    timer=setTimeout(()=>show(active+1),duration);
  }
  function magnify(on){
    pan.classList.toggle('ps-detail',on);
    zoom.title=on?w.fit:w.zoom;
    zoom.setAttribute('aria-label',zoom.title);
    zoom.replaceChildren(icon(on?'fit':'zoom'));
    if(on){
      pan.scrollLeft=(pan.scrollWidth-pan.clientWidth)*.62;
      pan.scrollTop=(pan.scrollHeight-pan.clientHeight)*.5;
    }
  }
  zoom.onclick=()=>magnify(!pan.classList.contains('ps-detail'));
  function full(){
    magnify(false);
    large.alt=w.shots[active][3];large.src=sceneImage(active,2400);
    fullCaption.textContent=tag.textContent+' · '+(w.shots[active][1]||first[0]);
  }
  function paint(){
    const [,headline,desc,alt]=w.shots[active];
    status.textContent=sceneCount(active);
    title.textContent=headline||first[0];body.textContent=desc||first[1];
    art.lastElementChild.alt=alt;
    links.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
    live.dataset.pose=String(poses[active]);
    liveText.textContent=active && !poses[active]?w.model:liveTitle;
    host.dataset.view=views[active];
    if(lightbox.open)full();
    label();
  }
  async function show(i){
    const id=++rev;desired=i;
    clearTimeout(timer);message.textContent='';
    if(i===active){art.removeAttribute('aria-busy');clock();return}
    const img=make('img');
    img.alt='';img.sizes='100vw';
    img.srcset=[960,1600,2400].map(width=>sceneImage(i,width)+' '+width+'w').join(', ');
    img.src=sceneImage(i,960);
    art.setAttribute('aria-busy','true');
    try{await img.decode()}catch{
      if(id!==rev)return;
      img.removeAttribute('srcset');
      try{await img.decode()}catch{
        if(id===rev){stop();desired=active;art.removeAttribute('aria-busy');message.textContent=w.unavailable}
        return;
      }
    }
    if(id!==rev)return;
    const old=art.lastElementChild;
    old.alt='';art.append(img);active=i;
    art.removeAttribute('aria-busy');paint();clock();
    if(!location.hash||bookmarks.includes(location.hash)){
      history.replaceState(history.state,'',bookmarks[active]);
    }
    if(!reduced.matches&&img.animate){
      const blend=img.animate([{opacity:0},{opacity:1}],{duration:540,easing:'ease-out'});
      blend.finished.then(()=>old.remove(),()=>old.remove());
    }else old.remove();
  }
  function move(direction){stop();show(neighboring(desired,direction))}
  play.onclick=()=>{
    if(playing){stop();return}
    if(reduced.matches)return;
    playing=true;label();
    if(paused&&active!==views.length-1)clock();
    else show(active===views.length-1?0:neighboring(active,1));
    paused=false;
  };
  expand.onclick=()=>{stop();full();lightbox.showModal();close.focus({preventScroll:true})};
  close.onclick=()=>lightbox.close();
  lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()};
  live.addEventListener('click',stop);
  reduced.addEventListener('change',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)stop();
  }).observe(host);
  for(const area of [host,lightbox]){
    area.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||menu.open)return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();move((e.key==='ArrowRight')!==rtl?1:-1);
      }
    });
    area.addEventListener('touchstart',e=>{
      swipe=!menu.open&&e.touches.length===1&&!e.target.closest('.ps-detail')?e.touches[0]:null;
    },{passive:true});
    area.addEventListener('touchend',e=>{
      if(!swipe)return;
      const end=e.changedTouches[0],x=end.clientX-swipe.clientX,y=end.clientY-swipe.clientY;
      if(Math.abs(x)>46&&Math.abs(x)>1.65*Math.abs(y))move((x<0)!==rtl?1:-1);
      swipe=null;
    },{passive:true});
    area.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
  }
  paint();
  function jump(){
    const index=bookmarks.indexOf(location.hash);
    if(index===-1)return;
    stop();show(index);
    if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('hashchange',jump);
  jump();
}
