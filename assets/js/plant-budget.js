// Fixed operating point, using the same LHV, units and system boundary as
// the levelized-cost tool. Keep the ideal bench balance separate.
import {annuity,fromTable,levelized,LHV_H2,methanolNeeds,ammoniaNeeds,capture} from '../../src/tools/cost.js';
import {save,csv,copy} from './file-utils.js';

const RATE=.07;
export function reference(D,year){
  const wind=fromTable(D.tech.wind,D.years.indexOf(year));
  return {hours:wind.hours,price:levelized({...wind,rate:RATE}).total};
}
export function supply(unit,v){
  const wind=unit.run(v).charts.find(c=>c.id==='wind').now.y;
  return wind+v.G*v.A*1e4*v.eta/100/1e6;
}
export function budget(D,{mw,sec,prod,year,hours,price,target=null,carbon=null}){
  const i=D.years.indexOf(year);
  if(i<0||!['meoh','nh3'].includes(prod)||![mw,sec,hours,price,target??0,carbon??0].every(x=>Number.isFinite(x)&&x>=0)
      ||sec===0||hours===0||hours>8760||target===0)throw new RangeError('Invalid plant assumptions');
  const me=prod==='meoh', tech=k=>fromTable(D.tech[k],i);
  const n=me?methanolNeeds(D.tech.methanol,i):ammoniaNeeds(D.tech.ammonia,i);
  const dac=me?capture(D,i,RATE,hours,price).needs:null;
  // Electricity in MWh per MWh of fuel. CO2 is in tonnes per MWh of fuel.
  const h=n.hydrogen*sec/LHV_H2, heat=me?n.steam+n.co2*dac.heat:0;
  const aux=n.electricity+(me?n.co2*dac.electricity+heat/tech('boiler').efficiency:0);
  const specific=(h+aux)*n.tonne, daily=Math.min(24*mw/specific,target??Infinity);
  const capacity=daily*n.tonne/24, annual=daily*hours/24;
  let investment=0, capital=0, operating=0;
  function add(t,size,output){
    const c=t.investment*size*capacity;
    investment+=c;
    capital+=c*annuity(RATE,t.lifetime);
    operating+=c*t.fom+output*capacity*hours*t.vom;
  }
  add(tech('electrolysis'),1000*h,n.hydrogen);
  add(tech(me?'methanol':'ammonia'),1000*(n.markup??1),1);
  if(me){
    add(tech('boiler'),1000*heat,heat);
    add(tech('dac'),n.co2,n.co2);
  }
  const opex=operating+annual*specific*price;
  const out={mw,daily,annual,shortfall:target===null?null:Math.max(0,target-daily),
    hydrogen:capacity*n.hydrogen*1000/LHV_H2,feed:me?capacity*n.co2:daily*n.nitrogen/24,
    electrolyzer:h*capacity,auxiliary:aux*capacity,unused:Math.max(0,mw-(h+aux)*capacity),
    specific,investment,opex,capital,cost:annual?(capital+opex)/annual:null,
    emissions:carbon===null?null:specific*carbon};
  if(Object.values(out).some(x=>x!==null&&!Number.isFinite(x)))throw new RangeError('Out of range');
  return out;
}

function resultRows(v,b,t){
    const fuel=v.prod==='meoh'?'CH₃OH':'NH₃';
    return [
      [fuel,b.daily,'t/d'],[t('Levelized cost','Niveauiseret pris','التكلفة المستوية'),b.cost,'€/t'],
      [t('Output','Produktion','الإنتاج'),b.annual,'t/y'],[t('Shortfall','Underskud','العجز'),b.shortfall,'t/d'],
      ['H₂',b.hydrogen,'kg/h'],[v.prod==='meoh'?'CO₂':'N₂',b.feed,'t/h'],
      [t('Available','Til rådighed','المتاح'),b.mw,'MW'],[t('Electrolysis','Elektrolyse','التحليل الكهربائي'),b.electrolyzer,'MW'],
      [t('Other loads','Øvrigt forbrug','أحمال أخرى'),b.auxiliary,'MW'],[t('Unused','Ubrugt','غير مستخدم'),b.unused,'MW'],
      [t('Electricity','El','الكهرباء'),b.specific,'MWh/t'],['CAPEX',b.investment,'€'],['OPEX',b.opex,'€/y'],
      [t('Capital charge','Kapitalomkostning','تكلفة رأس المال'),b.capital,'€/y'],
      [t('Power emissions','Udledning fra el','انبعاثات الكهرباء'),b.emissions,'kg CO₂e/t']];
}

// Only serialize the inputs. A restored comparison is always recalculated.
export function withBudget(run,D,unit,params,lang,names,prefix=''){
  const url=new URL(run.href);
  if(unit.id!=='plant'||!params.has(prefix+'ptx.year'))return run;
  const opts={};
  for(const key of ['year','hours','price','target','carbon']){
    const raw=params.getAll(prefix+'ptx.'+key);
    if(raw.length>1||raw.length&&!raw[0].trim())return run;
    opts[key]=raw.length?Number(raw[0]):null;
    if(opts[key]!==null)url.searchParams.set('ptx.'+key,opts[key]);
  }
  const v=Object.fromEntries(unit.groups.flatMap(g=>g.inputs).map(f=>[f.id,f.def]));
  for(const row of run.rows)if(row[0]==='Input')v[row[4]]=row[5];
  const t=(en,da,ar)=>({da,ar}[lang]||en);
  let b;
  try{b=budget(D,{...opts,mw:supply(unit,v),sec:v.sec,prod:v.prod})}catch{return run}
  const name=t('Plant','Anlæg','المنشأة')+' · ';
  const items=Object.entries(opts).map(([k,x])=>['Plant input',name+names[k],x,'','ptx.'+k,x]);
  for(const [label,x,u] of resultRows(v,b,t)){
    items.push(['Plant estimate',name+label,x===null?null:Number(x.toPrecision(5)),u,'','',D.doi]);
  }
  return {...run,href:url.href,rows:[...run.rows,...items]};
}

const node=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
const data=name=>new URL('../data/'+name+'.json',import.meta.url);
export async function connectBudget(host,unit,read,get,params,lang,changed){
  const t=(en,da,ar)=>({da,ar}[lang]||en);
  const D=await fetch(data('levelized-cost')).then(r=>r.json());
  const h=node('h3',t('Production & cost','Produktion og omkostninger','الإنتاج والتكلفة'));
  const intro=node('p',t('This estimate reserves power for synthesis and auxiliaries. The ideal balance assigns all power to hydrogen.',
    'Dette skøn afsætter strøm til syntese og hjælpeudstyr. Den ideelle balance bruger al strøm til brint.',
    'يخصّص هذا التقدير جزءًا من الكهرباء للتخليق والمعدات المساعدة. يوجّه الميزان المثالي كامل الكهرباء للهيدروجين.'),'mj-note');
  const grid=node('div','','mj-assumptions'), fields={}, results=node('div'), actions=node('div','','mj-actions');
  const error=node('p','','mj-note');error.setAttribute('role','status');
  const names={
    year:t('Cost year','Teknologiår','سنة التقنية'),
    price:t('Power · €/MWh','El · €/MWh','الكهرباء · €/MWh'),
    hours:t('Full load · h/yr','Fuldlast · h/år','الحمل الكامل · h/yr'),
    target:t('Target · t/day','Mål · t/dag','الهدف · t/day'),
    carbon:t('Power · g CO₂e/kWh','El · g CO₂e/kWh','الكهرباء · g CO₂e/kWh')
  };
  const initial=D.years.includes(+params.get('ptx.year'))?+params.get('ptx.year'):2030;
  const def=reference(D,initial);
  for(const [k,name] of Object.entries(names)){
    const label=node('label',name),f=fields[k]=node(k==='year'?'select':'input');
    if(k==='year'){
      for(const year of D.years)f.add(new Option(year,year));
      f.value=initial;
    }else{
      f.type='number';f.min=0;f.step='any';f.dir='ltr';
      if(k==='hours')f.max=8760;
      f.required=k in def;
      f.placeholder=k==='target'?t('Maximum','Maksimum','الحد الأقصى'):'—';
      f.value=params.get('ptx.'+k)??(k==='price'?def.price.toFixed(4):def[k])??'';
    }
    label.append(f);grid.append(label);
  }
  const details=node('details');
  details.append(node('summary',t('How it is computed · Checks · Limits · Sources','Metode · Kontrol · Grænser · Kilder','طريقة الحساب · التحقق · الحدود · المصادر')),
    node('p',t('Divide available MW by electricity per tonne. Methanol includes direct air capture and electric steam. Ammonia includes air separation. The target caps output per full-load day. Annual cost includes electricity, O&M and equipment annualized at 7%.',
      'Del tilgængelig effekt med el pr. ton. Metanol omfatter CO₂ fra luften og eldamp. Ammoniak omfatter luftseparation. Målet begrænser produktionen pr. fuldlastdøgn. Årsprisen omfatter el, drift, vedligehold og anlæg med 7 % rente.',
      'نقسم القدرة المتاحة على استهلاك الكهرباء للطن. يشمل الميثانول التقاط الكربون من الهواء والبخار الكهربائي، وتشمل الأمونيا فصل الهواء. يحدّ الهدف من إنتاج يوم الحمل الكامل. تشمل التكلفة الكهرباء والتشغيل والصيانة ورأس المال بمعدل سنوي 7٪.')),
    node('p',t('Constant load, 2025 euros. Price and hours default to onshore wind. Generation assets, storage and hourly dispatch are excluded. Emissions cover electricity only. Enter a factor to calculate them.',
      'Konstant last, euro fra 2025. Pris og timer er som udgangspunkt for landvind. Uden elproduktionsanlæg, lager og timeplan. Angiv en emissionsfaktor for el. Kun el medregnes.',
      'حمل ثابت باليورو لعام 2025. السعر والساعات الافتراضيان لرياح البر. لا يشمل محطات التوليد أو التخزين أو الجدولة بالساعة. أدخل معامل انبعاثات الكهرباء لحساب أثرها وحدها.')));
  const sources=node('div','','mj-links');
  for(const [text,href] of [[D.data,'https://doi.org/'+D.doi],[t('Cost model','Omkostningsmodel','نموذج التكلفة'),'tool-levelized-cost.html'],['JSON',data('levelized-cost')]]){
    sources.append(Object.assign(node('a',text),{href}));
  }
  details.append(sources);
  details.ontoggle=()=>{
    if(!details.open)return;
    details.ontoggle=null;
    const link=Object.assign(node('a',t('Reference checks (EN)','Kontrol (EN)','التحقق (EN)'),'mj-link'),{href:data('checks')});
    details.append(link);
    fetch(link.href).then(r=>r.json()).then(c=>{
      const list=node('ul');list.lang='en';list.dir='ltr';
      for(const row of c['levelized-cost'])list.append(node('li',row.what+' · '+row.result));
      details.append(list);
    }).catch(()=>{});
  };
  let output,scenario,timer;
  const btn=(name,onclick)=>Object.assign(node('button',name,'mj-btn'),{type:'button',onclick});
  const download=btn(t('Download estimate','Hent skøn','تنزيل التقدير')+' CSV',()=>save(csv(output),'power-to-x.csv','text/csv'));
  const share=btn(t('Copy scenario link','Kopiér scenarielink','نسخ رابط السيناريو'),e=>copy(scenario,e.currentTarget,lang));
  const reset=()=>{
    const defaults=reference(D,+fields.year.value);
    fields.hours.value=defaults.hours;fields.price.value=defaults.price.toFixed(4);
  };
  actions.append(download,share,btn(t('Use wind defaults','Brug landvind','قيم رياح البر'),()=>{reset();changed()}));
  host.append(h,intro,grid,error,results,actions,details);
  const fmt=new Intl.NumberFormat(lang,{maximumSignificantDigits:5});
  function update(sync=false){
    const v=read(), opts={};
    for(const [k,f] of Object.entries(fields))opts[k]=f.value===''?null:Number(f.value);
    let b;
    try{
      if(Object.values(fields).some(f=>!f.validity.valid))throw new RangeError();
      b=budget(D,{...opts,mw:supply(unit,v),sec:v.sec,prod:v.prod});
    }catch{
      error.textContent=t('Check the values. Hours and any target must be positive.','Kontrollér tallene. Timer og mål skal være positive.','تحقق من القيم. يجب أن تكون الساعات والهدف موجبة.');
      results.replaceChildren();share.disabled=download.disabled=true;clearTimeout(timer);return;
    }
    error.textContent='';share.disabled=download.disabled=false;
    const rows=resultRows(v,b,t);
    const table=node('table','','mj-table'), body=table.createTBody();
    for(const [label,x,u] of rows){
      const tr=body.insertRow();tr.append(Object.assign(node('th',label),{scope:'row'}));
      const cell=tr.insertCell();cell.dir='ltr';cell.textContent=x===null?'—':fmt.format(x)+' '+u;
    }
    results.replaceChildren(table);
    const run=get(),url=new URL(run.href);
    for(const [k,x] of Object.entries(opts)){
      if(x===null)params.delete('ptx.'+k);
      else{params.set('ptx.'+k,x);url.searchParams.set('ptx.'+k,x)}
    }
    scenario=url.href;
    output=[['Scenario',scenario],['Source',D.doi],['EUR',2025],['Rate',RATE],...run.rows.filter(r=>r[0]==='Input'),
      ...Object.entries(opts).map(([k,x])=>[names[k],x]),...rows];
    if(sync){
      clearTimeout(timer);
      timer=setTimeout(()=>{
        if(!host.isConnected||!['','#bench'].includes(location.hash))return;
        const live=new URL(location.href);
        for(const [k,x] of live.searchParams)if(k.startsWith('base.'))url.searchParams.set(k,x);
        url.hash=live.hash;
        history.replaceState(history.state,'',url);
      },380);
    }
  }
  grid.oninput=e=>{if(e.target===fields.year)reset();changed()};
  update.attach=(run,base=false)=>!base&&share.disabled?run:withBudget(run,D,unit,params,lang,names,base?'base.':'');
  update();return update;
}
