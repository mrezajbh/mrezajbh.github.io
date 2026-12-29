// Relative destinations belong to the edition of search.js that loaded the index.
// Links such as ../game.html intentionally leave the edition.
export const editionRoot = moduleURL => new URL('../../', moduleURL);

// Index keys stay the same even on translated pages.
const kinds = ['', 'Project', 'Tool', 'Papers', 'Post', 'CAD design', 'Game', 'Page'];
const labels = {
  en: ['All', 'Projects', 'Tools', 'Key papers', 'Posts', 'CAD', 'Game', 'Pages', 'Search within'],
  da: ['Alle', 'Projekter', 'Værktøjer', 'Nøgleartikler', 'Indlæg', 'CAD', 'Spil', 'Sider', 'Søg i'],
  ar: ['الكل', 'المشاريع', 'الأدوات', 'أوراق أساسية', 'التدوينات', 'CAD', 'اللعبة', 'الصفحات', 'نطاق البحث']
};
export function catalogueTotals(index) {
  const count = key => index.filter(e => e.kind === key).length;
  return {pages:index.filter(e => !/[?#]/.test(e.url)).length, topics:count('Papers'), tools:count('Tool')};
}

// Scope before ranking so a highly ranked group never pushes other categories out of reach.
export function scopedResults(index, kind, query, hasWords, find) {
  const entries = kind ? index.filter(e => e.kind === kind) : index;
  if (hasWords) return find(entries, query);
  return {all:true, results:kind ? entries.map(entry => ({entry, url:entry.url})) : []};
}

export function scopeControls(dialog, select) {
  const strings = labels[document.documentElement.lang] || labels.en;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('../css/search-scope.css', import.meta.url);
  document.head.append(css);
  const group = document.createElement('div');
  group.className = 'sr-scope';
  group.setAttribute('role','group');
  group.setAttribute('aria-label',strings.at(-1));
  kinds.forEach((kind, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = strings[i];
    b.setAttribute('aria-pressed',String(i === 0));
    b.setAttribute('aria-controls','sr-l');
    b.addEventListener('click', () => {
      for (const other of group.children) other.setAttribute('aria-pressed',String(other === b));
      b.scrollIntoView({block:'nearest',inline:'nearest'});
      select(kind);
    });
    group.append(b);
  });
  dialog.querySelector('.sr-f').after(group);
}
