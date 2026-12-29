// Close-view illustrations. All offsets are in the same model coordinates as
// the packed buildings. The access path faces local -Y. No capacity, power,
// staffing or engineering dimensions are inferred from these miniatures.
const WHITE=[1,1,1], TAU=2*Math.PI;
const BLACK=34,CAST=10,STEEL=11,SILVER=12,GLASS=32,BLUE=30,DARK=26,RED=27,
  CREAM=33,GOLD=28,IRON=17,BOARD=20,TIMBER=19,STONE=9;
const CRANK=.137, HUB=[-.73,-.193,.403], FAN=[-.895,0,.543];

export function industryModels(k){
  const {make,box,tube,rod,round,face,hue}=k;
  // These colors are shared with plasma, traffic and the districts.
  // Request them by value so the kit's registration order is immaterial.
  const COPPER=hue('#c8743c'),TEAL=hue('#4f9788'),GREEN=hue('#5fd08a');
  const pipe=(c,r,...p)=>{
    for(let i=1;i<p.length;i++){
      const a=p[i-1],b=p[i];
      rod(a,b,r,c,12,r,26);
      if(i+1<p.length)tube(2,[b[0],b[1],b[2]-r],r*1.04,r*1.04,r*2,c,{n:12,k:26});
    }
  };
  const lamp=(x,y,z)=>{
    tube(2,[x,y,.046],.025,.016,z,CAST,{n:6});
    rod([x,y,z],[x,y-.16,z],.017,CAST);
    box(x-.056,x+.056,y-.205,y-.115,z-.034,z+.014,CAST);
    box(x-.036,x+.036,y-.19,y-.126,z-.046,z-.035,47,13);
  };
  function dial(x,y,z){
    tube(1,[x,y,z],.065,.065,.044,CAST,{n:18,k:26,cap:CREAM});
    for(let j=0;j<11;j++){
      const a=j*TAU/14-TAU/9;
      const p=r=>[x+Math.cos(a)*r,y-.002,z+Math.sin(a)*r];
      rod(p(j%2?.049:.044),p(.057),.002,j<3?RED:BLACK,4);
    }
    rod([x,y-.006,z],[x+.024,y-.006,z+.032],.004,RED,4);
    tube(1,[x,y-.011,z],.009,.009,.021,CAST,{n:8,k:26});
    rod([x,y+.018,z-.135],[x,y+.018,z-.04],.012,STEEL);
  }
  function base(industrial){
    box(-1.36,1.36,-.715,.35,-.21,.045,industrial?STONE:TIMBER,industrial?28:27);
    if(industrial){
      for(const y of [-.685,-.31])box(-1.31,1.31,y,y+.026,.046,.048,GOLD);
      for(let i=0;i<7;i++){
        const x=-1.24+i*.085;
        face([[x,-.266,.049],[x+.035,-.266,.049],[x+.102,-.20,.049],[x+.067,-.20,.049]],BLACK);
      }
    }else{
      for(let i=0;i<8;i++){
        const x=-1.346+i*.337;
        box(x,x+.331,-.714,.34,.045,.055,i%3===0?21:BOARD,27);
      }
    }
  }
  // Cooling skid, paired pipe rack, valves and a pressure vessel. The
  // swept fan is separate from the shroud so it can coast at a fixed angle.
  make('indProcess',()=>{
    base(true);
    box(-1.235,-.555,-.265,.265,.046,.481,TEAL);
    for(let j=0;j<5;j++)box(-1.16,-.63,-.286,-.264,.13+j*.055,.154+j*.055,CAST);
    tube(2,[FAN[0],0,.469],.261,.261,.049,BLACK,{n:28});
    tube(2,[FAN[0],0,.475],.268,.268,.096,STEEL,{n:28,cap:-1,k:26});
    // Grille above the fan, clear of the sweeping blades and shaft cap.
    for(let i=0;i<14;i++){
      const a=i*TAU/14,x=.268*Math.cos(a),y=.268*Math.sin(a);
      rod([FAN[0]+x,y,.57],[FAN[0],0,.606],.005,CAST,5,.005,26);
    }
    for(const r of [.115,.203]){
      const z=.606-.036*r/.268;
      tube(2,[FAN[0],0,z],r,r,.01,CAST,{n:24,k:26,cap:-1});
    }
    for(const x of [-.43,.44]){
      for(const y of [-.10,.137])box(x-.022,x+.022,y-.022,y+.022,.049,.714,CAST);
      for(const z of [.286,.682])box(x-.024,x+.024,-.174,.20,z,z+.034,STEEL);
    }
    rod([-.43,.15,.13],[.44,.15,.546],.021,IRON);
    rod([-.43,.15,.546],[.44,.15,.13],.021,IRON);
    for(const [z,y,c] of [[.352,-.10,BLUE],[.362,.088,SILVER],[.758,.095,COPPER],[.762,-.092,CREAM]]){
      pipe(c,.039,[-.62,y,z], [.79,y,z]);
      for(const x of [-.28,.235]){
        // Paired flanges with bolts around the exposed pipe joints.
        for(const d of [0,.028])tube(0,[x+d,y,z],.059,.059,.018,IRON,{n:12,k:26});
        for(let i=0;i<6;i++){
          const a=i*TAU/6,Y=y+.049*Math.cos(a),Z=z+.049*Math.sin(a);
          tube(0,[x-.008,Y,Z],.006,.006,.062,SILVER,{n:5,k:26});
        }
      }
      if(z>.6)pipe(c,.039,[-.62,y,z],[-.62,y,.46]);
    }
    round([[.17,.055,CAST],[.17,.126,SILVER],[.215,.20,SILVER],[.215,.787,TEAL],
      [.215,.861,SILVER],[.19,.94,SILVER],[.11,1.013,SILVER],[.005,1.036,SILVER]],{x:.906,n:26,k:26});
    for(const z of [.307,.701])tube(2,[.906,0,z],.223,.223,.026,IRON,{n:26,cap:-1,k:26});
    // Hand wheel, spindle, cast socket and the three radial spokes.
    tube(1,[.49,-.231,.352],.015,.015,.132,STEEL,{n:8,k:26});
    tube(1,[.49,-.197,.352],.038,.038,.094,BLUE,{n:10,k:26});
    const rim=a=>[.49+.081*Math.cos(a),-.229,.352+.081*Math.sin(a)];
    for(let i=0;i<18;i++){
      rod(rim(i*TAU/18),rim((i+1)*TAU/18),.008,RED,6,.008,26);
      if(i%6===0)rod(rim(i*TAU/18),[.49,-.229,.352],.007,RED,5,.007,26);
    }
    pipe(STEEL,.033,[.91,0,.98],[.91,0,1.175],[.91,.54,1.175],[.91,.54,.11]);
    for(const x of [1.149,1.276])rod([x,-.052,.05],[x,-.052,1.05],.013,GOLD);
    for(let i=0;i<8;i++)rod([1.145,-.052,.136+i*.11],[1.28,-.052,.136+i*.11],.011,GOLD,4);
    box(-.213,.167,-.243,-.154,.121,.398,IRON);
    box(-.191,.147,-.252,-.242,.216,.375,DARK);
    box(-.166,.026,-.258,-.253,.244,.347,43,24);
    for(let i=0;i<8;i++){
      const x=-.15+i*.02,h=.018+.044*(.5+.5*Math.cos(i));
      box(x,x+.012,-.261,-.258,.257,.257+h,i===5?RED:GREEN,13);
    }
    for(const x of [-.132,-.018,.092])tube(1,[x,-.258,.167],.023,.023,.02,x<0?GREEN:RED,{n:6});
    dial(.893,-.237,.594);lamp(-1.26,.187,1.05);
  });
  make('indFan',()=>{
    tube(2,[0,0,-.045],.065,.05,.083,STEEL,{n:10});
    const tip=(a,r,h)=>[r*Math.cos(a),r*Math.sin(a),h];
    for(let i=0;i<6;i++){
      const a=i/6*TAU;
      face([tip(a,.048,-.018),tip(a+.084,.24,-.018),tip(a+.39,.228,.017),tip(a+.56,.049,.01)],SILVER);
    }
  });
  // Transformer skids by a substation, solar field, battery or turbine.
  make('indPower',()=>{
    base(true);
    for(const x of [-.88,.88]){
      box(x-.31,x+.31,-.259,.234,.05,.454,25);
      for(let i=0;i<7;i++)box(x-.26+i*.082,x-.23+i*.082,-.30,-.24,.118,.41,STEEL);
      for(const u of [-.204,0,.204]){
        round([[.045,.452,CAST],[.035,.488,CREAM],[.054,.552,CREAM],[.035,.567,CREAM],
          [.054,.627,CREAM],[.019,.64,COPPER],[.019,.738,COPPER]],{x:x+u,n:6});
        rod([x+u,0,.709],[x+u,.562,.457],.012,BLACK,4);
      }
    }
    box(-.28,.28,-.227,.194,.046,.625,STEEL,26);
    box(-.255,.255,-.246,-.227,.08,.56,45);
    box(-.166,.166,-.25,-.246,.315,.497,GLASS,24);
    for(const x of [-.20,.20]){
      rod([x,-.26,.162],[x,-.26,.252],.009,CAST,6,.009,26);
      for(const z of [.172,.242])rod([x,-.26,z],[x,-.24,z],.008,CAST,6,.008,26);
    }
    for(const x of [-.11,0,.11])box(x-.032,x+.032,-.258,-.251,.363,.451,x===0?28:GREEN,13);
    box(-.301,.301,-.25,.214,.59,.65,RED);
    lamp(-1.265,.174,.973);
  });

  // Steam engine with a sliding yoke. The shaft, crank throw and slot
  // share one phase, including when a single still picture is requested.
  make('indSteam',()=>{
    base(false);
    for(const x of [-.745,-.283,.182])box(x-.08,x+.08,-.185,.177,.055,.398,CAST);
    tube(1,[-.73,-.234,.403],.052,.052,.506,STEEL,{n:8});
    tube(0,[-.284,-.195,.403],.127,.127,.573,TEAL,{n:12});
    for(const x of [-.28,.224])tube(0,[x,-.195,.403],.147,.147,.05,COPPER,{n:12});
    box(.406,1.188,-.263,.29,.055,.275,5);
    tube(0,[.409,.018,.485],.241,.241,.782,CAST,{n:24,k:26});
    for(const x of [.426,.78,1.105])tube(0,[x,.018,.485],.25,.25,.053,COPPER,{n:24,cap:-1,k:26});
    tube(2,[.924,0,.64],.10,.079,.52,BLACK,{n:10});
    tube(2,[.924,0,1.124],.115,.115,.063,COPPER,{n:10});
    pipe(COPPER,.039,[.591,0,.639],[.591,0,.906],[.046,0,.906],[.046,-.195,.906],[.046,-.195,.447]);
    dial(.719,-.248,.554);
    for(const x of [-1.207,-.37,.337,1.23])rod([x,-.362,.05],[x,-.362,.312],.016,IRON);
    rod([-1.207,-.362,.31],[1.23,-.362,.31],.016,COPPER);
  });
  const wheel=k.I.length;
  make('indWheel',()=>{
    tube(1,[0,-.067,0],.073,.073,.15,COPPER,{n:10});
    for(let i=0;i<18;i++){
      const a=i*TAU/18,b=(i+1)*TAU/18;
      const at=(r,t)=>[r*Math.cos(t),0,r*Math.sin(t)];
      rod(at(.316,a),at(.316,b),.039,RED,6);
      if(i%3===0)rod(at(.046,a),at(.315,a),.022,RED,6);
    }
    tube(1,[CRANK,-.132,0],.032,.032,.144,SILVER,{n:8});
  });
  const rest=k.I.slice(wheel);
  make('indStop',()=>k.I.push(...rest));
  make('indYoke',()=>{
    for(const x of [-.052,.052])box(x-.017,x+.017,-.103,-.063,-.188,.188,COPPER);
    for(const z of [-.182,.182])box(-.074,.074,-.103,-.063,z-.016,z+.016,COPPER);
    tube(0,[.058,-.081,0],.029,.029,.595,SILVER,{n:8});
  });

  // A timber grain platform for the first decades, with flour sacks,
  // a weathered chute, barrel hoops and braces under the loading canopy.
  make('indMill',()=>{
    base(false);
    for(const x of [-1.218,-.285]){
      box(x-.038,x+.038,.061,.14,.05,.947,TIMBER);
      rod([x,.11,.584],[x,-.292,.875],.028,TIMBER,4);
    }
    for(let i=0;i<7;i++){
      const x=-1.337+i*.168;
      face([[x,-.344,.85],[x+.164,-.344,.85],[x+.164,.316,1.01],[x,.316,1.01]],i%2?20:35,27);
    }
    for(const [x,y,z] of [[-1.026,-.109,0],[-.68,-.103,0],[-.348,-.118,0],[-.86,-.119,.303]]){
      round([[.1,.055,2],[.159,.134,2],[.14,.291,2],[.033,.352,19],[.04,.38,2],[.072,.41,2],[0,.43,2]],{x,y,z,n:7});
    }
    for(const x of [.311,.749]){
      round([[.151,.056,BOARD],[.172,.108,CAST],[.181,.14,BOARD],[.18,.307,CAST],
        [.171,.346,BOARD],[.157,.405,BOARD],[.001,.406,BOARD]],{x,y:-.069,n:10});
    }
    for(const x of [.894,1.205])rod([x,-.14,.35],[x,.564,.927],.043,TIMBER,4);
    face([[.895,-.15,.297],[1.205,-.15,.297],[1.205,.564,.884],[.895,.564,.884]],BOARD);
  });
}

// [apron, distance from the local origin to the facade, apron scale].
// The same physical plot can host different buildings as the years pass.
export const SITES={
  mill:['indMill',.65,.53],watermill:['indMill',.72,.56],power1:['indSteam',.57,.82],
  coal:['indProcess',.88,1],woodst:['indProcess',.45,.82],oilst:['indProcess',.49,.84],
  gasst:['indProcess',.79,.75],electro:['indProcess',.86,.88],efuel:['indProcess',.55,.94],
  ammonia:['indProcess',.62,.91],h2st:['indProcess',.48,.76],capture:['indProcess',.51,.55],
  dac:['indProcess',.51,.72],nuclear:['indProcess',1.14,1],solheat:['indProcess',1.05,.90],
  geo:['indProcess',.76,.61],soec:['indProcess',.62,.82],char:['indProcess',.59,.72],
  arc:['indProcess',.94,.79],pyro:['indProcess',.94,.79],split:['indProcess',.94,.79],
  biogas:['indProcess',.65,.70],heatpumps:['indProcess',.44,.62],
  battery:['indPower',.43,.55],solar:['indPower',.86,.76],tower:['indPower',.20,.38],
  tower0:['indPower',.20,.36],hydro:['indPower',.70,.43],abroad:['indPower',.92,.85]
};
const soften=x=>x<=0?0:x>=1?1:x*x*(3-2*x);

export function createIndustry({HANDS,STAND,WALK,WORK}){
  const sites=[],near=[];
  let hands;
  function set(items,view){
    sites.length=0;
    hands=HANDS(view.t);
    for(const [key,p] of items){
      const spec=SITES[p.m];
      if(!spec||p.t>=13||p.t0>=1e8||p.t1>0||p.s<=0||/^p\d/.test(key))continue;
      const [apron,front,scale]=spec,c=Math.cos(p.a),u=Math.sin(p.a),s=p.s*scale;
      const frontY=-front*p.s-.30*s,x=p.x-u*frontY,y=p.y+c*frontY;
      const kind=key.split(/[0-9]/,1)[0],area=view.areas[p.t];
      // Old power houses share a mesh across fuels. Use their actual fuel
      // keys, just as town.js does for smoke. A dark process site is idle.
      const fuel=/^(coal|gasst|woodst|oilst)$/.test(kind);
      const model=fuel&&view.t<10?'indSteam':apron;
      const on=fuel?area.burn[kind]>0:model==='indMill'||kind==='net'||area.light>0;
      sites.push({p,model,s,c,u,x,y,z:p.z+.02,on,d:0});
    }
  }
  function draw({cur,T,small,still,high,crowd,blob,emit}){
    if(cur.d>96||!sites.length)return;
    const radius=cur.d*.65+3,limit=high?(small?5:9):3;
    near.length=0;
    for(const a of sites){
      if(T<a.p.t0+.8)continue;
      a.d=(cur.x-a.x)**2+(cur.y-a.y)**2;
      if(a.d<radius*radius)near.push(a);
    }
    near.sort((a,b)=>a.d-b.d);
    for(let i=0;i<Math.min(near.length,limit);i++){
      const {p,model,s,c,u,x,y,z,on}=near[i],moving=on&&!still;
      const part=(name,X=0,Y=0,Z=0,turn=0,seed=0)=>
        emit(name,x+s*(X*c-Y*u),y+s*(X*u+Y*c),z+s*Z,s,p.a+turn,-9,0,WHITE,WHITE,p.t,seed);
      part(model);
      if(model==='indSteam'){
        // Match the shader's normalized byte exactly so the pin never
        // leaves its slot, including on low quality and stopped frames.
        const seed=Math.floor(p.seed*255)/255;
        const phase=moving?T*2.75+seed*40:0;
        part(moving?'indWheel':'indStop',...HUB,0,seed);
        part('indYoke',HUB[0]+CRANK*Math.cos(phase),HUB[1],HUB[2]);
      }else if(model==='indProcess'){
        part('indFan',...FAN,moving?T*4.3+p.seed*TAU:0);
      }
      if(!crowd||cur.d>68)continue;
      const deck=model==='indMill'||model==='indSteam'?.055:.045;
      const worker=(id,X,yaw,act,f)=>{
        const Y=-.496,h=(id?.413:.44)*s;
        const Xw=x+s*(c*X-u*Y),Yw=y+s*(u*X+c*Y),Zw=z+s*deck;
        crowd.add(hands[id],Xw,Yw,Zw,h,p.a+yaw,act,f,WHITE,p.t);
        blob(Xw,Yw,Zw,.24*h);
      };
      // A round trip along the marked lane, turning towards each
      // machine during the pause. The gait tracks ground distance.
      const t=still?0:(T+p.seed*10)%10,back=t>=5,q=t%5;
      const dx=1.55*soften((q-.3)/3.7);
      const turn=soften(q/.45)*(1-soften((q-3.85)/.45));
      const walk=q>.3&&q<4;
      worker(0,back?.62-dx:dx-.93,Math.PI*.5*(1+(back?turn:-turn)),
        walk?WALK:on?WORK:STAND,walk?dx*9.6/.44:still?1:T*4+p.seed);
      if(high&&i<3&&cur.d<38&&s>.48)
        worker(1,1.035,1.79,on?WORK:STAND,still?0:T*3.6+1.9);
    }
  }
  return {set,draw};
}
