// The street grid in the packed Denmark map has a pitch of 3.05 world units.
// Keep every original block in place. Reserve extra dry lots only in towns
// where the player has invested, so loading a study or replay costs nothing.
import {streetModels} from "./streets.js";
const PITCH=3.05, MAX_LOTS=12, TYPES=["homes","services","parks"];
export function prepareTown(map,tw,terrain){
  if(tw.core)return;
  const {b}=tw, core=tw.core=b.length, a=tw.a/1000, c=Math.cos(a), s=Math.sin(a);
  const x0=b[0][0]/100,y0=b[0][1]/100;
  const cell=p=>[Math.round(((p[0]/100-x0)*c+(p[1]/100-y0)*s)/PITCH),
    Math.round(((p[1]/100-y0)*c-(p[0]/100-x0)*s)/PITCH)];
  const taken=new Set(b.map(p=>cell(p).join())), fringe=new Map();
  const plants=Object.values(tw.s).flat(), roads=map.ways.flatMap(w=>w.p);
  const trees=map.trees, close=(x,y,L,r)=>L.some(p=>(p[0]-x)**2+(p[1]-y)**2<r*r);
  function offer(i,j){
    const key=[i,j].join();
    if(taken.has(key)||fringe.has(key))return;
    const x=x0+(i*c-j*s)*PITCH, y=y0+(i*s+j*c)*PITCH;
    const X=Math.round(100*x),Y=Math.round(100*y);
    if(close(X,Y,plants,215)||close(X,Y,roads,195)||tw.kai&&close(X,Y,[tw.kai.p],420))return;
    for(let k=0;k<trees.length;k+=4)if((trees[k]-X)**2+(trees[k+1]-Y)**2<200**2)return;
    let lo=Infinity,hi=0;
    for(const u of [-1.24,0,1.24])for(const v of [-1.24,0,1.24]){
      const z=terrain(x+c*u-s*v,y+s*u+c*v);
      if(!(z>0))return;
      lo=Math.min(lo,z);hi=Math.max(hi,z);
    }
    // Rønne sits beneath a steeper hillside on Bornholm. Use stepped stone
    // foundations here, too, without extending streets out into the harbour.
    if(hi-lo>(tw.id==="ronne"?1.5:.85))return;
    const seed=((i+15)*311+(j+15)*127+b[0][5])&65535;
    fringe.set(key,{i,j,score:Math.hypot(i,j)+3*(hi-lo),lot:[X,Y,Math.round(100*hi),3,15,seed,hi-lo]});
  }
  function neighbors(i,j){
    offer(i-1,j);offer(i+1,j);offer(i,j-1);offer(i,j+1);
  }
  b.forEach(p=>neighbors(...cell(p)));
  while(fringe.size&&b.length<core+MAX_LOTS){
    const next=[...fringe.values()].sort((p,q)=>p.score-q.score)[0];
    const key=[next.i,next.j].join();
    fringe.delete(key);taken.add(key);b.push(next.lot);
    neighbors(next.i,next.j);
  }
  // Use permanent addresses for public facilities, even when the settlement
  // changes age. Preserve the old square, town hall, harbour and station.
  const eligible=b.map((p,k)=>k).filter(k=>k>=3&&b[k][4]===15&&b[k][3]<4);
  const start=Math.max(3,Math.floor(.30*core));
  tw.addresses=[...eligible.filter(k=>k>=start),...eligible.filter(k=>k<start)];
  // Tight island and coastal sites have fewer inland streets.
  for(let k=1;k<b.length&&tw.addresses.length<6;k++){
    if(!tw.addresses.includes(k)&&b[k][4]===15&&b[k][3]!==5&&!(k===2&&core>9))tw.addresses.push(k);
  }
  tw.addresses=tw.addresses.slice(0,6).sort((a,b)=>a-b);
}

// Put the entrances on the most southerly street, keeping the local grid.
export const frontage=tw=>tw.a/1000-Math.round(tw.a/1000/(Math.PI/2))*Math.PI/2;

export function districtLots(tw,v){
  const result=new Map(), counts={homes:0,services:0,parks:0};
  if(!v.districts||!tw.addresses)return result;
  v.districts.forEach((type,index)=>{
    const k=tw.addresses[index];
    if(k!==undefined&&TYPES.includes(type))result.set(k,{type,no:++counts[type]});
  });
  return result;
}

// Draw a public square, a civic building or a housing court. Keys are stable
// for map.find("district4.homes2"), independent of the model's age or colour.
export function district(tw,b,lot,i,v,put,rand,small){
  const key="district"+i+"."+lot.type+lot.no;
  const a=frontage(tw),c=Math.cos(a),s=Math.sin(a),z=b[2]/100;
  const colours=[[.85,.49,.28],[.98,.85,.58],[.90,.73,.60]];
  const roof=[[.67,.22,.13],[.28,.34,.39],[.66,.25,.16]];
  function add(id,m,x,y,scale=1,turn=0,A=[1,1,1],B=[1,1,1]){
    put(id?"trim"+key+id:key,m,b[0]/100+x*c-y*s,b[1]/100+x*s+y*c,z,scale,a+turn,A,B,i,rand(b[5],id.length+lot.no));
  }
  if(lot.type==="homes"){
    const shade=(lot.no+i)%3;
    add("","court",0,-.55,1,0,colours[shade],roof[shade]);
    add("a",v.age>=5?"ecohouse":v.age>=3?"villa":"cottage2",-.61,.65,.90,0,colours[(shade+1)%3],roof[0]);
    add("b",v.age>=5?"eco":v.age>=2?"row2":"house1",.62,.65,.91,0,colours[(shade+2)%3],roof[1]);
    add("street","lantern",1.19,-1.12,1);
    add("garden","tree1",-1.13,-.10,.70);
  }else if(lot.type==="services"){
    add("","infirmary",0,.36,1,0,[.84,.42,.29],[.31,.51,.47]);
    add("flag","dannebrog",-1.02,-.88,.55);
    add("young","tree2",.98,-.75,.90);
    add("seat","parkseat",.48,-.77,1);
    add("street","lantern",-.60,-.81,1);
  }else{
    add("","garden",0,0);
    for(const j of [-1,1]){
      add("seat"+j,"parkseat",j*.85,-.06,1,j*Math.PI/2);
      add("street"+j,"lantern",j*1.12,-.38,.97);
      for(const k of [-1,1]){
        add("tree"+j+k,k<0?"tree1":"tree2",j*.89,k*.93,k<0?.85:1.12);
        if(!small)add("hedge"+j+k,"bush",j*.62,k*.56,.86);
      }
    }
  }
  if(v.ride>3&&lot.type!=="parks")add("charge","charger",1.18,1.04,.94);
  if(v.age>=2&&!small)add("cycle","bike",-.69,-1.13,.58,0,[.74,.19,.12]);
}

// These meshes share the existing world atlas, material shader, seasonal
// lighting, instance buffers and shadow pass. Z is up and the front faces -Y.
export function districtModels(kit){
  streetModels(kit);
  const {make,decorate,box,face,rod,tube,round,hue}=kit;
  const brick=hue("#aa4831"),cream=hue("#ffecbd"),trim=hue("#f4e3bf");
  const copper=hue("#4f9788"),patina=hue("#2a635f"),slate=hue("#3a4855");
  const dark=hue("#25343b"),stone=hue("#b8aa97"),ochre=hue("#e5ad51");
  const water=hue("#63b7c8"),grass=hue("#86aa5b"),wood=hue("#984f27");
  const bronze=hue("#8e6439"),iron=hue("#303f39");
  // The original thatched cottages and village church are visible before
  // the first investment. Preserve their silhouettes and add trim at scale.
  function casement(x,y){
    box(x-.071,x+.071,y-.018,y+.004,.043,.169,cream);
    box(x-.061,x+.061,y-.023,y-.016,.055,.159,25,13);
    box(x-.005,x+.005,y-.030,y-.021,.05,.16,trim);
    box(x-.078,x+.078,y-.043,y,.039,.051,brick);
  }
  function entrance(y){
    box(.005,.145,y-.022,y+.002,.005,.208,trim);
    box(.018,.132,y-.030,y-.02,.012,.191,patina);
    box(.031,.119,y-.035,y-.02,.124,.171,24,13);
    box(-.029,.184,y-.085,y,.007,.034,stone);
  }
  decorate("cottage1",()=>{
    entrance(-.25);
    for(const x of [-.359,-.138,.32])casement(x,-.25);
    for(const x of [-.51,-.246,-.027,.179,.50])box(x-.011,x+.011,-.268,.256,.01,.216,19);
    for(const s of [-1,1]){
      box(.52*s-.018,.52*s+.018,-.249,.249,.172,.203,19);
      box(.52*s-.022,.52*s+.022,-.057,.057,.27,.39,25,13);
    }
    box(.092,.231,-.07,.07,.815,.847,brick);
    box(.124,.199,-.035,.035,.843,.854,slate);
  });
  decorate("cottage2",()=>{
    entrance(.02);casement(.291,.02);casement(-.319,-.48);
    for(const x of [-.507,-.13])box(x-.012,x+.012,-.494,.433,.008,.201,19);
    for(const y of [-.356,-.113,.124,.337]){
      box(-.54,-.514,y-.059,y+.059,.042,.163,trim);
      box(-.545,-.525,y-.049,y+.049,.055,.151,25,13);
    }
    box(-.535,-.510,-.479,.453,.161,.192,19);
    box(.055,.185,.169,.31,.772,.814,brick);
    box(.089,.154,.203,.27,.808,.821,slate);
  });
  decorate("church",()=>{
    // Paired clock faces set into the stepped west gable.
    for(const side of [-1,1]){
      const plate=(x,r,d,color)=>{
        const cy=side*(.29+d);
        tube(1,[x,cy-.011,.616],r,r,.022,color,{n:14});
      };
      plate(-.725,.184,.01,bronze);
      plate(-.725,.157,.028,slate);
      plate(-.725,.134,.046,cream);
      const y=side*.352;
      rod([-.725,y,.616],[-.773,y,.669],.012,iron);
      rod([-.725,y,.616],[-.664,y,.703],.010,iron);
      for(const x of [-.867,-.585])box(x-.017,x+.017,side*.302-.013,side*.302+.013,.02,1.108,stone);
      box(-.966,-.478,side*.301-.012,side*.301+.012,.788,.818,stone);
    }
    box(-1.026,-.998,-.116,.116,.01,.389,brick);
    box(-1.033,-1.013,-.092,.092,.012,.358,wood);
    rod([-.997,0,1.62],[-.997,0,1.89],.015,bronze,8);
    rod([-.997,-.079,1.80],[-.997,.079,1.80],.012,bronze,8);
  });
  make("retainingwall",()=>{
    box(-1.51,1.51,-1.51,1.51,-1.69,-.04,stone);
    box(-1.522,1.522,-1.522,1.522,-.12,-.008,8);
    for(const z of [-.38,-.74,-1.1,-1.46])box(-1.515,1.515,-1.515,1.515,z,z+.034,9);
  });
  function roof(x,y,z,w,d,r,hip=0,kind=10,col=16){
    const L=[x-w,y-d,z],R=[x+w,y-d,z],P=[x+w,y+d,z],Q=[x-w,y+d,z];
    const A=[x-w+hip,y,z+r],B=[x+w-hip,y,z+r];
    face([L,R,B,A],col,kind);
    face([P,Q,A,B],col,kind);
    face([R,P,B,B],hip?col:cream,hip?kind:0);
    face([Q,L,A,A],hip?col:cream,hip?kind:0);
    box(x-w+hip-.012,x+w-hip+.012,y-.018,y+.018,z+r-.012,z+r+.023,col,kind);
  }
  function pane(x,y,z,w=.136,h=.23){
    box(x-w*.5-.018,x+w*.5+.018,y-.022,y+.008,z-.018,z+h+.018,trim);
    box(x-w*.5,x+w*.5,y-.027,y-.021,z,z+h,25,13);
    box(x-.008,x+.008,y-.038,y-.026,z,z+h,cream);
    box(x-w*.5,x+w*.5,y-.038,y-.026,z+h*.60,z+h*.60+.013,cream);
    box(x-w*.5-.032,x+w*.5+.032,y-.058,y,z-.03,z-.012,stone);
  }
  function stack(x,y,z){
    box(x-.055,x+.055,y-.067,y+.067,z,z+.38,brick);
    box(x-.069,x+.069,y-.084,y+.084,z+.32,z+.37,cream);
    box(x-.041,x+.041,y-.050,y+.050,z+.38,z+.39,dark);
  }
  make("lantern",()=>{
    round([[.078,0,iron],[.078,.075,iron],[.055,.10,iron],[.041,.17,iron],
      [.021,.66,iron],[.036,.685,bronze],[.036,.708,bronze],[.087,.728,iron]],{n:10});
    round([[.054,.72,cream],[.089,.903,cream]],{n:6,k:13});
    round([[.115,.90,iron],[.116,.919,iron],[.038,.971,iron],[.009,1.016,bronze]],{n:8});
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3,x=Math.cos(a),y=Math.sin(a);
      rod([x*.061,y*.061,.72],[x*.094,y*.094,.909],.009,iron,5);
    }
  });
  function gable(w,y,z){
    for(const side of [-1,1]){
      const x=w*side;
      box(x-.011,x+.011,y-.106,y+.106,z-.145,z+.145,cream);
      box(x-.018,x+.018,y-.086,y+.086,z-.121,z+.121,25,13);
      box(x-.031,x+.031,y-.01,y+.01,z-.133,z+.133,trim);
      box(x-.031,x+.031,y-.105,y+.105,z+.018,z+.035,trim);
      box(x-.052,x+.052,y-.119,y+.119,z-.167,z-.136,stone);
    }
  }
  make("court",()=>{
    box(-1.15,1.15,-.52,.51,-.17,.07,stone);
    for(let i=0;i<3;i++){
      const x=(i-1)*.745,z=i===1?1.13:.93;
      box(x-.37,x+.37,-.42,.43,.06,z,[ochre,brick,cream][i],i===0?9:0);
      box(x-.37,x+.37,-.44,.45,z-.05,z,cream);
      box(x-.37,x+.37,-.439,.439,.51,.535,trim);
      roof(x,0,z,.388,.48,.36);
      stack(x+.21,.13,z+.16);
      for(const side of [-1,1])pane(x+side*.185,-.42,.60,.145,.215);
      pane(x+.14,-.42,.185,.21,.23);
      box(x-.29,x-.072,-.45,-.415,.065,.445,trim);
      box(x-.269,x-.09,-.46,-.446,.065,.427,i===1?patina:slate);
      box(x-.25,x-.11,-.472,-.45,.329,.407,24,13);
      box(x-.323,x-.048,-.513,-.438,.063,.103,8);
      tube(1,[x-.113,-.492,.217],.014,.014,.033,28,{n:8});
      // Dormers and flower boxes give each terrace its own skyline.
      box(x-.10,x+.10,-.31,-.06,z+.11,z+.32,cream);
      roof(x,-.185,z+.32,.125,.16,.09,0,6,slate);
      box(x-.062,x+.062,-.323,-.308,z+.14,z+.27,dark);
      box(x+.035,x+.245,-.51,-.43,.123,.179,wood);
      for(let j=0;j<3;j++)box(x+.036+j*.073,x+.094+j*.073,-.492,-.445,.177,.222,j===1?28:27);
      for(const side of [-1,1])box(x+side*.181-.075,x+side*.181+.075,.43,.451,.64,.84,25,13);
      // Courses on the roof and the narrow rain gutters of the street.
      for(let j=1;j<7;j++){
        const t=j/7;
        rod([x-.386,-.481*(1-t),z+.36*t],[x+.386,-.481*(1-t),z+.36*t],.009,16,5,.009,10);
      }
      tube(0,[x-.385,-.477,z-.01],.021,.021,.77,slate,{n:7});
      tube(2,[x+.332,-.456,.09],.018,.018,z-.09,slate,{n:7});
    }
    for(const y of [-.205,.205])for(const z of [.32,.727])gable(1.116,y,z);
    gable(1.119,0,1.07);
  });
  make("infirmary",()=>{
    box(-1.09,1.09,-.62,.65,-.19,.095,stone);
    box(-1.04,1.04,-.55,.55,.09,1.19,brick);
    for(const z of [.12,.64,1.14])box(-1.055,1.055,-.567,.56,z,z+.047,cream);
    roof(0,0,1.19,1.11,.63,.40,.48);
    for(const side of [-1,1]){
      for(const z of [.225,.76]){
        for(const x of [.48,.84])pane(side*x,-.55,z,.191,.286);
        for(const x of [.24,.74])box(side*x-.105,side*x+.105,.55,.572,z,z+.27,24,13);
      }
      stack(side*.82,.17,1.32);
      tube(2,[side*.985,-.585,.12],.02,.02,1.06,patina,{n:6});
      rod([side*.395,-.634,1.19],[side*.541,0,1.59],.015,copper);
      for(let j=0;j<7;j++){
        const x=side*(.357+j*.097);
        box(x-.021,x+.021,-.602,-.556,1.091,1.14,cream);
      }
    }
    for(const y of [-.32,0,.32])for(const z of [.36,.90])gable(1.045,y,z);
    // White entrance bay with a green pharmacy cross and copper bell tower.
    box(-.30,.30,-.76,.05,.09,1.56,cream);
    box(-.173,.173,-.784,-.754,.095,.57,patina);
    box(-.013,.013,-.798,-.78,.095,.57,trim);
    box(-.25,.25,-.89,-.735,.58,.64,copper);
    for(const j of [0,1,2])box(-.26,.26,-1.03+j*.09,-.76,.012,.05+j*.046,stone);
    box(-.206,.206,-.776,-.755,.842,.965,patina);
    box(-.063,.063,-.776,-.755,.705,1.098,patina);
    box(-.323,.323,-.79,.09,1.155,1.21,stone);
    for(const x of [-.142,0,.142])box(x-.043,x+.043,-.778,-.756,1.286,1.49,dark);
    roof(0,-.35,1.56,.357,.45,.28,.32,6,copper);
    tube(2,[0,-.35,1.83],.022,.013,.26,ochre,{n:8});
    // A brass weather vane, bracket lights and a pair of solid timber doors.
    box(-.13,.14,-.362,-.344,2,2.035,ochre);
    face([[.109,-.37,1.959],[.215,-.37,2.016],[.215,-.37,2.016],[.109,-.37,2.073]],ochre);
    for(const side of [-1,1]){
      const x=side*.09;
      box(x-.057,x+.057,-.794,-.78,.354,.531,24,13);
      box(x-.054,x+.054,-.797,-.789,.155,.296,copper);
      tube(1,[side*.039,-.811,.326],.012,.012,.038,ochre,{n:8});
      box(side*.23-.036,side*.23+.036,-.833,-.777,.418,.522,cream,13);
      box(side*.23-.042,side*.23+.042,-.84,-.768,.522,.549,dark);
    }
  });
  make("garden",()=>{
    box(-1.18,1.18,-1.18,1.18,-.18,.068,grass);
    box(-1.18,1.18,-.143,.143,.065,.076,2);
    box(-.143,.143,-1.18,1.18,.065,.079,2);
    for(const side of [-1,1]){
      for(const y of [-.78,.78]){
        box(side*.389-.10,side*.389+.10,y-.205,y+.205,.04,.092,stone);
        for(let j=-2;j<=2;j++)box(side*.389-.079,side*.389+.079,y+j*.071-.029,y+j*.071+.029,
          .09,.131,j%2===0?28:27);
      }
    }
    round([[.53,.045,stone],[.52,.087,stone],[.425,.09,8],[.415,.22,8],[.44,.23,cream],
      [.44,.253,cream],[.364,.253,cream],[.352,.204,water],[0,.204,water]],{n:32});
    round([[.13,.20,patina],[.11,.284,patina],[.058,.362,copper],[.045,.50,copper],
      [.21,.54,copper],[.215,.586,copper],[0,.586,water]],{n:24});
    round([[.059,.58,bronze],[.097,.63,copper],[.088,.69,copper],[.062,.727,copper],[0,.74,bronze]],{n:16});
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
      const at=t=>[c*t*.31,s*t*.31,.586+.51*t-.90*t*t];
      for(let m=0;m<8;m++)rod(at(m/8),at((m+1)/8),.012,water,6);
    }
  });
  make("parkseat",()=>{
    for(const x of [-.20,.20]){
      box(x-.019,x+.019,-.074,.092,0,.16,dark);
      box(x-.019,x+.019,.072,.10,.15,.37,dark);
      rod([x,.07,.29],[x,-.08,.29],.014,iron,6);
      rod([x,-.08,.29],[x,-.08,.18],.014,iron,6);
    }
    for(let j=0;j<3;j++){
      box(-.26,.26,-.09+j*.06,-.038+j*.06,.155,.187,wood);
      box(-.26,.26,.048,.077,.218+j*.059,.265+j*.059,wood);
    }
  });
}
