// Walk-in section through the compute hall. +Y looks down the aisle.
// The roof ports match the cooler supply and return at z = 1.90.
const blue='#1889e7', copper='#df7843', alloy='#b9ccdb', zinc='#859daf';
const shell='#e3e9eb', graphite='#253445', black='#111c29', steel='#4b6379';
const white='#ddf6ff!', cyan='#3ddfff!', green='#48f9af!', amber='#ffa52a!';

function building(g) {
  const box=(...args)=>g.box(...args);
  box([15.25,-4.525,.052],[5.16,5.81,.104],steel);
  box([15.25,-4.525,1.835],[5.2,5.85,.13],shell);
  box([15.25,-4.525,1.753],[5.16,5.81,.034],steel);
  box([15.25,-7.435,1.82],[5.14,.026,.067],graphite);
  box([15.25,-7.445,1.813],[1.54,.009,.017],cyan);
  box([15.25,-1.709,.915],[5.12,.152,1.674],zinc);
  // Service doors and illuminated panes at the vanishing point.
  box([15.25,-1.801,.756],[1.385,.062,1.309],graphite);
  box([15.25,-1.835,1.479],[.29,.032,.062],green);
  for(const s of [-1,1]) {
    const side=15.25+2.493*s;
    box([side,-4.52,.92],[.116,5.766,1.694],shell);
    box([side,-7.407,.932],[.139,.061,1.687],alloy);
    box([side,-7.439,.935],[.039,.009,1.643],steel);
    box([side+s*.064,-4.53,.252],[.02,5.742,.23],zinc);
    for(let i=0;i<15;i++)
      box([side+s*.064,-7.347+i*.402,.973],[.023,.045,1.571],alloy);
    for(const y of [-6.25,-3.04]) {
      box([side+s*.074,y,1.208],[.022,1.38,.559],steel);
      for(let j=0;j<7;j++)
        box([side+s*.089,y,1.003+j*.067],[.023,1.296,.036],zinc);
    }
    box([15.25+s*.326,-1.842,.741],[.638,.028,1.266],steel);
    box([15.25+s*.347,-1.862,.958],[.281,.019,.505],white);
    box([15.25+s*.094,-1.881,.667],[.023,.061,.208],alloy);
    // Raised floor panels and contrasting service-lane edges.
    for(let i=0;i<10;i++)
      box([15.25+s*.391,-7.125+i*.555,.108],[.778,.551,.009],'#879db2');
    box([15.25+s*.543,-4.632,.115],[.025,5.531,.006],white);
    for(let i=0;i<5;i++)
      box([15.25+s*.635,-6.979+i*1.11,.116],[.088,.053,.008],'#ffb841',[0,0,s*.57]);
    // Suspended light strips and the cable trays above each row.
    box([15.25+s*.323,-4.533,1.626],[.096,5.607,.084],graphite);
    for(let i=0;i<6;i++) {
      const y=-6.903+i*.917;
      box([15.25+s*.323,y,1.577],[.062,.852,.021],white);
      box([15.25+s*.323,y,1.686],[.021,.021,.129],alloy);
    }
    box([15.25+s*1.322,-4.341,1.484],[.401,4.659,.045],steel);
    for(let j=0;j<4;j++) {
      const x=15.25+s*(1.189+j*.085);
      g.rod([x,-6.65,1.535],[x,-2.02,1.535],.027,[graphite,blue,'#15a7bb',black][j],6);
    }
    for(let j=0;j<7;j++)
      box([15.25+s*1.322,-6.541+j*.732,1.601],[.435,.027,.026],zinc);
  }
}

// Coordinates on the face of an enclosure. Positive d is towards the aisle.
// The first three racks on each bank face the opening in the cutaway.
function face(g,x,y,side) {
  const at=(u,d,z)=>side?[x+side*d,y+u,z]:[x+u,y-d,z];
  return {
    panel(u,d,z,w,t,h,color) {
      g.box(at(u,d,z),side?[t,w,h]:[w,t,h],color);
    },
    // Flush indicators only need two visible triangles. Flip the winding
    // for the opposite bank, so they face the aisle on both sides.
    led(u,d,z,w,h,color) {
      const a=side<0?-w/2:w/2, b=h/2;
      const p=at(u-a,d,z-b), q=at(u+a,d,z-b), r=at(u+a,d,z+b), t=at(u-a,d,z+b);
      g.tri(p,q,r,color);
      g.tri(p,r,t,color);
    },
    tube(a,b,r,color,n=5) {
      g.rod(at(...a),at(...b),r,color,n);
    }
  };
}

function cabinet({panel,tube,led},id,front,close) {
  const w=front ? .502 : .548;
  panel(0,front?-.269:-.394,.755,w,front ? .538 : .788,1.209,graphite);
  panel(0,.009,.74,w-.061,.028,1.069,black);
  panel(0,-.143,.136,w-.034,.308,.065,black);
  for(const d of [-1,1])
    panel(d*(w/2-.022),.021,.751,.028,.044,1.176,steel);
  panel(0,.015,1.31,w-.063,.047,.061,steel);
  panel(-.106,.041,1.313,.124,.012,.029,id%4===2?amber:cyan);
  panel(.118,.041,1.313,.061,.012,.019,alloy);
  for(let i=0;i<6;i++) {
    const z=.298+i*.173;
    panel(0,.033,z,.398,.023,.151,i===2||i===5?steel:'#374b60');
    panel(0,.049,z+.007,.364,.014,.092,black);
    led(-.134,.059,z-.008,.056,.014,(i*3+id)%8===0?amber:(id+i)%3?green:cyan);
    if(close) {
      panel(.082,.059,z+.005,.147,.008,.024,'#5b7182');
      led(-.063,.059,z-.008,.025,.014,(id+i)%4===1?cyan:green);
      if(i%3===0)panel(.109,.052,z-.053,.089,.009,.014,alloy);
      if(front) {
        panel(.18,.059,z,.02,.026,.094,zinc);
        panel(-.127,.059,z+.02,.078,.01,.008,'#556678');
      }
    }
  }
  // Bundled network loom and short patch leads from the switch trays.
  if(close) {
    tube([-.211,.075,.233],[-.211,.075,1.278],.014,'#258bad');
    for(let j=0;j<3;j++) {
      const z=.315+.346*j;
      tube([-.218,.067,z+.056],[-.124,.106,z+.055],.007,'#49bfd4');
      tube([-.124,.106,z+.055],[-.091,.056,z+.02],.007,'#49bfd4');
      panel(-.211,.073,z+.127,.039,.037,.019,steel);
    }
  }
}

// One blue supply and one copper return serve each pair of cabinets.
// The companion hoses pass behind the two risers, clear of the valves.
function manifold({panel,tube},detail) {
  for(const z of [.203,.811,1.239])
    panel(0,.085,z,.249,.125,.02,zinc);
  for(const side of [-1,1]) {
    const u=side*.067, color=side<0?blue:copper;
    tube([u,.131,.168],[u,.131,1.416],.034,color,8);
    for(const z of (detail?[.184,.821,1.235,1.364]:[.184,.821]))
      tube([u,.131,z-.013],[u,.131,z+.013],.042,alloy,6);
    tube([u,.131,1.286],[u,.131,1.332],.043,'#d0a569',6);
    panel(u,.171,1.311,.018,.059,.081,side<0?blue:'#cf4e2f');
    if(detail) {
      const z=.958+side*.046;
      tube([u,.152,z],[u,.19,z],.05,zinc,10);
      tube([u,.189,z],[u,.196,z],.042,'#f8f2d5',10);
      tube([u,.199,z],[u+side*.016,.199,z+.023],.0035,black,4);
    }
    for(let j=0;j<3;j++) {
      const z=.309+.346*j+side*.021;
      tube([u,.13,z],[side*.175,.13,z],.012,color);
      tube([side*.175,.13,z],[side*.211,.057,z-.027],.011,color);
      if(detail) {
        tube([side*.104,.13,z],[side*.132,.13,z],.018,alloy);
        tube([u,.106,z],[-side*.184,.082,z],.009,color);
      }
    }
  }
}

export function compute(g) {
  building(g);
  for(const side of [-1,1]) {
    for(let i=0;i<8;i++) {
      const rack=face(g,15.25+side*.805,-6.46+i*.56,-side);
      cabinet(rack,i+(side>0?2:0),false,i<2);
    }
    for(let i=0;i<3;i++) {
      const rack=face(g,15.25+side*(1.059+.515*i),-7.244,0);
      cabinet(rack,i+(side>0?3:0),true,true);
    }
  }
  for(let i=0;i<4;i++) {
    const y=-6.18+i*1.12;
    manifold(face(g,16.055,y,-1),i<2);
    manifold(face(g,14.445,y,1),false);
  }
  for(const s of [-1,1])
    manifold(face(g,15.25+s*1.3165,-7.244,0),true);

  // A pair of cross headers feeds the two long banks. The front risers
  // connect below the fascia, leaving a continuous view along the aisle.
  for(const s of [-1,1]) {
    const supply=s<0, color=supply?blue:copper;
    const x=supply?16.04:16.21, z=supply?1.481:1.591;
    g.rod([x,-4.5,z],[x,-4.5,1.9],.045,color,10);
    g.rod([x,-4.5,1.854],[x,-4.5,1.9],.074,zinc,10);
    const y=-7.302+s*.047;
    g.rod([13.84,y,z],[16.66,y,z],.042,color,10);
    for(const row of [-1,1]) {
      const main=15.25+row*(supply ? .79 : .96);
      g.rod([main,y,z],[main,-2.195,z],.044,color,10);
      for(let j=0;j<4;j++) {
        const yy=-6.18+j*1.12+s*.067, riser=15.25+row*.674;
        g.rod([riser,yy,1.407],[riser,yy,z],.034,color,8);
        g.rod([riser,yy,z],[main,yy,z],.034,color,8);
      }
      const drop=15.25+row*1.3165+s*.067;
      g.rod([drop,-7.375,1.407],[drop,-7.375,z],.034,color,8);
      g.rod([drop,-7.375,z],[drop,y,z],.034,color,8);
    }
  }
}
