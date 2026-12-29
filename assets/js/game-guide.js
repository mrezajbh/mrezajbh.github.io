// Reading and navigation only. The game owns its controls, URL commands and saves.
const paths = [
  ['game.html', 'Play', 'Spil', 'العب'],
  ['game-book.html', 'Technology book', 'Teknologibog', 'كتاب التقنيات'],
  ['game-desk.html', 'Experiments', 'Forsøg', 'التجارب'],
  ['game-theory.html', 'Theory', 'Teori', 'النظرية'],
  ['game-lessons.html', 'Findings', 'Resultater', 'النتائج'],
  ['post-mill-to-molecule-results.html', 'Study summary', 'Resumé', 'ملخّص الدراسة'],
  ['game-results/', 'Working paper', 'Arbejdspapir', 'ورقة العمل']
];
const language = lang => lang === 'ar' ? 3 : lang === 'da' ? 2 : 1;
const text = (lang, ...choices) => choices[language(lang)-1];

export function destinations(lang, current, localGame = lang === 'en') {
  const paper = current === 'game-results/';
  return paths.map(([file, ...names]) => {
    const english = lang !== 'en' && (file === 'game-results/' || (file === 'game.html' && !localGame));
    const href = (english || paper ? '../' : '') + file;
    return {href, title:text(lang, ...names) + (english ? ' (EN)' : ''), current:file === current};
  });
}

function node(tag, name, label) {
  const el = document.createElement(tag);
  if (name) el.className = name;
  if (label) el.textContent = label;
  return el;
}
function link(href, title, name) {
  const el = node('a', name, title);
  el.href = href;
  return el;
}
function option(value, label) {
  const el = node('option', '', label);
  el.value = value;
  return el;
}

// Keep every route within the existing help text, including while a game is paused.
export const starts = [
  ['missions', 'mill', ['Try a short mission', 'Prøv en kort mission', 'جرّب مهمة قصيرة'],
    ['Choose a town’s request and work toward a single goal.', 'Vælg en opgave fra en by, og arbejd mod ét mål.', 'اختر طلبًا من إحدى المدن وركّز على هدف واحد.']],
  ['real-time', 'askov', ['Build your first town', 'Byg din første by', 'ابنِ مدينتك الأولى'],
    ['Learn to move the map, send crews and expand a town.', 'Lær at flytte kortet, sende hold ud og udvide en by.', 'تعلّم تحريك الخريطة وإرسال فرق العمل وتوسيع المدينة.']],
  ['questions', 'q-amoc', ['Test a climate scenario', 'Afprøv et klimascenarie', 'اختبر سيناريو مناخيًا'],
    ['What changes if the Atlantic circulation slows down?', 'Hvad ændrer sig, hvis havstrømmene i Atlanterhavet svækkes?', 'ما الذي يتغيّر إذا تباطأت التيارات في المحيط الأطلسي؟']]
];

function portal(lang, guide) {
  const host = document.querySelector('#main > .sec > .wrap > .g-more');
  if (!host) return;
  const section = node('section','gg-guide'), heading = node('div','gg-head');
  section.id = 'game-guide';
  const title = text(lang, 'Game guide', 'Spilguide', 'دليل اللعبة');
  const topics = node('select'), prompt = text(lang, 'Jump to a topic', 'Gå til et emne', 'انتقل إلى موضوع');
  topics.setAttribute('aria-label', prompt);
  topics.required = true;
  topics.append(option('', prompt));
  for (const h of host.querySelectorAll(':scope > section[id] > h2')) {
    topics.append(option(h.parentElement.id, h.textContent.trim()));
  }
  const jump = node('form', 'gg-jump');
  jump.append(topics, node('button','',text(lang,'Go','Gå','انتقل')));
  jump.onsubmit = event => {
    event.preventDefault();
    const part = document.getElementById(topics.value);
    if (!part || !host.contains(part)) return;
    part.tabIndex = -1;
    part.focus({preventScroll:true});
    location.hash = part.id;
  };
  heading.append(node('h2','',title), jump);
  const grid = node('div','gg-starts');
  for (const [id, file, names, captions] of starts) {
    const route = link('#'+id), picture = node('picture'), avif = node('source'), image = node('img');
    const asset = new URL('../img/game/moments/'+file, import.meta.url).href;
    avif.type = 'image/avif';
    avif.srcset = asset+'.avif';
    image.loading = 'lazy';
    image.alt = '';
    image.width = 960;
    image.height = 480;
    image.src = asset+'.webp';
    picture.append(avif, image);
    route.append(picture, node('strong','',text(lang,...names)), node('span','',text(lang,...captions)));
    grid.append(route);
  }
  section.append(heading, grid, node('small','',text(lang,'Illustrations from the game', 'Illustrationer fra spillet', 'رسوم توضيحية من اللعبة')), guide);
  // The existing .sec becomes inert during play. Keep all new controls inside it.
  host.before(section);
  document.querySelector('.g-hero .sm')?.append(' ',link('#game-guide',title,'gg-anchor'));
  if (location.hash === '#game-guide') section.scrollIntoView({behavior:'instant'});
}

// Mirror the paper’s printed rows instead of introducing a second scenario dataset.
export function filterRuns(rows, world, plan) {
  let count = 0;
  for (const row of rows) {
    row.hidden = !!((world && world !== row.cells[0].textContent) || (plan && plan !== row.cells[1].textContent));
    if (!row.hidden) count++;
  }
  return count;
}

function paperControls() {
  const table = document.querySelector('#all-runs .table-scroll');
  const rows = [...(table?.querySelectorAll('tbody tr') || [])];
  if (!rows.length || rows.some(row => row.cells.length < 2)) return;
  const controls = node('div','gg-runs'), count = node('span');
  count.setAttribute('role','status');
  const filters = ['World','Strategy'].map((name,i) => {
    const label = node('label','',name), select = node('select');
    select.append(option('', i ? 'All strategies' : 'All worlds'));
    for (const value of new Set(rows.map(row => row.cells[i].textContent))) select.append(option(value,value));
    label.append(select);
    controls.append(label);
    return select;
  });
  const [world, plan] = filters;
  const atlas = new Map([...document.querySelectorAll('#gallery details')].map(d => [d.querySelector('summary')?.textContent.trim(), d]));
  const reset = node('button','','Reset'), maps = node('button','','View maps');
  reset.type = maps.type = 'button';
  function apply() {
    const visible = filterRuns(rows, world.value, plan.value);
    count.textContent = visible+' of '+rows.length+' runs';
    maps.hidden = !atlas.has(world.value);
  }
  maps.onclick = () => {
    const entry = atlas.get(world.value);
    if (!entry) return;
    entry.open = true;
    entry.querySelector('summary').focus({preventScroll:true});
    entry.scrollIntoView({block:'start', behavior:'instant'});
  };
  reset.onclick = () => {
    world.value = plan.value = '';
    apply();
    world.focus();
  };
  world.onchange = plan.onchange = apply;
  controls.append(reset, count, maps);
  table.before(controls);
  document.querySelector('.hero-paper .btns')?.prepend(link('#all-runs','Compare runs','btn'));
  apply();
}

export function gameGuide() {
  if (document.querySelector('.gg-links')) return;
  const main = document.querySelector('#main'), lang = document.documentElement.lang;
  const current = main?.querySelector('.hero-paper') ? 'game-results/' : location.pathname.split('/').pop();
  if (!main || !paths.some(([file]) => file === current)) return;
  const css = node('link');
  css.rel = 'stylesheet';
  css.href = new URL('../css/game-guide.css',import.meta.url).href;
  document.head.append(css);
  const nav = node('nav','gg-links');
  nav.setAttribute('aria-label', 'Mill to Molecule');
  const localGame = lang === 'en' || current === 'game.html' || !!document.querySelector('a[href="game.html"]');
  for (const entry of destinations(lang,current,localGame)) {
    const item = link(entry.href,entry.title);
    if (entry.current) item.setAttribute('aria-current','page');
    nav.append(item);
  }
  if (current === 'game.html') portal(lang,nav);
  else if (current === 'game-results/') {
    main.prepend(nav);
    paperControls();
  } else if (current.startsWith('post-')) {
    const wrap = node('div','wrap gg-article');
    wrap.append(nav);
    main.querySelector('.post-hd')?.after(wrap);
  } else main.querySelector('.page-hd > .wrap')?.prepend(nav);
}
