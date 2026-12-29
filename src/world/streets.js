// Illustration for the town centre. The two waterfront squares lack their
// south-west quarter. Keep the whole stall, its queue and the trees on land.
function layout(b,v){
  const narrow=!(b[4]&1),modern=v.age>=4;
  // The counter, dressed awning and its visitors all scale together.
  return {narrow,modern,x:narrow?.61:modern?.33:-.08,y:-.39,s:.46*(narrow?.76:modern?.87:1)};
}
function ground(tw,b){
  const a=tw.a/1000,c=Math.cos(a),s=Math.sin(a);
  return (x,y)=>[b[0]/100+x*c-y*s,b[1]/100+x*s+y*c,b[2]/100];
}

const paint=[[.79,.16,.09],[.11,.40,.39],[.21,.35,.60],[.86,.42,.12]];
const white=[1,1,1];
export function square(tw,b,v,t,i,kp,put,rand,small){
  const {narrow,modern,x,y,s}=layout(b,v),at=ground(tw,b),a=tw.a/1000;
  let j=0;
  function add(id,m,X,Y,scale,angle=0,col=white){
    put(kp+id,m,...at(X,Y),scale,a+angle,col,white,i,rand(b[5],85+j++));
  }
  // The church and later the civic memorial keep their original keys.
  // The town at the waterfront has room for a smaller memorial on the quay.
  if(modern)add("m","statue",narrow?.18:-.70,narrow?-.94:-.39,narrow?.62:1.10,-a);
  add(modern?"fair":"m","market",x,y,s,0,paint[(i+(modern?1:0))%paint.length]);
  if(!narrow){
    add("bench","parkseat",-.99,-.42,.80,Math.PI/2);
    add("t0","tree1",-1.02,-.94,1.31);
    if(!modern)add("t1","tree1",.81,-.44,1.49);
    if(t>5)add("x","fir",-.98,.02,.87);
    if(t>4)for(let k=0;k<(small?2:4);k++){
      add("y"+k,k%2?"bikeb":"bike",-.64+k*.16,-.95,.49,-Math.PI/2+rand(i,k)*.19,paint[k]);
    }
  }else if(t>4)add("y0","bike",.58,-.97,.50,0,paint[0]);
  add("t2","tree1",.98,-.99,1.14);
  if(v.age>0)add("light","lantern",1.046,.03,.94);
  if(!small&&!narrow)add("bed","flowers",-.47,.054,1);
}

// Positions use the counter's local coordinates so the same rig can serve
// every orientation. The callers provide the decade's clothes and gestures.
export function marketPeople(tw,b,v,small){
  const {x,y,s}=layout(b,v),at=ground(tw,b),people=[];
  function person(u,w,yaw,job){
    const p=at(x+s*u,y+s*w);
    p[2]+=.032;
    people.push({at:[...p,tw.a/1000+yaw],job,scale:s});
  }
  person(-.19,.233,-1.47,"serve");
  person(-.12,-.29,1.71,"buy");
  if(!small){
    person(.25,.213,-1.78,"serve");
    person(.32,-.32,1.96,"buy");
  }
  return people;
}

export function streetModels({make,decorate,box,rod,tube,round,face}){
  const iron=34,cream=33,timber=35,oak=20,brass=50;
  // A sewn awning over a timber frame. Each stripe has a scalloped edge,
  // a shaded underside and one sunlit ridge. iA gives towns different cloth.
  make("market",()=>{
    for(const x of [-.54,.54]){
      for(const y of [-.115,.384]){
        box(x-.018,x+.018,y-.018,y+.018,0,.68,timber,27);
        rod([x,y,.51],[x*.67,y,.67],.012,oak);
      }
      rod([x,-.21,.65],[x,.13,.785],.018,timber);
      rod([x,.13,.785],[x,.47,.65],.018,timber);
    }
    for(const y of [-.115,.384])box(-.58,.58,y-.018,y+.018,.659,.685,oak);
    for(let i=0;i<11;i++){
      const left=(i-5.5)*.117,right=left+.117,k=i%2?0:9;
      for(const side of [-1,1]){
        const y=.13+side*.35,a=side<0?left:right,b=side<0?right:left;
        const cloth=[[a,y,.645],[b,y,.645],[b,.13,.79],[a,.13,.79]];
        face(cloth,cream,k,255);
        face(cloth.reverse(),cream,k,175);
        face([[a,y,.59],[b,y,.59],[b,y,.645],[a,y,.645]],cream,k);
        face([[a,y,.59],[(a+b)/2,y,.565],[(a+b)/2,y,.565],[b,y,.59]],cream,k);
      }
    }
    // Crates with planked fronts, separated piles of produce and a scale.
    box(-.542,.542,-.101,.097,.012,.217,timber,27);
    box(-.59,.59,-.119,.12,.207,.23,oak,27);
    for(let j=0;j<4;j++)box(-.524,.524,-.111,-.098,.041+j*.041,.076+j*.041,j%2?20:21,27);
    for(const x of [-.48,0,.48])box(x-.015,x+.015,-.118,-.105,.015,.207,timber);
    for(const [x,col] of [[-.411,27],[-.16,28],[.09,37]]){
      box(x-.115,x+.115,-.09,.088,.23,.252,19);
      for(const y of [-.09,.09])box(x-.117,x+.117,y-.007,y+.007,.228,.275,21);
      for(const u of [-.118,.118])box(x+u-.007,x+u+.007,-.094,.094,.23,.275,oak);
      for(const u of [-.072,0,.072])for(const w of [-.039,.039]){
        round([[.026,.251,col],[.037,.277,col],[.021,.302,col],[0,.306,col]],{x:x+u,y:w,n:6});
      }
    }
    box(.30,.46,-.086,.072,.23,.26,iron);
    box(.34,.42,-.038,.027,.26,.312,brass);
    round([[.054,.30,iron],[.108,.344,brass],[.091,.348,brass],[0,.316,iron]],{x:.38,n:12});
    rod([-.38,.114,.76],[-.38,.114,.626],.006,iron);
    round([[.011,.54,47],[.043,.568,47],[.034,.619,iron],[.088,.619,iron],[.024,.654,iron]],
      {x:-.38,y:.114,k:[13,13,0,0],n:8});
  });
  make("flowers",()=>{
    box(-.276,.276,-.086,.086,.01,.095,53);
    for(const y of [-.088,.088])box(-.285,.285,y-.009,y+.009,.092,.121,2);
    for(let i=0;i<7;i++){
      const x=(i-3)*.07,y=Math.sin(i*7)*.036,h=.17+.037*Math.cos(i*3);
      round([[.022,.088,39],[.061,.132,37],[.024,h,37],[.045,h+.008,i%2?27:28],[0,h+.042,0]],{x,y,n:5});
    }
  });
  // Street-facing shop windows on the older rows of houses. At night the
  // shader lights the glass according to the actual local power supply.
  for(const [name,y] of [["row2",-.333],["row3",-.353]])decorate(name,()=>{
    for(const side of [-1,1]){
      const x=side*.355;
      box(x-.187,x+.187,y-.017,y+.008,.037,.223,cream);
      box(x-.167,x+.167,y-.026,y-.009,.055,.209,25,24);
      box(x-.128,x+.128,y-.03,y-.023,.191,.2,47,13);
      box(x-.009,x+.009,y-.037,y-.022,.049,.218,iron);
      box(x-.187,x+.187,y-.046,y,.038,.058,35);
      for(let j=0;j<7;j++){
        const a=x+(j-3.5)*.057,b=a+.057,k=j%2?cream:name==="row2"?31:27;
        face([[a,y-.094,.233],[b,y-.094,.233],[b,y,.296],[a,y,.296]],k);
        face([[a,y-.094,.203],[b,y-.094,.203],[b,y-.094,.233],[a,y-.094,.233]],k);
      }
      rod([x-.168,y,.17],[x-.168,y-.089,.228],.007,iron);
      rod([x+.168,y,.17],[x+.168,y-.089,.228],.007,iron);
    }
  });
  // A recessed foyer, window fins, entry canopy and roof vents break up the
  // newer office towers without adding instance batches to the city.
  decorate("office",()=>{
    for(const x of [-.43,-.23,0,.23,.43])box(x-.011,x+.011,-.417,-.387,.04,2.095,12);
    box(-.51,.21,-.596,-.40,.344,.375,17);
    for(const x of [-.482,.182])rod([x,-.583,0],[x,-.583,.35],.014,23);
    for(const x of [-.11,.11]){
      box(x-.249,x-.051,-.562,-.545,.012,.301,32);
      box(x-.235,x-.065,-.569,-.556,.038,.279,25,24);
    }
    box(-.263,-.057,-.576,-.561,.279,.298,47,13);
    for(let j=0;j<2;j++){
      const x=.22+j*.13;
      box(x-.054,x+.054,.12,.289,2.13,2.213,11);
      for(let k=0;k<4;k++)box(x-.041,x+.041,.132+.035*k,.15+.035*k,2.212,2.226,17);
    }
  });
  decorate("church2",()=>{
    // Patinated roof seams, a gilded clock on both faces of the tower and
    // glazed lancets set into the original brick nave.
    for(const sign of [-1,1]){
      for(const x of [-.72,-1.05])rod([x,.41*sign,1.48],[-.884,0,3.23],.012,39,5,.004);
      const dial=(d,r,c)=>tube(1,[-.885,sign*(.353+d)-.009,.633],r,r,.018,c,{n:16});
      dial(0,.204,brass);dial(.018,.178,26);
      const y=sign*.386;
      rod([-.885,y,.633],[-.799,y,.691],.012,cream);
      rod([-.885,y,.633],[-.974,y,.742],.010,cream);
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6,at=r=>[-.885+r*Math.cos(a),y,.633+r*Math.sin(a)];
        rod(at(.145),at(.167),.008,brass,4);
      }
      for(let j=0;j<5;j++){
        const x=-.38+j*.341,u=.396*sign;
        box(x-.074,x+.074,u-.011,u+.011,.136,.383,25,13);
        const a=x-sign*.074,b=x+sign*.074;
        face([[b,u,.383],[a,u,.383],[x,u,.47],[x,u,.47]],25,13);
        box(x-.009,x+.009,u-.017,u+.017,.136,.449,cream);
        box(x-.10,x+.10,u-.031,u+.031,.103,.139,53);
        for(const X of [a,b])rod([X,u,.383],[x,u,.47],.011,cream);
      }
    }
    box(-1.245,-1.216,-.149,.149,.01,.4,53);
    box(-1.258,-1.244,-.116,.116,.01,.378,35);
    box(-1.268,-1.254,-.01,.01,.01,.378,46);
  });
  decorate("house1",()=>{
    // Dormer, painted entry, stone sill and rainwater pipes.
    box(-.068,.068,-.322,-.297,.338,.469,25,13);
    box(-.007,.007,-.33,-.321,.331,.478,cream);
    box(-.087,.087,-.337,-.30,.314,.341,cream);
    box(-.088,.088,-.312,-.286,.006,.219,cream);
    box(-.071,.071,-.317,-.311,.008,.205,39);
    box(-.11,.11,-.374,-.295,.002,.033,53);
    for(const x of [-.39,.39])rod([x,-.311,.017],[x,-.311,.255],.014,17);
    rod([-.48,-.359,.223],[.48,-.359,.223],.014,17);
  });
}
