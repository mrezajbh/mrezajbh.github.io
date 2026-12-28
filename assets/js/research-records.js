// Bibliographic metadata is the same in all three languages. Suppress only the
// layout markers the translated pages add to keep Latin text in reading order.
const clean=s=>String(s).replace(/[\u2060\u2066-\u2069]/g,'');
const correctionHeadings=new Set([
  'Sizes before and after the correction',
  'Størrelser før og efter rettelsen',
  'الأحجام قبل التصحيح وبعده'
]);
export function records(site) {
  function record(type,title,authors,journal,volume,year,doi,date,theme,result) {
    const url='https://doi.org/'+doi;
    const project=site.projects.find(p=>p.outputs.some(([,href])=>href===url));
    const correction=project?.sections.find(s=>correctionHeadings.has(s.h))?.t;
    const slug='paper-'+doi.split('/')[1].replace(/[^a-z0-9]/gi,'-');
    return {type,title:clean(title),authors:clean(authors),journal:clean(journal),volume:clean(volume),year,doi,date,theme,result,url,project,correction,slug};
  }
  return [...site.pubs.map(p=>record('Article',...p)),...site.pre.map(([t,a,y,d,when,theme,r])=>record('Preprint',t,a,'SSRN','',y,d,when,theme,r))];
}
const tex=s=>s.replace(/[&%_#$]/g,m=>'\\'+m).replace(/–/g,'--');
export function bib(p) {
  const [volume,pages]=p.volume.split(', ');
  const article=p.type==='Article';
  const fields={title:'{'+tex(p.title)+'}',author:tex(p.authors.split(', ').join(' and ')),year:p.year,
    ...(article?{journal:tex(p.journal),volume,pages:pages&&tex(pages)}:{howpublished:'SSRN preprint'}),
    doi:p.doi,url:p.url};
  const key=p.authors.split(',')[0].split(' ').at(-1)+p.year+p.slug.split('-').at(-1);
  return '@'+(article?'article':'misc')+'{'+key+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}\n';
}
// One record per publication and one AU field per author. Export the original
// preprint, never the updated model as if it were the published article.
export function ris(p){
  const article=p.type==='Article';
  const lines=[['TY',article?'JOUR':'UNPB'],['TI',p.title]];
  for(const name of p.authors.split(', ')){
    const parts=name.match(/^((?:\p{L}\.\s*)+)\s+(.+)$/u);
    lines.push(['AU',parts?parts[2]+', '+parts[1].trim():name]);
  }
  lines.push(['PY',p.year]);
  if(article){
    const [volume,pages]=p.volume.split(', '),[first,last]=(pages||'').split(/[–-]/);
    lines.push(['JO',p.journal],['VL',volume],['SP',first],['EP',last]);
  }else lines.push(['PB','SSRN'],['M3','Preprint']);
  lines.push(['DO',p.doi],['UR',p.url]);
  return lines.filter(([,v])=>v).map(([k,v])=>k+'  - '+clean(v).replace(/[\r\n]+/g,' ')).join('\r\n')+'\r\nER  -\r\n\r\n';
}

// Use fragments so search text stays in the browser. Types and topics are
// language-independent codes, including when a visitor switches language.
export function listHash({q='',type='',topic=''}){
  const params=new URLSearchParams();
  if(q.trim())params.set('q',q.trim().slice(0,180));
  if(type)params.set('type',type);
  if(topic)params.set('topic',topic);
  return params.size?'#papers?'+params:'';
}
export function readList(hash,papers){
  const params=new URLSearchParams(hash.startsWith('#papers?')?hash.slice(8):'');
  const q=(params.get('q')||'').slice(0,180),type=params.get('type'),topic=params.get('topic');
  return {q,type:['Article','Preprint','corrected'].includes(type)?type:'',
    topic:papers.some(p=>p.theme===topic)?topic:''};
}
export function matchingPapers(papers,{q='',type='',topic=''},plain){
  const query=q.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi\s*:\s*)/i,'');
  const terms=plain(query).split(' ').filter(Boolean);
  return papers.filter(p=>{
    if(type==='corrected'?!p.correction:type&&type!==p.type)return false;
    if(topic&&topic!==p.theme)return false;
    const corpus=plain([p.title,p.doi,p.authors,p.journal,p.year,p.project?.title,p.result].join(' '));
    return terms.every(t=>corpus.includes(t));
  });
}
export const citation=p=>p.authors+' ('+p.year+'). '+p.title+'. '+(p.type==='Article'?p.journal+' '+p.volume:'SSRN preprint')+'. '+p.url;
export {csv, save, copy} from './file-utils.js';
// Reader-facing summaries of the two project READMEs. The links always
// point back to the public source. No remote request includes the question.
const readmes={
  Plasma:'The Python toolkit uses voltage scans, BOLSIG+ and LXCat cross sections to compare electron energy deposition with measured hydrogen yield. It reports E/N and the reduced angular frequency for AC or pulsed excitation. The MATLAB drift-diffusion script is separate.',
  electrolyzermlp:'The PEM electrolyzer neural network uses 5,000 simulated data points. A randomized search tunes the MLP layers, neurons, dropout and batch size. Mean squared error and R² measure performance. The input file is full result clean.csv.'
};
export function researchIndex(site,papers,{prepare}){
  const entries=[
    ...site.projects.map(p=>({u:'project-'+p.id+'.html',k:'Project',t:p.title,d:p.summary,
      s:[['','Key findings',p.results.join(' · ')],...p.sections.map(s=>['',s.h,[...(s.p||[]),...(s.l||[])].join(' ')])]})),
    ...papers.map(p=>({u:p.url,k:p.type,t:p.title,d:p.authors+' '+p.journal+' '+p.year,
      s:[['',p.correction?'Revised model · December 2026':'',p.result||p.project?.summary||p.title]]})),
    ...site.code.map(([name,when,lang,desc,,url])=>({u:url,k:'Code',t:name,d:lang+' '+when,s:[['','',desc],...(readmes[url.split('/').at(-1)]?[['readme','README',readmes[url.split('/').at(-1)]]]:[])]}))
  ];
  return prepare({entries});
}
const ignore=new Set('a an the where what which who was were of in is how much did do does for on find are can tell me about your you his from has it that with this at to and by my why there what s show give any paper papers study studies research his models model'.split(' '));
function termsFor(query,plain){
  return plain(query).replace(/carbon dioxide/g,'co2').replace(/nh3/g,'ammonia').replace(/hydrogen production/g,'hydrogen').replace(/\bh2\b/g,'hydrogen').replace(/\bpsi\b/g,'scherrer').replace(/changed|corrected|corrections?/g,'correct').split(' ').filter(w=>w.length>1&&!ignore.has(w));
}
export function answer(index,query,{find,plain}){
  const terms=termsFor(query,plain);
  const r=find(index,terms.join(' '),12);
  return r.results.filter(x=>x.found>=Math.max(1,Math.ceil(r.words.length*.6))).slice(0,3).map(({entry:e,sec,url})=>{
    const best = terms.includes('correct') ? e.secs.find(s=>s.heading==='What was corrected') : sec;
    const excerpt=quoteBest(best?.text||e.secs.find(s=>s.text)?.text||e.desc,terms,plain);
    return {title:e.title,kind:e.kind,url,excerpt,partial:!r.all};
  });
}

function quoteBest(text,terms,plain){
  if(text.length<340)return text;
  // Keep the punctuation without requiring lookbehind in the shared module.
  const parts=text.split(/([.!?؟])\s+| · /u),lines=[];
  for(let i=0;i<parts.length;i+=2)lines.push(parts[i]+(parts[i+1]||''));
  const score=s=>terms.reduce((n,w)=>n+Number(plain(s).includes(w)),0);
  const best=lines.reduce((a,b)=>score(b)>score(a)?b:a);
  return best.length>500?best.slice(0,497)+'…':best;
}
export function passages(index,query,{plain,find}){
  const terms=termsFor(query,plain),r=find(index,terms.join(' '),12);
  return r.results.filter(x=>x.found>=Math.max(1,Math.ceil(r.words.length*.75))&&/^(tool-|design-|post-|project-)/.test(x.entry.url))
    .map(({entry:e,sec,url})=>{
      const text=sec?.text||e.desc;
      return {url,title:e.title,excerpt:quoteBest(text,terms,plain),partial:!r.all};
    }).filter(h=>h.excerpt.length>20);
}
