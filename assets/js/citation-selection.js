import {bib,ris,save} from './research-records.js';

const words={
  en:{
    pick:'Select',all:'Select visible',none:'Deselect visible',clear:'Clear selection',export:'Export selection',
    count:(n,out)=>n+' selected'+(out?' · '+out+' outside filters':'')
  },
  da:{
    pick:'Vælg',all:'Vælg alle viste',none:'Fravælg alle viste',clear:'Ryd valg',export:'Eksportér valgte',
    count:(n,out)=>n+' valgt'+(n===1?'':'e')+(out?' · '+out+' skjult af filtre':'')
  },
  ar:{
    pick:'تحديد',all:'تحديد النتائج الظاهرة',none:'إلغاء تحديد النتائج الظاهرة',clear:'إلغاء التحديد',export:'تصدير المحدد',
    count:(n,out)=>'عدد المنشورات المحددة '+n+(out?' · خارج النتائج '+out:'')
  }
};

// Keep the catalogue order even when papers were picked across several searches.
function citationState(rows){
  const selected=[],visible=[];
  let outside=0;
  for(const {paper,row,box} of rows){
    if(!row.hidden)visible.push(box);
    if(!box.checked)continue;
    selected.push(paper);
    if(row.hidden)outside++;
  }
  return {selected,outside,visible,all:visible.length>0&&visible.every(box=>box.checked)};
}

export function citationSelection(papers,download=save){
  const bar=document.querySelector('.mj-filter-bar');
  if(!bar||bar.querySelector('.cs-all'))return;
  const bibButton=bar.querySelector('[data-format=bib]'),risButton=bar.querySelector('[data-format=ris]');
  const header=bar.closest('.page-hd');
  if(!header||!bibButton||!risButton)return;
  const byURL=new Map(papers.map(p=>[p.url,p]));
  const rows=Array.from(document.querySelectorAll('main .row .vn a[href^="https://doi.org/"]'),link=>{
    const row=link.closest('.row');
    return {paper:byURL.get(link.href),row,year:row.querySelector('.yr')};
  });
  if(!rows.length||rows.length!==papers.length||rows.some(r=>!r.paper||!r.year)
    ||new Set(rows.map(r=>r.paper)).size!==papers.length)return;

  const w=words[document.documentElement.lang]||words.en;
  const node=(tag,className='',textContent='')=>Object.assign(document.createElement(tag),{className,textContent});
  const style=node('link');
  style.rel='stylesheet';
  style.href=new URL('../css/citation-selection.css',import.meta.url).href;
  document.head.append(style);

  const all=node('button','mj-link cs-all',w.all),clear=node('button','mj-link cs-clear',w.clear);
  const tray=node('div','cs-tray'),count=node('span','cs-count'),jump=node('button','cs-jump',w.export);
  all.type=clear.type=jump.type='button';
  tray.hidden=true;
  tray.setAttribute('role','region');
  tray.setAttribute('aria-label',w.export);
  count.setAttribute('role','status');
  tray.append(count,clear);
  header.after(tray);
  bibButton.before(all);

  // The list and the selection share one pair of buttons. Restore the original
  // filtered downloads as soon as the last checked paper is removed.
  const listBib=bibButton.onclick,listRis=risButton.onclick;
  const exportBib=()=>download(citationState(rows).selected.map(bib).join('\n'),'selected-publications.bib','application/x-bibtex');
  const exportRis=()=>download(citationState(rows).selected.map(ris).join(''),'selected-publications.ris','application/x-research-info-systems');
  function refresh(){
    const {selected,outside,visible,all:complete}=citationState(rows);
    const active=selected.length>0;
    all.disabled=!visible.length;
    all.textContent=complete?w.none:w.all;
    if(active===tray.hidden){
      tray.hidden=!active;
      bibButton.onclick=active?exportBib:listBib;
      risButton.onclick=active?exportRis:listRis;
      if(active)clear.before(bibButton,risButton);
      else bar.append(bibButton,risButton);
    }
    bibButton.disabled=risButton.disabled=!active&&!visible.length;
    const summary=active?w.count(selected.length,outside):'';
    if(count.textContent!==summary)count.textContent=summary;
    if(!active)jump.remove();
  }
  let last;
  all.onclick=()=>{
    const {visible,all:complete}=citationState(rows);
    for(const box of visible)box.checked=!complete;
    last=null;
    jump.remove();
    refresh();
  };
  clear.onclick=e=>{
    for(const {box} of rows)box.checked=false;
    refresh();
    const target=last&&!last.row.hidden?last.box:all.disabled?header.querySelector('input[type=search]'):all;
    target?.focus({preventScroll:e.detail>0});
  };
  // A keyboard user can reach the downloads directly from the last check box.
  jump.onclick=()=>bibButton.focus();
  const observer=new MutationObserver(refresh);
  for(const item of rows){
    const label=node('label','cs-pick',w.pick),box=node('input');
    item.box=box;
    box.type='checkbox';
    box.setAttribute('aria-label',w.pick+' · '+item.paper.title);
    box.onchange=()=>{
      last=item;
      label.after(jump);
      refresh();
    };
    label.prepend(box);
    item.year.append(label);
    observer.observe(item.row,{attributeFilter:['hidden']});
  }
  refresh();
}
