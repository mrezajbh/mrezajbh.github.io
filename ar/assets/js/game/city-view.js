import{$D,$P}from"../i18n.js";// The municipal team uses the original town card, build shelf, portraits and map.
import {act,tok} from "./hud.js";
import {pic} from "./dock.js";
import {DISTRICTS} from "./cities.js";
import {AREA, ALL} from "./state.js";
import {face} from "./cast.js";
import {esc} from "./fmt.js";

const icon=v=>pic({k:"u",v});
const percent=n=>Math.round(100*n)+"%";
const bar=n=>'<i class="lv-p"><i style="width:'+percent(n)+'"></i></i>';
const label=(c,v)=>DISTRICTS[v].name+' '+(c[DISTRICTS[v].key]+1);
const time=(d,p)=>Math.ceil(6*d.time*(1-(p?.work||0)))+'s';
export function cityCard(cities,L,a){
  const c=cities.town(a),x=cities.report(L,a),p=c.project,d=DISTRICTS[p?.v];
  const chart=[["الإسكان",x.housing],["الخدمات",x.services],["الطاقة",x.access],["في الهواء الطلق",x.environment]]
    .map(([n,v])=>`<span>${$D(n)}<b>${$D(percent(v))}</b>${$D(bar(v))}</span>`).join("");
  const build=DISTRICTS.map((d,i)=>{
    const reason=cities.can(L,a,i),n=c[d.key],max=n>=3;
    return act("buildcity:"+a+":"+i,`${$D(icon(i))}<b>${$D(d.name)}</b><small>${max?"مكتمل":`${$P(d.cost,"نقطة واحدة|نقطتان|# نقاط|# نقطة")} · ‏${$D(time(d))}`}</small>`,
      "ct-job",reason||label(c,i)+". "+d.does,reason?' disabled':'');
  }).join("");
  const progress=p?`<div class="ct-jobbar">${$D(icon(p.v))}<span><b>${$D(label(c,p.v))}</b> · ${$D(percent(p.work))}${$D(bar(p.work))}</span>${$D(act('cancelcity:'+a,"إلغاء",'g-lnk',"أعِد نقاط العمل غير المصروفة"))}</div>`:'';
  return `<div class="ct-local"><div class="ct-h"><b>جودة الحياة · ‏⁨${$D(x.score)}/100⁩</b>${$D(act("cities","كل البلدات","g-lnk"))}</div><div class="ct-bars">${$D(chart)}</div><div class="ct-h"><b>الأحياء ⁨${$D(c.districts)}/6⁩</b><span>⁨${$D(tok('hat'))}‏ ${$D(Math.floor(cities.labour))}⁩ من نقاط العمل</span></div>${$D(progress)}${!p&&c.districts<6?`<div class="ct-jobs">${$D(build)}</div>`:''}${c.districts?`<div class="ct-built">${c.order.map((key,i)=>{
      const v=DISTRICTS.findIndex(x=>x.key===key);
      return act('district:'+a+':'+i,icon(v),'',`شاهد ${$D(DISTRICTS[v].name.toLowerCase())} على الخريطة`);
    }).join('')}</div>`:''}</div>`;
}
export function portfolio(cities,L){
  const active=ALL.filter(a=>L.joined[a]),points=Math.floor(cities.labour),busy=cities.orders();
  const list=active.map(a=>{
    const c=cities.town(a),x=cities.report(L,a),p=c.project;
    const desc=p?label(c,p.v)+' · '+percent(p.work):`${$D(c.districts)} من 6 أحياء`;
    return act("city:"+a,`${$D(face([a,L.S.t],x.score>=70?'glad':'calm'))}<span><b>${$D(esc(AREA[a]))}</b><small>${$D(x.pop.toLocaleString("en-US"))} نسمة</small></span><span class="ct-summary">${$D(desc)}${$D(bar(p?p.work:c.districts/6))}</span><strong>${$D(x.score)}/100</strong>`,
      'ct-city',`وسّع ${$D(AREA[a])}. جودة الحياة المحلية ${$D(x.score)} من 100.`);
  }).join("");
  return `<h2 tabindex="-1" data-f="head">بلداتك</h2><p>${$D(tok('hat'))} <b>${$D(points)} من نقاط العمل</b> · ‏⁨+${$D(cities.flow(L).toFixed(1))}⁩ في السنة · ‏${$D(busy)} قيد البناء الآن</p><div class="ct-list">${$D(list)}</div><p>اختر بلدة لتوسّعها. لكل بلدة طاقم بلدي واحد. نقاط العمل تأتي من كل بلداتك، حتى 180. جودة حياة محلية أعلى تجلب نقاطًا أكثر. فِرق الطاقة لها ميزانيتها الخاصة.</p><div class="ct-guide">${DISTRICTS.map((d,i)=>`<div>${$D(icon(i))}<span><b>${$D(d.name)}</b> · ‏${$P(d.cost,"نقطة واحدة|نقطتان|# نقاط|# نقطة")} · ‏${$D(time(d))} بالسرعة العادية<br>${$D(d.does)}</span></div>`).join("")}</div><p class="g-hint">النتيجة المحلية تعطي الوصول إلى الطاقة وزن 35%، والإسكان 25%، والخدمات 20%، والراحة في الهواء الطلق 20%. وهذه قاعدة من اللعبة. أما مستوى المعيشة في الأعلى فيقيس القوة الشرائية الوطنية مقابل المسار التاريخي.</p>${$D(act("aims","أهداف المستشارين","g-b"))}`;
}
/* made by a program from /assets/js/game/city-view.js, sha256 bf86f5a70bfe573e */
