// In the map model the units are illustrative. Town streets share the
// 3.05-unit pitch used by drive.js. A stop describes the lens position
// and heading, so changing aspect ratio cannot push the eye into a wall.
const rad=Math.PI/180;
const smooth=(a,b,x)=>{
  const t=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return t*t*(3-2*t);
};
export const eyeBlend=d=>1-smooth(1.05,6.6,d);
export const elevation=d=>d<6.6?26*(1-eyeBlend(d)):d<45?26+7*smooth(22,45,d):33+20*smooth(45,330,d);
export const optics=(d,portrait)=>({
  near:Math.max(.014,d*(.014+.046*smooth(1.5,9,d))),
  fov:27+(portrait?38:29)*eyeBlend(d)
});
export function eyeOffset({az,el,d}){
  const k=d*Math.cos(el*rad);
  return [-Math.sin(az*rad)*k,-Math.cos(az*rad)*k];
}
// At eye level turn about the viewer's feet. At greater heights retain
// the orbit around the subject, including the original map elevation.
export function steer(goal,yaw,tilt){
  const b=eyeBlend(goal.d),old=eyeOffset(goal);
  goal.az+=yaw;
  goal.el=Math.max(22-89*b,Math.min(74,goal.el+tilt));
  const next=eyeOffset(goal);
  goal.x+=(old[0]-next[0])*b;
  goal.y+=(old[1]-next[1])*b;
}
export function slide(goal,dx,dy,height){
  const a=goal.az*rad,s=Math.sin(a),c=Math.cos(a);
  const k=Math.max(.56,goal.d)*1.44/Math.max(1,height);
  goal.x+=k*(-dx*c+dy*s);
  goal.y+=k*( dx*s+dy*c);
}
function lens(x,y,z,az,el,eye){
  const pose={az,el,d:.88},[u,v]=eyeOffset(pose);
  return {...pose,x:x-u,y:y-v,deck:{x,y,z,eye}};
}
function local(p,u,v,turn,el,eye=.207){
  const c=Math.cos(p.a),s=Math.sin(p.a);
  return lens(p.x+c*u-s*v,p.y+s*u+c*v,p.z,turn-p.a/rad,el,eye);
}

export function streetLens(t,count=t.b.length){
  // Choose an inhabited road with neighbouring plots on both sides.
  // Search in block coordinates, taking each town's orientation into account.
  const a=t.a/1000,c=Math.cos(a),s=Math.sin(a),[x,y]=t.b[0];
  // Plots added for districts stand on retaining walls: beside the road the
  // eye would meet blank concrete, so near ones count against a street.
  const used=new Map(),blocks=[],core=t.core||t.b.length;
  t.b.slice(0,count).forEach(([X,Y,Z,,mask],k)=>{
    if(mask!==15)return;
    const i=Math.round(((X-x)*c+(Y-y)*s)/305),j=Math.round(((Y-y)*c-(X-x)*s)/305);
    blocks.push({i,j,X,Y,Z});used.set(i+','+j,k<core?1:-1);
  });
  let best=-Infinity,pose;
  for(const {i,j,X,Y,Z} of blocks)for(let k=0;k<4;k++){
    const u=[1,0,-1,0][k],v=[0,1,0,-1][k];
    let score=-Math.hypot(i,j)*.56-(i===0&&j===0?2:0);
    for(let n=0;n<4;n++)for(const r of [0,1]){
      const side=used.get((i+u*r-v*n)+','+(j+v*r+u*n));
      if(side)score+=(4-n)*(n>2?1:side);
    }
    if(score>best){
      best=score;
      pose=local({x:X/100,y:Y/100,z:Z/100,a:a+k*Math.PI/2},1.282,-.67,5,-5);
    }
  }
  return pose||local({x:x/100,y:y/100,z:t.b[0][2]/100,a},1.24,-.92,4,-5);
}
export function siteLens(t,s,p,apron){
  if(s.kind==='harbour'){
    const [x,y,z]=t.kai.p;
    return local({x:x/100,y:y/100,z:z/100,a:t.kai.a/1000},-.92,.108,100,-4,.307);
  }
  if(!p)return lens(s.x,s.y-.91,s.z-.36,0,-3,.215);
  if(s.kind==='market')return local(p,-.328,-.712,24,3);
  if(s.kind==='sea'&&s.state==='building')return local(p,-1.04,-8.44,7,-16,.87);
  if(s.kind==='sea')return local(p,-1.69,-4.06,22,-18,.54);
  if(s.state==='building')return local(p,-.7,-2.9,18,-9,.29);
  if(apron){
    const [,front,scale]=apron,d=scale*p.s;
    return local(p,-.72*d,-front*p.s-2.04*d,23,1,.09+.4*d);
  }
  return local(p,-.65,-Math.max(1.86,p.s*1.9),17,-10);
}
// At the height of the eyes nothing drives or walks through the visitor: what
// comes near passes at the side. (x, y, a): its place and heading, half and
// long: how far it reaches to the side and ahead. Null: it is not in the way.
export function makeWay(eye,x,y,a,half,long,gap=.05){
  const c=Math.cos(a),n=Math.sin(a),u=eye[0]-x,v=eye[1]-y;
  const f=u*c+v*n,s=v*c-u*n;
  if(Math.abs(s)>=half+gap||Math.abs(f)>=long+1.1)return null;
  // Traffic keeps to the right, so there is more room to the left.
  const way=s<.02?1:-1,room=way*(half+gap)+s;
  const at=g=>room*(1-smooth(long+.1,long+1.1,Math.abs(g)));
  const k=at(f);
  return [x-n*k,y+c*k,a+Math.atan2(at(f-.04)-k,.04)];
}
export function eyeZ(x,y,deck,elevationAt){
  if(!deck)return elevationAt(x,y)+.212;
  const away=smooth(.4,2.4,Math.hypot(x-deck.x,y-deck.y));
  const start=deck.z+deck.eye;
  return away?start+(elevationAt(x,y)+.212-start)*away:start;
}
