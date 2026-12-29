// The same destinations remain directly accessible in the footer and without JavaScript.
const labels = {
  en: ['Virtual lab','Resources','Process simulator','Experiments','Ask about the research','Collaborate','Power-to-X plant'],
  da: ['Virtuelt lab','Ressourcer','Processimulator','Forsøg','Spørg om forskningen','Samarbejde','Power-to-X-anlæg'],
  ar: ['المختبر الافتراضي','المصادر','محاكي العمليات','التجارب','اسأل عن البحث','التعاون','منظومة Power-to-X']
};
export function groupNavigation(nav, items, current, lang, closeMenu) {
  const [lab, resources, run, experiments, ask, collab, plant] = labels[lang] || labels.en;
  const by = Object.fromEntries(items.map(([url, name, key]) => [key, [url, name, key]]));
  const link = ([url, name, key]) => {
    const a = document.createElement('a');
    a.textContent = name;
    a.href = url;
    if (key === current) a.setAttribute('aria-current','page');
    return a;
  };
  const sets = [];
  const close = except => sets.forEach(d => { if (d !== except) d.open = false; });
  function group(name, entries) {
    const d = document.createElement('details'), s = document.createElement('summary'), links = document.createElement('div');
    s.textContent = name;
    links.append(...entries.map(link));
    if (links.querySelector('[aria-current]')) d.className = 'here';
    d.append(s,links);
    d.addEventListener('toggle', () => { if (d.open) close(d); });
    d.addEventListener('focusout', ev => { if (ev.relatedTarget && !d.contains(ev.relatedTarget)) d.open = false; });
    sets.push(d);
    return d;
  }
  const home = link(by.home), languages = nav.querySelector('.nav-l');
  home.className = 'home';
  nav.classList.add('grouped');
  nav.replaceChildren(home,
    group(by.research[1],[by.research,by.projects,by.publications,['project-neutron-imaging-psi.html',experiments],['index.html#ask',ask]]),
    group(lab,[
      ['index.html#plant-story',({da:'3D-anlæg',ar:'المحطة ثلاثية الأبعاد'})[lang]||'3D plant tour'],
      ['index.html#operations',({da:"Reaktoren i drift",ar:"تشغيل المفاعل"})[lang]||"Reactor operation"],
      ['index.html?unit=dbd#bench',run],['index.html?unit=plant#bench',plant],by.designs,by.tools
    ]),
    group(resources,[by.literature,by.posts]),link(by.game),
    group(by.about[1],[by.about,by.cv,by.contact,['contact.html#collaborate',collab]]));
  if (languages) nav.append(languages);
  nav.addEventListener('click',ev => { if(ev.target.closest('a')) close(); });
  document.addEventListener('click',ev => { if(!nav.contains(ev.target)) close(); });
  nav.addEventListener('keydown',ev => {
    if(ev.key === 'Escape' && sets.some(d=>d.open)){
      ev.stopPropagation();
      const d = sets.find(d=>d.open);
      close();
      d.querySelector('summary').focus();
    }
  });
  const button = document.querySelector('.hdr .menu');
  button.addEventListener('click', () => {
    if(nav.classList.contains('open')) home.focus();
    else close();
  });
  document.addEventListener('focusin',ev => {
    if(nav.classList.contains('open') && !nav.contains(ev.target) && ev.target!==button) { close(); closeMenu(false); }
  });
  matchMedia('(max-width: 1099px)').addEventListener('change',()=>{ close(); closeMenu(false); });
  queueMicrotask(() => pageFeatures(document.body?.dataset || {}));
}

// Wait for the synchronous page renderer. Each section loads only its own controls.
function pageFeatures({page, id}) {
  const warn = err => console.warn('Page navigation', err);
  if (page === '404') {
    // A single error document serves missing URLs in all three editions.
    const host = document.querySelector('.nf .txt');
    if (host && !host.querySelector('[data-search]')) {
      const actions = document.createElement('div'), search = document.createElement('button');
      actions.className = 'btns';
      search.type = 'button';
      search.className = 'btn pri';
      search.textContent = 'Search this website';
      search.setAttribute('data-search','');
      actions.append(search);
      for (const [lang, label] of [['da','Dansk'], ['ar','العربية']]) {
        const a = document.createElement('a');
        a.lang = a.hreflang = lang;
        a.className = 'btn';
        a.href = lang + '/';
        a.textContent = label;
        actions.append(a);
      }
      host.append(actions);
    }
  }
  if (page === 'projects' || page === 'posts')
    import('./research-directory.js').then(m => m.enhanceDirectory(page)).catch(warn);
  if (page === 'tool' || page === 'tools')
    import('./tool-directory.js').then(m => m.toolDirectory()).catch(warn);
  if (page === 'game' || (page === 'post' && id === 'mill-to-molecule-results'))
    import('./game-guide.js').then(m => m.gameGuide()).catch(warn);
  else if (['research','publications','literature','about','project','post'].includes(page))
    import('./reading.js').then(m => m.readingGuide(page)).catch(warn);
}
