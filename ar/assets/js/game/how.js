import{$D,$P}from"../i18n.js";// "How it works": which entry of the technology book (game-book.html) belongs to which plant, choice and technology, and the entry itself for the window over the game.
export const NAME={water:"الطاقة المائية",wind:"توربين الرياح",sea:"الرياح البحرية",sun:"الخلايا الشمسية",nuclear:"الطاقة النووية",engine:"المحرك البخاري",station:"محطة كهرباء بخارية",gas:"التوربين الغازي والدورة المركبة",chp:"الحرارة والكهرباء معًا",wood:"الخشب والقش",capture:"التقاط CO2 عند المداخن",stove:"المواقد والغلايات",insulation:"العزل",heatpump:"المضخة الحرارية",network:"تدفئة المناطق",pit:"حرارة الشمس مع مخزن في حفرة",geo:"حرارة الأرض",cables:"الخطوط والمحوّلات",dc:"التيار المستمر تحت البحر",battery:"البطارية",electrolyser:"المحلّل الكهربائي",soec:"محلّل أكسيد صلب كهربائي",h2store:"مخزن الهيدروجين ومحطته",ammonia:"الأمونيا",methanol:"الميثانول والوقود الإلكتروني",plasma:"شطر CO2 بالبلازما",pyro:"شطر الميثان بالبلازما",arc:"سماد من القوس الكهربائي",dac:"التقاط CO2 من الهواء",storage:"تخزين CO2",motor:"المحرك الكهربائي",motorcar:"محرك البنزين والديزل",ecar:"السيارات والشاحنات الكهربائية",train:"السكة الحديدية",ships:"السفن والطائرات",biogas:"الغاز الحيوي",cow:"الأبقار وعلفها",slurry:"الروث السائل والحمض",field:"الحقول وغاز الضحك",wet:"ترب الخُثّ الرطبة",forest:"غابة جديدة",char:"الفحم الحيوي",co2:"CO2 والاحترار",methane:"الميثان",out:"إزالة CO2"};
export const PLANT={watermill:"water",windmill:"wind",turbine:"water",coal:"station",oilst:"station",gasst:"gas",woodst:"wood",wind:"wind",sea:"sea",sun:"sun",biogas:"biogas",battery:"battery",electro:"electrolyser",efuel:"methanol",ammonia:"ammonia",capture:"capture",dac:"dac",h2st:"h2store",forest:"forest",nuclear:"nuclear",abroad:"dc",solheat:"pit",geo:"geo",soec:"soec",char:"char",wet:"wet",arc:"arc",pyro:"pyro",split:"plasma"};
export const TEC={steam:"engine",coal:"stove",rail:"train",power:"station",wind:"wind",electro:"electrolyser",cars:"motorcar",ecar:"ecar",net:"network",etrain:"train",ammonia:"ammonia",oil:"stove",hp:"heatpump",ins1:"insulation",gas:"gas",sun:"sun",biogas:"biogas",ins2:"insulation",sea:"sea",ccs:"storage",ins3:"insulation",h2st:"h2store",ework:"motor",battery:"battery",efuel:"methanol",dac:"dac",elorry:"ecar",nuclear:"nuclear",cable:"dc",hvdc:"dc",solheat:"pit",geo:"geo",soec:"soec",char:"char",acid:"slurry",feed:"cow",wet:"wet",arc:"arc",pyro:"pyro",split:"plasma"};
// which experiment of the laboratory (lab/bench.js) belongs to an entry of the book, and to a technology of the tree
export const LAB={water:"wheel",engine:"steam",wind:"rotor",ammonia:"haber",nuclear:"pile",sea:"farm",cables:"grid",plasma:"torch",electrolyser:"cells",sun:"sun",arc:"arc"};
export const TRY={steam:"steam",power:"grid",wind:"rotor",ammonia:"haber",nuclear:"pile",sea:"farm",split:"torch",electro:"cells",sun:"sun",arc:"arc"};
const sub=x=>x.replace(/CO2/g,"CO<sub>2</sub>");
// a row of buttons; with a second part an entry shows only when that technology is known: "heatpump hp"
export const chips=(known,...l)=>{const o=l.map(x=>x.split(" ")).filter(([,t])=>!t||known(t)).map(([id])=>`<button type="button" class="g-how" data-do="how" data-v="${id}" data-f="how-${id}">${$D(sub(NAME[id]))}</button>`);return o.length?`<p class="g-hows"><span>كيف يعمل</span>${o.join("")}</p>`:""};
let book=null,css=null,desk=null;
const sheet=()=>css=css||(document.querySelector('link[href$="/book.css"]')?Promise.resolve():new Promise(y=>{const l=document.createElement("link");l.rel="stylesheet";l.href="assets/css/book.css";l.onload=l.onerror=y;document.head.append($D(l))}));
const open=()=>book=book||(async()=>{
  const [r]=await Promise.all([fetch("game-book.html"),sheet()]);
  if(!r.ok)throw new Error(r.status);
  return new DOMParser().parseFromString(await r.text(),"text/html");
})().catch(e=>{book=null;throw e});
// the book as a document, for a window that is built otherwise (four/explain.js)
export const page=open;
// the entry as HTML; without a name the list of all entries. Links open beside the game, so that a plan is not lost.
export async function entry(id){
  const d=await open(),a=id&&d.getElementById(id);
  if(!a)return`<h2 tabindex="-1" data-f="head">كتاب التقنيات</h2><p>كيف تعمل تقنيات اللعبة: رسم، والمعادلة، وحساب باليد، والمصادر.</p>${[...d.querySelectorAll(".bk-c")].map(c=>`<h3>${$D(c.querySelector("h2").innerHTML)}</h3><p class="g-hows">${[...c.querySelectorAll(".bk")].map(b=>`<button type="button" class="g-how" data-do="how" data-v="${b.id}" data-f="how-${b.id}">${$D(b.querySelector("h3").innerHTML)}</button>`).join("")}</p>`).join("")}`;
  const c=a.cloneNode(true),x=c.querySelector("[data-desk]");if(x){const b=document.createElement("button");b.type="button";b.className="g-b";b.dataset.do="desk";b.dataset.v=b.dataset.f=x.dataset.desk;b.textContent=$D(x.textContent);x.replaceWith(b)}
  const y=c.querySelector("[data-lab]");if(y){const b=document.createElement("button");b.type="button";b.className="g-b";b.dataset.do="lab";b.dataset.v=y.dataset.lab;b.dataset.f="hlab";b.textContent=$D(y.textContent);y.replaceWith(b)}
  for(const l of c.querySelectorAll("a[href]")){const h=l.getAttribute("href");if(h.startsWith("#"))l.setAttribute("href","game-book.html"+h);l.target="_blank";l.rel="noopener"}
  const h=c.querySelector("h3"),n=document.createElement("h2");n.innerHTML=$D(h.innerHTML);n.tabIndex=-1;n.dataset.f="head";h.replaceWith(n);c.removeAttribute("id");
  return`<div class="bk-in">${$D(c.outerHTML)}</div><button type="button" class="g-lnk" data-do="how" data-v="" data-f="how-all">كل التقنيات</button>`;
}
// the engineer's desk in the window: one experiment, filled by put(), the entry of the book that explains it, and all experiments with their seals
export async function bench(id){
  const [D]=await Promise.all([desk=desk||import("./desk.js").catch(e=>{desk=null;throw e}),sheet()]),s=D.solved(),X=D.EXP,k=X[id]?id:D.ORDER.find(x=>!s[x])||D.ORDER[0],n=D.ORDER.filter(x=>s[x]).length;
  return{html:`<section data-exp="${k}"></section><p class="g-hows"><span>كيف يعمل</span><button type="button" class="g-how" data-do="how" data-v="${X[k].book}" data-f="how-${X[k].book}">${$D(sub(NAME[X[k].book]))}</button></p><p class="g-hows dk-all"><span>مكتب المهندس، حُلّ <b>${$D(n)}</b> من ${$D(D.ORDER.length)}</span>${D.ORDER.map(x=>`<button type="button" class="g-how${s[x]?" on":""}" data-do="desk" data-v="${x}" data-f="desk-${x}"${x===k?' aria-current="true"':""}>${$D(sub(X[x].title))}</button>`).join("")}</p>`,
    put(el){
      D.mount(el.querySelector("[data-exp]"),{links:false});
      el.querySelector("[data-exp]").addEventListener("desk:solved",()=>{const now=D.solved();el.querySelector(".dk-all b").textContent=$D(D.ORDER.filter(x=>now[x]).length);el.querySelector(`.dk-all [data-v="${k}"]`).classList.add("on")});
    }};
}
/* made by a program from /assets/js/game/how.js, sha256 0e3c1e216e411468 */
