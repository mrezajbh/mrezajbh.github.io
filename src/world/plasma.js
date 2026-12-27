// The plasma plants of the living map, built by the page with the kit (kit.js): arc furnaces with their towers of granite, a torch that splits methane above its heap of carbon, and four tubes in which a
// flame splits CO2. They are drawings of the game, not real plants. The front looks to -y; the kinds of surface 20, 21 and 22 shine by themselves (shaders.js).
export function flames({make,box,round,tube,rod,quad,hue,U}){
  const IRON=10,STEEL=11,WHITE=45,BLACK=34,CONC=8,GLASS=32,LAMP=47,GREEN=22,BLUE=30,AMBER=28,RED=29,COPPER=hue("#c8743c"),VIOLET=hue("#7b5cc4");
  const pad=(a,b)=>{box(-a,a,-b,b,-.45,.012,CONC,0,0,120);box(-a+.03,a-.03,-b+.03,b-.03,.012,.020,9)};
  const path=(L,r,c,n=6)=>{for(let i=1;i<L.length;i++)rod(L[i-1],L[i],r,c,n)};
  const ball=(x,y,z,r,c)=>round(Array.from({length:9},(_,j)=>{const a=(j/8-.5)*3.14159;return[Math.cos(a)*r,Math.sin(a)*r,c]}),{x,y,z,n:14});
  const hall=(x0,x1,y0,y1,h,wall,band)=>{box(x0,x1,y0,y1,0,h,wall);box(x0-.012,x1+.012,y0-.012,y1+.012,h-.13,h-.07,band);box(x0-.015,x1+.015,y0-.015,y1+.015,h,h+.03,IRON);
    const n=Math.round((x1-x0)/.2);for(let i=0;i<n;i++){const x=x0+(i+.5)*(x1-x0)/n;for(const y of[y0-.004,y1+.004])box(x-.05,x+.05,y-.004,y+.004,.12,.28,i%3?LAMP:GLASS,i%3?13:0)}for(const x of[x0-.004,x1+.004])for(const y of[y0+.14,y1-.14])box(x-.004,x+.004,y-.05,y+.05,.12,.28,LAMP,13)};
  // a round disc that looks to -y. Its points know how far they are from the middle (32 at the edge): the shader needs it for the flame
  const disc=(x,y,z,r,c,k,n=24)=>{for(let i=0;i<n;i+=2){const at=j=>[Math.cos(j/n*6.28319),Math.sin(j/n*6.28319)],L=[at(i),at(i+1),at(i+2)];quad([[x,y,z],...L.map(([a,b])=>[x+a*r,y,z+b*r])],[0,-1],c,k,[245,245,245,245]);L.forEach(([a,b],j)=>{U[U.length-6+2*j]=Math.round(a*64);U[U.length-5+2*j]=Math.round(b*64)})}};
  const ring=(x,y,z,r0,r1,c,n=20)=>{for(let i=0;i<n;i++){const[a,b]=[i/n*6.28319,(i+1)/n*6.28319],at=(w,r)=>[x+r*Math.cos(w),y,z+r*Math.sin(w)];quad([at(a,r0),at(a,r1),at(b,r1),at(b,r0)],[0,-1],c,0,[235,235,235,235])}};
  // the furnace of Birkeland and Eyde, open in front: between the poles of a magnet the arc spreads into a round disc
  const furnace=x=>{const y=-.27,z=.53,r=.385;box(x-.42,x+.42,y-.18,y+.18,0,.09,CONC);tube(1,[x,y-.13,z],r+.07,r+.07,.26,IRON,{n:20,cap:-1});ring(x,y-.13,z,r,r+.07,IRON);tube(1,[x,y-.13,z],r,r,.10,BLACK,{n:20,cap:-1});disc(x,y-.045,z,r,0,20);
    for(const s of[-1,1]){rod([x+s*.53,y-.10,z],[x+s*.035,y-.10,z],.020,COPPER,6);box(x+s*.50-.045,x+s*.50+.045,y-.11,y+.11,.06,z+.07,IRON);tube(2,[x+s*.22,y+.01,z+r+.14],.115,.115,.19,COPPER,{n:12});tube(2,[x+s*.22,y+.01,z+r+.225],.119,.119,.02,BLACK,{n:12,cap:-1})}
    box(x-.44,x+.44,y-.085,y+.105,z+r+.045,z+r+.15,IRON);box(x-.36,x+.36,y-.085,y+.105,z+r+.32,z+r+.385,IRON)};
  make("arc",()=>{
    pad(1.26,.94);hall(-1.12,.28,.24,.80,.66,5,IRON);for(const x of[-.66,.36])furnace(x);
    for(const y of[.52,-.04]){tube(2,[1.01,y,0],.195,.176,1.44,53,{n:12,cap:9});for(const z of[.22,.62,1.02,1.40])tube(2,[1.01,y,z],.206,.206,.030,IRON,{n:12,cap:-1})}
    path([[-.42,.52,.66],[-.42,.52,1.16],[.84,.52,1.24]],.040,STEEL);path([[1.01,.52,1.42],[1.01,.46,1.60],[1.01,.02,1.60],[1.01,-.04,1.42]],.032,STEEL);round([[.20,0,1],[.12,.08,1],[.03,.13,1],[0,.13,1]],{x:.98,y:-.60,n:9})});
  make("pyro",()=>{
    const x=.14,y=.14;pad(1.24,.94);hall(-1.08,-.22,.22,.76,.56,WHITE,VIOLET);
    for(const q of[.4,1.97,3.54,5.11])rod([x+.30*Math.cos(q),y+.30*Math.sin(q),0],[x+.23*Math.cos(q),y+.23*Math.sin(q),1.14],.022,STEEL,5);for(const z of[.44,1.06])tube(2,[x,y,z],.31,.31,.022,STEEL,{n:16});
    round([[.05,.14,BLACK],[.17,.37,BLACK],[.19,.37,WHITE],[.19,.56,WHITE]],{x,y,n:16});round([[.165,.56,0],[.165,.84,0]],{x,y,n:18,k:21});for(let i=0;i<8;i++){const q=i/8*6.28319+.2;rod([x+.178*Math.cos(q),y+.178*Math.sin(q),.55],[x+.178*Math.cos(q),y+.178*Math.sin(q),.85],.020,WHITE,4)}
    round([[.19,.84,WHITE],[.19,1.14,WHITE],[.15,1.14,IRON],[.11,1.22,IRON],[0,1.22,IRON]],{x,y,n:16});
    for(const q of[.2,2.3,4.4]){const e=[x+.15*Math.cos(q),y+.15*Math.sin(q),1.52];rod([x+.035*Math.cos(q),y+.035*Math.sin(q),1.14],e,.026,BLACK,6);path([e,[x-.18,y+.24,1.30+.03*q],[-.46,.48,.60]],.010,COPPER,4)}
    ball(.88,.46,.50,.27,WHITE);for(const q of[.6,2.2,3.7,5.3])rod([.88+.21*Math.cos(q),.46+.21*Math.sin(q),0],[.88+.20*Math.cos(q),.46+.20*Math.sin(q),.34],.016,STEEL,5);path([[x+.18,y,.96],[.56,.22,.96],[.78,.38,.72]],.026,BLUE);
    round([[.29,0,GREEN],[.29,.18,GREEN],[.29,.18,WHITE],[.22,.26,WHITE],[.12,.32,WHITE],[0,.34,WHITE]],{x:-.76,y:-.44,n:16});path([[-.48,-.42,.14],[-.20,-.20,.14],[-.12,.10,.44],[x-.18,y,.47]],.026,GREEN);
    round([[.38,0,BLACK],[.31,.11,BLACK],[.17,.24,BLACK],[.05,.32,BLACK],[0,.33,BLACK]],{x:.10,y:-.56,n:12,sy:.82});for(const v of[-.24,-.56]){tube(0,[.66,v,.15],.105,.105,.44,WHITE,{n:10});for(const u of[.74,1.02])box(u-.02,u+.02,v-.07,v+.07,0,.08,STEEL)}});
  make("split",()=>{
    pad(1.24,.94);hall(-1.02,.40,.42,.82,.56,WHITE,RED);
    for(let i=0;i<4;i++){const x=-.90+.38*i,y=-.26;tube(2,[x,y,.04],.112,.112,.14,STEEL,{n:14});round([[.085,.18,0],[.085,.90,0]],{x,y,n:16,k:22});for(const z of[.35,.71])tube(2,[x,y,z],.097,.097,.016,STEEL,{n:14,cap:-1});tube(2,[x,y,.90],.112,.112,.13,STEEL,{n:14});rod([x,y,1.02],[x,y,1.09],.024,STEEL,6);
      box(x-.075,x+.075,-.165,.20,.45,.60,COPPER);for(const s of[-1,1])box(x+s*.115-.022,x+s*.115+.022,y-.105,y+.10,.45,.60,COPPER);box(x-.135,x+.135,.19,.39,.02,.70,WHITE);box(x-.138,x+.138,.186,.394,.60,.65,RED)}
    tube(0,[-1.06,-.26,.09],.026,.026,1.42,STEEL,{n:7});tube(0,[-1.06,-.26,1.09],.030,.030,1.42,STEEL,{n:7});path([[.36,-.26,1.09],[.56,-.06,1.09],[.66,.24,.94]],.030,STEEL);
    for(const[x,y,r,h]of[[.70,.32,.115,1.20],[1.02,.50,.09,.94]]){round([[r,0,WHITE],[r,h,WHITE],[r*.6,h+.06,WHITE],[0,h+.07,WHITE]],{x,y,n:14});for(const z of[.40,h*.78])tube(2,[x,y,z],r+.055,r+.055,.022,AMBER,{n:12,cap:STEEL})}path([[.70,.32,1.26],[.86,.40,1.32],[1.02,.50,1.00]],.022,STEEL);
    round([[.23,0,WHITE],[.23,.33,WHITE],[.17,.38,WHITE],[0,.40,WHITE]],{x:.86,y:-.40,n:18});for(const z of[.12,.24])tube(2,[.86,-.40,z],.234,.234,.014,STEEL,{n:18,cap:-1});path([[1.02,.41,.26],[1.00,.10,.26],[.92,-.18,.26]],.022,RED)});
}
// They take places of the power stations that stay free, for each town first those that a phone shows best: one for split, pyro and arc, then the second ones. When a station stands there, the next free one
const SEAT="75302146 34052167 05216743 40625137 43120765 65201473 47352016 73614205 03175264 30654127 04613572 40351276 0123".split(" ").map(x=>[...x].map(Number)),SIZE=1.28;
// where the light sits in a model: x, y, z; colour of the shine (shaders.js)
const SHINE={split:[2,[-.71,-.30,.54],[.05,-.30,.54]],pyro:[1,[.14,.10,.70]],arc:[0,[-.66,-.34,.53],[.36,-.34,.53]]};
export function burners(K,seats,used,town,one,glow){
  const L0=SEAT[town],free=n=>n!==undefined&&!used.has(n)&&!!seats[n];
  for(const[k,kind]of Object.keys(SHINE).entries()){const q=K[kind];if(!q)continue;
    for(let j=0;j<Math.min(q[0],2);j++){let n=L0[k+3*j];if(!free(n))n=L0.find(free);if(n===undefined)break;used.add(n);
      const s=q[1]*SIZE,p=one(kind,kind,seats,n,s);if(!p)continue;const[c,...L]=SHINE[kind],C=Math.cos(p[3]),S=Math.sin(p[3]);for(const[x,y,z]of L)glow.push([p[0]+(x*C-y*S)*s,p[1]+(x*S+y*C)*s,p[2]+z*s,100+20*c+town])}}
}
