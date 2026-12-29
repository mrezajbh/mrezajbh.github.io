import{$D,$P,$Z}from"../i18n.js";// The build bar of the game: pieces are dragged from it onto the map with the mouse or a finger, or chosen by a tap or with the Enter key and then put on a town.
// What the pieces are, and where they can stand, is written in pieces.js; what they do in the rules (engine.js).
import * as B from "./pieces.js";
import * as W from "./names.js";
import * as H from "./how.js";
import {ic} from "./icons.js";
import {esc,plus,mt,eur,size as sizeOf,ofKind} from "./fmt.js";
import {g,K,KINDS,ALL,AREA,copyP,effect} from "./state.js";
import {minds,trio,after} from "./faces.js";
import {LAND as GEMS} from "./land.js";
import {face} from "./cast.js";
import {sound} from "../../../../assets/js/game/sound.js";
const SHEET={h:0,w:9,r:16,i:22,f:27},CREW={crew:0,man:1,link:2,d:3};          // where the pictures of a kind begin in the sheets ways and crews
export const pic=(p,cls="")=>p.k==="u"?`<i class="g-way ct-model ${cls}" style="--v:${p.v}" aria-hidden="true"></i>`:p.k==="who"?`<i class="lv-wf ${cls}">${$D(face(p.v==="you"?"":p.v))}</i>`:p.k==="land"?`<i class="lv-gm ${cls}" style="--i:${p.v}" aria-hidden="true"></i>`:p.k==="join"?`<i class="lv-t flag ${cls}" aria-hidden="true"></i>`:p.k==="pio"?`<i class="g-pi ${cls}" aria-hidden="true">${$D(pic(B.sign(p.v)))}<i>${$D(ic("research",14))}</i></i>`:p.k==="n"?`<i class="g-tok k-${KINDS[p.v]} ${cls}" style="--i:${p.v}" aria-hidden="true"></i>`:SHEET[p.k]!==undefined?`<i class="g-way ${cls}" style="--x:${(SHEET[p.k]+p.v)%8};--y:${SHEET[p.k]+p.v>>3}" aria-hidden="true"></i>`:`<i class="g-way crw ${cls}" style="--x:${CREW[p.k]+p.v}" aria-hidden="true"></i>`;
const SHORT={h:["Brændeovne","Kulovne","Oliefyr","Gaskedler","Varmepumper","Fjernvarme, kul","Fjernvarme, træ","Fjernvarme, gas","Fjernvarme, pumper"],w:["Møller og træ","Dampmaskiner","Motorer, damp fra kul","Motorer, damp fra olie","Motorer, damp fra gas","Motorer, damp fra træ","Alt elektrisk"],r:["Heste","Damptog","Benzinbiler","Benzinbiler, eltog","Elbiler","Elbiler og ellastbiler"],i:["Som bygget","Isolering, trin 1","Isolering, trin 2","Isolering, trin 3","Isolering, trin 4"],f:["Landbrug som i deres tid","Halvdelen af husdyrene","Ren gylle","Ren gylle, foder, marker","Rent, halvdelen af husdyrene"],d:["Fasthold","Jævn vækst","Hurtig vækst","Indhent"]};
export const short=p=>p.k==="u"?B.nameOf(p):p.k==="who"?B.nameOf(p):p.k==="n"?W.PLANT[KINDS[p.v]][1]:p.k==="link"?"Kabler":p.k==="crew"?"Bygfolk":p.k==="join"?"Invitér en by":p.k==="land"?GEMS[p.v].name:p.k==="pio"?B.techOf(p):SHORT[p.k][p.v];
const LAND=/^(forest|wet)$/;
const modelOf=p=>p.k==="u"?p.id:p.k==="n"?KINDS[p.v]:p.k;
const lone=p=>p.k==="join"||p.k==="who"||p.k==="u",GOES={you:x=>`Du går til ${$D(x)}`,treasurer:x=>`Kassereren går til ${$D(x)}`,engineer:x=>`Ingeniøren går til ${$D(x)}`,forester:x=>`Skovfogeden går til ${$D(x)}`},going=(p,a)=>GOES[p.v](AREA[a]);               // pieces that go to one town and change no number at once
// a piece in a sentence: "1 GW of wind turbines at sea"
export const phrase=(p,a,size)=>{const n=p.k==="d"&&g.city?short(p):B.nameOf(p),low=n.replace(/^(?!Power-|CO)./,c=>c.toLowerCase());if(p.k==="n"){const s=B.say(p,a,size);return LAND.test(KINDS[p.v])?`${$D(s)} af ${$D(low)}`:ofKind(p.v)?`${low}, ${s}`:`${$D(s)} af ${$D(low)}`}return p.k==="d"||lone(p)?short(p):p.k==="crew"?p.src===undefined?"Et hold bygfolk":`Bygfolkene fra ${$D(AREA[p.src])}`:n};
const moved=p=>p.home!==undefined,OFF=p=>p.shut?"Hold det åbent":"Tag det af",cap=x=>x.replace(/^./,c=>c.toUpperCase());                       // a piece that is planned already is taken from its town
// the key of the first thing that a kind puts on the 3D map (town.js)
const KEY={wind:"wt",sea:"ot",sun:"pv",forest:"wo",windmill:"mill",watermill:"wm",turbine:"hy",biogas:"bio"};
export function createDock(o){                                          // o.live(): the game by the clock when it runs (play.js), else null
  const{app,stage,small,calm}=o,el=document.createElement("section"),bub=document.createElement("div"),all=document.createElement("button"),ghost=document.createElement("div");
  el.className="g-dock";el.setAttribute("aria-label","Byggelinje");bub.className="g-bub";bub.setAttribute("role","group");bub.setAttribute("aria-label","Brikken");all.type="button";all.className="g-all";all.dataset.do="everywhere";all.dataset.f="everywhere";all.hidden=bub.hidden=true;ghost.className="g-gh";ghost.setAttribute("aria-hidden","true");
  el.innerHTML="<div class=\"g-dt\" role=\"tablist\" aria-label=\"Slags brikker\"></div><div class=\"g-dr\"><button type=\"button\" class=\"g-size\" data-do=\"size\" data-f=\"size\"></button><div class=\"g-cards\" id=\"g-cards\" role=\"tabpanel\"></div></div>";app.append($Z($D(el)),$Z($D(all)),$Z($D(bub)),$Z($D(ghost)));
  const q=s=>el.querySelector(s),strip=q(".g-cards"),tabs=q(".g-dt");let tab="power",size=1,armed=null,d=null,skip=false,soft=0,shown="",over=-2,think=0,known=new Map,held=false;
  const live=()=>o.live&&o.live(),EVERYWHERE=()=>live()?"Alle mine byer":"Hele Danmark",inside=(r,x,y,m=0)=>x>r.left-m&&x<r.right+m&&y>r.top-m&&y<r.bottom+m,at0=()=>g.at>=0?g.at:live()?.here??-1,close=()=>live()?.here>=0;       // close: the view is down in a town
  // ---------- the cards
  function line(p){
    if(p.from)return`fra ${$D(p.from)}`;if(live())return live().line(p,size);if(p.k==="n")return sizeOf(p.v,B.dose(p.v,size));if(p.k==="link")return`${$D([...g.P.link].filter(Boolean).length)} af ${$D(g.P.link.length)}`;if(p.k==="crew"){const n=B.idle().length;return n?`${$D(n)} ledige`:"alle i arbejde"}
    if(p.k==="pio")return g.P.pio===p.v?/*t*/"valgt":"én pr. årti";const n=ALL.filter(a=>g.P[p.k][a]===p.v).length;return n===ALL.length?"i alle byer":n?`${$P(n,"i # by|i # byer")}`:"i ingen by";
  }
  // cards that are no pieces: they do something at once
  const ACT={man:["foreman",pic({k:"man",v:0}),"Formand","sender dem"],tree:["tree",`<i class="g-sym">${$D(ic("tree",30))}</i>`,"Teknologitræ","se alle"]};
  const idle0=()=>B.busy().length>0&&B.idle().length>0;
  function draw(){
    if(d&&d.on)return;const on=live(),L=B.cards(tab);if(!on&&tab==="people"&&idle0())L.splice(1,0,{k:"man",id:"man"});if(tab==="research")L.unshift({k:"tree",id:"tree"});const plants=L.some(p=>p.k==="n"),idle=on?on.guests():B.idle().length,quiet=!on&&B.count(g.P)<1,html=tab+size+L.map(p=>p.id+(p.from||"")+(ACT[p.k]?"":line(p))).join("|")+(armed?armed.id:"")+idle+quiet+g.P.pio;if(html===shown)return;const same=shown.startsWith(tab),x=strip.scrollLeft,f=document.activeElement,fo=el.contains(f)?f.dataset.f:null;shown=html;
    tabs.innerHTML=$Z($D(B.tabs().map(([k,n])=>`<button type="button" role="tab" aria-selected="${k===tab}" aria-controls="g-cards" tabindex="${k===tab?0:-1}" data-do="shelf" data-v="${k}" data-f="sh${k}"${k==="people"&&idle&&!quiet||k==="research"&&g.P.pio<0&&B.cards("research").length?' class="dot"':""}>${$D(ic(k==="people"?on?"town":"crew":k,20))}<span>${k==="ptx"?'<i class="lg">Power-to-X</i><i class="sm">PtX</i>':$D(n)}</span></button>`).join("")));
    const sz=q(".g-size");sz.hidden=!plants;sz.innerHTML=$Z(`<span>Størrelse</span><b>×${$D(size)}</b>`);sz.setAttribute("aria-label",$Z(`Størrelse af én brik: ${$D(size)} gange. Skift den`));
    strip.innerHTML=$Z($D(L.map(p=>ACT[p.k]?`<button type="button" class="g-card act" data-do="${ACT[p.k][0]}" data-f="cd${p.k}"><span class="pc">${$D(ACT[p.k][1])}</span><b>${$D(ACT[p.k][2])}</b><span class="ln">${$D(ACT[p.k][3])}</span></button>`:`<button type="button" class="g-card${p.from?" off":""}${p.k==="pio"&&g.P.pio===p.v?" have":""}" data-do="piece" data-v="${p.id}" data-f="cd${p.id}" aria-pressed="${!!armed&&armed.id===p.id}"${p.from?` data-from="${p.from}"`:""}><span class="pc">${$D(pic(p))}</span><b>${$D(esc(short(p)))}</b><span class="ln">${$D(line(p))}</span>${on&&!p.from?$D(on.tag(p,size)):""}</button>`).join("")||"<p class=\"g-hint\">Intet her endnu i dette årti.</p>"));
    strip.scrollLeft=same?x:0;if(fo)el.querySelector(`[data-f="${fo}"]`)?.focus({preventScroll:true});fade();
  }
  const fade=()=>{const x=Math.abs(strip.scrollLeft);strip.classList.toggle("more",x+strip.clientWidth<strip.scrollWidth-4);strip.classList.toggle("less",x>4)};strip.addEventListener("scroll",fade,{passive:true});
  strip.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&strip.scrollWidth>strip.clientWidth){strip.scrollLeft+=getComputedStyle(strip).direction==="rtl"?-e.deltaY:e.deltaY;e.preventDefault()}},{passive:false});
  // ---------- the bubble: the town below the hand, how much, what it changes and why
  let ending=null;const clear=()=>{const f=ending;ending=null;f&&f()},gone=()=>{clear();clearTimeout(soft);bub.hidden=true;bub.className="g-bub";o.onWords&&o.onWords(false)};
  const weigh=(p,a)=>{const P=copyP(g.P);B.put(P,p,a,size);return{fx:effect(P),like:minds(P)}};
  function tell(p,a,hand){                                           // a: town, -1 all of Denmark, -2 nowhere
    clear();clearTimeout(think);clearTimeout(soft);const key=[p.id,p.src,p.home,p.shut,a,size].join(),ok=a===-1?B.canAll(p,size):a>=0&&B.can(p,a,size),head=a===-1?moved(p)?p.shut?"Forbliver åbent":"Taget af planen":EVERYWHERE():a>=0?AREA[a]:short(p);
    if(a===-2&&hand){bub.innerHTML=$Z(`<b>${$D(esc(head))}</b><span class="wy">${moved(p)?(p.shut?"Tag det hen til “Hold det åbent”.":(p.k==="link"?"Tag dem hen til “Tag det af”.":"Tag det hen til en anden by eller til “Tag det af”.")):(p.k==="crew"?"Tag dem hen til en by med nye ting.":(p.k==="who"?"Tag dem hen til en by. De lyseste kalder.":(p.k==="join"?"Tag det hen til en by, der lyser op.":(p.k==="pio"?"Slip over Danmark.":"Jo lysere en del af Danmark er, jo bedre står det dér."))))}</span>`);bub.className="g-bub hand";bub.hidden=false;o.onWords&&o.onWords(true);return}
    const why=a>=0?B.why(p,a):"",put=x=>{bub.innerHTML=$Z(`<b>${$D(esc(head))}</b>${ok&&live()?`<span class="am">${$D(esc(phrase(p,a,size)))}</span>${$D(live().terms(p,a,size))}${lone(p)?"":`<span class="fx">${x?$D(x.fx):"…"}</span>${$D(trio(x&&x.like))}`}`:(ok?`<span class="am">${$D(esc(phrase(p,a,size)))}</span><span class="fx">${x?$D(x.fx):"…"}</span>${$D(after(x&&x.like))}${$D(trio(x&&x.like))}`:"")}${why?`<span class="wy${ok?"":" no"}">${$D(why)}</span>`:""}`)};
    bub.className="g-bub"+(hand?" hand":"");bub.hidden=false;o.onWords&&o.onWords(true);const k=known.get(key);if(k||!ok||lone(p)){put(k);return}put();
    think=setTimeout(()=>{const x=weigh(p,a);known.set(key,x);put(x)},16);
  }
  const what=p=>p.k==="u"?g.city.types[p.v].does:p.k==="who"?live().skill(p.v):p.k==="n"?W.PLANT[KINDS[p.v]][2]:p.k==="link"?"Forbundne byer deler deres strøm. Læg det på en by: kabler løber til alle dens naboer.":p.k==="join"?"En by ved siden af dine slutter sig til, når et hold har arbejdet dér i to år. Den bringer sine skatter og sit eget hold med.":p.k==="d"&&live()?"Indstil, hvor hurtigt byen vokser. Hurtigere vækst kræver mere energi.":p.k==="d"?"Et trin bringer en by ti år frem i livet. Den har så brug for mere energi.":p.k==="crew"?"Hver by har ét hold. Et andet hold har byens nye ting færdige på den halve tid. Tag et ledigt hold derhen.":p.k==="pio"?"Pionerer betaler prisen for de første anlæg, og teknologien kommer tidligere.":"";
  function card(){                                                       // a piece was chosen with a tap or a key: now it needs a town
    const p=armed;clear();clearTimeout(think);clearTimeout(soft);bub.className=`g-bub arm${close()&&!moved(armed)?" lv-near":""}`;bub.hidden=false;o.onWords&&o.onWords(true);const a=moved(p)?-1:at0(),can=(p.k==="crew"||lone(p))&&a<0?false:a<0?B.canAll(p,size):B.can(p,a,size),key=[p.id,p.src,p.home,p.shut,a,size].join(),k=known.get(key),book=p.k==="n"?H.PLANT[KINDS[p.v]]:"";
    const put=x=>{const f=bub.contains(document.activeElement)?document.activeElement.dataset.f:null,near=bub.classList.contains("lv-near"),
      go=can?`<button type="button" class="g-b" data-do="everywhere" data-f="ev">${moved(p)?$D(OFF(p)):(a<0?$D(EVERYWHERE()):(p.k==="join"?`Invitér ${$D(esc(AREA[a]))}`:(p.k==="who"?`Gå til ${$D(esc(AREA[a]))}`:`Læg det i ${$D(esc(AREA[a]))}`)))}</button>`:"",does=!can||lone(p)?"":`<span class="fx">${x?$D(x.fx):"…"}</span>${$D(trio(x&&x.like))}`,
      way=moved(p)?p.shut||p.k==="link"?"":"eller tryk på en anden by":p.k==="pio"?"eller tryk på landkortet":can?a>=0&&close()&&B.canAll(p,size)?`<button type="button" class="g-lnk" data-do="everyone" data-f="evy">Alle mine byer</button>`:near?"":"eller tryk på en by":"Tryk på en by",
      ends=`${way?`<em>${$D(way)}</em>`:""}${book?`<button type="button" class="g-lnk" data-do="how" data-v="${book}" data-f="bkh">Sådan virker det</button>`:""}`;
      bub.innerHTML=$Z(`<button type="button" class="g-bx" data-do="unarm" data-f="unarm" aria-label="${moved(p)?"Lad det blive, hvor det er":"Læg det tilbage"}">${$D(ic("close",18))}</button><b>${$D(esc(cap(phrase(p,a,size))))}${moved(p)?(p.shut?` lukker i ${$D(AREA[p.home])}`:` i ${$D(AREA[p.home])}`):""}</b><span class="wy">${$D(what(p))}</span>${can?"":(a>=0?`<span class="wy no">${$D(B.why(p,a))}</span>`:"")}${can&&live()?$D(live().terms(p,a,size)):""}${near?`${does?`<span class="r r0">${$D(does)}</span>`:""}<span class="r">${$D(go)}${$D(ends)}</span>`:`${can?`<span class="r">${$D(go)}${$D(does)}</span>${live()?"":$D(after(x&&x.like))}`:""}<span class="r2">${$D(ends)}</span>`}`);if(f)bub.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true})};
    if(k||!can||lone(p)){put(k);return}put();think=setTimeout(()=>{const x=weigh(p,a);known.set(key,x);if(armed===p)put(x)},16);
  }
  function toast(p,a,text,was){                                      // what the last drop did, with a way back
    clear();clearTimeout(think);bub.className="g-bub done";bub.hidden=false;o.onWords&&o.onWords(true);const more=p.k==="n"&&!moved(p)&&(a<0?B.canAll(p,size):B.can(p,a,size));
    bub.innerHTML=$Z(`<b>${$D(esc(text))}</b><span class="fx">${live()?$D(live().told(p,was)):$D(change(was))}</span><span class="r">${more?"<button type=\"button\" class=\"g-b\" data-do=\"redo\" data-f=\"redo\">Én gang til</button>":""}${p.k==="who"||p.k==="u"?"":`<button type="button" class="g-b" data-do="undo" data-f="tundo">${$D(ic("undo",17))}Fortryd</button>`}</span>`);soft=setTimeout(()=>{if(bub.matches(":hover,:focus-within"))return soft=setTimeout(gone,2500);gone()},small()?4200:6000);
  }
  const change=was=>{const R=g.last,dm=R.ask-was.ask,dc=R.co2.net-was.co2.net,o=[];if(Math.abs(dm)>=.05)o.push(plus(dm,eur));if(Math.abs(dc)>=.0005)o.push(`${$D(plus(dc,mt))} Mt CO₂e om året`);return o.join(" · ")||"ingen ændring endnu"};
  // words of the game or of an agent in the same place; ms = how long they stay (0: until something else happens); end: called when they go
  function words(html,ms=0,end=null){clear();ending=end;clearTimeout(think);clearTimeout(soft);bub.className="g-bub done talk";bub.hidden=false;o.onWords&&o.onWords(true);const f=bub.contains(document.activeElement)?document.activeElement.dataset.f:null;bub.innerHTML=$Z($D(html));if(f)bub.querySelector(`[data-f="${f}"]`)?.focus({preventScroll:true});if(ms)soft=setTimeout(()=>{if(bub.matches(":hover,:focus-within"))return soft=setTimeout(gone,2500);gone()},ms)}
  let last=null;
  // ---------- the piece stands
  function place(p,a){
    if(p.k==="crew"&&p.src===undefined){const src=B.source(a);if(src<0)return refuse("Alle bygfolk har nye ting at lave. Tag et hold fra landkortet for at flytte det.");p={...p,src}}
    if(moved(p)&&armed)disarm();const text=moved(p)?a<0?`${p.shut?"Forbliver åbent":"Taget af planen"} i ${$D(AREA[p.home])}: ${$D(phrase(p,a,size))}`:`${$D(cap(phrase(p,a,size)))}: fra ${$D(AREA[p.home])} til ${$D(AREA[a])}`:p.k==="crew"?`Bygfolk går fra ${$D(AREA[p.src])} til ${$D(AREA[a])}`:p.k==="pio"?B.nameOf(p):p.k==="who"?going(p,a):p.k==="join"?`${$D(AREA[a])} er inviteret`:`${phrase(p,a,size)} ${a<0?live()?"til alle mine byer":"til hele Danmark":`i ${$D(AREA[a])}`}`,was=g.last;last=moved(p)?null:{p,a};
    if(o.change(P=>B.put(P,p,a,size),p,a)===false){draw();return refuse("Der er intet at gøre her.")}known.clear();sound.play(p.k==="who"?"go":"put");const dc=g.last.co2.net-was.co2.net;
    if(a>=0&&p.k!=="pio"){stage.letGo(a,p.k==="n"?`${(KEY[KINDS[p.v]]||KINDS[p.v])+(a)}.`:"");stage.pop(a,Math.abs(dc)>=.0005&&!live()?`${$D(plus(dc,mt))} Mt`:p.k==="crew"?"+1 hold":ic("check",15),dc>.0005?"dn":"")}else stage.letGo(-1);held=false;
    o.say(`${text}. ${change(was).replace(/ · /g,", ")}`);if(armed&&(close()||p.k==="who"||p.k==="u"||live()?.first))disarm();if(armed){repaint();card()}else toast(p,a,text,was);draw();o.placed&&o.placed(p);
  }
  const refuse=t=>{sound.play("no");clear();bub.className="g-bub done";bub.hidden=false;o.onWords&&o.onWords(true);bub.innerHTML=$Z(`<span class="wy no">${$D(t)}</span>`);clearTimeout(soft);soft=setTimeout(()=>armed?card():gone(),2600);o.say(t)};
  const repaint=()=>stage.paint(armed&&!close()?B.levels(armed,size):null);
  // ---------- the first time: a hand carries the first card to the map again and again, until somebody takes a card or the page changes
  let hint=null;const SEEN="game1-hand";
  function teach(html){                                                // html: what the bubble says meanwhile
    try{if(+localStorage.getItem(SEEN)>2)return;localStorage.setItem(SEEN,1+(+localStorage.getItem(SEEN)||0))}catch(e){return}if(hint||armed||d||!o.ready()||el.contains(document.activeElement))return;
    const p=B.cards(tab).find(p=>!p.from),c=p&&strip.querySelector(`[data-v="${p.id}"]`);if(!c)return;words(html);hint="words";if(calm())return;
    const r=c.getBoundingClientRect(),[x,y]=stage.town(small()?4:8);hint=document.createElement("div");hint.className="g-hnd";hint.setAttribute("aria-hidden","true");hint.style.cssText=`--x0:${Math.round(r.left+r.width/2)}px;--y0:${Math.round(r.top+r.height*.4)}px;--x1:${Math.round(x)}px;--y1:${Math.round(y+(small()?90:0))}px`;hint.innerHTML=$Z(pic(p)+ic("hand",38));app.append($Z($D(hint)));
  }
  function learnt(used=true){if(!hint)return;if(hint!=="words")hint.remove();hint=null;gone();if(used)try{localStorage.setItem(SEEN,9)}catch(e){}}
  // ---------- chosen by a tap or a key
  function arm(p){sound.play("pick");
    learnt();clear();    if(p.from){gone();const pio=B.cards("research").length;refuse(`${$D(short(p))}: alle har det fra ${$D(p.from)}.${pio?(live()?" Biblioteket kan have det tidligere.":" En pioner kan have det tidligere (Forskning)."):""}`);return}
    if(armed&&armed.id===p.id&&armed.src===p.src&&armed.home===p.home){disarm();return}if(close()&&live().soon(p)){place(p,at0());return}if(held){stage.letGo(-1);held=false}armed=p;app.classList.add("arm");if(lone(p)&&p.k!=="u")live()?.rise(p);repaint();card();draw();o.say(moved(p)?`${$D(phrase(p,-1,size))} i ${$D(AREA[p.home])}. Vælg en anden by, eller tag det af.`:`${$D(phrase(p,at0(),size))}. Vælg en by.`);
  }
  function disarm(){if(!armed)return;armed=null;app.classList.remove("arm");if(held){stage.letGo(-1);held=false}stage.paint(null);stage.hover(-1);gone();draw()}
  // the map below the mouse while a piece is chosen
  function hover(i,x,y){
    if(!armed||d&&d.on)return;if(x===undefined){if(held){stage.letGo(-1);held=false}if(over!==-2){over=-2;stage.hover(-1);card()}return}
    const r=app.getBoundingClientRect(),X=x+r.left,Y=y+r.top;if(!held)held=stage.hold(modelOf(armed),g.S.t);if(held)stage.holdAt(X,Y);
    const L=ALL.map(a=>B.can(armed,a,size)),a=stage.at(X,Y,L,reach(armed)).a;if(a!==over){over=a;stage.hover(a);a>=0?tell(armed,a,false):card()}
  }
  const reach=p=>p.k==="n"&&(p.v===K.sea||p.v===K.abroad)?30:10;
  // a click on the map, or on the name of a town: true when it was meant for the piece
  function tap(i,x,y){if(!armed)return false;let a=i;if(x!==undefined){const r=app.getBoundingClientRect();a=stage.at(x+r.left,y+r.top,ALL.map(b=>B.can(armed,b,size)),reach(armed)).a}if(a<0&&armed.k!=="pio")return true;if(armed.k==="pio"){const p=armed;disarm();place(p,-1);return true}if(!B.can(armed,a,size)){refuse(B.why(armed,a)||"Det kan ikke stå her.");return true}place(armed,a);return true}
  // ---------- dragged by the mouse or a finger
  const frame=f=>{let n=0;return()=>{if(!n)n=requestAnimationFrame(()=>{n=0;f()})}};
  function start(p,e,from){
    learnt();if(e.button||d||!o.ready())return;d={p,from,id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,touch:e.pointerType!=="mouse",on:false,a:-3};
    addEventListener("pointermove",move);addEventListener("pointerup",end);addEventListener("pointercancel",end);
  }
  function move(e){
    if(!d||e.pointerId!==d.id)return;d.x=e.clientX;d.y=e.clientY;const dx=d.x-d.x0,dy=d.y-d.y0;
    if(!d.on){if(d.p.from||!(d.touch?d.p.src!==undefined||moved(d.p)||d.p.k==="who"?Math.hypot(dx,dy)>7:-dy>9&&-dy>Math.abs(dx)*.7:Math.hypot(dx,dy)>4))return;take()}carry();
  }
  function take(){
    const p=d.p;clear();if(armed){armed=null;app.classList.remove("arm");draw()}d.on=true;if(held)stage.letGo(-1);held=false;app.classList.add("hand");if(d.from)d.from.classList.add("lift");getSelection()?.removeAllRanges();known.clear();
    const L=B.levels(p,size);d.ok=L.map(x=>x>=0);d.all=B.canAll(p,size);if(lone(p))live()?.rise(p);stage.paint(close()?null:L);d.model=stage.hold(modelOf(p),g.S.t);
    ghost.innerHTML=$Z($D(pic(p)));ghost.classList.add("on");all.hidden=!d.all;all.innerHTML=$Z($D(moved(p)?ic("undo",18)+OFF(p):`${ic("whole",18)}${EVERYWHERE()}`));d.dock=el.getBoundingClientRect();d.pill=d.all?all.getBoundingClientRect():null;tell(p,-2,true);o.onTake&&o.onTake(p);
  }
  const carry=frame(()=>{
    if(!d||!d.on)return;const x=d.x,y=d.y-(d.touch?58:0),low=inside(d.dock,d.x,d.y)||inside(d.dock,x,y),pill=d.pill&&(inside(d.pill,d.x,d.y,10)||inside(d.pill,x,y,4))||low&&moved(d.p);let a=-2;
    if(pill)a=-1;else if(!low){a=stage.at(x,y,d.ok,reach(d.p)).a;if(a<0)a=-2}ghost.style.transform=`translate(${x}px,${y}px)`;ghost.classList.toggle("off",d.model&&!low&&!pill);stage.holdAt(x,y);
    if(a!==d.a){d.a=a;stage.hover(a);all.classList.toggle("on",a===-1);tell(d.p,a,true)}
    if(!small()){const w=bub.offsetWidth,h=bub.offsetHeight,W1=innerWidth,r=d.x+52+w<W1-10;bub.style.transform=`translate(${Math.round(r?d.x+52:d.x-52-w)}px,${Math.round(Math.max(84,Math.min(innerHeight-h-10,d.y-34)))}px)`}
  });
  function end(e){
    if(!d||e.pointerId!==d.id)return;removeEventListener("pointermove",move);removeEventListener("pointerup",end);removeEventListener("pointercancel",end);const x=d;d=null;if(!x.on)return;
    skip=true;setTimeout(()=>{skip=false},60);app.classList.remove("hand");if(x.from)x.from.classList.remove("lift");ghost.classList.remove("on","off");all.hidden=true;all.classList.remove("on");stage.paint(null);stage.hover(-1);bub.style.transform="";gone();
    if(e.type==="pointerup"&&x.a>=0&&x.a===x.p.home){stage.letGo(x.a,"");o.say("Lagt tilbage.");draw()}else if(e.type==="pointerup"&&(x.a===-1||x.a>=0&&x.ok[x.a]))place(x.p,x.a);else{stage.letGo(-1);if(e.type==="pointerup"&&x.a>=0)refuse(B.why(x.p,x.a)||"Det kan ikke stå her.");else if(e.type==="pointerup"&&x.a===-2&&!inside(x.dock,x.x,x.y))o.say("Lagt tilbage.");draw()}
  }
  const find=c=>B.cards(tab).find(p=>p.id===c.dataset.v);
  el.addEventListener("pointerdown",e=>{const c=e.target.closest(".g-card:not(.act)");if(c)start(find(c),e)});
  // below the name of a town: its builders and what is planned there. Both can be dragged to another town; a tap takes them in the hand, and the next tap says where they go. By the clock they only show what is built
  const SIGN=".g-cr,.g-pp",sign=c=>{const a=+c.closest(".g-nm").dataset.v;return c.matches(".g-cr")?{...B.CREWS,src:a}:B.lifted(c.dataset.p,a,c.dataset.s==="1")};
  stage.names0.addEventListener("pointerdown",e=>{const c=!live()&&e.target.closest(SIGN);if(c&&!armed&&!e.button&&o.ready())start(sign(c),e,c)});
  stage.names0.addEventListener("click",e=>{const c=!live()&&e.target.closest(SIGN);if(!c||skip||armed||!o.ready())return;const p=sign(c);if(p.k==="crew"&&g.P.crew&&!g.P.crew[p.src])return;e.stopPropagation();e.preventDefault();arm(p)},true);
  for(const n of[el,stage.names0]){n.addEventListener("touchmove",e=>{if(d&&d.on&&e.cancelable)e.preventDefault()},{passive:false});n.addEventListener("click",e=>{if(skip){e.stopPropagation();e.preventDefault()}},true);n.addEventListener("dragstart",e=>e.preventDefault());n.addEventListener("contextmenu",e=>{if(e.target.closest(".g-card,"+SIGN))e.preventDefault()})}
  return{el,draw,place,tap,hover,disarm,gone,words,change,teach,
    // a person of the team: dragged from the edge of the map, or taken in the hand by a tap
    lift(id,e,from){if(!armed)start(B.parse(id),e,from)},pick(id){disarm();arm(B.parse(id))},get skip(){return skip},
    get armed(){return armed},get size(){return size},get tab(){return tab},set tab(v){tab=v;shown=""},get busy(){return!!(d&&d.on)},
    // where the dock lives: below the map on large screens, inside the sheet on small ones
    settle(box){const low=small()&&!live(),home=low?box.parentNode:app;if(el.parentNode!==home)low?home.insertBefore(el,box):home.append($Z($D(el)))},
    hide(){learnt(false);disarm();gone();known.clear()},fresh(){known.clear();shown="";draw()},
    DO:{shelf:v=>{tab=v;disarm();shown="";draw();o.onShelf&&o.onShelf(v)},size:()=>{size={1:2,2:5,5:1}[size];known.clear();if(armed){repaint();card()}draw();o.say(`Én brik er nu ${$D(size)} gange så stor.`)},piece:(v,b)=>arm(find(b)),unarm:()=>{const id=armed&&armed.id;disarm();el.querySelector(`[data-f="cd${id}"]`)?.focus({preventScroll:true})},everywhere:()=>{if(!armed)return;const p=armed;if(p.k==="pio")disarm();place(p,moved(p)?-1:at0())},everyone:()=>{if(armed)place(armed,-1)},redo:()=>{if(last)place(last.p,last.a)}},
    // a piece from another place of the page: its shelf opens and it lies in the hand
    // a card that a tip speaks of comes into view
    reveal(sel){const c=strip.querySelector(sel);if(!c)return;const r=c.getBoundingClientRect(),b=strip.getBoundingClientRect();if(r.width&&(r.right>b.right-4||r.left<b.left+4))strip.scrollLeft+=r.left-b.left-(b.width-r.width)/2},
    fetch(id){const t=B.TABKEYS.find(t=>B.cards(t).some(p=>p.id===id&&!p.from));if(!t)return;disarm();tab=t;shown="";draw();o.onShelf&&o.onShelf(t);arm(B.cards(t).find(p=>p.id===id));strip.querySelector(`[data-v="${id}"]`)?.scrollIntoView({inline:"center",block:"nearest"})},
    shelf(v){tab=v;shown="";draw()},
    // a piece that an agent carries: from a point of the window to a town
    async fly(p,a,x0,y0,ms=430){if(calm()||stage.flat)return;const m=stage.hold(modelOf(p),g.S.t),to=()=>a>=0?stage.town(a):[innerWidth*.4,innerHeight*.4];if(!m){ghost.innerHTML=$Z($D(pic(p)));ghost.classList.add("on")}const t0=performance.now();for(;;){const f=Math.min(1,(performance.now()-t0)/ms),e=f*f*(3-2*f),[x1,y1]=to(),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e-Math.sin(Math.PI*e)*40;m?stage.holdAt(x,y):ghost.style.transform=`translate(${x}px,${y}px)`;if(f>=1)break;await new Promise(r=>requestAnimationFrame(r))}ghost.classList.remove("on")},
    key:p=>p.k==="n"?KEY[KINDS[p.v]]||KINDS[p.v]:""};
}
/* made by a program from /assets/js/game/dock.js, sha256 4964a052c444fc52 */
