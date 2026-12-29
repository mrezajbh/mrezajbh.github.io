// Near-field meshes for the same traffic as transit.js. The wheel radius
// belongs to the mesh and the odometer, not the routing or fuel model.
const close={
  saloon:"streetSaloon",estate:"streetEstate",oldcar:"streetVintage",
  boxTruck:"streetFreight",tankTruck:"streetTank",towerTruck:"streetTower",bus:"streetBus"
};
const radius={car:.02,oldcar:.02,lorry:.03,bus:.03};
export const parkedBody=m=>close[m]||m;
export function streetBody(v,cur){
  const m=v.model||v.k;
  return close[m]&&cur.d<24&&Math.hypot(v.p[0]-cur.x,v.p[1]-cur.y)<9?close[m]:m;
}

// Each revolution advances the contact patch by a circumference. Advancing
// the visual clock alone never turns the wheels of a waiting vehicle.
export function wheelPhase(v){
  const r=radius[v.k];
  if(!r)return .5;
  const phase=v.way/(2*Math.PI*r*v.size);
  return phase-Math.floor(phase);
}

export function coachwork({make,face,rod,tube,box,U,P,N,C,K,S,I,v0,q,oct}){
  const paint=9,glazing=24,rubber=25,polished=26,brake=31;
  const dark=34,metal=11,glass=32,white=45,red=27,amber=28;
  const signs=[-1,1];
  const end=(x,y,w,z,h,c,k=0)=>{
    const a=y-Math.sign(x)*w/2,b=2*y-a;
    face([[x,a,z],[x,b,z],[x,b,z+h],[x,a,z+h]],c,k);
  };
  const side=(x0,x1,y,z,h,c,k=0)=>{
    const [a,b]=y<0?[x0,x1]:[x1,x0];
    face([[a,y,z],[b,y,z],[b,y,z+h],[a,y,z+h]],c,k);
  };
  const bar=(p,q,r,c=metal,k=polished)=>rod(p,q,r,c,5,r,k);
  // Rounded panels use shared strip vertices. A crease starts a new strip.
  function strip(n,c,k,vertex,reverse=false){
    const b=v0+P.length/3;
    for(let j=0;j<2;j++)for(let i=0;i<n;i++){
      const [p,normal]=vertex(i,j),o=oct(normal);
      P.push(q(p[0]),q(p[1]),q(p[2]));
      N.push(o[0]*127,o[1]*127);C.push(c);K.push(k);
      S.push(p[2]<.015?160:245);U.push(0,0);
    }
    for(let i=0;i<n;i++){
      const a=b+i,d=b+(i+1)%n;
      if(reverse)I.push(a,a+n,d+n,a,d+n,d);
      else I.push(a,d,d+n,a,d+n,a+n);
    }
  }
  // Each cross section gives the rear, nose, half width, height and corner
  // radius. Flared shoulders follow the same contour as the screens.
  function shell(rows){
    const rim=([a,b,w,z,r])=>Array.from({length:16},(_,i)=>{
      const j=Math.floor(i/4),angle=Math.PI*(1+j*.5+i%4/6);
      const nx=Math.cos(angle),ny=Math.sin(angle);
      return [[(j===0||j===3?a+r:b-r)+nx*r,(j<2?r-w:w-r)+ny*r,z],nx,ny];
    });
    let p=rim(rows[0]);
    for(let i=1;i<rows.length;i++){
      const next=rim(rows[i]),[,,,,,c=0,k=paint]=rows[i-1];
      strip(16,c,k,(j,r)=>{
        const [u,nx,ny]=p[j],v=next[j][0];
        const dz=v[2]-u[2],rise=nx*(u[0]-v[0])+ny*(u[1]-v[1]);
        return [r?v:u,[nx*dz,ny*dz,rise]];
      });
      p=next;
    }
    const [,,,,,c=0,k=paint]=rows[rows.length-1];
    for(let i=0;i<7;i++)face([p[i][0],p[i+1][0],p[14-i][0],p[15-i][0]],c,k);
  }
  function axle(x,r,y,w,classic=false){
    // Narrow outer shoulders, recessed hub, cast rim and swept spokes.
    // Signed-byte model UVs hold the axle and rolling radius in hundredths.
    // This lets the moving vehicle keep a single instanced draw call.
    const start=U.length;
    for(const d of signs){
      const out=y+w,at=(rad,a,offset)=>[x+r*rad*Math.cos(a),d*(out+offset),r+r*rad*Math.sin(a)];
      const band=(u,v,a,b,c,k=polished)=>{
        strip(16,c,k,(i,j)=>{
          const angle=i*Math.PI/8,rad=j?b:a;
          return [at(rad/r,angle,j?v:u),[Math.cos(angle)*(v-u),d*(a-b),Math.sin(angle)*(v-u)]];
        },d>0);
      };
      band(-2*w,-2*w,0,r,dark,rubber);
      band(-2*w,-.002,r,r,dark,rubber);
      band(-.002,0,r,r*.89,dark,rubber);
      band(0,.0007,r*.89,r*.66,dark,rubber);
      band(.0007,.001,r*.66,r*.54,classic?2:12);
      band(.001,.0002,r*.54,0,10);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3,p=[at(.11,a-.34,.0015),at(.57,a+.02,.0015),
          at(.57,a+.27,.0015),at(.11,a+.34,.0015)];
        face(d<0?p:p.reverse(),classic?2:metal,polished);
      }
      band(.0015,.002,r*.17,0,12);
    }
    for(let i=start;i<U.length;i+=2){U[i]=Math.round(100*x);U[i+1]=Math.round(100*r)}
  }
  const fenders=(xs,y,r)=>{
    for(const x of xs)for(const d of signs){
      const point=(j,R)=>[x+R*Math.cos(j*Math.PI/10),y*d,r+R*Math.sin(j*Math.PI/10)];
      for(let j=0;j<10;j++){
        const p=[point(j,r-.0015),point(j,r+.003),point(j+1,r+.003),point(j+1,r-.0015)];
        face(d<0?p:p.reverse(),dark,rubber);
      }
    }
  };
  const plates=(a,b,z)=>{
    for(const x of [a,b]){
      end(x,0,.026,z,.007,white);
      end(x+Math.sign(x)*.0004,-.011,.003,z,.007,30);
    }
  };
  const lights=(tail,nose,z,w=.032)=>{
    for(const d of signs){
      end(nose,w*d,.017,z,.008,metal,polished);
      end(nose+.0004,w*d,.016,z+.002,.004,47,13);
      end(tail,w*d,.017,z,.008,red,brake);
      end(tail-.0005,w*d,.012,z+.003,.0015,white);
    }
  };
  function car(wagon){
    box(-.103,.103,-.030,.030,.013,.042,dark,rubber);
    shell([[-.106,.108,.042,.016,.009,dark,rubber],[-.111,.111,.045,.022,.008],
      [-.110,.110,.046,.039,.008],[-.108,.107,.045,.047,.009],
      [-.103,.095,.041,.052,.009],[-.098,.058,.038,.057,.006]]);
    const b=wagon?-.099:-.077,r=wagon?-.090:-.045,h=wagon?.087:.081;
    shell([[b,.058,.038,.057,.004,glass,glazing],[r,.025,.032,h-.004,.003],
      [r+.003,.022,.031,h,.004],[r+.006,.018,.024,h+.002,.003]]);
    for(const d of signs){
      const y=d*.0465;
      for(const [x,X,c,k,w] of [[b+.002,r+.001,0,paint,.0035],[.056,.023,0,paint,.0025],[-.010,-.010,dark,rubber,.0032]])
        bar([x,.037*d,.056],[X,.031*d,h-.003],w,c,k);
      if(wagon){
        bar([-.059,.038*d,.056],[-.059,.032*d,h-.003],.0016,dark,rubber);
        bar([r+.008,.026*d,h+.003],[.017,.026*d,h+.003],.0018);
      }
      bar([b,.038*d,.057],[.057,.038*d,.057],.001);
      bar([-.047,y,.019],[.047,y,.019],.0018,dark,rubber);
      for(const x of [-.047,-.010,.041]){
        side(x,x+.0008,y,.022,.018,10);
        bar([x,y,.040],[x,d*.0454,.047],.00046,10);
        bar([x,d*.0454,.047],[x,d*.038,.057],.00046,10);
      }
      for(const x of [-.043,-.004])side(x,x+.011,y,.046,.0026,metal,polished);
      bar([.043,d*.037,.059],[.039,d*.048,.060],.0018,dark,rubber);
      box(.034,.042,d*.048-.003,d*.048+.003,.059,.065,0,paint,.001);
      end(-.1115,d*.033,.013,.023,.002,red,brake);
    }
    for(const x of [-.07,.07])axle(x,radius.car,.041,.007);
    fenders([-.07,.07],.047,.02);
    end(.1115,0,.038,.024,.016,dark,rubber);
    for(const z of [.026,.036,.039])end(.112,0,.036,z,.0013,metal,polished);
    plates(-.1115,.1122,.028);
    lights(-.1105,.1105,.039,.030);
  }
  make(close.saloon,()=>car(false));
  make(close.estate,()=>car(true));
  make(close.oldcar,()=>{
    box(-.093,.096,-.031,.031,.023,.038,dark,rubber);
    shell([[-.099,.026,.038,.036,.006],[-.099,.022,.037,.071,.004,glass,glazing],
      [-.096,.020,.035,.098,.003,dark,rubber],[-.095,.019,.034,.105,.006,dark,rubber]]);
    shell([[.020,.093,.027,.033,.005],[.020,.091,.022,.062,.004],[.020,.090,.018,.067,.002]]);
    end(.094,0,.034,.034,.029,dark,rubber);
    for(let j=-4;j<=4;j++)end(.095,j*.004,.001,.035,.027,metal,polished);
    for(const d of signs){
      for(const x of [-.098,-.036,.022])bar([x,d*.037,.070],[x,d*.035,.099],.003,0,paint);
      side(-.036,-.034,d*.039,.036,.035,dark);
      box(-.052,.052,d*.039-.01,d*.039+.01,.026,.032,10,polished);
      tube(0,[.074,d*.031,.057],.007,.010,.018,metal,{n:10,k:polished,cap:47});
      end(-.100,d*.028,.009,.040,.006,red,brake);
      bar([-.102,.020*d,.028],[.101,.020*d,.028],.002,dark);
      for(const x of [.06,-.07])box(x-.030,x+.030,d*.039-.010,d*.039+.010,.044,.052,0,paint,.003);
    }
    for(const x of [-.07,.06])axle(x,.02,.041,.006,true);
    for(const x of [-.102,.101])bar([x,-.043,.028],[x,.043,.028],.003);
    tube(0,[-.104,0,.058],.021,.021,.008,dark,{k:rubber,cap:dark});
    tube(0,[-.106,0,.058],.013,.013,.003,2);
  });
  const mirrors=(x,h,y=.053)=>{
    for(const d of signs){
      bar([x,d*.045,h+.008],[x,d*y,h+.008],.002,dark,rubber);
      box(x-.004,x+.003,d*y-.003,d*y+.003,h-.009,h+.010,dark,rubber,.0006);
      side(x-.003,x+.002,d*(y+.003),h-.007,.014,metal,polished);
    }
  };
  function truck(kind){
    box(-.196,.196,-.032,.032,.028,.052,dark,rubber);
    for(const x of [-.15,-.08,.15])axle(x,.03,.044,.010);
    shell([[.101,.2,.05,.035,.006],[.101,.2,.05,.084,.005,glass,glazing],
      [.104,.195,.047,.122,.006],[.105,.194,.047,.128,.004],[.11,.185,.042,.142,.006]]);
    box(.101,.123,-.048,.048,.083,.124,0,paint,.002);
    for(const d of signs){
      bar([.195,.049*d,.083],[.190,.045*d,.123],.004,0,paint);
      bar([.122,.05*d,.084],[.122,.047*d,.122],.0028,dark,rubber);
      side(.126,.143,.051*d,.076,.003,dark,rubber);
      side(.127,.178,.051*d,.067,.002,metal,polished);
      for(const z of [.025,.035,.045])side(.102,.12,.050*d,z,.005,metal,polished);
      box(-.033,.085,.037*d-.01,.037*d+.01,.022,.055,metal,polished,.002);
      for(const x of [-.015,.067])side(x,x+.006,d*.048,.023,.030,dark);
    }
    mirrors(.186,.104);
    fenders([-.15,-.08,.15],.052,.03);
    end(.2005,0,.062,.057,.026,dark,rubber);
    for(let j=0;j<5;j++)end(.2015,0,.059,.059+j*.005,.0015,metal,polished);
    box(-.2,-.192,-.048,.048,.030,.053,metal,polished);
    plates(-.201,.202,.036);lights(-.201,.201,.045);
    box(-.198,.083,-.051,.051,.063,.071,metal,polished);
    if(kind==="tankTruck"){
      tube(0,[-.174,0,.118],.047,.047,.232,metal,{n:20,k:polished,cap:-1});
      for(const d of signs){
        const x=d<0?-.174:.058;
        bar([x,0,.118],[x+.014*d,0,.118],.030);
        rod([x,0,.118],[x+.015*d,0,.118],.047,metal,20,.037,polished);
        rod([x+.015*d,0,.118],[x+.022*d,0,.118],.037,metal,20,.001,polished);
        const start=-.058+.085*d;
        tube(0,[start-.008,0,.118],.048,.048,.016,31,{n:20,k:23,cap:-1});
        tube(2,[start,0,.164],.013,.013,.008,metal,{n:10,k:polished});
        bar([-.172,d*.047,.083],[.061,d*.047,.083],.004);
        bar([-.200,d*.014,.063],[-.2,d*.014,.169],.0018);
        side(-.101,-.025,d*.0475,.111,.013,31,23);
      }
      for(let j=0;j<7;j++)bar([-.2,-.014,.077+j*.015],[-.2,.014,.077+j*.015],.0016);
      box(-.2,.063,-.011,.011,.164,.169,metal,polished);
    }else if(kind==="towerTruck"){
      tube(0,[-.197,0,.118],.046,.042,.28,white,{n:20,k:23,cap:-1});
      tube(0,[-.197,0,.118],.043,.039,.28,10,{n:20,k:polished,cap:-1});
      for(const x of [-.153,.038]){
        for(const d of signs)box(x-.011,x+.011,d*.044-.008,d*.044+.008,.071,.093,amber);
        tube(0,[x-.005,0,.118],.047,.047,.010,29,{n:20,k:23,cap:-1});
      }
      for(const x of [-.197,.079])tube(0,[x,0,.118],.047,.047,.004,metal,{n:20,k:polished,cap:-1});
    }else{
      box(-.198,.081,-.051,.051,.071,.168,49,23,.001);
      for(const d of signs){
        for(let x=-.187;x<.08;x+=.019)bar([x,.051*d,.072],[x,.051*d,.165],.0017,25,23);
        for(const z of [.076,.167])bar([-.198,.051*d,z],[.081,.051*d,z],.0018);
        end(-.199,d*.024,.043,.076,.087,43,23);
        for(const y of [.011,.034])bar([-.2,d*y,.079],[-.2,d*y,.161],.0015);
        for(const z of [.092,.144])end(-.201,d*.042,.011,z,.004,metal,polished);
      }
    }
  }
  for(const name of ["boxTruck","tankTruck","towerTruck"])make(close[name],()=>truck(name));
  make(close.bus,()=>{
    shell([[-.201,.202,.048,.021,.008],[-.204,.204,.049,.061,.006],
      [-.204,.204,.052,.064,.006,glass,glazing],
      [-.202,.202,.052,.109,.006,white,23],[-.197,.196,.049,.122,.008,white,23]]);
    box(-.121,.119,-.035,.035,.122,.133,metal,polished,.005);
    for(const x of [-.12,.13])axle(x,.03,.041,.010);
    fenders([-.12,.13],.050,.03);
    mirrors(.195,.093,.0505);
    for(const d of signs){
      for(const x of [-.192,-.137,-.072,-.007,.058,.102,.164,.191])
        side(x,x+.005,d*.0526,.064,.045,dark,rubber);
      side(-.196,.196,d*.0526,.059,.005,white,23);
      for(const z of [.027,.032,.037,.042,.047,.052])
        side(-.191,-.158,d*.0495,z,.0025,10);
    }
    for(const x of [.009,.161]){
      side(x,x+.033,-.053,.025,.081,dark,rubber);
      for(const j of [0,.015])side(x+.003+j,x+.015+j,-.0535,.03,.073,glass,glazing);
    }
    end(.203,0,.065,.096,.011,dark);
    end(.204,0,.044,.099,.004,47,13);
    plates(-.205,.205,.032);lights(-.205,.205,.043);
  });
}
