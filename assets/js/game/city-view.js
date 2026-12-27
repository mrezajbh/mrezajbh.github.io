// The municipal team uses the original town card, build shelf, portraits and map.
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
  const chart=[["Housing",x.housing],["Services",x.services],["Energy",x.access],["Outdoors",x.environment]]
    .map(([n,v])=>'<span>'+n+'<b>'+percent(v)+'</b>'+bar(v)+'</span>').join("");
  const build=DISTRICTS.map((d,i)=>{
    const reason=cities.can(L,a,i),n=c[d.key],max=n>=3;
    return act("buildcity:"+a+":"+i,icon(i)+'<b>'+d.name+'</b><small>'+(max?'Complete':d.cost+' pts · '+time(d))+'</small>',
      "ct-job",reason||label(c,i)+". "+d.does,reason?' disabled':'');
  }).join("");
  const progress=p?'<div class="ct-jobbar">'+icon(p.v)+'<span><b>'+label(c,p.v)+'</b> · '+percent(p.work)+bar(p.work)+'</span>'+
    act('cancelcity:'+a,'Cancel','g-lnk','Return the unspent work points')+'</div>':'';
  return '<div class="ct-local"><div class="ct-h"><b>Quality of life · '+x.score+'/100</b>'+act("cities","All towns","g-lnk")+'</div>'+
    '<div class="ct-bars">'+chart+'</div><div class="ct-h"><b>Districts '+c.districts+'/6</b><span>'+tok('hat')+' '+Math.floor(cities.labour)+' work pts</span></div>'+
    progress+(!p&&c.districts<6?'<div class="ct-jobs">'+build+'</div>':'')+
    (c.districts?'<div class="ct-built">'+c.order.map((key,i)=>{
      const v=DISTRICTS.findIndex(x=>x.key===key);
      return act('district:'+a+':'+i,icon(v),'','See '+DISTRICTS[v].name.toLowerCase()+' on the map');
    }).join('')+'</div>':'')+'</div>';
}
export function portfolio(cities,L){
  const active=ALL.filter(a=>L.joined[a]),points=Math.floor(cities.labour),busy=cities.orders();
  const list=active.map(a=>{
    const c=cities.town(a),x=cities.report(L,a),p=c.project;
    const desc=p?label(c,p.v)+' · '+percent(p.work):c.districts+' of 6 districts';
    return act("city:"+a,face([a,L.S.t],x.score>=70?'glad':'calm')+'<span><b>'+esc(AREA[a])+'</b><small>'+
      x.pop.toLocaleString("en-US")+' residents</small></span><span class="ct-summary">'+desc+bar(p?p.work:c.districts/6)+'</span><strong>'+x.score+'/100</strong>',
      'ct-city','Expand '+AREA[a]+'. Local quality of life '+x.score+' out of 100.');
  }).join("");
  return '<h2 tabindex="-1" data-f="head">Your towns</h2><p>'+tok('hat')+' <b>'+points+
    ' work points</b> · +'+cities.flow(L).toFixed(1)+' per year · '+busy+' building now</p>'+
    '<div class="ct-list">'+list+'</div><p>Choose a town to expand it. Each has one municipal team. Work points come from all your towns, up to 180. Higher local quality of life brings more points. Energy crews have their own budget.</p>'+
    '<div class="ct-guide">'+DISTRICTS.map((d,i)=>'<div>'+icon(i)+'<span><b>'+d.name+'</b> · '+d.cost+' points · '+time(d)+' at normal speed<br>'+d.does+'</span></div>').join("")+'</div>'+
    '<p class="g-hint">The local score weights energy access at 35%, housing at 25%, services at 20% and outdoor comfort at 20%. It is a game rule. The living standard at the top measures national purchasing power against the historical path.</p>'+
    act("aims","Advisers’ aims","g-b");
}
