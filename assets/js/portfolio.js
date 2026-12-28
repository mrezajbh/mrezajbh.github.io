import {records, citation, bib, save, copy, csv, researchIndex, answer} from './research-records.js';

const $=q=>document.querySelector(q);
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
const a=(name,href,cls='')=>Object.assign(el('a',cls,name),{href});
const button=(name,fn,cls='mj-btn')=>Object.assign(el('button',cls,name),{type:'button',onclick:fn});
const btnCopy=(label,value,cls)=>button(label,e=>copy(value,e.currentTarget),cls);
const heading=(label,level=3)=>el('h'+level,'',label);
function ask(site,papers,matcher,lang){
  const messages={
    en:['Ask about a method, project or result','Find answers','No close match. Try a chemical name, project or technique.','Search the publications','Partial matches from the research records','View project','Open source code','Read at DOI',['Neutron imaging','CO₂ to methanol','Ammonia corrections'],['Project','Code','Article','Preprint']],
    da:['Spørg om en metode, et projekt eller et resultat','Find svar','Ingen nære resultater. Prøv et stof, et projekt eller en metode.','Søg i publikationerne','Delvise resultater','Se projekt','Se kildekode','Læs via DOI',['Neutronbilleder','CO₂ methanol','Ammoniak'],['Projekt','Kode','Artikel','Preprint']],
    ar:['اسأل عن طريقة أو مشروع أو نتيجة','ابحث عن إجابات','لم نجد تطابقًا قريبًا. جرّب اسم مادة أو مشروع أو تقنية.','ابحث في المنشورات','نتائج مطابقة جزئيًا','عرض المشروع','عرض الشيفرة','قراءة عبر DOI',['التصوير النيوتروني','ميثانول','الأمونيا'],['مشروع','شيفرة','مقالة','مسودة بحث']]
  };
  const labels=messages[lang]||messages.en;
  const host=$('#ask-ui');
  if(!host)return;
  const form=el('form','mj-form'), input=el('input'), examples=el('div','mj-links'), out=el('div','mj-answer');
  input.type='search';input.maxLength=180;input.required=true;
  input.placeholder=labels[0];
  input.setAttribute('aria-label',labels[0]);
  const submit=el('button','btn pri',labels[1]);submit.type='submit';form.append(input,submit);
  out.setAttribute('aria-live','polite');
  let index;
  function show(){
    index??=researchIndex(site,papers,matcher);
    const matches=answer(index,input.value,matcher);
    out.replaceChildren();
    if(!matches.length)out.append(el('p','mj-note',labels[2]),a(labels[3],'publications.html','mj-link'));
    else{
      if(matches[0].partial)out.append(el('p','mj-note',labels[4]));
      for(const hit of matches){
        const art=el('article'), h=heading('');
        h.append(a(hit.title,hit.url));
        art.append(el('span','mj-label',labels[9][messages.en[9].indexOf(hit.kind)]),h,el('p','',hit.excerpt),a(hit.kind==='Project'?labels[5]:hit.kind==='Code'?labels[6]:labels[7],hit.url,'mj-link'));
        out.append(art);
      }
    }
  }
  for(const q of labels[8]){
    examples.append(button(q,()=>{input.value=q;show()},'mj-link'));
  }
  form.onsubmit=e=>{e.preventDefault();show()};
  input.oninput=()=>out.replaceChildren();
  host.replaceChildren(form,examples,out);
}
function publicationTools(page,site,papers,tools,unitPage,benchOf,{plain}){
  const map=new Map(papers.map(p=>[p.url,p]));
  const dialog=el('dialog','mj-detail');dialog.setAttribute('aria-labelledby','paper-name');
  document.body.append(dialog);
  const target=p=>'publications.html#'+p.slug;
  function show(p){
    const j=p.project, head=el('header'), content=el('div','mj-content'), title=heading(p.title,2);
    title.id='paper-name';
    const close=button('Close',()=>dialog.close());
    head.append(el('span','mj-label',p.type+' · '+p.year),close);
    content.append(title,el('p','',p.authors),el('p','',p.journal+' '+p.volume));
    const primary=el('div','mj-actions');
    primary.append(a('Read original',p.url,'mj-btn primary'),btnCopy('Copy citation',citation(p)),button('Download BibTeX',()=>save(bib(p),p.slug+'.bib','application/x-bibtex')),btnCopy('Copy page link',new URL(target(p),location.href).href));
    content.append(primary);
    const code=el('details');code.append(el('summary','','View BibTeX'),el('pre','',bib(p)),btnCopy('Copy BibTeX',bib(p)));content.append(code);
    if(p.correction){
      const section=el('section','mj-correction');
      section.append(heading('Model corrected in December 2026'),el('p','','The DOI identifies the original preprint. The revised calculations have a separate record. The original levelized cost is invalid.'));
      const table=el('table','mj-table'), thead=table.createTHead().insertRow(), body=table.createTBody();
      for(const col of ['Quantity','Original model','Corrected model'])thead.append(Object.assign(el('th','',col),{scope:'col'}));
      for(const values of p.correction.rows){
        const tr=body.insertRow();tr.append(Object.assign(el('th','',values[0]),{scope:'row'}));
        for(const v of values.slice(1))tr.insertCell().textContent=v;
      }
      const dl=button('Download comparison CSV',()=>save(csv([['Original preprint',p.url],['Corrected model','December 2026','https://mrezajbh.dk/project-'+j.id+'.html'],['Quantity','Original','Corrected'],...p.correction.rows]),p.slug+'-correction.csv','text/csv'));
      section.append(table,dl);content.append(section);
    }
    const result=p.result||((p.doi.endsWith('0c02116'))?j?.sections[0]?.p[0]:j?.summary);
    if(result){
      const fig=el('figure'), cap=el('figcaption');
      if(j){
        const img=el('img');img.src='assets/img/pj/a/'+j.id+'-600.avif';img.alt='Project illustration';img.onerror=()=>{img.onerror=null;img.src='assets/img/pj/'+j.id+'.webp'};fig.append(img);
      }else fig.style.display='block';
      cap.append(el('span','mj-label',p.correction?'Model history':'Research summary'),document.createTextNode(result));
      fig.append(cap);content.append(fig);
    }
    if(j){
      const links=el('div','mj-links');links.append(a('Project and methods','project-'+j.id+'.html'));
      for(const [label,url] of j.outputs.filter(([,u])=>u.includes('github.com/')))links.append(a(label,url));
      content.append(heading('Methods and materials'),links);
      if(j.results.length && j.id!=='co2-decomposition-dbd-plasma'){
        links.append(button('Export project findings',()=>save(csv([['Project',j.title],['DOI',p.doi],['Basis',p.correction?'Corrected model, December 2026':'Project summary'],...j.results.map((t,i)=>['Finding '+(i+1),t])]),p.slug+'-findings.csv','text/csv'),'mj-link'));
      }
      const sims=el('div','mj-links');
      for(const [href,title,short] of tools[j.id]||[])sims.append(a(short||title,href));
      if(benchOf[j.id])sims.append(a('Run related calculator',unitPage[benchOf[j.id]]));
      if(sims.childElementCount)content.append(heading('Explore related models'),sims);
    }
    dialog.replaceChildren(head,content);
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;close.focus({preventScroll:true});
  }
  function followHash(){
    const paper=papers.find(p=>location.hash==='#'+p.slug);
    if(paper)show(paper);else if(dialog.open)dialog.close();
  }
  dialog.onclose=()=>{if(papers.some(p=>location.hash==='#'+p.slug))history.replaceState(null,'',location.pathname+location.search)};
  dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close()});
  const rows=[];
  for(const link of document.querySelectorAll('main .row .vn a[href^="https://doi.org/"]')){
    const p=map.get(link.href);
    if(!p)continue;
    const row=link.closest('.row'), text=link.parentElement.parentElement;
    const actions=el('div','mj-links');
    const details=a('Paper details',target(p));
    if(page==='publications')details.onclick=ev=>{
      if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
      ev.preventDefault();history.replaceState(null,'','#'+p.slug);show(p);
    };
    actions.append(details,btnCopy('Copy citation',citation(p),'mj-link'),button('BibTeX',()=>save(bib(p),p.slug+'.bib','application/x-bibtex'),'mj-link'));
    if(p.correction)link.parentElement.after(a('Corrected model · December 2026 · Compare versions',target(p),'mj-revision'));
    text.append(actions);
    rows.push({row,p});
  }
  if(page==='project'){
    const p=papers.filter(t=>t.project?.id===document.body.dataset.id);
    const place=$('#pd .pd-body')||$('.pd-body');
    if(place&&p.length){
      const block=el('div','mj-actions mj-paper-links');
      p.forEach(r=>block.append(a(r.correction?'See the model correction':'Paper details · '+r.year,target(r),'mj-btn'),btnCopy('Copy '+r.year+' citation',citation(r))));
      place.prepend(block);
    }
  }
  if(page!=='publications')return;
  const filters=el('div','mj-filter'), search=el('input'), status=el('p','mj-note');
  search.type='search';search.placeholder='Title, author, journal, DOI or year';search.setAttribute('aria-label','Filter papers');
  const select=(label,options)=>{
    const s=el('select');s.setAttribute('aria-label',label);
    for(const [value,name] of [['',label],...options])s.append(new Option(name,value));
    return s;
  };
  const kind=select('All types',[['Article','Journal articles'],['Preprint','Preprints'],['corrected','Corrected models']]);
  const topic=select('All topics',[...new Set(papers.map(p=>p.theme))].map(k=>[k,site.SHORT[k]]));
  status.setAttribute('role','status');
  const dl=button('Export BibTeX',()=>save(rows.filter(({row})=>!row.hidden).map(({p})=>bib(p)).join('\n'),'selected-publications.bib','application/x-bibtex'));
  function filter(){
    const terms=plain(search.value).split(' ').filter(Boolean);
    let count=0;
    for(const {row,p} of rows){
      const corpus=plain([p.title,p.doi,p.authors,p.journal,p.year,p.project?.title,p.result].join(' '));
      row.hidden=!(terms.every(t=>corpus.includes(t))&&(!topic.value||p.theme===topic.value)&&(!kind.value||kind.value===p.type||kind.value==='corrected'&&p.correction));
      if(!row.hidden){row.classList.add('in');count++;}
    }
    for(const id of ['#pubs','#pre']){
      const box=$(id);box.closest('section').hidden=![...box.children].some(r=>!r.hidden);
    }
    status.textContent=count?count+' of '+rows.length+' papers':'No papers match. Clear the filters or try another term.';
    dl.disabled=!count;
  }
  filters.append(search,kind,topic,dl,button('Clear',()=>{search.value=kind.value=topic.value='';filter();search.focus()}),status);
  if(rows.length===papers.length){
    $('.page-hd .wrap').append(filters);
    filters.oninput=filter;filter();
  }
  window.addEventListener('hashchange',followHash);followHash();
}
function collaboration(site){
  const wrap=$('#links').parentElement, block=el('section','mj-collab');
  block.id='collaborate';
  const choices=el('div','mj-actions'), hint=el('p'), actions=el('div','mj-links');
  const data=[
    ['Experimental research','reactor experiments','the gas mixture, research question and available measurements'],
    ['Process design','process integration','the process boundary, feed and product targets, and available operating data'],
    ['Model validation','model validation','the model version, validation dataset and quantity to compare']
  ];
  const who=site.profile.links.find(x=>x[0]==='LinkedIn');
  function select(index){
    const [,topic,more]=data[index];
    [...choices.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    hint.textContent='In your message, include '+more+'. Share only non-confidential information.';
    const draft='Hello Mohammadreza, I would like to discuss a collaboration on '+topic+'.\n\nOrganisation and role: \nProject goal: \nTechnical context ('+more+'): \nWhat we would like to work on together: \nTimeline: ';
    actions.replaceChildren(a('Contact on LinkedIn',who[2]),btnCopy('Copy enquiry template',draft,'mj-link'));
  }
  data.forEach(([label],i)=>choices.append(button(label,()=>select(i))));
  block.append(heading('Research and industry collaborations',2),choices,hint,actions);select(0);wrap.prepend(block);
  if(location.hash==='#collaborate')block.scrollIntoView({behavior:'instant'});
}
function crossLinks(page,site,units){
  const id=document.body.dataset.id, u=units[id];
  const entry=page==='design'?$('#viewer .wrap'):page==='tools'?$('.page-hd .wrap'):null;
  if(entry){
    const links=el('div','mj-links mj-lab-links');
    if(u)links.append(a('Explore related flow and reactions','index.html?unit='+u+(id.startsWith('planar')?'&geo=flat':'')+'#bench'));
    if(page==='tools')links.append(a('Compare lab scenarios','index.html?unit=dbd#bench'),a('Model fuel production','index.html?unit=plant#bench'));
    if(id==='tubular-dbd')links.append(a('View the experiment at PSI','project-neutron-imaging-psi.html'));
    entry.append(links);
  }
  if(page==='project'&&id==='neutron-imaging-psi'){
    const place=$('#pd .pd-body'),p=site.projects.find(p=>p.id===id);
    const section=el('div','mj-collab'), links=el('div','mj-links');
    links.append(a('Beamtime report on LinkedIn',p.outputs[0][1]),a('Related tubular DBD design','design-tubular-dbd.html'),a('Discuss an experiment','contact.html#collaborate'));
    section.append(el('span','mj-label','Experimental work · ICON beamline, PSI'),heading('Hydrogen plasma and iron ore',2),
      el('p','','The experiment used neutron imaging to observe the reactor setup in real time. The November 2026 report describes the beamtime. The illustrations here show the concept and do not represent neutron measurements.'),links);
    place?.prepend(section);
  }
}
export async function enhance(page,site,matcher,tools,unitPage,benchOf){
  const lang=document.documentElement.lang;
  if(lang!=='en'){
    if(page==='home')ask(site,records(site),matcher,lang);
    if(page==='contact'){
      const label=lang==='da'?'Drøft et projekt (EN)':'ناقش مشروعًا (EN)';
      const link=a(label,'../contact.html#collaborate','mj-btn');
      link.id='collaborate';$('#links').before(link);
      if(location.hash==='#collaborate')link.scrollIntoView({behavior:'instant'});
    }
    if(['publications','research','home'].includes(page)){
      const source=records((await import('./data.js')).SITE);
      const isDa=lang==='da';
      for(const row of document.querySelectorAll('main .row .vn a[href^="https://doi.org/"]')){
        const record=source.find(p=>p.url===row.href);
        if(!record)continue;
        const links=el('div','mj-links');
        links.append(a(isDa?'Artikeloplysninger (EN)':'تفاصيل البحث (EN)','../publications.html#'+record.slug),
          button(isDa?'Kopiér reference':'نسخ الاقتباس',e=>copy(citation(record),e.currentTarget,lang),'mj-link'),
          button('BibTeX',()=>save(bib(record),record.slug+'.bib','application/x-bibtex'),'mj-link'));
        if(record.correction)links.prepend(a(isDa?'Rettet model · december 2026':'النموذج المصحح · ديسمبر 2026','../publications.html#'+record.slug,'mj-revision'));
        row.parentElement.parentElement.append(links);
      }
    }
    return;
  }
  if(page==='contact')return collaboration(site);
  if(['design','tools','project'].includes(page))crossLinks(page,site,benchOf);
  if(!['home','project','publications','research'].includes(page))return;
  const papers=records(site);
  if(page==='home')ask(site,papers,matcher,lang);
  publicationTools(page,site,papers,tools,unitPage,benchOf,matcher);
}
