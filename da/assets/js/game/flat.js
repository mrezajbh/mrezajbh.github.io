import{$D,$P,$Z}from"../i18n.js";// Chart for browsers without the 3D renderer, with the same town, worker and map calls as stage.js.
import {G} from "./data.js";
import * as E from "./engine.js";
import {MAP} from "../../../../assets/js/game/map.js";
import {ageOf} from "./look.js";
const {A,KINDS,NK}=E,SLOT={coal:0,woodst:1,gasst:2,oilst:3,electro:4,battery:5,h2st:6,efuel:7,ammonia:8,capture:9,dac:10,turbine:11,watermill:12,windmill:13,biogas:14,sun:15,wind:16,forest:18,nuclear:1,abroad:5,solheat:8,geo:9,soec:4,char:14,wet:18,arc:3,pyro:7,split:10};
const BIG={coal:.05,oilst:.05,gasst:.05,woodst:.05,electro:.05,battery:.05,h2st:.05,efuel:.02,ammonia:.02,capture:5,dac:5,turbine:.001,watermill:.0003,windmill:.001,biogas:.02,sun:.1,wind:.1,sea:.2,forest:60,nuclear:.05,abroad:.2,solheat:.02,geo:.02,soec:.05,char:.02,wet:15,arc:.002,pyro:.02,split:.05};
const {w:W,h:H,areas,inset:[ix,iy,iw,ih]}=MAP;
const position=([x,y])=>`left:${100*x/W}%;top:${100*y/H}%`;
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi));
const bounds=(x,y,z)=>({x:clamp(x,W*(1-z),0),y:clamp(y,H*(1-z),0),z});
const districts=["homes","services","parks"];
let chartID=0;

// Keep the whole network, including towns available for expansion, in reach.
// Coordinates always use the supplied map's frame, even when playing in Arabic.
export function atlasView(towns=[],close=false){
  if(!towns.length||towns.length===A)return bounds(0,0,1);
  const x=towns.map(i=>areas[i].town[0]),y=towns.map(i=>areas[i].town[1]);
  const l=Math.min(...x),r=Math.max(...x),t=Math.min(...y),b=Math.max(...y);
  const z=close?2.5:clamp(Math.min(W/(r-l+245),H/(b-t+220)),1,1.85);
  return bounds((W-(l+r)*z)/2,(H-(t+b)*z)/2,z);
}

// Judge actual and queued capacity separately. Make an order visible even
// when the existing plants would already have used all the free slots.
export function atlasPieces(s,t,a,orders=null,before=null,chosen=false){
  const m=areas[a],used=new Set(),list=[],result=[];
  for(let k=0;k<NK;k++){
    const n=KINDS[k],current=E.standing(s,k,a,t),future=orders?E.standing(orders,k,a,t):current;
    const queued=future>current+1e-9;
    if(queued)list.push({n,x:(future-current)/BIG[n],queued:true,add:false});
    if(current>1e-9)list.push({n,x:current/BIG[n],queued:false,add:!!before&&current>E.standing(before,k,a,t)+1e-9});
  }
  list.sort((a,b)=>b.queued-a.queued||b.add-a.add||b.x-a.x);
  const occupied=new Set(list.filter(item=>!item.queued).map(item=>SLOT[item.n]));
  let sea=0;
  for(const item of list){
    const {n,x,queued}=item;
    const count=queued?1:n==="sea"?Math.min(m.sea.length,1+Math.floor(Math.log2(1+x))):(n==="wind"||n==="forest")&&x>4?2:1;
    for(let i=0;i<count;i++){
      let p;
      if(n==="sea")p=m.sea[sea++];
      else{
        if(used.size>=Math.min(chosen?12:7,m.land.length))break;
        let j=(SLOT[n]+i)%m.land.length;
        // Avoid displacing a standing plant with its own preview.
        if(queued)for(let q=0;q<m.land.length&&(used.has(j)||occupied.has(j));q++)j=(j+1)%m.land.length;
        while(used.has(j))j=(j+1)%m.land.length;
        used.add(j);
        p=m.land[j];
      }
      if(p)result.push({...item,p});
    }
  }
  return result;
}

function cable([x,y,u,v],i){
  const far=G.links[i].indexOf(A-1);
  if(far===0||far===1){
    if(!far)[x,y,u,v]=[u,v,x,y];
    u=ix+iw*(x>u-80?.42:.2);v=iy+ih+2;
  }
  return `<path data-l="${i}"${far>=0&&far<2?' class="sea"':""} d="M${x},${y-8} Q${(x+u)/2},${(y+v)/2-8-Math.hypot(x-u,y-v)*.09} ${u},${v-(far>=0&&far<2?0:8)}"/>`;
}

// The real relief and the interactive areas share one outline. The stepped
// strokes beneath the land are decorative, not a chart of measured depths.
function chart(){
  const id="g-atlas-"+(++chartID);
  const d=areas.map(a=>a.path.map(p=>"M"+p.join(" ")+"Z").join(""));
  return `<div class="g-fit"><div class="g-world">
    <svg class="ga-reef" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      <defs>
        <path id="${id}" d="${d.join("")}"/>
        <clipPath id="${id}-clip" clipPathUnits="objectBoundingBox"><use href="#${id}" transform="scale(${1/W} ${1/H})"/></clipPath>
      </defs>
      <rect x="${ix-8}" y="${iy-9}" width="${iw+16}" height="${ih+17}" rx="14"/>
      <g class="ga-rose" transform="translate(95 93)">
        <circle r="59" stroke-dasharray="1 6.72"/><circle r="51"/><circle r="36"/>
        <path d="M-70 0H70M0 -70V70M-35 -35L35 35M-35 35L35 -35"/>
        <path d="M0 -63L8 -8L54 0L8 8L0 54L-8 8L-54 0L-8 -8Z"/>
        <path fill="currentColor" d="M0 0V-63L8 -8ZM0 0H54L8 8ZM0 0V54L-8 8ZM0 0H-54L-8 -8Z"/>
      </g>
      <use href="#${id}" class="ga-outer"/>
      <use href="#${id}" class="ga-inner"/>
      <use href="#${id}" class="ga-edge" y="5"/>
    </svg>
    <div class="g-map" style="clip-path:url(#${id}-clip)"></div>
    <svg class="g-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      <g class="ar">${d.map((path,i)=>`<path data-a="${i}" d="${path}"/>`).join("")}</g>
      <g class="ln">${MAP.links.map(cable).join("")}</g>
      <g class="ga-traffic"></g>
    </svg>
    <div class="g-tokens"></div>
    <div class="g-towns">${areas.map((a,i)=>`<i class="g-town" data-a="${i}" style="${position(a.town)}"></i>`).join("")}</div>
  </div></div>`;
}

// A journey follows the simulation clock. The control point gives its arc
// a consistent bend and the moving marker never implies an electricity flow.
export function crewArc(a,b,f){
  const [x,y]=areas[a].town,[u,v]=areas[b].town;
  const cx=(x+u)/2,cy=(y+v)/2-.18*Math.hypot(u-x,v-y);
  const t=clamp(f,0,1),r=1-t;
  return {d:`M${x} ${y}Q${cx} ${cy} ${u} ${v}`,x:r*r*x+2*t*r*cx+t*t*u,y:r*r*y+2*t*r*cy+t*t*v};
}

export function createFlat(el,o){
  const q=s=>el.querySelector(s),all=s=>[...el.querySelectorAll(s)];
  let sel=-1,night=!!o.night,view=atlasView(),tick=0,pan=null,skip=false;
  let free=!!el.parentElement?.classList.contains("free");
  let latest=null,members=null,lastPieces="",travel="",moving=[],working=0;
  el.innerHTML=$Z($D(chart()));
  const w=q(".g-world"),paths=all(".ar path"),towns=all(".g-town"),lines=all(".ln path");
  const route=q(".ga-traffic"),tokens=q(".g-tokens");
  function base(){
    const d=night?"n":"";
    q(".g-map").innerHTML=$Z(`<picture><source type="image/avif" srcset="../assets/img/game/map${d}-1200.avif 1200w, ../assets/img/game/map${d}-2400.avif 2400w" sizes="100vw"><img src="../assets/img/game/map${d}-1200.webp" alt="" width="2400" height="1800" decoding="async" draggable="false"></picture>`);
    el.classList.toggle("nt",night);
  }
  el.hidden=false;
  el.classList.toggle("ga-calm",!!o.calm);
  base();
  const frame=()=>o.onFrame?.(api);
  w.addEventListener("transitionend",e=>{if(e.target===w)frame()});
  const rel=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const area=e=>e.target.closest("[data-a]")?.dataset.a;
  el.addEventListener("click",e=>{
    if(skip){skip=false;e.preventDefault();return}
    o.onPick?.(+(area(e)??-1),...rel(e));
  });
  el.addEventListener("pointerdown",e=>{
    skip=false;
    if(!free||e.button||!e.isPrimary||view.z<=1)return;
    const r=w.getBoundingClientRect();
    pan={id:e.pointerId,x:e.clientX,y:e.clientY,view,scale:W*view.z/r.width};
  });
  el.addEventListener("pointermove",e=>{
    if(pan&&e.pointerId===pan.id){
      const dx=e.clientX-pan.x,dy=e.clientY-pan.y;
      if(!skip&&Math.hypot(dx,dy)<6)return;
      if(!skip)el.setPointerCapture(e.pointerId);
      api.strayed=skip=true;
      camera(bounds(pan.view.x+dx*pan.scale,pan.view.y+dy*pan.scale,pan.view.z),true);
      return;
    }
    if(e.pointerType==="mouse")o.onHover?.(+(area(e)??-1),...rel(e));
  });
  const end=e=>{if(pan?.id===e.pointerId)pan=null};
  el.addEventListener("pointerup",end);
  el.addEventListener("pointercancel",end);
  el.addEventListener("pointerleave",e=>{if(!skip)end(e)});
  el.addEventListener("wheel",e=>{
    if(!free||e.ctrlKey||e.metaKey||!e.deltaY)return;
    const r=w.getBoundingClientRect();
    if(!r.width)return;
    e.preventDefault();
    zoom(e.deltaY>0?1.15:1/1.15,(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height,true);
  },{passive:false});

  function camera(next,instant=false){
    view=next;
    const {x,y,z}=next;
    w.classList.toggle("ga-near",z>1);
    el.classList.toggle("ga-pan",z>1);
    w.style.transition=instant||o.calm?"none":"";
    w.style.setProperty("--z",z);
    w.style.transform=`translate(${x/W*100}%,${y/H*100}%) scale(${z})`;
    clearInterval(tick);
    if(!instant&&!o.calm){
      const end=performance.now()+680;
      tick=setInterval(()=>{frame();if(performance.now()>end)clearInterval(tick)},30);
    }
    frame();
  }
  function zoom(f,x=(W/2-view.x)/view.z,y=(H/2-view.y)/view.z,instant=false){
    const z=clamp(view.z/f,1,3.5);
    api.strayed=z>1;
    camera(bounds(view.x+x*(view.z-z),view.y+y*(view.z-z),z),instant);
  }
  function highlight(i,dim=false){
    const changed=sel!==i;
    sel=i;
    paths.forEach((p,a)=>{
      p.classList.toggle("on",i===a);
      p.classList.toggle("off",dim&&i>=0&&i!==a);
      towns[a].classList.toggle("ga-focus",i===a);
    });
    if(changed&&latest)plants();
  }
  function plants(){
    const {s,t,orders,before}=latest;
    const markup=areas.map((m,a)=>{
      const far=members&&!members[a]?" ga-far":"";
      return atlasPieces(s,t,a,orders,before,sel===a).map(({n,p,x,add,queued})=>
        `<i class="g-tok k-${n}${far}${add?" add":""}${queued?" ga-plan":""}${x<.35?" sm":""}" style="${position(p)};--i:${KINDS.indexOf(n)}"></i>`
      ).join("");
    }).join("");
    if(lastPieces!==markup){
      tokens.innerHTML=$Z($D(markup));
      lastPieces=markup;
    }
  }

  const api={flat:true,strayed:false,
    show(x){
      latest=x;
      const {s,t,before,town,orders}=x;
      plants();
      const most=Math.max(...E.PEOPLE.map(p=>p[t]));
      towns.forEach((b,a)=>{
        b.style.setProperty("--a",ageOf(before||s,a));
        b.style.setProperty("--k",(.8+.5*Math.sqrt(E.PEOPLE[a][t]/most)).toFixed(3));
        const city=town?.(a);
        const lots=(city?.order||[]).map(k=>districts.indexOf(k)).filter(i=>i>=0);
        b.classList.toggle("ga-site",!!city?.project);
        if(b.dataset.lots!==lots.join()){
          b.dataset.lots=lots.join();
          b.innerHTML=$Z($D(lots.length?`<span class="ga-street">${lots.map(i=>`<i style="--d:${i}"></i>`).join("")}</span>`:""));
        }
      });
      lines.forEach((p,l)=>{
        p.classList.toggle("on",!!s.link[l]);
        p.classList.toggle("ga-plan",!!(orders?.link[l]&&!s.link[l]||before&&!before.link[l]&&s.link[l]));
      });
      frame();
    },
    realm(joined){
      members=joined?.slice()||null;
      paths.forEach((p,a)=>{
        const far=!!members&&!members[a];
        p.classList.toggle("ga-far",far);
        p.classList.toggle("ga-mine",!!members&&!far&&members.includes(0));
        towns[a].classList.toggle("ga-far",far);
      });
      if(latest)plants();
    },
    crews(list){
      const onRoad=[];
      let work=0;
      for(const c of list||[]){
        if(c.state==="go"&&c.a!==c.b)onRoad.push(c);
        if(c.state==="work")work|=1<<c.b;
      }
      if(work!==working){
        working=work;
        towns.forEach((b,a)=>b.classList.toggle("ga-work",!!(work&(1<<a))));
      }
      const key=onRoad.map(c=>c.a+"-"+c.b).join();
      if(key!==travel){
        travel=key;
        route.innerHTML=$Z($D(onRoad.map(c=>`<path d="${crewArc(c.a,c.b,0).d}"/><circle r="6"/>`).join("")));
        moving=all(".ga-traffic circle");
      }
      if(!o.calm)onRoad.forEach((c,i)=>{
        const {x,y}=crewArc(c.a,c.b,c.f);
        moving[i].setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      });
    },
    mark(i){highlight(i);frame()},
    select(i){highlight(i,true);api.strayed=false;camera(atlasView(i<0?[]:[i],true))},
    home(instant){highlight(-1);api.strayed=false;camera(atlasView(),instant)},
    frame(indices,instant){api.strayed=false;camera(atlasView(indices),instant)},
    visit(i,k,instant){highlight(i);api.strayed=false;camera(atlasView([i],true),instant)},
    zoom,
    free(x){free=x;if(!x)pan=null},
    swing(){},
    paint(L){
      paths.forEach((p,a)=>{
        const v=L?L[a]:-1;
        p.classList.toggle("can",v>=0);
        p.classList.toggle("not",!!L&&v<0);
        p.style.setProperty("--lv",v>=2?(.12+.76*(v-2)).toFixed(3):(.18+.55*Math.max(0,v)).toFixed(3));
      });
    },
    hover(i){
      paths.forEach((p,a)=>{
        p.classList.toggle("over",a===i);
        towns[a].classList.toggle("ga-hover",a===i);
      });
    },
    at(px,py,ok){
      const r=el.getBoundingClientRect();
      const h=document.elementsFromPoint(px+r.left,py+r.top).find(e=>e.matches&&e.matches(".ar path"));
      const i=h?+h.dataset.a:-1;
      if(i>=0&&(!ok||ok[i]))return {a:i};
      const b=w.getBoundingClientRect(),x=(px+r.left-b.left)/b.width*W,y=(py+r.top-b.top)/b.height*H;
      let n=-1,bd=45;
      areas.forEach((m,a)=>{
        if(ok&&!ok[a])return;
        for(const q of [m.town,...m.sea]){
          const d=Math.hypot(q[0]-x,q[1]-y);
          if(d<bd){bd=d;n=a}
        }
      });
      return {a:n>=0?n:i};
    },
    pad(p){for(const k in p)el.style.setProperty("--p"+k,p[k]+"px");frame()},
    night(x){if(x!==night){night=x;base()}},
    town(i,low){
      const b=towns[i].getBoundingClientRect(),r=el.getBoundingClientRect();
      return [b.left+b.width/2-r.left,b.top+b.height*(low?.86:.12)-r.top,true];
    }
  };
  return api;
}
/* made by a program from /assets/js/game/flat.js, sha256 2c972f65457f567a */
