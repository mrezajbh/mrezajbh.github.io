import {plantStory} from './plant-story.js';

// The plant opens the gallery. The eight CAD plates stay in a template until
// requested, so a first visit doesn't fetch every reactor too.
export function studio(doc=document){
  const $=q=>doc.querySelector(q);
  plantStory($('#plant-story'));
  const stage=$('#assembly'), plates=$('#plates'), arrows=$('.studio-arrows');
  if(!stage||!plates||!arrows)return;
  const active=stage.querySelector('a');
  const slides=[active.cloneNode(true),...plates.content.querySelectorAll('a')];
  const label=$('.studio-caption a'), count=$('.studio-count b');
  const rtl=doc.documentElement.dir==='rtl';
  let chosen=0, displayed=0, revision=0, touch;
  async function step(by){
    const request=++revision;
    chosen=(chosen+by+slides.length)%slides.length;
    // Template elements belong to a document with no browsing context. Import
    // the requested image here so that responsive source selection can run.
    const slide=slides[chosen], img=doc.importNode(slide.querySelector('img'));
    const old=active.querySelector('img');
    stage.setAttribute('aria-busy','true');
    try {await img.decode()} catch {
      if(request!==revision)return;
      // The smaller source is a fallback if the high-density file failed.
      img.removeAttribute('srcset');
      try {await img.decode()} catch {
        if(request===revision){
          chosen=displayed;
          stage.removeAttribute('aria-busy');
        }
        return;
      }
    }
    if(request!==revision)return;
    const href=slide.getAttribute('href');
    active.href=label.href=href;
    label.querySelector('span').textContent=img.alt.replace(/CO2/g,'CO₂');
    count.textContent=String(chosen+1).padStart(2,'0');
    old.replaceWith(img);
    displayed=chosen;
    stage.removeAttribute('aria-busy');
    stage.dispatchEvent(new CustomEvent('studio:slide',{detail:href}));
  }
  const [previous,next]=arrows.querySelectorAll('button');
  previous.onclick=()=>step(-1);
  next.onclick=()=>step(1);
  for(const area of [stage,arrows]){
    area.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      step((e.key==='ArrowRight')!==rtl?1:-1);
    });
  }
  stage.addEventListener('touchstart',e=>{
    touch=e.touches.length===1&&!e.target.closest('#stage')?e.touches[0]:null;
  },{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!touch)return;
    const end=e.changedTouches[0], dx=touch.clientX-end.clientX;
    if(Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(touch.clientY-end.clientY)){
      if(e.cancelable)e.preventDefault();
      step((dx>0)!==rtl?1:-1);
    }
    touch=null;
  },{passive:false});
  arrows.hidden=false;
}

// Keep the plant off the critical path. A stop can be selected before the
// viewer has loaded, either through a dock button or a lab:select event.
export function watchPlant(host,importPlant,win=window){
  const launch=host.querySelector('.start-plant'), dock=host.querySelector('#dock');
  const doc=host.ownerDocument, info=host.querySelector('#pinfo');
  let loading, mounted=false, pending, observer, opener;

  // The viewer replaces all of the stop's controls on every step. Remember
  // which button was activated before it disappears, regardless of language.
  function followStop(event){
    const from=event.target;
    if(event.type==='keydown'){
      if(event.key!=='Escape')return;
    }else if(event.detail!==0||!from.matches('.nav-b'))return;
    const index=[...info.querySelectorAll('.nav-b')].indexOf(from);
    win.requestAnimationFrame(()=>{
      if(doc.activeElement!==from&&doc.activeElement!==doc.body)return;
      if(info.hidden){
        const back=opener?.isConnected&&!opener.closest('[hidden]')?opener:host.querySelector('.intro .btn');
        opener=null;
        back?.focus();
      }else if(index>=0)info.querySelectorAll('.nav-b')[index]?.focus();
    });
  }
  info.addEventListener('click',followStop,true);
  info.addEventListener('keydown',followStop,true);
  const start=()=>{
    if(loading)return loading;
    observer?.disconnect();
    launch.hidden=true;
    loading=importPlant().then(({mountPlant})=>{
      // mountPlant installs the stop listeners before it loads the WebGL mesh.
      const ready=mountPlant(host);
      mounted=true;
      if(pending)win.dispatchEvent(new CustomEvent('lab:select',{detail:pending}));
      return ready;
    }).catch(()=>{
      host.classList.add('noscene');
      if(!mounted){
        loading=null;
        launch.hidden=false;
      }
    });
    return loading;
  };
  launch.addEventListener('click',event=>{
    const keyboard=event.detail===0&&doc.activeElement===launch;
    start();
    if(keyboard)host.querySelector('.mj-route select,#dock [data-k]')?.focus();
  });
  host.addEventListener('click',event=>{
    if(event.target.closest('.pin,.tour'))opener=null;
  },true);
  // The text of a long stop can push the route or dock below the viewport.
  // Move keyboard focus with the content unless the user has already moved on.
  function focusStop(from){
    if(!from||opener!==from||doc.activeElement!==from||info.hidden)return;
    const heading=info.querySelector('h2');
    if(!heading)return;
    heading.focus({preventScroll:true});
    host.scrollIntoView({block:'start',behavior:'instant'});
    // In landscape the viewer above the text can fill the entire screen.
    if(heading.getBoundingClientRect().bottom>win.innerHeight)
      heading.scrollIntoView({block:'center',behavior:'instant'});
  }
  dock.addEventListener('click',event=>{
    const button=event.target.closest('[data-k]');
    if(!button)return;
    opener=event.detail===0?button:null;
    if(!mounted){pending=button.dataset.k;start()}
    else if(opener)win.requestAnimationFrame(()=>focusStop(button));
  });
  win.addEventListener('lab:select',event=>{
    if(typeof event.detail!=='string')return;
    if(!mounted){pending=event.detail;start()}
    const from=doc.activeElement;
    const fromBench=from?.matches('#bench .b-acts button:focus-visible');
    const fromStop=from?.matches('.mj-stop:focus-visible,#dock [data-k]:focus-visible');
    opener=(fromBench||fromStop)?from:null;
    // The bench also requests a scroll to the old top-of-page position.
    // Align with the model's actual location after the click has completed.
    win.requestAnimationFrame(()=>{
      const top=host.getBoundingClientRect().top;
      if(opener===from&&doc.activeElement===from&&!info.hidden)focusStop(from);
      else if(top<0||top>win.innerHeight/2)host.scrollIntoView({block:'start',behavior:'instant'});
    });
  });
  const connection=win.navigator.connection;
  // The tour reuses the same scene and import promise as the twelve research stops.
  if(host.querySelector('#stage') && doc.createElement){
    import('./plant-tour.js').then(m=>m.installTour(host,start)).catch(e=>console.warn('Plant tour',e));
  }
  const slow=/^(slow-2g|2g|3g)$/.test(connection?.effectiveType);
  if(win.matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)').matches||slow||connection?.saveData){
    // Data Saver keeps the text-only stops. On a slow connection visitors
    // can still choose the full viewer without downloading it on scroll.
    if(!connection?.saveData)launch.hidden=false;
  }else if(win.IntersectionObserver){
    observer=new win.IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))start();
    },{rootMargin:'450px'});
    observer.observe(host);
  }else start();
}
