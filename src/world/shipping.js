// Extra fittings share each ship's geometry, so the visiting ships, ferries
// and moored fleet can use the same detail without individual draw calls.
export function shippingModels({make,decorate,box,tube,rod,face,U}){
  const iron=10,glass=32,steel=11,white=45,safety=28;
  const side=(a,b,y,z,h)=>{
    const x0=y>0?b:a,x1=y>0?a:b;
    face([[x0,y,z],[x1,y,z],[x1,y,z+h],[x0,y,z+h]],glass,24);
  };
  const bridge=(x0,x1,y,z,h)=>{
    for(const d of [-1,1]){
      const x=d<0?x0:x1,Y=d*y;
      face([[x,-Y,z],[x,Y,z],[x,Y,z+h],[x,-Y,z+h]],glass,24);
      side(x0,x1,Y,z,h);
      for(const w of [-.65,-.22,.22,.65])rod([x,Y*w,z],[x,Y*w,z+h],.005,white,4);
    }
  };
  const radar=(x,z)=>{
    rod([x,0,z],[x,0,z+.242],.011,steel,6,.007,26);
    // Both the antenna and its pivot float with the ship. Only the
    // scanning bar turns. Its lower edge clears the funnel behind it.
    const start=U.length;
    box(x-.009,x+.009,-.092,.092,z+.169,z+.183,white,33,.002);
    for(let i=start;i<U.length;i+=2)U[i]=Math.round(100*x);
    box(x-.012,x+.012,-.012,.012,z+.232,z+.252,47,13);
  };
  // Follow the rise and narrowing of the packed hull at the bow.
  const rail=(d,row)=>{
    for(const [j,[x,y,z]] of row.entries()){
      rod([x,d*y,z-.022],[x,d*y,z+.055],.004,steel,4,.004,26);
      if(!j)continue;
      const [a,b,c]=row[j-1];
      rod([a,b*d,c+.055],[x,y*d,z+.055],.005,white,4,.005,26);
    }
  };
  const stays=(x,z,y)=>{
    for(const d of [-1,1]){
      rod([x,0,z],[x+.08,y*d,.17],.004,iron,4);
      rod([x,0,z],[x-.08,y*d,.17],.004,iron,4);
    }
  };
  decorate("sailship",()=>{
    stays(-.24,.965,.16);stays(.26,.99,.16);
    for(const [x,z] of [[-.24,1],[.26,1.12]]){
      for(const [Z,y] of [[.56,.258],[.86,.20]])
        rod([x+.068,-y,Z],[x+.068,y,Z],.008,19);
      box(x-.125,x,-.005,.005,z-.073,z-.018,27);
    }
    rod([-.65,0,.135],[-.24,0,.96],.005,19);
    rod([-.24,0,.96],[.26,0,1.07],.005,19);
    rod([.26,0,1.07],[.92,0,.30],.005,19);
    box(-.56,-.34,-.095,.095,.12,.195,19,0,.015);
    box(-.57,-.33,-.10,.10,.195,.211,2);
  });
  decorate("steamship",()=>{
    stays(-.62,.80,.14);stays(.60,.80,.14);
    rod([-.62,0,.85],[.60,0,.85],.004,iron);
    bridge(.097,.283,.103,.37,.045);
    for(const d of [-1,1])for(let x=-.35;x<.3;x+=.108)
      tube(1,[x,d*.132-.004,.25],.022,.022,.008,iron,{n:6,cap:47});
    tube(2,[-.048,0,.8],.05,.05,.009,34);
  });
  decorate("ferry",()=>{
    bridge(.117,.283,.143,.511,.048);
    bridge(-.363,.303,.173,.389,.053);
    radar(.18,.58);
    for(const d of [-1,1]){
      rail(d,[[.31,.221,.167],[.48,.221,.177],[.62,.19,.190],[.78,.086,.205]]);
      const y=d*.202;
      for(let j=0;j<9;j++){
        const x=-.587+.121*j;
        side(x,x+.093,y,.262,.048);
      }
      rod([-.38,y,.344],[-.16,y,.344],.034,29,7);
      rod([.025,y,.344],[.245,y,.344],.034,29,7);
    }
    box(-.242,-.098,-.062,.062,.64,.675,iron);
  });
  for(const green of [false,true])decorate(green?"greenship":"cargo",()=>{
    bridge(-1.243,-.897,.253,.630,.039);
    radar(-.95,.68);
    for(const d of [-1,1]){
      // Walkways, portholes, survival craft and bridge wing lights.
      const y=.224*d;
      rail(d,[[-1.38,.19,.2],[-1.20,.222,.2],[-.94,.244,.2],[-.78,.25,.2]]);
      rail(d,[[.76,.245,.216],[.98,.20,.227],[1.12,.154,.235],[1.31,.048,.25]]);
      rod([-1.18,y,.43],[-.94,y,.43],.015,steel);
      for(const z of [.33,.51])for(const x of [-1.15,-1.05,-.95])
        side(x-.028,x+.028,y,z,.035);
      tube(0,[-1.16,y,.395],.034,.034,.186,29,{n:7});
      box(-.98,-.946,.24*d-.015,.24*d+.015,.68,.709,d===1?27:31,d===1?31:23);
    }
    rod([1.13,0,.211],[1.13,0,.478],.012,steel,6,.007);
    rod([1.13,-.085,.414],[1.13,.085,.414],.009,white);
    if(green)for(const x of [-.6,.95])for(const z of [.23,.93])
      tube(2,[x,0,z],.073,.073,.043,31,{n:12,cap:-1});
    else tube(2,[-1.06,0,.819],.056,.056,.02,iron,{n:10});
  });
  // The trolley rolls between the two rails of the existing gantry.
  make("trolley",()=>{
    box(-.302,.302,-.058,.058,0,.052,safety);
    box(-.213,-.12,-.05,.05,-.107,.001,glass,24);
    box(-.221,-.112,-.055,.055,-.126,-.103,white);
    for(const x of [-.284,.284])box(x-.02,x+.02,-.025,.025,-.027,0,47,13);
  });
  make("hoistCable",()=>rod([0,0,0],[0,0,1],.005,iron,4,.005,26));
  make("liftBox",()=>{
    box(-.118,.118,-.068,.068,0,.11,0,9,.001);
    for(const d of [-1,1])for(let j=0;j<7;j++){
      const x=-.099+.033*j;
      rod([x,.068*d,.007],[x,.068*d,.102],.0028,0,4,.0028,9);
    }
    box(-.107,.107,-.051,.051,.11,.14,safety);
    for(const x of [-.084,.084])box(x-.013,x+.013,-.064,.064,.11,.145,iron);
  });
}
