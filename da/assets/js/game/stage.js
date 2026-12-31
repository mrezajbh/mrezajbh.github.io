import{$D,$P,$Z}from"../i18n.js";// The stage of the game: the living 3D map (world.js) where the browser can draw it, else the still map (flat.js), and the names of the towns above it.
import {G} from "./data.js";
import * as E from "./engine.js";
import {look} from "./look.js";
import {esc} from "./fmt.js";
const {A}=E,AREA=G.areas.map(a=>a.name),SHORT=AREA.map(n=>n.replace("Nykøbing Falster","Nykøbing F."));
export const can3d=()=>{try{const c=document.createElement("canvas"),g=c.getContext("webgl2",{failIfMajorPerformanceCaveat:false});if(!g)return false;g.getExtension("WEBGL_lose_context")?.loseContext();return typeof DecompressionStream!=="undefined"}catch(e){return false}};
export function createStage(root,o){
  const q=s=>root.querySelector(s),names=q(".g-names"),canvas=q(".g-canvas"),flat=q(".g-flat");
  let map=null,going=null,now=null,shown=null,sel=-1,free=false,lazy=false,night=!!o.night,pads={l:0,r:0,t:0,b:0},place=null,state=[],yr=-1,cold=false,hush=null;
  names.innerHTML=$Z($D(AREA.map((n,i)=>`<button type="button" class="g-nm" data-do="area" data-v="${i}" data-f="t${i}"><b>${$D(esc(SHORT[i]))}</b><span class="g-sub"></span></button>`).join("")));
  const tag=[...names.children],subs=tag.map(b=>b.querySelector(".g-sub")),order=[...Array(A).keys()].sort((x,y)=>E.PEOPLE[y][19]-E.PEOPLE[x][19]);let wide=null,seen=0,xy=[];
  // ---------- the names follow the map. A name stands above its town, or below it where there is no room above. Where neither fits, only the small signs of the town stay (its builders, what is
  // planned there), and no name lies on the signs of another town. First comes the chosen town, then the towns with signs, then the larger ones
  const UP=0,LOW=1,BARE=2,CUT=3,how=new Uint8Array(A),meet=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
  const measure=()=>{wide=tag.map((b,i)=>{const n=b.firstChild,w=subs[i].offsetWidth,h=subs[i].offsetHeight&&subs[i].offsetHeight+2;return[Math.max(n.offsetWidth,w),n.offsetHeight+4+h,w,h]})};
  const box=(i,m)=>{const[w,h,u,v]=wide[i];return m===LOW?[-w/2,0,w/2,h]:m===UP?[-w/2,-h,w/2,0]:[-u/2,-v,u/2,0]};
  const stand=(api,i)=>{const l=how[i]===LOW,[x,y]=xy[i]=api.town(i,l);tag[i].style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${l?0:-100}%)`};
  function follow(api){
    for(let i=0;i<A;i++)stand(api,i);const t=performance.now();if(!api.flat&&t-seen<180&&!o.calm())return;seen=t;if(!wide||!wide[0][0])measure();
    const W=root.clientWidth,H=root.clientHeight,put=[],signs=new Map,rank=i=>i===sel?2:wide[i][3]?1:0;
    const at=(i,m,more=0)=>{const l=m===LOW,[x,y,ok]=l===(how[i]===LOW)?xy[i]:api.town(i,l),r=box(i,m);return ok&&x>=pads.l-10&&x<=W-pads.r+10&&y+r[m===BARE?3:1]>=pads.t-4&&y+r[m===BARE?1:3]<=H-pads.b+4?[x+r[0]-3-more,y+r[1]-2-more,x+r[2]+3+more,y+r[3]+2+more]:null};
    for(let i=0;i<A;i++)if(wide[i][3]){const b=at(i,BARE);b&&signs.set(i,b)}
    for(const i of order.slice().sort((a,b)=>rank(b)-rank(a))){
      const own=signs.get(i);signs.delete(i);const fits=b=>b&&!put.some(p=>meet(b,p)),free=b=>fits(b)&&(api.flat&&i===sel||![...signs.values()].some(p=>meet(b,p)));
      const m=free(at(i,UP,how[i]===LOW?5:0))?UP:free(at(i,LOW))?LOW:(api.flat?fits(own):own)?BARE:CUT;if(m!==CUT)put.push(at(i,m));
      if(m!==how[i]){how[i]=m;tag[i].classList.toggle("cut",m===CUT);tag[i].classList.toggle("bare",m===BARE);stand(api,i)}
    }
  }
  // the place that the map shows: the whole country, one town ([town, how near, more]), or a list of towns ([null, list])
  const point=i=>map.mark?map.mark(i):map.select(i),stay=now=>{if(map.flat&&(place?.[0]==="at"||place?.[0]==="st"))place=null;!place?map.home(now):place[0]==="st"?map.street(place[1],now):place[0]==="at"?map.look(...place.slice(1)):place[0]===null?map.frame?map.frame(map.flat?place[1].filter(Number.isInteger):place[1],now):map.home(now):map.visit(place[0],place[1],now,place[2]);if(sel>=0)point(sel)};
  const room=()=>map.flat?{...pads,t:pads.t+22}:pads;                  // the still map ends at the island of Bornholm: room for the name above it
  function apply(first){
    if(!map)return;map.pad(room(),first);if(!map.flat){map.free(free);map.night(night,first);map.season(yr,first,cold)}else map.night(night);
    if(now)draw(now,0);stay(first);
  }
  // a plan (x.before = the state it starts from) stands on the map as light copies beside what is there already; x.crews: how soon the builders of a town are ready
  function draw(x,sec){
    now=x;if(!map)return;if(map.flat){map.show(x);return}
    if(x.before){if(shown!==x.before){const b=x.before;map.set(look(b,Math.max(0,b.t-1),b.last),0);shown=b}map.set(look({...x.s,clock:x.before.clock},x.t,x.R),sec,true)}
    else{const v=look(x.s,x.t,x.R,undefined,x.town);if(x.crews)v.pace=Array.from(x.crews,c=>c?1/c:1);map.set(v,sec);shown=x.s}
  }
  async function live(){                                            // starts the 3D map once; a browser that cannot draw it gets the still map
    if(map)return map;if(going)return going;
    return going=(async()=>{
      if(!o.flat&&can3d())try{
        const{createWorld}=await import("./world.js");canvas.hidden=false;
        let high=true;try{high=localStorage.getItem("game1-detail")!=="low"}catch{}
        map=await createWorld(canvas,{high,small:innerWidth<760,night,still:o.calm(),onSlow:()=>{lazy=true},onPick:(i,x,y)=>free&&o.onPick(i,x,y),onHover:(i,x,y)=>{tag.forEach((b,a)=>b.classList.toggle("hov",a===i));canvas.style.cursor=i>=0&&free?"pointer":"";free&&o.onHover&&o.onHover(i,x,y)},onFrame:follow,onLost:()=>{map=null;going=null;shown=null;canvas.hidden=true;root.classList.remove("live");o.flat=true;live()},
          figure:n=>import("./actor.js").then(F=>F.figure(n)),onHero:id=>{free&&o.onHero&&o.onHero(id)},onFolk:o.onFolk&&(x=>{free&&o.onFolk(x)})});
        apply(true);root.classList.add("live");o.onLive&&o.onLive(true);return map;
      }catch(e){console.warn(e);canvas.hidden=true;map=null}
      const{createFlat}=await import("./flat.js");map=createFlat(flat,{night,calm:o.calm(),onPick:(i,x,y)=>free&&o.onPick(i,x,y),onHover:(i,x,y)=>free&&o.onHover&&o.onHover(i,x,y),onFrame:follow});apply(true);root.classList.add("live","still");o.onLive&&o.onLive(false);return map;
    })();
  }
  return{live,root,names0:names,get map(){return map},get flat(){return!!(map&&map.flat)},
    show:(x,sec=.9)=>draw(x,o.calm()||lazy?0:sec),
    // the game by the clock: what stands today (b), and beside it as light copies what is ordered (x)
    // (more: how many models of a kind stand in a town at least, now and with what is ordered)
    today(b,x,t,sec=.9,more=[],town,projects=[]){now={s:b,t,R:b.last,town,orders:x};shown=null;if(!map)return;if(map.flat)map.show(now);else map.set(look(b,t,b.last,more[0],town),o.calm()||lazy?0:sec,false,x&&look({...x,clock:b.clock},t,x.last,more[1],town),projects)},
    select(i){sel=i;if(map)map.select(i);tag.forEach((b,a)=>b.classList.toggle("on",a===i));if(i>=0){place=[i,1];map&&map.visit(i,1)}},
    // the towns of a list fill the free part of the map; mark: a town is chosen, and the map stays where it is; near: a town from nearby, which stays the chosen one
    frame(l,now=false){place=[null,l];if(map){stay(now)}},mark(i){sel=i;if(map)point(i);tag.forEach((b,a)=>b.classList.toggle("on",a===i))},near(i,k){place=[i,k];if(map)map.visit(i,k)},
    home(){sel=-1;place=null;tag.forEach(b=>b.classList.remove("on"));if(map){map.select(-1);map.home()}},
    visit(i,k=1.5){sel=-1;place=[i,k];tag.forEach(b=>b.classList.remove("on"));if(map){map.select(-1);map.visit(i,k)}},
    view(i,k,more){sel=-1;place=[i,k,more];if(map){map.select(-1);map.visit(i,k,false,more)}},
    // into the streets of a town, where its people and the persons of the game are (3D map only). slow: how fast the camera flies
    lookAt(x,y,d,more){place=["at",x,y,d,more];if(map&&!map.flat)map.look(x,y,d,more)},
    street(i,slow){sel=-1;place=["st",i];tag.forEach(b=>b.classList.remove("on"));if(map&&!map.flat){map.select(-1);map.street(i);if(slow)map.glide(slow)}},
    pad(p,soft){if(soft&&map&&map.strayed)return;wide=null;pads={...pads,...p};if(map){map.pad(room());if(!(map.strayed&&place&&(place[0]==="st"||place[0]==="at")))stay(false)}},
    // one picture of the whole country, w by h pixels, for the postcard; null where only the still map can be drawn. The view of the player comes back in the same moment
    async photo(w,h,dark){
      const m=await live();if(!m||m.flat)return null;const c=document.createElement("canvas"),css=canvas.style.cssText,goal={...m.goal},cur={...m.cur},mark=m.U.uSel.value;c.width=w;c.height=h;
      canvas.style.cssText=`inset:auto;left:0;top:0;width:${w/m.ratio}px;height:${h/m.ratio}px`;m.size();m.pad({l:0,r:0,t:8,b:22},true);m.night(dark,true);m.home(true);m.U.uSel.value=0;m.step(0);c.getContext("2d").drawImage(canvas,0,0,w,h);
      canvas.style.cssText=css;m.size();m.pad(pads,true);m.night(night,true);if(sel>=0)m.select(sel);Object.assign(m.goal,goal);Object.assign(m.cur,cur);m.U.uSel.value=mark;m.step(0);return c;
    },
    zoom:f=>map&&map.zoom(f),free(x){free=x;root.classList.toggle("free",x);map&&map.free(x)},night(x){night=x;map&&map.night(x)},get dark(){return night},
    // an hour of the control room: {dark: 0 day to 1 night, wind: how fast the rotors turn (1 as always), lit: the light of each town}; nothing: the map as it was
    hour(x){if(!map)return;if(map.flat){const d=x?x.dark>.5:night;if(d!==hush){hush=d;map.night(d)}if(!x)hush=null;return}map.hour(x);if(!x)map.night(night)},
    swing:s=>map&&!o.calm()&&!lazy&&map.swing(s),
    // the time of the year on the map: 0 to 1 from the first day of spring, below zero a summer that stays, as on a map that stands still; and once through the year in s seconds
    season(x,c){if(o.calm()||lazy)x=-1;if(x===yr&&!!c===cold)return;yr=x;cold=!!c;if(map&&!map.flat)map.season(x,false,cold)},round:(s,c)=>map&&!map.flat&&!o.calm()&&!lazy&&map.round(s,c),stop:x=>map&&map.stop&&map.stop(x),
    // ---------- a hand over the map (dock.js); x and y are points of the window
    paint(L){map&&map.paint&&map.paint(L)},hover(i){map&&map.hover&&map.hover(i);tag.forEach((b,a)=>b.classList.toggle("hov",a===i))},
    at(x,y,ok,reach){if(!map||!map.at)return{a:-1};const r=root.getBoundingClientRect(),X=x-r.left,Y=y-r.top;if(!wide||!wide[0][0])measure();for(let i=0;i<A;i++)if(xy[i]&&how[i]!==CUT){const[a,b]=xy[i],r=box(i,how[i]);if(X>a+r[0]-4&&X<a+r[2]+4&&Y>b+r[1]-4&&Y<b+r[3]+4)return{a:i}}return map.at(X,Y,ok,reach)},
    hold:(kind,t)=>!!(map&&!map.flat&&map.hold(kind,t)),holdAt(x,y){if(map&&!map.flat){const r=root.getBoundingClientRect();map.holdAt(x-r.left,y-r.top)}},letGo(a,key){map&&!map.flat&&map.letGo(a,key)},
    town(i){const r=root.getBoundingClientRect(),p=map?map.town(i):[r.width/2,r.height/2,false];return[p[0]+r.left,p[1]+r.top,p[2]]},
    // what stands below the name of a town: its builders and small signs of what is planned; L[a] = html, mode = crews are shown large
    below(L,mode){names.classList.toggle("crews",!!mode);tag.forEach((b,i)=>{const e=subs[i],h=L?L[i]:"";if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=$Z($D(h));wide=null}});if(!wide&&map){seen=0;follow(map)}},
    pop(i,html,cls=""){const e=document.createElement("span");e.className="g-up "+cls;e.innerHTML=$Z($D(html));tag[i].append($Z($D(e)));setTimeout(()=>e.remove(),o.calm()?1800:2300)},
    // what the names say: for each area {stop, say}
    names(L){state=L;tag.forEach((b,i)=>{const x=L[i]||{};b.classList.toggle("stop",!!x.stop);b.classList.toggle("lv-far",!!x.out);b.setAttribute("aria-label",$Z($D(x.say)||$D(AREA[i])));b.title=$Z($D(x.say)||$D(AREA[i]));b.setAttribute("aria-pressed",i===sel)})},
    rise(L){if(o.calm())return;tag.forEach((b,i)=>{const d=L[i];if(!d)return;const e=document.createElement("span");e.className="g-up"+(d<0?" dn":"");e.textContent=$Z(`${(d>0?"+":"−")+(Math.abs(d))} år`);b.append($Z($D(e)));setTimeout(()=>e.remove(),2300)})}};
}
/* made by a program from /assets/js/game/stage.js, sha256 c9e67b480d3ae84b */
