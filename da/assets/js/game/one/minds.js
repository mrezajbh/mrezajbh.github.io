// One Denmark: how the computer companies think. They play by the same rules as the player and know no more than what the board shows.
import * as R from "./rules.js";
const{KIND,NR,NC,LINKS,PLACES,RULE,WS,NS}=R;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// what each character likes (rule of the game): cover = reserve they aim at, price = their usual price step, taste = weight of a kind, line = weight of lines, bold = part of their credit that they use, care = how much they worry about the common CO2 account, crown = the crowns they like to play for
export const STYLE={
  engineer:{cover:1.12,price:0,taste:{nu:1.35,co:1.05,tu:1.2,se:1.1,fx:1.4,ar:1.3,am:1.15,hy:1,me:1,pl:1.5},line:1.3,bold:.85,care:.8,crown:{safe:.2,big:.05}},
  treasurer:{cover:1.03,price:-.3,taste:{co:1.1,oi:1.15,ga:1.15,am:1.2,hy:.8,me:.95},line:.9,bold:.8,care:.5,crown:{cheap:.3,big:.1}},
  forester:{cover:1.08,price:0,taste:{co:.8,oi:.75,ga:.9,tu:1.3,la:1.4,wl:1.4,se:1.35,su:1.4,wo:1.35,nu:.8,am:.95,hy:1.35,me:1.35,pl:1.1},line:1,bold:.9,care:1,crown:{clean:.25}},
  you:{cover:1.08,price:0,taste:{fx:1.3},line:1,bold:.85,care:.7,crown:{}}};
export const styleOf=(S,c)=>S.mol&&R.HOOK.styles[S.co[c].style]||STYLE[S.co[c].style]||STYLE.you;
// how the computer thinks: 0 calm (every second year, often misjudges, plays for no crown), 1 steady, 2 strong
export const NOISE=[.6,.42,.08];
// ---------- the crowns that a company plays for: the two for which it stands best among those that it does not hold already. o.aim is open: the board may show it
export function aims(S,c,level=S.level??2){if(S.mol)return R.HOOK.aims(S,c,level);
  const o=S.co[c],L=S.last,st=styleOf(S,c);if(!L||level===0){o.aim=[];return o.aim}
  const a=R.standing(S),h=R.held(S),own=L.acc[c],bill=own.homes||1,noise=[1,1.1,.12][level],rate=(k,f,scale)=>{const l=a.filter(x=>x.c!==c&&x.homes>=RULE.crown&&x.c!==h[k]).map(f);return l.length?clamp((Math.min(...l)-f(a[c]))/scale,-1,1):1};
  const cover=L.acc.map(x=>x.cover),free=[0,1,2,3].filter(d=>d!==c&&d!==h.safe).map(d=>cover[d]);
  const v={big:rate("big",x=>-x.homes,.12),cheap:rate("cheap",x=>x.price,.12)+clamp(o.money/bill,-1,1)*.5,clean:rate("clean",x=>x.air,Math.max(.02,R.sum(a.map(x=>x.air))/NC)),safe:clamp((cover[c]-Math.max(...free,.5))*1.5,-1,1)*.6+rate("safe",x=>x.dark,.01)*.4};
  const l=Object.keys(v).filter(k=>h[k]!==c).map(k=>[k,v[k]+(st.crown[k]||0)+noise*(R.random(S)*2-1)]).sort((p,q)=>q[1]-p[1]);
  o.aim=l.slice(0,2).map(x=>x[0]);return o.aim}
// ---------- the worth of a station for a company: € a year for each € of its price
const sums=(S,y,t)=>{const L=S.last,n=S.works.length*1e4+S.plants.length;if(L.memo&&L.memo.n===n&&L.memo.y===y)return L.memo;
  const m={n,y,all:R.sum(L.acc.map(x=>x.need)),sure:R.sum(L.acc.map(x=>x.firm))+R.sum(S.works.filter(w=>w.what==="plant"&&!w.over).map(w=>R.firm({...w,flh:R.hours(w.k,t)},y+3)))};
  Object.defineProperty(L,"memo",{value:m,enumerable:false,configurable:true,writable:true});return m};           // not part of what is saved
export function worth(S,c,k,r,st,y=S.y){if(KIND[k].good)return R.HOOK.worth(S,c,k,r,st);
  const t=R.dec(y),L=S.last,x=KIND[k],mw=R.sizeOf(k,r,y),cost=R.costOf(k,r,y),p={k,r,c,mw,flh:R.hours(k,t),eff:R.eff(k,t)},fc=R.fuelCost(S,p,t);
  // the part of the price that pays for stations gets thinner when the country has too many of them
  const{all,sure}=sums(S,y,t),A=S.A*Math.min(1,Math.pow(all*(1+.03*x.build*(y<1980?1:0))*RULE.spare/(sure+1e-9),1.5));
  let e=0;for(let s=0;s<NS;s++){const pr=L.price[s][r],q=R.gives(p,s,y)*WS[s];if(pr>fc-.01)e+=q*(pr-fc)*.8+q*A;else e+=q*A*.15}
  if(x.fuel){const h=R.heatOf(S,{k,c,y0:y});if(h)for(let s=0;s<NS;s++)if(L.price[s][r]>fc-.01)e+=R.gives(p,s,y)*WS[s]*h*R.heatPrice(t)}
  if(k==="ba"){const l=L.price.map(q=>q[r]);e+=4*RULE.cycle*RULE.swing*.9*Math.max(0,Math.max(...l)-Math.min(...l))/8760}
  if(k==="hy")e+=R.HOOK.storeGain(S,c,r);
  if(k==="fx"){const works=R.sum(S.plants.filter(p=>p.k==="fx"||p.k==="ca").map(p=>p.mw)),hrs=Math.min(5000,(L.wasted||0)*1e6/(works*.5+mw));e+=hrs/8760*R.fuelGain(S,t)}
  e*=mw*8760/1e6;const keep=cost*R.upkeep(k,t),f=R.firm(p,y+3);
  // power for the hardest evening: worth much while the company is short, little when it has enough. Only what lines have joined can help
  let hold=0,mine=0,open=0;for(let q=0;q<NR;q++)if(L.g[q]===L.g[r]){hold+=L.sure[c][q];mine+=L.own[c][q];const fr=R.free(S,q);open+=R.needOf(q,y+3)*(fr+.12*(1-fr-S.h[c][q]))}
  mine*=L.peak;const coming=S.works.filter(w=>w.c===c&&w.what==="plant"&&L.g[w.r]===L.g[r]).reduce((s,w)=>s+R.firm({...w,flh:R.hours(w.k,t)},y+3),0),grow=R.country(Math.min(2050,y+4))/R.country(y);
  const want=mine*grow*(st.cover+(S.co[c].aim&&(S.co[c].aim.includes("safe")||S.co[c].aim.includes("energy"))?.1:0)),lack=Math.max(0,want-hold-coming),std=t<5?"st":t<13?"co":"ga",fixed=R.cap(std,t)*1000*(R.crf(RULE.fair,R.lasts(std,t))+R.upkeep(std,t))/1e6;
  const h=R.homesOf(S,c),hungry=1+2*clamp(1-h/.2,0,1),f1=Math.min(f,lack),f2=f-f1,win=Math.min(f2,open*1.2);       // homes that this station could win: the free ones and a part of the others in its reach
  // the first station in a region: homes like a company that stands among them
  const first=!S.plants.some(p=>p.c===c&&p.r===r)&&!S.works.some(w=>w.c===c&&w.r===r&&w.what==="plant"),fr=R.free(S,r),foot=first?R.needOf(r,y+3)*(fr*.3+.1*(1-fr-S.h[c][r]))*L.peak*fixed*FOOT*hungry*clamp((L.acc[c].cover-.85)*5,.1,1):0;          // hungry: a small company fights harder for homes
  return{mw,cost,rate:(e-keep+fixed*(f1*1.3+win*.55*hungry+(f2-win)*.12)+foot)/cost,lack:lack/(want+1e-9)}}
export const FOOT=.8;
// ---------- the own price: every third year one step towards what suits the books and the crown
export function lever(S,c,level=S.level??2){const o=S.co[c],st=styleOf(S,c),L=S.last;if(!L||(S.y+c)%3)return;const a=L.acc[c],own=a.homes||1,gain=a.profit/own;let want=st.price<0&&R.random(S)<-st.price?-1:st.price>0&&R.random(S)<st.price?1:0;
  if(level&&(S.y-1-R.Y0)%10<3)aims(S,c,level);const aim=level&&o.aim||[];
  if(aim.includes("cheap"))want-=level>1&&o.money>-.3*R.credit(S,c)?2:1;else if((aim.includes("big")||aim.includes("energy"))&&o.money>0)want--;
  if(S.mol&&level&&o.money>0&&R.HOOK.chase(S,c))want--;          // level 2: the others fight a company that has very many homes with their price
  if(a.cover<.95||o.trust<25)want++;if(a.cover>1.2)want--;if(o.money<-.5*R.credit(S,c))want++;if(gain<.02)want++;if(o.money>.8*own&&gain>.1)want--;
  want=clamp(want,-2,2);o.lever+=Math.sign(want-o.lever)}
// an old station that is not needed costs double upkeep: it is closed, and its place is free for anybody
export function tidy(S,c){const o=S.co[c],st=styleOf(S,c),L=S.last;if(!L||(S.y+c)%2)return;const a=L.acc[c],owes=o.money<-.5*R.credit(S,c),clean=S.y>1960&&(o.aim&&o.aim.includes("clean")||fear(S,c)>.5);if(a.cover<st.cover+(clean?.04:.12)&&!owes)return;
  const l=S.plants.filter(p=>p.c===c&&(R.aged(S,p)||clean&&KIND[p.k].fuel&&p.k!=="wo")&&!S.works.some(w=>w.over===p.id)).map(p=>({p,f:R.firm(p,S.y),v:p.keep*2/(p.mw+1e-9)})).filter(x=>(a.firm-x.f)/a.need>st.cover+.02||owes&&x.f<.015*a.need).sort((x,y)=>y.v-x.v);if(l.length)R.close(S,c,l[0].p.id)}
// how much a company worries about the common CO2 account
export const fear=(S,c)=>R.clamp((S.used/R.limit(S)-.25)*2.5,0,1)*(styleOf(S,c).care??.7);
// campaigns: money that lies idle buys goodwill where many homes could still change
export function woo(S,c,level=S.level??2){const o=S.co[c],st=styleOf(S,c),L=S.last;if(!L||S.y%2||level===0&&S.y%6)return;const own=L.acc[c].homes||1,big=level>0&&o.aim&&(o.aim.includes("big")||o.aim.includes("energy"))&&(S.y-1-R.Y0)%40>27;if(o.money<(big?.1:st.bold>.89?.4:.6)*own||L.acc[c].cover<1)return;let b=null;
  for(let r=0;r<NR;r++){const m=R.mayCourt(S,c,r);if(!m.ok)continue;const v=R.needOf(r,S.y)*(1-S.h[c][r])*(S.h[c][r]>.02?1:.6)*(.8+.4*R.random(S));if(o.money-m.cost>(big?-.2:.2)*own&&(!b||v>b.v))b={v,r}}if(b)R.court(S,c,b.r)}
// ---------- orders: the best worth for the money first; what is too dear becomes the plan that the board shows
// eager: the player's own helper. The computer companies wait a year with whatever has just become possible (a new kind for all, a station that has become old, a new line): they give their orders before the player does, and the player shall have the first chance
export function think(S,c,level=2,eager=false){const rnd=()=>R.random(S),Q=S.mol&&R.HOOK.minds,no=Q?Q.noise:NOISE,n0=1-no[level],n1=2*no[level];if((S.y+c)%(Q?Q.every:[4,2,1])[level])return;
  const o=S.co[c],st=styleOf(S,c),L=S.last,y=S.y;if(!L||R.busy(S,c)>=R.crews(y,o))return;const a=L.acc[c],lim=-R.credit(S,c)*st.bold;
  // a company that saves for something keeps to it for up to three years: the player can read it on the board and be quicker
  if(o.plan&&y-o.plan.y<3&&o.money-o.plan.cost<lim){const m=o.plan.l!==undefined?R.mayLine(S,c,o.plan.l):R.may(S,c,o.plan.k,o.plan.r);if(m.ok||m.why==="money")return}
  o.plan=null;const afraid=fear(S,c),aim=level&&o.aim||[],green=aim.includes("clean")?.35:0,big=aim.includes("big")||aim.includes("energy");
  for(let n=Math.min((Q?Q.orders:[1,2,9])[level],R.crews(y,o)-R.busy(S,c));n>0;n--){
    // many stations of one kind are a risk: each crisis hits one fuel
    const has={};let tot=0;for(const p of [...S.plants,...S.works])if(p.c===c&&p.k){has[p.k]=(has[p.k]||0)+1;tot++}
    const opts=[];
    for(const k in KIND){if(!R.knows(S,c,k)||!eager&&y===KIND[k].all&&y>R.Y0)continue;const same=1.15-.6*(has[k]||0)/(tot+2);for(let r=0;r<NR;r++){if(!PLACES[r][KIND[k].place]||KIND[k].mol&&!R.HOOK.yard(S,c,r))continue;const m=R.may(S,c,k,r);if(!m.ok&&m.why!=="money")continue;
      const p=m.over?S.plants.find(x=>x.id===m.over):null;if(p&&!eager&&!(S.mol&&level&&p.c===c)&&R.aged(S,p)&&y-p.y0<=R.lasts(p.k,R.dec(p.y0)))continue;      // level 2: steady and strong companies renew their own old stations at once
      // whoever worries about the CO2 account replaces coal and oil before they are old
      const w=worth(S,c,k,r,st);let v=w.rate*(st.taste[k]||1)*(1-R.anger(k,y)/60)*same;if(KIND[k].good)v*=R.HOOK.mood(S,c,k,r,afraid);else if(KIND[k].fuel)v*=k==="wo"?1+afraid*.3+green:(1-afraid*.75)*(1-green*(y>1900?1.2:.6));else if(k!=="ca"&&k!=="ba")v*=1+afraid*.8+green;if(p){if(p.c===c){const dirty=(KIND[p.k].fuel==="coal"||KIND[p.k].fuel==="oil")&&k!=="co"&&k!=="oi"&&y>1970;v*=1-(R.aged(S,p)?.3:.95*(dirty?1-.8*Math.max(afraid,green):1))*Math.min(1,p.mw/m.mw)}else v*=w.cost/m.cost*1.1}
      opts.push({v:v*(n0+n1*rnd()),k,r,m,lack:w.lack})}}
    for(let l=0;l<LINKS.length;l++){if(!eager&&y===R.lineFrom[l])continue;const m=R.mayLine(S,c,l);if(!m.ok&&m.why!=="money")continue;const[p,q]=LINKS[l];if(L.g[p]===L.g[q])continue;
      const mine=S.plants.some(x=>x.c===c&&x.r===p)?q:p;let win=0;for(let r=0;r<NR;r++)if(L.g[r]===L.g[mine])win+=R.needOf(r,y+4)*(R.free(S,r)+.15*(1-R.free(S,r)-S.h[c][r]));
      const spare=Math.max(0,a.firm*1.02-a.need),gain=Math.min(win,Math.max(spare,a.need*.12))*8760*S.F*.2/1e6;opts.push({v:Math.min(.6,gain/m.cost)*st.line*(big?1.3:1)*(n0+n1*rnd()),l,m})}
    opts.sort((p,q)=>q.v-p.v);// money that lies idle goes to the owners: then even a modest station is right; with borrowed money only a good one
    const b=opts[0],owe=b?clamp((b.m.cost-o.money)/R.credit(S,c),0,1):0;if(!b||b.v<(o.money>.5*(a.homes||1)?.05:.08+.1*owe))break;
    if(!b.m.ok||o.money-b.m.cost<lim){o.plan={k:b.k,r:b.r,l:b.l,cost:b.m.cost,y};break}
    o.plan=null;if(b.l!==undefined)R.line(S,c,b.l);else R.build(S,c,b.k,b.r,b.m.over)}
}
/* made by a program from /assets/js/game/one/minds.js, sha256 51800ef0521e9852 */
