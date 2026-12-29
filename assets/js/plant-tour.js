// Each pose is the centre of interest (x,y,z), distance, azimuth and elevation.
// The stills and the live camera use the same positions and a 10:7 sensor.
export const chapters=[
  ['overview',[-.15,-.35,.35,74.5,-30,33],'site'],
  ['wind',[-6.6,5.25,2.4,34,11,23],'power'],
  ['solar',[6.2,5.4,.42,15.2,27,34],'power'],
  ['hydrogen',[-4.7,-1.5,.95,17.5,-32,30],'pem'],
  ['fuel',[8.7,-5.1,.6,29,-28,27],'fuel']
];

export function cameraBetween(a,b,fraction){
  const t=Math.max(0,Math.min(1,fraction));
  if(!t)return a.slice();
  if(t===1)return b.slice();
  const pose=a.map((v,i)=>v+(b[i]-v)*t);
  // Logarithmic zoom. Pull back a little on long flights to clear the equipment.
  const span=Math.hypot(a[0]-b[0],a[1]-b[1]);
  pose[3]=Math.exp(Math.log(a[3])*(1-t)+Math.log(b[3])*t)+span*4*t*(1-t);
  pose[4]=a[4]+((b[4]-a[4]+540)%360-180)*t;
  pose[5]+=Math.min(9,span*.7)*4*t*(1-t);
  return pose;
}

export function frameAt(progress){
  const p=Math.max(0,Math.min(chapters.length-1,progress)),i=Math.floor(p);
  return cameraBetween(chapters[i][1],chapters[Math.min(i+1,chapters.length-1)][1],p-i);
}

// The continuous flight uses the same world coordinates as the research viewer.
// Focus, distance, azimuth and elevation. The water and data center are in the
// same scene at every stop. Marker positions are exact and reversible.
export const route=[
  [3.15,-3.15,.85,104,-24,36],
  [-6.6,5.25,2.4,34,11,23],
  [6.2,5.4,.42,16,27,34],
  [16.12,2.26,.48,10.8,63,18],
  [15.25,-6.25,.94,9.3,1,6.2],
  [15.25,-4.75,2.22,17,-28,36],
  [-4.4,-3.29,.50,3.55,75,14],
  [2.4,-7.78,.49,11,77,15],
  [-6.1,-10.65,.8,31,-22,27],
  [8.14,-12.1,.94,29,25,26]
];

export function flight(progress){
  const p=Math.max(0,Math.min(route.length-1,progress));
  const i=Math.floor(p),t=p-i,a=route[i],b=route[i+1];
  if(!b||t===0)return a.slice();
  // Ease in at each chapter so a natural resting scroll is near the subject.
  const k=t*t*t*(t*(6*t-15)+10);
  const pose=cameraBetween(a,b,k);
  // Climb above the quay and building on the way into or out of the server aisle.
  if(i===3||i===4)pose[5]+=14*4*k*(1-k);
  // Pass above the pipe rack between the operating floor and the road.
  if(i===6)pose[5]+=18*4*k*(1-k);
  return pose;
}

export function progressAt(top,header,travel){
  return Math.min(1,Math.max(0,(header-top)/Math.max(travel,1)))*(route.length-1);
}
