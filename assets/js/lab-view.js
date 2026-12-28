// A read-only view of the existing seven models. The calculator owns the controls and its physics.
import {save,csv,copy} from './file-utils.js';
const labels={
 en:['Save baseline','Replace baseline','Clear baseline','Download CSV','Copy run link','Saved for this visit. Adjust the inputs to compare.','Quantity','Baseline','Current','Related 3D design','Ammonia cracking equilibrium','Levelized cost model','View the experiment','Select an input to refresh the comparison.'],
 da:['Gem reference','Erstat reference','Ryd reference','Hent CSV','Kopiér link','Gemt for dette besøg. Skift værdierne for at sammenligne.','Størrelse','Reference','Aktuel','Relateret 3D-design','Ligevægt for ammoniakspaltning','Model for udjævnede omkostninger','Se forsøget','Skift en værdi for at opdatere sammenligningen.'],
 ar:['حفظ المرجع','استبدال المرجع','مسح المرجع','تنزيل CSV','نسخ رابط الحالة','حُفظ المرجع لهذه الزيارة. غيّر المدخلات للمقارنة.','الكمية','المرجع','الحالي','تصميم ثلاثي الأبعاد ذو صلة','اتزان تفكك الأمونيا','نموذج التكلفة المستوية','عرض التجربة','غيّر قيمة لتحديث المقارنة.']
};
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
const link=(text,href)=>Object.assign(el('a','mj-link',text),{href});
const button=(text,onclick)=>Object.assign(el('button','mj-btn',text),{type:'button',onclick});
const cad={dbd:'tubular-dbd',mw:'three-pass-mw',ga:'reverse-vortex-gap'};
const raw=n=>typeof n==='string'&&/^-?[\d,]+(\.\d+)?$/.test(n)?n.replaceAll(',',''):n;
export function capture(u,values,base){
  const r=u.run(values),url=new URL('index.html',base), rows=[];
  url.searchParams.set('unit',u.id);url.hash='bench';
  for(const f of u.groups.flatMap(g=>g.inputs)){
    if(f.when&&!f.when(values))continue;
    const value=values[f.id], [num,unit]=f.fmt?f.fmt(value):[f.opts?.find(([k])=>k===value)?.[1]??value,f.u||''];
    url.searchParams.set(f.id,value);
    rows.push(['Input',f.l,raw(num),unit||'',f.id,value]);
  }
  for(const t of r.tiles)rows.push(['Result',t.l,raw(t.v),t.u||'','','',t.s||'']);
  for(const [k,list] of Object.entries(r.balance))for(const [name,value,unit] of list)rows.push(['Balance '+k,name,raw(value),unit||'']);
  if(r.warn)rows.push(['Warning','Check inputs',r.warn,'']);
  return {rows,href:url.href,unit:u.id,limits:u.lim};
}
export function csvRuns(current,baseline){
  const lines=[['Run','Section','Quantity','Displayed value','Unit','Parameter','Raw parameter','Note']];
  function add(name,run){
    lines.push([name,'Source',run.unit,run.href,'','','',run.limits]);
    for(const [type,l,v,unit,key,value,note] of run.rows)lines.push([name,type,l,v,unit,key,value,note]);
  }
  if(baseline)add('Baseline',baseline);
  add('Current',current);
  return csv(lines);
}
function comparison(a,b,labels){
  const pick=run=>new Map(run.rows.filter(r=>!r[0].startsWith('Balance')).map(r=>[r[0]+' '+r[1],r]));
  const first=pick(a),now=pick(b),grid=el('table','mj-table'),header=grid.createTHead().insertRow(),body=grid.createTBody();
  for(const text of labels.slice(6,9))header.append(Object.assign(el('th','',text),{scope:'col'}));
  for(const key of new Set([...first.keys(),...now.keys()])){
    const prev=first.get(key),curr=now.get(key),row=body.insertRow(), label=(prev||curr)[1];
    const value=x=>x&&x[2]!=null?x[2]+' '+x[3]:'—';
    row.append(Object.assign(el('th','',label),{scope:'row'}));
    for(const x of [prev,curr])row.insertCell().textContent=value(x);
    if(value(prev)!==value(curr))row.className='mj-changed';
  }
  return grid;
}
export function connect(root,units){
  const lang=document.documentElement.lang,l=labels[lang]||labels.en,up=lang==='en'?'':'../';
  const runs=new Map();
  let active, refresh, timer;
  function mount(){
    const tab=root.querySelector('[data-u][aria-selected="true"]');
    const u=units.find(unit=>unit.id===tab?.dataset.u),key=root.querySelector('.b-key');
    if(!u||!key||key.querySelector('.mj-panel'))return;
    active=u;
    const read=()=>{
      const values={};
      for(const f of u.groups.flatMap(g=>g.inputs)){
        const id='b-'+u.id+'-'+f.id;
        const field=root.querySelector(f.opts?'input[name="'+id+'"]:checked':'#'+id);
        if(!field)throw new Error('Missing model parameter '+id);
        values[f.id]=typeof f.def==='number'?Number(field.value):field.value;
      }
      return values;
    };
    const get=()=>capture(u,read(),location.href);
    const panel=el('div','mj-panel'),actions=el('div','mj-actions'),info=el('div','mj-compare'),more=el('div','mj-links');
    const saveBase=button(l[0],()=>{runs.set(u.id,get());refresh()});
    const clear=button(l[2],()=>{runs.delete(u.id);refresh();saveBase.focus()});
    actions.append(saveBase,clear,button(l[3],()=>save(csvRuns(get(),runs.get(u.id)),u.id+'-scenarios.csv','text/csv')),button(l[4],ev=>copy(get().href,ev.currentTarget,lang)));
    const design=link(l[9],'design-'+cad[u.id]+'.html');
    if(cad[u.id])more.append(design);
    if(u.id==='dbd')more.append(link(l[12],'project-neutron-imaging-psi.html'),link(l[10],up+'tool-reaction-equilibrium.html?s=cracking'));
    if(u.id==='plant')more.append(link(l[11],up+'tool-levelized-cost.html'));
    panel.append(actions,more,info);key.append(panel);
    refresh=()=>{
      const prev=runs.get(u.id);
      clear.hidden=!prev;saveBase.textContent=prev?l[1]:l[0];
      if(u.id==='ga')design.href='design-'+(read().geo==='flat'?'planar-rev-b':cad.ga)+'.html';
      if(prev)info.replaceChildren(el('p','mj-note',l[5]),comparison(prev,get(),l));
      else info.replaceChildren();
    };
    refresh();
  }
  // The host recreates the input panel on reset and when the active tab changes.
  const observer=new MutationObserver(mount);
  const panel=root.querySelector('.b-panel');
  if(!panel)return;
  observer.observe(panel,{childList:true});
  root.addEventListener('input',()=>{
    if(!active)return;
    clearTimeout(timer);
    timer=setTimeout(()=>refresh(),120);
  });
  mount();
}
