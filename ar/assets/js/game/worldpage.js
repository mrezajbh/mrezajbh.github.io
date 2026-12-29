import{$D,$P}from"../i18n.js";// The gallery of the fourteen worlds and the page of one world, in the window over the map.
import {G} from "./data.js";
import * as E from "./engine.js";
import * as Store from "./store.js";
import {WORLDS,LEARN,LESS,PACE} from "./worlds.js";
import {QUESTIONS} from "./missions.js";
import {split} from "./code.js";
import {sig,esc} from "./fmt.js";
import {listing,signed} from "./join.js";
const year=t=>1850+10*t,deg=x=>`⁦${$D(x.toFixed(2))} °C⁩`;
export const nameOf=w=>WORLDS[w].name,indexOf=id=>WORLDS.findIndex(x=>x.id===id);
const pic=(w,big)=>`<picture><source type="image/avif" srcset="../assets/img/game/worlds/${WORLDS[w].id}.avif"><img src="../assets/img/game/worlds/${WORLDS[w].id}.webp" alt="" width="1000" height="750"${big?"":' loading="lazy"'} decoding="async"></picture>`;
// the best games of the computer players in each world, written by a private script and played again by the public tests
let J=null;export const best=()=>J=J||fetch(new URL("../../../../assets/data/game-worlds.json",import.meta.url)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(x=>x.worlds);
const mine=w=>Store.mine().filter(x=>split(x.g).world===w).sort((a,b)=>a.deg-b.deg)[0];
export async function gallery(put){
  const card=(x,w,b)=>{const m=mine(w);return`<li><button type="button" data-do="world" data-v="${w}" data-f="w${w}">${$D(pic(w))}<b>${$D(x.name)}</b><span>${$D(esc(x.line))}</span>${b||m?`<em>${b?`الأفضل: ${$D(deg(b.deg))}`:""}${b&&m?" · ":""}${m?`أنت: ${$D(deg(m.deg))}`:""}</em>`:""}</button></li>`};
  const list=(b,f)=>`<ul class="g-things g-wls">${WORLDS.map((x,w)=>f(x)?card(x,w,b&&b[w]):"").join("")}</ul>`;
  const page=b=>`<h2 tabindex="-1" data-f="head">أربعة عشر عالمًا</h2><p>في كل عالم شيء واحد مختلف، وكل القواعد الأخرى تبقى. لا أحد يعرف ما كان سيحدث: العالم تجربة فكرية، مصنوعة من أرقام حقيقية. والخطة الجيدة تصمد في أكثر من واحد منها.</p><h3 class="g-wlh">من أوراق بحثية</h3>${$D(list(b,x=>x.s))}<h3 class="g-wlh">كما كان، وتسع طرق أخرى</h3>${$D(list(b,x=>!x.s))}${b?`<p class="g-hint">الأفضل: أبرد نهاية عثر عليها اللاعبون الحاسوبيون مع 13 بلدة ومستوى معيشة كامل، من 1850.</p>`:""}`;
  put(page(null));try{put(page(await best()),true)}catch(e){}
}
// ---------- what is different, in numbers: read from the tables of both worlds
const read=(w,f)=>{const was=E.world();E.enter(w);try{return f()}finally{E.enter(was)}};
const all=id=>()=>{const r=E.TECH.find(x=>x[0]===id);return r[2]>=E.N?/*t*/"أبدًا":`من عقد ${$D(year(r[2]))}`},fuel=(k,t)=>()=>`⁨${$D(sig(G.price[k][t],2))} €⁩ لكل MWh`,cap=(k,t)=>()=>`⁨${$D(Math.round(G.plant[k].cap[t]/10)*10)} €⁩ لكل kW`,at=(v,t)=>Array.isArray(v)?v[t]:v;
const hours=(k,t)=>()=>`${$P(Math.round(at(G.plant[k].flh,t)).toLocaleString("en-US"),"ساعة واحدة|ساعتان|# ساعات|# ساعة")}`,folk=t=>()=>`${$D(G.pop[t].toFixed(1))} مليون`;
const doubles=k=>`−${(100*(1-LEARN[k].left)).toFixed(1)}%`,share=x=>`${$D((100*x).toFixed(1))}% من كل الكهرباء`,less=k=>()=>{const v=G.less?Math.round(100*(LESS[k][2]-1)):0;return v?signed(v<0?"−":"+",Math.abs(v)+"%"):"كما في 2020"};
const TIME=[["توربينات رياح بحرية للجميع",all("sea")],["الخلايا الشمسية للجميع",all("sun")],["الوقود الإلكتروني للجميع",all("efuel")],["الخلايا الشمسية في عقد 2010",cap("sun",16)],["توربينات الرياح البحرية في عقد 2020",cap("sea",17)]];
const ROWS={cheap:[["النفط في عقد 1980",fuel("oil",13)],["الغاز في عقد 2020",fuel("gas",17)],["الفحم في عقد 2020",fuel("coal",17)]],dear:[["النفط في عقد 2000",fuel("oil",15)],["الغاز في عقد 2040",fuel("gas",19)],["الفحم في عقد 2040",fuel("coal",19)]],fast:TIME,slow:TIME,
  alone:[["كابلات إلى الجيران",()=>E.TECH.find(x=>x[0]==="cable")[2]>=E.N?/*t*/"لا شيء":`حتى ⁨${$D(sig(E.POT.reduce((c,x)=>c+x.abroad,0),2))} GW⁩`]],noatom:[["المفاعلات للجميع",all("nuclear")]],
  nostore:[["CO₂ إلى باطن الأرض، لكل شخص",()=>G.nostore?/*t*/"لا شيء":`حتى ${$D((2*E.REMOVE).toFixed(1))} طن في السنة`]],calm:[["توربين رياح على اليابسة يعمل بقدرته الكاملة لمدة",hours("wind",17)],["واحد في البحر",hours("sea",17)],["طاحونة هواء من عقد 1850",hours("windmill",0)]],
  learn:[["الخلايا الشمسية، في كل مرة يصير لدى العالم ضعف الكمية",()=>G.learn?doubles("sun"):"حسب التقويم"],["توربينات الرياح",()=>G.learn?doubles("wind"):"حسب التقويم"],["البطاريات",()=>G.learn?doubles("battery"):"حسب التقويم"],["المحلّلات الكهربائية",()=>G.learn?doubles("electro"):"حسب التقويم"],["الخلايا الشمسية في عقد 2040، إن لم يبنِ أحد شيئًا منها",cap("sun",19)]],
  limit:[["طاقة رياح جديدة في سنة، على الأكثر",()=>G.pace?share(PACE.wind):"بلا حدّ"],["طاقة شمسية جديدة في سنة، على الأكثر",()=>G.pace?share(PACE.sun):"بلا حدّ"]],
  enough:[["بالسيارة في عقد 2040",less("car")],["بالقطار",less("rail")],["رحلات جوية إلى الخارج",less("fly")],["بضائع على الطرق",less("goods")],["ماء ساخن",less("tub")],["آلات في المنزل",less("home")]],
  amoc:[["شتاء",()=>G.chill?"⁦−4.5 °C⁩":"⁦2.0 °C⁩"],["سنة كاملة",()=>G.chill?"⁦4.0 °C⁩":"⁦8.7 °C⁩"],["الحاجة إلى الحرارة في المنازل",()=>G.chill?`+${Math.round(100*(G.chill.x-1))}%`:"كما اليوم"]],
  full:[["السكان في عقد 1900",folk(5)],["السكان في عقد 1950",folk(10)],["السكان في عقد 2020",folk(17)],["السكان في عقد 2040",folk(19)]]};
export async function page(w,put){
  const x=WORLDS[w],R=ROWS[x.id]||[],m=mine(w);
  const html=b=>`<button type="button" class="g-lnk" data-do="worlds" data-f="worlds">كل العوالم الأربعة عشر</button><figure class="g-obj">${$D(pic(w,true))}<figcaption><b>${$D(x.name)}</b> رسم توضيحي</figcaption></figure><h2 class="vh" tabindex="-1" data-f="head">${$D(x.name)}</h2><p class="g-ld">${$D(esc(x.line))}</p><p>${$D(esc(x.rule))}${w?" كل القواعد الأخرى تبقى كما هي.":""}</p>
${R.length?`<table class="g-cmpw"><caption class="vh">ما يختلف في هذا العالم</caption><thead><tr><th scope="col">ما يختلف</th><th scope="col">في هذا العالم</th><th scope="col">كما كان</th></tr></thead><tbody>${R.map(([n,f])=>`<tr><th scope="row">${$D(n)}</th><td>${$D(read(w,f))}</td><td>${$D(read(0,f))}</td></tr>`).join("")}</tbody></table>`:""}
${b||m?`<ul class="g-ends">${b?`<li><b>${$D(deg(b.deg))}</b><span>أفضل نهاية للاعبين الحاسوبيين من 1850</span></li><li><b>${$D(deg(b.real))}</b><span>بخيارات الدنمارك الحقيقية</span></li>`:""}${m?`<li><b>${$D(deg(m.deg))}</b><span>أفضل نهاية لك هنا</span></li>`:""}</ul>`:""}
${x.s?`<p class="g-hint">من ${$D(listing(x.s.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${$D(n)}</a>`)))}</p>`:""}
<div class="g-start">${x.ask?`<button type="button" class="btn" data-do="mission" data-v="${x.ask}" data-f="ask">${$D(QUESTIONS.find(q=>q.id===x.ask).t)}</button><p class="g-hint">سؤال من العلم لعشر دقائق، يُلعب في هذا العالم.</p>`:""}<h3>بالساعة${w?" في هذا العالم":""}، من</h3><div class="r">${[[0,1850],[12,1970],[17,2020]].map(([t,y])=>`<button type="button" class="g-b" data-do="live" data-v="${t}" data-w="${w}">${$D(y)}</button>`).join("")}</div><h3>عقدًا بعد عقد، مع رسائل أسرة</h3><button type="button" class="${x.ask?"g-b":"btn"}" data-do="story" data-v="${w}" data-f="play">افتح الصندوق${w?" في هذا العالم":""}</button><h3>بكل عناصر التحكم وبلا رسائل، من</h3><div class="r">${[[0,1850],[5,1900],[10,1950],[14,1990],[17,2020]].map(([t,y])=>`<button type="button" class="g-b" data-do="start" data-v="${t}" data-w="${w}">${$D(y)}</button>`).join("")}</div><p class="g-hint">البداية المتأخرة تستلم اختيارات الدنمارك الحقيقية حتى تلك السنة.</p></div>`;
  put(html(null));try{const b=await best();put(html(b[w]),true)}catch(e){}
}
/* made by a program from /assets/js/game/worldpage.js, sha256 45f3291934f81250 */
