import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the first screen, the choice of the home region, what happens when a company is broke, and the end of a game with its charts.
import * as R from "./rules.js";
import * as G from "./game.js";
import {REGION,W as BW,H as BH,INSET} from "../../../../../assets/js/game/one/map.js";
import {emblem,ic,el,num,plus,pct,still} from "./kit.js";
import * as T from "./cards.js";
import {stage,go,choice,face,name,coin,picture,care,skipper,skippable} from "./scenes.js";
import {shares,account,xOf} from "./charts.js";

// the strength of the rivals that was chosen last; a first game has calm ones
const LAST="game-one-level",strength=()=>{try{const v=localStorage.getItem(LAST);return v===null?0:Math.max(0,Math.min(2,Math.round(+v)||0))}catch{return 0}},keep=v=>{try{localStorage.setItem(LAST,v)}catch{}return v};
const HOMES=[8,11,4,0],STYLE=["you","engineer","treasurer","forester"],seed=()=>1+Math.floor(Math.random()*1e6);
// the rivals live where they always live; if the player wants one of these regions, that rival moves to the player's usual one
const settle=r=>[r,...HOMES.slice(1).map(h=>h===r?HOMES[0]:h)];

// ---------- the first screen
export async function start(ctx){
  const old=ctx.saved,y=old&&(old.y||ctx.S&&ctx.S.y),snd=ctx.sound;snd&&snd.scene&&snd.scene("title");
  for(;;){
    const st=stage({...ctx,S:null},{id:"start",title:"Ét Danmark",sub:"",cls:"title",top:false,pic:el(picture("title-t",{w:1500,h:1950,wide:"title-w",cls:"tall",other:"title"})),
      body:`<p class="o1-s-lead">Fire energiselskaber deler ét land fra 1850 til 2050. Vind flest kongekroner, før CO2-kontoen er tom.</p><ul class="o1-s-foes">${["you","engineer","treasurer","forester"].map(s=>`<li>${$D(face(s))}<small>${$D(T.CO[s].short)}</small></li>`).join("")}</ul>`,
      foot:`${old?$D(go(y?`<span>Fortsæt i ${$D(y)}</span>`:"Fortsæt","resume")):""}<div class="o1-s-two even">${$D(go("Vælg område","choose","alt"))}${$D(go(old?"Nyt spil":"Spil","play",old?"alt":""))}</div>`});
    st.e.prepend(el(land([],-1,"o1-s-back")));const x=await st.press(false);
    if(x!=="choose"){await st.close();return x==="resume"?"resume":{homes:[...HOMES],seed:seed(),level:strength()}}
    await st.close();const c=await home(ctx,HOMES[0],ctx.pickRegion?ctx.board:null);if(c)return c}}
// Denmark as 13 shapes: a quiet picture behind the title, and the map on which the home region is chosen
const land=(marks,on,cls="",tap=false)=>`<svg class="o1-s-land ${cls}" viewBox="150 40 3750 3340" ${tap?"role=\"group\" aria-label=\"De 13 områder\"":'aria-hidden="true"'}><rect x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="60" class="in"/>${REGION.map((q,r)=>`<path d="${q.d}" class="${r===on?"on":""}"${tap?` data-r="${r}"`:""}/>`).join("")}${marks.map(([s,r])=>{const[x,y]=REGION[r].at;return`<g transform="translate(${x-95} ${y-95}) scale(7.9)"><circle cx="12" cy="12" r="15" fill="#081624"/><g style="color:var(--o1-${s})" fill="currentColor">${$D(emblem(s).replace(/<svg[^>]*>|<\/svg>/g,""))}</g></g>`}).join("")}</svg>`;
const LEVEL=[["Rolige","De tager ofte fejl, og CO2-kontoen er større."],["Solide","De planlægger godt."],["Stærke","De laver få fejl, og CO2-kontoen er mindre."]];
// what the region is like as a beginning; all of it comes from the numbers of the game (people, places for stations, neighbours)
const LIKE=["Flere mennesker end noget andet sted i 1850.","Meget vind, men området vokser langsomt.","En å driver en vandmølle dag og nat.","En å og fem naboområder, du kan brede dig til.","Vokser hurtigt og har plads til næsten alt.","Meget vind og senere et kabel til udlandet.","En å og fem naboområder, du kan brede dig til.","Ved grænsen. Senere et kabel til udlandet.","Midt i landet. Et godt sted at øve sig.","Lille, men i vækst, og København er tæt på.","To marker til vejrmøller og senere et kabel til udlandet.","Byen, der vokser mest. Alle vil have den.","En ø med få husstande, langt fra de andre områder."];
function about(r){
  const p=R.PLACES[r],a=R.people(r,1850),b=R.people(r,2050),n=(Math.round(a*1000)*1000).toLocaleString("en-US"),chip=(i,k,s)=>`<li>${$D(ic(i,18))}<b>${$D(k)}</b><small>${$D(s)}</small></li>`;
  return`<ul class="o1-s-has" aria-label="Plads til">${$D(chip("co",p.p,p.p===1?"stort værk":"store værker"))}${$D(chip("wm",p.f,p.f===1?"mark":"marker"))}${p.w?$D(chip("ww",p.w,"å")):""}${p.s?$D(chip("se",p.s,"hav")):""}</ul><p class="o1-soft">${$D(n)} indbyggere, og ${$D(num(b/a))} gange så mange i 2050.</p>`}
// with the board every tap on a region shows what it is like; without it a map of its own stands in the sheet
async function home(ctx,r,B){
  let level=strength(),open=true;
  const st=stage({...ctx,S:null},{id:"home",title:R.NAMES[r],sub:LIKE[r],size:B?"half":"full",top:false,open:!!B,cls:B?"home board":"home",
    body:`${B?"":'<div class="o1-s-map"></div>'}<div class="o1-s-about" aria-live="polite"></div><div class="o1-s-hl"><h3 class="o1-s-h">Hvor stærke er de andre?</h3><small class="o1-s-lv"></small></div><div class="o1-seg" role="group" aria-label="Hvor stærke er de andre?">${LEVEL.map(([n],i)=>`<button type="button" data-l="${i}" aria-pressed="${i===level}">${$D(n)}</button>`).join("")}</div>`,
    foot:`<div class="o1-s-two">${$D(go("Tilbage","back","alt"))}${$D(go("Begynd","play"))}</div>`});
  const rivals=()=>{const h=settle(r);return[["engineer",h[1]],["treasurer",h[2]],["forester",h[3]],["you",h[0]]]},choose=n=>{r=n;st.snd("tap");show()};
  const show=()=>{const m=st.q(".o1-s-map");if(m){m.innerHTML=$Z($D(land(rivals(),r,"",true)));for(const p of m.querySelectorAll("[data-r]")){const n=+p.dataset.r;p.setAttribute("tabindex","0");p.setAttribute("role","button");p.setAttribute("aria-label",$Z($D(R.NAMES[n])));p.setAttribute("aria-pressed",n===r);const f=()=>{choose(n);st.q(`[data-r="${n}"]`).focus({preventScroll:true})};p.addEventListener("click",f);p.addEventListener("keydown",v=>{if(v.key==="Enter"||v.key===" "){v.preventDefault();f()}})}}
    if(B){const S=G.begin({seed:7,homes:settle(r),level:1});S.last=R.year(R.copy(S),true).last;B.set&&B.set(S,{quiet:true});B.mark&&B.mark({regions:R.NAMES.map((_,q)=>({r:q,text:q===r?"Du":""})),lines:[]})}
    st.title(R.NAMES[r],LIKE[r]);const f=HOMES.indexOf(r);st.q(".o1-s-about").innerHTML=$Z(about(r)+(f>0?`<p class="o1-soft">${$D(T.CO[STYLE[f]].name)} begynder i stedet i ${$D(R.NAMES[HOMES[0]])}.</p>`:""));st.q(".o1-s-lv").textContent=$Z($D(LEVEL[level][1]))};
  show();let hint=null;if(B){const z=st.e.parentElement,b=z.querySelector(".o1-board");hint=el("<p class=\"o1-s-hint\">Tryk på det område, hvor du vil begynde.</p>");z.append($Z($D(hint)));z.classList.add("pick");hint.style.top=Math.max(8,b?b.getBoundingClientRect().top-z.getBoundingClientRect().top-hint.offsetHeight-4:8)+"px";B.go&&B.go(null,st.view());(async()=>{while(open){const n=await ctx.pickRegion();if(open&&Number.isInteger(n)&&n>=0&&n<R.NR&&n!==r)choose(n)}})()}
  for(const b of st.e.querySelectorAll("[data-l]"))b.addEventListener("click",()=>{level=+b.dataset.l;for(const x of st.e.querySelectorAll("[data-l]"))x.setAttribute("aria-pressed",x===b);st.snd("tap");st.q(".o1-s-lv").textContent=$Z($D(LEVEL[level][1]))});
  const x=await st.press(false);open=false;if(hint){hint.parentElement.classList.remove("pick");hint.remove()}if(B){B.mark&&B.mark(null);B.go&&B.go(null)}await st.close();return x==="back"?null:{homes:settle(r),seed:seed(),level:keep(level)}}

// ---------- broke: what happened, what cost the most, how it goes on
const COST={fuel:["fuel","Brændsel"],bought:["power","Strøm fra markedet"],hire:["shield","Lejet strøm"],keep:["work","Vedligehold af værkerne"],lines:["mast","Ledninger"],interest:["money","Renter"]};
export async function broke(ctx){
  const S=ctx.S,n=(S.news.find(x=>x[0]==="broke"&&x[1].c===0)||[0,{n:0}])[1].n,a=S.last&&S.last.acc[0]||{},l=Object.keys(COST).map(k=>[k,-(a[k]||0)]).filter(x=>x[1]>0).sort((p,q)=>q[1]-p[1]).slice(0,3),top=l.length?l[0][1]:1,ICONS={fuel:"heat",bought:"power",hire:"shield",keep:"crew",lines:"mast",interest:"money"};
  const st=stage(ctx,{id:"broke",title:"Dit selskab er gået konkurs",sub:"Du skyldte mere end to års udgifter.",pic:"",cls:"broke",
    body:`<div class="o1-s-say bad"><p>${n===0?"Halvdelen af dine husstande forlod dig.":(n===1?"Rådet solgte et af dine værker, og halvdelen af dine husstande forlod dig.":`Rådet solgte ${$D(n)} af dine værker, og halvdelen af dine husstande forlod dig.`)}</p><p class="o1-soft">Du begynder igen uden gæld.</p></div>${l.length?`<h3 class="o1-s-h">Det kostede dig mest sidste år</h3><ul class="o1-s-costs">${l.map(([k,v])=>`<li>${$D(ic(ICONS[k],22))}<b>${$D(COST[k][1])}</b><span class="o1-meter"><i style="width:${Math.max(3,100*v/top)}%"></i></span><span class="o1-num">${$D(num(v))}</span></li>`).join("")}</ul>`:""}<h3 class="o1-s-h">Det hjælper nu</h3><ul class="o1-s-tips"><li>${$D(ic("clock",22))}<p>Giv én ordre ad gangen, indtil dine penge er over nul.</p></li><li>${$D(ic("tag",22))}<p>Ét pristrin op giver penge. Dine husstande vil brokke sig lidt.</p></li><li>${$D(ic("co",22))}<p>Et lille selskab betaler det halve for et nyt værk.</p></li></ul>`,foot:go("Begynd igen")});
  st.snd("lost");await st.press();await st.close()}

// ---------- the end
const span=(S,a,b)=>{const p=S.hist.find(x=>x[0]===a),q=S.hist.find(x=>x[0]===b);return p&&q?q[5]-p[5]:0};
function reasons(S,how){                                           // what decided the game: at most three sentences, all made from the numbers of this game
  const l=[],h=S.hist||[],t=G.table(S),win=t[0].c,all=[0,1,2,3].map(c=>S.co[c].crowns),count=(c,k)=>all[c].filter(x=>x[1]===k).length,late=S.y>=2050?[0,1,2,3].map(c=>R.sum(all[c].filter(x=>x[0]===2050).map(x=>x[2]))):[0,0,0,0],before=t.map(x=>({c:x.c,p:x.points-late[x.c]})).sort((a,b)=>b.p-a.p);
  if(how==="lost"){
    const g=[[1850,1890],[1890,1930],[1930,1970],[1970,2010],[2010,2050]].map(([a,b],i)=>{const f=h.filter(x=>x[0]>=a&&x[0]<=b);return[f.length>1?f[f.length-1][5]-(i?f[0][5]:0):0,a,Math.min(b,S.y)]}).sort((a,b)=>b[0]-a[0])[0];
    if(g&&g[0]>0)l.push(`<p>Det meste blev udledt mellem ${$D(g[1])} og ${$D(g[2])}: ${$D(num(g[0],3))} mio. ton.</p>`);
    const p=S.done.co2,q=S.done.coal;l.push(!p||!p[1]?"<p>Rådet satte aldrig en pris på CO2.</p>":"<p>Prisen på CO2 kom for sent eller var for lav.</p>");if(q&&!q[1])l.push("<p>Rådet stemte for at fortsætte med kul.</p>");
    const k=S.plants.filter(x=>R.KIND[x.k].fuel==="coal").length;if(k)l.push(k===1?"<p>Ét kulkraftværk kørte stadig til sidst.</p>":`<p>${$D(k)} kulkraftværker kørte stadig til sidst.</p>`);return l.slice(0,3)}
  const w=win===0;
  if(before[0].c!==win&&late[win])l.push(w?`<p>${$D(name(S,before[0].c))} førte indtil den sidste uge. Den gav dig ${$D(late[0])} point.</p>`:before[0].c===0?`<p>Du førte indtil den sidste uge. Den gav ${$D(late[win])} point til en anden.</p>`:`<p>${$D(name(S,win))} var bagud indtil den sidste uge, som gav ${$D(late[win])} point.</p>`);
  else{const k=["big","safe","cheap","clean"].map(k=>[count(win,k),k]).sort((a,b)=>b[0]-a[0])[0];if(k[0]>1)l.push(w?{big:`<p>Du var størst ${$D(k[0])} gange.</p>`,safe:`<p>Du var sikrest ${$D(k[0])} gange.</p>`,cheap:`<p>Du var billigst ${$D(k[0])} gange.</p>`,clean:`<p>Du var renest ${$D(k[0])} gange.</p>`}[k[1]]:{big:`<p>${$D(name(S,win))} var størst ${$D(k[0])} gange.</p>`,safe:`<p>${$D(name(S,win))} var sikrest ${$D(k[0])} gange.</p>`,cheap:`<p>${$D(name(S,win))} var billigst ${$D(k[0])} gange.</p>`,clean:`<p>${$D(name(S,win))} var renest ${$D(k[0])} gange.</p>`}[k[1]])}
  if(h.length){const top=h.reduce((a,b)=>b[1]>a[1]?b:a),end=100*R.homesOf(S,0);const mis=["big","safe","cheap","clean"].filter(k=>!count(0,k));
    if(!w&&mis.length&&mis.length<4){const k=mis[0];l.push({big:"<p>Du var aldrig det største selskab.</p>",safe:"<p>Du vandt aldrig kongekronen for den sikreste strøm.</p>",cheap:"<p>Du vandt aldrig kongekronen for den laveste pris.</p>",clean:"<p>Du vandt aldrig kongekronen for den reneste luft.</p>"}[k])}
    l.push(top[1]/10-end>3?`<p>I ${$D(top[0])} forsynede du ${$D(Math.round(top[1]/10))}% af alle husstande, til sidst ${$D(Math.round(end))}%.</p>`:`<p>Til sidst forsyner du ${$D(Math.round(end))}% af alle husstande, så mange som i dine bedste år.</p>`)}
  const coal=S.done.coal,left=R.limit(S)-S.used;l.push(coal&&coal[1]&&left<500?`<p>Loven fra ${$D(coal[0])} mod kul reddede CO2-kontoen.</p>`:`<p>Der er ${$D(num(left,3))} mio. ton tilbage på CO2-kontoen.</p>`);return l.slice(0,3)}
export async function end(ctx,how){
  const S=ctx.S,t=G.table(S),lost=how==="lost",win=t[0].c,place=t.findIndex(x=>x.c===0),E=T.END||{},styles=S.co.map(o=>o.style),h=[...(S.hist||[]).filter(x=>x[0]<S.y),G.row(S)];ctx.sound&&ctx.sound.end&&ctx.sound.end(!lost&&win===0);
  const title=lost?E.lost&&E.lost.title||"CO2-kontoen er tom":win===0?E.first&&E.first.title||"Du vinder":`${$D(name(S,win))} vinder`,sub=lost?`I ${$D(S.y)} taber alle fire selskaber.`:win===0?E.first&&E.first.text||"200 år, og ingen gjorde det bedre.":place===3?E.last&&E.last.text||"Du er nummer fire af fire.":place===2?E.third&&E.third.text||"Du er nummer tre af fire.":E.second&&E.second.text||"Du er nummer to af fire.";
  const crowns=c=>{const n={};for(const[,k]of S.co[c].crowns)n[k]=(n[k]||0)+1;const I={big:"hm",safe:"shield",cheap:"tag",clean:"leaf"};return Object.keys(I).filter(k=>n[k]).map(k=>`<span>${$D(ic(I[k],16))}${$D(n[k])}</span>`).join("")||"<span>ingen kongekrone</span>"};
  const row=(x,i)=>`<li class="o1-s-fin${x.c===0?" me":""}" data-i="${i}"><b class="o1-s-pl">${lost?"":($D(i+1))}</b>${$D(face(S.co[x.c]))}<div><b>${$D(T.CO[S.co[x.c].style].name)}</b><small class="o1-s-cr">${$D(crowns(x.c))}</small></div><span class="o1-s-hm"><b>${$D(pct(x.homes))}</b><small>husstande</small></span><span class="o1-s-pt"><b>${$D(x.points)}</b><small>${x.points===1?"point":"point"}</small></span></li>`;
  const st=stage(ctx,{id:"end",title,sub,pic:lost?"lost":"won",cls:"end "+(lost?"lost":"won"),top:false,
    body:`<ol class="o1-s-table">${t.map(row).join("")}</ol><div class="o1-s-more"><h3 class="o1-s-h">Det afgjorde spillet</h3><div class="o1-s-why">${reasons(S,how).join("")}</div>${h.length>2?`<h3 class="o1-s-h">Husstandene gennem 200 år</h3><div class="o1-s-chart a"></div><h3 class="o1-s-h">CO2-kontoen <small>grænse ${$D(num(R.limit(S),4))} mio. ton</small></h3><div class="o1-s-chart b"></div><div class="o1-s-read" aria-hidden="true"></div><div class="o1-s-slide y"><input type="range" min="0" max="${h.length-1}" value="${h.length-1}" step="1" aria-label="År"></div><details class="o1-s-tab"><summary>Tallene som tabel</summary><div><table><thead><tr><th scope="col">År</th>${styles.map(s=>`<th scope="col">${$D(T.CO[s].short)}</th>`).join("")}<th scope="col">CO2</th></tr></thead><tbody>${h.filter((r,i)=>i%4===1||i===h.length-1).map(r=>`<tr><th scope="row">${$D(r[0])}</th>${[1,2,3,4].map(i=>`<td>${$D(Math.round(r[i]/10))}%</td>`).join("")}<td>${$D(num(r[5],3))}</td></tr>`).join("")}</tbody></table></div></details>`:""}<button type="button" class="o1-b quiet" data-to="look">Se på brættet</button></div>`,
    foot:skipper});skippable(st);
  const paint=()=>{const w=Math.min(620,st.body.clientWidth-parseFloat(getComputedStyle(st.body).paddingLeft)*2);if(h.length<3||w<50)return;st.q(".o1-s-chart.a").innerHTML=$Z($D(shares(h,styles,{w,h:170})));st.q(".o1-s-chart.b").innerHTML=$Z($D(account(h,R.limit(S),{w,h:112})));const r=st.q('input[type="range"]'),read=()=>{const q=h[+r.value],x=xOf(h,q[0],w);for(const u of st.e.querySelectorAll(".o1-s-chart .cu")){u.setAttribute("x1",x);u.setAttribute("x2",x)}r.style.setProperty("--v",100*r.value/(h.length-1)+"%");st.q(".o1-s-read").innerHTML=$Z(`<b>${$D(q[0])}</b>${styles.map((s,c)=>`<span>${$D(emblem(s,14))}${$D(Math.round(q[1+c]/10))}%</span>`).join("")}<span>${$D(ic("co2",18))}${$D(num(q[5],3))}</span>`);r.setAttribute("aria-valuetext",$Z(`${$D(q[0])}: du ${$D(Math.round(q[1]/10))}% af alle husstande, CO2 indtil nu ${$D(num(q[5],3))} mio. ton`))};r.oninput=read;read();
    for(const u of st.e.querySelectorAll(".o1-s-chart svg")){const f=v=>{const b=u.getBoundingClientRect();r.value=Math.round(Math.max(0,Math.min(1,(v.clientX-b.left)/(b.width-34)))*(h.length-1));read()};u.addEventListener("pointerdown",f);u.addEventListener("pointermove",v=>{if(v.pointerType==="mouse"||v.buttons)f(v)})}};
  paint();addEventListener("resize",paint);
  // the table fills from the fourth to the first
  const more=st.q(".o1-s-more"),rows=[...st.e.querySelectorAll(".o1-s-fin")];st.e.classList.add("wait");more.hidden=true;
  if(lost){st.snd("lost");await st.wait(900);rows.forEach(r=>r.classList.add("on"))}else for(let i=3;i>=0;i--){await st.wait(i===0?1300:650);rows[i].classList.add("on");st.snd(i?"vote":t[0].c===0?"won":"crown",{pitch:(3-i)*2})}
  await st.wait(500);st.e.classList.remove("wait");more.hidden=false;st.set(undefined,`<div class="o1-s-two">${$D(go("Andet område","new","alt"))}${$D(go("Spil igen","again"))}</div>`);paint();st.say(`${title}. ${sub}`);st.calm();const x=await st.press();removeEventListener("resize",paint);await st.close();return x}
/* made by a program from /assets/js/game/one/end-view.js, sha256 01928376f3a660fc */
