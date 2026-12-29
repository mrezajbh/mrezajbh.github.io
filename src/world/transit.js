// Close views of road traffic. The simulation always keeps its original vehicle
// class, lane clearance and engine. These variants only change the mesh.
export function bodyOf(kind,t,works,variation){
  if(kind==="car")return t<11?"oldcar":t>=13&&variation<.42?"estate":"saloon";
  if(kind!=="lorry"||t<12)return kind;
  if((works?.ammonia||works?.efuel)&&variation<.75)return "tankTruck";
  if(works?.sea?.length&&variation<.75)return "towerTruck";
  return variation<.18?"tankTruck":"boxTruck";
}

// Coordinates in a vehicle's own frame. +x points along the street.
export function trafficModels({make,box,tube,rod,face}){
  const paint=9,glazing=17,steel=11,black=34,glass=32,white=45,red=27,amber=28;
  // Flat details just proud of the body, e.g. lights and door panels.
  const end=(x,y,w,z,h,c,k=0)=>{
    const a=y-Math.sign(x)*w/2,b=2*y-a;
    face([[x,a,z],[x,b,z],[x,b,z+h],[x,a,z+h]],c,k);
  };
  const wheel=(x,r,span)=>{
    for(const d of [-1,1]){
      const y=d*span;
      tube(1,[x,y-.008,r],r,r,.016,black,{n:10,k:25});
      tube(1,[x,y+d*.009-.0015,r],r*.55,r*.55,.003,steel,{n:7,k:26});
    }
  };
  const lights=(x,z)=>{
    for(const d of [-1,1]){
      end(x,d*.032,.018,z,.009,47,13);
      end(-x,d*.032,.019,z,.011,red,31);
    }
    end(-x,0,.026,z-.006,.008,white);
  };
  for(const wagon of [false,true])make(wagon?"estate":"saloon",()=>{
    box(-.108,.108,-.043,.043,.018,.026,black);
    box(-.11,.11,-.046,.046,.026,.049,0,paint,.003);
    box(-.107,.107,-.043,.043,.049,.056,0,paint,.006);
    // Inclined screens and pillars, luggage rails on the longer estate.
    const b=wagon?-.102:-.085,r=wagon?-.092:-.050,h=wagon?.087:.081;
    face([[b,.037,.056],[b,-.037,.056],[r,-.032,h],[r,.032,h]],glass,glazing);
    face([[.063,-.037,.056],[.063,.037,.056],[.029,.032,h],[.029,-.032,h]],glass,glazing);
    for(const d of [-1,1]){
      const side=[[b,.037*d,.056],[.063,.037*d,.056],[.029,.032*d,h],[r,.032*d,h]];
      face(d<0?side:side.reverse(),glass,glazing);
      for(const [x,X] of [[b,r],[-.011,-.011],[.063,.029]])
        rod([x,.037*d,.055],[X,.032*d,h],.0026,0,5,.0026,paint);
      if(wagon)rod([r,.024*d,h+.006],[.024,.024*d,h+.006],.002,steel);
      box(.037,.048,d*.042-.006,d*.042+.006,.055,.062,black,0,.001);
    }
    box(r-.003,.032,-.034,.034,h,h+.006,0,paint,.003);
    for(const x of [-.068,.068])wheel(x,.020,.041);
    end(.1105,0,.037,.029,.010,black);
    lights(.1105,.036);
  });
  for(const kind of ["boxTruck","tankTruck","towerTruck"])make(kind,()=>{
    box(-.196,.196,-.041,.041,.028,.052,black);
    for(const x of [-.150,-.087,.147])wheel(x,.029,.046);
    box(.101,.199,-.05,.05,.044,.086,0,paint,.003);
    box(.103,.196,-.046,.046,.086,.121,glass,glazing,.005);
    box(.100,.193,-.046,.046,.121,.133,0,paint,.006);
    box(.099,.124,-.046,.046,.084,.123,0,paint,.003);
    for(const d of [-1,1]){
      rod([.197,.046*d,.083],[.191,.042*d,.122],.004,0,4,.004,paint);
      box(.173,.186,.05*d-.006,.05*d+.006,.092,.11,black);
    }
    end(.200,0,.055,.062,.019,black);
    end(.201,0,.053,.070,.003,steel);
    box(-.200,.200,-.048,.048,.035,.045,steel);
    lights(.201,.047);
    box(-.198,.083,-.051,.051,.056,.066,steel);
    if(kind==="tankTruck"){
      tube(0,[-.174,0,.11],.047,.047,.232,white,{n:14,k:26,cap:-1});
      for(const d of [-1,1]){
        const x=d<0?-.174:.058;
        rod([x,0,.11],[x+d*.018,0,.11],.047,white,14,.033);
        tube(0,[x+d*.018-.002,0,.11],.033,.033,.004,white,{n:14});
        const start=-.058+.085*d;
        tube(0,[start-.008,0,.11],.048,.048,.016,31,{n:14,cap:-1});
        tube(2,[start,0,.156],.013,.013,.008,steel,{n:8});
        rod([-.172,d*.046,.075],[.061,d*.046,.075],.004,steel);
      }
      box(-.173,.063,-.010,.010,.155,.16,steel);
    }else if(kind==="towerTruck"){
      // A section of a wind tower with an open centre, resting on two chocks.
      tube(0,[-.197,0,.112],.046,.042,.28,white,{n:14,k:23,cap:-1});
      for(const x of [-.153,.038]){
        box(x-.011,x+.011,-.052,.052,.065,.09,amber);
        tube(0,[x-.005,0,.112],.047,.047,.01,29,{n:14,cap:-1});
      }
    }else{
      box(-.198,.081,-.051,.051,.066,.160,49,23,.001);
      for(const d of [-1,1]){
        for(let x=-.187;x<.08;x+=.026)
          rod([x,.051*d,.067],[x,.051*d,.157],.002,25,4);
        end(-.199,d*.024,.042,.072,.082,43);
        end(-.200,d*.013,.0035,.073,.080,steel);
      }
    }
  });
}
