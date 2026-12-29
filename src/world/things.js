// Vehicles and landmarks of the living map that the page builds itself with the kit (kit.js): drawings of the game, no real makes or buildings. x is forward, z is up.
// Colours are numbers of the palette of the packed map; kind of surface 9 takes the colour of the single thing, 13 is a lamp.
export function things({make,box,round,tube,rod,face,lean,hue}){
  const DARK=34,WOOD=20,PLANK=3,HUB=21,BAY=46,GLASS=32,LAMP=47,STONE=1,JOINT=41,GOLD=hue("#e7b13c");
  const wheel=(x,y,z,r,w,c=DARK,hub=11)=>{tube(1,[x,y-w,z],r,r,2*w,c,{n:12,k:c===19?27:25});const o=y<0?-1:1;tube(1,[x,y+o*w-(o<0?.003:0),z],r*.55,r*.55,.003,hub,{n:8,k:c===19?27:26})};
  // a farm cart with a horse, loaded with sacks and planks
  make("cart",()=>{
    box(-.205,.035,-.050,.050,.062,.074,WOOD,27);for(const o of[-1,1])box(-.207,.037,o<0?-.055:.048,o<0?-.048:.055,.070,.104,PLANK,27,.001);box(-.210,-.203,-.052,.052,.070,.104,PLANK,27);
    for(const o of[-1,1]){wheel(-.120,o*.064,.044,.044,.006,19,HUB);box(.035,.165,o<0?-.031:.027,o<0?-.027:.031,.070,.076,19,27)}
    box(-.198,-.128,-.040,.000,.074,.122,7,0,.006);box(-.190,-.120,.002,.040,.074,.112,8,0,.006);box(-.112,.030,-.040,.040,.074,.092,HUB,0,.002);
    tube(0,[.088,0,.098],.025,.029,.094,BAY,{n:8});for(const x of[.098,.106,.166,.174])box(x-.006,x+.006,x%.016<.008?-.024:.012,x%.016<.008?-.012:.024,0,.085,BAY,0,.001);
    face([[.160,-.014,.105],[.186,-.012,.100],[.212,-.009,.156],[.192,-.009,.166]],BAY);face([[.186,.012,.100],[.160,.014,.105],[.192,.009,.166],[.212,.009,.156]],BAY);face([[.186,-.012,.100],[.186,.012,.100],[.212,.009,.156],[.212,-.009,.156]],BAY);face([[.160,.014,.105],[.160,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],DARK);
    box(.194,.234,-.010,.010,.146,.166,BAY,0,.002);box(.194,.199,-.009,-.004,.166,.176,DARK);box(.194,.199,.004,.009,.166,.176,DARK);box(.076,.086,-.005,.005,.050,.108,DARK)});
  // a lorry with an open bed, crates and pipes
  make("lorry",()=>{
    box(-.200,.196,-.038,.038,.030,.046,DARK);box(.082,.150,-.052,.052,.044,.128,0,9,.005);face([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],GLASS,24,255);for(const o of[-1,1])face((L=>o<0?L:L.reverse())([[.094,o*.0515,.086],[.140,o*.0515,.086],[.138,o*.0495,.116],[.096,o*.0495,.116]]),GLASS,24,255);
    box(.150,.198,-.046,.046,.044,.090,0,9,.004);box(.197,.202,-.040,.040,.046,.056,11);for(const o of[-1,1])box(.197,.201,o*.030-.007,o*.030+.007,.062,.076,LAMP,13);
    box(-.202,.078,-.056,.056,.044,.056,WOOD,27);for(const o of[-1,1])box(-.202,.078,o<0?-.058:.052,o<0?-.052:.058,.056,.084,PLANK,27);box(-.206,-.200,-.058,.058,.050,.084,PLANK,27);
    box(-.190,-.108,-.044,.044,.056,.112,HUB,27,.002);for(const[y,z]of[[-.030,.068],[0,.068],[.030,.068],[-.015,.093],[.015,.093]])tube(0,[-.098,y,z],.0135,.0135,.168,31,{n:8,k:23,cap:DARK});
    for(const x of[.150,-.070,-.146])for(const o of[-1,1])wheel(x,o*.050,.030,.030,.009)});
  const auto=()=>{
    box(-.110,.110,-.046,.046,.020,.056,0,9,.004);box(-.076,.046,-.041,.041,.056,.088,GLASS,24,.012);box(-.062,.032,-.030,.030,.0865,.092,0,9,.002);box(-.112,-.108,-.040,.040,.026,.036,11);box(.108,.112,-.040,.040,.026,.036,11);
    for(const o of[-1,1]){box(.107,.111,o*.032-.007,o*.032+.007,.040,.050,LAMP,13);box(-.111,-.107,o*.032-.007,o*.032+.007,.040,.050,27,31);for(const x of[.066,-.066])wheel(x,o*.042,.021,.021,.007)}};
  make("car",auto);make("carup",()=>{auto();lean(.62)});
  // the stone on which a landmark stands
  const step=(r,z0,z1,c)=>[[r,z0,c],[r,z1,c],[r,z1,c]];
  make("plinth",()=>{round([...step(.52,0,.06,53),...step(.44,.06,.12,JOINT),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,GOLD],[.40,.27,GOLD],[.40,.31,GOLD],[.40,.31,STONE],[0,.31,STONE]],{n:22})});
  // figures for landmarks that have no model of their own on the map: a lighthouse, a globe, a flag, a wood
  make("lighthouse",()=>{round([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.10,1],[.165,.34,1],[.165,.34,27],[.150,.54,27],[.150,.54,1],[.125,.80,1],[.125,.80,DARK],[.19,.82,DARK],[.19,.86,DARK],[.19,.86,DARK],[.10,.86,DARK],[.10,.86,LAMP],[.10,1.0,LAMP],[.10,1.0,27],[.15,1.0,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})});
  make("globe",()=>{round([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});const R=.36,z=.17+R,L=[];for(let j=0;j<=10;j++){const a=(j/10-.5)*3.14159;L.push([Math.cos(a)*R,Math.sin(a)*R,30])}round(L,{z,n:18});
    const n=26,t=.42;for(const[r0,r1,s]of[[.47,.54,1]])for(let i=0;i<n;i++){const at=(a,r,h)=>{const x=r*Math.cos(a),y=r*Math.sin(a);return[x*Math.cos(t)-h*Math.sin(t),y,z+x*Math.sin(t)+h*Math.cos(t)]},a=i/n*6.28319,b=(i+1)/n*6.28319;for(const h of[.02,-.02])face((Q=>h>0?Q:Q.reverse())([at(a,r0,h),at(a,r1,h),at(b,r1,h),at(b,r0,h)]),GOLD);face([at(a,r1,-.02),at(b,r1,-.02),at(b,r1,.02),at(a,r1,.02)],GOLD);face([at(b,r0,-.02),at(a,r0,-.02),at(a,r0,.02),at(b,r0,.02)],GOLD)}});
  make("flag",()=>{round([[.21,0,8],[.21,.07,8],[.10,.11,8],[0,.11,8]],{n:14});tube(2,[0,0,.05],.045,.034,1.27,11,{n:9});round([[0,1.30,GOLD],[.065,1.345,GOLD],[0,1.40,GOLD]],{n:9});
    const M=7,D=.032,Z=[.66,1.27],wave=u=>.085*Math.sin(u*5.4)*u,cut=u=>u>.68?(u-.68)/.32*.21:0,mid=(Z[0]+Z[1])/2,at=(u,z,d)=>[.03+u*.82,wave(u)+d,z-.05*u*u],top=()=>Z[1],low=()=>Z[0],up=u=>mid+cut(u),dn=u=>mid-cut(u);
    for(let i=0;i<M;i++){const a=i/M,b=(i+1)/M;for(const[lo,hi]of[[low,dn],[up,top]]){for(const d of[D,-D])face([at(a,lo(a),d),at(b,lo(b),d),at(b,hi(b),d),at(a,hi(a),d)],27);for(const h of[lo,hi])if(h===low||h===top||cut(b)>0)face([at(a,h(a),-D),at(b,h(b),-D),at(b,h(b),D),at(a,h(a),D)],27);if(i===M-1)face([at(b,lo(b),-D),at(b,hi(b),-D),at(b,hi(b),D),at(b,lo(b),D)],27)}}});
  // a wheel with wings, a stork on a cold chimney, a house, a tower
  make("wingwheel",()=>{const z=.52,R=.40,r=.31,w=.055,n=20;for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319,at=(q,h,t)=>[h*Math.cos(q),t,z+h*Math.sin(q)];face([at(a,R,w),at(b,R,w),at(b,R,-w),at(a,R,-w)],GOLD);face([at(b,r,w),at(a,r,w),at(a,r,-w),at(b,r,-w)],GOLD);for(const o of[1,-1])face([at(a,r,o*w),at(b,r,o*w),at(b,R,o*w),at(a,R,o*w)],GOLD)}
    tube(1,[0,-.09,z],.095,.095,.18,GOLD,{n:12});for(let i=0;i<8;i++){const a=i/8*6.28319+.39;rod([.08*Math.cos(a),0,z+.08*Math.sin(a)],[.32*Math.cos(a),0,z+.32*Math.sin(a)],.026,GOLD,5)}rod([0,0,0],[0,0,.14],.10,GOLD,10,.07);
    for(const o of[-1,1])for(const[j,L,h]of[[0,.98,.62],[1,.80,.36],[2,.60,.13]]){const x=o*.10,y=.10*(o>0?1:-1)*0;face([[x,.07,z+.10-j*.07],[x,.07,z-.02-j*.07],[o*L*.86,.02,z+h-.10],[o*L,.02,z+h+.05]],GOLD)}});
  make("stork",()=>{round([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,WOOD],[.25,.90,WOOD],[.23,.95,WOOD],[.10,.92,WOOD]],{n:14});for(const o of[-1,1])rod([.01,o*.035,.92],[.0,o*.035,1.15],.014,27,5);
    round(Array.from({length:7},(_,j)=>{const a=(j/6-.5)*3.14159;return[Math.cos(a)*.105,Math.sin(a)*.095,STONE]}),{z:1.22,n:12,sx:1.75});rod([-.15,0,1.21],[-.30,0,1.13],.055,DARK,6,.02);rod([.13,0,1.26],[.20,0,1.45],.036,STONE,7,.028);round(Array.from({length:6},(_,j)=>{const a=(j/5-.5)*3.14159;return[Math.cos(a)*.052,Math.sin(a)*.050,STONE]}),{x:.21,z:1.48,n:10});rod([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});
  // flat shapes, as thick as a book: a sun, a flash of lightning, an arrow into the ground, a wind turbine
  const slab=(Q,w,c)=>{for(const o of[-w,w])for(let i=1;i<Q.length-1;i+=2)face([Q[0],Q[i],Q[i+1],Q[Math.min(i+2,Q.length-1)]].map(([x,z])=>[x,o,z]),c);Q.forEach(([x,z],i)=>{const[a,b]=Q[(i+1)%Q.length];face([[x,-w,z],[a,-w,b],[a,w,b],[x,w,z]],c)})},foot=(r=.20,h=.10)=>round([[r,0,GOLD],[r,h*.6,GOLD],[r*.45,h,GOLD],[0,h,GOLD]],{n:12});
  make("sunface",()=>{const z=.66;foot();rod([0,0,.08],[0,0,.40],.05,GOLD,8);tube(1,[0,-.075,z],.27,.27,.15,GOLD,{n:18});for(let i=0;i<12;i++){const a=i/12*6.28319+.262,at=(r,d)=>[r*Math.cos(a)-d*Math.sin(a),z+r*Math.sin(a)+d*Math.cos(a)];slab([at(.31,-.075),at(.31,.075),at(i%2?.50:.58,0)],.05,GOLD)}});
  make("bolt",()=>{foot(.24);slab([[.00,1.30],[.33,1.30],[.10,.62],[-.23,.62]],.085,GOLD);slab([[-.10,.78],[.29,.78],[-.12,.07]],.085,GOLD)});
  make("arrow",()=>{round([[.40,0,GOLD],[.40,.09,GOLD],[.31,.12,GOLD],[.27,.04,DARK],[0,.04,DARK]],{n:20});slab([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.10,GOLD);slab([[-.33,.62],[.33,.62],[0,.10]],.10,GOLD)});
  make("rotor",()=>{foot();rod([0,0,.06],[0,0,.84],.055,GOLD,8,.036);tube(1,[0,-.12,.84],.075,.075,.17,GOLD,{n:10});for(let i=0;i<3;i++){const a=1.5708+i*2.0944,at=(r,d)=>[r*Math.cos(a)-d*Math.sin(a),.84+r*Math.sin(a)+d*Math.cos(a)];slab([at(.05,-.035),at(.18,-.085),at(.56,-.012),at(.56,.012),at(.05,.045)],.030,GOLD)}});
  make("keep",()=>{round([...step(.36,0,.06,8),[.29,.06,STONE],[.265,.16,STONE],[.25,.78,STONE],[.25,.78,STONE],[.33,.88,STONE],[.33,1.0,STONE],[.33,1.0,STONE],[.25,1.0,STONE],[.25,1.0,JOINT],[.25,.93,JOINT],[.25,.93,JOINT],[0,.93,JOINT]],{n:18});for(let i=0;i<8;i++){const a=i/8*6.28319;rod([.29*Math.cos(a),.29*Math.sin(a),.99],[.29*Math.cos(a),.29*Math.sin(a),1.13],.062,STONE,4)}for(let i=0;i<8;i++){const a=i/8*6.28319;box(.29*Math.cos(a)-.04,.29*Math.cos(a)+.04,.29*Math.sin(a)-.04,.29*Math.sin(a)+.04,1.12,1.132,STONE)}});
  // what stands there while snow lies: a snowman in the gardens, and on the square a fir tree with lights
  make("snowman",()=>{round([[.10,0,0],[.150,.07,0],[.135,.17,0],[.06,.235,0]],{n:12});round([[.06,.20,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12});round([[.03,.365,0],[.074,.41,0],[.070,.475,0],[.03,.515,0],[0,.52,0]],{n:12});
    round([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.60,34],[0,.602,34]],{n:10});rod([0,-.066,.445],[0,-.160,.437],.015,29,6,.003);for(const x of[-.026,.026])box(x-.008,x+.008,-.077,-.062,.462,.478,34);for(const z of[.26,.31])box(-.009,.009,-.113,-.095,z,z+.018,34);
    for(const d of[-1,1]){rod([d*.085,0,.31],[d*.235,-.02,.40],.009,19,5);rod([d*.19,-.012,.375],[d*.235,-.05,.42],.006,19,4)}round([[.080,.375,27],[.088,.39,27],[.080,.405,27]],{n:12});rod([.05,-.070,.39],[.065,-.115,.27],.020,27,5,.016)});
  make("fir",()=>{tube(2,[0,0,0],.055,.05,.20,19,{n:7});box(-.17,.17,-.17,.17,0,.07,20);for(const[r,a,b]of[[.42,.16,.66],[.345,.44,.92],[.265,.70,1.16],[.18,.95,1.40]])round([[0,a,39],[r,a,39],[r*.92,a+.035,39],[0,b,39]],{n:13,k:15});
    for(const[r,z,n]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.30,.36,9],[.24,.63,7],[.165,.885,6]])for(let i=0;i<n;i++){const a=i/n*6.283+z*5,x=r*.97*Math.cos(a),y=r*.97*Math.sin(a);box(x-.018,x+.018,y-.018,y+.018,z,z+.040,47,13)}
    round([[0,1.375,28],[.060,1.42,28],[0,1.47,28]],{n:5})});
  make("wood",()=>{const pine=(x,y,s)=>{tube(2,[x,y,0],.035*s,.030*s,.2*s,19,{n:6});for(const[r,a,b]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])round([[0,a*s,39],[r*s,a*s,39],[r*s,a*s,39],[0,b*s,39]],{x,y,n:9})};pine(0,.02,1.25);pine(.27,-.12,.86);pine(-.25,-.10,.95)});
}
// what stands on the stone for each landmark (marks.js): models with place and size
export const STATUE={rail:[["wingwheel"]],one:[["flag",-.30]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};
