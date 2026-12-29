// Illustrative waterfront for the live plant. Ship coordinates run from the
// transom (-36) to the bow (+36), with the waterline at local z = 0.
const water=-.13, ivory='#f3eee1', white='#fff9eb', navy='#153344', iron='#354855',
  dark='#19262e', silver='#a2b3ba', light='#d2dbe0', red='#b23f2b', orange='#ff621d',
  gold='#ffb928', teal='#397776', glass='#1e4255', rope='#c9b698', lamp='#ffe0a2!';

function vessel(g,x,y,length,beam,height){
  const sx=length/72,sy=beam/14,sz=height/5;
  const point=([a,b,c])=>[x+a*sx,y+b*sy,water+c*sz];
  return {
    box:(p,[a,b,c],color)=>g.box(point(p),[a*sx,b*sy,c*sz],color),
    rod:(a,b,r,col,n=6,r2=r)=>g.rod(point(a),point(b),r*sx,col,n,r2*sx),
    quad:(a,b,c,d,col)=>{
      g.tri(point(a),point(b),point(c),col);
      g.tri(point(a),point(c),point(d),col);
    }
  };
}

function hull({quad,rod,box},color,deck){
  // Sheer and flare increase toward the stem. The submerged row deliberately
  // continues below the surface so the painted boot stripe meets the water.
  const stations=[[-36,4.7],[-34,5.95],[-29,6.8],[-24,7],[18,7],[23,6.84],
    [27,6.43],[30,5.72],[33,4.08],[35,2.1],[36,.06]];
  const at=([x,w],s,z)=>{
    const bow=Math.max(0,(x-18)/18)**2,stern=Math.max(0,(-x-24)/12)**2,t=(5-z)/6;
    return [x+t*(1.9*stern-3.1*bow),s*w*(1-t*(.49*bow+.36*stern)),z+1.4*bow*(1-t)**2];
  };
  for(let i=1;i<stations.length;i++){
    const a=stations[i-1],b=stations[i];
    for(const [lo,hi,paint] of [[-.8,.84,red],[.84,4.81,color],[4.81,5,ivory]]){
      quad(at(a,-1,lo),at(b,-1,lo),at(b,-1,hi),at(a,-1,hi),paint);
      quad(at(b,1,lo),at(a,1,lo),at(a,1,hi),at(b,1,hi),paint);
      if(i===1)quad(at(a,1,lo),at(a,-1,lo),at(a,-1,hi),at(a,1,hi),paint);
      if(i===stations.length-1)quad(at(b,-1,lo),at(b,1,lo),at(b,1,hi),at(b,-1,hi),paint);
    }
    quad(at(a,-1,5),at(b,-1,5),at(b,1,5),at(a,1,5),deck);
    for(const side of [-1,1]){
      const p=at(a,side,5),q=at(b,side,5);
      rod([p[0],p[1],p[2]+.83],[q[0],q[1],q[2]+.83],.062,white,4);
      const count=Math.ceil((q[0]-p[0])/3);
      for(let j=0;j<count;j++){
        const [u,v,w]=p.map((val,k)=>val+(q[k]-val)*j/count);
        box([u,v,w+.405],[.082,.082,.86],white);
      }
    }
  }
  for(const x of [-21,16]){
    for(let i=0;i<8;i++)box([x,-7.015,.38+i*.26],[i%4?.18:.48,.042,.071],ivory);
  }
  for(const s of [-1,1]){
    box([26.75,2.84*s,5.48],[2.5,1.66,.47],iron);
    rod([26.75,2.84*s-.81,6],[26.75,2.84*s+.81,6],.56,silver,8);
    for(const x of [-30,22])box([x,s*4.86,5.41],[1.35,.72,.72],dark);
  }
  rod([32,0,5.72],[32,0,10.05],.11,white,6,.067);
  box([32,0,9.23],[.15,2.06,.15],ivory);
  box([32,0,10.18],[.24,.24,.25],lamp);
}

function bridge({box,rod},feeder){
  for(let i=0;i<3;i++){
    const z=5+i*2.85,x=-24+i*.79,w=[10,8.85,11.38][i],l=9.9-i*1.72;
    box([x,0,z+1.41],[l,w,2.82],ivory);
    box([x,0,z+2.84],[l+.93,w+.95,.26],white);
    box([x,0,z+3],[l+.86,w+.87,.08],teal);
    if(i===2){
      box([x,0,z+1.69],[l+.15,w+.15,1.31],glass);
      for(let j=-2;j<=2;j++)box([x+1.29*j,-w/2-.09,z+1.69],[.098,.114,1.41],white);
      for(let j=-4;j<=4;j++)box([x+l/2+.094,j*1.31,z+1.69],[.116,.098,1.41],ivory);
    }else{
      for(let j=-2;j<=2;j++){
        box([x+1.49*j,-w/2,z+1.61],[.83,.11,.73],j===-2&&i===1?lamp:glass);
        box([x+l/2,j*1.56,z+1.61],[.11,.79,.72],glass);
      }
    }
  }
  box([-29.8,0,9.84],[3.77,3.8,9.68],feeder?iron:orange);
  box([-29.8,0,13.43],[3.85,3.88,1.38],feeder?red:iron);
  for(const s of [-1,1]){
    rod([-29.8,s*.87,14.4],[-29.8,s*.87,15.46],.66,dark,8);
    rod([-23,s*3.1,13.65],[-23,s*3.1,14.69],.52,white,8,.69);
    rod([-23,s*3.1,14.69],[-23,s*3.1,15.23],.69,white,8,.26);
    box([-19.32,s*5.59,13.19],[.48,.33,.31],s===1?'#ff3e1f!':'#2ef1a3!');
  }
  rod([-21,0,13.66],[-21,0,19.65],.27,ivory,6,.098);
  for(const h of [15.74,17.55,18.64])box([-21,0,h],[.19,(20.2-h)*1.23,.17],white);
  box([-21,0,19.7],[.25,.25,.3],'#ff4e21!');
  for(const x of [-26,-22])box([x,-5.7,8.02],[.2,1.24,2.84],iron);
  rod([-26.5,-5.86,7.23],[-21.45,-5.86,7.23],.81,orange,8);
  box([-24,-5.88,7.82],[2.86,1.22,.84],orange);
  box([-24,-6.51,7.88],[2.22,.065,.33],glass);
}

function lettering({box,quad}){
  // Painted NH3, built as strokes so there is no canvas font dependency.
  const face=-7.04;
  const stroke=(x,z,w,h)=>box([x,face,z],[w,.055,h],white);
  for(const x of [1.12,3.25,4.32,6.42])stroke(x,2.88,.39,2.89);
  quad([1.13,face-.04,4.325],[3.12,face-.04,1.435],
       [3.51,face-.04,1.435],[1.53,face-.04,4.325],white);
  stroke(5.36,2.88,2.16,.39);
  for(const z of [1.63,2.88,4.13])stroke(8.43,z,2.11,.39);
  stroke(9.42,2.88,.41,2.82);
}

function tanker(v){
  const {box,rod}=v;
  hull(v,'#164659',teal);
  bridge(v,false);
  lettering(v);
  for(const x of [-9.36,9.36]){
    // Paired cylindrical tank domes with rounded heads and cladding bands.
    rod([x-5.3,0,6.32],[x+5.3,0,6.32],3.05,ivory,16);
    for(const s of [-1,1]){
      const cap=d=>[x+s*d,0,6.32];
      rod(cap(5.3),cap(6.88),3.05,ivory,16,2.49);
      rod(cap(6.88),cap(7.74),2.49,light,16,1.12);
      rod(cap(3.35),cap(3.65),3.117,silver,16);
      box([x+s*3.5,0,5.67],[.52,6.36,1.26],iron);
      rod([x+s*2.6,0,9.3],[x+s*2.6,0,9.99],.61,silver,8);
      box([x+s*2.6,1.64,10.19],[.26,3.66,.39],silver);
      box([x+s*2.6,3.42,8.06],[.28,.28,4.54],silver);
      box([x+s*4.86,-1.62,9.46],[.13,.14,2.66],gold);
    }
    box([x,-1.62,9.34],[10.11,1.08,.17],iron);
    box([x,-1.62,10.73],[10.11,.14,.12],gold);
    rod([x-4.4,-3.63,5.11],[x,-3.63,9.39],.33,silver,4);
    rod([x-4.4,-3.63,6.16],[x,-3.63,10.54],.079,gold,5);
  }
  for(const [w,z,r,c] of [[-4.46,6.35,.19,light],[-5,5.89,.12,red],[4.11,6.03,.22,silver]]){
    rod([-17.52,w,z],[19.25,w,z],r,c,7);
    for(const x of [-17.52,-10,0,10,19.25])box([x,w,(z+5)/2],[.21,.23,z-4.85],iron);
  }
  for(const x of [-1,0,1]){
    rod([x,-4.46,6.29],[x,-4.46,7.51],.19,silver);
    rod([x,-4.46,7.51],[x,6.81,7.51],.21,light,8);
    rod([x,6.48,7.51],[x,6.88,7.51],.36,iron,8);
    box([x,2.58,7.83],[.57,.57,.53],red);
  }
  for(const w of [-4.18,5.7])box([0,w,6.16],[2.72,.23,2.37],iron);
}

function containerShip(v){
  const {box,rod}=v;
  hull(v,'#203c69','#874730');
  bridge(v,true);
  const colors=['#aa432e','#447e99','#ddddce','#da9638','#38797d','#ca502a','#384f6a'];
  for(let bay=0;bay<5;bay++){
    const x=-14.3+bay*8.46,levels=[3,2,3,3,2][bay],first=bay===2?0:-2;
    box([x,0,5.19],[8.29,11.4,.38],iron);
    for(let row=first;row<=2;row++){
      const y=row*2.19;
      for(let j=0;j<levels;j++){
        const z=6.45+j*2.18;
        const c=colors[(bay*4+row*row*3+j*5+bay*j)%colors.length];
        box([x,y,z],[8.16,2.12,2.1],c);
        if(row===first){
          for(let k=-4;k<=4;k++)box([x+.862*k,y-1.08,z],[.145,.109,1.92],c);
          box([x+3.27,y-1.145,z+.57],[.84,.045,.36],ivory);
        }
        if(bay===4||bay===1&&row<0){
          for(const d of [-.54,.54])box([x+4.105,y+d,z],[.09,.093,1.96],silver);
        }
      }
    }
  }
  // The shortened stack leaves the receiving station open at the rail.
  box([2.62,-3.98,5.49],[7.54,5.87,.34],silver);
  for(const x of [3.6,4.7]){
    rod([x,-6.97,6.65],[x,-1.45,6.65],.21,light,8);
    rod([x,-1.45,6.65],[x,-1.45,5.47],.21,light);
    rod([x,-7.16,6.65],[x,-6.74,6.65],.32,iron,8);
    box([x,-4.59,6.91],[.54,.48,.48],red);
  }
  box([1.51,-1.92,6.11],[1.78,1.34,1.24],gold);
}

function line(g,points,r,color,n=6){
  for(let i=1;i<points.length;i++)g.rod(points[i-1],points[i],r,color,n);
}

function bunkering(g){
  // Bunker vessel's handling davit, two-part hoist and suspended hose saddle.
  const heel=[7.27,-13.02,1.02],pivot=[7.43,-12.97,1.81],tip=[8.31,-12.43,2.11];
  g.rod([7.27,-13.02,.47],heel,.103,gold,9,.084);
  line(g,[heel,pivot,tip],.066,gold,6);
  g.rod([7.58,-12.86,1.93],[7.48,-12.98,1.42],.03,silver,6);
  g.rod([7.44,-12.97,1.59],[8.06,-12.58,2.03],.032,iron,6);
  for(const [x,y,z] of [heel,pivot,tip])g.rod([x,y-.09,z],[x,y+.09,z],.081,iron,8);
  for(const s of [-1,1])g.rod([8.31,-12.43+s*.07,2.11],[8.31,-12.43+s*.09,1.77],.009,iron,5);
  g.box([8.31,-12.43,1.767],[.244,.236,.065],gold);
  for(let j=0;j<2;j++){
    const x=8+j*8.6/72,u=8+(3.6+j*1.1)*13/72;
    const w=-12.50+j*.14;
    const points=[[x,-12.66,.771],[x,-12.53,.771],[x-.048,w,.85],[x-.057,w,1.29],
      [x-.016,w,1.493],[8.10+j*.11,w,1.628],[8.245+j*.11,w,1.693],
      [8.395+j*.11,w,1.69],[u-.129,w,1.607],[u-.028,w,1.45],
      [u,w,1.26],[u,-12.31,1.147],[u,-12.155,1.147]];
    const radius=j ? .035 : .046;
    line(g,points,radius,j?dark:'#ff7117!',8);
    for(let i=1;i<points.length-1;i++){
      const p=points[i],q=points[i+1];
      g.rod(p,p.map((v,k)=>v+.16*(q[k]-v)),radius*1.14,i%3?iron:silver,8);
    }
    g.box([8.3,w,1.719],[.083,.112,.118],gold);
  }
  // Wide pneumatic fenders between the two hulls and crossed spring lines.
  for(const x of [5.47,6.79,9.49,10.36]){
    g.rod([x-.31,-12.39,.015],[x+.31,-12.39,.015],.226,dark,10);
    for(const s of [-1,1]){
      g.rod([x+s*.19,-12.39,.015],[x+s*.225,-12.39,.015],.234,silver,10);
      line(g,[[x+s*.23,-12.39,.21],[x+s*.42,-12.31,.29],[x+s*.56,-12.09,.86]],.008,rope,4);
    }
  }
  for(const [x,u] of [[4.42,3.8],[5.3,6.17],[10.61,9.81],[11.17,12.13]]){
    line(g,[[x,-12.92,.563],[(x+u)/2,-12.47,.585],[u,-12.03,.86]],.012,rope,5);
  }
}

function loading(g){
  // Land-side transfer headers, valve bodies and articulated marine loading arms.
  for(let j=0;j<2;j++){
    const x=-6.98+j*.38,end=-6+j*9.5/72;
    const base=[x,-9.27,.86],joint=[x+.207,-9.53,1.88],endJoint=[end,-9.9,.987];
    g.rod([x,-9.27,0],base,.082,gold,10);
    g.rod([x,-9.27,0],[x,-9.27,.13],.116,iron,10);
    line(g,[[x-.23,-9.1,.427],base,joint,endJoint],.056,gold,6);
    g.box([x-.235,-9.1,.423],[.172,.22,.266],iron);
    g.rod([x-.27,-9.12,.52],[x+.106,-9.41,1.32],.024,silver,6);
    for(const [u,v,z] of [base,joint,endJoint])g.rod([u,v-.09,z],[u,v+.09,z],.083,iron,8);
    line(g,[[x-.088,-8.84,.12],[x-.088,-9.27,.12],[x-.088,-9.27,.91],
      [joint[0],joint[1],1.991],[end+.082,-9.897,.993],[end,-9.96,.8463],[end,-10.13,.8463]],.034,silver,7);
    g.rod([end,-10.01,.8463],[end,-10.068,.8463],.056,red,8);
  }
  for(let j=0;j<3;j++){
    const v=-8.88-j*.115;
    line(g,[[-11.47,v,0],[-11.47,v,.315],[-7.54,v,.315],[-7.54,v,.077]],.043,j===1?red:light);
    for(const x of [-11.16,-9.41,-8.1]){
      g.rod([x,v,.315],[x+.054,v,.315],.063,iron,8);
      g.box([x,v,.143],[.063,.082,.286],silver);
    }
  }
  for(const x of [-9.2,-2.61]){
    g.box([x,-9.21,.225],[.44,.37,.45],ivory);
    g.box([x,-9.407,.29],[.273,.021,.149],glass);
    g.box([x+.138,-9.21,.513],[.062,.062,.133],lamp);
  }
}

function gantry(g,x){
  // Alongside the feeder, with the trolley raised clear of the cargo.
  for(const side of [-1,1]){
    const a=x+side*.63;
    g.box([a,-9.19,.115],[.45,.807,.204],iron);
    for(const v of [-9.46,-8.93]){
      g.box([a,v,1.47],[.111,.126,2.67],red);
      g.rod([a,v,1.93],[a,-9.2,2.82],.055,red,5);
    }
    g.box([a,-10.49,2.855],[.137,3.24,.177],red);
    line(g,[[a,-9.46,2.89],[a,-9.08,3.92],[a,-8.93,2.89]],.067,red,5);
    for(const w of [-12.08,-10.88])g.rod([a,w,2.93],[a,-9.08,3.92],.014,iron,5);
    g.rod([a,-9.46,.21],[x,-9.46,1.335],.046,red,5);
  }
  for(const [w,z] of [[-9.46,1.32],[-9.08,3.91],[-12.02,2.857],[-9.21,2.857]]){
    g.box([x,w,z],[1.39,.122,.115],red);
  }
  g.box([x,-9.23,3.13],[1.39,.592,.443],ivory);
  g.box([x,-9.537,3.145],[1.223,.041,.217],glass);
  g.box([x,-11.23,2.78],[1.39,.414,.165],iron);
  for(const s of [-1,1])g.rod([x+s*.537,-11.23,2.73],[x+s*.537,-11.23,2.31],.011,dark,5);
  g.box([x,-11.23,2.295],[1.216,.282,.112],gold);
  for(const w of [-9.08,-12.01]){
    g.box([x,w,w===-9.08?4.012:2.971],[.064,.066,.093],'#ff591a!');
  }
}

function quay(g){
  g.box([3,-9.2,-.18],[30.5,.9,.36],'#96948b');
  for(let j=0;j<25;j++){
    const x=-11.64+j*1.22;
    g.box([x,-9.2,-.021],[1.212,.886,.048],j%3?'#bdbab1':'#b3b0a7');
    g.box([x,-9.669,-.078],[.203,.163,.337],dark);
    g.box([x,-9.738,-.077],[.257,.082,.274],iron);
    for(const s of [-1,1])g.box([x+s*.305,-9.589,.033],[.605,.103,.071],s===1?gold:iron);
    g.box([x,-8.829,.009],[.67,.04,.011],white);
    if(j%2===0){
      g.rod([x,-9.438,.023],[x,-9.438,.142],.064,iron,7);
      g.rod([x-.1,-9.438,.146],[x+.1,-9.438,.146],.046,gold,6);
    }
  }
  for(const [a,b] of [[-12.14,-10.1],[-5.3,-3.04],[-1.79,1.41],[14.78,18.16]]){
    for(const z of [.147,.264])g.box([(a+b)/2,-9.46,z],[b-a,.029,.026],gold);
    const n=Math.ceil((b-a)/.45);
    for(let i=0;i<=n;i++)g.box([a+(b-a)*i/n,-9.46,.135],[.03,.033,.267],gold);
  }
  for(const x of [-11.9,-4.29,1.73,6.58,15.77]){
    g.rod([x,-8.99,0],[x,-8.99,1.47],.031,iron,6,.019);
    g.box([x,-9.11,1.49],[.039,.319,.051],silver);
    g.box([x,-9.217,1.444],[.163,.118,.053],lamp);
  }
  for(const [n,x,w,z] of [[0,-10.04,-10.429,.614],[2,-7.59,-10.19,.577],
    [8,-2.73,-10.436,.684],[10,2.57,-10.187,.968],[20,11.98,-10.187,.968]]){
    const end=-11.64+1.22*n;
    line(g,[[x,w,z],[(x+end)/2,-9.871,.322],[end,-9.438,.125]],.011,rope,5);
  }
  gantry(g,12.36);
  loading(g);
}

export function harbor(g){
  quay(g);
  tanker(vessel(g,-6,-11.2,9.5,2.2,.65));
  containerShip(vessel(g,8,-11,13,2.3,.96));
  tanker(vessel(g,8,-13.6,8.6,1.94,.6));
  bunkering(g);
}
