// Preserve authored window, timber-frame, roof, PV and seasonal channels.
// Classify unmarked faces of packed meshes by the source palette, before
// any kit decorations are appended. These local kinds never enter a save.
const works=new Set(('silo gasholder power1 coal oilst gasst woodst h2st tower towersea blades tower0 vanes solar battery electro efuel ammonia capture dac biogas platform nuclear solheat geo soec char tanks oiltanks crane1 crane2 pylon mast station substation heatpumps').split(' '));
const hull=new Set(['sailship','steamship','cargo','greenship','ferry','fishing']);
const motors=new Set(['car','lorry','loco','wagon','etrain']);
export function finishes(H,A){
  const I=A['m.I'],K=A['m.K'],P=A['m.P'],C=A['m.C'];
  for(const [name,{i:[start,n]}] of Object.entries(H.models)){
    const ship=hull.has(name),engine=motors.has(name),work=works.has(name);
    if(name==='cloud'||name==='field'||name==='wet')continue;
    for(let i=start;i<start+n;i++){
      const v=I[i],c=C[v];
      if(K[v])continue;
      if(name==='boxes'||(name==='cargo'||name==='greenship')&&P[v*3+2]>=717&&P[v*3+2]<=2110&&
        P[v*3]>=-3441&&P[v*3]<=4055&&Math.abs(P[v*3+1])<=926&&!(name==='greenship'&&c===0&&Math.abs(P[v*3+1])<328))K[v]=32;
      else if(c===19||c===20||c===40||c===46||name==='jetty')K[v]=27;
      else if(engine)K[v]=c===34?25:c===32||c===24?24:c===11?26:23;
      else if(ship)K[v]=c===11?26:23;
      else if(name==='quay'||c===53||c===41||c===42)K[v]=28;
      else if(c===11||c===12||c===17||c===23)K[v]=26;
      else if(work)K[v]=c===24||c===25?24:c===9?28:23;
      else if(c===5||c===6||c===15||c===16)K[v]=30;
    }
  }
}

export const DOME=`
uniform sampler2D uDome;
uniform float uSkyReady;
vec3 openSky(vec3 ray,float lod){
 float h=max(.001,ray.z);
 vec2 uv=vec2(atan(ray.y,ray.x+.000001)*.15915494-.022,1.-asin(min(1.,h))*.63661977);
 vec3 cloud=textureLod(uDome,uv,lod).rgb;
 vec3 day=cloud*cloud*vec3(2.28,2.52,2.88);
 vec3 night=mix(vec3(.002,.006,.020),vec3(.028,.052,.11),cloud.r*cloud.r);
 vec3 light=mix(day,night,uMix);
 float mist=smoothstep(.0,.105,h);
 return mix(uHaze,light,mist*uSkyReady);
}`;
export const SKY=`
uniform mat4 uLens;
in vec2 vU;out vec4 o;
void main(){
 vec3 r=normalize((uLens*vec4(vU*2.-1.,1.,1.)).xyz);
 vec3 c=openSky(r,0.);
 float s=clamp(dot(uSun,r),0.,1.);
 c+=uSunC*(pow(s,350.)*.5+pow(s,45000.)*3.);
 o=vec4(out3(c),1.);
}`;

// Dominant projection in object space. Relative texel density stays the
// same for instances of different scale. Reflections follow world space.
export const FACADES=`
void patina(int k,bool wall,float seed,vec3 p,vec3 local,vec3 V,float window,float mask,
            inout vec3 C,inout vec3 N,inout float gloss,inout float rough,inout float coat){
 bool roof=k==6||k==10,metal=k==26||k==32,paint=k==23||k==9&&!wall;
 bool brick=k==30||wall&&(C.r>1.3*C.b||k==1||k==11)&&k!=2&&k!=19;
 int tile=brick?0:roof?1:k==27?7:k==7?12:k==15||k==18?13:k==28?4:k==29?3:k==32?10:k==26?9:paint?8:2;
 vec3 face=abs(cross(dFdx(local),dFdy(local)));
 bool top=face.z>max(face.x,face.y);
 vec2 uv=top?local.xy:vec2(face.x>face.y?local.y:local.x,local.z);
 float scale=brick?2.45:roof?2.35:metal?2.0:paint?2.4:k==15?4.7:1.55;
 uv*=scale;
 if(roof)uv=vec2((face.x>face.y?local.y:local.x)*2.1,local.z*3.6);
 if(k==32)uv.x*=1.32;
 if(k==27)uv=uv.yx;
 if(!paint&&k!=25&&k!=26)uv+=seed*vec2(1.71,.51);
 vec3 nr;
 vec3 al=swatch(tile,uv,nr);
 float lumin=dot(al,vec3(.3,.59,.11));
 vec3 bump=unpackRelief(p,uv,N,nr.rg);
 float f=mask*(1.-window);
 float value=tile==0?.52:tile==1?.38:tile==2?.50:tile==3?.35:tile==4?.43:tile==7?.26:tile==8?.34:tile==9?.49:tile==10?.41:.39;
 vec3 tint=C*clamp(pow(max(.1,lumin/value),1.65),.23,2.2);
 float bumpK=.67;
 if(k==24||k==17){gloss=.97;coat=.42;rough=.145;C*=vec3(.15,.22,.26);return;}
 if(k==8){
   // Fingers and interconnects on the glass-laminated silicon cells.
   float j=local.x*156.+local.y*94.;
   float line=(1.-smoothstep(.0,.06+fwidth(j),abs(fract(j)-.5)))*(1.-smoothstep(.24,.62,fwidth(j)));
   C+=vec3(.093,.14,.15)*line*f;return;
 }
 if(brick){
   float lime=smoothstep(.57,.74,lumin);
   tint=mix(C*(.36+1.68*al*al),al*al,.45);
   tint=mix(tint,vec3(.51,.43,.33),lime*.66);
   bumpK=.94;
 }else if(roof){
   tint=mix(tint,C*vec3(1.,.89,.82),.12);
 }else if(k==25){
   float t=(local.x+local.z)*195.;
   tint=C*(.52+.22*lumin+.06*cos(t)*(1.-smoothstep(.3,2.,fwidth(t))));
   bumpK=.28;
 }else if(k==15){
   tint=mix(tint,al*al*vec3(.51,1.08,.42),.34);
   bumpK=.98;
 }else if(paint||metal){
   float wear=clamp((al.r-al.b)*2.,.0,.48);
   float runoff=.5+.5*patch2(uv*vec2(37.,3.));
   float grit=(k==26?.32:k==32?.36:.105);
   tint=mix(C,tint,grit)*(.95+.065*runoff);
   tint=mix(tint,vec3(.27,.105,.034),wear*grit*runoff);
   coat=max(coat,mask*(k==26?.83:k==32?.30:.66));
   rough=mix(rough,clamp(.15+nr.z*.24+wear*.28,.14,.62),mask);
   bumpK=k==32?.62:k==26?.11:.044;
 }else if(k==28||k==0||wall){
   tint*=.79+.21*smoothstep(.0,.09,local.z);
   tint*=.92+.11*patch2(uv*vec2(19.,2.));
 }
 C=mix(C,tint,f);
 N=normalize(N+bump*(f*bumpK));
 if(!paint&&!metal)rough=mix(rough,clamp(nr.z,.32,.96),.67*f);
}
// Reflected street silhouettes, lit horizon and moving highlights on
// windows, enamel and polished equipment.
vec3 surroundings(vec3 p,vec3 r,float rough){
 float w=atan(r.y,r.x+.00001)*8.+dot(p.xy,vec2(.41,.37));
 float edge=.03+.24*hash(vec2(floor(w),1.));
 float building=1.-smoothstep(edge-.025-rough*.16,edge+.025+rough*.16,r.z+.045*p.z);
 vec3 lower=uGndC*(.23+.46*hash(vec2(floor(w),1.)));
 lower*=.64+.36*smoothstep(-.4,.15,r.z);
 return mix(openSky(r,rough*6.),lower,building);
}`;
