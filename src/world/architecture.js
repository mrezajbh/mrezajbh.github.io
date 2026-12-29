// Street-scale details for the existing buildings. Positions are local to
// the packed illustration. A window bay uses the same divisions as m.U.
// The distant map keeps the original meshes and the same parcel layout.
const WHITE=[1,1,1], GLASS=24, METAL=26, WOOD=27, STONE=28;
const cream=33,iron=34,zinc=17,slate=10,sand=53,gold=50,oak=20,green=39;
const houses={
  // wall half-width, depth, eaves, window bays and floors
  house1:[.42,.29,.32,5,1],house2:[.44,.30,.56,5,2],
  cottage1:[.52,.25,.25,6,1],smithy:[.36,.28,.30,4,1],
  villa:[.36,.20,.25,4,1,-.06],villa2:[.275,.22,.26,3,1,-.175],
  ecohouse:[.42,.26,.52,5,2],funkis:[.55,.27,1.06,6,4],
  tower1:[.36,.36,2.7,5,11],slab:[1.12,.24,2,14,8],eco:[.54,.32,1.30,7,5],
  office:[.46,.40,2.10,8,8]
};
const halls={
  factory:[-.8,1.15,-.72,.5],hall:[-1.05,1.05,-.60,.52],
  hallpv:[-1.05,1.05,-.60,.50],workshop:[-.50,.50,-.32,.42],
  coal:[-1.35,-.20,-.42,1.65],gasst:[-.81,.05,-.4,.62],
  electro:[-1.20,.25,-.50,.56],efuel:[-1.20,-.05,-.42,.34],
  ammonia:[-1.15,-.10,-.45,.44]
};
const extra=['row2','row3','block','corner','church','church2','market','towersea','tower','battery','solar'];
const shapes=new Set([...Object.keys(houses),...Object.keys(halls),...extra]);

// Deciduous canopies use the original palette and leaf kind. The season
// shader then handles colour, wind, leaf fall and bare twigs on both layers.
// One deterministic mesh per species, with a different turn for each tree.
function canopy(rod,face,narrow){
  let state=narrow?369:523;
  const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  const z=narrow?.36:.34,r=narrow?.122:.163,h=narrow?.19:.17;
  const add=(a,b,t)=>[a[0]+b[0]*t,a[1]+b[1]*t,a[2]+b[2]*t];
  const fork=(a,b,w)=>rod(a,b,w,40,4,w*.42,WOOD);
  fork([0,0,.108],[.008,0,z+h*.72],.018);
  for(let i=0;i<41;i++){
    // Successive limbs spiral up the trunk and fork three ways. Leave
    // some space between neighbouring sprays to see sky through the crown.
    const lat=1.84*(i+.5)/41-.85,theta=2.39996*i+.29*rand();
    const radial=Math.sqrt(1-lat*lat)*r*(.94+.23*rand());
    const root=[0,0,.15+(lat+1)*.119],u=Math.cos(theta),v=Math.sin(theta);
    const node=[.71*radial*u,.71*radial*v,z+h*lat*.82];
    fork(root,node,.005+.003*rand());
    for(let j=-1;j<=1;j++){
      const az=theta+j*.29+(rand()-.5)*.24;
      const dx=radial*Math.cos(az)-node[0],dy=radial*Math.sin(az)-node[1];
      const dz=z+h*lat-node[2]+.064*(rand()-.5),twig=[dx,dy,dz];
      fork(node,add(node,twig,1),.0025);
      for(let f=0;f<8;f++){
        const a=az+(f%2?1:-1)*(.36+1.23*rand()),c=Math.cos(a),s=Math.sin(a);
        const length=.023+rand()*.022,width=length*(.18+.10*rand());
        const climb=.85*rand()-.5+lat*.18,tilt=rand()*1.34-.67;
        const start=add(node,twig,(f+rand())/8),dir=[c,s,climb];
        const end=add(start,dir,length),base=add(start,dir,length*.26),tip=add(start,dir,length*.61);
        const side=[-s,c,tilt],colour=rand()<.61?37:rand()<.77?38:36;
        const shade=Math.round(162+rand()*58+lat*18);
        // Two curved halves meet on the bright central rib.
        base[2]-=.0014;
        tip[2]-=.0023;
        face([start,add(base,side,-width),add(tip,side,-width*.88),end],colour,15,shade);
        face([start,end,add(tip,side,width*.91),add(base,side,width)],colour,15,shade+14);
      }
    }
  }
}

export function architectureModels({make,face,rod,tube,box,round}){
  const rail=(a,b,r,c=zinc)=>rod(a,b,r,c,6,r,METAL);
  // A sill projects forward from the wall. The two visible faces share a
  // lip. In a long block that avoids hundreds of unseen faces per storey.
  function sill(x,y,z,w,c=cream){
    const side=Math.sign(y),a=x-w,b=x+w,l=y+side*.019,f=z-.011;
    face([[a,l,f],[b,l,f],[b,l,z],[a,l,z]],c,STONE,198);
    face([[a,l,z],[b,l,z],[b,y,z],[a,y,z]],c,STONE);
  }
  function windows(x0,x1,y,h,n,f,skip=0){
    const dx=(x1-x0)/n,dz=h/f;
    for(let i=0;i<n;i++)for(let j=skip;j<f;j++)
      sill(x0+dx*(i+.5),y,(j+.18)*dz,dx*.35);
  }
  function entry(x,y,c,w=.078,h=.232){
    box(x-w-.032,x+w+.032,y-.094,y+.008,.006,.041,sand,STONE);
    box(x-w-.012,x+w+.012,y-.025,y+.005,.04,h+.011,cream,STONE);
    box(x-w,x+w,y-.03,y-.024,.04,h,c,WOOD);
    for(const s of [-1,1]){
      const a=x+s*w*.49;
      box(a-w*.364,a+w*.364,y-.035,y-.029,h*.55,h*.94,32,GLASS);
      box(a-w*.355,a+w*.355,y-.034,y-.029,.056,h*.48,c,WOOD);
    }
    rail([x+w*.74,y-.043,.109],[x+w*.74,y-.043,.141],.005,gold);
    rail([x+w*.74,y-.043,.116],[x+w*.74,y-.022,.116],.005,gold);
  }
  function drain(x,y,h){
    const Y=y-.014;
    rail([x,Y,.07],[x,Y,h-.052],.010);
    rail([x,Y,.07],[x,Y-.038,.047],.009);
    rail([x,Y,h-.052],[x,Y-.028,h-.018],.010);
    for(let z=.14;z<h-.06;z+=.42)tube(2,[x,Y,z],.013,.013,.012,iron,{n:6,cap:-1,k:METAL});
  }
  function balcony(x,y,z,w,modern){
    const l=x-w,r=x+w,f=y-(modern?.166:.116);
    box(l,r,f,y+.004,z-.021,z,modern?9:cream,STONE);
    for(const a of [l,r]){
      rail([a,y,z+.092],[a,f,z+.092],.005,iron);
      rail([a,f,z],[a,f,z+.092],.005,iron);
    }
    rail([l,f,z+.09],[r,f,z+.09],.006,modern?12:iron);
    if(modern)face([[l,f,z],[r,f,z],[r,f,z+.085],[l,f,z+.085]],25,GLASS);
    else for(let j=1;j<9;j++){
      const a=l+(r-l)*j/9;
      rod([a,f,z],[a,f,z+.09],.0035,iron,4);
    }
  }
  function ridge(x0,x1,z,y=0,c=16){
    rod([x0,y,z],[x1,y,z],.018,c,8,.018,10);
  }
  for(const [name,[w,d,h,n,f,x=0]] of Object.entries(houses))make('arch'+name,()=>{
    const low=f<3,l=x-w,r=x+w,old=['house1','house2','smithy'].includes(name);
    if(old||name==='cottage1'){
      windows(l,r,-d,h,n,f);
      windows(l,r,d,h,n,f);
      const z=({house1:.765,house2:.985,cottage1:.685,smithy:.625})[name];
      if(name!=='cottage1')ridge(l-.05,r+.05,z);
      else{
        // Half-timbered gables and a tie across the thatched ridge.
        for(let i=0;i<=6;i++){
          const a=l+i*2*w/6;
          box(a-.009,a+.009,-d-.009,-d+.005,.024,.17,46,WOOD);
          if(i>0&&i<6)rail([a,-.079,z-.067],[a,.079,z-.067],.012,46);
        }
      }
    }
    const y=name==='tower1'?-.42:name==='slab'?-.31:-d;
    if(name!=='office'&&name!=='smithy'){
      const u=name==='cottage1'?.075:name==='eco'?-.185:name==='funkis'?-.055:x;
      if(y<-d)box(u-.106,u+.106,y,-d,.014,.249,12,METAL);
      entry(u,Math.min(y,name==='house1'?-.313:y),name==='house1'||name==='villa'?green:old?6:32,
        low?.064:.093,low?.206:.237);
    }
    if(low){
      if(name==='house2')for(const u of [l+.024,r-.024])drain(u,-d,h-.06);
      if(name!=='cottage1'){
        const chimney=({house1:[.18,.08,.82],house2:[-.22,.06,1.04],smithy:[.2,.1,.756],villa:[-.12,.05,.492]})[name];
        if(chimney){
          const [X,Y,Z]=chimney;
          box(X-.068,X+.068,Y-.068,Y+.068,Z-.023,Z+.006,sand,STONE);
          for(const j of [-.03,.03])tube(2,[X+j,Y,Z],.022,.026,.043,6,{n:8,cap:iron,k:30});
        }
      }
      return;
    }
    // Paired fascias on the ends and the rain screen around the roof edge.
    for(const a of [l,r])box(a-.016,a+.016,-d-.003,d+.003,.017,h,12,METAL);
    box(l-.023,r+.023,-d-.027,d+.027,h-.011,h+.013,slate,METAL);
    for(let j=1;j<f;j++){
      const z=h*j/f;
      box(l,r,d-.004,d+.021,z-.014,z+.017,12,METAL);
      if(name==='office'){
        box(l,r,-d-.024,-d+.003,z-.011,z+.011,23,METAL);
      }else if(name==='slab'||name==='tower1'||name==='funkis'||name==='eco'){
        const a=name==='tower1'||name==='slab'?0:name==='eco'?-.22:.28;
        balcony(a,-d,z,name==='tower1'?.222:name==='slab'?.31:.177,true);
      }
    }
    if(name==='office'){
      for(const a of [l,r])for(let i=1;i<7;i++){
        const b=d*(2*i/7-1);
        box(a-.013,a+.013,b-.006,b+.006,.021,h,12,METAL);
      }
      for(const a of [-.203,-.119])rail([a,-.58,.121],[a,-.58,.218],.006,12);
      box(-.49,.18,-.591,-.545,.025,.048,sand,STONE);
    }
  });
  for(const [name,y,parts] of [
    ['row2',-.33,[[-.61,.04,.6,4,2],[.04,.61,.74,3,3]]],
    ['row3',-.35,[[-.61,-.2,1.07,3,4],[-.2,.23,.815,3,3],[.23,.61,1.07,3,4]]],
    ['block',-1.10,[[-1.18,1.18,1.24,12,5]]]
  ])make('arch'+name,()=>{
    const block=name==='block';
    for(const [l,r,h,n,f] of parts){
      windows(l,r,y,h,n,f,block?0:1);windows(l,r,-y,h,n,f);
      drain(l+.017,y,h-.05);
      box(l,r,y-.022,y+.005,h-.075,h-.048,cream,STONE);
      if(block)for(const y of [-.87,.87])ridge(-.99,.99,h+.345,y);
      else ridge(l,r,h+(name==='row3'?.405:.385));
    }
    if(block){
      for(const x of [-.79,0,.79]){
        entry(x,y,green,.096,.222);
        balcony(x,y,.27,.15,false);
        balcony(x,y,.766,.15,false);
      }
      for(const a of [-1.18,1.18])for(let j=1;j<=5;j++){
        const z=1.24*j/5-.058;
        box(a-.019,a+.019,-1.1,1.1,z,z+.016,j===5?cream:sand,STONE);
      }
    }else{
      entry(.014,y-.014,green,.073,.262);
      for(const a of [-.35,.35])balcony(a,y,.313,.144,false);
    }
  });
  make('archcorner',()=>{
    windows(-.58,.58,.52,1.3,6,5);
    windows(.02,.58,-.2,1.3,3,5);
    for(let j=1;j<5;j++)balcony(.305,-.20,j*.26,.159,false);
    entry(-.102,-.54,32);
    drain(.558,-.2,1.24);
    for(const z of [.264,1.29,1.438])tube(2,[-.44,-.44,z],.211,.215,.025,cream,{n:10,k:STONE,cap:-1});
  });
  for(const name of ['church','church2'])make('arch'+name,()=>{
    const big=name==='church2',d=big?.39:.32,h=big?.634:.52;
    const l=big?-.549:-.45,r=big?1.159:.95;
    for(const s of [-1,1]){
      const y=s*d;
      box(l,r,y-.041,y+.041,.02,.092,sand,STONE);
      for(let j=0;j<=5;j++){
        const x=l+(r-l)*j/5;
        box(x-.036,x+.036,y-.056,y+.056,.072,h*.72,big?6:cream,big?30:STONE);
        box(x-.045,x+.045,y-.065,y+.065,h*.72,h*.72+.027,sand,STONE);
        box(x-.030,x+.030,y-.031,y+.031,h*.72,h-.05,big?5:cream,big?30:STONE);
        if(j===0||j===5)continue;
        const X=x-(r-l)/10;
        box(X-.073,X+.073,y-.025,y+.025,h*.12,h*.164,sand,STONE);
      }
      rail([l,y*1.16,h-.091],[r,y*1.16,h-.091],.016);
    }
  });
  make('archmarket',()=>{
    // Wooden fruit boxes behind the counter and a stool beside the stall.
    // Front and rear queues keep their existing paths down the centre.
    for(const [x,y,z] of [[-.76,-.07,0],[-.76,.18,0],[-.76,.18,.181],[.776,.185,0]]){
      box(x-.128,x+.128,y-.104,y+.104,z+.014,z+.054,oak,WOOD);
      for(const s of [-1,1]){
        const u=x+s*.128,v=y+s*.105;
        box(u-.011,u+.011,y-.115,y+.115,z+.031,z+.189,oak,WOOD);
        for(let j=0;j<2;j++)box(x-.133,x+.133,v-.011,v+.011,z+.066+j*.069,z+.117+j*.069,21,WOOD);
      }
      for(const i of [-1,0,1])for(const j of [-1,1]){
        const c=x<0?37:j===1?27:29;
        round([[.037,.169,c],[.038,.197,c],[.018,.224,c],[.003,.225,c]],{x:x+i*.073,y:y+.045*j,z,n:7});
      }
    }
    for(const x of [-.416,-.16,.093]){
      rod([x,-.031,.252],[x,-.031,.402],.006,46);
      box(x-.064,x+.064,-.037,-.025,.333,.404,34);
      box(x-.043,x+.043,-.04,-.037,.373,.379,cream);
      box(x-.018,x+.018,-.04,-.037,.355,.361,cream);
    }
  });
  // Each paved quarter is drawn in the same orientation as the map shader.
  // The cut at the crossing lines up with its painted stripes.
  make('archkerb',()=>{
    for(const swap of [false,true]){
      const block=(l,r,b,f,z,h,c,k)=>swap?box(b,f,l,r,z,h,c,k):box(l,r,b,f,z,h,c,k);
      for(let i=0;i<7;i++){
        const a=i*.142;
        block(-a-.140,-a,-1.244,-1.195,.017,.049,i%2?53:9,STONE);
      }
      block(-1.156,-.996,-1.244,-1.195,.017,.031,53,STONE);
      block(-1.217,-1.158,-1.244,-1.195,.017,.049,53,STONE);
      block(-.912,-.764,-1.308,-1.245,.021,.029,iron,METAL);
      for(let i=0;i<7;i++){
        const x=-.907+.021*i;
        block(x,x+.01,-1.309,-1.247,.029,.033,42,METAL);
      }
    }
    box(-1.243,-1.217,-1.243,-1.217,.017,.048,9,STONE);
  });
  for(const [name,[l,r,y,h]] of Object.entries(halls))make('arch'+name,()=>{
    const w=r-l,m=(r+l)/2;
    const c=({hall:32,hallpv:32,coal:zinc,gasst:12})[name]||10;
    for(const x of [l+.023,r-.023])drain(x,y,h);
    box(l-.025,r+.025,y-.032,y+.012,h-.036,h-.004,c,METAL);
    // Loading bay with roller tracks, slats, folding handles and a light.
    const x=m+w*.222,z=Math.min(h-.067,.373),b=Math.min(.181,w*.17);
    box(x-b,x+b,y-.029,y,.023,z,c,METAL);
    for(let j=1;j<8;j++){
      const t=.023+(z-.023)*j/8;
      box(x-b,x+b,y-.036,y-.029,t,t+.006,23,METAL);
    }
    for(const side of [-1,1]){
      const X=x+side*b;
      box(X-.012,X+.012,y-.041,y+.005,.009,z,slate,METAL);
      box(x+side*b*.5-.036,x+side*b*.5+.036,y-.038,y-.022,.095,.105,iron,METAL);
    }
    box(x-b-.014,x+b+.014,y-.067,y+.009,z,z+.021,slate,METAL);
    box(x-.074,x+.074,y-.055,y-.022,z-.014,z,47,13);
    if(h>.49)for(let i=0;i<6;i++){
      const X=l+w*.13+.034*i;
      box(X,X+.015,y-.026,y+.004,.20,h-.112,23,METAL);
    }
  });
  make('archsolar',()=>{
    // The panel faces have twenty bays. Clamp the perimeter and each
    // adjoining pair to a continuous extrusion over the existing legs.
    for(let i=0;i<5;i++){
      const y=-.86+i*.42;
      rail([-1.2,y,.06],[1.2,y,.06],.006,11);
      rail([-1.2,y+.27,.22],[1.2,y+.27,.22],.006,11);
      rail([-1.20,y+.2,.169],[1.20,y+.2,.169],.009,10);
      for(let j=0;j<=10;j++){
        const x=-1.2+j*.24;
        rod([x,y,.06],[x,y+.27,.22],.004,11,4,.004,METAL);
      }
      for(const x of [-1,-.33,.33,1]){
        rail([x,y+.20,.022],[x,y+.046,.079],.009);
        box(x-.039,x+.039,y+.168,y+.232,.001,.025,sand,STONE);
      }
    }
    for(let i=0;i<4;i++)box(1.23,1.35,-.112,-.10,.049+i*.022,.06+i*.022,zinc,METAL);
  });
  make('archbattery',()=>{
    for(const y of [-.42,.08])for(const x of [-.6,-.18,.24,.66]){
      for(const u of [-.142,.142])box(x+u-.008,x+u+.008,y-.018,y+.01,.015,.234,slate,METAL);
      for(let j=0;j<4;j++)box(x-.112,x+.112,y-.025,y+.005,.056+j*.026,.067+j*.026,17,METAL);
    }
  });
  for(const name of ['tower','towersea'])make('arch'+name,()=>{
    const sea=name==='towersea',base=sea?.56:.05;
    for(const z of [base+.36,base+1.24,base+2.18]){
      const r=(sea?.101:.091)-(z-base)*.0145;
      tube(2,[0,0,z],r,r,.013,12,{k:METAL,n:14,cap:-1});
    }
    if(sea){
      const point=(i,h)=>[.187*Math.cos(i*Math.PI/6),.187*Math.sin(i*Math.PI/6),h];
      for(let i=0;i<12;i++){
        if(i!==9)for(const z of [.614,.668])rail(point(i,z),point(i+1,z),.004,28);
        rail(point(i,.54),point(i,.67),.005,28);
      }
      for(const x of [-.016,.098])rail([x,-.18,.007],[x,-.18,.662],.01,28);
      for(let j=1;j<8;j++)rail([-.016,-.18,j*.071],[.098,-.18,j*.071],.006,28);
    }
    box(-.032,.032,.073,.1,base,base+.174,12,METAL);
    box(-.025,.025,.099,.102,base+.008,base+.163,zinc,METAL);
  });
  make('archtree1',()=>canopy(rod,face,false));
  make('archtree2',()=>canopy(rod,face,true));
}

// Bound both vertex cost and draw calls. The camera can approach from any
// direction, so the closest plots win regardless of town enumeration order.
export function createArchitecture(){
  const parts=[],kerbs=[],trees=[],near=[];
  function set(items,plots){
    parts.length=kerbs.length=trees.length=0;
    for(const p of items.values()){
      if(p.t0>=1e8||p.t1>0||p.s<=0)continue;
      if(shapes.has(p.m))parts.push({p,m:'arch'+p.m,d:0});
      if(p.m==='tree1'||p.m==='tree2')trees.push({p,m:'arch'+p.m,d:0});
    }
    for(const p of plots.values())if(p.age>=2)kerbs.push({p,m:'archkerb',d:0});
  }
  function draw({cur,T,small,high,emit}){
    if(cur.d>35)return;
    for(const batch of [parts,kerbs,trees]){
      const foliage=batch===trees;
      if(foliage&&cur.d>19)continue;
      const limit=foliage?(high?small?5:10:3):(high?small?16:36:10);
      const r=foliage?Math.min(8,4+cur.d*.9):Math.min(11,5+.42*cur.d);
      near.length=0;
      for(const a of batch){
        const p=a.p;
        if(T<p.t0+.8)continue;
        const dx=p.x-cur.x,dy=p.y-cur.y;
        if(Math.abs(dx)>r||Math.abs(dy)>r)continue;
        a.d=dx*dx+dy*dy;
        if(a.d<=r*r)near.push(a);
      }
      near.sort((a,b)=>a.d-b.d);
      for(let i=0;i<Math.min(limit,near.length);i++){
        const {p,m}=near[i];
        const yaw=foliage?p.a+p.seed*2*Math.PI:p.a;
        emit(m,p.x,p.y,p.z,batch===kerbs?1:p.s,yaw,-9,0,p.A||WHITE,p.B||WHITE,p.t,p.seed);
      }
    }
  }
  return {set,draw};
}
