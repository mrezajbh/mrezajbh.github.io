// What stands where on the living map: turns the state of the game into a list of things (model, place, size, direction, colours).
// The plans of the towns come with the packed map (layout of the game, not the real streets). The same state always gives the same picture.
import {harbour} from "./port.js";
import {burners} from "./plasma.js";
import {districtLots,district} from "./districts.js";
const rnd=n=>{let x=Math.imul(n^n>>>15,2246822519);x=Math.imul(x^x>>>13,3266489917);return((x^x>>>16)>>>0)/4294967296};
export const rand=(s,k)=>rnd(Math.imul(s+1,73856093)^Math.imul(k+7,19349663));
const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const pal=l=>l.map(hex),WHITE=[1,1,1];
// colours of walls and roofs by age
const WALL=[pal(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),pal(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),pal(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),pal(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),pal(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),pal(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),pal(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])];
const ROOF=[pal(["#b5543c"]),pal(["#b5543c","#b9543a","#5c6670","#a94c37"]),pal(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),pal(["#ad5039","#5c6670","#a94c37","#b9543a"]),pal(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),pal(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),pal(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])];
const BIKES=pal(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),CARS=pal(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]);
// houses of a block by zone (1 inner town, 2 streets around it, 3 outskirts, 4 industry) and age; "+" = one model for the whole block, "=" = two long ones
const Z={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],
2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],
3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],
4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]};
const RENEW=[0,.8,.62,.28,.36,.26,.5],SHARE=[.28,.42,.56,.70,.86,.95,1],BIG2=new Set(["slab"]);
const C4=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]];
export function blocksOf(tw,v){
  const core=tw.core||tw.b.length;
  const base=Math.max(2,Math.min(core,Math.round(core*(.62*SHARE[v.age]+.38*Math.min(1,Math.sqrt(v.grown))))));
  if(!v.districts?.length)return base;
  const last=Math.max(0,...(tw.addresses||[]).slice(0,v.districts.length));
  return Math.min(tw.b.length,Math.max(base+2*v.districts.length,last+1));
}
// the way a plant is drawn: [places, first place, step, models by era]
const SMOKY={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};
export function compose(map,view,small){
  const out=[],plots=[],smoke=[],glow=[],T=map.towns;
  const put=(key,m,x,y,z,s=1,a=0,A=WHITE,B=WHITE,t=13,seed=0)=>out.push({key,m,x,y,z,s,a,A,B,t,seed});
  T.forEach((tw,i)=>{
    const v=view.areas[i],c=Math.cos(tw.a/1000),s=Math.sin(tw.a/1000),n=blocksOf(tw,v),N=tw.core||tw.b.length,age=v.age,S0=i*997;
    const lots=districtLots(tw,v);
    const loc=(b,u,w)=>[b[0]/100+u*c-w*s,b[1]/100+u*s+w*c,b[2]/100];
    for(let k=0;k<n;k++){
      const b=tw.b[k],zone=b[3],sd=b[5]+S0,full=b[4]===15;let born=0;while(born<age&&k>=SHARE[born]*N)born++;let ag=Math.min(born,age);
      for(let a=ag+1;a<=age;a++)if(rand(sd,a)<RENEW[a]*(zone===1&&a<6&&a>3?.45:1)||(zone===4&&a>ag))ag=a;
      const kp=`p${i}.${k}`;                                                 // street and yard of the block, by quarters
      if(k>=N)put(kp+"foundation","retainingwall",...loc(b,0,0),1,tw.a/1000,WHITE,WHITE,i);
      for(let e=0;e<4;e++)if(b[4]>>e&1){const[x,y,z]=loc(b,0,0);plots.push({key:kp+e,x,y,z,s:1.525,a:tw.a/1000+[0,1,2,3][e]*Math.PI/2,age,zone:zone===5&&!v.rail?2:zone,seed:rand(sd,40),t:i})}
      if((k&1)===0||N<8)glow.push([b[0]/100,b[1]/100,b[2]/100+.8,i]);
      if(lots.has(k)){
        district(tw,b,lots.get(k),i,v,put,rand,small);
        if((k&1)&&N>=8)glow.push([b[0]/100,b[1]/100,b[2]/100+.8,i]);
        continue;
      }
      const wall=j=>WALL[ag][Math.floor(rand(sd,60+j)*WALL[ag].length)],roof=j=>ROOF[ag][Math.floor(rand(sd,80+j)*ROOF[ag].length)];
      if(zone===0){                                                          // the market place with the church
        const[x,y,z]=loc(b,.05,.72);put(kp+"c",age>1&&N>14?"church2":"church",x,y,z,.92,tw.a/1000,WHITE,WHITE,i);
        const[x2,y2,z2]=loc(b,0,-.55);if(age<4)put(kp+"m","market",x2,y2,z2,1.05,tw.a/1000,WHITE,WHITE,i);else put(kp+"m","statue",x2,y2,z2,1.1,0,WHITE,WHITE,i);
        for(let j=0;j<(small?3:6);j++){const[x3,y3,z3]=loc(b,-1.05+j*.42,-1.08);put(kp+"t"+j,"tree1",x3,y3,z3,.62,0,WHITE,WHITE,i,rand(sd,j))}
        if(view.t>5){const[x5,y5,z5]=loc(b,-.88,.06);put(kp+"x","fir",x5,y5,z5,1,0,WHITE,WHITE,i,.5)}
        if(view.t>4)for(let j=0,m=Math.abs(c)>.707;j<5;j++){const[x4,y4,z4]=m?loc(b,.98,-.98+j*.16):loc(b,-.98+j*.16,-.98);put(kp+"y"+j,j%2?"bikeb":"bike",x4,y4,z4,.56,tw.a/1000+(m?0:-Math.PI/2)+(rand(sd,j+91)-.5)*.3,BIKES[Math.floor(rand(sd,j+92)*BIKES.length)],WHITE,i,rand(sd,j))}
        continue}
      if(v.ride>3&&zone<4&&full&&k%3===1){const[x4,y4,z4]=loc(b,1.17,k%2?.58:-.58);put(kp+"ch","charger",x4,y4,z4,1.15,tw.a/1000,WHITE,WHITE,i)}      // posts at which cars are charged
      if(zone===5&&v.rail){const[x,y,z]=loc(b,0,.25);put(kp+"s","station",x,y,z,1,tw.a/1000,WHITE,WHITE,i);const[x2,y2,z2]=loc(b,-.75,-.75);put(kp+"h",age<2?"house1":age<4?"row3":"funkis",x2,y2,z2,.95,tw.a/1000,wall(1),roof(1),i,rand(sd,3));const[x3,y3,z3]=loc(b,.75,-.72);put(kp+"h2",age<2?"house2":age<5?"row2":"office",x3,y3,z3,.95,tw.a/1000,wall(2),roof(2),i,rand(sd,4));continue}
      const zn=zone===5?2:zone,opt=Z[zn][ag].split(" "),pick=opt[Math.floor(rand(sd,ag*7+1)*opt.length)],qa=Math.floor(rand(sd,5)*4)*Math.PI/2;
      if(k===2&&age>1&&zn===1&&full&&N>9){const[x,y,z]=loc(b,0,.5);put(kp+"th","townhall",x,y,z,1.25,tw.a/1000,WHITE,WHITE,i,rand(sd,2));for(let j=0;j<4;j++){const[x3,y3,z3]=loc(b,-.9+j*.6,-.75);put(kp+"t"+j,"tree2",x3,y3,z3,.7,0,WHITE,WHITE,i,rand(sd,j))}continue}
      if(pick[0]==="+"&&full){
        const m=pick.slice(1),[x,y,z]=loc(b,0,0),wide=["factory","hall","hallpv"].includes(m),a=tw.a/1000+(wide?(rand(sd,9)<.5?0:Math.PI):qa);
        if(wide){const[x1,y1]=loc(b,0,.42);put(kp+"b",m,x1,y1,z,.98,a,wall(0),roof(0),i,rand(sd,3));const[x2,y2]=loc(b,-.7,-.95);put(kp+"b2",age<3?"workshop":age<6?"tanks":"battery",x2,y2,z,age<3?.8:.62,tw.a/1000,wall(1),roof(1),i,rand(sd,4))}
        else put(kp+"b",m,x,y,z,m==="farm"?1:.98,a,wall(0),roof(0),i,rand(sd,3));
        if(m==="block")for(let j=0;j<(small?1:3);j++){const q=rand(sd,j+50)*6.3,[x3,y3,z3]=loc(b,(.12+.2*j)*Math.cos(q),(.12+.2*j)*Math.sin(q));put(kp+"t"+j,j===1?"tree2":"tree1",x3,y3,z3,.62+.3*rand(sd,j+53),0,WHITE,WHITE,i,rand(sd,j+56))}      // the trees of the yard
        if(SMOKY[m]&&v.stack>0)smoke.push({i,m,x,y,z,a,s:.98,p:v.stack*SMOKY[m],d:v.stackd,w:[x,y]});
        if(m==="farm")for(let j=0;j<2;j++){const[x3,y3,z3]=loc(b,-1.1+2.2*j,-1.05+rand(sd,j)*.5);put(kp+"t"+j,"tree1",x3,y3,z3,1,0,WHITE,WHITE,i,rand(sd,j+20))}
        continue}
      if(pick[0]==="="&&full){for(let j=0;j<2;j++){const[x,y,z]=loc(b,0,j?.66:-.60);put(kp+"b"+j,pick.slice(1),x,y,z,.98,tw.a/1000,wall(j),roof(j),i,rand(sd,j+3))}for(let j=0;j<4;j++){const[x3,y3,z3]=loc(b,-1+j*.66,.05);put(kp+"t"+j,"tree1",x3,y3,z3,.85,0,WHITE,WHITE,i,rand(sd,j))}continue}
      if(full&&zn>0&&zn<4&&rand(sd,71)<(small?.45:.7)){const[x,y,z]=loc(b,(rand(sd,72)-.5)*.34,(rand(sd,73)-.5)*.34);put(kp+"sn","snowman",x,y,z,.80,rand(sd,74)*1.6-.8,WHITE,WHITE,i,.5)}        // in the gardens, while snow lies
      for(let e=0;e<4;e++){
        if(!(b[4]>>e&1))continue;let m=opt[Math.floor(rand(sd,e*11+ag*3+2)*opt.length)].replace(/^[+=]/,"");if(["block","terrace","farm","factory","hall","hallpv","slab"].includes(m))m=zn===4?(ag<3?"workshop":"silo"):opt.find(o=>!/^[+=.]/.test(o))||"house1";
        const j0=ag===0?.22:.05,[x,y,z]=loc(b,C4[e][0]+(rand(sd,e+30)-.5)*j0,C4[e][1]+(rand(sd,e+34)-.5)*j0),turn=ag===0?(rand(sd,e+50)-.5)*1.1:0,a=tw.a/1000+(e<2?0:Math.PI)+turn;
        if(m==="."){for(let j=0;j<(small?1:3);j++)put(kp+e+"g"+j,rand(sd,j+e*5)<.5?"tree1":"tree2",x+(rand(sd,j+e*9+90)-.5)*.9,y+(rand(sd,j+e*9+95)-.5)*.9,z,.85+.4*rand(sd,j+70),0,WHITE,WHITE,i,rand(sd,j+71));continue}
        put(kp+e,m,x,y,z,ag===0?1.04:.98,a,wall(e),roof(e),i,rand(sd,e+13));if(SMOKY[m]&&v.stack>0)smoke.push({i,m,x,y,z,a,s:.98,p:v.stack*SMOKY[m],d:v.stackd});
        if(e===0&&v.hearth>0&&ag<5&&(k&1)===0)smoke.push({i,x:x+.15*c,y:y+.15*s,z:z+[.82,.95,1.45,1.3,1.3][ag],r:.055,p:v.hearth,d:v.hearthd});
        if(!small&&(age===0||age>4||(e===1&&zn>1))){const[x3,y3,z3]=loc(b,C4[e][0]*1.86,C4[e][1]*1.86);put(kp+e+"t",age===0?"tree2":"tree1",x3,y3,z3,.62+.3*rand(sd,e+44),0,WHITE,WHITE,i,rand(sd,e+45))}
      }
    }
    // tall things that give each town its outline
    if(age>1){const b=tw.b[Math.min(N-1,Math.round(N*.55))];if(b[3]<4&&n>N*.55){const[x,y,z]=loc(b,1.36,1.36);put(`w${i}`,"watertower",x,y,z,1.05,0,WHITE,WHITE,i)}}
    if(age>3&&N>12){const[x,y,z]=loc(tw.b[Math.min(n,N)-1],-1.3,1.3);put(`tv${i}`,"mast",x,y,z,1.2,.4,WHITE,WHITE,i)}
    harbour(tw,v,view,i,put,rand,small);
    // farms of the country
    tw.s.H.forEach((p,j)=>{const x=p[0]/100,y=p[1]/100,z=p[2]/100,a=p[3]/1000;put(`f${i}.${j}`,"farm",x,y,z,.95,a,WALL[0][j%3],age>1&&rand(S0,j+77)<.18+age*.12?ROOF[1][j%3?0:1]:WHITE,i,rand(S0,j+90));if(age>3)put(`fs${i}.${j}`,"silo",x+1.35,y+.3,z,.6,a,WHITE,WHITE,i);for(let q=0;q<(small?2:4);q++)put(`ft${i}.${j}.${q}`,"tree1",x-1.3+rand(S0+j,q)*.4,y-.9+q*.55,z,1.15,0,WHITE,WHITE,i,rand(S0+j,q+9))});
    // plants
    const at=(L,j)=>{const p=L[j];return p&&[p[0]/100,p[1]/100,(p[2]??0)/100,(p[3]??0)/1000]};
    const one=(kind,m,L,j,sc,burn=0,dark=0)=>{const p=at(L,j);if(!p)return;put(`${kind}${i}.${j}`,m,p[0],p[1],p[2],sc,p[3],WALL[1][3],WHITE,i,rand(S0,j));if(burn>0)smoke.push({i,m,x:p[0],y:p[1],z:p[2],a:p[3],s:sc,p:burn,d:dark});return p};
    const K=v.k,sl=tw.s,used=new Set();
    for(const[kind,j0]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){const q=K[kind];if(!q)continue;const[cnt,sc,old]=q;for(let j=0;j<cnt;j++)used.add(j0+4*j)&&one(kind,old?"power1":kind,sl.S,j0+4*j,old?sc*1.05:sc,(v.burn[kind]||0)*SMOKY[kind],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[kind])}
    for(const[kind,j0,st]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){const q=K[kind];if(!q)continue;for(let j=0;j<Math.min(q[0],st?2:1);j++)one(kind,kind,sl.X,j0+j*st,q[1])}
    // the plants of the second rules have places of their own
    for(const[kind,L]of[["nuclear",sl.N],["abroad",sl.C],["solheat",sl.T],["geo",sl.G],["soec",sl.Y],["char",sl.K]]){const q=K[kind];if(!q||!L)continue;for(let j=0;j<Math.min(q[0],L.length);j++)one(kind,kind,L,j,q[1])}
    burners(K,sl.S,used,i,one,glow);
    for(let j=0;j<(K.wet||0);j++)one("wet","wet",sl.L,j,1);
    if(v.net)one("net",v.net==="hp"?"heatpumps":v.net==="wood"?"woodst":v.net==="gas"?"gasst":"power1",sl.X,sl.X.length-1,v.net==="hp"?1:.62,v.net==="hp"?0:.35,v.net==="coal"?.6:.15);
    for(let j=0;j<(K.windmill||0);j++){const p=one("mill","mill",sl.M,j,1);if(p)put(`mills${i}.${j}`,"sails",p[0]+Math.sin(p[3])*.36,p[1]-Math.cos(p[3])*.36,p[2]+1.62,1,p[3],WHITE,WHITE,i,rand(S0,j+5))}
    for(let j=0;j<(K.watermill||0);j++){const p=one("wm","watermill",sl.R,j,1.05);if(p)put(`wmw${i}.${j}`,"wheel",p[0]-.63*Math.cos(p[3]),p[1]-.63*Math.sin(p[3]),p[2]+.21,1.05,p[3],WHITE,WHITE,i,rand(S0,j+5))}
    for(let j=0;j<(K.turbine||0);j++)one("hy","hydro",sl.R,sl.R.length-1-j,1.05);
    for(let j=0;j<(K.biogas||0);j++)one("bio","biogas",sl.B,j,1);
    for(let j=0;j<(K.sun||0);j++)one("pv","solar",sl.P,j,1.05);
    (K.wind||[]).forEach((w,j)=>{const p=at(sl.W,j);if(!p)return;const yaw=view.yaw+p[3]*.25,m=w<0?"tower0":"tower",h=map.hub[m],sc=Math.abs(w);put(`wt${i}.${j}`,m,p[0],p[1],p[2],sc,yaw,WHITE,WHITE,i,rand(S0,j));put(`wb${i}.${j}`,w<0?"vanes":"blades",p[0]-h[1]*-Math.sin(yaw)*sc,p[1]+h[1]*Math.cos(yaw)*sc,p[2]+h[2]*sc,sc,yaw,WHITE,WHITE,i,rand(S0,j+300))});
    (K.sea||[]).forEach((w,j)=>{const p=sl.O[j];if(!p)return;const yaw=view.yaw+(rand(S0,j)-.5)*.12,h=map.hub.towersea,x=p[0]/100,y=p[1]/100;put(`ot${i}.${j}`,"towersea",x,y,0,w,yaw,WHITE,WHITE,13,rand(S0,j));put(`ob${i}.${j}`,"blades",x+h[1]*Math.sin(yaw)*-w,y+h[1]*Math.cos(yaw)*w,h[2]*w,w*1.06,yaw,WHITE,WHITE,13,rand(S0,j+300))});
    for(let j=0;j<(K.forest||0);j++){const p=at(sl.F,j);if(!p)continue;const nT=small?9:19;for(let q=0;q<nT;q++){const r=1.75*Math.sqrt((q+.5)/nT),a=q*2.4+j;put(`wo${i}.${j}.${q}`,rand(S0+j,q)<.45?"pine":"tree1",p[0]+r*Math.cos(a),p[1]+r*Math.sin(a),p[2],1.05+.5*rand(S0+j,q+40),0,WHITE,WHITE,i,rand(S0+j,q+60))}}
  });
  if(view.store)view.store.forEach((x,j)=>x&&put(`ccs${j}`,"platform",map.ccs[j][0],map.ccs[j][1],0,1.25,.3,WHITE,WHITE,13));
  return{out,plots,smoke,glow};
}
export{CARS,WHITE};
