// Each pose is the centre of interest (x,y,z), distance, azimuth and elevation.
// The stills and the live camera use the same positions and a 10:7 sensor.
export const chapters=[
  ['overview',[-.15,-.35,.35,74.5,-30,33],'site'],
  ['wind',[-6.6,5.25,2.4,34,11,23],'power'],
  ['solar',[6.2,5.4,.42,15.2,27,34],'power'],
  ['hydrogen',[-4.7,-1.5,.95,17.5,-32,30],'pem'],
  ['fuel',[8.7,-5.1,.6,29,-28,27],'fuel']
];

export function cameraBetween(a,b,fraction){
  const t=Math.max(0,Math.min(1,fraction));
  if(!t)return a.slice();
  if(t===1)return b.slice();
  const pose=a.map((v,i)=>v+(b[i]-v)*t);
  // Logarithmic zoom. Pull back a little on long flights to clear the equipment.
  const span=Math.hypot(a[0]-b[0],a[1]-b[1]);
  pose[3]=Math.exp(Math.log(a[3])*(1-t)+Math.log(b[3])*t)+span*4*t*(1-t);
  pose[4]=a[4]+((b[4]-a[4]+540)%360-180)*t;
  pose[5]+=Math.min(9,span*.7)*4*t*(1-t);
  return pose;
}

export function frameAt(progress){
  const p=Math.max(0,Math.min(chapters.length-1,progress)),i=Math.floor(p);
  return cameraBetween(chapters[i][1],chapters[Math.min(i+1,chapters.length-1)][1],p-i);
}

const words={
  en:{
    tour:'Tour the Power-to-X plant',open:'Take the tour',close:'Close tour',day:'Day',night:'Night',light:'Lighting',
    prev:'Previous view',next:'Next view',nav:'Plant views',detail:'Explore this stop',reset:'Reset view',
    rotate:'Drag to rotate',scrub:'Move through the plant',model:'Concept model · Not to scale',hd:'Show high-resolution render',live:'Return to interactive 3D',
    shots:[
      ['Overview','From power to fuel','Follow the cables from wind and solar generation to the electrolyzer, then trace the route to the fuel terminal.'],
      ['Wind','Offshore wind','Power cables carry electricity from the turbines to the shore. Follow the line from the offshore platform to the plant.'],
      ['Solar','The solar field','Rows of photovoltaic panels feed the same electrical system as the wind turbines. Look closely at the grid of cells under the glass.'],
      ['Hydrogen','Splitting water','The electrolyzer uses electricity to split water into hydrogen and oxygen. The tank beside the stack stores hydrogen.'],
      ['Fuel','The fuel terminal','Hydrogen can be converted into fuels such as methanol. The terminal stores liquid fuel and transfers it to tankers.']
    ]
  },
  da:{
    tour:'Tag en tur i Power-to-X-anlægget',open:'Start rundvisningen',close:'Luk rundvisningen',day:'Dag',night:'Nat',light:'Belysning',
    prev:'Forrige visning',next:'Næste visning',nav:'Visninger af anlægget',detail:'Udforsk dette stop',reset:'Nulstil visning',
    rotate:'Træk for at dreje',scrub:'Bevæg dig gennem anlægget',model:'Konceptmodel · Ikke målfast',hd:'Vis billede i høj opløsning',live:'Tilbage til interaktiv 3D',
    shots:[
      ['Overblik','Fra el til brændstof','Følg kablerne fra vindmøllerne og solcellerne til elektrolysøren og videre til brændstofterminalen.'],
      ['Vind','Havvind','Kabler fører strøm fra havvindmøllerne ind til kysten. Følg forbindelsen fra platformen til anlægget.'],
      ['Sol','Solcelleparken','Rækkerne af solpaneler leverer strøm til samme elsystem som vindmøllerne. Se nærmere på cellerne under glasset.'],
      ['Brint','Spaltning af vand','Elektrolysøren bruger strøm til at spalte vand til brint og ilt. Tanken ved siden af stakken lagrer brint.'],
      ['Brændstof','Brændstofterminalen','Brint kan omdannes til brændstoffer som metanol. Terminalen opbevarer flydende brændstof og fylder det på tankvogne.']
    ]
  },
  ar:{
    tour:'جولة في محطة Power-to-X',open:'ابدأ الجولة',close:'إغلاق الجولة',day:'نهار',night:'ليل',light:'الإضاءة',
    prev:'المشهد السابق',next:'المشهد التالي',nav:'مشاهد المحطة',detail:'استكشف هذه المرحلة',reset:'إعادة ضبط المشهد',
    rotate:'اسحب للتدوير',scrub:'تنقّل بين مشاهد المحطة',model:'نموذج تصوّري بمقياس غير حقيقي',hd:'عرض الصورة عالية الدقة',live:'العودة إلى العرض التفاعلي ثلاثي الأبعاد',
    shots:[
      ['نظرة عامة','من الكهرباء إلى الوقود','تتبّع الكابلات من توربينات الرياح والألواح الشمسية إلى المحلّل الكهربائي، ثم اتبع المسار إلى محطة الوقود.'],
      ['الرياح','الرياح البحرية','تنقل الكابلات الكهرباء من التوربينات إلى الشاطئ. تتبّع الخط من المنصة البحرية إلى المحطة.'],
      ['الشمس','حقل الألواح الشمسية','تغذّي صفوف الألواح الكهروضوئية شبكة الكهرباء نفسها التي تغذّيها توربينات الرياح. ألقِ نظرة على شبكة الخلايا تحت الزجاج.'],
      ['الهيدروجين','تحليل الماء','يستخدم المحلّل الكهربائي الكهرباء لفصل الماء إلى هيدروجين وأكسجين. ويُخزَّن الهيدروجين في الخزان المجاور للمكدس.'],
      ['الوقود','محطة الوقود','يمكن تحويل الهيدروجين إلى وقود مثل الميثانول. تخزّن المحطة الوقود السائل وتنقله إلى صهاريج الشاحنات.']
    ]
  }
};

const art={
  play:'M8 5v14l11-7z',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',
  close:'M6 6l12 12M18 6 6 18',arrow:'M4 12h16m-6-6 6 6-6 6',
  day:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42',
  night:'M20.5 14.2A9 9 0 0 1 9.8 3.5a9 9 0 1 0 10.7 10.7Z',
  reset:'M4 10a8 8 0 1 1 1.8 7M4 4v6h6'
};
const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
const label=(node,text)=>node.setAttribute('aria-label',text);
function icon(key){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  path.setAttribute('d',art[key]);svg.append(path);
  return svg;
}
function button(name,cls,key){
  const b=el('button',cls);
  b.type='button';label(b,name);b.title=name;
  if(key)b.append(icon(key));
  else b.textContent=name;
  return b;
}

// The same canvas serves the cover, the full-screen tour and the numbered stops.
// The cover only borrows it on a fast desktop while the original is off screen.
function plantCover(host,stage,load,dialog,open){
  const gallery=document.querySelector('#assembly'),link=gallery?.querySelector('a.assembly');
  if(!link)return {release(){},sync(){}};
  const caption=document.querySelector('.studio-caption a');
  const isPlant=()=>link.getAttribute('href')==='#hero';
  const system=matchMedia('(prefers-color-scheme: dark)');
  function poster(){
    if(!isPlant())return;
    const theme=document.documentElement.dataset.theme;
    const variant=(theme?theme==='dark':system.matches)?'night':'day';
    const img=link.querySelector('img');
    for(const key of ['srcset','src']){
      const old=img.getAttribute(key);
      if(!old)continue;
      const current=old.replace(/plant\/(?:day|night)/g,'plant/'+variant);
      if(old!==current)img.setAttribute(key,current);
    }
  }
  window.addEventListener('themechange',poster);
  system.addEventListener('change',poster);
  poster();
  for(const a of [link,caption]){
    a?.addEventListener('click',e=>{
      if(!isPlant()||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();open(a);
    });
  }
  const desktop=matchMedia('(min-width: 1001px) and (prefers-reduced-motion: no-preference)');
  const connection=navigator.connection;
  let visible=false,inline=false,requested=false,api,holder,down;
  function release(){
    if(!holder)return;
    holder.replaceWith(stage);holder=null;
    gallery.classList.remove('pt-preview');
    api.size();
  }
  function sync(){
    if(dialog.open||!visible||inline||!isPlant()||!desktop.matches||
       host.classList.contains('sel')||host.classList.contains('touring')||
       connection?.saveData||/^(slow-2g|2g|3g)$/.test(connection?.effectiveType))return release();
    if(!requested){
      requested=true;
      load().then(result=>{api=result;sync()});
    }
    if(!api?.present||!host.classList.contains('live'))return release();
    if(holder||!host.contains(stage))return;
    holder=el('div','stage pt-placeholder');
    stage.replaceWith(holder);gallery.append(stage);
    gallery.classList.add('pt-preview');
    api.size();api.present(null,null);
  }
  // A click opens the tour, a drag belongs to OrbitControls.
  stage.addEventListener('pointerdown',e=>{
    down=holder&&e.target.tagName==='CANVAS'&&e.isPrimary&&e.button===0?[e.clientX,e.clientY]:null;
  });
  stage.addEventListener('pointermove',e=>{
    if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)down=null;
  });
  stage.addEventListener('pointercancel',()=>{down=null});
  stage.addEventListener('click',e=>{
    if(down&&holder&&e.target.tagName==='CANVAS')open(link);
    down=null;
  });
  gallery.addEventListener('studio:slide',()=>{poster();sync()});
  window.addEventListener('lab:select',release,true);
  desktop.addEventListener('change',sync);
  connection?.addEventListener?.('change',sync);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.target===gallery)visible=entry.isIntersecting;
        if(entry.target===host)inline=entry.isIntersecting;
      }
      sync();
    });
    observer.observe(gallery);observer.observe(host);
    new MutationObserver(sync).observe(host,{attributes:true,attributeFilter:['class']});
  }
  return {release,sync};
}

export async function installTour(host,load){
  const stage=host.querySelector('#stage'),intro=host.querySelector('.intro .btns'),cover=document.querySelector('#studio .studio-copy');
  if(!stage||!intro||!window.HTMLDialogElement||document.querySelector('.pt-enter'))return;
  const w=words[document.documentElement.lang]||words.en,rtl=document.documentElement.dir==='rtl';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const css=el('link');css.rel='stylesheet';css.href=new URL('../css/plant-tour.css',import.meta.url);
  await new Promise((resolve,reject)=>{
    css.onload=resolve;css.onerror=reject;document.head.append(css);
  });
  function launch(text,cls){
    const b=button(text,'pt-enter '+cls,'play');
    b.append(el('span','',text));b.setAttribute('aria-haspopup','dialog');
    b.onclick=()=>open(b);return b;
  }
  const enter=launch(w.open,'btn');
  intro.prepend(enter);
  cover?.append(launch(w.tour,'pt-feature'));
  const dialog=el('dialog','pt-exhibit');label(dialog,w.tour);
  const top=el('div','pt-top'),brand=el('div','pt-brand','Power-to-X'),lights=el('div','pt-lights'),close=button(w.close,'pt-round','close');
  lights.setAttribute('role','group');label(lights,w.light);
  const day=button(w.day,'','day'),moon=button(w.night,'','night');
  day.append(el('span','',w.day));moon.append(el('span','',w.night));lights.append(day,moon);
  top.append(brand,lights,close);
  const panel=el('div','pt-body'),text=el('div','pt-copy'),caption=el('div','pt-caption');
  const index=el('span','pt-count'),title=el('h2'),description=el('p'),more=button(w.detail,'pt-more','arrow');
  more.prepend(el('span','',w.detail));caption.setAttribute('aria-live','polite');caption.setAttribute('aria-atomic','true');
  caption.append(index,title,description);text.append(caption,more);
  const frame=el('div','pt-frame'),photo=el('img','pt-photo'),tools=el('div','pt-tools');
  const rotate=el('span','pt-rotate',w.rotate),reset=button(w.reset,'pt-round','reset'),pause=button('','pt-round pt-motion');
  const hd=button(w.hd,'pt-round pt-hd');
  hd.textContent='HD';hd.hidden=true;top.insertBefore(hd,close);
  tools.append(rotate,reset,pause);tools.hidden=true;frame.append(photo,tools);
  panel.append(text,frame);
  const foot=el('div','pt-foot'),bar=el('div','pt-bar'),nav=el('div','pt-chapters'),previous=button(w.prev,'pt-round pt-dir','prev'),next=button(w.next,'pt-round pt-dir','next');
  const range=el('input','pt-scrub');
  range.dir=rtl?'rtl':'ltr';
  range.type='range';range.min='0';range.max=String(chapters.length-1);range.step='.01';label(range,w.scrub);
  const names=w.shots.map(([name],i)=>{
    const b=button(name,'');b.onclick=()=>select(i);nav.append(b);return b;
  });
  nav.setAttribute('role','group');label(nav,w.nav);
  bar.append(nav,range);foot.append(previous,bar,next);
  const shell=el('div','pt-shell');
  shell.append(top,panel,foot,el('small','pt-note',w.model));
  dialog.append(shell);document.body.append(dialog);
  let live=null,origin,originalPose,originalStop,opener,previousUrl,night,frameId,progress=0,active=-1,session=0,lastWheel=-Infinity;
  const interactive=()=>live&&!stage.hidden;
  const photoURL=()=>{
    const light=night?'night':'day',id=chapters[active][0];
    return new URL('../img/plant/'+(active?'tour-'+id+'-'+light+'.webp':light+'.webp'),import.meta.url).href;
  };
  function still(){
    photo.alt=w.shots[active][1];
    if(photo.src!==photoURL())photo.src=photoURL();
  }
  function setLight(value){
    night=value;dialog.classList.toggle('pt-dark',night);
    moon.setAttribute('aria-pressed',String(night));day.setAttribute('aria-pressed',String(!night));
    if(interactive())live.present(null,night);
    else if(active>=0)still();
  }
  function describe(i){
    if(active===i)return;
    active=i;
    const [name,headline,body]=w.shots[i];
    index.dir='ltr';index.textContent='0'+(i+1)+' / 0'+chapters.length;
    title.textContent=headline;description.textContent=body;
    frame.classList.toggle('pt-closeup',i>0);
    names.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    previous.disabled=!i;next.disabled=i===chapters.length-1;
    range.setAttribute('aria-valuetext',name);
    if(!interactive())still();
  }
  function meter(p){
    progress=p;range.value=String(p);
    range.style.setProperty('--pos',(p/(chapters.length-1))*100+'%');
  }
  function currentPose(){
    live.readCam();
    const {t,d,az,el}=live.at;
    return [...t.toArray(),d,az,el];
  }
  function select(i,instant=false){
    if(i<0||i>=chapters.length)return;
    cancelAnimationFrame(frameId);
    const from=progress;
    describe(i);
    if(!interactive()||instant||reduce.matches){
      meter(i);if(interactive())live.present(frameAt(i),night);return;
    }
    const start=currentPose(),target=frameAt(i),t0=performance.now();
    const fly=now=>{
      const t=Math.min(1,(now-t0)/1050),f=t*t*t*(10+t*(-15+6*t));
      meter(from+(i-from)*f);
      live.present(cameraBetween(start,target,f),night);
      if(t<1)frameId=requestAnimationFrame(fly);
    };
    frameId=requestAnimationFrame(fly);
  }
  range.oninput=()=>{
    cancelAnimationFrame(frameId);
    const p=Number(range.value);meter(p);describe(Math.round(p));
    if(interactive())live.present(frameAt(p),night);
  };
  range.onchange=()=>select(Math.round(progress));
  previous.onclick=()=>select(active-1);next.onclick=()=>select(active+1);
  reset.onclick=()=>select(active);day.onclick=()=>setLight(false);moon.onclick=()=>setLight(true);
  const motion=()=>{
    const source=stage.querySelector('.still');
    pause.hidden=!source||reduce.matches;
    if(!source)return;
    // Mirror the real control, including automatic pauses on slower devices.
    pause.replaceChildren(source.querySelector('svg').cloneNode(true));
    label(pause,source.getAttribute('aria-label'));pause.title=source.title;
  };
  const motionState=new MutationObserver(motion);
  pause.onclick=()=>stage.querySelector('.still')?.click();
  function displayPhoto(on){
    cancelAnimationFrame(frameId);
    stage.hidden=on;tools.hidden=on;
    hd.textContent=on?'3D':'HD';label(hd,on?w.live:w.hd);hd.title=hd.getAttribute('aria-label');
    frame.classList.toggle('pt-live',!on);
    if(on){meter(active);still()}
    else {live.size();live.present(frameAt(progress),night)}
  }
  hd.onclick=()=>displayPhoto(!stage.hidden);
  photo.onerror=()=>{if(live&&stage.hidden)displayPhoto(false)};
  frame.addEventListener('pointerdown',e=>{if(e.target.tagName==='CANVAS')cancelAnimationFrame(frameId)});
  dialog.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const delta=({ArrowRight:rtl?-1:1,ArrowLeft:rtl?1:-1,ArrowUp:-1,ArrowDown:1,PageUp:-1,PageDown:1})[e.key];
    if(delta||e.key==='Home'||e.key==='End'){
      e.preventDefault();select(delta?active+delta:e.key==='Home'?0:chapters.length-1);
    }
  });
  dialog.addEventListener('wheel',e=>{
    if(e.ctrlKey||shell.scrollHeight>shell.clientHeight+1||Math.abs(e.deltaY)<Math.abs(e.deltaX))return;
    if(Math.abs(e.deltaY)*(e.deltaMode?20:1)<10||performance.now()-lastWheel<950)return;
    lastWheel=performance.now();select(active+Math.sign(e.deltaY));
  },{passive:true});
  let touch;
  dialog.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  dialog.addEventListener('touchend',e=>{
    if(!touch||shell.scrollHeight>shell.clientHeight+1||e.target===range)return;
    const end=e.changedTouches[0],dy=touch.clientY-end.clientY,dx=touch.clientX-end.clientX;
    if(Math.abs(dy)>58&&Math.abs(dy)>1.65*Math.abs(dx))select(active+Math.sign(dy));
    touch=null;
  },{passive:true});
  function open(source,initial=0){
    if(dialog.open)return;
    preview.release();
    const ticket=++session;lastWheel=-Infinity;
    opener=source;previousUrl=location.hash==='#plant-tour'?location.pathname+location.search:location.href;
    if(location.hash!=='#plant-tour')history.replaceState(history.state,'','#plant-tour');
    const theme=document.documentElement.dataset.theme;
    setLight(theme?theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
    select(initial,true);
    dialog.showModal();shell.scrollTop=0;close.focus({preventScroll:true});
    if(navigator.connection?.saveData)return;
    load().then(api=>{
      if(!dialog.open||session!==ticket||!api?.present||!host.classList.contains('live'))return;
      live=api;
      originalPose=currentPose();
      originalStop=host.querySelector('#dock [aria-pressed=true]')?.dataset.k;
      if(originalStop)live.show(null);
      origin=el('div','stage pt-placeholder');
      stage.replaceWith(origin);frame.insertBefore(stage,tools);
      hd.hidden=false;displayPhoto(false);motion();
      const source=stage.querySelector('.still');
      if(source)motionState.observe(source,{childList:true});
    }).catch(()=>{if(ticket===session)still()});
  }
  function exit(detail=false){
    if(!dialog.open)return;
    ++session;cancelAnimationFrame(frameId);
    if(live){
      motionState.disconnect();stage.hidden=false;hd.hidden=true;
      origin.replaceWith(stage);live.size();live.present(originalPose,null);
      if(originalStop&&!detail)live.show(originalStop);
      live=null;
    }
    tools.hidden=true;frame.classList.remove('pt-live');
    const stop=chapters[active][2];
    active=-1;
    dialog.close();
    if(location.hash==='#plant-tour')history.replaceState(history.state,'',detail?'#hero':previousUrl);
    if(detail){
      window.dispatchEvent(new CustomEvent('lab:select',{detail:stop}));
      host.scrollIntoView({block:'start',behavior:'instant'});
      const focus=()=>host.querySelector('#pinfo h2')?.focus({preventScroll:true});
      load().then(focus);
    }else {
      preview.sync();
      (opener||cover?.querySelector('.pt-enter'))?.focus({preventScroll:true});
    }
  }
  close.onclick=()=>exit();
  more.onclick=()=>exit(true);
  dialog.oncancel=e=>{e.preventDefault();exit()};
  const preview=plantCover(host,stage,load,dialog,open);
  const storyLink=document.querySelector('#plant-story .ps-live');
  if(storyLink){
    storyLink.setAttribute('href','#plant-tour');
    storyLink.setAttribute('aria-haspopup','dialog');
    storyLink.addEventListener('click',e=>{
      if(e.altKey||e.ctrlKey||e.shiftKey||e.metaKey)return;
      e.preventDefault();
      open(storyLink,Number(storyLink.dataset.pose)||0);
    });
  }
  const hash=()=>{if(location.hash==='#plant-tour')open(null);else if(dialog.open)exit()};
  window.addEventListener('hashchange',hash);
  hash();
}
