// Grid storage illustration, in the same Z-up site coordinates as plant.js.
// The service doors face +X. The cooling and control bay faces the south aisle.
export function storage(g) {
  const white='#eef1ed', pale='#c6d0d0', steel='#8798a0', metal='#637784';
  const slate='#334550', dark='#14242f', teal='#134453', mint='#1c928b';
  const amber='#fbb222', orange='#ff6919', green='#32ffb5!', copper='#c47642';
  const concrete='#b5b7b2', black='#10212a';
  const box=(x,y,z,dx,dy,dz,color,rotation)=>g.box([x,y,z],[dx,dy,dz],color,rotation);
  const upright=(x,y,bottom,top,r,color,n=6)=>g.rod([x,y,bottom],[x,y,top],r,color,n);

  // Two inset colours and a projecting terminal form the battery stencil.
  function battery(x,y,z,w,side=false){
    function print(u,v,width,height,paint){
      const a=(u-width/2)*w,b=(u+width/2)*w,h=height*w/2;
      const p=(s,t)=>side?[x+s,y-v,z+t]:[x+v,y+s,z+t];
      g.tri(p(a,-h),p(b,-h),p(b,h),paint);
      g.tri(p(a,-h),p(b,h),p(a,h),paint);
    }
    const ink=side?white:teal;
    print(0,0,.91,.516,ink);
    print(.49,0,.07,.19,ink);
    print(0,.002,.81,.41,side?teal:white);
    for(let i=-1;i<=1;i++) print(i*.247,.004,.184,.302,i===-1?ink:mint);
  }

  function caution(x,y,z,s){
    g.tri([x,y-s,z-s*.62],[x,y+s,z-s*.62],[x,y,z+1.12*s],amber);
    g.tri([x+.001,y-.27*s,z],[x+.001,y+.12*s,z],[x+.001,y+.08*s,z+.68*s],dark);
    g.tri([x+.001,y-.08*s,z-.45*s],[x+.001,y+.29*s,z+.17*s],[x+.001,y-.10*s,z+.17*s],dark);
  }

  function bank(x,y,front){
    const at=(u,v,z,dx,dy,dz,c,r)=>box(x+u,y+v,z,dx,dy,dz,c,r);
    at(0,0,.041,.777,1.687,.064,concrete);
    at(0,0,.099,.612,1.56,.058,slate);
    at(0,0,.416,.566,1.51,.59,metal);
    at(0,0,.729,.625,1.574,.045,pale);
    at(0,0,.755,.59,1.50,.01,white);
    for(const v of [-.748,.748]){
      for(const u of [-.27,.27]) at(u,v,.419,.042,.053,.59,white);
      at(0,v,.761,.61,.036,.026,steel);
    }
    at(.286,0,.409,.024,1.452,.564,dark);
    at(.311,0,.141,.008,1.445,.012,mint);
    for(let i=0;i<6;i++){
      const v=(i-2.5)*.24;
      at(.3,v,.414,.022,.232,.549,white);
      at(.315,v+.088,.394,.012,.019,.082,dark);
      at(.315,v-.062,.537,.011,.061,.019,teal);
      at(.322,v-.062,.537,.005,.041,.009,green);
      // Recessed inlet and exhaust grilles with angled aluminium vanes.
      for(const z of [.221,.616]){
        at(.313,v,z,.009,.18,.091,slate);
        const n=front?5:3;
        for(let l=0;l<n;l++){
          at(.321,v,z+.088*((l+.5)/n-.5),.016,.179,.005,
            z>.4?pale:steel,[0,.39,0]);
        }
      }
      if(front){
        at(.324,v+.088,.397,.011,.007,.046,pale);
        for(const z of [.284,.532]) at(.314,v-.107,z,.012,.009,.034,metal);
        battery(x+.314,y+v-.014,.427,.103);
        caution(x+.314,y+v+.073,.303,.019);
        at(.314,v-.07,.297,.005,.043,.017,steel);
      }
      at(0,v,.763,.47,.216,.007,pale);
    }

    // Cooling fans, guards, battery gauge and disconnect switch.
    at(0,-.766,.419,.549,.038,.587,teal);
    at(-.123,-.793,.421,.258,.027,.558,slate);
    for(const z of [.309,.554]){
      const hub=x-.123;
      g.rod([hub,y-.805,z],[hub,y-.82,z],.112,steel,12);
      g.rod([hub,y-.82,z],[hub,y-.824,z],.101,black,12);
      if(front){
        for(let i=0;i<5;i++){
          const a=i*Math.PI/5;
          at(-.123,-.829,z,.205,.007,.005,metal,[0,a,0]);
        }
        g.rod([hub,y-.823,z],[hub,y-.834,z],.022,pale,10);
      }
    }
    battery(x+.125,y-.788,.568,.185,true);
    at(.131,-.803,.396,.145,.04,.097,dark);
    at(.131,-.826,.41,.097,.012,.021,green);
    at(.176,-.83,.367,.021,.022,.021,orange);
    for(let i=0;i<6;i++) at(.13,-.795,.193+i*.021,.187,.021,.012,steel);
    for(const v of [-.68,.67]) at(.339,v,.083,.061,.063,.021,metal);
  }

  function transformer(x,y){
    const at=(u,v,z,dx,dy,dz,c)=>box(x+u,y+v,z,dx,dy,dz,c);
    at(0,0,.044,.795,1.678,.073,concrete);
    at(0,.254,.146,.535,.746,.129,slate);
    at(0,.254,.395,.388,.676,.428,metal);
    at(0,.254,.621,.47,.741,.044,steel);
    for(let i=0;i<15;i++) at(.241,-.056+i*.044,.388,.115,.019,.332,steel);
    for(let i=0;i<9;i++) at(-.165+i*.041,-.131,.388,.017,.101,.332,steel);
    for(const dx of [-.189,.292]) at(dx,.243,.553,.027,.678,.025,pale);

    // Paired bushings with ceramic skirts and bent high-side conductors.
    for(let i=0;i<3;i++){
      const b=y+.061+i*.193;
      for(const sign of [-1,1]){
        const a=x+sign*.116, top=sign===1?.818:.885;
        upright(a,b,.637,top,.019,'#633626');
        for(let j=0;j<4;j++) upright(a,b,.661+j*.039,.674+j*.039,.032,'#7c4935');
        upright(a,b,top,top+.036,.011,copper);
        const elbow=[a-.051,b,top+.091];
        g.rod([a,b,top+.027],elbow,.007,dark,5);
        g.rod(elbow,[x-.344,b,top+.063],.007,dark,5);
        g.rod([x-.344,b,top+.063],[x-.344,b,.091],.008,dark,5);
      }
    }
    at(0,-.465,.387,.444,.453,.621,pale);
    at(0,-.465,.713,.475,.474,.033,white);
    for(const u of [-.571,-.358]){
      at(.227,u,.398,.028,.204,.567,white);
      at(.246,u,.567,.015,.156,.141,slate);
      for(let j=0;j<5;j++) at(.257,u,.515+j*.026,.017,.155,.012,steel);
      at(.25,u+.066,.34,.018,.012,.076,dark);
      caution(x+.244,y+u,.367,.03);
    }
    for(let i=0;i<3;i++){
      const q=y-.222+i*.041;
      g.rod([x+.08,q,.18],[x+.318,q,.18],.013,orange,6);
      upright(x+.318,q,.075,.18,.013,orange,6);
    }
  }

  function switchyard(){
    // Separate switchgear behind the maintenance aisle.
    box(13.16,2.38,.05,1.01,5.51,.08,concrete);
    for(let i=0;i<4;i++){
      const y=.083+i*.44;
      box(13.19,y,.428,.6,.432,.693,pale);
      box(13.501,y,.424,.032,.408,.648,white);
      box(13.528,y,.559,.034,.212,.12,slate);
      box(13.548,y,.564,.011,.154,.064,'#5dcdcd!');
      box(13.524,y+.146,.375,.026,.026,.107,dark);
      caution(13.52,y,.348,.042);
    }
    box(13.165,.741,.792,.68,1.811,.051,white);
    for(const y of [2.26,4.59]){
      for(const x of [12.827,13.489]){
        upright(x,y,.084,1.283,.028,steel);
        box(x,y,.127,.123,.123,.078,slate);
      }
      box(13.16,y,1.27,.936,.072,.077,metal);
      for(let i=0;i<3;i++){
        const x=12.845+i*.308;
        upright(x,y,1.303,1.566,.026,'#704233');
        for(let j=0;j<5;j++) upright(x,y,1.34+.041*j,1.355+.041*j,.051,'#824b32');
        upright(x,y,1.555,1.617,.019,copper);
      }
    }
    for(let i=0;i<3;i++){
      const x=12.845+i*.308;
      const wire=t=>[x,2.26+2.33*t,1.59-.44*t*(1-t)];
      for(let j=0;j<6;j++) g.rod(wire(j/6),wire((j+1)/6),.007,dark,5);
      box(x,3.405,.335,.245,1.082,.481,metal);
      for(let j=0;j<8;j++) box(x,3+j*.119,.354,.267,.047,.436,steel);
      upright(x,3.41,.57,1.494,.015,copper);
    }
  }

  function technician(x,y){
    const navy='#233649', boot='#15212c', tape='#e3eddb';
    const limb=(a,b,r,c)=>g.rod([x+a[0],y+a[1],a[2]],[x+b[0],y+b[1],b[2]],r,c,7);
    for(const s of [-1,1]){
      box(x-.008,y+.028*s,.032,.063,.037,.026,boot);
      limb([0,.028*s,.039],[.009,.019*s,.186],.022,navy);
      upright(x+.003,y+.025*s,.074,.09,.024,tape);
      limb([.008,.032*s,.261],[-.016,.064*s,.191],.019,orange);
      limb([-.016,.064*s,.191],[-.071,.041*s,.222],.016,orange);
      limb([-.071,.041*s,.222],[-.083,.038*s,.224],.014,boot);
    }
    g.rod([x+.009,y,.17],[x,y,.292],.044,orange,9,.053);
    upright(x+.006,y,.193,.208,.05,tape);
    upright(x+.003,y,.247,.257,.053,tape);
    upright(x-.005,y,.285,.351,.034,'#986b4f',9);
    upright(x-.012,y,.343,.355,.045,white,10);
    g.rod([x-.006,y,.355],[x-.006,y,.382],.04,white,10,.028);
    box(x-.083,y,.237,.013,.105,.069,slate,[0,-.42,0]);
  }

  // The host supplies the underlying extension. Keep the lanes flush with it.
  box(15.25,2.47,.005,5.38,6.42,.01,'#a5a9a0');
  for(const [x,w] of [[13.996,.464],[15.337,.683],[17.335,1.176]]){
    box(x,2.47,.013,w,6.41,.006,'#525e69');
    for(const s of [-1,1]) box(x+s*(w/2-.039),2.47,.018,.016,6.36,.003,white);
  }
  for(let i=0;i<9;i++) box(17.335,-.494+i*.72,.018,.024,.313,.003,pale);
  for(const x of [14.51,16.18]){
    for(const y of [2.27,4.47]) bank(x,y,x===16.18);
  }
  transformer(16.14,.22);
  transformer(14.55,.22);
  switchyard();
  for(const y of [-.609,1.252,3.371,5.356]){
    upright(16.618,y,.011,.237,.024,amber);
    for(const z of [.111,.181]) upright(16.618,y,z,z+.034,.025,dark);
  }
  technician(16.655,1.643);
}
