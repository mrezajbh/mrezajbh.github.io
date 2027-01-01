import{$D,$P}from"../../i18n.js";// The main game: down in the streets. The camera goes to the people, the stations and the building sites of one town after the other, from above or at the height of the eyes. Each person in the street carries the sign of the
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
  price:["سعرهم منخفض، ومع خمسة أطفال يهمّنا ذلك.","سعرك منخفض، ومع خمسة أطفال يهمّنا ذلك."],
  near:["محطتهم هنا بالضبط. أراها من نافذتي.","محطتك هنا بالضبط. أراها من نافذتي."],
  made:["بنوا شيئًا لبلدتنا. لا أنسى ذلك.","بنيت شيئًا لبلدتنا. لا أنسى ذلك."],
  trust:["الناس يذكرونهم بالخير.","الناس يذكرونك بالخير."],
  clean:["الهواء أنظف معهم.","الهواء أنظف معك."],
  woo:["جاؤوا إلى بابنا وشرحوا كل شيء.","جئت إلى بابنا وشرحت كل شيء."],
  hearts:["حين صنعت بلدتنا التاريخ، كانوا هنا.","حين صنعت بلدتنا التاريخ، كنت هنا."],
  share:["أعطوا الجميع ما توصّلوا إليه. هذا يعجبني.","أعطيت الجميع ما توصّلت إليه. هذا يعجبني."],
  deal:["لديهم سعر لأناس مثلنا.","لديك سعر لأناس مثلنا."],
  small:["تعجبني الشركة الصغيرة. الدنمارك تحتاج إلى أربع شركات.","تعجبني الشركة الصغيرة. الدنمارك تحتاج إلى أربع شركات."],
  lag:["منذ أن تصدّروا البلدة صارت الحياة أفضل.","منذ أن تصدّرت البلدة صارت الحياة أفضل."],
  none:["اخترتهم ذات مرة، ولم أفكر في الأمر بعدها.","اخترتك ذات مرة، ولم أفكر في الأمر بعدها."]};
// why not with you
const NOT={price:"وأنت؟ هم أرخص منك.",near:"وأنت؟ ليس لديك محطة في بلدتنا.",made:"وأنت؟ ماذا بنيت لبلدتنا؟",more:"وأنت؟ بنوا لبلدتنا أكثر منك.",trust:"وأنت؟ أثق بهم أكثر.",dark:"وأنت؟ يقول الناس إن المصابيح تنطفئ معك.",clean:"وأنت؟ يقول الناس إن الهواء سيكون أسوأ معك.",woo:"وأنت؟ لم يأتِ أحد من شركتك إلى هنا في الآونة الأخيرة.",deal:"وأنت؟ لديهم سعر الناس، وليس لديك ذلك.",small:"وأنت؟ شركتك كبيرة بما يكفي.",lag:"وأنت؟ أنت تتصدّر بلدتنا، وهي تتأخر عن غيرها.",none:"وأنت؟ سمعت عنك. أعطني سببًا.",out:"وأنت؟ ليس لديك مكتب هنا. فأين أسجّل؟"};
// what could take your own people away. r: the company that they look at
const BUT={price:r=>`لكن مع ${$D(r)} سأدفع أقل.`,near:r=>`لكن لدى ${$D(r)} محطة هنا، وليس لديك أي محطة.`,made:r=>`لكن الجديد هنا يأتي من ${$D(r)} أكثر مما يأتي منك.`,trust:r=>`لكن الناس يذكرون ${$D(r)} بخير أكثر.`,clean:r=>`لكن الهواء أنظف مع ${$D(r)}.`,woo:r=>`لكن شركة ${$D(r)} جاءت إلى بابنا، وأنت لم تأتِ.`,hearts:r=>`لكن حين صنعت بلدتنا التاريخ، جاءت شركة ${$D(r)}، وأنت لم تأتِ.`,share:r=>`لكن شركة ${$D(r)} أهدت ما توصّلت إليه دون مقابل.`,deal:r=>`لكن لدى ${$D(r)} سعر الناس، وليس لديك ذلك.`,small:r=>`لكن شركة ${$D(r)} تعجبني أيضًا. الدنمارك تحتاج إلى أربع شركات.`,
  dark:()=>"عاد الظلام في المساء. مرة أخرى، وسأتركك.",lag:()=>"بلدتنا تتأخر عن غيرها. أنت تتصدّرها، فافعل شيئًا.",none:()=>"ليس لديّ ما أشكو منه."};
const FREE=["تعال إلى بابنا واشرح لنا الأمر.","ليس لديك مكتب هنا. فأين أسجّل؟"];
const LACK={heat:"في الشتاء بيتنا بارد.",light:"المصابيح تنطفئ مرة بعد مرة.",work:"نفعل كل هذا باليد. أليست هناك آلة لذلك؟",boil:"بلا بخار يقف المصنع.",travel:"الطريق إلى العمل طويل، ولا شيء ينقلنا إلى هناك."};
const KEYS=["price","near","made","trust","clean","woo","deal","small","lag"];
// what one person says, one line after the other. c: the company of the home or -1, child: a child speaks, k: a whole number, so that not all name the same reason
export function lines(L,a,c,child=false,k=0){
  const B=L.now(),K=L.likes(a,B),x=K[c],me=K[0],l=L.lead[a],r=c>0?Y.NAME[WHO[c]]:"",o=[],best=x?KEYS.filter(q=>x[q]>MIN).sort((p,q)=>x[q]-x[p]).slice(0,3):[],has=(v,w)=>L.Z.lots[a].some(z=>z[0]===v&&(w===undefined||z[1]===w));
  // good will has three sources: a campaign, a visit to a moment of history in this town, or a recipe or blueprint that was given away
  const kind=(c,q)=>{if(q!=="woo")return q;const m=Math.max(...L.co[c].woo.filter(w=>w[0]===a).map(w=>w[2]||1));return m>=1?q:m===RULE.moment.hearts[1]?"hearts":"share"};
  const own=x?KINDS.findIndex((n,i)=>["coal","oilst","gasst","woodst"].includes(n)&&B.C[c][i*A+a]>0):-1;
  if(child){
    const s=[];if(x&&x.dark<-MIN)s.push("كثيرًا ما يحلّ الظلام في المساء، فلا أستطيع القراءة.");if(has(1))s.push("أذهب إلى المدرسة الجديدة. صرت أعرف القراءة!");if(has(2))s.push("نلعب في الحديقة الجديدة كل يوم.");if(own>=0)s.push(c?"مدخنتهم أعلى شيء أعرفه.":"مدخنتك أعلى شيء أعرفه.");if(!s.length)s.push("حين أكبر سأقود فريقًا.");
    o.push(`${c<0?"في بيتنا ليست لدينا شركة بعد.":c?`في بيتنا نحن مع ${$D(r)}.`:"في بيتنا نحن معك."} ${s[k%s.length]}`);
  }else if(c<0)o.push("ليست لدينا شركة بعد.",FREE[me.can?0:1]);
  else o.push(`${c?`نحن مع ${$D(r)}.`:"نحن معك."} ${WHY[best.length?kind(c,best[k%best.length]):"none"][c?0:1]}`);
  if(c>0&&!child){
    if(!me.can)o.push(NOT.out);else{const d=[...KEYS,"dark"].map(q=>[q,x[q]-me[q]]).filter(([q,v])=>v>MIN&&!(q==="lag"&&l!==0)&&!(q==="woo"&&me.woo>0)).sort((p,q)=>q[1]-p[1]);o.push(NOT[!d.length?"none":d[0][0]==="made"&&me.made>0?"more":d[0][0]])}
  }else if(!c&&!child){
    const d=[];for(const y of K)if(y.c&&y.can)for(const q of KEYS)if(q!=="lag"&&y[q]-x[q]>MIN&&!(q==="woo"&&x.woo>0))d.push([q,y[q]-x[q],y.c]);if(x.dark<-MIN)d.push(["dark",-x.dark,0]);if(x.lag<-MIN)d.push(["lag",-x.lag,0]);d.sort((p,q)=>q[1]-p[1]);o.push(d.length?BUT[kind(d[0][2],d[0][0])](Y.NAME[WHO[d[0][2]]]):BUT.none());
  }
  // and what goes on in the town
  const w=L.co.flatMap(p=>p.crews.filter(w=>w.state==="work"&&w.at===a&&w.job)).sort((p,q)=>p.t1-q.t1)[0],s=V.lacks(L,a,B);
  if(w)o.push(`هل ترى الفريق هناك؟ ${$D(Y.nameOf(w.job.p))}، وينتهي العمل في ${$D(Math.floor(w.t1+1e-6))}.`);if(s&&LACK[s])o.push(LACK[s]);if(L.Z.has[a]<0)o.push(`في أرضنا كنز، ولم يأخذه أحد بعد: ${$D(Y.nameOf({k:"land",v:a}))}.`);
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
const PLACE={streets:"الشوارع",market:"ساحة السوق",harbour:"الميناء",net:"تدفئة المناطق"},nameOf=g=>g.p?Y.nameOf(g.p):PLACE[g.kind]||"";
const OF=["ملك لك","ملك المهندس","ملك أمينة الخزانة","ملك الحراجي"],AT=["فريقك يعمل هنا","فريق المهندس يعمل هنا","فريق أمينة الخزانة يعمل هنا","فريق الحراجي يعمل هنا"];
// what it does: for a station the words of the shelf, for everything else what the town has of it
const doing=g=>{const p=g.p,t=!p?"":p.k==="n"?Y.does(p):p.k==="dist"?"تحبّ منازل هذه البلدة الشركة التي بنته أكثر.":p.k==="woo"?"طوال بضع سنوات تختار منازل أكثر في هذه البلدة هذه الشركة.":p.k==="join"?"بمكتب هنا تستطيع المنازل أن تختار هذه الشركة، وتستطيع الشركة أن تبني.":"";return t?`<p class="nt">${$D(t)}</p>`:""};
export function createStreet(X){
  const stage=X.stage,app=X.app,who=createHomes(),div=(c,h="")=>{const d=document.createElement("div");d.className=c;d.innerHTML=$D(h);return d};
  let at=-1,eye=null,P=[],on="streets",turn=0,after=null,raf=0,picked=0,hero=null,line=[],until=0,grow=null,watched=0;
  const el=document.createElement("section"),top=div("m4-sw"),signs=div("m4-sg",Array(14).fill('<i hidden></i>').join("")),sp=div("lv-sp","<span></span>");el.className="m4-sr";el.setAttribute("role","region");signs.setAttribute("aria-hidden","true");sp.setAttribute("aria-hidden","true");sp.hidden=true;
  const map=()=>stage.map&&!stage.map.flat?stage.map:null,west=()=>{const T=map().map.towns;return ALL.slice().sort((a,b)=>T[a].c[0]-T[b].c[0])},shares=a=>CO.map(c=>X.L.share[c][a]),q=s=>el.querySelector(s);
  // ---------- the panel
  function info(g){
    const L=X.L,B=L.now();if(["streets","market","harbour"].includes(g.kind)){
      const S=shares(at),rest=1-S.reduce((s,x)=>s+x,0);return`<p class="lg">${CO.filter(c=>S[c]>.004).map(c=>`<span>${$D(token(c,14))}${$D(Y.BRIEF[WHO[c]])} <b>${$D(pct(S[c]))}</b></span>`).join("")}${rest>.004?`<span class="no">بلا شركة <b>${$D(pct(rest))}</b></span>`:""}</p><p class="nt">تبيّن العلامات شركة كل منزل. الأشخاص مختلَقون. وأسبابهم هي أرقام هذه اللعبة.</p><p class="go"><button type="button" class="m4-b" data-sr="ask" data-f="ask">اسأل أحدهم</button><button type="button" class="m4-b alt" data-sr="win" data-f="win">كيف تُكسب المنازل هنا؟</button></p>`}
    const p=g.p,w=g.w,k=p&&p.k==="n"?p.v:-1,n=g.L.length,many=n>1?`<small>${$D(turn%n+1)} من ${$D(n)}</small>`:"",size=k<0?0:g.state==="built"?B.C[g.co<0?4:g.co][k*A+at]:w&&w.job.gw||0;
    return`<p class="ow">${p?$D(pic(p)):""}<span><b>${$D(esc(nameOf(g)))}</b>${size>0?` ${$D(sized(k,size))}`:""} ${$D(many)}<br>${g.co>=0?`${$D(token(g.co,14))}${g.state==="building"?`${$D(AT[g.co])}${w?`، وينتهي العمل في ${$D(Math.floor(w.t1+1e-6))}`:""}.`:`${$D(OF[g.co])}.`}`:(g.kind==="net"?"يجري الماء الساخن عبر أنابيب من محطة واحدة إلى كل المنازل.":"ليس ملكًا لأي من الشركات الأربع.")}</span></p>${$D(doing(g))}<p class="go">${n>1?`<button type="button" class="m4-b alt" data-sr="next" data-f="next">التالي</button>`:""}${p&&entryOf(p)?$D(more(entryOf(p))):""}</p>`;
  }
  function draw(){
    const L=X.L,l=L.lead[at],f=el.contains(document.activeElement)?document.activeElement.dataset.f:null,g=P.find(g=>g.key===on)||P[0],old=q(".ch")?.scrollLeft||0;el.setAttribute("aria-label",`شوارع ${$D(Y.AREA[at])}`);
    el.innerHTML=`<div class="hd"><button type="button" class="m4-ib" data-sr="step" data-v="-1" data-f="west" aria-label="البلدة التالية غربًا">${$D(ic("next",20))}</button><div><h2 tabindex="-1">${l>=0?$D(token(l,15)):""}${$D(esc(Y.AREA[at]))}</h2><i style="--s:${strip(shares(at))}" aria-hidden="true"></i></div><button type="button" class="m4-ib" data-sr="step" data-v="1" data-f="east" aria-label="البلدة التالية شرقًا">${$D(ic("next",20))}</button></div><div class="ch" role="group" aria-label="أماكن في هذه البلدة">${P.map(g=>`<button type="button" data-sr="to" data-v="${g.key}" data-f="p-${g.key}" aria-pressed="${g.key===on}">${g.co>=0?$D(token(g.co,13)):""}${$D(esc(nameOf(g)))}${g.state==="building"?` <small>${$D(Math.floor(100*(g.L[0].progress||0)))}%</small>`:(g.L.length>1?` <small>${$D(g.L.length)}</small>`:"")}</button>`).join("")}</div><div class="bd">${$D(info(g))}</div>`;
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
  function go(a){hush();at=a;on="streets";turn=0;load();draw();pad();look();X.say(`شوارع ${$D(Y.AREA[a])}`)}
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
      const at0=new Map(m.near.map(n=>[n[0],n])),S=shares(at);[...signs.children].forEach((e,i)=>{const n=shown[i]&&at0.get(shown[i]),hide=!n||line.length&&hero&&n[0]===hero.w;if(e.hidden!==!!hide)e.hidden=!!hide;if(hide)return;const[x,y]=place(...m.project(n[1],n[2],n[3]+n[4]*1.12)),c=who(n[0],S);if(e.dataset.c!==String(c)){e.dataset.c=c;e.className=c<0?"no":"c"+c;e.innerHTML=$D(c<0?"":token(c,12))}e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`});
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
    const m=map(),t=line[0];if(!m||!t){hush();return}const n=m.near.find(n=>n[0]===hero.w);if(!n){hush();return}m.askFolk(n);sp.firstChild.innerHTML=`${hero.c>=0?token(hero.c,15):""}${esc(t)}`;sp.hidden=false;until=performance.now()+Math.min(6800,2300+46*t.length);
    const k=hero.m;X.sound.talk(/^(girl|boy)/.test(k)?285:/^woman/.test(k)?205:/old/.test(k)?104:128,350+30*t.length);X.say(t);bubble(m);if(!raf)raf=requestAnimationFrame(follow);
  }
  // x: who was tapped {a: town, m: the figure, w: the person}. The first tap tells which company and why, and what speaks against you; each further tap one line more
  function talk(x){
    const L=X.L,m=map();if(!L||!m)return;wish=null;if(!app.contains(sp))app.append($D(sp));if(hero&&hero.w===x.w&&line.length>1){line.shift();tell();return}
    const c=who(x.w,shares(x.a)),T=lines(L,x.a,c,/^(girl|boy)/.test(x.m),Math.floor(x.w.phase||0)+(heard.get(c)||0)),i=told.get(x.w)||0,two=Math.min(2,T.length);hero={...x,c};heard.set(c,(heard.get(c)||0)+1);line=i<two?T.slice(i,two):[T[i%T.length]];told.set(x.w,i<two?two:i+1);tell();
  }
  // the button: somebody in the picture whose company was not heard yet
  function ask(n=1){if(at>=0)wish={n,hold:2,till:performance.now()+3e4}}
  function answer(m,n){
    choose(m);const S=shares(at),l=shown.map(w=>m.near.find(n=>n[0]===w)).filter(n=>n&&!(hero&&hero.w===n[0])).map(n=>[n,heard.get(who(n[0],S))||0,told.get(n[0])||0]).sort((p,q)=>p[2]-q[2]||p[1]-q[1]);
    if(!l.length){if(hero&&line.length)return;if(n>0){if(on!=="streets")to("streets");else look(true);ask(n-1);return}const t="لا أحد يظهر هنا.",e=q(".nt");if(e)e.textContent=$D(t);X.say(t);return}talk(m.askFolk(l[0][0]));
  }
  // a tap beside the people: the station that is nearest to the finger
  function tap(x,y){const m=map();if(at<0||!m)return;let b=null,bd=46;for(const g of P)g.L.forEach((s,i)=>{if(s.x===undefined)return;const[u,v]=m.project(s.x,s.y,s.z),d=Math.hypot(u-x,v-y);if(d<bd){bd=d;b=[g,i]}});if(!b){hush();return}hush();on=b[0].key;turn=b[1];draw();pad();look(true);X.sound.play("tap")}
  function click(e){const b=e.target.closest("[data-sr]");if(!b)return;const v=b.dataset.v,k=b.dataset.sr;e.stopPropagation();wish=null;if(k==="back")back();else if(k==="eye"){if(eye!==(v==="1")){eye=v==="1";draw();look(true)}}else if(k==="step")step(+v);else if(k==="to")to(v);else if(k==="next")to(on);else if(k==="ask")ask();else if(k==="win"){X.sheets.go("town",at);const h=app.querySelector("#m4-win"),b=h&&h.closest(".bd");if(b)b.scrollTop+=h.getBoundingClientRect().top-b.getBoundingClientRect().top}}
  for(const e of[el,top])e.addEventListener("click",click);
  const key=e=>{if(at<0||X.sheets.dlg.open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="Escape"){e.preventDefault();e.stopPropagation();back()}},size=()=>{if(at<0)return;pad();if(!map()?.strayed)look(true)};
  // done: what happens when the player is back on the map of the whole country; it gets the last town
  function open(a,done){
    after=done;eye=eye??X.L.year>=1880;app.classList.add("down");top.innerHTML=`<button type="button" class="m4-b alt" data-sr="back" data-f="back">${$D(ic("map",18))}العودة إلى الخريطة</button><div role="group" aria-label="المنظور">${[["0","من الأعلى"],["1","مستوى الشارع"]].map(([v,t])=>`<button type="button" data-sr="eye" data-v="${v}" data-f="eye${v}">${$D(t)}</button>`).join("")}</div>`;app.append($D(signs),$D(sp),$D(top),$D(el));
    grow=new ResizeObserver(()=>at>=0&&pad());grow.observe(el);addEventListener("keydown",key,true);addEventListener("resize",size);at=a;go(a);if(!raf)raf=requestAnimationFrame(follow);q("h2").focus({preventScroll:true});
  }
  function back(){if(at<0)return;const a=at,f=after;hush();wish=null;at=-1;after=null;shown=[];grow.disconnect();removeEventListener("keydown",key,true);removeEventListener("resize",size);for(const e of[el,top,signs])e.remove();app.classList.remove("down");f&&f(a)}
  return{open,back,talk,tap,ask,step,to,hush,el,get at(){return at},get on(){return on},get places(){return P},get shown(){return shown},get line(){return line},who:(w,a)=>who(w,shares(a))};
}
/* made by a program from /assets/js/game/four/street.js, sha256 20f42198f3efeec2 */
