// Enhance the original grouped lists. Their localised titles, checks and
// destinations remain the source of the search results and related links.
const copy={
  en:{
    find:'Find a tool',hint:'Search tools, methods or checks',topic:'All fields',kind:'All types',
    clear:'Clear filters',view:'Display tools as',cards:'Cards',list:'List',
    count:(n,total)=>n+' of '+total+' tools',empty:'No matches. Try another term or clear the filters.',
    nav:'Tool navigation',related:'Related tools',loading:'Loading tools…',
    kinds:['Calculator','Model from my code','Chart of published data','Results of my model']
  },
  da:{
    find:'Find et værktøj',hint:'Søg i værktøjer og metoder',topic:'Alle fagområder',kind:'Alle typer',
    clear:'Ryd filtre',view:'Vis værktøjer som',cards:'Kort',list:'Liste',
    count:(n,total)=>n+' af '+total+' værktøjer',empty:'Ingen resultater. Prøv et andet ord eller ryd filtrene.',
    nav:'Navigation i værktøjet',related:'Relaterede værktøjer',loading:'Henter værktøjer…',
    kinds:['Beregner','Model fra min kode','Diagram over offentliggjorte data','Resultater af min model']
  },
  ar:{
    find:'البحث عن أداة',hint:'ابحث في الأدوات والطرق والفحوص',topic:'كل المجالات',kind:'كل الأنواع',
    clear:'مسح الفلاتر',view:'طريقة عرض الأدوات',cards:'بطاقات',list:'قائمة',
    count:(n,total)=>n+' من أصل '+total+' أداة',empty:'لا توجد نتائج. جرّب كلمة أخرى أو امسح الفلاتر.',
    nav:'التنقل بين أقسام الأداة',related:'أدوات ذات صلة',loading:'جارٍ تحميل الأدوات…',
    kinds:['حاسبة','نموذج من شيفرتي','مخطط لبيانات منشورة','نتائج نموذجي']
  }
};

const kinds=['calculator','model','chart','results'];
const node=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
const label=(el,text)=>el.setAttribute('aria-label',text);
const formula=s=>s.replace(/CO2/g,'CO₂');
const normal=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}ـ\u2066-\u2069]/gu,'')
  .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/ø/g,'o').replace(/z/g,'s')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim();

export function toolRecord(lang,topic,kind,text){
  const index=(copy[lang]||copy.en).kinds.indexOf(kind);
  return {topic,kind:kinds[index]||kind,text:normal(text)};
}

export function filterTools(records,{q='',topic='',kind=''}){
  const terms=normal(q).split(' ');
  return records.filter(item=>(!topic||item.topic===topic)&&(!kind||item.kind===kind)
    &&terms.every(term=>item.text.includes(term)));
}

// Keep search terms in the fragment, separate from section links such as #h2.
export function toolHash({q,topic,kind,list}){
  const p=new URLSearchParams();
  if(q)p.set('q',q);
  if(topic)p.set('field',topic);
  if(kind)p.set('type',kind);
  if(list)p.set('view','list');
  return p.toString()?'#find?'+p:'';
}
export function toolState(hash,records){
  const p=new URLSearchParams(hash.startsWith('#find?')?hash.slice(6):'');
  const valid=(key,value)=>records.some(r=>r[key]===value)?value:'';
  return {q:(p.get('q')||'').slice(0,120),topic:valid('topic',p.get('field')),
    kind:valid('kind',p.get('type')),list:p.get('view')==='list'};
}

function directory(w,lang){
  const sections=[...document.querySelectorAll('main .tsec')];
  if(!sections.length)return;
  const topicNames=new Map(),kindNames=new Map(),records=[];
  for(const section of sections){
    const heading=section.querySelector('h2').textContent.trim();
    // Keep the full list of hydrogen technologies in the heading and search
    // index. The field selector only needs the field name in each language.
    topicNames.set(section.id,formula(section.id==='h2'?heading.split(':')[0]:heading));
    for(const card of section.querySelectorAll('.tcard')){
      const kind=card.querySelector('.k').textContent.trim();
      const parts=[...card.querySelectorAll('h3,p')].map(e=>e.textContent);
      const item=toolRecord(lang,section.id,kind,[heading,section.id,...parts].join(' '));
      kindNames.set(item.kind,kind);
      records.push({...item,card});
    }
  }
  const form=node('form','td-find'), fields=node('div','td-fields'), bar=node('div','td-bar');
  form.setAttribute('role','search');
  label(form,w.find);
  const field=node('label','td-query');
  const search=Object.assign(node('input'),{type:'search',placeholder:w.hint,maxLength:120});
  label(search,w.find);
  const icon=document.querySelector('#hdr .srch svg')?.cloneNode(true);
  if(icon)field.append(icon);
  field.append(search);
  function menu(title,names){
    const select=node('select');
    label(select,title);
    select.add(new Option(title,''));
    for(const [id,title] of names)select.add(new Option(title,id));
    return select;
  }
  const topics=menu(w.topic,topicNames), types=menu(w.kind,kindNames);
  const total=node('span','td-count'), modes=node('div','td-modes');
  total.setAttribute('role','status');
  modes.setAttribute('role','group');
  label(modes,w.view);
  const button=text=>Object.assign(node('button','',text),{type:'button'});
  const reset=button(w.clear),cards=button(w.cards),list=button(w.list);
  fields.append(field,topics,types);
  modes.append(cards,list);
  bar.append(total,reset,modes);
  form.append(fields,bar);
  sections[0].before(form);

  let compact=false,results=[];
  function apply(sync=true){
    const state={q:search.value,topic:topics.value,kind:types.value,list:compact};
    results=filterTools(records,state);
    for(const section of sections){
      const group=section.querySelector('.tgrid');
      const matches=results.filter(item=>item.topic===section.id).map(item=>item.card);
      section.hidden=!matches.length;
      group.classList.toggle('td-list',compact);
      // The card grid uses :nth-last-child to size incomplete rows.
      if(group.children.length!==matches.length||matches.some((card,i)=>group.children[i]!==card))
        group.replaceChildren(...matches);
    }
    reset.disabled=!(state.q||state.topic||state.kind);
    cards.setAttribute('aria-pressed',String(!compact));
    list.setAttribute('aria-pressed',String(compact));
    total.textContent=results.length?w.count(results.length,records.length):w.empty;
    if(sync){
      const hash=toolHash(state);
      if(hash!==location.hash){
        // Browsers can throttle frequent history updates while typing.
        try{history.replaceState(history.state,'',location.pathname+location.search+hash)}catch{}
      }
    }
  }
  function restore(){
    const state=toolState(location.hash,records);
    search.value=state.q;topics.value=state.topic;types.value=state.kind;compact=state.list;
    apply(false);
  }
  search.oninput=topics.onchange=types.onchange=()=>apply();
  cards.onclick=()=>{compact=false;apply()};
  list.onclick=()=>{compact=true;apply()};
  reset.onclick=()=>{search.value=topics.value=types.value='';apply();search.focus()};
  form.onsubmit=e=>{e.preventDefault();results[0]?.card.querySelector('h3 a').focus()};
  window.addEventListener('hashchange',()=>{
    restore();
    sections.find(s=>location.hash==='#'+s.id)?.scrollIntoView({block:'start'});
  });
  restore();
}

// Read the directory on first request only. Its pictures and scripts stay
// inert in the template. Copy just the local destinations and their names.
export function siblingTools(rows,current){
  const field=rows.find(item=>item.href===current)?.topic;
  return rows.filter(item=>field&&item.topic===field&&item.href!==current
    &&/^(?:tool-[\w-]+|project-[\w-]+|literature)\.html(?:#[\w-]+)?$/.test(item.href));
}
function related(html,current){
  const source=node('template');
  source.innerHTML=html;
  const rows=[...source.content.querySelectorAll('.tsec h3 a')].map(a=>({
    topic:a.closest('.tsec').id,href:a.getAttribute('href'),name:a.textContent
  }));
  return siblingTools(rows,current).map(({name,href})=>Object.assign(node('a','',formula(name)),{href}));
}

function toolNavigation(w){
  const back=document.querySelector('main .tl-up');
  if(!back)return;
  const nav=node('nav','td-nav'), more=node('details'), summary=node('summary','',w.related);
  const panel=node('div','td-siblings'), jumps=node('div','td-jumps');
  label(nav,w.nav);
  back.before(nav);
  more.append(summary,panel);
  nav.append(back,more,jumps);
  for(const id of ['checks','limits','sources']){
    const title=document.querySelector('#'+id+' h2');
    if(title)jumps.append(Object.assign(node('a','',title.textContent),{href:'#'+id}));
  }
  let requested=false;
  more.ontoggle=async()=>{
    if(!more.open||requested)return;
    requested=true;
    panel.textContent=w.loading;
    try {
      const response=await fetch(back.href);
      if(!response.ok)throw Error();
      const links=related(await response.text(),'tool-'+document.body.dataset.id+'.html');
      if(!links.length)throw Error();
      panel.replaceChildren(...links);
    }catch{
      panel.replaceChildren(Object.assign(node('a','',back.textContent.trim()),{href:back.href}));
      requested=false;
    }
  };
  more.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&more.open){more.open=false;summary.focus()}
  });
  more.addEventListener('focusout',e=>{if(e.relatedTarget&&!more.contains(e.relatedTarget))more.open=false});
  document.addEventListener('click',e=>{if(!more.contains(e.target))more.open=false});
}

export function toolDirectory(){
  const page=document.body.dataset.page;
  if(!['tools','tool'].includes(page)||document.querySelector('.td-find,.td-nav'))return;
  const lang=document.documentElement.lang,w=copy[lang]||copy.en;
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href=new URL('../css/tool-directory.css',import.meta.url).href;
  document.head.append(style);
  if(page==='tools')directory(w,lang);
  else toolNavigation(w);
}
