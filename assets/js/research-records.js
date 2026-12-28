// Bibliographic and retrieval helpers run entirely in the browser, using the published data.

export function records(site) {
  function record(type,title,authors,journal,volume,year,doi,date,theme,result) {
    const url='https://doi.org/'+doi;
    const project=site.projects.find(p=>p.outputs.some(([,href])=>href===url));
    const correction=project?.sections.find(s=>s.h==='Sizes before and after the correction')?.t;
    const slug='paper-'+doi.split('/')[1].replace(/[^a-z0-9]/gi,'-');
    return {type,title,authors,journal,volume,year,doi,date,theme,result,url,project,correction,slug};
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
export const citation=p=>p.authors+' ('+p.year+'). '+p.title+'. '+(p.type==='Article'?p.journal+' '+p.volume:'SSRN preprint')+'. '+p.url;
export {csv, save, copy} from './file-utils.js';
export function researchIndex(site,papers,{prepare}){
  const entries=[
    ...site.projects.map(p=>({u:'project-'+p.id+'.html',k:'Project',t:p.title,d:p.summary,
      s:[['','Key findings',p.results.join(' · ')],...p.sections.map(s=>['',s.h,[...(s.p||[]),...(s.l||[])].join(' ')])]})),
    ...papers.map(p=>({u:p.url,k:p.type,t:p.title,d:p.authors+' '+p.journal+' '+p.year,
      s:[['',p.correction?'Revised model · December 2026':'',p.result||p.project?.summary||p.title]]})),
    ...site.code.map(([name,when,lang,desc,,url])=>({u:url,k:'Code',t:name,d:lang+' '+when,s:[['','',desc]]}))
  ];
  return prepare({entries});
}
const ignore=new Set('a an the where what which who was were of in is how much did do does for on find are can tell me about your you his from has it that with this at to and by my why there what s show give any paper papers study studies research his models model'.split(' '));
export function answer(index,query,{find,plain}){
  const terms=plain(query).replace(/carbon dioxide/g,'co2').replace(/nh3/g,'ammonia').replace(/hydrogen production/g,'hydrogen').replace(/\bh2\b/g,'hydrogen').replace(/\bpsi\b/g,'scherrer').replace(/changed|corrected|corrections?/g,'correct').split(' ').filter(w=>w.length>1&&!ignore.has(w));
  const r=find(index,terms.join(' '),12);
  return r.results.filter(x=>x.found>=Math.max(1,Math.ceil(r.words.length*.6))).slice(0,3).map(({entry:e,sec,url})=>{
    const best = terms.includes('correct') ? e.secs.find(s=>s.heading==='What was corrected') : sec;
    const excerpt=best?.text||e.secs.find(s=>s.text)?.text||e.desc;
    return {title:e.title,kind:e.kind,url,excerpt,partial:!r.all};
  });
}
