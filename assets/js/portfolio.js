import {records, citation, bib, ris, matchingPapers, listHash, readList, save, copy, csv, researchIndex, answer, passages} from './research-records.js';

const $=q=>document.querySelector(q);
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
const a=(name,href,cls='')=>Object.assign(el('a',cls,name),{href});
const button=(name,fn,cls='mj-btn')=>Object.assign(el('button',cls,name),{type:'button',onclick:fn});
const btnCopy=(label,value,cls)=>button(label,e=>copy(value,e.currentTarget,document.documentElement.lang),cls);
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
  let index,full,request=0;
  const t=(en,da,ar)=>({da,ar}[lang]||en);
  function show(){
    const seq=++request,query=input.value;
    index??=researchIndex(site,papers,matcher);
    const matches=answer(index,input.value,matcher);
    out.replaceChildren();
    if(!matches.length)out.append(el('p','mj-note',labels[2]),a(labels[3],'publications.html','mj-link'));
    else{
      if(matches[0].partial)out.append(el('p','mj-note',labels[4]));
      for(const hit of matches){
        const art=el('article'), h=heading('');
        const corrected=papers.find(p=>p.url===hit.url&&p.correction);
        const destination=corrected?'publications.html#'+corrected.slug:hit.url;
        h.append(a(hit.title,destination));
        art.append(el('span','mj-label',labels[9][messages.en[9].indexOf(hit.kind)]),h,el('p','',hit.excerpt),a(corrected?paperText[lang].compare:hit.kind==='Project'?labels[5]:hit.kind==='Code'?labels[6]:labels[7],destination,'mj-link'));
        out.append(art);
      }
    }
    // Search full project, design and tool sections only when someone asks.
    full??=fetch('assets/data/search.json').then(r=>r.json()).then(matcher.prepare);
    full.then(data=>{
      if(seq!==request||input.value!==query)return;
      const more=passages(data,query,matcher).filter(h=>!matches.some(m=>m.url===h.url.split('#')[0]||m.excerpt===h.excerpt)).slice(0,2);
      if(!more.length)return;
      if(!matches.length)out.replaceChildren();
      const section=el('details','mj-more');
      section.open=!matches.length;
      section.append(el('summary','',t('From the documentation','Fra dokumentationen','من الوثائق')));
      for(const h of more){
        const art=el('article');
        if(h.partial)art.append(el('span','mj-label',labels[4]));
        art.append(a(h.title,h.url,'mj-link'),el('p','',h.excerpt));section.append(art);
      }
      out.append(section);
    }).catch(()=>{full=null});
  }
  for(const q of labels[8]){
    examples.append(button(q,()=>{input.value=q;show()},'mj-link'));
  }
  form.onsubmit=e=>{e.preventDefault();show()};
  input.oninput=()=>out.replaceChildren();
  host.replaceChildren(form,examples,out);
  host.append(el('p','mj-note',t('Search runs on your device. Answers are excerpts from the site and summaries of linked code.','Søgningen foregår på din enhed. Svarene er uddrag fra siden og resuméer af den tilknyttede kode.','يتم البحث على جهازك. الإجابات مقتطفات من الموقع وملخصات للشيفرة المرتبطة.')));
}
// Shared controls use the page language. Titles, authors and DOIs retain the
// published form. All result text and tables come from that language's SITE.
const paperText={
  en:{
    Article:'Journal article',Preprint:'Preprint',details:'Paper details',close:'Close',original:'Read original',
    cite:'Copy citation',link:'Copy page link',view:'View BibTeX',copyBib:'Copy BibTeX',download:'Download',
    compare:'Corrected model · December 2026 · Compare versions',revision:'Model corrected in December 2026',
    note:'The DOI identifies the original preprint. The revised calculations have a separate record. The original levelized cost is invalid.',
    columns:['Quantity','Original model','Corrected model'],csv:'Download comparison CSV',history:'Model history',summary:'Research summary',
    illustration:'Illustration',methods:'Methods and materials',project:'Project and methods',findings:'Export project findings',
    calculator:'Run related calculator',related:'Explore related models',correction:'See the model correction',
    placeholder:'Title, author, DOI or year',search:'Filter papers',types:'All types',articles:'Journal articles',
    preprints:'Preprints',corrected:'Corrected models',topics:'All topics',clear:'Clear',share:'Copy list link',
    export:'Export',count:(n,total)=>n+' of '+total+' papers',empty:'No papers match. Clear the filters or try another term.',
    risHint:'Download a RIS file for your reference manager'
  },
  da:{
    Article:'Tidsskriftsartikel',Preprint:'Preprint',details:'Publikationsdetaljer',close:'Luk',original:'Læs originalen',
    cite:'Kopiér reference',link:'Kopiér sidelink',view:'Vis BibTeX',copyBib:'Kopiér BibTeX',download:'Hent',
    compare:'Rettet model · december 2026 · Sammenlign versioner',revision:'Modellen blev rettet i december 2026',
    note:'DOI henviser til det oprindelige preprint. De reviderede beregninger er dokumenteret separat. Den oprindelige udjævnede omkostning er ugyldig.',
    columns:['Størrelse','Oprindelig model','Rettet model'],csv:'Hent sammenligning som CSV',history:'Modellens historik',summary:'Resumé',
    illustration:'Illustration',methods:'Metoder og materialer',project:'Projekt og metoder',findings:'Eksportér projektresultater',
    calculator:'Åbn tilhørende beregner',related:'Udforsk relaterede modeller',correction:'Se rettelsen af modellen',
    placeholder:'Titel, forfatter, DOI eller år',search:'Filtrér publikationer',types:'Alle typer',articles:'Tidsskriftsartikler',
    preprints:'Preprints',corrected:'Rettede modeller',topics:'Alle emner',clear:'Nulstil',share:'Kopiér link',
    export:'Eksportér',count:(n,total)=>n+' af '+total+' publikationer',empty:'Ingen publikationer matcher. Nulstil filtrene, eller prøv et andet søgeord.',
    risHint:'Hent en RIS-fil til dit referenceprogram'
  },
  ar:{
    Article:'مقالة علمية',Preprint:'مسودة بحث',details:'تفاصيل البحث',close:'إغلاق',original:'قراءة الأصل',
    cite:'نسخ الاقتباس',link:'نسخ رابط الصفحة',view:'عرض BibTeX',copyBib:'نسخ BibTeX',download:'تنزيل',
    compare:'النموذج المصحح · ديسمبر 2026 · مقارنة النسختين',revision:'صُحّح النموذج في ديسمبر 2026',
    note:'يشير معرّف DOI إلى المسودة الأصلية. وُثّقت الحسابات المنقحة بشكل منفصل. التكلفة المستوية في النموذج الأصلي غير صالحة.',
    columns:['الكمية','النموذج الأصلي','النموذج المصحح'],csv:'تنزيل المقارنة بصيغة CSV',history:'تاريخ النموذج',summary:'ملخص البحث',
    illustration:'رسم توضيحي',methods:'المواد والطرق',project:'المشروع والمنهجية',findings:'تصدير نتائج المشروع',
    calculator:'فتح الحاسبة ذات الصلة',related:'استكشف النماذج ذات الصلة',correction:'عرض تصحيح النموذج',
    placeholder:'العنوان أو المؤلف أو DOI أو السنة',search:'تصفية الأبحاث',types:'كل الأنواع',articles:'مقالات علمية',
    preprints:'مسودات بحثية',corrected:'نماذج مصححة',topics:'كل المواضيع',clear:'مسح',share:'نسخ رابط القائمة',
    export:'تصدير',count:(n,total)=>'عدد الأبحاث المعروضة '+n+' من '+total,empty:'لا توجد أبحاث مطابقة. امسح الفلاتر أو جرّب عبارة أخرى.',
    risHint:'تنزيل ملف RIS لبرنامج إدارة المراجع'
  }
};
function publicationTools(page,site,papers,tools,unitPage,benchOf,{plain}){
  const lang=document.documentElement.lang,w=paperText[lang]||paperText.en;
  const images=new URL('../img/pj/',import.meta.url);
  const map=new Map(papers.map(p=>[p.url,p]));
  const dialog=el('dialog','mj-detail');dialog.setAttribute('aria-labelledby','paper-name');
  if(page==='publications')document.body.append(dialog);
  const target=p=>'publications.html#'+p.slug;
  function show(p){
    const j=p.project, head=el('header'), content=el('div','mj-content'), title=heading(p.title,2);
    title.id='paper-name';title.dir='auto';
    const close=button(w.close,()=>dialog.close());
    head.append(el('span','mj-label',w[p.type]+' · '+p.year),close);
    const authors=el('p','',p.authors),journal=el('p','',p.journal+' '+p.volume);
    authors.dir=journal.dir='auto';
    const doi=a('doi:'+p.doi,p.url,'mj-link mj-doi');doi.dir='ltr';
    content.append(title,authors,journal,doi);
    const primary=el('div','mj-actions');
    const downloadRis=button(w.download+' RIS',()=>save(ris(p),p.slug+'.ris','application/x-research-info-systems'));
    downloadRis.title=w.risHint;
    primary.append(a(w.original,p.url,'mj-btn primary'),btnCopy(w.cite,citation(p)),
      button(w.download+' BibTeX',()=>save(bib(p),p.slug+'.bib','application/x-bibtex')),downloadRis,
      btnCopy(w.link,new URL(target(p),location.href).href));
    content.append(primary);
    const code=el('details');code.append(el('summary','',w.view),el('pre','',bib(p)),btnCopy(w.copyBib,bib(p)));content.append(code);
    if(p.correction){
      const section=el('section','mj-correction');
      section.append(heading(w.revision),el('p','',w.note));
      const table=el('table','mj-table'), thead=table.createTHead().insertRow(), body=table.createTBody();
      for(const col of w.columns)thead.append(Object.assign(el('th','',col),{scope:'col'}));
      for(const values of p.correction.rows){
        const tr=body.insertRow();tr.append(Object.assign(el('th','',values[0]),{scope:'row'}));
        for(const v of values.slice(1))tr.insertCell().textContent=v;
      }
      const dl=button(w.csv,()=>save(csv([['Original preprint',p.url],['Corrected model','December 2026','https://mrezajbh.dk/project-'+j.id+'.html'],w.columns,...p.correction.rows]),p.slug+'-correction.csv','text/csv'));
      section.append(table,dl);content.append(section);
    }
    const result=p.result||((p.doi.endsWith('0c02116'))?j?.sections[0]?.p[0]:j?.summary);
    let illustration;
    if(result||p.doi.endsWith('4778877')){
      const fig=el('figure'), cap=el('figcaption');
      illustration=fig;
      const img=el('img');img.alt=w.illustration;
      import('./evidence.js').then(m=>{
        const id=m.picture(p);
        if(id){
          img.src=new URL('a/'+id+'-600.avif',images).href;
          img.onerror=()=>{img.onerror=()=>img.remove();img.src=new URL(id+'.webp',images).href};
          fig.prepend(img);
        }
      });
      cap.append(el('span','mj-label',(p.correction?w.history:w.summary)+' · '+w.illustration),document.createTextNode(result||p.title));
      fig.append(cap);content.append(fig);
    }
    if(j){
      const links=el('div','mj-links');links.append(a(w.project,'project-'+j.id+'.html'));
      for(const [label,url] of j.outputs.filter(([,u])=>u.includes('github.com/')))links.append(a(label,url));
      content.append(heading(w.methods),links);
      if(j.results.length && j.id!=='co2-decomposition-dbd-plasma'){
        links.append(button(w.findings,()=>save(csv([['Project',j.title],['DOI',p.doi],['Basis',p.correction?'Corrected model, December 2026':'Project summary'],...j.results.map((t,i)=>['Finding '+(i+1),t])]),p.slug+'-findings.csv','text/csv'),'mj-link'));
      }
      const sims=el('div','mj-links');
      for(const [href,title,short] of tools[j.id]||[])sims.append(a(short||title,href));
      if(benchOf[j.id])sims.append(a(w.calculator,unitPage[benchOf[j.id]]));
      if(sims.childElementCount)content.append(heading(w.related),sims);
    }
    import('./evidence.js').then(m=>m.publication(content,p,lang,illustration,primary));
    dialog.replaceChildren(head,content);
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;close.focus({preventScroll:true});
  }
  function paperLink(p,text,cls=''){
    const link=a(text,target(p),cls);
    if(page==='publications')link.onclick=ev=>{
      if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
      ev.preventDefault();
      history.pushState({fromPapers:true},'','#'+p.slug);
      show(p);
    };
    return link;
  }
  const rows=[];
  for(const link of document.querySelectorAll('main .row .vn a[href^="https://doi.org/"]')){
    const p=map.get(link.href);
    if(!p)continue;
    const row=link.closest('.row'), text=link.parentElement.parentElement;
    const actions=el('div','mj-links');
    const details=paperLink(p,w.details);
    details.setAttribute('aria-label',w.details+' · '+p.title);
    actions.append(details,btnCopy(w.cite,citation(p),'mj-link'),button('BibTeX',()=>save(bib(p),p.slug+'.bib','application/x-bibtex'),'mj-link'));
    if(p.correction)link.parentElement.after(paperLink(p,w.compare,'mj-revision'));
    text.append(actions);
    rows.push({row,p});
  }
  if(page==='project'){
    const p=papers.filter(t=>t.project?.id===document.body.dataset.id);
    const place=$('#pd .pd-body')||$('.pd-body');
    if(place&&p.length){
      const block=el('div','mj-actions mj-paper-links');
      p.forEach(r=>block.append(a(r.correction?w.correction:w.details+' · '+r.year,target(r),'mj-btn'),btnCopy(w.cite+' · '+r.year,citation(r))));
      place.prepend(block);
    }
  }
  if(page!=='publications')return;
  const filters=el('div','mj-filter'), search=el('input'), status=el('p','mj-note');
  filters.setAttribute('role','search');
  filters.setAttribute('aria-label',w.search);
  search.type='search';search.maxLength=180;search.placeholder=w.placeholder;search.setAttribute('aria-label',w.search);
  const select=(label,options)=>{
    const s=el('select');s.setAttribute('aria-label',label);
    for(const [value,name] of [['',label],...options])s.append(new Option(name,value));
    return s;
  };
  const kind=select(w.types,[['Article',w.articles],['Preprint',w.preprints],['corrected',w.corrected]]);
  const topic=select(w.topics,[...new Set(papers.map(p=>p.theme))].map(k=>[k,site.SHORT[k]]));
  status.setAttribute('role','status');
  const state=()=>({q:search.value,type:kind.value,topic:topic.value});
  const listURL=()=>location.pathname+location.search+listHash(state());
  const share=button(w.share,e=>copy(new URL(listURL(),location.href).href,e.currentTarget,lang),'mj-link');
  let matches=[];
  const downloadBib=button(w.export+' BibTeX',()=>save(matches.map(bib).join('\n'),'selected-publications.bib','application/x-bibtex'),'mj-link');
  const downloadRis=button(w.export+' RIS',()=>save(matches.map(ris).join(''),'selected-publications.ris','application/x-research-info-systems'),'mj-link');
  downloadRis.title=w.risHint;
  const clear=button(w.clear,()=>{search.value=kind.value=topic.value='';filter();search.focus()});
  const fields=el('div','mj-fields'),bar=el('div','mj-filter-bar');
  downloadBib.dataset.format='bib';downloadRis.dataset.format='ris';
  fields.append(search,kind,topic,clear);bar.append(status,share,downloadBib,downloadRis);
  filters.append(fields,bar);
  function filter(update=true){
    matches=matchingPapers(papers,state(),plain);
    const visible=new Set(matches);
    for(const {row,p} of rows){
      row.hidden=!visible.has(p);
      if(!row.hidden)row.classList.add('in');
    }
    for(const id of ['#pubs','#pre']){
      const box=$(id);box.closest('section').hidden=![...box.children].some(r=>!r.hidden);
    }
    status.textContent=matches.length?w.count(matches.length,rows.length):w.empty;
    downloadBib.disabled=downloadRis.disabled=share.disabled=!matches.length;
    clear.disabled=!(search.value||kind.value||topic.value);
    if(update&&location.hash!==listHash(state()))history.replaceState(null,'',listURL());
  }
  const enabled=rows.length===papers.length;
  if(enabled){
    $('.page-hd .wrap').append(filters);
    filters.oninput=()=>filter();
  }
  function followHash(){
    const paper=papers.find(p=>location.hash==='#'+p.slug);
    if(paper){show(paper);return;}
    if(dialog.open)dialog.close();
    if(enabled){
      const params=readList(location.hash,papers);
      search.value=params.q;kind.value=params.type;topic.value=params.topic;filter(false);
    }
  }
  // An in-list detail gets its own history entry. A directly shared paper can
  // be closed without sending its reader back to the referring website.
  dialog.onclose=()=>{
    if(!papers.some(p=>location.hash==='#'+p.slug))return;
    if(history.state?.fromPapers)history.back();
    else history.replaceState(null,'',listURL());
  };
  dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close()});
  if(enabled&&location.hash.startsWith('#paper-'))filter(false);
  window.addEventListener('hashchange',followHash);followHash();
  if(enabled)import('./citation-selection.js').then(m=>m.citationSelection(papers)).catch(err=>console.warn('Citation selection',err));
}
function outputLinks(site,lang){
  const hero=$('#studio');
  if(!hero||$('.mj-output'))return;
  const labels=({
    da:['Forskning','Projekter','Tidsskriftsartikler','Preprints','Kodeudgivelser'],
    ar:['نتاج البحث','المشاريع','مقالات المجلات','مسودات بحثية','إصدارات برمجية']
  })[lang]||['Research output','Projects','Journal articles','Preprints','Code releases'];
  const nav=el('nav','wrap mj-output');
  nav.setAttribute('aria-label',labels[0]);
  const groups=[[site.projects,'projects.html'],[site.pubs,'publications.html#pubs'],
    [site.pre,'publications.html#pre'],[site.code,'publications.html#code']];
  groups.forEach(([items,url],i)=>{
    const link=a('',url), arrow=el('span','','↗');
    arrow.setAttribute('aria-hidden','true');
    link.append(el('strong','',items.length.toLocaleString(lang)),el('span','',labels[i+1]),arrow);
    nav.append(link);
  });
  hero.after(nav);
}
export function collaborationText(lang){
  return ({
    da:{
      title:'Forsknings- og industrisamarbejde',open:'Redigér besked',copy:'Kopiér besked',send:'Kontakt mig på LinkedIn',
      info:'Din kladde bliver på denne side. Kopiér den til LinkedIn, og undlad fortrolige oplysninger.',
      topics:[
        ['Forsøg','reaktorforsøg','Gasblanding, forskningsspørgsmål og målinger'],
        ['Procesdesign','procesintegration','Systemgrænse, råvarer, produktkrav og driftsdata'],
        ['Modelvalidering','modelvalidering','Modelversion, valideringsdata og den størrelse, vi skal sammenligne']
      ],
      draft:(topic,detail)=>`Hej Mohammadreza,\n\nJeg vil gerne drøfte et samarbejde om ${topic}.\n\nMin organisation og rolle\n\nProjektets mål\n\n${detail}\n\nForslag til samarbejde og tidsplan\n`
    },
    ar:{
      title:'التعاون البحثي والصناعي',open:'تعديل الرسالة',copy:'نسخ الرسالة',send:'تواصل معي عبر LinkedIn',
      info:'تبقى المسودة في هذه الصفحة. انسخها إلى LinkedIn وتجنّب مشاركة أي معلومات سرية.',
      topics:[
        ['البحث التجريبي','تجارب المفاعلات','خليط الغازات والسؤال البحثي والقياسات المتاحة'],
        ['تصميم العمليات','تكامل العمليات','حدود العملية والمواد الأولية ومواصفات المنتج وبيانات التشغيل'],
        ['التحقق من النماذج','التحقق من صحة النماذج','إصدار النموذج وبيانات التحقق والكمية المطلوب مقارنتها']
      ],
      draft:(topic,detail)=>`مرحبًا محمد رضا،\n\nأود مناقشة إمكانية التعاون في مجال ${topic}.\n\nجهة عملي ودوري فيها\n\nهدف المشروع\n\n${detail}\n\nالتعاون المقترح والجدول الزمني\n`
    }
  })[lang]||{
    title:'Research and industry collaborations',open:'Edit message',copy:'Copy message',send:'Contact on LinkedIn',
    info:'Your draft stays on this page. Copy it into LinkedIn and leave out confidential information.',
    topics:[
      ['Experimental research','reactor experiments','Gas mixture, research question and available measurements'],
      ['Process design','process integration','Process boundary, feed, product targets and operating data'],
      ['Model validation','model validation','Model version, validation data and quantity to compare']
    ],
    draft:(topic,detail)=>`Hello Mohammadreza,\n\nI would like to discuss a collaboration on ${topic}.\n\nMy organisation and role\n\nProject goal\n\n${detail}\n\nProposed work and timeline\n`
  };
}
function collaboration(site,lang){
  const wrap=$('#links').parentElement, block=el('section','mj-collab');
  block.id='collaborate';
  const w=collaborationText(lang),choices=el('div','mj-actions'), actions=el('div','mj-links');
  const editor=el('details','mj-editor'), input=el('textarea'), hint=el('p','',w.info);
  const drafts=w.topics.map(([,topic,detail])=>w.draft(topic,detail));
  const who=site.profile.links.find(x=>x[2]?.includes('linkedin.com/in/'));
  const copyButton=button(w.copy,()=>copy(input.value,copyButton,lang),'mj-link');
  if(who)actions.append(a(w.send,who[2]));
  actions.append(copyButton);
  input.rows=12;input.autocomplete='off';input.setAttribute('aria-label',w.open);
  editor.append(el('summary','',w.open),input);
  let active=0;
  function update(){
    copyButton.disabled=!input.value.trim();
    copyButton.textContent=w.copy;
  }
  input.addEventListener('input',()=>{drafts[active]=input.value;update()});
  function select(index){
    [...choices.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    active=index;input.value=drafts[index];update();
  }
  w.topics.forEach(([label],i)=>choices.append(button(label,()=>select(i))));
  block.append(heading(w.title,2),choices,hint,editor,actions);select(0);wrap.prepend(block);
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
export function enhance(page,site,matcher,tools,unitPage,benchOf){
  const lang=document.documentElement.lang;
  if(page==='contact')return collaboration(site,lang);
  if(page==='home'){outputLinks(site,lang);plantRoutes(lang)}
  if(['home','design'].includes(page)){
    import('./operation.js').then(m=>m.operation(page,lang)).catch(err=>console.warn('Operation view',err));
  }
  if(page==='project'&&document.body.dataset.id==='neutron-imaging-psi'){
    const place=$('#pd .pd-body')||$('.pd-body');
    if(place){
      const host=el('section');host.id='measurements';place.append(host);
      import('./evidence.js').then(m=>m.measurements(host,lang)).then(()=>{
        if(location.hash==='#measurements')host.scrollIntoView({behavior:'instant'});
      }).catch(()=>host.remove());
    }
  }
  if(lang==='en'&&['design','tools','project'].includes(page))crossLinks(page,site,benchOf);
  if(!['home','project','publications','research'].includes(page))return;
  const papers=records(site);
  if(page==='home')ask(site,papers,matcher,lang);
  publicationTools(page,site,papers,tools,unitPage,benchOf,matcher);
}

function plantRoutes(lang){
  const dock=$('#dock'),hero=$('#hero'),info=$('#pinfo');
  if(!dock||!info)return;
  const t=(en,da,ar)=>({da,ar}[lang]||en);
  const rail=el('div','mj-route'),row=el('div','wrap'),steps=el('div','mj-steps');
  const menu=el('select'),name=t('Explore the plant','Udforsk anlægget','استكشف المنشأة');
  menu.setAttribute('aria-label',name);
  const routes=[
    [t('Power to fuel','Fra el til brændstof','من الكهرباء إلى الوقود'),['power','pem','col','fuel'],'plant'],
    [t('Hydrogen','Brint','الهيدروجين'),['water','pem','tank'],'pem'],
    [t('Plasma reactors','Plasmareaktorer','مفاعلات البلازما'),['dbd','mw','cat','hx'],'dbd']
  ];
  routes.forEach(([title],i)=>menu.add(new Option(title,i)));
  const run=a('','#bench','mj-btn primary');
  const all=button(t('All stops','Alle stop','كل المحطات'),()=>{
    dock.hidden=!dock.hidden;all.setAttribute('aria-expanded',!dock.hidden);
  });
  const controls=el('div','mj-route-actions');controls.append(run,all);
  all.setAttribute('aria-controls','dock');all.setAttribute('aria-expanded','false');
  function activate(){
    const active=dock.querySelector('[aria-pressed=true]')?.dataset.k;
    for(const b of steps.children)b.setAttribute('aria-pressed',String(b.dataset.stop===active));
  }
  function draw(){
    const [,keys,unit]=routes[menu.selectedIndex];
    steps.replaceChildren();
    for(const [i,key] of keys.entries()){
      const source=dock.querySelector('[data-k="'+key+'"]');
      const b=button('',()=>{
        window.dispatchEvent(new CustomEvent('lab:select',{detail:key}));
        if(hero.getBoundingClientRect().top<0)hero.scrollIntoView({behavior:'instant'});
      },'mj-stop');
      b.dataset.stop=key;
      b.append(el('small','',String(i+1).padStart(2,'0')),document.createTextNode(source.lastChild.textContent.trim()));
      steps.append(b);
    }
    run.href=unit==='dbd'?'#operations':'#bench';
    if(unit==='dbd')delete run.dataset.bench;
    else run.dataset.bench=unit;
    run.textContent=unit==='dbd'?t('View flow','Se flow','عرض التدفق'):t('Simulate','Simulér','محاكاة');
    activate();
  }
  menu.onchange=draw;
  draw();row.append(menu,steps,controls);rail.append(row);dock.before(rail);dock.hidden=true;
  new MutationObserver(activate).observe(info,{childList:true,attributes:true,attributeFilter:['hidden']});
}
