// One Denmark, level 2: what the end of a game has more than in level 1: the three kinds of crowns, sentences made from patents, goods and stores, the lab book of the player, and the chart of what was made. end-view.js builds the page and asks here.
import * as R from "./rules.js";
import * as G from "./game.js";
import * as M from "./mol.js";
import {emblem,ic,num,pct,still} from "./kit.js";
import * as T from "./cards.js";
import {IDEAS,REACTION} from "./cards-mol.js";
import {name} from "./scenes.js";
import {goodPic,mol,mini,ideasOf,stamps,ideaLine,openLab,paint} from "./book-view.js";
import {xOf} from "./charts.js";
import {kept} from "./week-mol.js";
const KEYS=["energy","tech","goods"],ALL=[0,1,2,3],best=(l,not)=>l.map((v,c)=>[v,c]).filter(x=>x[1]!==not).sort((a,b)=>b[0]-a[0])[0];

// ---------- title and crowns
export const words=(place,win)=>win===0?["You lit up Denmark","After 160 years no company is ahead of you, and the CO2 account held."]:[null,place===3?"Three companies are ahead of you this time.":place===2?"Two companies are ahead of you.":"Only one company is ahead of you."];
export const crowns=(S,c)=>KEYS.map(k=>[k,S.co[c].crowns.filter(x=>x[1]===k).length]).filter(x=>x[1]).map(([k,n])=>`<span class="o1-e-cr">${goodPic(k)}<span class="vh">${k==="energy"?"Crowns for energy":k==="tech"?"Crowns for technology":"Crowns for prosperity"}</span>${n}</span>`).join("")||"<span>no crown</span>";

// ---------- what decided the game: at most three points, all made from the numbers of this game
// (whole sentences for none, one and more: a word that is put in could not be translated)
const patents=(n,a,all,b)=>a+b>all?`<p>${n} held ${a} of the ${all} patents, and you held ${b}. Some of them were shared.</p>`:b===0?`<p>${n} held ${a} of the ${all} patents, and you held none.</p>`:b===1?`<p>${n} held ${a} of the ${all} patents, and you held one.</p>`:`<p>${n} held ${a} of the ${all} patents, and you held ${b}.</p>`;
const won=(n,a,all,b)=>b===0?`<p>${n} won ${a} of the ${all} crowns, and you won none.</p>`:b===1?`<p>${n} won ${a} of the ${all} crowns, and you won one.</p>`:`<p>${n} won ${a} of the ${all} crowns, and you won ${b}.</p>`;
function facts(S,win){                                             // [how much it counts, sentence]: the winner beside the best of the others, or beside the player
  const w=win===0,B=S.last&&S.last.mol,l=[],n=name(S,win),P=M.net(S).filter(x=>x.patent),held=ALL.map(c=>P.filter(x=>x.patent.c===c||x.patent.with===c).length),home=ALL.map(c=>R.homesOf(S,c));
  {const a=held[win],b=w?best(held,0)[0]:held[0];if(a>b&&a>1)l.push([(a-b)/P.length+.1,w?a===P.length?`<p>You held all ${a} patents.</p>`:`<p>You held ${a} of the ${P.length} patents.</p>`:patents(n,a,P.length,b)])}
  if(B)for(const g of ["bread","fuel"]){const p=ALL.map(c=>B.home[g][c]/B.need[g]),a=p[win],b=w?best(p,0)[0]:p[0];if(a>.08&&a-b>.03)l.push([(a-b)*(g==="fuel"?2:1)+.05,g==="bread"?w?`<p>At the end your works make ${pct(a)} of the fertiliser that Denmark needs.</p>`:b<.005?`<p>${n} makes ${pct(a)} of the fertiliser that Denmark needs, and you make none.</p>`:`<p>${n} makes ${pct(a)} of the fertiliser that Denmark needs, and you make ${pct(b)}.</p>`:w?`<p>At the end your works make ${pct(a)} of the fuel for Denmark's ships and planes.</p>`:b<.005?`<p>${n} makes ${pct(a)} of the fuel for Denmark's ships and planes, and you make none.</p>`:`<p>${n} makes ${pct(a)} of the fuel for Denmark's ships and planes, and you make ${pct(b)}.</p>`])}
  if(kept.seed===S.seed&&kept.y===S.y&&kept.hours>=.5)l.push([.2+kept.hours/20,kept.hours<1?`<p>Without your hydrogen stores each of your homes would have been dark for ${Math.round(kept.hours*60)} minutes in the last week.</p>`:num(kept.hours)==="1"?`<p>Without your hydrogen stores each of your homes would have been dark for one hour in the last week.</p>`:`<p>Without your hydrogen stores each of your homes would have been dark for ${num(kept.hours)} hours in the last week.</p>`]);
  {const a=home[win],b=w?best(home,0)[0]:home[0];if(a-b>.015)l.push([a-b,w?`<p>At the end you serve ${pct(a)} of all homes.</p>`:`<p>${n} serves ${pct(a)} of all homes, and you serve ${pct(b)}.</p>`])}
  return l.sort((a,b)=>b[0]-a[0]).map(x=>x[1])}
export function reasons(S,how,old){
  if(how==="lost"){                                                // as in level 1, and one line about works that run on coke or gas if they had a part in it
    const l=old(S,how),B=S.last&&S.last.mol,all=S.last?R.sum(S.last.acc.map(a=>a.co2||0)):0,of=k=>B?R.sum(Object.values(B.works).filter(x=>x.src===k).map(x=>x.co2||0)):0,c=of("coke"),g=of("gas");
    if(all>0&&(c+g)/all>.03)l.splice(1,0,c>g?`<p>Works that run on coke gave off ${num(c)} million tonnes of CO2 in the last year.</p>`:`<p>Works that run on natural gas gave off ${num(g)} million tonnes of CO2 in the last year.</p>`);return l.slice(0,4)}
  const t=G.table(S),win=t[0].c,w=win===0,all=ALL.map(c=>S.co[c].crowns),late=ALL.map(c=>R.sum(all[c].filter(x=>x[0]===R.Y1).map(x=>x[2]))),before=t.map(x=>({c:x.c,p:x.points-late[x.c]})).sort((a,b)=>b.p-a.p),n=all[win].length,sum=R.sum(all.map(x=>x.length)),l=[],same=t.filter(x=>x.points===t[0].points).length;
  if(same>1)l.push(same===2?`<p>Two companies have ${t[0].points} points each. The one with more homes wins.</p>`:same===3?`<p>Three companies have ${t[0].points} points each. The one with the most homes wins.</p>`:`<p>All four companies have ${t[0].points} points each. The one with the most homes wins.</p>`);
  else if(before[0].c!==win&&late[win])l.push(w?`<p>${name(S,before[0].c)} led until the last week. It gave you ${late[0]} points.</p>`:before[0].c===0?`<p>You led until the last week. It gave ${late[win]} points to somebody else.</p>`:`<p>${name(S,win)} was behind until the last week, which gave ${late[win]} points.</p>`);
  else{const[[m,k],[m2]]=KEYS.map(k=>[all[win].filter(x=>x[1]===k).length,k]).sort((a,b)=>b[0]-a[0]);
    l.push(m<2||m===m2?w?`<p>You won ${n} of the ${sum} crowns.</p>`:won(name(S,win),n,sum,all[0].length):w?{energy:`<p>You won ${n} of the ${sum} crowns, ${m} of them for energy.</p>`,tech:`<p>You won ${n} of the ${sum} crowns, ${m} of them for technology.</p>`,goods:`<p>You won ${n} of the ${sum} crowns, ${m} of them for prosperity.</p>`}[k]:{energy:`<p>${name(S,win)} won ${n} of the ${sum} crowns, ${m} of them for energy.</p>`,tech:`<p>${name(S,win)} won ${n} of the ${sum} crowns, ${m} of them for technology.</p>`,goods:`<p>${name(S,win)} won ${n} of the ${sum} crowns, ${m} of them for prosperity.</p>`}[k])}
  l.push(...facts(S,win).slice(0,2));if(l.length<3)l.push(`<p>${num(R.limit(S)-S.used,3)} million tonnes are left in the CO2 account.</p>`);return l.slice(0,3)}

// ---------- your lab book: the lit maps with the own path, how many of the six ideas the player can explain, the others to look at again
export function lab(S){
  const N=M.net(S).filter(q=>q.done),I=ideasOf(S),known=I.filter(q=>(q.used||q.kept)&&!q.wrong),rest=I.filter(q=>!known.includes(q)),n=known.length;
  const map=q=>{const v=Math.round(100*(q.know[0]||0)),p=q.patent;return`<li><button type="button" class="o1-e-map" data-lab="${q.id}">${mini(q.id,S.mol.log&&S.mol.log[q.id],{w:114,h:70})}<b class="o1-e-v">${v}</b>${p?`<span class="o1-e-by">${emblem(S.co[p.c],14)}${p.with>=0?emblem(S.co[p.with],14):""}<span class="vh">${p.with>=0?`<span>The patent went to ${p.c===0?"you":T.CO[S.co[p.c].style].name.replace(/^The /,"the ")} and ${p.with===0?"you":T.CO[S.co[p.with].style].name.replace(/^The /,"the ")}.</span>`:`<span>The patent went to ${p.c===0?"you":T.CO[S.co[p.c].style].name.replace(/^The /,"the ")}.</span>`}</span></span>`:""}<small>${REACTION[q.id]}</small></button></li>`};
  return`<h3 class="o1-s-h">Your lab book</h3>${N.length?`<ul class="o1-e-maps">${N.map(map).join("")}<li class="all"><button type="button" class="o1-e-net" data-lab="">${mol("H2O")}${mol("H2")}${mol("NH3")}<b>See how they are joined</b></button></li></ul>`:""}
    <div class="o1-e-ideas"><p><b>${n===6?"You can explain all six ideas.":n===0?"You cannot explain any of the six ideas yet.":n===1?"You can explain one of the six ideas.":`You can explain ${n} of the 6 ideas.`}</b></p>${stamps(S,"")}
    ${rest.length?`<h4>Look again</h4><ul>${rest.map(q=>{const w=IDEAS.find(x=>x.id===q.id);return`<li><b>${w.name}</b><span>${w.line}</span>${rest.length<3?`<span>${w.more}</span>`:""}</li>`}).join("")}</ul>`:""}</div>`}
export function wire(ctx,st){paint(st.e);const tab=st.q(".o1-s-tab>div");if(tab){tab.tabIndex=0;tab.setAttribute("role","region");tab.setAttribute("aria-label","The numbers as a table")}const go=id=>openLab(ctx,id);
  for(const b of st.e.querySelectorAll("[data-lab]"))b.addEventListener("click",()=>{st.snd("tap");go(b.dataset.lab)});
  const marks=[...st.e.querySelectorAll(".o1-l-stamp")];for(const b of marks)b.addEventListener("click",()=>{st.snd("tap");const on=b.getAttribute("aria-pressed")==="true";for(const x of marks)x.setAttribute("aria-pressed",x===b&&!on);let l=st.q(".o1-e-one");if(!l){l=document.createElement("div");l.className="o1-e-one";l.setAttribute("aria-live","polite");b.parentNode.after(l)}l.innerHTML=on?"":ideaLine(ctx.S,b.dataset.i);if(!on)l.scrollIntoView({block:"nearest",behavior:still()?"auto":"smooth"})})}

// ---------- what was made in Denmark through the years: fertiliser and fuel in parts of what the country needs, on the same years as the homes
export function goods(h,{w=358,h:H0=124}={}){
  const R0=34,W0=w-R0,H=H0-18,f=v=>Math.round(v*10)/10,X=y=>xOf(h,y,w),Y=v=>f(H-Math.min(1000,v)/1000*(H-6)),n=h.length-1,line=k=>h.map((r,i)=>`${i?"L":"M"}${X(r[0])} ${Y(r[k]||0)}`).join(""),area=k=>`${line(k)}L${X(h[n][0])} ${H}L0 ${H}Z`,years=[1900,1950,2000,2050].filter(y=>y<=h[n][0]+1);
  const near=Math.abs((h[n][10]||0)-(h[n][11]||0))<260,at=(k,up)=>Math.max(13,Math.min(H-11,Y(h[n][k]||0)+(near?up:0)));
  return`<svg class="o1-e-gd" viewBox="0 0 ${w} ${H0}" width="${w}" height="${H0}" aria-hidden="true"><line x1="0" x2="${W0}" y1="${Y(1000)}" y2="${Y(1000)}" class="top"/><path class="ab" d="${area(10)}"/><path class="af" d="${area(11)}"/><path class="lb" d="${line(10)}"/><path class="lf" d="${line(11)}"/><line x1="0" x2="${W0}" y1="${H}" y2="${H}" class="ax"/><g class="tx"><text x="3" y="${Y(1000)+14}">100%</text>${years.map(y=>`<text x="${X(y)}" y="${H0-3}" text-anchor="${y>=h[n][0]-2?"end":"middle"}">${y}</text>`).join("")}</g><line class="cu" x1="${W0}" x2="${W0}" y1="0" y2="${H}"/><circle class="db" cx="${X(h[n][0])}" cy="${Y(h[n][10]||0)}" r="4"/><circle class="df" cx="${X(h[n][0])}" cy="${Y(h[n][11]||0)}" r="4"/></svg><span class="o1-e-tag" style="top:${at(10,(h[n][10]||0)>=(h[n][11]||0)?-10:14)}px">${goodPic("bread")}</span><span class="o1-e-tag" style="top:${at(11,(h[n][10]||0)>=(h[n][11]||0)?14:-10)}px">${goodPic("fuel")}</span>`}
export const readGoods=(q,co2)=>`<i class="o1-e-br"></i>${co2}<span>${goodPic("bread")}${Math.round((q[10]||0)/10)}%</span><span>${goodPic("fuel")}${Math.round((q[11]||0)/10)}%</span>`;
export const sayGoods=q=>`, fertiliser made here ${Math.round((q[10]||0)/10)}%, fuel ${Math.round((q[11]||0)/10)}%`;

// ---------- broke: what works cost, and one hint
export const COST2={raw:["heat","Coke, gas and CO2 for works"],run:["power","Power for works"],fee:["seal","Recipes of the others"]};
export const worksTip=S=>{const a=S.last&&S.last.acc[0]||{},own=S.plants.filter(p=>p.c===0&&R.KIND[p.k].good),run=-(a.raw||0)-(a.run||0);if(!own.length||run<=(a.goods||0)*.9)return"";
  return own.some(p=>p.src==="coke")&&S.law&&S.law.co2>0?`<li>${ic("flask",22)}<p>Works that run on coke also pay for their CO2. Change where their hydrogen comes from.</p></li>`:`<li>${ic("flask",22)}<p>A works that loses money can be closed. Its yard is free again.</p></li>`};
