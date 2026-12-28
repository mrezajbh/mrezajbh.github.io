import {save,csv,copy} from './file-utils.js';
const node=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
const btn=(text,onclick)=>Object.assign(node('button',text,'mj-btn'),{type:'button',onclick});
const link=(text,href)=>Object.assign(node('a',text,'mj-link'),{href});
const words=lang=>(en,da,ar)=>({da,ar}[lang]||en);
const graph=(tag,attrs,text='')=>{
  const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
  n.textContent=text;return n;
};

// Short process summaries of the site records, indexed by DOI suffix.
export function processSteps(doi,lang){
  const t=words(lang);
  const routes={
    '121765':['CO₂ + H₂',t('Plasma RWGS','Plasma-RWGS','بلازما RWGS'),'CH₃OH'],
    '154945':['CeO₂–TiC',t('PEM fuel cell','PEM-brændselscelle','خلية وقود PEM'),t('Power density','Effekttæthed','كثافة القدرة')],
    '121347':[t('Geothermal','Geotermi','حرارة جوفية'),'PEM · H₂',t('Plasma NH₃','Plasma NH₃','بلازما NH₃')],
    '153267':['CH₄ + O₂',t('Partial oxidation','Delvis oxidation','أكسدة جزئية'),'H₂ + CO₂'],
    '015':[t('Sorption','Sorption','الامتزاز'),t('Chemical looping','Kemisk kredsløb','دورة كيميائية'),'H₂ · 4E'],
    '128317':[t('Biogas','Biogas','غاز حيوي'),t('Cryogenics','Kryoteknik','تبريد عميق'),'CH₄ · CH₃OH'],
    '101398':['CO₂',t('Foam · DBD','Skum · DBD','رغوة · DBD'),t('Conversion','Omsætning','التحويل')],
    '0c02116':['CO₂',t('Open gap · DBD','Åben spalte · DBD','فجوة مفتوحة · DBD'),'CO + O₂'],
    '7014178':[t('Power bids','Elbud','عروض الكهرباء'),t('Market depth','Markedsdybde','عمق السوق'),t('Price impact','Priseffekt','أثر السعر')],
    '6743562':['CO₂',t('Amines · ML','Aminer · ML','أمينات · ML'),t('Validation','Validering','التحقق')],
    '5249582':[t('Fuel cells','Brændselsceller','خلايا الوقود'),t('Stack models','Stakmodeller','نماذج المكدّس'),t('Review','Oversigt','مراجعة')],
    '5241668':[t('H₂ tank','Brinttank','خزان H₂'),t('Explosion','Eksplosion','انفجار'),t('Consequences','Konsekvenser','العواقب')],
    '5206429':['VLE',t('Model fitting','Tilpasning','ملاءمة النماذج'),'P–x–y · x–y'],
    '5184752':[t('Wind + PV','Vind + sol','رياح وشمس'),'H₂ + CO','CH₃OH'],
    '5166467':[t('Wind + PV','Vind + sol','رياح وشمس'),'H₂ + N₂','NH₃'],
    '4778877':['CO₂',t('Sequence model','Sekvensmodel','نموذج تسلسلي'),'H₂']
  };
  return routes[doi.split('.').at(-1)];
}
export function picture(p){
  if(p.doi.endsWith('0c02116'))return 'co2-splitting-dbd-open-gap';
  if(p.doi.endsWith('101398'))return 'co2-splitting-foam-packing';
  if(p.doi.endsWith('4778877'))return 'co2-hydrogen-sequence-model';
  return p.project?.id;
}
function graphical(p,lang,steps){
  const svg=graph('svg',{viewBox:'0 0 720 164',role:'img','aria-label':steps.join(' → '),dir:'ltr'});
  svg.append(graph('rect',{width:720,height:164,rx:14,fill:'#091932'}));
  svg.append(graph('path',{d:'M180 64H525',stroke:'#78a0df','stroke-width':2}));
  for(const x of [247,480])svg.append(graph('path',{d:'M'+x+' 58l9 6 -9 6',fill:'none',stroke:'#b1d9ff','stroke-width':3}));
  steps.forEach((s,i)=>{
    const x=126+i*234;
    const g=graph('g',{transform:'translate('+x+' 64)'});
    g.append(graph('rect',{x:-105,y:-42,width:210,height:84,rx:12,fill:['#143858','#34286b','#123e48'][i],stroke:['#4c8ad6','#9a84ff','#46afa8'][i]}));
    const symbol=['M-17 0h34m-9 -7 9 7 -9 7','M-12 0l6 -10h12l6 10 -6 10h-12z M-3 0H3','M-15 0h6l6 -8 6 16 6 -8h6'][i];
    g.append(graph('path',{d:symbol,stroke:'#9fe9ff',fill:'none','stroke-width':2,transform:'translate(0 -17)'}));
    g.append(graph('text',{y:23,'text-anchor':'middle','font-family':'sans-serif','font-size':s.length>14?18:21,fill:'white',direction:lang==='ar'?'rtl':'ltr'},s));
    svg.append(g);
  });
  svg.append(graph('text',{x:360,y:140,fill:'#a9c8e8','text-anchor':'middle','font-family':'sans-serif','font-size':16},'DOI  '+p.doi));
  return svg;
}

export function studies(d,me){
  return d.sets.map(s=>({
    id:s.id,currency:s.currency||'EUR',energy:s.energy,
    proof:d.days.map(day=>d.runs[s.id][day].proved??null),
    values:d.days.map(day=>{
      const r=d.runs[s.id][day];
      return [day,r.cost,r.bound,me?r.methanol:r.ammonia,r.capex];
    })
  }));
}

// Discrete observations only. Every point is reachable by keyboard and in the table.
function explorer(host,lang,groups,meta){
  const t=words(lang),fmt=new Intl.NumberFormat(lang,{maximumFractionDigits:5});
  const field=node('label',meta.label),select=node('select'),slider=node('input'),readout=node('output'),control=node('label');
  const chart=node('div','','mj-chart'),data=node('details'),panel=node('div','','mj-actions');
  const params=new URLSearchParams(location.search);
  const selected=groups.find(g=>g.id===params.get(meta.key))||groups[0];
  for(const g of groups)select.add(new Option(g.name,g.id));
  select.value=selected.id;field.append(select);
  slider.type='range';slider.dir='ltr';slider.min=0;slider.step=1;
  control.append(readout,slider);
  data.append(node('summary',t('Show data table','Vis data','عرض الجدول')));
  const table=node('table','','mj-table');data.append(table);
  const download=btn(t('Download series','Hent serie','تنزيل السلسلة')+' CSV',()=>{
    const g=groups[select.selectedIndex];
    save(csv([['Source',meta.source],['Series',g.name],...meta.info,[...g.columns,...(g.proof?['Proved optimal']:[])],...g.values.map((row,i)=>g.proof?[...row,g.proof[i]]:row)]),meta.key+'-'+g.id+'.csv','text/csv');
  });
  const share=btn(t('Copy view link','Kopiér visning','نسخ رابط العرض'),e=>copy(url().href,e.currentTarget,lang));
  panel.append(download,share);
  if(meta.extra)panel.append(meta.extra);
  host.append(field,chart,control,data,panel);
  function url(){
    const u=new URL(location.href);
    u.searchParams.set(meta.key,select.value);u.searchParams.set(meta.key+'.point',slider.value);return u;
  }
  let timer;
  function selectPoint(sync){
    const g=groups[select.selectedIndex],at=+slider.value,point=g.values[at];
    const values=g.columns.map((name,i)=>name+' '+fmt.format(point[i]));
    if(g.proof?.[at]===false)values.push(t('Optimality unproved','Optimum ikke bevist','لم تثبت الأمثلية'));
    if(g.proof?.[at]===true)values.push(t('Proven optimum','Optimum bevist','ثبتت الأمثلية'));
    const message=values.join('  ·  ');
    readout.textContent=message;slider.setAttribute('aria-valuetext',message);
    Array.from(table.tBodies[0].rows).forEach((row,i)=>row.classList.toggle('mj-changed',i===at));
    chart.querySelectorAll('circle').forEach((point,i)=>{
      point.setAttribute('r',i===at?7:3.5);
      point.setAttribute('fill',i===at?'#c76910':'currentColor');
    });
    if(sync){
      clearTimeout(timer);
      const next=url();
      timer=setTimeout(()=>{
        if(host.isConnected&&next.hash===location.hash)history.replaceState(history.state,'',next);
      },350);
    }
  }
  function draw(initial){
    const {values,columns}=groups[select.selectedIndex];
    slider.max=values.length-1;slider.value=initial?Number(params.get(meta.key+'.point'))||0:0;
    const xs=values.map(p=>p[0]),ys=values.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const X=x=>85+(x-x0)/(x1-x0||1)*432,Y=y=>166-(y-y0)/(y1-y0||1)*116;
    const svg=graph('svg',{viewBox:'0 0 550 226',role:'img','aria-label':columns[1]+' / '+columns[0]});
    for(const y of [y0,(y0+y1)/2,y1]){
      svg.append(graph('path',{d:'M85 '+Y(y)+'H517',stroke:'currentColor',opacity:'.25'}));
      svg.append(graph('text',{x:76,y:Y(y)+6,'text-anchor':'end'},String(+y.toFixed(3))));
    }
    for(const x of [x0,x1])svg.append(graph('text',{x:X(x),y:193,'text-anchor':'middle'},String(x)));
    svg.append(graph('text',{x:85,y:23},columns[1]),graph('text',{x:300,y:214,'text-anchor':'middle'},columns[0]));
    for(const [i,[x,y]] of values.entries()){
      const c=graph('circle',{cx:X(x),cy:Y(y)});
      c.append(graph('title',{},x+' · '+y));c.onclick=()=>{slider.value=i;selectPoint(true)};svg.append(c);
    }
    chart.replaceChildren(svg);
    table.replaceChildren();
    const head=table.createTHead().insertRow();
    for(const name of columns)head.append(Object.assign(node('th',name),{scope:'col'}));
    const body=table.createTBody();
    for(const row of values){
      const tr=body.insertRow();
      for(const value of row)tr.insertCell().textContent=fmt.format(value);
    }
    selectPoint(!initial);
  }
  select.onchange=()=>draw(false);slider.oninput=()=>selectPoint(true);draw(true);
}
async function sensitivity(host,p,lang){
  const t=words(lang),me=p.doi.endsWith('5184752');
  const key=me?'e-methanol':'ammonia';
  const file=new URL('../data/'+key+'-plant.json',import.meta.url);
  const d=await fetch(file).then(r=>r.json());
  const sims=studies(d,me);
  const days=t('Days below full output','Dage under fuld ydelse','أيام دون الإنتاج الكامل');
  const groups=sims.map((s,i)=>{
    const name=me?(i===0?t('Model','Model','النموذج'):t('What if','Scenarie','سيناريو'))+' · '+Number(s.energy.toFixed(3))+' MWh/t CO':
      (i===0?t('Original costs','Første priser','التكاليف الأصلية'):'2030')+' · '+d.sets[i].note.replace('electrolyzers ','');
    return {...s,name,columns:[days,s.currency+'/t',t('Lower bound','Nedre grænse','الحد الأدنى')+' /t','t/y','M '+s.currency+' CAPEX']};
  });
  host.append(node('h3',t('Corrected model · Cost sensitivity','Rettet model · Prisfølsomhed','النموذج المصحح · حساسية التكلفة')),
    node('p',t('Each dot is a saved simulation using 2018 weather. The days are an allowance. The cost found can exceed the optimum. Compare it with the lower bound.',
      'Hvert punkt er en beregning med vejret fra 2018. Dagene er det tilladte antal. Sammenlign den fundne pris med den nedre grænse for at vurdere usikkerheden.',
      'كل نقطة محاكاة محفوظة بطقس 2018. الأيام هي الحد المسموح. قد تتجاوز التكلفة المحسوبة القيمة المثلى، لذا قارِنها بالحد الأدنى.')));
  const info=[['Correction','December 2026'],['Original preprint',p.url],['Weather',d.year]];
  const all=btn(t('All runs','Alle kørsler','كل المحاكاة')+' CSV',()=>save(csv([...info,
    ['Series','Currency','MWh/t CO','Allowed days','Cost/t','Lower bound/t','Output t/y','CAPEX million','Proved optimal'],
    ...sims.flatMap(s=>s.values.map((row,i)=>[s.id,s.currency,s.energy??'',...row,s.proof[i]]))]),key+'-runs.csv','text/csv'));
  explorer(host,lang,groups,{key,source:file.href,info,label:me?t('Plasma electricity','El til plasma','كهرباء البلازما'):t('Electrolyzer cost','Pris på elektrolyse','تكلفة المحلل الكهربائي'),extra:all});
  host.append(link(t('Source data','Kildedata','البيانات المصدرية')+' · JSON',file));
}
export function publication(content,p,lang,fig,primary){
  const t=words(lang),steps=processSteps(p.doi,lang);
  const label=t('Graphical summary','Grafisk resumé','ملخص رسومي');
  if(steps){
    const box=node('div','','mj-graphic'),svg=graphical(p,lang,steps);
    box.append(node('h3',label),svg);
    const actions=node('div','','mj-links');
    const dl=btn(label+' · SVG',()=>save(new XMLSerializer().serializeToString(svg),p.slug+'.svg','image/svg+xml'));
    const record=btn(t('Research record','Forskningsdata','سجل البحث')+' · JSON',()=>{
      const {title,doi,authors,journal,year,url,correction,project}=p;
      save(JSON.stringify({title,doi,authors,journal,year,url,summary:fig?.querySelector('figcaption')?.lastChild?.textContent,
        diagram:steps,revision:correction?{date:'2026-12',...correction}:undefined,links:project?.outputs},null,2),p.slug+'.json','application/json');
    });
    actions.append(dl,record);box.append(actions);
    if(fig)fig.before(box);else primary.after(box);
  }
  if(p.correction){
    const host=node('section','','mj-evidence');
    content.querySelector('.mj-correction').after(host);
    sensitivity(host,p,lang).catch(()=>host.remove());
  }
}
export async function measurements(host,lang){
  const t=words(lang),{MWP,PEMX}=await import('../../src/bench/measured.js');
  const d=node('div','','mj-evidence');
  const title=t('Published measurements','Publicerede målinger','قياسات منشورة');
  const origin=t('Reference experiments by other groups. The ICON report describes the setup. Analysis was pending when it was published.',
    'Referenceforsøg fra andre grupper. ICON-rapporten beskriver opstillingen. Analysen var endnu ikke klar ved udgivelsen.',
    'تجارب مرجعية لمجموعات أخرى. يصف تقرير ICON التجهيز، وكان التحليل قيد الانتظار عند نشره.');
  d.append(node('h3',title),node('p',origin,'mj-note'));
  for(const [k,series,author,doi,desc,cols] of [
    ['mw',MWP,'Wolf et al. (2020)','10.5281/zenodo.3909487','CO₂ · 950 W · 0 °C / L min⁻¹',['p / bar','η / %',t('Conversion','Omsætning','التحويل')+' / %']],
    ['pem',PEMX.pol,'Brundiers et al. (2026)','10.5281/zenodo.19361280','PEM · 80 °C · 30 bar / h',['j / A cm⁻²','U / V']]
  ]){
    const details=node('details'),href='https://doi.org/'+doi;
    details.append(node('summary',k==='mw'?t('Microwave plasma','Mikrobølgeplasma','بلازما الميكروويف'):t('PEM electrolysis','PEM-elektrolyse','التحليل الكهربائي PEM')),
      link(author+' · CC BY 4.0 ↗',href));
    const groups=series.map(([x,values],i)=>({id:String(i),name:x+(k==='mw'?' L/min':' h'),columns:cols,values}));
    const info=[['Citation',author],['License','CC BY 4.0'],['Conditions',desc],['Series','Selected data from the site bench']];
    explorer(details,lang,groups,{key:k,source:href,label:desc,info,extra:link(t('Explore model','Åbn model','استكشف النموذج'),'index.html?unit='+k+'#bench')});
    if(new URLSearchParams(location.search).has(k))details.open=true;
    d.append(details);
  }
  host.append(d);
}
