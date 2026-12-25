// The stage of the game: the living 3D map (world.js) where the browser can draw it, else the still map (flat.js), and the names of the towns above it.
import {G} from "./data.js";
import * as E from "./engine.js";
import {look} from "./look.js";
import {esc} from "./fmt.js";
const {A}=E,AREA=G.areas.map(a=>a.name),SHORT=AREA.map(n=>n.replace("Nykøbing Falster","Nykøbing F."));
export const can3d=()=>{try{const c=document.createElement("canvas"),g=c.getContext("webgl2",{failIfMajorPerformanceCaveat:false});if(!g)return false;g.getExtension("WEBGL_lose_context")?.loseContext();return typeof DecompressionStream!=="undefined"}catch(e){return false}};
export function createStage(root,o){
  const q=s=>root.querySelector(s),names=q(".g-names"),canvas=q(".g-canvas"),flat=q(".g-flat");
  let map=null,going=null,now=null,shown=null,sel=-1,free=false,lazy=false,night=!!o.night,pads={l:0,r:0,t:0,b:0},place=null,state=[];
  names.innerHTML=AREA.map((n,i)=>`<button type="button" class="g-nm" data-do="area" data-v="${i}" data-f="t${i}"><b>${esc(SHORT[i])}</b><span class="g-sub"></span></button>`).join("");
  const tag=[...names.children],subs=tag.map(b=>b.querySelector(".g-sub")),order=[...Array(A).keys()].sort((x,y)=>E.PEOPLE[y][19]-E.PEOPLE[x][19]);let wide=null,seen=0,xy=[];
  const measure=()=>{wide=tag.map(b=>[b.offsetWidth,b.offsetHeight])};
  // the names follow the map; where two would lie on each other, the larger town keeps its name
  function follow(api){
    xy=tag.map((b,i)=>api.town(i));tag.forEach((b,i)=>{const[x,y]=xy[i];b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`});
    const t=performance.now();if(t-seen<180&&!o.calm())return;seen=t;if(!wide||!wide[0][0])measure();
    const W=root.clientWidth,H=root.clientHeight,put=[];for(const i of sel>=0?[sel,...order.filter(x=>x!==sel)]:order){const[x,y,ok]=xy[i],[w,h]=wide[i],b=[x-w/2-3,y-h-2,x+w/2+3,y+2],cut=!ok||x<pads.l-10||x>W-pads.r+10||y<pads.t||y-h>H-pads.b||put.some(p=>b[0]<p[2]&&b[2]>p[0]&&b[1]<p[3]&&b[3]>p[1]);tag[i].classList.toggle("cut",cut);if(!cut)put.push(b)}
  }
  const room=()=>map.flat?{...pads,t:pads.t+22}:pads;                  // the still map ends at the island of Bornholm: room for the name above it
  function apply(first){
    if(!map)return;map.pad(room(),first);if(!map.flat){map.free(free);map.night(night,first)}else map.night(night);
    if(now)draw(now,0);if(sel>=0){map.select(sel)}place?map.visit(place[0],place[1],first,place[2]):map.home(first);
  }
  // a plan (x.before = the state it starts from) stands on the map as light copies beside what is there already; x.crews: how soon the builders of a town are ready
  function draw(x,sec){
    now=x;if(!map)return;if(map.flat){map.show(x);return}
    if(x.before){if(shown!==x.before){const b=x.before;map.set(look(b,Math.max(0,b.t-1),b.last),0);shown=b}map.set(look({...x.s,clock:x.before.clock},x.t,x.R),sec,true)}
    else{const v=look(x.s,x.t,x.R);if(x.crews)v.pace=Array.from(x.crews,c=>c?1/c:1);map.set(v,sec);shown=x.s}
  }
  async function live(){                                            // starts the 3D map once; a browser that cannot draw it gets the still map
    if(map)return map;if(going)return going;
    return going=(async()=>{
      if(!o.flat&&can3d())try{
        const{createWorld}=await import("./world.js");canvas.hidden=false;
        map=await createWorld(canvas,{small:innerWidth<760,night,still:o.calm(),onSlow:()=>{lazy=true},onPick:(i,x,y)=>free&&o.onPick(i,x,y),onHover:(i,x,y)=>{tag.forEach((b,a)=>b.classList.toggle("hov",a===i));canvas.style.cursor=i>=0&&free?"pointer":"";free&&o.onHover&&o.onHover(i,x,y)},onFrame:follow,onLost:()=>{map=null;going=null;shown=null;canvas.hidden=true;root.classList.remove("live");o.flat=true;live()}});
        apply(true);root.classList.add("live");o.onLive&&o.onLive(true);return map;
      }catch(e){console.warn(e);canvas.hidden=true;map=null}
      const{createFlat}=await import("./flat.js");map=createFlat(flat,{night,calm:o.calm(),onPick:(i,x,y)=>free&&o.onPick(i,x,y),onHover:(i,x,y)=>free&&o.onHover&&o.onHover(i,x,y),onFrame:follow});apply(true);root.classList.add("live","still");o.onLive&&o.onLive(false);return map;
    })();
  }
  return{live,names0:names,get map(){return map},get flat(){return!!(map&&map.flat)},
    show:(x,sec=.9)=>draw(x,o.calm()||lazy?0:sec),
    select(i){sel=i;if(map)map.select(i);tag.forEach((b,a)=>b.classList.toggle("on",a===i));if(i>=0){place=[i,1];map&&map.visit(i,1)}},
    home(){sel=-1;place=null;tag.forEach(b=>b.classList.remove("on"));if(map){map.select(-1);map.home()}},
    visit(i,k=1.5){sel=-1;place=[i,k];tag.forEach(b=>b.classList.remove("on"));if(map){map.select(-1);map.visit(i,k)}},
    view(i,k,more){sel=-1;place=[i,k,more];if(map){map.select(-1);map.visit(i,k,false,more)}},
    pad(p,soft){if(soft&&map&&map.strayed)return;pads={...pads,...p};if(map){map.pad(room());place?map.visit(place[0],place[1],false,place[2]):map.home()}},
    // one picture of the whole country, w by h pixels, for the postcard; null where only the still map can be drawn. The view of the player comes back in the same moment
    async photo(w,h,dark){
      const m=await live();if(!m||m.flat)return null;const c=document.createElement("canvas"),css=canvas.style.cssText,goal={...m.goal},cur={...m.cur},mark=m.U.uSel.value;c.width=w;c.height=h;
      canvas.style.cssText=`inset:auto;left:0;top:0;width:${w/m.ratio}px;height:${h/m.ratio}px`;m.size();m.pad({l:0,r:0,t:8,b:22},true);m.night(dark,true);m.home(true);m.U.uSel.value=0;m.step(0);c.getContext("2d").drawImage(canvas,0,0,w,h);
      canvas.style.cssText=css;m.size();m.pad(pads,true);m.night(night,true);if(sel>=0)m.select(sel);Object.assign(m.goal,goal);Object.assign(m.cur,cur);m.U.uSel.value=mark;m.step(0);return c;
    },
    zoom:f=>map&&map.zoom(f),free(x){free=x;root.classList.toggle("free",x);map&&map.free(x)},night(x){night=x;map&&map.night(x)},get dark(){return night},
    swing:s=>map&&!o.calm()&&!lazy&&map.swing(s),stop:x=>map&&map.stop&&map.stop(x),
    // ---------- a hand over the map (dock.js); x and y are points of the window
    paint(L){map&&map.paint&&map.paint(L)},hover(i){map&&map.hover&&map.hover(i);tag.forEach((b,a)=>b.classList.toggle("hov",a===i))},
    at(x,y,ok,reach){if(!map||!map.at)return{a:-1};const r=root.getBoundingClientRect(),X=x-r.left,Y=y-r.top;if(wide)for(let i=0;i<A;i++){const[a,b]=xy[i]||[],[w,h]=wide[i];if(!tag[i].classList.contains("cut")&&Math.abs(X-a)<w/2+4&&Y<b+4&&Y>b-h-4)return{a:i}}return map.at(X,Y,ok,reach)},
    hold:(kind,t)=>!!(map&&!map.flat&&map.hold(kind,t)),holdAt(x,y){if(map&&!map.flat){const r=root.getBoundingClientRect();map.holdAt(x-r.left,y-r.top)}},letGo(a,key){map&&!map.flat&&map.letGo(a,key)},
    town(i){const r=root.getBoundingClientRect(),p=map?map.town(i):[r.width/2,r.height/2,false];return[p[0]+r.left,p[1]+r.top,p[2]]},
    // what stands below the name of a town: its builders and small signs of what is planned; L[a] = html, mode = crews are shown large
    below(L,mode){tag.forEach((b,i)=>{const e=subs[i],h=L?L[i]:"";if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h;wide=null}});names.classList.toggle("crews",!!mode)},
    pop(i,html,cls=""){const e=document.createElement("span");e.className="g-up "+cls;e.innerHTML=html;tag[i].append(e);setTimeout(()=>e.remove(),o.calm()?1800:2300)},
    // what the names say: for each area {stop, say}
    names(L){state=L;tag.forEach((b,i)=>{const x=L[i]||{};b.classList.toggle("stop",!!x.stop);b.setAttribute("aria-label",x.say||AREA[i]);b.title=x.say||AREA[i];b.setAttribute("aria-pressed",i===sel)})},
    rise(L){if(o.calm())return;tag.forEach((b,i)=>{const d=L[i];if(!d)return;const e=document.createElement("span");e.className="g-up"+(d<0?" dn":"");e.textContent=(d>0?"+":"−")+Math.abs(d)+" years";b.append(e);setTimeout(()=>e.remove(),2300)})}};
}
