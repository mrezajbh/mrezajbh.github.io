// The existing controls and their data attributes remain the game's entry points.
const words={
  en:['Denmark','Power the coast','Branching campaign','Classic games','Classic games','Close','Build a coastal grid, then put its electricity to work.'],
  da:['Danmark','Giv kysten strøm','Kampagne med flere veje','Klassiske spil','Klassiske spil','Luk','Byg et elnet langs kysten, og vælg, hvad strømmen skal bruges til.'],
  ar:['الدنمارك','أمدّ الساحل بالكهرباء','حملة بمسارات متعددة','الألعاب الكلاسيكية','الألعاب الكلاسيكية','إغلاق','أنشئ شبكة على الساحل، ثم اختر كيف تستخدم الكهرباء.']
};
const icons={
  play:'M8 5v14l12-7Z',go:'M4 12h16m-6-6 6 6-6 6',
  chart:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2ZM9 3v15m6-12v15',
  compass:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20m4 6-2 6-6 2 2-6Z',
  control:'M2 12h5l3-9 4 18 3-9h5',lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
  earth:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
  story:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  missions:'M6 22V3h12l-2.500 4L18 11H6',
  worlds:'m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  close:'m6 6 12 12M6 18 18 6'
};
const svg=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const make=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
export function launch(app){
  const hero=app.querySelector('.g-hero'),go=hero?.querySelector('.g-go');
  if(!go||hero.classList.contains('frontier')||!window.HTMLDialogElement)return;
  const [country,name,kind,more,title,close,blurb]=words[document.documentElement.lang]||words.en;
  const logo=hero.querySelector('h1'),region=make('div','gf-era');
  region.innerHTML=svg('compass')+'<span>'+country+'</span><bdi>1850 – 2050</bdi>';
  logo.before(region);
  const primary=go.querySelector('[data-do=live]'),saved=go.querySelector('[data-do=resume]');
  const browse=make('button','gf-more'),modes=make('dialog','gf-modes');
  browse.type='button';browse.setAttribute('aria-haspopup','dialog');
  browse.innerHTML=svg('chart')+more;
  modes.setAttribute('aria-labelledby','gf-title');
  modes.innerHTML=`<header><h2 id="gf-title">${title}</h2><button type="button" aria-label="${close}">${svg('close')}</button></header><div class="gf-grid"></div>`;
  const grid=modes.querySelector('.gf-grid');
  for(const item of Array.from(go.children)){
    if(item===saved||item.matches('.g-one'))continue; // .g-one: the card of the main game (game-play.html) stays on the start screen, and so does an older game that was left
    const icon=item===primary?'play':item.dataset.do;
    if(icons[icon]){
      const slot=make('div','gf-option');
      slot.innerHTML=svg(icon);
      slot.append(item);grid.append(slot);
    }else grid.append(item);
  }
  const route=make('button','gf-coast');
  route.type='button';route.dataset.do='campaign';
  route.innerHTML=`<span><small>${kind} <bdi>2020 – 2035</bdi></small><strong>${name}</strong><span>${blurb}</span></span>${svg('go')}`;
  // the campaign comes right after One Denmark, before the smaller modes
  const first=grid.querySelector('.g-od');first?first.after(route):grid.prepend(route);
  // the older game by the clock stands with the small modes, below the mission card, so that they fill two columns
  const real=primary&&primary.closest('.gf-option'),quest=grid.querySelector('.g-nq[data-q]');if(real&&quest)quest.after(real);
  go.append(browse,modes);
  browse.onclick=()=>{modes.showModal();modes.scrollTop=0};
  // game.html#classic opens the list, from the menu of the main game too
  const classic=()=>{if(location.hash!=='#classic')return;history.replaceState(null,'',location.pathname+location.search);if(!modes.open)browse.onclick()};
  addEventListener('hashchange',classic);classic();
  modes.addEventListener('click',e=>{
    if(e.target.closest('[data-do],header button')||e.target===modes)modes.close();
  });
  const panels=[...modes.querySelectorAll('details')];
  for(const item of panels)item.addEventListener('toggle',()=>{
    if(!item.open||!modes.open)return;
    for(const sibling of panels)if(sibling!==item)sibling.open=false;
    item.scrollIntoView({block:'nearest',behavior:'instant'});
  });
  modes.addEventListener('close',()=>panels.forEach(p=>p.open=false));
  hero.classList.add('frontier');
}
