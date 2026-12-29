// Reuse existing section names and anchors across the three editions.
const labels = {
  en:['On this page','Charts','Key papers','Datasets','Journal articles','Preprints','Models','Code','Contact','Back to top'],
  da:['På denne side','Diagrammer','Nøgleartikler','Datasæt','Tidsskriftsartikler','Preprints','Modeller','Kode','Kontakt','Til toppen'],
  ar:['في هذه الصفحة','الرسوم البيانية','أوراق أساسية','مجموعات البيانات','مقالات المجلات','المسودات','النماذج','الشيفرة','تواصل معي','أعلى الصفحة']
};
// Keep the index in page order. Use the existing section identifiers when
// possible, and stable names for the sections rebuilt by the post publisher.
const homeSections=[
  ['#selected','research','Research','Forskning','الأبحاث'],
  ['#ask','questions','Research Q&A','Spørgsmål og svar','أسئلة وأجوبة'],
  ['.me','about','About me','Om mig','نبذة عنّي'],
  ['#themes','topics','Themes','Emner','الموضوعات'],
  ['#bench','lab','Virtual lab','Virtuelt lab','المختبر الافتراضي'],
  ['#latest','papers','Journal articles','Tidsskriftsartikler','مقالات المجلات'],
  ['#tools-h','tools','Tools','Værktøjer','الأدوات'],
  ['#game-h','game','Game','Spil','اللعبة'],
  ['#lit-h','literature','Literature','Litteratur','المراجع'],
  ['.plist','posts','Posts','Indlæg','التدوينات'],
  ['.lineup','cad','CAD lab','CAD-lab','مختبر التصميم'],
  ['.cta','contact','Contact','Kontakt','تواصل معي']
];

export function sections(page, root, lang) {
  const all = selector => [...root.querySelectorAll(selector)];
  const w = labels[lang] || labels.en;
  const title = h => h.textContent.trim().replace(/CO2/g,'CO₂');
  if(page==='home'){
    const column=lang==='da'?3:lang==='ar'?4:2;
    return homeSections.map(entry=>{
      // Some IDs belong to a grid below the heading. Link the whole section
      // so readers see its title, and leave the existing grid link intact.
      const match=root.querySelector(entry[0]);
      const target=match?.closest('section') || match;
      return {target,name:entry[column],anchor:'home-'+entry[1]};
    }).filter(s=>s.target);
  }
  if (page === 'literature' || page === 'publications') {
    const literature = page === 'literature';
    const names = literature ? ['charts','papers','data'] : ['pubs','pre','models','code'];
    return names.map((id,i)=>({target:root.querySelector('#'+id), name:w[i+(literature?1:4)]})).filter(s=>s.target);
  }
  if (page === 'research') return all('.area[id]').map(area=>({
    target:area, name:title(area.querySelector('h2')), tone:area.style.getPropertyValue('--c')
  }));
  const selector = page === 'project' ? '.sect h2,.tlk h2' : page === 'post' ? 'article.post h2' : 'h2';
  return all(selector).filter(h=>!h.closest('[hidden],.vh,dialog') && title(h)).map((h,i)=>({
    target:h, name:title(h), anchor:'section-'+(i+1)
  }));
}

// A direct link just below the lab can trigger the lazy calculator and
// reactor view. Follow their layout changes only until the reader takes over.
export function followSection(root,target,win=window){
  if(!win.ResizeObserver)return;
  const hash='#'+target.id;
  const input=new AbortController();
  const stop=()=>{observer.disconnect();input.abort()};
  const observer=new win.ResizeObserver(()=>{
    if(win.location.hash!==hash || !target.isConnected)return stop();
    target.scrollIntoView({behavior:'instant',block:'start'});
  });
  for(const type of ['pointerdown','touchstart','wheel','keydown','popstate','pagehide','resize']){
    win.addEventListener(type,stop,{signal:input.signal,capture:true,passive:true});
  }
  observer.observe(root);
}

export function readingGuide(page) {
  const root = document.querySelector('main');
  if (!root || root.querySelector('.mj-guide')) return;
  const lang = document.documentElement.lang, w=labels[lang]||labels.en;
  const home=page==='home';
  const header = root.querySelector(home?'#selected':'.page-hd > .wrap, #pd > header.band, article.post > header.band');
  const items = sections(page, root, lang);
  if (!header || items.length < 2) return;
  const nav=document.createElement('nav'), menu=document.createElement('details');
  const summary=document.createElement('summary'), links=document.createElement('div');
  nav.className='mj-guide';
  nav.setAttribute('aria-label', w[0]);
  summary.textContent=w[0];
  menu.append(summary,links);
  nav.append(menu);
  const narrow=matchMedia('(max-width: 860px)');
  const size=()=>{ menu.open=!narrow.matches };
  size();
  narrow.addEventListener('change',size);
  const add=(name,href)=>{
    const a=document.createElement('a');
    a.textContent=name;
    a.href=href;
    links.append(a);
    return a;
  };
  let initial;
  for (const {target, name, anchor, tone} of items) {
    if (!target.id) {
      if (!anchor || document.getElementById(anchor)) continue;
      target.id=anchor;
    }
    if ((home || anchor===target.id) && location.hash==='#'+target.id) initial=target;
    const link=add(name,'#'+target.id);
    if (tone) link.style.setProperty('--tone',tone);
    link.addEventListener('click',ev=>{
      if (ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||ev.button) return;
      if (narrow.matches) menu.open=false;
      if (home) followSection(root,target);
      // The publication filter owns its URL. Keep that state while jumping.
      if (page==='publications' && location.hash.startsWith('#papers?')) {
        ev.preventDefault();
        target.tabIndex=-1;
        target.focus({preventScroll:true});
        target.scrollIntoView();
      }
    });
    if (page==='publications') {
      const section=target.closest('section');
      const sync=()=>{ link.hidden=section.hidden };
      sync();
      new MutationObserver(sync).observe(section,{attributes:true,attributeFilter:['hidden']});
    }
  }
  if(page==='about'){
    add('CV','cv.html').className='mj-next';
    add(w[8],'contact.html').className='mj-next';
  }
  if(home){
    nav.classList.add('wrap','mj-home-guide');
    header.before(nav);
  }else if (header.matches('.wrap')) {
    header.querySelector('.lede').after(nav);
  } else {
    nav.classList.add('wrap','mj-article');
    header.after(nav);
  }
  const end=document.createElement('div'), up=document.createElement('a');
  end.className='wrap mj-up';
  up.href='#main';
  up.textContent='↑  '+w[9];
  end.append(up);
  root.append(end);
  if (initial) {
    initial.scrollIntoView({behavior:'instant'});
    if(home)followSection(root,initial);
  }
}
