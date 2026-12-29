// Enhance the same cards used by site.js and by the static pages. Keep the
// original ordering, links, focus targets and native theme/type controls.
const copy = {
  en:{
    projects:'Search projects', posts:'Search posts', projectHint:'Search by topic, method or year',
    postHint:'Search by title, topic or date', code:'With code', clear:'Clear filters',
    themes:'All themes', types:'All types',
    view:'View', cards:'Cards', list:'List', empty:'No matches. Try another term or clear the filters.',
    count:(n,total,projects)=>n+' of '+total+(projects?' projects':' posts')
  },
  da:{
    projects:'Søg i projekter', posts:'Søg i indlæg', projectHint:'Søg efter emne, metode eller år',
    postHint:'Søg efter titel, emne eller dato', code:'Med kode', clear:'Ryd filtre',
    themes:'Alle temaer', types:'Alle typer',
    view:'Visning', cards:'Kort', list:'Liste', empty:'Ingen resultater. Prøv et andet søgeord, eller ryd filtrene.',
    count:(n,total,projects)=>n+' af '+total+(projects?' projekter':' indlæg')
  },
  ar:{
    projects:'البحث في المشاريع', posts:'البحث في التدوينات', projectHint:'ابحث بالموضوع أو المنهج أو السنة',
    postHint:'ابحث بالعنوان أو الموضوع أو التاريخ', code:'مع شيفرة', clear:'مسح الفلاتر',
    themes:'كل المحاور', types:'كل الأنواع',
    view:'طريقة العرض', cards:'بطاقات', list:'قائمة', empty:'لا توجد نتائج. جرّب كلمة أخرى أو امسح الفلاتر.',
    count:(n,total,projects)=>(projects?'المشاريع':'التدوينات')+' المعروضة '+n+' من '+total
  }
};

// Use the site's search rules for accents, chemical subscripts and Arabic
// spellings. Strip optional vocalisation from both the text and the query.
const normal = (text,matcher)=>matcher.plain(text.replace(/[\u0640\u064b-\u0652\u0670]/g,'')).replace(/,/g,'.');
export function projectRecord(project,site,matcher){
  const {title,theme,year,summary,results,outputs}=project;
  const text=[title,site.SHORT[theme],year,summary,project.card,...results,...outputs.map(([label])=>label)];
  const code=outputs.some(([,url])=>/^https:\/\/(?:github\.com\/|mrezajbh\.dk\/assets\/code\/)/.test(url));
  return {category:theme,code,text:normal(text.join(' '),matcher)};
}

export function directoryResults(entries,{category='all',q='',code=false},matcher){
  const terms=normal(q,matcher).split(/\s+/).filter(Boolean);
  const counts=new Map();
  const shown=entries.map(item=>{
    if((code&&!item.code)||!terms.every(term=>item.text.includes(term)))return false;
    for(const key of ['all',item.category])counts.set(key,(counts.get(key)||0)+1);
    return category==='all'||category===item.category;
  });
  return {shown,counts};
}

export function directoryAddress(base,page,{category,q,code,list}){
  const url=new URL(base), key=page==='projects'?'theme':'type';
  for(const [k,v] of [[key,category==='all'?'':category],['q',q.trim()],['view',list?'list':''],['code',page==='projects'&&code?'1':'']]){
    if(v)url.searchParams.set(k,v);
    else url.searchParams.delete(k);
  }
  return url.pathname+url.search+url.hash;
}

// The phone selector and the wide category bar use the same localised
// names, counts and click handler. Changing width must not reset a filter.
export function connectCategories(select,buttons,all){
  const choices=buttons.map(chip=>{
    const option=select.ownerDocument.createElement('option');
    option.value=chip.dataset.t;
    const name=chip.cloneNode(true);
    name.querySelector('small')?.remove();
    const title=option.value==='all'?all:name.textContent.trim().replace(/CO2/g,'CO₂');
    select.append(option);
    return {option,count:chip.querySelector('small'),title};
  });
  select.onchange=()=>buttons[select.selectedIndex]?.click();
  return (selected,counts)=>{
    for(const {option,count,title} of choices){
      const size=String(counts.get(option.value)||0);
      if(count)count.textContent=size;
      option.textContent=title+' ('+size+')';
    }
    select.value=selected;
  };
}

export async function enhanceDirectory(page,site,matcher){
  if(page!=='projects'&&page!=='posts')return;
  const projects=page==='projects';
  const bar=document.getElementById(projects?'filter':'pfilter'), grid=document.getElementById(projects?'grid':'plist');
  if(!bar||!grid||!grid.children.length||grid.classList.contains('rd-results'))return;
  const asset=name=>new URL('assets/js/'+name+'.js',document.baseURI).href;
  // These modules are already loaded by the current language's site.js.
  matcher??=await import(asset('search'));
  if(projects&&!site)site=(await import(asset('data'))).SITE;

  const cards=[...grid.children], buttons=[...bar.querySelectorAll('button[data-t]')];
  if(!buttons.some(b=>b.dataset.t==='all'))return;
  const byLink=new Map(projects?site.projects.map(p=>['project-'+p.id+'.html',p]):[]);
  if(projects&&cards.some(a=>!byLink.has(a.getAttribute('href'))))return;
  const records=cards.map(a=>projects?projectRecord(byLink.get(a.getAttribute('href')),site,matcher):{
    category:a.dataset.type, text:normal([...a.children].map(c=>c.textContent).join(' '),matcher)
  });
  const lang=document.documentElement.lang, t=copy[lang]||copy.en;
  function el(name,cls,text){
    const node=document.createElement(name);
    if(cls)node.className=cls;
    if(text)node.textContent=text;
    return node;
  }
  const style=el('link');
  style.rel='stylesheet';
  style.href=new URL('../css/research-directory.css',import.meta.url).href;
  document.head.append(style);

  const form=el('form','rd-search'), field=el('label','rd-field'), input=el('input');
  form.setAttribute('role','search');
  form.setAttribute('aria-label',t[page]);
  input.type='search';
  input.dir='auto';
  input.maxLength=120;
  input.placeholder=projects?t.projectHint:t.postHint;
  input.setAttribute('aria-label',t[page]);
  input.setAttribute('aria-controls',grid.id);
  const icon=document.querySelector('#hdr .srch svg')?.cloneNode(true);
  if(icon)field.append(icon);
  field.append(input);
  form.append(field);
  const categories=el('select','rd-category'), all=projects?t.themes:t.types;
  categories.setAttribute('aria-label',bar.getAttribute('aria-label')||all);
  categories.setAttribute('aria-controls',grid.id);
  const updateCategories=connectCategories(categories,buttons,all);
  form.append(categories);
  const code=el('input');
  if(projects){
    const label=el('label','rd-code');
    code.type='checkbox';
    label.append(code,t.code);
    form.append(label);
  }
  const views=el('div','rd-views'), tiles=el('button','',t.cards), rows=el('button','',t.list);
  views.setAttribute('role','group');
  views.setAttribute('aria-label',t.view);
  for(const button of [tiles,rows]){
    button.type='button';
    button.setAttribute('aria-controls',grid.id);
    views.append(button);
  }
  form.append(views);
  const line=el('div','rd-summary'), status=el('span'), reset=el('button','',t.clear);
  reset.type='button';
  status.setAttribute('role','status');
  status.setAttribute('aria-atomic','true');
  line.append(status,reset);
  bar.before(form);
  bar.after(line);
  grid.classList.add('rd-results');

  // The native chip handler rewrites the address synchronously. Keep all
  // search options and unrelated parameters when a visitor changes a chip.
  let base, list;
  function update(write=true){
    const state={category:buttons.find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.t||'all',
      q:input.value,code:projects&&code.checked,list};
    const {shown,counts}=directoryResults(records,state,matcher);
    const first=shown.indexOf(true);
    cards.forEach((card,i)=>{
      card.hidden=!shown[i];
      if(!projects){
        card.classList.toggle('lead',i===first&&!list);
        if(i===first&&!list)for(const source of card.querySelectorAll('.pic [sizes]')){
          source.sizes='(max-width:860px) 92vw, (max-width:1380px) 53vw, 716px';
        }
      }
    });
    updateCategories(state.category,counts);
    const n=counts.get(state.category)||0;
    status.textContent=n?t.count(n,cards.length,projects):t.empty;
    reset.hidden=!(state.code||state.q||state.category!=='all');
    grid.classList.toggle('rd-list',list);
    tiles.setAttribute('aria-pressed',String(!list));
    rows.setAttribute('aria-pressed',String(list));
    if(write){
      const url=directoryAddress(base,page,state);
      if(url!==location.pathname+location.search+location.hash){
        // Some browsers throttle rapid history writes. Keep the results usable.
        try{history.replaceState(history.state,'',url)}
        catch(error){if(error.name!=='SecurityError')throw error}
      }
    }
  }
  function restore(){
    base=location.href;
    const params=new URL(base).searchParams;
    const current=buttons.find(b=>b.dataset.t===params.get(projects?'theme':'type'))||buttons.find(b=>b.dataset.t==='all');
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===current)));
    input.value=(params.get('q')||'').slice(0,input.maxLength);
    list=params.get('view')==='list';
    code.checked=projects&&params.get('code')==='1';
    update(false);
  }
  bar.addEventListener('click',e=>{if(e.target.closest('button[data-t]'))update()});
  input.oninput=code.onchange=()=>update();
  tiles.onclick=()=>{list=false;update()};
  rows.onclick=()=>{list=true;update()};
  form.onsubmit=e=>{
    e.preventDefault();
    grid.querySelector('a:not([hidden])')?.focus();
  };
  reset.onclick=()=>{
    input.value='';code.checked=false;
    buttons.find(b=>b.dataset.t==='all').click();
    input.focus();
  };
  window.addEventListener('popstate',restore);
  restore();
}
