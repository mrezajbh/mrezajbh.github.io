import{$D,$P,$Z}from"../i18n.js";// "How it works": which entry of the technology book (game-book.html) belongs to which plant, choice and technology, and the entry itself for the window over the game.
export const NAME={water:"Vandkraft",wind:"Vindmølle",sea:"Vind til havs",sun:"Solceller",nuclear:"Kernekraft",engine:"Dampmaskine",station:"Dampkraftværk",gas:"Gasturbine og kombineret kredsløb",chp:"Varme og strøm sammen",wood:"Træ og halm",capture:"CO2-fangst ved skorstene",stove:"Ovne og kedler",insulation:"Isolering",heatpump:"Varmepumpe",network:"Fjernvarme",pit:"Solvarme med damvarmelager",geo:"Jordvarme",cables:"Ledninger og transformere",dc:"Jævnstrøm under havet",battery:"Batteri",electrolyser:"Elektrolysør",soec:"Fastoxid-elektrolysør",h2store:"Brintlager og brintstation",ammonia:"Ammoniak",methanol:"Methanol og e-brændstoffer",plasma:"Plasmaspaltning af CO2",pyro:"Plasmaspaltning af methan",arc:"Gødning fra den elektriske lysbue",dac:"CO2-fangst fra luften",storage:"CO2-lagring",motor:"Elmotor",motorcar:"Benzin- og dieselmotor",ecar:"Elbiler og ellastbiler",train:"Jernbane",ships:"Skibe og fly",biogas:"Biogas",cow:"Køer og deres foder",slurry:"Gylle og syre",field:"Marker og lattergas",wet:"Våde tørvejorde",forest:"Ny skov",char:"Biokul",co2:"CO2 og opvarmning",methane:"Methan",out:"Fjernelse af CO2"};
export const PLANT={watermill:"water",windmill:"wind",turbine:"water",coal:"station",oilst:"station",gasst:"gas",woodst:"wood",wind:"wind",sea:"sea",sun:"sun",biogas:"biogas",battery:"battery",electro:"electrolyser",efuel:"methanol",ammonia:"ammonia",capture:"capture",dac:"dac",h2st:"h2store",forest:"forest",nuclear:"nuclear",abroad:"dc",solheat:"pit",geo:"geo",soec:"soec",char:"char",wet:"wet",arc:"arc",pyro:"pyro",split:"plasma"};
export const TEC={steam:"engine",coal:"stove",rail:"train",power:"station",wind:"wind",electro:"electrolyser",cars:"motorcar",ecar:"ecar",net:"network",etrain:"train",ammonia:"ammonia",oil:"stove",hp:"heatpump",ins1:"insulation",gas:"gas",sun:"sun",biogas:"biogas",ins2:"insulation",sea:"sea",ccs:"storage",ins3:"insulation",h2st:"h2store",ework:"motor",battery:"battery",efuel:"methanol",dac:"dac",elorry:"ecar",nuclear:"nuclear",cable:"dc",hvdc:"dc",solheat:"pit",geo:"geo",soec:"soec",char:"char",acid:"slurry",feed:"cow",wet:"wet",arc:"arc",pyro:"pyro",split:"plasma"};
// which experiment of the laboratory (lab/bench.js) belongs to an entry of the book, and to a technology of the tree
export const LAB={water:"wheel",engine:"steam",wind:"rotor",ammonia:"haber",nuclear:"pile",sea:"farm",cables:"grid",plasma:"torch",electrolyser:"cells",sun:"sun",arc:"arc"};
export const TRY={steam:"steam",power:"grid",wind:"rotor",ammonia:"haber",nuclear:"pile",sea:"farm",split:"torch",electro:"cells",sun:"sun",arc:"arc"};
const sub=x=>x.replace(/CO2/g,"CO<sub>2</sub>");
// a row of buttons; with a second part an entry shows only when that technology is known: "heatpump hp"
export const chips=(known,...l)=>{const o=l.map(x=>x.split(" ")).filter(([,t])=>!t||known(t)).map(([id])=>`<button type="button" class="g-how" data-do="how" data-v="${id}" data-f="how-${id}">${$D(sub(NAME[id]))}</button>`);return o.length?`<p class="g-hows"><span>Sådan virker det</span>${o.join("")}</p>`:""};
let book=null,css=null,desk=null;
const sheet=()=>css=css||(document.querySelector('link[href$="/book.css"]')?Promise.resolve():new Promise(y=>{const l=document.createElement("link");l.rel="stylesheet";l.href="../assets/css/book.css";l.onload=l.onerror=y;document.head.append($Z($D(l)))}));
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
  if(!a)return`<h2 tabindex="-1" data-f="head">Teknologibogen</h2><p>Sådan virker spillets teknologier: en tegning, ligningen, en udregning i hånden og kilderne.</p>${[...d.querySelectorAll(".bk-c")].map(c=>`<h3>${$D(c.querySelector("h2").innerHTML)}</h3><p class="g-hows">${[...c.querySelectorAll(".bk")].map(b=>`<button type="button" class="g-how" data-do="how" data-v="${b.id}" data-f="how-${b.id}">${$D(b.querySelector("h3").innerHTML)}</button>`).join("")}</p>`).join("")}`;
  const c=a.cloneNode(true),x=c.querySelector("[data-desk]");if(x){const b=document.createElement("button");b.type="button";b.className="g-b";b.dataset.do="desk";b.dataset.v=b.dataset.f=x.dataset.desk;b.textContent=$Z($D(x.textContent));x.replaceWith(b)}
  const y=c.querySelector("[data-lab]");if(y){const b=document.createElement("button");b.type="button";b.className="g-b";b.dataset.do="lab";b.dataset.v=y.dataset.lab;b.dataset.f="hlab";b.textContent=$Z($D(y.textContent));y.replaceWith(b)}
  for(const l of c.querySelectorAll("a[href]")){const h=l.getAttribute("href");if(h.startsWith("#"))l.setAttribute("href","game-book.html"+h);l.target="_blank";l.rel="noopener"}
  const h=c.querySelector("h3"),n=document.createElement("h2");n.innerHTML=$Z($D(h.innerHTML));n.tabIndex=-1;n.dataset.f="head";h.replaceWith(n);c.removeAttribute("id");
  return`<div class="bk-in">${$D(c.outerHTML)}</div><button type="button" class="g-lnk" data-do="how" data-v="" data-f="how-all">Alle teknologier</button>`;
}
// the engineer's desk in the window: one experiment, filled by put(), the entry of the book that explains it, and all experiments with their seals
export async function bench(id){
  const [D]=await Promise.all([desk=desk||import("./desk.js").catch(e=>{desk=null;throw e}),sheet()]),s=D.solved(),X=D.EXP,k=X[id]?id:D.ORDER.find(x=>!s[x])||D.ORDER[0],n=D.ORDER.filter(x=>s[x]).length;
  return{html:`<section data-exp="${k}"></section><p class="g-hows"><span>Sådan virker det</span><button type="button" class="g-how" data-do="how" data-v="${X[k].book}" data-f="how-${X[k].book}">${$D(sub(NAME[X[k].book]))}</button></p><p class="g-hows dk-all"><span>Ingeniørens bord, <b>${$D(n)}</b> af ${$D(D.ORDER.length)} løst</span>${D.ORDER.map(x=>`<button type="button" class="g-how${s[x]?" on":""}" data-do="desk" data-v="${x}" data-f="desk-${x}"${x===k?' aria-current="true"':""}>${$D(sub(X[x].title))}</button>`).join("")}</p>`,
    put(el){
      D.mount(el.querySelector("[data-exp]"),{links:false});
      el.querySelector("[data-exp]").addEventListener("desk:solved",()=>{const now=D.solved();el.querySelector(".dk-all b").textContent=$Z($D(D.ORDER.filter(x=>now[x]).length));el.querySelector(`.dk-all [data-v="${k}"]`).classList.add("on")});
    }};
}
/* made by a program from /assets/js/game/how.js, sha256 0e3c1e216e411468 */
