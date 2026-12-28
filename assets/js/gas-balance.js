// Nominal inlet conditions used by the gliding-arc and microwave bench.
import {plasmaMetrics,reducedField} from '../../src/bench/models.js';
import {save,csv,copy} from './file-utils.js';
export function quantities({P,Q,volume,f,V,d,fraction}){
  if([P,Q,volume,f,V,d].some(v=>v!=null&&(!Number.isFinite(v)||v<=0))||
    fraction!=null&&!(Number.isFinite(fraction)&&fraction>=0&&fraction<=100))throw new RangeError('Outside domain');
  const field=V&&d?reducedField({V_kV:V,gap_mm:d,p_kPa:101.325,T:298.15,f_kHz:f}):null;
  const energy=Q&&P?plasmaMetrics({P_W:P,Q_Lmin:Q,x:0}):null;
  const out={
    field:field?field.E/1e5:null,td:field?.Td??null,
    period:f?1000/f:null,perCycle:P&&f?P/f:null,
    residence:Q&&volume?60*volume/Q:null,
    sei:energy?.sei??null,ev:energy?.seiEv??null,
    co2:Q&&fraction!=null?Q*fraction/100:null,ar:Q&&fraction!=null?Q*(1-fraction/100):null
  };
  if(Object.values(out).some(v=>v!==null&&!Number.isFinite(v)))throw new RangeError('Outside domain');
  return out;
}

const node=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
export function balance(host,id,unit,v,lang,t,refresh,init){
  const grid=node('div','','mj-assumptions'),table=node('table','','mj-table');
  const fmt=new Intl.NumberFormat(lang,{maximumSignificantDigits:4});
  const names={
    P:t('Absorbed power','Afsat effekt','القدرة الممتصة')+' · W',
    Q:t('Inlet flow','Indløbsflow','تدفق الدخول')+' · L/min',
    volume:t('Active volume','Aktivt volumen','الحجم النشط')+' · mL',
    f:t('AC frequency','AC-frekvens','تردد التيار المتردد')+' · kHz',
    fraction:'CO₂ · mol %'
  };
  const labels={
    field:['E','kV/cm'],td:['E/N','Td'],period:[t('Period','Periode','الزمن الدوري'),'µs'],
    perCycle:[t('Energy per cycle','Energi pr. periode','الطاقة لكل دورة'),'mJ'],
    residence:[t('Nominal residence','Nominel opholdstid','زمن المكوث الاسمي'),'ms'],
    sei:['SEI','kJ/L'],ev:[t('Energy per molecule','Energi pr. molekyle','الطاقة لكل جزيء'),'eV'],
    co2:['CO₂','L/min'],ar:['Ar','L/min']
  };
  const fields={},params=new URLSearchParams(location.search);
  const inputNames=unit==='dbd'?['P','Q','volume','f','fraction']:unit==='mw'?['P','volume']:['volume'];
  const hint=node('p',t('Enter your own values for the active zone at 25 °C and 1 atm. Empty inputs leave the corresponding results blank.',
    'Indtast egne værdier for den aktive zone ved 25 °C og 1 atm. Tomme felter giver tomme resultater.',
    'أدخل قيم المنطقة النشطة عند 25 °C وضغط جوي واحد. تبقى النتائج المتعلقة بالحقول الفارغة فارغة.'),'mj-note');
  for(const k of inputNames){
    const l=node('label',names[k]),f=fields[k]=node('input');
    Object.assign(f,{type:'number',step:'any',min:0,dir:'ltr',placeholder:'—'});
    if(k==='fraction'){f.max=100;f.placeholder=t('Balance Ar','Rest Ar','الباقي Ar')}
    if(init)f.value=params.get('op.'+k)??'';
    const read=()=>{if(f.value==='')delete v[k];else v[k]=Number(f.value)};
    read();f.oninput=()=>{read();refresh(true)};l.append(f);grid.append(l);
  }
  const limits=node('details');
  limits.append(node('summary',t('How it is computed · Checks · Limits · Sources','Metode · Kontrol · Grænser · Kilder','طريقة الحساب · التحقق · الحدود · المصادر')),
    node('p',t('Residence time equals active gas volume divided by inlet flow. Energy per molecule uses absorbed power divided by molecular flow. The DBD view uses gap voltage divided by gap width, an AC period of 1/f and energy per cycle of P/f. CO₂ and Ar are optional inlet fractions only. No reaction rates, local fields or heating are calculated.',
    'Opholdstid er aktivt gasvolumen delt med indløbsflow. Energi pr. molekyle er afsat effekt delt med molekylestrømmen. DBD bruger spænding over spalten delt med bredden, periode 1/f og energi P/f. CO₂ og Ar gælder kun indløbet. Ingen beregning af reaktionshastighed, lokale felter eller opvarmning.',
    'زمن المكوث يساوي حجم الغاز النشط مقسومًا على تدفق الدخول. طاقة الجزيء هي القدرة الممتصة مقسومة على التدفق الجزيئي. يُحسب المجال بقسمة جهد الفجوة على عرضها والزمن الدوري 1/f وطاقة الدورة P/f. نسب CO₂ وAr تخص المدخل فقط. لا تُحسب سرعات التفاعل أو المجالات الموضعية أو التسخين.')));
  const checks=new URL('../data/checks.json',import.meta.url);
  const source=Object.assign(node('a',t('Reference checks','Kontrol','التحقق')+' (EN)','mj-link'),{href:checks});
  limits.append(source);
  limits.ontoggle=()=>{
    if(!limits.open)return;
    limits.ontoggle=null;
    fetch(checks).then(r=>r.json()).then(data=>{
      const list=node('ul');list.lang='en';list.dir='ltr';
      for(const check of [...data['gliding-arc-co2'].filter(c=>['ev','volume'].includes(c.id)),...data['dbd-plasma-ammonia'].filter(c=>c.what.startsWith('Number density'))]){
        const li=node('li');
        li.append(Object.assign(node('a',check.what),{href:check.href}),document.createTextNode(' · '+check.result));
        list.append(li);
      }
      limits.append(list);
    }).catch(()=>{});
  };
  let output,href;
  const btn=(text,onclick)=>Object.assign(node('button',text,'mj-btn'),{type:'button',onclick});
  const dl=btn(t('Download CSV','Hent CSV','تنزيل CSV'),()=>save(csv(output),id+'-inlet.csv','text/csv'));
  const share=btn(t('Copy link','Kopiér link','نسخ الرابط'),e=>copy(href,e.currentTarget,lang));
  const actions=node('div','','mj-actions'),warn=node('p','','mj-note');warn.setAttribute('role','status');
  actions.append(dl,share);host.append(hint,grid,warn,table,actions,limits);
  return url=>{
    table.replaceChildren();let r;
    try{
      if(Object.values(fields).some(f=>!f.validity.valid))throw new RangeError();
      r=quantities(v);
    }catch{
      warn.textContent=t('Use positive values and a percentage from 0 to 100.','Brug positive værdier og en procent fra 0 til 100.','استخدم قيمًا موجبة ونسبة بين 0 و100.');
      dl.disabled=share.disabled=true;return;
    }
    warn.textContent='';dl.disabled=share.disabled=false;
    const body=table.createTBody();href=url.href;
    output=[['Scenario',href],['Inlet',25,'°C',1,'atm'],['Checks',checks.href],
      ...Object.entries(v).map(([k,x])=>[names[k]||({V:'Voltage · kV',d:'Gap · mm',T:'Model temperature · K'})[k],x])];
    for(const [k,x] of Object.entries(r)){
      if(unit!=='dbd'&&!['residence','sei','ev'].includes(k))continue;
      const [name,u]=labels[k],row=body.insertRow();
      row.append(Object.assign(node('th',name),{scope:'row'}));
      const cell=row.insertCell();cell.dir='ltr';cell.textContent=x===null?'—':fmt.format(x)+' '+u;
      output.push([name,x,u]);
    }
  };
}
