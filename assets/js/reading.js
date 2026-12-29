// Reuse existing section names and anchors across the three editions.
const labels = {
  en:['On this page','Charts','Key papers','Datasets','Journal articles','Preprints','Models','Code','Contact','Back to top'],
  da:['På denne side','Diagrammer','Nøgleartikler','Datasæt','Tidsskriftsartikler','Preprints','Modeller','Kode','Kontakt','Til toppen'],
  ar:['في هذه الصفحة','الرسوم البيانية','أوراق أساسية','مجموعات البيانات','مقالات المجلات','المسودات','النماذج','الشيفرة','تواصل معي','أعلى الصفحة']
};
export function sections(page, root, lang) {
  const all = selector => [...root.querySelectorAll(selector)];
  const w = labels[lang] || labels.en;
  const title = h => h.textContent.trim().replace(/CO2/g,'CO₂');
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

export function readingGuide(page) {
  const root = document.querySelector('main');
  if (!root || root.querySelector('.mj-guide')) return;
  const lang = document.documentElement.lang, w=labels[lang]||labels.en;
  const header = root.querySelector('.page-hd > .wrap, #pd > header.band, article.post > header.band');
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
      if (location.hash==='#'+anchor) initial=target;
    }
    const link=add(name,'#'+target.id);
    if (tone) link.style.setProperty('--tone',tone);
    link.addEventListener('click',ev=>{
      if (ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||ev.button) return;
      if (narrow.matches) menu.open=false;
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
  if (header.matches('.wrap')) {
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
  if (initial) initial.scrollIntoView({behavior:'instant'});
}
