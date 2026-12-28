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
// The current run stays a standard bench link. Only the extra base.* parameters
// belong to this view. The link carries inputs, never calculated results.
export function comparisonLink(current,base){
  if(current.unit!==base.unit)throw new Error('Different models cannot share one comparison');
  const url=new URL(current.href);
  for(const [key,value] of new URL(base.href).searchParams){
    if(key!=='unit')url.searchParams.set('base.'+key,value);
  }
  return url.href;
}

// Only the fragment belongs to the live address. Its base.* inputs may be stale.
export function benchAddress(current,baseline,href){
  const {hash}=new URL(href);
  if(hash&&hash!=='#bench')return null;
  const url=new URL(baseline?comparisonLink(current,baseline):current.href);
  url.hash=hash;
  return url.href;
}

// A partial link must not silently fill missing visible inputs with defaults.
// Only known options and legal slider steps can enter a restored calculation.
export function readBaseline(unit,href){
  const params=new URL(href).searchParams;
  if(params.get('unit')!==unit.id)return null;
  const fields=unit.groups.flatMap(g=>g.inputs),values={};
  for(const f of fields){
    const inputs=params.getAll('base.'+f.id);
    values[f.id]=f.def;
    if(!inputs.length)continue;
    if(inputs.length!==1||!inputs[0].trim())return null;
    const raw=inputs[0];
    if(f.opts){
      const choice=f.opts.find(([key])=>String(key)===raw);
      if(!choice)return null;
      values[f.id]=choice[0];
    }else{
      const n=Number(raw),step=(n-f.min)/f.step;
      if(!Number.isFinite(n)||n<f.min||n>f.max||Math.abs(step-Math.round(step))>1e-7)return null;
      values[f.id]=n;
    }
  }
  for(const f of fields){
    const visible=!f.when||f.when(values);
    if(visible!==params.has('base.'+f.id))return null;
  }
  return capture(unit,values,href);
}

const compareText={
  en:['Copy comparison link','Show changes only','No values have changed.','The shared baseline is incomplete or invalid. Only the current run is shown.'],
  da:['Kopiér link til sammenligning','Vis kun ændringer','Ingen værdier er ændret.','Den delte reference er ufuldstændig eller ugyldig. Kun den aktuelle beregning vises.'],
  ar:['نسخ رابط المقارنة','عرض التغييرات فقط','لم تتغير أي قيمة.','بيانات الحالة المرجعية في الرابط ناقصة أو غير صالحة. تُعرض الحالة الحالية فقط.']
};

export function csvRuns(current,baseline){
  const lines=[['Run','Section','Quantity','Displayed value','Unit','Parameter','Raw parameter','Note']];
  function add(name,run){
    lines.push([name,'Source',run.unit,run.href,'','','',run.limits]);
    for(const [type,l,v,unit,key,value,note] of run.rows)lines.push([name,type,l,v,unit,key,value,note]);
  }
  if(baseline){
    lines.push(['Comparison','Source',current.unit,comparisonLink(current,baseline),'','','','']);
    add('Baseline',baseline);
  }
  add('Current',current);
  return csv(lines);
}
// Preserve the model's displayed precision. Machine-readable links and CSV
// retain decimal points even when the page presents a Danish decimal comma.
export function displayValue(row,lang){
  if(row?.[2]==null)return '—';
  const value=String(row[2]);
  const shown=lang==='da'?value.replace(/(\d)\.(?=\d)/g,'$1,'):value;
  return (shown+' '+row[3]).trim();
}
function comparison(a,b,labels,lang){
  const pick=run=>new Map(run.rows.filter(r=>!r[0].startsWith('Balance')).map(r=>[r[0]+' '+r[1],r]));
  const first=pick(a),now=pick(b),grid=el('table','mj-table'),header=grid.createTHead().insertRow(),body=grid.createTBody();
  for(const text of labels.slice(6,9))header.append(Object.assign(el('th','',text),{scope:'col'}));
  for(const key of new Set([...first.keys(),...now.keys()])){
    const prev=first.get(key),curr=now.get(key),row=body.insertRow(), label=(prev||curr)[1];
    const value=x=>displayValue(x,lang);
    row.append(Object.assign(el('th','',label),{scope:'row'}));
    for(const x of [prev,curr])row.insertCell().textContent=value(x);
    if(value(prev)!==value(curr))row.className='mj-changed';
  }
  return grid;
}
export function connect(root,units){
  const lang=document.documentElement.lang,l=labels[lang]||labels.en,up=lang==='en'?'':'../';
  const runs=new Map();
  const t=compareText[lang]||compareText.en,params=new URL(location.href).searchParams;
  const requested=units.find(unit=>unit.id===params.get('unit'));
  let active,refresh,timer,failed,changedOnly=false;
  if(requested&&[...params.keys()].some(key=>key.startsWith('base.'))){
    const restored=readBaseline(requested,location.href);
    if(restored)runs.set(requested.id,restored);
    else failed=requested.id;
  }
  const jump=button(({da:'Gå til sammenligningen',ar:'الانتقال إلى المقارنة'})[lang]||'View comparison',()=>{
    const table=root.querySelector('.mj-compare');
    table.focus({preventScroll:true});
    table.scrollIntoView({block:'start',behavior:'instant'});
  });
  jump.className='mj-link mj-jump';jump.hidden=true;
  root.prepend(jump);
  function mount(){
    const tab=root.querySelector('[data-u][aria-selected="true"]');
    const u=units.find(unit=>unit.id===tab?.dataset.u),key=root.querySelector('.b-key');
    if(!u||!key||key.querySelector('.mj-panel'))return;
    if(active!==u)changedOnly=false;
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
    let updateBudget;
    const rawRun=()=>capture(u,read(),location.href);
    const get=()=>updateBudget?updateBudget.attach(rawRun()):rawRun();
    const panel=el('div','mj-panel'),actions=el('div','mj-actions'),info=el('div','mj-compare'),more=el('div','mj-links');
    const compare=button(t[0],ev=>copy(comparisonLink(get(),runs.get(u.id)),ev.currentTarget,lang));
    const changes=el('label','mj-only'),only=el('input'),message=el('p','mj-note'),out=el('div');
    only.type='checkbox';
    changes.append(only,document.createTextNode(t[1]));
    only.onchange=()=>{changedOnly=only.checked;refresh()};
    info.tabIndex=-1;info.append(message,changes,out);
    message.setAttribute('role','status');
    const saveBase=button(l[0],()=>{
      runs.set(u.id,get());changedOnly=false;failed=null;refresh();
    });
    const clear=button(l[2],()=>{
      runs.delete(u.id);changedOnly=false;refresh();saveBase.focus();
    });
    actions.append(saveBase,clear,button(l[3],()=>save(csvRuns(get(),runs.get(u.id)),u.id+'-scenarios.csv','text/csv')),
      button(l[4],ev=>copy(get().href,ev.currentTarget,lang)),compare);
    const design=link(l[9],'design-'+cad[u.id]+'.html');
    if(cad[u.id])more.append(design);
    if(u.id==='dbd')more.append(link(l[12],'project-neutron-imaging-psi.html'),link(l[10],up+'tool-reaction-equilibrium.html?s=cracking'));
    if(u.id==='plant')more.append(link(l[11],up+'tool-levelized-cost.html'));
    panel.append(actions,more,info);key.append(panel);
    if(u.id==='plant'){
      const box=el('section','b-sec mj-budget');
      root.querySelector('.b-out').prepend(box);
      import('./plant-budget.js').then(m=>box.isConnected&&m.connectBudget(box,u,read,rawRun,params,lang,()=>refresh()))
        .then(fn=>{
          if(!fn||!box.isConnected)return;
          updateBudget=fn;
          const base=runs.get(u.id);
          if(base&&!base.rows.some(r=>r[0]==='Plant input'))runs.set(u.id,fn.attach(base,true));
          refresh(false);
        }).catch(()=>box.remove());
    }
    const syncAddress=current=>{
      const href=benchAddress(current,runs.get(u.id),location.href);
      if(href)history.replaceState(history.state,'',href);
    };
    refresh=(sync=true)=>{
      updateBudget?.(sync?syncAddress:null);
      const prev=runs.get(u.id);
      jump.hidden=clear.hidden=compare.hidden=changes.hidden=!prev;
      saveBase.textContent=prev?l[1]:l[0];
      if(u.id==='ga')design.href='design-'+(read().geo==='flat'?'planar-rev-b':cad.ga)+'.html';
      const note=prev?l[5]:failed===u.id?t[3]:'';
      if(message.textContent!==note)message.textContent=note;
      if(!prev){out.replaceChildren();return;}
      only.checked=changedOnly;
      const table=comparison(prev,get(),l,lang);
      if(changedOnly){
        for(const row of table.tBodies[0].rows)row.hidden=!row.classList.contains('mj-changed');
      }
      out.replaceChildren(changedOnly&&!table.querySelector('.mj-changed')?el('p','mj-note',t[2]):table);
    };
    refresh(false);
  }
  // The host recreates the input panel on reset and when the active tab changes.
  const observer=new MutationObserver(mount);
  const panel=root.querySelector('.b-panel');
  if(!panel)return;
  observer.observe(panel,{childList:true});
  root.addEventListener('input',event=>{
    if(!active||event.target.closest('.mj-panel,.mj-budget'))return;
    clearTimeout(timer);
    timer=setTimeout(()=>refresh(),120);
  });
  mount();
}
