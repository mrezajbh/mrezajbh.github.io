// The same destinations remain directly accessible in the footer and without JavaScript.
const labels = {
  en: ['Virtual lab','Resources','Process simulator','Experiments','Ask about the research','Collaborate','Power-to-X plant'],
  da: ['Virtuelt lab','Ressourcer','Processimulator','Forsøg','Spørg om forskningen','Samarbejde','Power-to-X-anlæg'],
  ar: ['المختبر الافتراضي','المصادر','محاكي العمليات','التجارب','اسأل عن البحث','التعاون','منظومة Power-to-X']
};
// The site passes a directory key for its detail pages. Prefer an exact link
// (including a tour stop or lab unit) before falling back to that directory.
export function currentDestination(current, parent, links, {pathname, hash, search}) {
  if (!parent) return [];
  const file = pathname.split('/').pop() || 'index.html';
  let section = file + hash;
  if (current === 'home') {
    if (hash.startsWith('#plant-')) section = 'index.html#plant-story';
    if (hash === '#bench') {
      const plant = new URLSearchParams(search).get('unit') === 'plant';
      section = plant ? 'index.html?unit=plant#bench' : 'index.html?unit=dbd#bench';
    }
  }
  if (hash && links.has(section)) return [section, 'location'];
  return links.has(file) ? [file, 'page'] : [parent, 'location'];
}

// Keep an expanded category in the mobile sheet, even in landscape. Only
// scroll the sheet, leaving the page and its camera position untouched.
function reveal(nav, group) {
  const sheet = nav.getBoundingClientRect(), box = group.getBoundingClientRect();
  const top = box.top - sheet.top, bottom = box.bottom - sheet.bottom;
  if (top < 0 || bottom > 0) nav.scrollTop += top < 0 ? top : Math.min(top,bottom);
}

export function groupNavigation(nav, items, current, lang, closeMenu) {
  const [lab, resources, run, experiments, ask, collab, plant] = labels[lang] || labels.en;
  const by = Object.fromEntries(items.map(([url, name, key]) => [key, [url, name, key]]));
  const compact = matchMedia('(max-width: 1099px)');
  const anchors = new Map();
  const link = ([url, name]) => {
    const a = document.createElement('a');
    a.textContent = name;
    a.href = url;
    anchors.set(url,a);
    return a;
  };
  let selected;
  function mark() {
    const [href,state] = currentDestination(current, by[current]?.[0], anchors, location);
    const target = anchors.get(href);
    if (target === selected) return;
    selected?.removeAttribute('aria-current');
    selected?.closest('details')?.classList.remove('here');
    target?.setAttribute('aria-current',state);
    target?.closest('details')?.classList.add('here');
    selected = target;
  }
  const sets = [];
  const close = except => sets.forEach(d => { if (d !== except) d.open = false; });
  function group(name, entries) {
    const d = document.createElement('details'), s = document.createElement('summary'), links = document.createElement('div');
    s.textContent = name;
    links.append(...entries.map(link));
    d.append(s,links);
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      close(d);
      // Entering with ArrowUp already brought the last focused link into view.
      if (compact.matches && nav.classList.contains('open') && !links.contains(document.activeElement)) reveal(nav,d);
    });
    d.addEventListener('focusout', ev => {
      if (!compact.matches && ev.relatedTarget && !d.contains(ev.relatedTarget)) d.open = false;
    });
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
  const top = Array.from(nav.children, node => node.querySelector('summary') || node);
  if (languages) nav.append(languages);
  mark();
  if (current === 'home' || current === 'contact') {
    window.addEventListener('hashchange',mark);
    window.addEventListener('site:locationchange',mark);
    // The chapter controls also update the address via replaceState.
    window.navigation?.addEventListener('currententrychange',mark);
    nav.addEventListener('focusin',mark);
  }
  nav.addEventListener('click',ev => { if(ev.target.closest('a')) close(); });
  document.addEventListener('click',ev => { if(!nav.contains(ev.target)) close(); });
  nav.addEventListener('keydown',ev => {
    if (ev.altKey || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    if(ev.key === 'Escape' && sets.some(d=>d.open)){
      ev.stopPropagation();
      const d = sets.find(d=>d.open);
      close();
      d.querySelector('summary').focus();
      return;
    }
    const group = ev.target.closest('details');
    if (!compact.matches && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
      const i = top.indexOf(group?.firstElementChild || ev.target);
      if (i < 0) return;
      ev.preventDefault();
      const step = (ev.key === 'ArrowRight') !== (lang === 'ar') ? 1 : -1;
      close();
      top[(i + step + top.length) % top.length].focus();
      return;
    }
    if (!group || !['ArrowUp','ArrowDown','Home','End'].includes(ev.key)) return;
    if (!group.open && (ev.key === 'Home' || ev.key === 'End')) return;
    ev.preventDefault();
    const links = Array.from(group.querySelectorAll('a'));
    const i = links.indexOf(ev.target);
    const next = ev.key === 'Home' ? 0 : ev.key === 'End' ? links.length - 1 :
      ev.key === 'ArrowDown' ? i + 1 : i < 0 ? links.length - 1 : i - 1;
    close(group);
    group.open = true;
    (links[next] || group.firstElementChild).focus();
  });
  const button = document.querySelector('.hdr .menu');
  button.addEventListener('click', () => {
    if(nav.classList.contains('open')) home.focus();
    else close();
  });
  document.addEventListener('focusin',ev => {
    if(nav.classList.contains('open') && !nav.contains(ev.target) && ev.target!==button) { close(); closeMenu(false); }
  });
  compact.addEventListener('change',()=>{ close(); closeMenu(false); });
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
  else if (['home','research','publications','literature','about','project','post'].includes(page))
    import('./reading.js').then(m => m.readingGuide(page)).catch(warn);
}
