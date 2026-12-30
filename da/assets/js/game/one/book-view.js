import{$D,$P,$Z}from"../../i18n.js";// One Denmark, level 2: the lab book. openLab(P,id): without id the network of the seven reactions (Power-to-X at one glance, hydrogen in the middle) and the stamps of the six ideas; with id the page of one reaction.
//   P: the play object of main.js or the ctx of a scene; only P.S has to be there. Over an open scene the book lies as a layer of its own, so that a contest stays as it is. The promise ends when the book is closed.
//   fresh(S): is there something in the book that the player has not seen yet? (the dot at the tab) · stamps(S), mini(id,log), paint(root): parts that the end of a game uses too
// What is drawn is true in this sense: the lines join what goes in with what comes out of the seven reactions. What else comes out (oxygen, water, carbon monoxide) stands in the equation on the page of the reaction. The last lines, to the fields and to the ships, stand for the works of the game.
import * as R from "./rules.js";
import * as M from "./mol.js";
import * as X from "./race.js";
import {RX} from "./react-data.js";
import {BIG} from "../../../../../assets/js/game/one/mol-pics.js";
import {P as WORKS,CARD,GOODS} from "../../../../../assets/js/game/one/works-pics.js";
import {RACE,NAMES,TEXT} from "./race-words.js";
import {IDEAS,KINDS2,REACTION,SOURCE} from "./cards-mol.js";
import {sheet,emblem,ic,el,num,still} from "./kit.js";
import {sep} from "./hud.js";
import * as T from "./cards.js";

// ---------- pictures: one tile of a sheet of tiles, in per cent, so that it fits every size
const spot=(cls,c,cols,r,rows)=>`<i class="${cls}" style="--x:${(100*c/(cols-1)).toFixed(2)}%;--y:${(100*r/(rows-1)).toFixed(2)}%" aria-hidden="true"></i>`;
export const mol=(k,cls="")=>{const n=BIG.order.indexOf(k);return spot("o1-l-m "+cls,n%BIG.COLS,BIG.COLS,n/BIG.COLS|0,2)};
export const goodPic=(k,cls="")=>{const n=GOODS.order.indexOf(k);return spot("o1-l-g "+cls,n%GOODS.COLS,GOODS.COLS,n/GOODS.COLS|0,2)};
const variant=p=>p.k==="am"&&p.src==="gas"?"am-g":p.k==="am"&&p.src==="water"?"am-w":p.k;
const workPic=(k,cls="")=>{const[c,r]=WORKS.at[k]||[0,0];return spot("o1-l-w "+cls,c,4,r,3)};
export const cardPic=(k,cls="")=>{const n=Math.max(0,CARD.order.indexOf(k));return spot("o1-l-c "+cls,n%CARD.COLS,CARD.COLS,n/CARD.COLS|0,2)};

// ---------- the seven maps, small: how good each place is, from dark to bright, with the way of the player. The large one with its axes comes from race-view.js (chart)
const STEP=[[10,31,48],[16,62,86],[27,104,134],[60,152,184],[134,204,226],[230,249,255]],lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const shade=s=>{const t=lim(s/100,0,1)**1.35*5,k=Math.min(4,Math.floor(t)),f=t-k;return STEP[k].map((c,n)=>Math.round(c+(STEP[k+1][n]-c)*f))};
export function mini(id,log,{w=112,h=70,dim=false}={}){
  const r=RX[id],nx=r.x.at.length,ny=r.y.at.length,px=i=>((i+.5)/nx*w).toFixed(1),py=j=>((1-(j+.5)/ny)*h).toFixed(1),t=log?log.trials[0]:[],b=t.reduce((a,x)=>!x[3]&&(!a||x[2]>a[2])?x:a,null);
  return`<span class="o1-l-mini${dim?" dim":""}" data-map="${id}" style="aspect-ratio:${w}/${h}"><canvas width="${w*2}" height="${h*2}"></canvas><svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${t.length>1?`<polyline points="${t.map(x=>px(x[0])+","+py(x[1])).join(" ")}"/>`:""}${t.map(x=>x[3]?`<path class="bang" d="M${px(x[0])-3} ${py(x[1])-3}l6 6m0-6l-6 6"/>`:`<circle cx="${px(x[0])}" cy="${py(x[1])}" r="${x===b?4.4:2.4}" class="${x===b?"top":""}"/>`).join("")}</svg></span>`}
export function paint(root){for(const e of root.querySelectorAll("[data-map] canvas")){if(e.dataset.on)continue;e.dataset.on=1;const r=RX[e.parentNode.dataset.map],W=e.width,H=e.height,g=e.getContext("2d"),o=g.createImageData(W,H),d=o.data,s=r.score,nx=r.x.at.length,ny=r.y.at.length,v=new Float32Array(W*H);
    for(let y=0;y<H;y++){const q=lim((1-(y+.5)/H)*ny-.5,0,ny-1),b=Math.min(ny-2,Math.floor(q)),f=q-b;for(let x=0;x<W;x++){const p=lim((x+.5)/W*nx-.5,0,nx-1),a=Math.min(nx-2,Math.floor(p)),z=p-a;v[y*W+x]=(s[b][a]*(1-z)+s[b][a+1]*z)*(1-f)+(s[b+1][a]*(1-z)+s[b+1][a+1]*z)*f}}
    for(let n=0;n<W*H;n++){const z=v[n],q=Math.floor(z/12.5),line=(n%W+1<W&&Math.floor(v[n+1]/12.5)!==q)||(n+W<W*H&&Math.floor(v[n+W]/12.5)!==q),c=shade(q*12.5+(z-q*12.5)*.6),k=line?.22:0;for(let u=0;u<3;u++)d[4*n+u]=c[u]+(255-c[u])*k;d[4*n+3]=255}g.putImageData(o,0,0)}}

// ---------- the six ideas as stamps: grey (not met yet), half (its contest was there), full (judged rightly), with a second ring (rightly again years later)
const SIGN={
  atoms:'<circle cx="8.500" cy="13.500" r="4.700"/><circle cx="16" cy="9.500" r="3.200"/><path d="M4 20.500h16"/>',
  fast:'<path d="M4 12h9M9.500 7.500 14 12l-4.500 4.500"/><path d="M18.500 5v14"/>',
  count:'<circle cx="5" cy="7" r="2.100"/><circle cx="5" cy="17" r="2.100"/><circle cx="10.500" cy="7" r="2.100"/><circle cx="10.500" cy="17" r="2.100"/><path d="M14.500 12h1.500"/><circle cx="19.500" cy="8" r="2.100"/><circle cx="19.500" cy="16" r="2.100"/>',
  heat:'<path d="M12.300 3c.4 3.600 5.400 5.700 5.400 11.200a5.700 5.700 0 0 1-11.400 0c0-2.600 1.500-4 2.500-5.700.3 1.600 1 2.500 2.100 3-.2-3-.1-6 1.400-8.500z"/>',
  cool:'<path d="M12 2.800v18.400M4 7.400l16 9.200M20 7.400 4 16.600M9.500 4.300 12 6.500l2.500-2.200M9.500 19.700 12 17.500l2.500 2.200M4 10.800l3.100-1.300-.5-3.300M20 13.200l-3.100 1.300.5 3.300M20 10.800l-3.100-1.300.5-3.300M4 13.200l3.100 1.300-.5 3.300"/>',
  loss:'<path d="M3.500 8.500h9v7h-9zM12.500 10.500h2v3h-2M17 7l3.500 2.500M17.500 12H21M17 17l3.500-2.500"/>'};
const sign=(id,s=26)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$D(SIGN[id])||""}</svg>`;
const ideaState=q=>q.wrong?"again":q.kept?"kept":q.used?"used":q.seen?"seen":"none";
export const ideasOf=S=>{try{return M.ideas(S)}catch{return IDEAS.map(x=>({id:x.id,seen:false,used:false,kept:false,wrong:false}))}};
export const stamps=(S,at)=>`<div class="o1-l-stamps" role="group" aria-label="De seks ideer">${ideasOf(S).map(q=>{const w=IDEAS.find(x=>x.id===q.id),s=ideaState(q);return`<button type="button" class="o1-l-stamp ${s}" data-i="${q.id}" aria-pressed="${q.id===at}">${$D(sign(q.id))}<span class="vh">${$D(w.name)}</span></button>`}).join("")}</div>`;
// open: with the longer explanation, but only after its contest: before it the player should find it out
export const ideaLine=(S,id,open=true)=>{const q=ideasOf(S).find(x=>x.id===id),w=IDEAS.find(x=>x.id===id),s=ideaState(q);
  return`<div class="o1-l-idea ${s}"><p><b>${$D(w.name)}.</b> ${$D(w.line)}</p>${open&&s!=="none"?`<p class="o1-l-more">${$D(w.more)}</p>`:""}${s==="again"?"<small>Kig igen: Din sidste bedømmelse af den var forkert.</small>":(s==="kept"?"<small>Flere år senere huskede du den stadig.</small>":(s==="used"?"<small>Du bedømte en påstand om den rigtigt.</small>":(s==="seen"?"<small>Du har mødt den. Bedøm en påstand om den rigtigt, så bliver stemplet fyldt.</small>":"<small>Du møder den i en af de næste dyster.</small>")))}</div>`};
const firstIdea=S=>{const l=ideasOf(S);return(l.find(q=>q.wrong)||[...l].reverse().find(q=>q.seen&&!q.used)||[...l].reverse().find(q=>q.used)||l[0]).id};

// ---------- the network. Two fields: upright (phone, tablet, computer) and flat (a phone that lies on its side). Places in the units of the field
const UP={W:390,H:442,name:"up",
  mol:{CH4:[127,38],H2O:[272,38],AIR:[50,184],H2:[195,184],CO2:[340,184],NO:[50,320],NH3:[126,320],CH3OH:[264,320],CO:[340,320]},side:{CH4:"start",H2O:"end",AIR:"top",CO2:"top",H2:"under",NO:"under",NH3:"under",CH3OH:"under",CO:"under"},
  node:{gas:[140,112],water:[212,106],cell:[298,112],arc:[50,252],ammonia:[124,250],methanol:[266,250],plasma:[340,252]},
  good:{bread:[96,421],fuel:[294,421]},lamp:[356,86],key:[195,372],work:{hy:[253,148],ar:[87,292],am:[163,292],me:[227,292],pl:[303,292]},
  way:{gas:["M127 60C127 88 128 104 140 112S176 138 188 166","M250 34C206 38 168 64 148 94"],water:["M262 58C238 72 214 82 212 106S206 146 201 166"],cell:["M214 178C262 176 298 152 298 112S288 72 279 58"],
    arc:["M50 206V300"],ammonia:["M68 198C94 214 122 218 124 250V300","M176 198C154 214 126 218 124 250"],methanol:["M214 198C236 214 264 218 266 250V300","M322 198C296 214 268 218 266 250"],plasma:["M340 206V300"]},
  give:{arc:["M54 405C57 411 63 415 72 416","bread"],ammonia:["M126 389C125 399 120 405 112 408","bread"],methanol:["M264 389C265 399 270 405 278 408","fuel"],plasma:["M336 405C333 411 327 415 318 416","fuel"]}};
const FLAT={W:820,H:312,name:"flat",
  mol:{CH4:[70,66],H2O:[70,238],AIR:[410,42],H2:[292,152],CO2:[410,266],NO:[616,38],NH3:[616,114],CH3OH:[616,192],CO:[616,270]},side:{CH4:"under",H2O:"under",AIR:"start",CO2:"start",H2:"under",NO:"end",NH3:"end",CH3OH:"end",CO:"end"},
  node:{gas:[182,92],water:[178,170],cell:[212,244],arc:[520,38],ammonia:[520,114],methanol:[520,192],plasma:[520,270]},
  good:{bread:[764,72],fuel:[764,226]},lamp:[164,286],key:[262,34],work:{hy:[298,98],ar:[560,18],am:[560,86],me:[560,220],pl:[560,296]},
  way:{gas:["M96 66C136 66 160 78 182 92S240 130 262 142","M86 218C110 180 140 120 166 102"],water:["M96 230C130 206 150 180 178 170S232 158 260 154"],cell:["M282 178C272 214 246 240 212 244S140 246 98 242"],
    arc:["M438 40H590"],ammonia:["M426 58C450 100 480 114 520 114H590","M322 150C390 146 440 120 520 114"],methanol:["M322 158C390 164 440 186 520 192H590","M426 250C450 212 480 194 520 192"],plasma:["M438 268H590"]},
  give:{arc:["M717 42C728 45 737 50 744 57","bread"],ammonia:["M724 122C736 118 742 108 748 98","bread"],methanol:["M724 200C734 202 740 206 744 212","fuel"],plasma:["M724 280C738 278 748 270 754 256","fuel"]}};
const LABEL={CH4:["Naturgas","CH₄"],H2O:["Vand","H₂O"],AIR:["Luft","N₂ og O₂"],H2:["Brint","H₂"],CO2:["CO₂","kuldioxid"],NO:["NO","kvælstof­monooxid"],NH3:["NH₃",/*t*/"ammoniak"],CH3OH:["CH₃OH",/*t*/"methanol"],CO:["CO","kulilte"]};
// (a long name in one word, as in Danish, may break before its second part)
const soft=t=>t.replace(/(\S)(mono?oxid|dioxid)/,"$1\u00ad$2");
const FROM={H2:["water","gas"],NO:["arc"],NH3:["ammonia"],CH3OH:["methanol"],CO:["plasma"]},POWER={water:1,arc:1,plasma:1};
const mine=(S,id)=>S.plants.filter(p=>p.c===0&&R.KIND[p.k].mol&&M.uses(p.k,p.src).includes(id));
const holder=(S,q)=>{const p=q.patent;if(!p)return"";const a=p.c===0,w=p.with>=0?p.with:-1,n=c=>T.CO[S.co[c].style].name;
  return q.active?w>=0?a||w===0?`<span>Du deler patentet med ${$D(n(a?w:p.c).replace(/^The /,"the "))} indtil ${$D(p.to)}.</span>`:`<span>${$D(n(p.c))} og ${$D(n(w).replace(/^The /,"the "))} deler patentet indtil ${$D(p.to)}.</span>`:a?`<span>Du har patentet indtil ${$D(p.to)}.</span>`:`<span>${$D(n(p.c))} har patentet indtil ${$D(p.to)}.</span>`:`<span>Patentet er udløbet. Alle må bruge den bedste opskrift.</span>`};
function network(S){
  const F=innerHeight<=500&&innerWidth>innerHeight?FLAT:UP,N=M.net(S),of=Object.fromEntries(N.map(q=>[q.id,q])),next=(N.find(q=>!q.done&&q.year>=S.y)||{}).id,pos=([x,y])=>`left:${(100*x/F.W).toFixed(2)}%;top:${(100*y/F.H).toFixed(2)}%`,done=id=>of[id]&&of[id].done,has=k=>!FROM[k]||FROM[k].some(done);
  const line=(d,cls)=>`<path class="${cls}" d="${d}"/>`,ways=Object.keys(F.way).flatMap(id=>F.way[id].map(d=>done(id)?line(d,"glow")+line(d,"way"+(POWER[id]||id==="cell"?" pw":""))+line(d,"run"):line(d,"soon"))).join(""),gives=Object.keys(F.give).map(id=>line(F.give[id][0],done(id)?"way out":"soon")).join("");
  const mole=k=>`<span class="o1-l-k ${F.side[k]} ${has(k)?"":"dim"} ${k}" style="${pos(F.mol[k])}">${k==="AIR"?($D(mol("O2","a")+mol("N2","b"))):$D(mol(k))}<span class="o1-l-t"><b translate="no">${$D(LABEL[k][0])}</b><small>${$D(soft(LABEL[k][1]))}</small></span></span>`;
  const node=q=>{const best=Math.round(100*(q.know[0]||0)),p=q.patent,w=mine(S,q.id).length;return`<button type="button" class="o1-l-node ${q.done?"done":q.id===next?"next":"later"}" data-rx="${q.id}" style="${pos(F.node[q.id])};--v:${best}">${q.done?`<b>${$D(best)}</b>`:`<b class="y">${$D(q.year)}</b>`}${POWER[q.id]?`<span class="o1-l-bolt" aria-hidden="true">${$D(ic("power",13))}</span>`:""}${p?`<span class="o1-l-by${q.active?"":" over"}">${$D(emblem(S.co[p.c],14))}${p.with>=0?$D(emblem(S.co[p.with],14)):""}</span>`:""}<span class="vh">${q.done?`<span>${$D(REACTION[q.id])}. Dit bedste resultat er ${$D(best)} af 100.</span>${POWER[q.id]?" <span>Den kræver strøm.</span>":""} ${$D(holder(S,q))}${w?` <span>Dine fabrikker, der bruger den: ${$D(w)}.</span>`:""}`:`<span>${$D(REACTION[q.id])}. Dysten kommer i ${$D(q.year)}.</span>`}</span></button>`};
  const own={};for(const p of S.plants)if(p.c===0&&R.KIND[p.k].mol)(own[p.k]||=[]).push(p);
  const works=Object.keys(own).filter(k=>F.work[k]).map(k=>`<span class="o1-l-own" style="${pos(F.work[k])}" aria-hidden="true">${$D(workPic(variant(own[k][own[k].length-1])))}${own[k].length>1?`<small>${$D(own[k].length)}</small>`:""}</span>`).join("");
  const B=S.last&&S.last.mol,brings=k=>!!(B&&B.made[k][0]>0),good=(k,name,text)=>`<span class="o1-l-good ${k}${(k==="bread"?["arc","ammonia"]:["methanol","plasma"]).some(done)?"":" dim"}${brings(k)?" mine":""}" style="${pos(F.good[k])}">${$D(goodPic(k))}<span class="o1-l-t"><b>${$D(name)}</b><small>${$D(text)}</small></span></span>`;
  return`<div class="o1-l-net ${F.name}" style="--w:${F.W};--h:${F.H}"><div class="o1-l-heart" style="${pos(F.mol.H2)}" aria-hidden="true"></div><svg viewBox="0 0 ${F.W} ${F.H}" aria-hidden="true">${$D(gives)}${$D(ways)}</svg>${Object.keys(F.mol).map(mole).join("")}${$D(good("bread","Gødning","til markerne"))}${$D(good("fuel","Grønt brændstof","til skibe og fly"))}<span class="o1-l-lamp${done("cell")?"":" dim"}" style="${pos(F.lamp)}" aria-hidden="true">${$D(goodPic("power"))}</span>${$D(works)}${N.map(node).join("")}<span class="o1-l-key" style="${pos(F.key)}" aria-hidden="true"><span><i class="o1-l-bolt">${$D(ic("power",13))}</i><small>kræver strøm</small></span></span></div>`}

// ---------- the page of one reaction
const tale=id=>{const r=RX[id],[c,d]=X.count(id),h=Math.round(Math.abs(r.heat));return[id==="water"?TEXT.liquid(c,d):id==="cell"?TEXT.water(c,d):d<c?TEXT.fewer(c,d):d>c?TEXT.moreOf(c,d):TEXT.same(c,d),id==="water"?TEXT.power(h):id==="cell"?TEXT.energy(h):r.heat<0?TEXT.gives(h):TEXT.takes(h)]};
// (a formula in an equation has its small numbers; in sentences the site writes CO2)
const formula=k=>k==="CO2"?"CO₂":NAMES[k][0];
const equation=(id,open)=>{const side=l=>l.map(([k,n])=>`<span class="o1-l-e">${$D(mol(k))}<b>${open?`<em>${$D(n)}</em> `:""}<span translate="no">${$D(formula(k))}</span></b><small>${$D(soft(NAMES[k][1]))}</small></span>`).join('<i class="p" aria-hidden="true">+</i>'),[a,b]=RX[id].eq;return`<div class="o1-l-eq" dir="ltr" data-n="${a.length+b.length}">${$D(side(a))}<i class="to" aria-hidden="true"><svg viewBox="0 0 28 20" width="28" height="20" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h21M17 3l7 7-7 7"/></svg></i>${$D(side(b))}</div>`};
// does what nature allows differ from place to place on this map?
const moves=r=>{const l=r.can.flat().filter(v=>v>0);return Math.max(...l)>1.3*Math.min(...l)};
const LIVES={ar:["arc"],am:["ammonia","gas","water"],hy:["water","cell"],me:["methanol","water"],pl:["plasma"]};
const val=(a,v)=>a.unit==="H2O:CH4"?`${num(v,2)} : 1`:`${v.toLocaleString("en-US")} ${a.unit}`;
const links=l=>(l||[]).map(s=>Array.isArray(s)?s:[s.text||s.name,s.url]).map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${$D(n)}</a></li>`).join("");
export function reaction(S,id,{lab=false,now=false,chart=null,scale=null}={}){
  const w=RACE[id],r=RX[id],q=M.net(S).find(x=>x.id===id),log=S.mol.log&&S.mol.log[id],open=q.done||lab,[f1,f2]=tale(id),L=k=>r.eq[0].concat(r.eq[1]).some(x=>x[0]===k);
  if(!open)return`<div class="o1-l-page">${$D(equation(id,false))}<p class="o1-l-say">${$D(w.story)}</p>${now?"":`<p class="o1-s-tip">${$D(ic("clock",20))}<span>Dysten kommer i <b>${$D(q.year)}</b>. Så afstemmer du ligningen og leder efter det bedste sted.</span></p>`}${$D(worksOf(S,id))}</div>`;
  const facts=`<div class="o1-l-facts"><div><b>${$D(f1)}</b><small>${$D(w.hints[0])}</small></div><div><b>${$D(f2)}</b><small>${$D(w.hints[1])}</small></div></div>`;
  const real=(r.real||[]).length?`<h3 class="o1-s-h">Fabrikker, forsøg og udkast på dette kort</h3><ul class="o1-l-real">${r.real.map(f=>`<li><a href="${f.url}" target="_blank" rel="noopener"><b>${$D(f.name)}${$D(sep())}${$D(f.year)}</b><small><bdi>${$D(val(r.x,f.x))}</bdi>${$D(sep())}<bdi>${$D(val(r.y,f.y))}</bdi></small></a></li>`).join("")}</ul>`:"";
  if(!q.done)return`<div class="o1-l-page">${$D(equation(id,true))}${$D(facts)}${$D(real)}${$D(worksOf(S,id))}</div>`;
  const best=Math.round(100*(q.know[0]||0)),rec=M.recipe(S,0,id),t=log?log.trials[0].filter(x=>!x[3]):[],top=t.reduce((a,x)=>!a||x[2]>a[2]?x:a,null),first=t[0];
  const recipe=rec.from==="licence"?`<p>Du bruger opskriften fra ${$D(T.CO[S.co[rec.to].style].name.replace(/^The /,"the "))} indtil ${$D(q.patent.to)} og betaler ${$D(Math.round(100*rec.fee))}% af dit salg for den.</p>`:rec.from==="free"?"<p>Patentet er udløbet. Dine fabrikker bruger den bedste opskrift af alle fire.</p>":q.patent&&q.active&&(q.patent.c===0||q.patent.with===0)?`<p>Dine fabrikker bruger din egen opskrift. Andre, der bruger den, betaler dig indtil ${$D(q.patent.to)}.</p>`:"<p>Dine fabrikker bruger din egen opskrift.</p>";
  return`<div class="o1-l-page">${$D(equation(id,true))}${$D(facts)}
    <section class="o1-l-map">${chart&&moves(r)?`<div class="o1-seg" role="group" aria-label="Kortet viser"><button type="button" data-view="score" aria-pressed="true">Hvad der kom ud</button><button type="button" data-view="can" aria-pressed="false">Hvad naturen tillader</button></div>`:""}${chart?'<div class="o1-l-chart"></div>':$D(mini(id,log,{w:358,h:170}))}</section>
    ${top?`<div class="o1-l-best"><b>${$D(best)}</b><p>${first&&top!==first?`Dit bedste forsøg: ${$D(val(r.x,r.x.at[top[0]]))} og ${$D(val(r.y,r.y.at[top[1]]))}. Dit første fik ${$D(Math.round(first[2]))} af 100.`:`Dit bedste forsøg: ${$D(val(r.x,r.x.at[top[0]]))} og ${$D(val(r.y,r.y.at[top[1]]))}.`}</p></div>`:""}
    <div class="o1-l-teach"><h3>Hvad denne reaktion lærer os</h3><p>${$D(w.lesson[0])}</p><p>${$D(w.lesson[1])}</p>${(w.src||[]).length?`<ul class="o1-cl-links">${$D(links(w.src))}</ul>`:""}</div>
    <div class="o1-l-rec">${$D(ic("seal",22))}<div>${$D(recipe)}${q.active?`<small>${$D(holder(S,q))}</small>`:""}</div></div>
    ${scale&&(r.pub||[]).length?"<section class=\"o1-l-pub\"><h3 class=\"o1-s-h\">Virkelige tal</h3></section>":""}${$D(real)}${w.tale?`<div class="o1-l-tale"><p>${$D(w.tale)}</p>${(w.told||[]).length?`<ul class="o1-cl-links">${$D(links(w.told))}</ul>`:""}</div>`:""}
    ${$D(worksOf(S,id))}</div>`}
const worksOf=(S,id)=>{const l=Object.keys(LIVES).filter(k=>LIVES[k].includes(id));return`<h3 class="o1-s-h">Fabrikker, der bruger den</h3><div class="o1-list">${l.map(k=>{const own=mine(S,id).filter(p=>p.k===k),src=k==="am"&&id!=="ammonia"?id==="gas"?"gas":"water":"",pic=k==="am"?own.length?variant(own[own.length-1]):src==="gas"?"am-g":src==="water"?"am-w":"am":k;return`<${own.length?`button type="button" data-w="${$D(own[own.length-1].id)}"`:"div"} class="o1-card o1-l-wk"><span class="o1-pic">${$D(cardPic(pic))}</span><b>${$D(KINDS2[k].name)}${src?` <small>${$D(SOURCE[src].name)}</small>`:""}</b><small>${$D(KINDS2[k].line)}</small><span class="o1-val">${own.length?(own.length===1?"<small>én er din</small>":`<small>${$D(own.length)} er dine</small>`):(R.KIND[k].from>S.y?`<small>fra ${$D(R.KIND[k].from)}</small>`:"")}</span></${own.length?"button":"div"}>`}).join("")}</div>`};

// ---------- the book itself
const KEY="game-one-lab",count=S=>S.mol?[Object.keys(S.mol.log||{}).length||M.net(S).filter(q=>q.done).length,ideasOf(S).filter(q=>q.used).length].join("-")+"-"+S.seed:"";
export const fresh=S=>{try{return!!S.mol&&count(S)!==`0-0-${S.seed}`&&localStorage.getItem(KEY)!==count(S)}catch{return false}};
let shutLast=null;
export function openLab(P,id){shutLast&&shutLast();return new Promise(end=>{
  const S=P.S,over=sheet.id.startsWith("sc-"),opener=document.activeElement,from=id||"",fx=n=>{try{P.fx?P.fx(n):P.sound&&P.sound.fx(n)}catch{}};let at=id||"",last=at,idea=firstIdea(S),told=false,box=null,chart=null,scale=null,off=false;try{localStorage.setItem(KEY,count(S))}catch{}
  const wide=()=>innerWidth>=1000&&innerHeight>560,cur=()=>{if(at||!wide())return at;const l=M.net(S);return([...l].reverse().find(q=>q.done)||l[0]).id},shut=()=>{if(off)return;off=true;removeEventListener("resize",again);removeEventListener("keydown",esc,true);if(over&&box){const b=box;b.classList.remove("on");for(const x of b.parentNode.children)if(x.dataset.lab){x.inert=false;delete x.dataset.lab}setTimeout(()=>b.remove(),still()?0:220);opener&&opener.isConnected&&opener.focus({preventScroll:true})}end()};
  const close=()=>{fx("close");if(over)shut();else sheet.close()};
  // the frame: a sheet of the page, or a layer above the scene
  const frame=(title,sub,icon,body)=>{
    if(!over){box=sheet.open({id:"lab",title,sub,icon,body,size:"full",onclose:shut});box.classList.add("o1-lab");return box}
    const html=`<header class="o1-sh">${icon?`<span class="o1-si">${$D(icon)}</span>`:""}<div><h2 tabindex="-1" id="o1-lt">${$D(title)}</h2>${sub?`<p>${$D(sub)}</p>`:""}</div><button type="button" class="o1-i o1-x" data-x aria-label="Luk">${$D(ic("close",22))}</button></header><div class="o1-sb">${$D(body)}</div>`;
    if(!box){const root=document.getElementById("o1");box=el('<section class="o1-sheet o1-lab o1-lab-over" data-size="full" role="dialog" aria-modal="true" aria-labelledby="o1-lt"></section>');for(const x of root.children)if(!x.inert){x.inert=true;x.dataset.lab=1}root.append($Z($D(box)));box.innerHTML=$Z($D(html));void box.offsetHeight;box.classList.add("on")}else box.innerHTML=$Z($D(html));
    box.querySelector("[data-x]").addEventListener("click",close);box.querySelector("h2").focus({preventScroll:true});return box};
  const esc=e=>{if(over&&e.key==="Escape"){e.preventDefault();e.stopPropagation();close()}};
  const runs=q=>over&&!q.done&&q.year===S.y;                         // the book lies over this very contest
  const page=r=>{const q=M.net(S).find(x=>x.id===r);return reaction(S,r,{lab:over&&r===from,now:runs(q),chart,scale})},subOf=r=>{const q=M.net(S).find(x=>x.id===r);return q.done?`<span>${$D(RACE[r].when)}</span>`:runs(q)?"<span>Denne dyst er i gang nu</span>":`<span>Dysten kommer i ${$D(q.year)}</span>`};
  const ideas=()=>`<div class="o1-l-six"><h3 class="o1-s-h">Seks ideer, der vinder dyster</h3>${$D(stamps(S,idea))}<div class="o1-l-il" aria-live="polite">${$D(ideaLine(S,idea,told||wide()))}</div></div>`;
  const draw=()=>{const back=at&&!wide()?`<button type="button" class="o1-i o1-l-back" aria-label="Tilbage til oversigten">${$D(ic("next",22))}</button>`:ic("flask",26);
    const e=at&&!wide()?frame(RACE[at].title,subOf(at),back,page(at)):frame("Laboratoriebog","<span>Hver ring viser dit bedste resultat.</span>",back,wide()?`<div class="o1-l-two"><div>${$D(network(S))}</div><aside><div class="o1-l-side"><h2>${$D(RACE[cur()].title)}</h2><p class="o1-soft">${$D(subOf(cur()))}</p>${$D(page(cur()))}</div>${$D(ideas())}</aside></div>`:network(S)+ideas());
    const b=e.querySelector(".o1-sb");b.scrollTop=0;b.onclick=click;const k=e.querySelector(".o1-l-back");k&&k.addEventListener("click",v=>{v.stopPropagation();fx("tap");at="";draw();aim()});paint(e);
    map(e,"score");{const z=e.querySelector(".o1-l-pub"),r=cur();if(z)try{const f=scale(r,S.mol.log&&S.mol.log[r]||null);f?z.append($Z($D(f))):z.remove()}catch(x){console.warn("scale",x);z.remove()}}
    for(const n of e.querySelectorAll(".o1-l-node"))n.setAttribute("aria-pressed",n.dataset.rx===cur())};
  const map=(e,view)=>{const c=e.querySelector(".o1-l-chart"),r=cur(),log=S.mol.log&&S.mol.log[r];if(!c||!chart)return;try{c.replaceChildren(chart(r,log||null,{S,view}))}catch(x){console.warn("chart",x);c.innerHTML=$Z($D(mini(r,log,{w:358,h:170})));paint(e)}};
  // after a tap the focus goes where the new things are: to the title of a page, or back to the ring it came from
  const aim=()=>{const t=at&&!wide()?box.querySelector("h2"):box.querySelector(`[data-rx="${last}"]`);t&&t.focus({preventScroll:true})};
  const click=v=>{const z=v.target.closest("[data-view]");if(z){fx("tap");for(const b of box.querySelectorAll("[data-view]"))b.setAttribute("aria-pressed",b===z);return map(box,z.dataset.view)}
    const n=v.target.closest("[data-rx]"),i=v.target.closest("[data-i]"),w=v.target.closest("[data-w]");
    if(n){fx("tap");last=at=n.dataset.rx;draw();aim()}else if(i){fx("tap");idea=i.dataset.i;told=true;for(const b of box.querySelectorAll("[data-i]"))b.setAttribute("aria-pressed",b===i);const q=box.querySelector(".o1-l-il");q.innerHTML=$Z($D(ideaLine(S,idea)));q.scrollIntoView({block:"nearest",behavior:still()?"auto":"smooth"})}else if(w&&P.go&&!over){sheet.close();setTimeout(()=>P.go("work",+w.dataset.w),still()?0:60)}};
  let was=`${$D(innerWidth)}x${$D(innerHeight)}`;const again=()=>{const z=`${$D(innerWidth)}x${$D(innerHeight)}`;if(z!==was){was=z;draw()}};
  shutLast=shut;addEventListener("resize",again);addEventListener("keydown",esc,true);fx("open");draw();
  import("./race-view.js").then(x=>{if(!off&&(x.chart||x.scale)){chart=x.chart||null;scale=x.scale||null;if(cur())draw()}}).catch(()=>{})})}
/* made by a program from /assets/js/game/one/book-view.js, sha256 e9e891056ae43f75 */
