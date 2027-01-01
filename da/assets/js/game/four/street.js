import{$D,$P,$Z}from"../../i18n.js";// The main game: down in the streets. The camera goes to the people, the stations and the building sites of one town after the other, from above or at the height of the eyes. Each person in the street carries the sign of the
// company of their home, as many of each as there are homes, and who is tapped says why. What they say follows from the rule by which the homes choose (likes in live.js); the persons themselves are invented.
// Nothing here changes the game, and its clock stands still meanwhile. Only the 3D map has streets. This module arrives with the first look at them.
import {cameraPose} from "../../../../../assets/js/game/site-visit.js";
import {esc,pct} from "../fmt.js";
import {ic} from "../icons.js";
import {A,KINDS} from "../engine.js";
import {token,pic,strip,sized} from "./hud.js";
import {more,entryOf} from "./explain.js";
import {RULE,WHO} from "../../../../../assets/js/game/four/rules.js";
import * as V from "./advice.js";
import * as Y from "./say.js";
const CO=[0,1,2,3],ALL=[...Array(A).keys()],LOT=["homes","services","parks"],MIN=.07;
// ---------- which company a home has: each person gets a number once, and the homes of the town stand one after the other on a line from 0 to 1. Numbers that lie evenly on it (n times the golden ratio) give each company its part
export function createHomes(){const U=new WeakMap();let n=0;return(w,S)=>{let u=U.get(w);if(u===undefined){u=(n++*.6180339887498949+.31)%1;U.set(w,u)}let s=0;for(let c=0;c<4;c++){s+=S[c];if(u<s-1e-9)return c}return-1}}
// ---------- what people say. The first word of each pair is for the people of another company, the second for your own
const WHY={
  price:["Deres pris er lav, og med fem børn tæller det.","Din pris er lav, og med fem børn tæller det."],
  near:["Deres værk står lige her. Jeg kan se det fra mit vindue.","Dit værk står lige her. Jeg kan se det fra mit vindue."],
  made:["De byggede noget til vores by. Det glemmer jeg ikke.","Du byggede noget til vores by. Det glemmer jeg ikke."],
  trust:["Folk taler godt om dem.","Folk taler godt om dig."],
  clean:["Luften er renere med dem.","Luften er renere med dig."],
  woo:["De kom til vores dør og forklarede alt.","Du kom til vores dør og forklarede alt."],
  hearts:["Da vores by skrev historie, var de der.","Da vores by skrev historie, var du der."],
  share:["De gav alle det, de havde fundet ud af. Det kan jeg lide.","Du gav alle det, du havde fundet ud af. Det kan jeg lide."],
  deal:["De har en pris for folk som os.","Du har en pris for folk som os."],
  small:["Jeg kan lide det lille. Danmark har brug for fire selskaber.","Jeg kan lide det lille. Danmark har brug for fire selskaber."],
  lag:["Siden de kom til at føre i byen, er livet blevet bedre.","Siden du kom til at føre i byen, er livet blevet bedre."],
  none:["Jeg valgte dem engang, og siden har jeg ikke tænkt over det.","Jeg valgte dig engang, og siden har jeg ikke tænkt over det."]};
// why not with you
const NOT={price:"Og dig? De er billigere end dig.",near:"Og dig? Du har intet værk i vores by.",made:"Og dig? Hvad har du bygget til vores by?",more:"Og dig? De har bygget mere til vores by end dig.",trust:"Og dig? Jeg stoler mere på dem.",dark:"Og dig? Hos dig går lamperne ud, siger folk.",clean:"Og dig? Med dig ville luften være dårligere, siger folk.",woo:"Og dig? Ingen fra dit selskab har været her på det seneste.",deal:"Og dig? De har folkets pris, og det har du ikke.",small:"Og dig? Du er stor nok i forvejen.",lag:"Og dig? Du fører i vores by, og den kommer bagefter de andre.",none:"Og dig? Jeg har hørt om dig. Giv mig en grund.",out:"Og dig? Du har intet kontor her. Hvor skulle jeg melde mig?"};
// what could take your own people away. r: the company that they look at
const BUT={price:r=>`Men hos ${$D(r)} ville jeg betale mindre.`,near:r=>`Men ${$D(r)} har et værk her, og du har intet.`,made:r=>`Men mere af det nye her kommer fra ${$D(r)} end fra dig.`,trust:r=>`Men folk taler bedre om ${$D(r)}.`,clean:r=>`Men luften er renere med ${$D(r)}.`,woo:r=>`Men ${$D(r)} kom til vores dør, og det gjorde du ikke.`,hearts:r=>`Men da vores by skrev historie, kom ${$D(r)}, og det gjorde du ikke.`,share:r=>`Men ${$D(r)} gav det væk gratis, som selskabet havde fundet ud af.`,deal:r=>`Men ${$D(r)} har folkets pris, og det har du ikke.`,small:r=>`Men jeg kan også lide ${$D(r)}. Danmark har brug for fire selskaber.`,
  dark:()=>"Det var mørkt igen om aftenen. Én gang til, og jeg forlader dig.",lag:()=>"Vores by kommer bagefter de andre. Du fører her, så gør noget.",none:()=>"Jeg har intet at klage over."};
const FREE=["Kom til vores dør, og forklar os det.","Du har intet kontor her. Hvor skulle jeg melde mig?"];
const LACK={heat:"Om vinteren er vores hus koldt.",light:"Lamperne går ud igen og igen.",work:"Vi gør alt dette med hånden. Findes der ingen maskine til det?",boil:"Uden damp står fabrikken stille.",travel:"Der er langt til arbejde, og intet bringer os derhen."};
const KEYS=["price","near","made","trust","clean","woo","deal","small","lag"];
// what one person says, one line after the other. c: the company of the home or -1, child: a child speaks, k: a whole number, so that not all name the same reason
export function lines(L,a,c,child=false,k=0){
  const B=L.now(),K=L.likes(a,B),x=K[c],me=K[0],l=L.lead[a],r=c>0?Y.NAME[WHO[c]]:"",o=[],best=x?KEYS.filter(q=>x[q]>MIN).sort((p,q)=>x[q]-x[p]).slice(0,3):[],has=(v,w)=>L.Z.lots[a].some(z=>z[0]===v&&(w===undefined||z[1]===w));
  // good will has three sources: a campaign, a visit to a moment of history in this town, or a recipe or blueprint that was given away
  const kind=(c,q)=>{if(q!=="woo")return q;const m=Math.max(...L.co[c].woo.filter(w=>w[0]===a).map(w=>w[2]||1));return m>=1?q:m===RULE.moment.hearts[1]?"hearts":"share"};
  const own=x?KINDS.findIndex((n,i)=>["coal","oilst","gasst","woodst"].includes(n)&&B.C[c][i*A+a]>0):-1;
  if(child){
    const s=[];if(x&&x.dark<-MIN)s.push("Om aftenen er det tit mørkt, og så kan jeg ikke læse.");if(has(1))s.push("Jeg går i den nye skole. Jeg kan allerede læse!");if(has(2))s.push("Vi leger i den nye park hver dag.");if(own>=0)s.push(c?"Deres skorsten er det højeste, jeg kender.":"Din skorsten er det højeste, jeg kender.");if(!s.length)s.push("Når jeg bliver stor, vil jeg lede et hold.");
    o.push(`${c<0?"Derhjemme har vi intet selskab endnu.":c?`Derhjemme er vi kunder hos ${$D(r)}.`:"Derhjemme er vi kunder hos dig."} ${s[k%s.length]}`);
  }else if(c<0)o.push("Vi har intet selskab endnu.",FREE[me.can?0:1]);
  else o.push(`${c?`Vi er kunder hos ${$D(r)}.`:"Vi er kunder hos dig."} ${WHY[best.length?kind(c,best[k%best.length]):"none"][c?0:1]}`);
  if(c>0&&!child){
    if(!me.can)o.push(NOT.out);else{const d=[...KEYS,"dark"].map(q=>[q,x[q]-me[q]]).filter(([q,v])=>v>MIN&&!(q==="lag"&&l!==0)&&!(q==="woo"&&me.woo>0)).sort((p,q)=>q[1]-p[1]);o.push(NOT[!d.length?"none":d[0][0]==="made"&&me.made>0?"more":d[0][0]])}
  }else if(!c&&!child){
    const d=[];for(const y of K)if(y.c&&y.can)for(const q of KEYS)if(q!=="lag"&&y[q]-x[q]>MIN&&!(q==="woo"&&x.woo>0))d.push([q,y[q]-x[q],y.c]);if(x.dark<-MIN)d.push(["dark",-x.dark,0]);if(x.lag<-MIN)d.push(["lag",-x.lag,0]);d.sort((p,q)=>q[1]-p[1]);o.push(d.length?BUT[kind(d[0][2],d[0][0])](Y.NAME[WHO[d[0][2]]]):BUT.none());
  }
  // and what goes on in the town
  const w=L.co.flatMap(p=>p.crews.filter(w=>w.state==="work"&&w.at===a&&w.job)).sort((p,q)=>p.t1-q.t1)[0],s=V.lacks(L,a,B);
  if(w)o.push(`Kan du se holdet derovre? ${$D(Y.nameOf(w.job.p))}, klar i ${$D(Math.floor(w.t1+1e-6))}.`);if(s&&LACK[s])o.push(LACK[s]);if(L.Z.has[a]<0)o.push(`Der er en skat i vores jord, og ingen har den endnu: ${$D(Y.nameOf({k:"land",v:a}))}.`);
  return o;
}
// ---------- the places of a town, one for each kind and company: first the streets, the square and the harbour, then what is being built, then what stands. key: what the button of a place is called
export function places(L,a,stops){
  const G=new Map(),add=(s,p,w=null)=>{const k=[s.kind,s.co??"",w?w.id:s.state].join(".");if(!G.has(k))G.set(k,{key:k,kind:s.kind,co:s.co??-1,state:s.state,p,w,L:[]});G.get(k).L.push(s)},work=(c,f)=>L.co[c]?.crews.find(w=>w.state==="work"&&w.at===a&&w.job&&f(w))||null;
  for(const s of stops){if(s.town!==a||s.state==="planned")continue;const v=LOT.indexOf(s.kind),k=KINDS.indexOf(s.kind),p=v>=0?{k:"dist",v}:k>=0?{k:"n",v:k}:null;
    if(s.kind==="crew"){const w=work(s.co,w=>s.co*10+w.id===s.crew);if(w&&w.job.p.k!=="dist")add(s,w.job.p,w)}
    else if(s.state==="building")add(s,p,work(s.co,w=>w.job.p.k===p.k&&w.job.p.v===p.v));
    else if(v>=0){const i=(+(/(\d+)$/.exec(s.key)||[0,1])[1])-1,z=L.Z.lots[a].filter(z=>z[0]===v)[i];add({...s,co:z?z[1]:-1},p)}else add(s,p)}
  const rank=g=>g.kind==="market"?0:g.kind==="harbour"?1:g.state==="building"?2:LOT.includes(g.kind)?4:g.kind==="net"?5:3;
  return[{key:"streets",kind:"streets",co:-1,state:"built",p:null,w:null,L:[{kind:"streets",town:a}]},...[...G.values()].sort((p,q)=>rank(p)-rank(q)||p.co-q.co)];
}
const PLACE={streets:"Gaderne",market:"Torvet",harbour:"Havnen",net:"Fjernvarme"},nameOf=g=>g.p?Y.nameOf(g.p):PLACE[g.kind]||"";
const OF=["Tilhører dig","Tilhører ingeniøren","Tilhører kassereren","Tilhører skovfogeden"],AT=["Dit hold arbejder her","Ingeniørens hold arbejder her","Kassererens hold arbejder her","Skovfogedens hold arbejder her"];
// what it does: for a station the words of the shelf, for everything else what the town has of it
const doing=g=>{const p=g.p,t=!p?"":p.k==="n"?Y.does(p):p.k==="dist"?"Byens husstande synes bedre om det selskab, der byggede det.":p.k==="woo"?"I nogle år vælger flere husstande i denne by dette selskab.":p.k==="join"?"Med et kontor her kan husstande vælge dette selskab, og det kan bygge.":"";return t?`<p class="nt">${$D(t)}</p>`:""};
export function createStreet(X){
  const stage=X.stage,app=X.app,who=createHomes(),div=(c,h="")=>{const d=document.createElement("div");d.className=c;d.innerHTML=$Z($D(h));return d};
  let at=-1,eye=null,P=[],on="streets",turn=0,after=null,raf=0,picked=0,hero=null,line=[],until=0,grow=null,watched=0;
  const el=document.createElement("section"),top=div("m4-sw"),signs=div("m4-sg",Array(14).fill('<i hidden></i>').join("")),sp=div("lv-sp","<span></span>");el.className="m4-sr";el.setAttribute("role","region");signs.setAttribute("aria-hidden","true");sp.setAttribute("aria-hidden","true");sp.hidden=true;
  const map=()=>stage.map&&!stage.map.flat?stage.map:null,west=()=>{const T=map().map.towns;return ALL.slice().sort((a,b)=>T[a].c[0]-T[b].c[0])},shares=a=>CO.map(c=>X.L.share[c][a]),q=s=>el.querySelector(s);
  // ---------- the panel
  function info(g){
    const L=X.L,B=L.now();if(["streets","market","harbour"].includes(g.kind)){
      const S=shares(at),rest=1-S.reduce((s,x)=>s+x,0);return`<p class="lg">${CO.filter(c=>S[c]>.004).map(c=>`<span>${$D(token(c,14))}${$D(Y.BRIEF[WHO[c]])} <b>${$D(pct(S[c]))}</b></span>`).join("")}${rest>.004?`<span class="no">intet selskab <b>${$D(pct(rest))}</b></span>`:""}</p><p class="nt">Skiltene viser, hvilket selskab hver husstand har. Personerne er opdigtede. Deres grunde er tallene i dette spil.</p><p class="go"><button type="button" class="m4-b" data-sr="ask" data-f="ask">Spørg en</button><button type="button" class="m4-b alt" data-sr="win" data-f="win">Hvad giver flere husstande?</button></p>`}
    const p=g.p,w=g.w,k=p&&p.k==="n"?p.v:-1,n=g.L.length,many=n>1?`<small>${$D(turn%n+1)} af ${$D(n)}</small>`:"",size=k<0?0:g.state==="built"?B.C[g.co<0?4:g.co][k*A+at]:w&&w.job.gw||0;
    return`<p class="ow">${p?$D(pic(p)):""}<span><b>${$D(esc(nameOf(g)))}</b>${size>0?` ${$D(sized(k,size))}`:""} ${$D(many)}<br>${g.co>=0?`${$D(token(g.co,14))}${g.state==="building"?`${$D(AT[g.co])}${w?`, klar i ${$D(Math.floor(w.t1+1e-6))}`:""}.`:`${$D(OF[g.co])}.`}`:(g.kind==="net"?"Varmt vand løber gennem rør fra ét værk til alle husstande.":"Tilhører ingen af de fire.")}</span></p>${$D(doing(g))}<p class="go">${n>1?`<button type="button" class="m4-b alt" data-sr="next" data-f="next">Næste</button>`:""}${p&&entryOf(p)?$D(more(entryOf(p))):""}</p>`;
  }
  function draw(){
    const L=X.L,l=L.lead[at],f=el.contains(document.activeElement)?document.activeElement.dataset.f:null,g=P.find(g=>g.key===on)||P[0],old=q(".ch")?.scrollLeft||0;el.setAttribute("aria-label",$Z(`Gaderne i ${$D(Y.AREA[at])}`));
    el.innerHTML=$Z(`<div class="hd"><button type="button" class="m4-ib" data-sr="step" data-v="-1" data-f="west" aria-label="Næste by mod vest">${$D(ic("next",20))}</button><div><h2 tabindex="-1">${l>=0?$D(token(l,15)):""}${$D(esc(Y.AREA[at]))}</h2><i style="--s:${strip(shares(at))}" aria-hidden="true"></i></div><button type="button" class="m4-ib" data-sr="step" data-v="1" data-f="east" aria-label="Næste by mod øst">${$D(ic("next",20))}</button></div><div class="ch" role="group" aria-label="Steder i denne by">${P.map(g=>`<button type="button" data-sr="to" data-v="${g.key}" data-f="p-${g.key}" aria-pressed="${g.key===on}">${g.co>=0?$D(token(g.co,13)):""}${$D(esc(nameOf(g)))}${g.state==="building"?` <small>${$D(Math.floor(100*(g.L[0].progress||0)))}%</small>`:(g.L.length>1?` <small>${$D(g.L.length)}</small>`:"")}</button>`).join("")}</div><div class="bd">${$D(info(g))}</div>`);
    const c=q(".ch");c.scrollLeft=old;const b=c.querySelector("[aria-pressed=true]");if(b){const u=b.getBoundingClientRect(),v=c.getBoundingClientRect();if(u.left<v.left+8||u.right>v.right-8)c.scrollLeft+=u.left-v.left-(v.width-u.width)/2}if(f)(q(`[data-f="${f}"]`)||q("h2"))?.focus({preventScroll:true});
    top.querySelectorAll("[data-sr=eye]").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.v==="1")===eye));
  }
  // ---------- the camera. The panel covers a part of the map: the rest is the picture
  const beside=()=>innerWidth>=760||innerHeight<480,free=()=>{const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight;return!beside()?{l:0,r:0,t:0,b:Math.round(H-r.top)}:r.left<W-r.right?{l:Math.round(r.right),r:0,t:0,b:0}:{l:0,r:Math.round(W-r.left),t:0,b:0}},pad=()=>stage.pad(free());
  function look(quick){
    const g=P.find(g=>g.key===on)||P[0],s=g.L[turn%g.L.length],m=map();if(!m)return;const tall=innerHeight>innerWidth;
    if(g.kind==="streets"&&!eye)stage.street(at);else stage.lookAt(...cameraPose(eye?{...s,lens:m.eyeStop(s)}:s,tall));if(!X.calm())m.glide(quick?4.2:3);
  }
  const load=()=>{P=places(X.L,at,map().locations());if(!P.some(g=>g.key===on)){on="streets";turn=0}};
  function go(a){hush();at=a;on="streets";turn=0;load();draw();pad();look();X.say(`Gaderne i ${$D(Y.AREA[a])}`)}
  function to(key){hush();turn=on===key?turn+1:0;on=key;draw();pad();look(true)}
  const step=d=>{const T=west(),i=T.indexOf(at);go(T[(i+d+T.length)%T.length]);X.sound.play("tap")};
  // ---------- the signs above the people, and the bubble of who speaks. Both follow the map
  let shown=[];
  const place=(x,y)=>{const r=stage.root.getBoundingClientRect(),b=app.getBoundingClientRect();return[x+r.left-b.left,y+r.top-b.top]};
  function choose(m){
    const W=innerWidth,H=innerHeight,f=free(),R=stage.root.getBoundingClientRect(),most=m.cur.d<5?8:14,put=[],keep=[],O=[];
    for(const n of m.near){const q=m.project(n[1],n[2],n[3]+n[4]*1.3),x=q[0]+R.left,y=q[1]+R.top;if(x<f.l+14||x>W-f.r-14||y<60||y>H-f.b-20)continue;const d=m.sees(n[1],n[2],n[3]+n[4]*.9);if(d>0)O.push([n,x,y,d-(shown.includes(n[0])?1e3:0)])}
    O.sort((p,q)=>p[3]-q[3]);for(const[n,x,y]of O){if(keep.length>=most)break;if(put.some(([u,v])=>Math.hypot(u-x,v-y)<25))continue;put.push([x,y]);keep.push(n[0])}
    shown=keep;
  }
  function follow(now){
    raf=at>=0||line.length?requestAnimationFrame(follow):0;const m=map();if(!m||!X.L)return;
    if(at>=0){
      if(m.cur.d>75)shown=[];else if(now-picked>220){picked=now;choose(m)}
      if(wish&&(now>wish.till||there(m)&&wish.hold--<1)){const w=wish;wish=null;if(now<w.till)answer(m,w.n)}
      const at0=new Map(m.near.map(n=>[n[0],n])),S=shares(at);[...signs.children].forEach((e,i)=>{const n=shown[i]&&at0.get(shown[i]),hide=!n||line.length&&hero&&n[0]===hero.w;if(e.hidden!==!!hide)e.hidden=!!hide;if(hide)return;const[x,y]=place(...m.project(n[1],n[2],n[3]+n[4]*1.12)),c=who(n[0],S);if(e.dataset.c!==String(c)){e.dataset.c=c;e.className=c<0?"no":"c"+c;e.innerHTML=$Z($D(c<0?"":token(c,12)))}e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`});
      if(now-watched>400){watched=now;watch(m)}
    }
    if(line.length){if(now>until){line.shift();if(line.length)tell();else hush()}else bubble(m)}
  }
  // the visitor moves the map: far above the country the streets are over, and beside another town the panel is that of the other town
  function watch(m){if(!m.strayed||X.sheets.dlg.open)return;const g=m.goal;if(g.d>150){back();return}let b=-1,bd=14;m.map.towns.forEach((t,i)=>{const d=Math.hypot(t.c[0]/100-g.x,t.c[1]/100-g.y);if(d<bd){bd=d;b=i}});if(b>=0&&b!==at){at=b;on="streets";turn=0;load();draw()}}
  function bubble(m){const p=m.folkAt();if(!p||p[0]<-1e4){hush();return}const[x0,y0]=place(...p),w=app.clientWidth,h=sp.offsetHeight,u=sp.offsetWidth/2+8,x=Math.max(u,Math.min(w-u,x0));sp.style.transform=`translate(${x.toFixed(1)}px,${Math.max(h+8,y0-8).toFixed(1)}px) translate(-50%,-100%)`;sp.style.setProperty("--dx",(x0-x).toFixed(0)+"px")}
  function hush(){line=[];hero=null;sp.hidden=true}
  // a question waits until the camera stands still and the map was drawn from there. n: how often the camera may look for people elsewhere
  let wish=null;const heard=new Map(),told=new WeakMap(),there=m=>Math.abs(m.cur.d-m.goal.d)<Math.max(.3,.08*m.goal.d)&&Math.hypot(m.cur.x-m.goal.x,m.cur.y-m.goal.y)<Math.max(.4,.05*m.goal.d);
  // the next line of the person who speaks. They stop for it, and look at the visitor
  function tell(){
    const m=map(),t=line[0];if(!m||!t){hush();return}const n=m.near.find(n=>n[0]===hero.w);if(!n){hush();return}m.askFolk(n);sp.firstChild.innerHTML=$Z(`${hero.c>=0?token(hero.c,15):""}${esc(t)}`);sp.hidden=false;until=performance.now()+Math.min(6800,2300+46*t.length);
    const k=hero.m;X.sound.talk(/^(girl|boy)/.test(k)?285:/^woman/.test(k)?205:/old/.test(k)?104:128,350+30*t.length);X.say(t);bubble(m);if(!raf)raf=requestAnimationFrame(follow);
  }
  // x: who was tapped {a: town, m: the figure, w: the person}. The first tap tells which company and why, and what speaks against you; each further tap one line more
  function talk(x){
    const L=X.L,m=map();if(!L||!m)return;wish=null;if(!app.contains(sp))app.append($Z($D(sp)));if(hero&&hero.w===x.w&&line.length>1){line.shift();tell();return}
    const c=who(x.w,shares(x.a)),T=lines(L,x.a,c,/^(girl|boy)/.test(x.m),Math.floor(x.w.phase||0)+(heard.get(c)||0)),i=told.get(x.w)||0,two=Math.min(2,T.length);hero={...x,c};heard.set(c,(heard.get(c)||0)+1);line=i<two?T.slice(i,two):[T[i%T.length]];told.set(x.w,i<two?two:i+1);tell();
  }
  // the button: somebody in the picture whose company was not heard yet
  function ask(n=1){if(at>=0)wish={n,hold:2,till:performance.now()+3e4}}
  function answer(m,n){
    choose(m);const S=shares(at),l=shown.map(w=>m.near.find(n=>n[0]===w)).filter(n=>n&&!(hero&&hero.w===n[0])).map(n=>[n,heard.get(who(n[0],S))||0,told.get(n[0])||0]).sort((p,q)=>p[2]-q[2]||p[1]-q[1]);
    if(!l.length){if(hero&&line.length)return;if(n>0){if(on!=="streets")to("streets");else look(true);ask(n-1);return}const t="Der er ingen at se her.",e=q(".nt");if(e)e.textContent=$Z($D(t));X.say(t);return}talk(m.askFolk(l[0][0]));
  }
  // a tap beside the people: the station that is nearest to the finger
  function tap(x,y){const m=map();if(at<0||!m)return;let b=null,bd=46;for(const g of P)g.L.forEach((s,i)=>{if(s.x===undefined)return;const[u,v]=m.project(s.x,s.y,s.z),d=Math.hypot(u-x,v-y);if(d<bd){bd=d;b=[g,i]}});if(!b){hush();return}hush();on=b[0].key;turn=b[1];draw();pad();look(true);X.sound.play("tap")}
  function click(e){const b=e.target.closest("[data-sr]");if(!b)return;const v=b.dataset.v,k=b.dataset.sr;e.stopPropagation();wish=null;if(k==="back")back();else if(k==="eye"){if(eye!==(v==="1")){eye=v==="1";draw();look(true)}}else if(k==="step")step(+v);else if(k==="to")to(v);else if(k==="next")to(on);else if(k==="ask")ask();else if(k==="win"){X.sheets.go("town",at);const h=app.querySelector("#m4-win"),b=h&&h.closest(".bd");if(b)b.scrollTop+=h.getBoundingClientRect().top-b.getBoundingClientRect().top}}
  for(const e of[el,top])e.addEventListener("click",click);
  const key=e=>{if(at<0||X.sheets.dlg.open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="Escape"){e.preventDefault();e.stopPropagation();back()}},size=()=>{if(at<0)return;pad();if(!map()?.strayed)look(true)};
  // done: what happens when the player is back on the map of the whole country; it gets the last town
  function open(a,done){
    after=done;eye=eye??X.L.year>=1880;app.classList.add("down");top.innerHTML=$Z(`<button type="button" class="m4-b alt" data-sr="back" data-f="back">${$D(ic("map",18))}Tilbage til kortet</button><div role="group" aria-label="Visning">${[["0","Oppefra"],["1","Gadeplan"]].map(([v,t])=>`<button type="button" data-sr="eye" data-v="${v}" data-f="eye${v}">${$D(t)}</button>`).join("")}</div>`);app.append($Z($D(signs)),$Z($D(sp)),$Z($D(top)),$Z($D(el)));
    grow=new ResizeObserver(()=>at>=0&&pad());grow.observe(el);addEventListener("keydown",key,true);addEventListener("resize",size);at=a;go(a);if(!raf)raf=requestAnimationFrame(follow);q("h2").focus({preventScroll:true});
  }
  function back(){if(at<0)return;const a=at,f=after;hush();wish=null;at=-1;after=null;shown=[];grow.disconnect();removeEventListener("keydown",key,true);removeEventListener("resize",size);for(const e of[el,top,signs])e.remove();app.classList.remove("down");f&&f(a)}
  return{open,back,talk,tap,ask,step,to,hush,el,get at(){return at},get on(){return on},get places(){return P},get shown(){return shown},get line(){return line},who:(w,a)=>who(w,shares(a))};
}
/* made by a program from /assets/js/game/four/street.js, sha256 20f42198f3efeec2 */
