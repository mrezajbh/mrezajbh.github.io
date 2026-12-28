// Explanatory sections alongside the original CAD. No fitted discharge or kinetics model.
const node=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
const button=(text,onclick)=>Object.assign(node('button',text,'mj-btn'),{type:'button',onclick});
const link=(text,href)=>Object.assign(node('a',text,'mj-link'),{href});
export const designs={
  'tubular-dbd':['dbd','tube'],
  'dbd-module-rev2':['dbd','plates'],
  'planar-rev-b':['ga','cassette'],
  'planar-1lmin':['ga','blades'],
  'mrgap-five-node':['ga','parallel'],
  'reverse-vortex-gap':['ga','vortex'],
  'three-pass-mw':['mw','passes'],
  'mw-co2-plasma':['mw','torch']
};

export function benchURL(id,v){
  const [unit,shape]=designs[id],q=new URLSearchParams({unit,...v});
  if(unit==='ga')q.set('geo',['cassette','blades'].includes(shape)?'flat':'gap');
  return 'index.html?'+q+'#bench';
}

// Every string interpolated in this drawing is internal geometry.
export function section(shape){
  let metal='',gas='',glow='',detail='';
  function rect(x,y,w,h,fill='url(#steel)',r=3){
    metal+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="#bce3ff" stroke-opacity=".46"/>';
  }
  function path(d,c,w,cls=''){
    return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" class="'+cls+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function stream(d){
    gas+=path(d,'#137099',2)+path(d,'#64f0ff',3.3,'mj-dots');
  }
  function spark(d){
    glow+=path(d,'#9858ff',12,'mj-halo')+path(d,'#f4dbff',2.4,'mj-arc');
  }
  const bank=(n,y,spacing,h)=>{
    for(let i=0;i<n;i++){
      const cy=y+i*spacing;
      rect(127,cy-h-7,294,7);rect(127,cy+h,294,7);
      stream('M38 157 H78 Q97 157 97 '+cy+' H452 Q470 '+cy+' 470 157 H522');
      for(let j=0;j<5;j++){
        const x=155+j*56;
        spark('M'+x+' '+(cy-h)+' l-5 '+h+' 9 '+h);
      }
    }
  };
  if(shape==='tube'){
    rect(76,99,406,116,'#193756',11);
    for(const x of [51,430]){rect(x,87,79,140);rect(x+15,78,15,158);rect(x+33,78,12,158)}
    rect(110,110,340,94,'#081833',8);
    rect(128,93,305,15);rect(128,206,305,15);
    rect(76,148,408,18);
    for(const sign of [-1,1]){
      stream('M22 157 H58 Q74 157 83 '+(157+sign*28)+' H470 Q486 '+(157+sign*28)+' 500 157 H538');
      for(let i=0;i<13;i++)spark('M'+(141+i*22)+' '+(157+sign*10)+' l-4 '+sign*13+' 6 '+sign*9+' -3 '+sign*15);
    }
  }else if(shape==='plates'||shape==='parallel'){
    rect(92,30,372,253,'#163249',9);
    if(shape==='plates')bank(7,55,34,10);
    else{
      for(let i=0;i<5;i++){
        const y=59+i*49;rect(92,y-19,161,38);rect(130,y-10,230,20,'#081833');
        spark('M197 '+y+' q40 -17 60 0 t74 0');
        stream('M30 '+y+' H352 C435 '+y+' 428 157 524 157');
      }
      rect(344,35,100,10,'#266dac');rect(344,269,100,10,'#266dac');
    }
  }else if(shape==='blades'||shape==='cassette'){
    rect(119,28,322,256,'#133050',24);
    metal+='<path d="M253 239 L157 63 H189 L270 238 Z M307 239 L403 63 H371 L290 238 Z" fill="url(#steel)"/>';
    if(shape==='cassette'){rect(203,30,44,55);rect(313,30,44,55)}
    else{rect(128,53,15,196);rect(417,53,15,196)}
    for(const x of [-1,1])stream('M280 298 V235 C280 165 '+(280+x*59)+' 110 280 60 V15');
    spark('M228 149 Q247 124 264 130 Q290 83 331 149');
    spark('M253 201 Q279 163 307 201');
  }else if(shape==='passes'){
    rect(139,35,282,239,'#143e58',15);
    for(const x of [160,317])rect(x,70,83,195,'url(#bed)');
    rect(244,75,72,211,'#151c40',6);
    for(const x of [139,408])rect(x,41,13,212,'#2976bf');
    for(const x of [0,1]){
      const ax=x?356:204,ox=x?391:169;
      stream('M280 300 V77 Q280 53 '+ax+' 53 V234 Q'+ax+' 250 '+ox+' 250 V16');
    }
    for(const x of [265,280,295])spark('M'+x+' 213 q-16 -23 0 -49 t0 -61');
  }else{
    rect(172,46,216,218,'#142d4b',24);
    rect(164,34,232,34);rect(230,232,100,45);rect(262,201,36,92,'#081833');
    if(shape==='torch'){
      rect(39,112,434,78);rect(172,88,215,119,'#1c2550');
      detail=path('M52 149 q13 -31 26 0 t26 0 t26 0 t26 0 t26 0','#ffdc91',3);
    }else{
      rect(243,68,74,63);rect(162,197,72,31);rect(326,197,72,31);
    }
    const spiral='M511 84 H250 C153 84 204 127 306 126 C392 126 378 84 262 103 C147 130 244 172 319 162 C385 152 329 126 249 151 C166 179 259 202 298 189';
    stream(spiral+(shape==='torch'?' Q277 213 280 232 V297':' C253 206 206 170 280 137 V297'));
    spark('M268 139 q-14 41 13 53 t-1 67');spark('M295 151 q-32 12 -8 52 l-7 58');
  }
  return '<svg viewBox="0 0 560 314" role="img" aria-labelledby="mj-caption" xmlns="http://www.w3.org/2000/svg"><defs>'+
    '<linearGradient id="steel" x2="0" y2="1"><stop stop-color="#f0f8ff"/><stop offset=".2" stop-color="#8ba9c3"/><stop offset=".46" stop-color="#49617c"/><stop offset=".75" stop-color="#263b54"/><stop offset="1" stop-color="#90a5ba"/></linearGradient>'+
    '<pattern id="bed" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="4" fill="#ad8253"/></pattern>'+
    '<pattern id="mesh" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H28" stroke="#698eb3" opacity=".17" fill="none"/></pattern>'+
    '</defs><rect width="560" height="314" fill="url(#mesh)"/>'+metal+detail+glow+gas+'</svg>';
}

export async function operation(page,lang){
  const t=(en,da,ar)=>({da,ar}[lang]||en);
  const home=page==='home',anchor=document.getElementById(home?'bench':'viewer');
  if(!anchor)return;
  const {DESIGNS}=await import(new URL('assets/js/designs.js',document.baseURI).href);
  const current=home?new URLSearchParams(location.search).get('reactor'):document.body.dataset.id;
  const all=DESIGNS.filter(d=>Object.hasOwn(designs,d.id));
  const box=node('section','','sec tight'),wrap=node('div','','wrap'),grid=node('div','','mj-reactor');
  const label=t('Reactor operation','Reaktoren i drift','تشغيل المفاعل');
  box.id='operations';box.append(wrap);anchor.after(box);
  if(!home)document.querySelector('#dd .d-hd .btns')?.append(Object.assign(link(label,'#operations'),{className:'btn'}));
  const view=node('div','','mj-view'),fig=node('div'),choices=node('div','','mj-controls');
  const caption=node('div','','mj-legend'),legend=node('span',t('Gas flow','Gasstrøm','تدفق الغاز')),plasma=node('span',t('Discharge','Udladning','التفريغ'));
  caption.id='mj-caption';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let stopped=!!navigator.connection?.saveData,visible=false;
  const pause=button('',()=>{stopped=!stopped;animate()});
  function animate(){
    pause.hidden=reduce.matches;
    pause.textContent=stopped?t('Play','Afspil','تشغيل'):t('Pause','Pause','إيقاف مؤقت');
    view.classList.toggle('running',!stopped&&!reduce.matches&&visible&&!document.hidden);
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;animate()}).observe(view);
  document.addEventListener('visibilitychange',animate);reduce.addEventListener('change',animate);animate();
  caption.append(legend,plasma,pause);view.append(fig,caption);
  const select=node('select');select.setAttribute('aria-label',label);
  for(const d of all)select.add(new Option(d.nick,d.id));
  select.value=all.find(d=>d.id===current)?.id||'tubular-dbd';
  const text=node('p'),controls=node('div','','mj-sliders'),links=node('div','','mj-links');
  const note=node('p',t('Illustration · Geometry and motion are schematic. Controls transfer to the related model. They do not predict performance of this assembly.',
    'Illustration · Skematisk geometri og bevægelse. Valgene overføres til den tilhørende model. De forudsiger ikke denne konstruktions ydelse.',
    'رسم توضيحي مبسّط للهندسة والحركة. تنتقل القيم إلى النموذج المرتبط ولا تتنبأ بأداء هذا التصميم.'),'mj-note');
  choices.append(home?select:node('h3',all.find(d=>d.id===current)?.nick),text,controls,links,note);
  grid.append(view,choices);wrap.append(node('h2',label),grid);
  const params=new URLSearchParams(location.search);
  const specs={
    V:[t('Gap voltage','Spænding over spalten','جهد الفجوة'),1,30,.5,10,'kV'],
    d:[t('Gap','Spalte','الفجوة'),.5,10,.1,2,'mm'],
    Q:[t('CO₂ flow','CO₂-strøm','تدفق CO₂'),1,40,.5,10,'L/min'],
    P:[t('Power','Effekt','القدرة'),100,2000,25,500,'W'],
    T:[t('Temperature','Temperatur','درجة الحرارة'),2000,5000,50,3500,'K']
  };
  let timer;
  function draw(initial){
    clearTimeout(timer);
    const id=home?select.value:current,[unit,shape]=designs[id],v={};
    let update;
    const extra=node('details','','mj-inlet');
    extra.append(node('summary',t('Inlet balance & residence time','Indløbsbalance og opholdstid','ميزان الدخول وزمن المكوث')));
    const keys=unit==='dbd'?['V','d']:unit==='ga'?['Q','P']:['Q','T'];
    fig.innerHTML=section(shape);text.textContent=all.find(x=>x.id===id).short;
    controls.replaceChildren();links.replaceChildren();
    const model=link(t('Run related model','Kør tilhørende model','تشغيل النموذج المرتبط'),'');
    links.append(model,link(t('View 3D CAD','Se 3D-CAD','عرض التصميم الثلاثي الأبعاد'),home?'design-'+id+'.html#viewer':'#viewer'));
    if(!home)links.append(link(t('Compare designs','Se flere design','مقارنة التصاميم'),'index.html?reactor='+id+'#operations'));
    function refresh(sync){
      view.style.setProperty('--speed',(v.Q?6/Math.sqrt(v.Q):3)+'s');
      view.style.setProperty('--intensity',String(.18+.82*(unit==='dbd'?Math.min(1,v.V/v.d/15):unit==='mw'?v.T/5000:v.P/2000)));
      model.href=benchURL(id,Object.fromEntries(keys.map(k=>[k,v[k]])));
      const url=new URL(location.href);
      if(home)url.searchParams.set('reactor',id);
      for(const k of [...url.searchParams.keys()])if(k.startsWith('op.'))url.searchParams.delete(k);
      for(const [k,x] of Object.entries(v))url.searchParams.set('op.'+k,x);
      url.hash='operations';
      if(update){url.searchParams.set('op.open',1);update(url)}
      if(sync){
        clearTimeout(timer);timer=setTimeout(()=>history.replaceState(history.state,'',url),350);
      }
    }
    for(const k of keys){
      const [name,min,max,step,def,u]=specs[k],mw=k==='Q'&&unit==='mw';
      const label=node('label',name),output=node('output'),input=node('input');
      Object.assign(input,{type:'range',min,max:mw?100:max,step:mw?1:step,dir:'ltr'});
      const raw=initial?params.get('op.'+k):null;
      input.value=raw&&Number.isFinite(+raw)?raw:def;
      function read(){v[k]=+input.value;output.textContent=v[k]+' '+u;input.setAttribute('aria-valuetext',output.textContent)}
      read();input.oninput=()=>{read();refresh(true)};
      label.append(output,input);controls.append(label);
    }
    controls.append(extra);
    const restore=initial&&params.get('op.open')==='1';
    extra.ontoggle=()=>{
      if(!extra.open)return;
      extra.ontoggle=null;
      import('./gas-balance.js').then(m=>{
        if(!extra.isConnected)return;
        update=m.balance(extra,id,unit,v,lang,t,refresh,initial);
        refresh(!restore);
      }).catch(()=>extra.append(link(model.textContent,model.href)));
    };
    extra.open=restore;
    refresh(!initial);
  }
  select.onchange=()=>draw(false);draw(true);
  if(location.hash==='#operations')box.scrollIntoView({behavior:'instant'});
}
