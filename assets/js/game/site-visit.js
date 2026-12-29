// The site picker only reads the live WebGL scene. Names come from the
// current edition of the game, including each plant and municipal district.
const words={
  en:['Visit sites','Under construction','Town streets','Market square','Harbour','District heating','Planned','Crew at work','Choose a place to zoom in. Drag the map to look around.','Previous town','Next town','All sites','Plants and districts'],
  da:['Besøg steder','Under opførelse','Byens gader','Torvet','Havnen','Fjernvarme','Planlagt','Hold i arbejde','Vælg et sted for at zoome ind. Træk i kortet for at se dig omkring.','Forrige by','Næste by','Alle steder','Anlæg og bydele'],
  ar:['زيارة المواقع','قيد الإنشاء','شوارع البلدة','ساحة السوق','الميناء','التدفئة المركزية','مخطط له','فريق يعمل','اختر مكانًا لتقريبه. اسحب الخريطة للنظر حولك.','البلدة السابقة','البلدة التالية','جميع المواقع','المنشآت والأحياء']
};
const mode={
  en:['From above','Street level','Drag to move. Shift-drag or twist with two fingers to turn. Scroll or pinch to zoom out.'],
  da:['Oppefra','Gadeplan','Træk for at flytte dig. Hold Skift nede, og træk, eller drej med to fingre for at se dig omkring. Rul eller knib for at zoome ud.'],
  ar:['من الأعلى','مستوى الشارع','اسحب للتنقل. اضغط على مفتاح التبديل واسحب أو أدر إصبعين لتغيير الاتجاه. مرّر أو ضمّ إصبعين للتصغير.']
};
const lens='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/><circle cx="12" cy="12" r="4.3"/></svg>';
const chevron='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>';

export function cameraPose(site,portrait){
  if(site.lens){
    const {x,y,d,az,el,deck}=site.lens;
    return [x,y,d,{az,el,deck}];
  }
  const {x,y,z,az,el}=site;
  const r=az*Math.PI/180;
  // The world camera targets a plane at z=1. Project the focus back to
  // that plane along the sightline to keep high and low sites centred.
  const shift=(z-1)/Math.tan(el*Math.PI/180);
  return [x+Math.sin(r)*shift,y+Math.cos(r)*shift,site.d*(portrait?1.46:1),{az,el}];
}

export function visits({lang,D,AREA,PLANT,DISTRICTS,esc}){
  const [title,work,streets,market,harbour,net,planned,crew,hint,prev,next,all,plants]=words[lang]||words.en;
  const names={streets,market,harbour,net,crew};
  for(const d of DISTRICTS)names[d.key]=d.name;
  const [above,ground,walk]=mode[lang]||mode.en;
  let page=[],towns=[],at,eye,level=1;
  const name=s=>names[s.kind]||PLANT[s.kind]?.[1]||plants;
  const item=s=>{
    const i=page.indexOf(s),busy=s.state==='building',pct=Math.floor(100*s.progress);
    const note=busy?AREA[s.town]:s.state==='planned'?planned:'';
    const sub=note?'<small>'+esc(note)+'</small>':'';
    const status=busy?'<bdi>'+pct+'%</bdi>':chevron;
    return D.act('visit:'+i,'<span>'+esc(name(s))+(s.no?' <bdi>· '+s.no+'</bdi>':'')+sub+'</span>'+status,
      'vs-place'+(busy?' vs-active':''));
  };
  return {
    button:D.act('visits',lens+'<span>'+title+'</span><b hidden></b>','vs-launch',title+' (V)'),
    prepare(map,joined,a){
      eye=map.eyeStop;
      towns=Array.from(joined,(j,i)=>j?i:-1).filter(i=>i>=0);
      at=towns.includes(a)?a:towns[0];
      page=map.locations().filter(s=>joined[s.town]);
      for(const town of towns)page.push({kind:'streets',town});
      const groups=new Map();
      for(const s of page){
        const id=s.kind+':'+s.town;
        if(!groups.has(id))groups.set(id,[]);
        groups.get(id).push(s);
      }
      for(const g of groups.values())if(g.length>1)g.forEach((s,i)=>s.no=i+1);
    },
    step(dir){at=towns[(towns.indexOf(at)+dir+towns.length)%towns.length]},
    view(value){level=value===1?1:0},
    stop(i){
      const s=page[i];
      if(!s||!eye||!level)return s;
      return {...s,kind:s.kind==='streets'?'walk':s.kind,lens:eye(s)};
    },
    show(){
      const busy=page.filter(s=>s.state==='building'),here=page.filter(s=>s.town===at&&s.state!=='building');
      const landmarks=here.filter(s=>['streets','market','harbour'].includes(s.kind)).reverse();
      const sites=here.filter(s=>!landmarks.includes(s));
      const nav=(dir,label)=>towns.length>1?D.act('visitstep:'+dir,chevron,'vs-arr',label):'';
      const group=(title,g)=>g.length?'<h3>'+title+'</h3><div class="vs-list">'+g.map(item).join('')+'</div>':'';
      const controls=eye?'<div class="vs-lens">'+[above,ground].map((label,i)=>
        D.act('visitview:'+i,label,'','', ' aria-pressed="'+(level===i)+'"')).join('')+'</div>':'';
      return '<section class="vs-board"><h2 tabindex="-1" data-f="head">'+title+'</h2>'+controls+
        '<p>'+(level&&eye?walk:hint)+'</p>'+
        group(work,busy)+'<div class="vs-nav">'+nav(-1,prev)+'<strong>'+esc(AREA[at])+'</strong>'+nav(1,next)+'</div>'+
        '<div class="vs-list" aria-label="'+all+'">'+landmarks.map(item).join('')+'</div>'+group(plants,sites)+'</section>';
    }
  };
}
