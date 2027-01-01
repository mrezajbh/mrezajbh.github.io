// Model space, not construction metrics. A preview stays blue until a
// crew arrives. A rotor is fitted when the lift reaches the hub.
import {PLANT} from './effects.js';
const rotor={mill:'mills',wm:'wmw',ot:'ob',wt:'wb'};
const aliases={mill:'windmill',wm:'watermill',hy:'turbine',pv:'sun',wt:'wind',ot:'sea',bio:'biogas',wo:'forest'};
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const WHITE=[1,1,1];

export function yardModels({box,make,rod,tube}){
  const steel=11,dark=34,yellow=28,timber=19,plank=20;
  // Open lattice derrick, counterweight and lifting tackle. The line
  // telescopes from its pivot, so the load stays under the trolley.
  make('siteMast',()=>{
    box(-.31,.31,-.31,.31,0,.13,53);
    for(const u of [-1,1])for(const v of [-1,1]){
      const x=u*.112,y=v*.112;
      rod([x,y,.11],[x,y,3.05],.022,yellow);
      for(let j=0;j<8;j++){
        const z=.14+j*.36,d=j%2?1:-1;
        if(u===1)rod([x*d,y,z],[-x*d,y,z+.36],.014,yellow,4);
        else rod([y,d*x,z],[y,-d*x,z+.36],.014,yellow,4);
      }
    }
    tube(2,[0,0,2.95],.26,.26,.12,steel);
  });
  make('siteBoom',()=>{
    box(-.82,2.2,-.08,.08,.04,.13,yellow);
    box(-.84,-.46,-.20,.20,-.13,.14,53);
    box(.02,.36,-.22,.04,-.30,.04,steel,4);
    box(.02,.36,-.225,.05,-.3,-.22,yellow);
    for(const y of [-.08,.08]){
      rod([-.78,y,.14],[0,0,.62],.016,dark);
      rod([0,0,.62],[1.87,y,.15],.012,dark);
      rod([0,y,.10],[0,0,.63],.021,yellow);
    }
    rod([0,0,.27],[2.2,0,.15],.017,yellow);
    for(let i=0;i<10;i++)rod([.22*i,0,.27-.012*i],[.22*i+.11,0,.12],.013,yellow,4);
    box(1.38,1.58,-.095,.095,-.08,.04,dark);
  });
  make('siteWire',()=>rod([0,0,-1],[0,0,0],.006,dark,5));
  make('siteLoad',()=>{
    for(const y of [-.16,.16])rod([-.33,y,-.35],[0,0,0],.011,steel,4);
    for(const y of [-.16,.16])rod([.33,y,-.35],[0,0,0],.011,steel,4);
    for(let j=0;j<3;j++)box(-.38,.38,-.16,.16,-.48+j*.055,-.44+j*.055,plank);
    for(const x of [-.24,.24])box(x-.022,x+.022,-.164,.164,-.484,-.317,steel);
  });
  make('siteSpool',()=>{
    // Prefabricated tubular section with top and bottom flanges, carried
    // on a three-point sling for wind projects.
    tube(2,[0,0,-.69],.16,.145,.42,0,{n:12});
    for(const z of [-.70,-.29])tube(2,[0,0,z],.177,.177,.034,steel,{n:12});
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3;
      rod([.15*Math.sin(a),.15*Math.cos(a),-.26],[0,0,0],.011,dark);
    }
  });
  // A timber scaffold is appropriate even in the earliest decades.
  make('siteStage',()=>{
    for(const x of [-.69,0,.69])for(const y of [-.17,.17])
      rod([x,y,0],[x,y,1.02],.021,timber);
    for(const z of [.32,.68,.96])rod([-.69,-.17,z],[.69,-.17,z],.016,plank);
    for(const x of [-.69,0])rod([x,-.17,.01],[x+.69,-.17,.65],.016,timber);
    for(let k=0;k<3;k++)box(-.75,.75,-.19+.13*k,-.07+.13*k,.59,.65,plank);
  });
  make('siteBarge',()=>{
    box(-1.28,1.28,-.48,.48,-.22,.16,dark);
    box(-1.25,1.25,-.46,.46,.16,.20,steel);
    for(const x of [-1.17,1.17])for(const y of [-.4,.4])
      tube(2,[x,y,-.37],.055,.055,.91,yellow);
    for(let j=-5;j<=5;j++)box(.19*j-.05,.19*j+.05,-.495,-.477,.063,.133,yellow);
  });
  make('siteStock',()=>{
    for(let k=0;k<4;k++)box(-.36,.36,-.2,.2,k*.065,.055+k*.065,plank);
    for(const x of [-.26,.26])box(x-.024,x+.024,-.208,.208,0,.27,timber);
  });
}

export function yards(items,dims,districts=new Map()){
  const places=[];
  for(const [key,p] of items){
    const m=PLANT.exec(key);
    if(!m||/^(mills|wb|ob|wmw|ccs)$/.test(m[1]))continue;
    const type=m[1],town=+m[2],id=type+town+'.';
    if(type==='wo'&&!key.endsWith('.0'))continue;
    const [high,radius]=dims(p.m),rot=rotor[type]&&items.get(rotor[type]+key.slice(type.length));
    let height=rot?Math.max(high*p.s,rot.z-p.z+Math.max(...dims(rot.m))*rot.s):high*p.s;
    let parts;
    if(type==='wo'){
      const prefix=key.slice(0,-1);
      parts=[...items.values()].filter(q=>q!==p&&q.key.startsWith(prefix));
      for(const q of parts)height=Math.max(height,q.z-p.z+dims(q.m)[0]*q.s);
    }
    places.push({key,id,town,kind:aliases[type]||type,plant:p,rot,parts,sea:type==='ot',
      field:type==='wo'||type==='wet',height:Math.max(height,.24),r:clamp(radius*p.s,.62,1.85)});
  }
  for(const [key,{project,town,kind}] of districts){
    const plant=items.get(key);
    if(!plant)continue;
    const parts=[...items.values()].filter(p=>p.key.startsWith('trim'+key));
    const height=Math.max(...[plant,...parts].map(p=>p.z-plant.z+dims(p.m)[0]*p.s));
    places.push({key,id:key,town,kind,plant,parts,field:kind==='parks',height,r:1.04,
      local:{get progress(){return project.work}}});
  }
  for(const s of places)s.meshes=s.parts?[s.plant,...s.parts]:s.rot?[s.plant,s.rot]:[s.plant];
  return places;
}

// Order keys include the period after the town id. Town 1 never claims a
// job in town 10. Several orders can add capacity to a single drawn site.
export function assignCrews(places,team){
  for(const site of places)site.job=site.local||null;
  if(!team)return;
  for(const crew of team){
    if(crew.state!=='work'||!crew.site)continue;
    const site=places.find(s=>!s.job&&s.id===crew.site&&s.plant.t0>=1e8)
      ||places.find(s=>!s.job&&s.id===crew.site);
    if(site)site.job=crew;
  }
}

export function buildHeight(s){
  if(!s.job||s.plant.t0<1e8)return 0;
  const f=clamp(s.job.progress,0,1);
  return Math.max(.001,s.plant.z+s.height*(.04+f*.96));
}

export function construction({sites,cur,T,era,emit,worker,small,still}){
  if(cur.d>=150)return;
  const max=small?3:6;
  let n=0;
  for(const s of sites){
    if(!s.job)continue;
    const {x,y,z}=s.plant;
    if(Math.hypot(x-cur.x,y-cur.y)>Math.max(s.sea?9:4.5,cur.d*.52))continue;
    if(n++>=max)break;
    const a=s.plant.a,c=Math.cos(a),d=Math.sin(a),r=s.r;
    const local=(u,v)=>[x+u*c-v*d,y+v*c+u*d];
    const put=(name,u,v,h,k=1,yaw=0)=>emit(name,...local(u,v),h,k,a+yaw,-9,0,WHITE,WHITE,s.sea?13:s.town,.5);
    const f=clamp(s.job.progress,0,1),t=still?0:T,deck=s.sea?.20:z,near=cur.d<72;
    if(s.sea)put('siteBarge',0,-r-.48,0);
    if(!s.field){
      const base=-r-(s.sea?.48:.35);
      if(era>=9){
        const scale=clamp((s.height+.55)/2.93,.84,s.sea?1.67:1.26);
        const u=s.sea?-.82:-r-.25,angle=(s.sea?.4:.72)+.46*Math.sin(t*.61+n);
        put('siteMast',u,base,deck,scale);
        const top=deck+3.06*scale;
        put('siteBoom',u,base,top,scale,angle);
        const cable=(.52+.72*(1+Math.sin(t*1.16+n)))*scale;
        const X=u+1.48*scale*Math.cos(angle),Y=base+1.48*scale*Math.sin(angle);
        put('siteWire',X,Y,top,cable);
        put(s.sea||s.kind==='wind'?'siteSpool':'siteLoad',X,Y,top-cable,scale);
      }
      if(!s.sea)put('siteStage',0,-r-.09,z,1);
      put('siteStock',s.sea?.89:r+.28,base,deck,.93);
    }
    if(!near)continue;
    // Riggers, a hoist operator and the worker carrying materials along
    // the front of the site. On water the entire crew stays on the deck.
    const walk=Math.sin(t*.93+n),lane=s.sea?-r-.58:-r-.66;
    worker(...local(.4,lane),deck,a+1.56,'work',t*4.6+n);
    worker(...local(-.36,lane),deck,a+1.3,s.field||f<.26?'dig':'work',t*4.2);
    if(!s.field&&!s.sea)worker(...local(.18,-r-.09),deck+.65,a+1.62,'work',t*3.1);
    if(!small||cur.d<36)worker(...local(.60*walk,lane-(s.sea?.18:.45)),deck,
      a+(Math.cos(t*.93+n)<0?Math.PI:0),'walk',walk*10);
  }
}

// Inspection points belong to the same objects as the scene. The camera
// looks along the local +Y axis to show a yard from its service entrance.
const angle=a=>Math.atan2(-Math.sin(a),Math.cos(a))*180/Math.PI;
export function locations(map,items,sites,team,spotOf){
  const stops=[];
  assignCrews(sites,team);
  for(const s of sites){
    const p=s.plant;
    const active=!!s.job,queued=p.t0>=1e8;
    const h=s.height+(active?.86:0);
    stops.push({town:s.town,kind:s.kind,key:s.key,x:p.x,y:p.y,z:p.z+h*(active?.42:.34),
      d:clamp(Math.max(11,4.2*h,5.7*s.r)+(active?3:0),11,36),
      az:angle(p.a)+15,el:s.field?45:active?33:29,
      state:active?'building':queued?'planned':'built',
      progress:active?s.job.progress:0,co:active?s.job.co:s.co});
  }
  for(const p of items.values()){
    const market=p.m==='market',district=p.key.startsWith('district');
    if(!market&&!district||p.t0>=1e8)continue;
    stops.push({town:p.t,kind:market?'market':p.key.split('.')[1].replace(/\d+$/,''),key:p.key,
      x:p.x,y:p.y,z:p.z+.55,d:market?9.8:12,az:angle(p.a)-12,el:32,state:'built'});
  }
  // Crews fitting equipment inside existing houses don't own a new
  // footprint. Follow them to their actual work position in the street.
  const at={};
  for(const c of team||[]){
    if(c.state!=='work'||sites.some(s=>s.job===c))continue;
    const n=at[c.a]=(at[c.a]||0)+1;
    const [x,y,z]=spotOf(c.a,n);
    stops.push({town:c.a,kind:'crew',key:'crew'+c.id,x,y,z:z+.36,
      d:10,az:8,el:30,state:'building',progress:c.progress,co:c.co,crew:c.id});
  }
  map.towns.forEach(({kai},town)=>{
    if(!kai)return;
    const [x,y,z]=kai.p;
    stops.push({town,kind:'harbour',key:'kai'+town,x:x/100,y:y/100,z:z/100+.62,
      d:16,az:angle(kai.a/1000)-16,el:28,state:'built'});
  });
  return stops;
}
