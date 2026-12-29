// A live-game planning desk. The game clock pauses in the native game dialog.
// Keep translated model imports in play.js so all editions share this view.
const text={
 en:{
  open:'Town planner', head:'Town planner', needs:'Shortages', land:'Expansion', crew:'Orders',
  sort:['Biggest delay','Lowest build cost','Lowest emissions'],
  hint:'Compare one order at a time with the current plan. The clock stops while you choose. Crews may have to wait for money or finish another job first.',
  impact:'Change in annual emissions', cost:'Construction',send:'Order',see:'Visit',
  clear:'No town on your network is short of supplies in the current plan.',
  none:'No immediate fix. Visit the town to review its needs.',
  invite:'Invite town',dig:'Unlock resource',full:'No more invitations in this age.',
  done:'No new towns or resources are available right now.',
  todo:'Open the orders and crew settings',added:'Order placed',queue:'Orders in progress',
  expand:'Invite a neighbouring town or send a crew to unlock a resource. Its benefit applies across your network.',
  lacks:'Shortage',treasury:'Treasury',crews:'Idle crews',next:'Next review'
 },
 da:{
  open:'Byplanlægning',head:'Byplanlægning',needs:'Mangler',land:'Udvidelse',crew:'Ordrer',
  sort:['Største forsinkelse','Laveste anlægspris','Laveste udledning'],
  hint:'Sammenlign én ordre ad gangen med din nuværende plan. Uret står stille, mens du vælger. Holdene kan blive nødt til at vente på penge eller afslutte et andet job.',
  impact:'Ændring i årlig udledning',cost:'Anlæg',send:'Bestil',see:'Besøg',
  clear:'Ingen af dine byer mangler forsyninger i den nuværende plan.',
  none:'Ingen hurtig løsning. Se, hvad byen mangler.',
  invite:'Inviter byen',dig:'Åbn skatten',full:'Der er ikke plads til flere byer i denne tidsalder.',
  done:'Ingen nye byer eller skatte er tilgængelige lige nu.',
  todo:'Se ordrer og indstillinger for holdene',added:'Ordren er afgivet',queue:'Igangværende ordrer',
  expand:'Inviter en naboby, eller send et hold ud for at åbne en skat. Hele dit net får gavn af den.',
  lacks:'Mangel',treasury:'Statskasse',crews:'Ledige hold',next:'Næste vurdering'
 },
 ar:{
  open:'تخطيط المدن',head:'تخطيط المدن',needs:'النواقص',land:'التوسّع',crew:'الطلبات',
  sort:['أكبر تأخّر','أقل كلفة بناء','أقل انبعاثات'],
  hint:'قارن كل طلب على حدة بالخطة الحالية. تتوقّف الساعة أثناء اختيارك. قد تنتظر الفِرق وصول المال أو إنجاز عمل آخر.',
  impact:'تغيّر الانبعاثات السنوية',cost:'البناء',send:'اطلب',see:'زُر المدينة',
  clear:'لا ينقص أي مدينة في شبكتك شيء في الخطة الحالية.',
  none:'لا يوجد حلّ فوري. زُر المدينة لمراجعة احتياجاتها.',
  invite:'ادعُ المدينة',dig:'افتح المورد',full:'لا مزيد من الدعوات في هذا العصر.',
  done:'لا تتوفّر مدن أو موارد جديدة الآن.',
  todo:'افتح الطلبات وإعدادات الفِرق',added:'أُرسل الطلب',queue:'طلبات قيد التنفيذ',
  expand:'ادعُ مدينة مجاورة أو أرسل فريقًا لفتح مورد يعود نفعه على الشبكة بأكملها.',
  lacks:'النقص',treasury:'الخزينة',crews:'الفِرق المتاحة',next:'المراجعة المقبلة'
 }
};

// Group fixes that affect the same town. Compare signed net emissions,
// not their absolute magnitude. Missing options always follow actionable ones.
export function priorities(live,sort=0){
  const field=['ask','build','net'][sort]||'ask';
  const towns=live.lacks().map(({a,kind,lag})=>{
    const list=[...(live.mends(a)?.list||[])].sort((a,b)=>a[field]-b[field]||a.ask-b.ask);
    return {a,kind,lag,list};
  });
  return towns.sort((a,b)=>{
    if(!a.list.length||!b.list.length)return b.list.length-a.list.length||b.lag-a.lag;
    return (sort&&a.list.length?a.list[0][field]-b.list[0][field]:0)||b.lag-a.lag||a.a-b.a;
  });
}
export function expansion(L){
  const sites=[];
  L.joined.forEach((joined,a)=>{
    if(joined&&L.canDig(a))sites.push({a,kind:'dig'});
    if(!joined&&L.canJoin(a))sites.push({a,kind:'invite',locked:L.room()<=0});
  });
  return sites.sort((a,b)=>Number(!!a.locked)-Number(!!b.locked));
}

// IDs are supplied by the existing pieces. Re-check each choice against the
// current plan, including dependencies between towns on the same grid.
export function dispatch(L,type,a,key){
  if(!Number.isInteger(a)||a<0||a>=L.joined.length)return null;
  if(type==='fix'&&L.joined[a]&&L.mends(a)?.list.some(x=>x.key===key))return L.mend(a,key);
  if(type==='dig'&&L.joined[a]&&L.canDig(a))return L.dig(a);
  if(type==='invite'&&!L.joined[a]&&L.room()>0&&L.canJoin(a))return L.join(a);
  return null;
}
export function planner({lang,AREA,LAND,NEED,D,piece,eur,mt,esc}){
  const w=text[lang]||text.en;
  let sort=0,mode='needs',message='';
  const btn=(v,title,more='')=>D.act(v,title,'dp-btn','',more);
  const select=(v,title,yes)=>btn(v,title,' aria-pressed="'+yes+'"');
  const pin=a=>btn('locate:'+a,w.see);
  function card({a,kind,list}){
    return `<article><header><div><h3>${esc(AREA[a])}</h3><span>${w.lacks} · ${esc(NEED[kind])}</span></div>${pin(a)}</header>`+
     (list.length?list.map(o=>`<div class="dp-job"><div class="dp-what">${o.what.map(piece).join(' + ')}</div><div class="dp-data"><span>${w.cost}<bdi>${eur(o.build)}</bdi></span><span>${w.impact}<bdi class="${o.net<0?'cut':''}">${o.net>0&&mt(o.net)!=='0'?'+':''}${mt(o.net)} Mt CO₂e</bdi></span></div>${btn('dispatch:fix:'+a+':'+o.key,w.send)}</div>`).join(''):'<p>'+w.none+'</p>')+'</article>';
  }
  function site({a,kind,locked}){
    const gem=LAND[a];
    return `<article><header><div><h3>${esc(AREA[a])}</h3><span>${esc(gem.name)}</span></div>${pin(a)}</header><div class="dp-site">${D.gem(a)}<span>${esc(gem.gives)}</span>${locked?'<small>'+w.full+'</small>':btn('dispatch:'+kind+':'+a,w[kind])}</div></article>`;
  }
  const stat=(label,value)=>`<span>${label}<bdi>${value}</bdi></span>`;
  return {
    button:D.act('planner',`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 20V9l6-5 5 4v12M14 12l4-3 3 2v9M1 20h22M7 20v-6h3v6M7 10h3M17 15h1"/></svg><span>${w.open}</span><b hidden></b>`,'dp-launch',w.open+' (B)'),
    filter(v){if(v==='land'||v==='needs')mode=v;else if(['0','1','2'].includes(v))sort=+v;message=''},
    placed(a){message=w.added+' · '+esc(AREA[a])},
    show(L){
      const towns=L.lacks(),sites=expansion(L),needs=mode==='needs';
      const box=needs?priorities(L,sort).map(card):sites.map(site);
      const note=message;message='';
      return `<section class="dp-page"><h2 tabindex="-1" data-f="head">${w.head}</h2>
      <div class="dp-stats">${stat(w.treasury,eur(Math.max(0,L.money)))}${stat(w.crews,L.crews.filter(c=>c.state==='idle').length+' / '+L.crews.length)}${stat(w.next,1850+10*(L.S.t+1))}</div>
      <div class="dp-tabs">${select('planning:needs',w.needs+' · '+towns.length,needs)}${select('planning:land',w.land+' · '+sites.filter(s=>!s.locked).length,!needs)}${btn('orders',w.crew+' · '+L.orders.length)}</div>
      <p>${needs?w.hint:w.expand}</p>
      ${needs&&box.length?'<div class="dp-sorts">'+w.sort.map((label,i)=>select('planning:'+i,label,i===sort)).join('')+'</div>':''}
      <div role="status">${note}</div>${box.join('')||'<p class="dp-clear">'+(needs?w.clear:w.done)+'</p>'}
      ${btn('orders',w.todo)}</section>`;
    }
  };
}
