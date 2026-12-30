import{$D,$P,$Z}from"../../i18n.js";// One Denmark: the moving board (WebGL2, no library). It is a picture of the state and never changes it.
// Four draw calls for a picture (a fifth one for snow that falls): 1 land and sea with the colours of the companies, 2 the lines, 3 rings of homes and bases, 4 all pieces, towns, rotors, smoke and signs (one sorted batch).
// Level 2 (a game with S.mol) adds works, fields and ships with green fuel from an atlas of its own, fetched only then; they lie in the same batch, so there are no more draw calls.
// What it shares with the plain drawing (places, camera, fingers, buttons, effects) stands in flat.js. Without WebGL2 flat.js takes over.
import * as R from "./rules.js";
import {W,H,REGION,INSET} from "../../../../../assets/js/game/one/map.js";
import {WHO,FREE} from "./kit.js";
import {board as flat,frame,seating,beside,leader,flows,curve,along,townAge,townSize,isWork,look,running,source,harvest,ports,yards,FL,UP,RING,BASE} from "./flat.js";

const NR=R.NR,up=import.meta.url.replace(/\/(?:(?:da|ar)\/)?assets\/js\/game\/one\/[^/]*$/,"/"),DIR=up+"assets/img/game/one/",STYLES=["you","engineer","treasurer","forester"];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const COL=[FREE,...STYLES.map(s=>WHO[s].color)].map(rgb),ofStyle=s=>1+Math.max(0,STYLES.indexOf(s));

// ---------- the shaders. A unit is a tenth of a kilometre; uCam: x = ox + k u in CSS pixels
const V=`#version 300 es
precision highp float;uniform vec4 uCam;uniform vec2 uSize;uniform float uT;vec4 put(vec2 s){return vec4(s.x/uSize.x*2.-1.,1.-s.y/uSize.y*2.,0.,1.);}
`,F=`#version 300 es
precision highp float;uniform vec4 uCam;uniform float uT,uNight,uCold,uPx;uniform vec3 uCol[5];out vec4 o;
`;
// how a works runs just now, 0 to 1. h: part of the year that it ran (2: a store of hydrogen, it also works in the hardest week); the wind of level 2 swells and falls in 20 seconds, and works that need cheap power wake with it, from west to east (ph)
const DUTY="uniform float uRun;float duty(float h,float ph){if(h>1.5)return 1.;float c=fract(uT*.05-ph);c=min(c,1.-c);return uRun*(h>.98?1.:h<.02?0.:1.-smoothstep(h*.5-.025,h*.5+.025,c));}\n";
const LAND=[V+`out vec2 vP,vS;void main(){vec2 q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,0.,1.);vec2 s=vec2(q.x*.5+.5,.5-q.y*.5);vS=s;vP=(s*uSize-uCam.xy)/uCam.z;}`,F+`
in vec2 vP,vS;uniform sampler2D tLand,tWinter,tLights,tId,tEdge,tNoise;uniform vec3 uSea;uniform vec2 uMask;uniform vec4 uK[14],uF[14],uM[14];uniform float uAge,uDim;uniform vec2 uRim;uniform vec4 uBox;
// the patterns: 1 you plain, 2 engineer slanted lines, 3 treasurer square dots, 4 forester level lines
float pat(float k,vec2 p){float w=max(1.,uPx*.8);if(k<1.5)return 0.;
  if(k<2.5){float d=abs(mod((p.x+p.y)*.7071,42.)-21.);return 1.-smoothstep(5.-w,5.+w,d);}
  if(k<3.5){vec2 g=abs(mod(p+vec2(floor(p.y/46.)*23.,0.),46.)-23.);return 1.-smoothstep(7.5-w,7.5+w,max(g.x,g.y));}
  float d=abs(mod(p.y+10.*sin(p.x*.041+p.y*.006)+5.*sin(p.x*.093+2.),40.)-20.);return 1.-smoothstep(4.2-w,4.2+w,d);}
vec3 tint(vec3 c,float l,float k,float s,vec2 p,float d){if(k<.5)return c;vec3 t=uCol[int(k+.5)];float b=1.-smoothstep(0.,52.,d);
  s*=1.-.42*uCold;c=mix(c,t*clamp(.22+l*1.12,0.,1.3),clamp(s+.32*b,0.,.94));return mix(c,t*t*(.22+.42*l),pat(k,p)*(.2+.42*s)*(k>3.5?.72:1.));}
void main(){vec2 p=vP,uv=p/vec2(${W}.,${H}.),q=min(uv,1.-uv);float in_=smoothstep(0.,.03,min(q.x,q.y));
  vec3 c0=texture(tLand,uv).rgb;float land=smoothstep(uMask.x,uMask.y,c0.r-c0.b)*in_;vec3 c=uCold>0.?mix(c0,texture(tWinter,uv).rgb,uCold):c0;c=mix(uSea,c*mix(vec3(1.),vec3(1.07,1.045,1.),land),in_);
  int id=min(uv.x,uv.y)<0.||max(uv.x,uv.y)>1.?0:int(texture(tId,uv).r*255.+.5)/16;float e=texture(tEdge,uv).r*in_,d=(1.-e)*60.,l=dot(c,vec3(.3,.59,.11));vec4 K=uK[id],Q=uF[id],M=uM[id];
  float mark=id>0?M.x:0.;
  if(id>0&&land>0.){vec3 a=tint(c,l,K.y,K.w,p,d);
    if(Q.w>0.){float r=length((p-Q.xy)*vec2(1.,1.104)),fr=Q.z+(texture(tNoise,p/1100.).r-.5)*230.;a=mix(tint(c,l,K.x,K.z,p,d),a,1.-smoothstep(fr-10.,fr+4.,r));float z=(r-fr)/34.,g=exp(-z*z)*Q.w;a+=uCol[int(K.y+.5)]*g*.42+g*.07;}
    c=mix(c,a,land);}
  // the sea glitters a little, shadows of clouds pass
  float sea=1.-land;if(sea>0.){vec2 s1=texture(tNoise,p/430.+uT*vec2(.0075,.0036)).rg,s2=texture(tNoise,p/297.-uT*vec2(.0064,-.0047)).gr;float gl=smoothstep(.40,.72,s1.x*s2.x+.18*(s1.y-.5));gl*=.35+.65*texture(tNoise,p/2100.-uT*.0011).r;
  c+=sea*gl*vec3(.030,.055,.062)*(id==0?1.:.4)*(1.-.5*uNight);}
  if(uNight<1.){float cl=smoothstep(.52,.78,texture(tNoise,p/5200.+uT*vec2(.0019,.0007)).r*.72+texture(tNoise,p/2300.+uT*vec2(.0021,.0005)).g*.3);c*=1.-.15*cl*(1.-uNight);}
  // borders: a dark line between regions, softer at the coast
  if(id>0){float w=.9+uPx*.75,ln=1.-smoothstep(w,w+uPx*1.2+.8,d);if(ln>0.){vec2 h=vec2(24./${W}.,24./${H}.);float coast=step(.5,step(texture(tId,uv+vec2(h.x,0.)).r,.03)+step(texture(tId,uv-vec2(h.x,0.)).r,.03)+step(texture(tId,uv+vec2(0.,h.y)).r,.03)+step(texture(tId,uv-vec2(0.,h.y)).r,.03));c=mix(c,vec3(.035,.085,.13),ln*mix(.62,.3*land,coast));}}
  // night: blue and dark; the lamps of the country, less where homes sit in the dark
  if(uNight>0.){vec3 k=c*vec3(.17,.235,.43)+vec3(.004,.008,.02);c=mix(c,k,uNight);vec3 L=texture(tLights,uv).rgb;float on=0.;
    if(id>0){vec2 b=floor((p+(texture(tNoise,p/640.).rg-.5)*170.)/88.);float h=fract(sin(dot(b,vec2(127.1,311.7)))*43758.5453);on=clamp((M.z*1.06-h)*16.,0.,1.);}      // the lamps go out quarter by quarter
    c+=uNight*uAge*on*(L.r*vec3(1.25,.86,.42)+L.r*L.r*vec3(.9,.72,.5));}
  float rim=id>0?max(M.y,max(0.,mark)*(.72+.28*sin(uT*3.6))):0.,fat=uPx*(M.y>0.||uRim.x>0.?2.0:1.3)+1.6;if(uRim.y>0.&&d<fat+3.){vec2 h=vec2(fat+4.)/vec2(${W}.,${H}.);for(int i=0;i<8;i++){float a=float(i)*.7854;int j=int(texture(tId,uv+h*vec2(cos(a),sin(a))).r*255.+.5)/16;if(j>0){vec4 q=uM[j];rim=max(rim,max(q.y,max(0.,q.x)*(.72+.28*sin(uT*3.6))));}}}
  if(mark<0.)c=mix(c,vec3(l)*vec3(.17,.235,.31)*mix(1.,.5,uNight),-mark*mix(.5,.74,land));
  if(mark>0.)c*=1.+.13*mark+.16*mark*(1.-smoothstep(0.,40.,d));
  if(id==0)c*=1.-.3*uDim;
  if(rim>0.)c=mix(c,vec3(1.)*mix(1.,.86,uNight),(1.-smoothstep(fat,fat+uPx+.8,d))*rim);
  // the frame of Bornholm
  vec2 b=abs(p-uBox.xy)-uBox.zw+40.;float bd=length(max(b,0.))+min(max(b.x,b.y),0.)-40.;if(bd>0.)c*=1.-.42*(1.-smoothstep(0.,64.,bd));c=mix(c,vec3(.80,.89,.93)*mix(1.,.5,uNight),(1.-smoothstep(uPx*.9+1.4,uPx*1.7+2.4,abs(bd)))*.8);
  vec2 v=vS-.5;c*=1.-.32*smoothstep(.25,.62,dot(v,v));
  o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.,1.);}`];
// lines: one strip each; a.x along, a.y length, a.z lift of the wire over the ground, a.w side; c: colour and state (0 shadow, 1 built, 2 being built, 3 looked at, 4 marked); x: direction of the flow, birth, seed, alpha
const WIRE=[V+`in vec2 p,n;in vec4 a,c,x;uniform vec2 uW;uniform float uMast;out vec4 vA,vC,vX;void main(){vec2 s=uCam.xy+uCam.z*(p-vec2(0.,a.z*uMast*step(.5,c.w)));if(c.w<.5)s+=vec2(1.6,2.4)*(.6+uCam.z*3.);gl_Position=put(s+n*a.w*uW.x);vA=a;vC=c;vX=x;}`,F+`
in vec4 vA,vC,vX;uniform vec2 uW;uniform float uAa;void main(){float x=abs(vA.w)*uW.x,k=uW.y,al=vX.w,u=vA.x,birth=clamp((uT-vX.y)/.9,0.,1.);if(birth<1.&&u>vA.y*birth*birth*(3.-2.*birth))discard;
  if(vC.w<.5){float s=.4*al*(1.-smoothstep(k*.4,k+2.2,x))*(1.-.5*uNight);o=vec4(vec3(.01,.04,.07)*s,s);return;}
  float dash=1.;if(vC.w>1.5){float f=vC.w>2.5?uT*.9:0.;float g=abs(fract(u/46.-f)-.5);dash=1.-smoothstep(.27,.33,g);if(vC.w>2.5)al*=.72+.28*sin(uT*3.6);}
  float cs=(1.-smoothstep(k+.55,k+.55+uAa*1.4,x))*.82,co=1.-smoothstep(k-uAa*.5,k+uAa,x);vec3 col=vC.rgb*mix(1.,.62,uNight);col=mix(col,vec3(1.),.34*(1.-smoothstep(0.,k*.7,abs(vA.w*uW.x+k*.35))));
  float a=max(cs*mix(.55,1.,dash),co*dash);vec3 c=mix(vec3(.03,.075,.12),col,co*dash)*a;
  if(vX.x!=0.&&vC.w<1.5){float f=mod(vX.x*u-uT*150.+vX.z*430.,430.),h=430.-f,t=exp(-h/30.)*step(0.,h)+exp(-f/7.);float g=t*exp(-x*x/(k*k*2.6)),w=t*exp(-x*x/(k*k*.8+.3));c+=vec3(1.,.86,.52)*g*.85+vec3(1.)*w*.6;a=max(a,min(1.,w));}
  o=vec4(c,a)*al;}`];
// bases and rings: p place, s radius and kind (0 base, 1 ring of homes, 2 building site, 4 base of what is looked at), c colour, h shares added up, x: progress, me, gray, region, t: birth, death
const DISC=[`${(V)+(DUTY)}in vec2 q;in vec2 p,s;in vec4 c,h,x;in vec2 t;uniform vec2 uGrow;out vec2 vQ;out vec2 vS;out vec4 vC,vH,vX;out float vAl,vOn;void main(){vOn=s.y<.5&&x.y>-.5?duty(x.y,x.x):-1.;float g=s.y==1.?uGrow.y:uGrow.x,b=clamp((uT-t.x)/.55,0.,1.),e1=b-1.,z=b<1.?1.+(2.2*e1+1.2)*e1*e1:1.;vAl=b<1.?min(1.,b*3.):1.;if(t.y>0.){float d=clamp((uT-t.y)/.45,0.,1.);vAl*=1.-d;z*=1.-.4*d;}
  vec2 e=(q*2.-1.)*(s.x*1.36+14.);vQ=e;vS=s;vC=c;vH=h;vX=x;gl_Position=put(uCam.xy+uCam.z*(p+e*g*max(0.,z)));}`,F+`
in vec2 vQ;in vec2 vS;in vec4 vC,vH,vX;in float vAl,vOn;uniform vec2 uGrow;uniform vec4 uWho;
float el(vec2 p,float r){return length(vec2(p.x,p.y/${FL}))-r;}
void lay(inout vec4 a,vec3 c,float k){a=vec4(mix(a.rgb,c,k),a.a+(1.-a.a)*k);}
void main(){float px=uPx/(abs(vS.y-1.)<.5?uGrow.y:uGrow.x),r=vS.x,ty=vS.y;vec2 q=vQ;vec4 a=vec4(0.);float dk=mix(1.,.55,uNight);
  float sh=1.-smoothstep(-16.,30.,el(q-vec2(9.,17.),r));a=vec4(vec3(.012,.04,.07),1.)*sh*.55;a.rgb=vec3(.012,.04,.07);
  vec2 c=vec2(q.x,q.y/${FL});float rho=length(c);vec2 n=c/max(rho,.001);float li=dot(n,vec2(-.62,-.78));
  if(abs(ty-1.)<.5){ // the ring of homes: a round bead in the colours of the shares
    float an=atan(c.x,-c.y)/6.2831853;if(an<0.)an+=1.;float w=15.5;int k=an<vH.x?0:an<vH.y?1:an<vH.z?2:an<vH.w?3:4;bool me=abs(float(k)-vX.y)<.5;vec3 col=k==4?uCol[0]*.8:uCol[int(uWho[k]+.5)];
    vec4 g=abs(vec4(an)-vH);g=min(g,1.-g);float se=min(min(g.x,g.y),min(g.z,g.w))*6.2831853*rho,any=vH.w;float o1=me?13.:0.;
    float side=1.-smoothstep(-px,px,el(q-vec2(0.,10.),r+w+5.));lay(a,vec3(.02,.055,.09),side);
    lay(a,vec3(.03,.08,.125),1.-smoothstep(-px,px,rho-(r+w+5.+o1)));
    vec3 gr=mix(vec3(.50,.56,.38),vec3(.86,.90,.93),uCold)*(1.05-.22*smoothstep(r*.55,r-w,rho)-.10*li);lay(a,gr*mix(vec3(1.),vec3(.2,.26,.42),uNight),1.-smoothstep(-px,px,rho-(r-w-4.)));
    float ro=r+w+o1,ri=r-w,t=clamp((rho-(ro+ri)*.5)/((ro-ri)*.5),-1.,1.),nz=sqrt(1.-t*t*.92);float lt=.62+.42*nz+.36*li*t;float band=smoothstep(ri-px,ri+px,rho)*(1.-smoothstep(ro-px,ro+px,rho));
    col*=lt*mix(1.,.8,uNight);if(me)col=mix(col,vec3(1.),.10+.25*pow(max(0.,nz*.8+li*t*.5),12.));lay(a,col,band);
    if(any>.001)lay(a,vec3(.03,.075,.12),band*(1.-smoothstep(1.6,1.6+px*1.2,se)));
  }else{float dead=vX.z,al=1.;vec3 col=mix(vC.rgb,vec3(.40,.39,.36),dead*.52);
    if(vOn>-.5){col*=.60+.40*vOn;float g=1.-smoothstep(r-6.,r+42.,rho);a.rgb=mix(a.rgb,vec3(1.,.86,.50),g*g*vOn*(.62+.12*sin(uT*1.7+vX.w*2.1)));a.a=max(a.a,g*g*vOn*.8);}
    {
      if(ty>3.5){float g=1.-smoothstep(0.,22.,abs(rho-r-9.));a.rgb=mix(a.rgb,vec3(1.),g*.8);a.a=max(a.a,g*(.5+.4*sin(uT*3.6)));}
      for(int i=2;i>0;i--)lay(a,col*.40,1.-smoothstep(-px,px,el(q-vec2(0.,6.5*float(i)),r)));
      lay(a,vec3(.03,.075,.12),1.-smoothstep(-px,px,rho-r-2.5));vec3 top=col*(1.+.10*li);top=mix(top,col*(.92+.5*max(0.,li))*.95,smoothstep(r-15.,r-11.,rho));top=mix(top,vec3(1.),.42*(1.-smoothstep(1.2,3.6,abs(rho-r+5.)))*max(0.,li));top=mix(top,col*.62,(1.-smoothstep(.8,2.8,abs(rho-r+15.)))*.7);
      lay(a,top,1.-smoothstep(-px,px,rho-r+1.));
      }
    if(abs(ty-2.)<.5){float an=atan(c.x,-c.y)/6.2831853;if(an<0.)an+=1.;float b=abs(rho-r-15.),g=1.-smoothstep(5.2,5.2+px*1.2,b);lay(a,vec3(.03,.075,.12),1.-smoothstep(8.4,8.4+px*1.2,b));lay(a,an<vX.x?vec3(1.):vC.rgb*.45,g);}
    a.rgb*=dk;}
  o=vec4(a.rgb*a.a,a.a)*vAl*vC.a;}`];
// pieces: p place, b offset from the place, z size, w anchor, u part of the picture, k: kind of movement (0 none, 1 rotor, 2 smoke, 3 pulse), phase, speed, region; m: alpha, gray, sheet, when (0 always, 1 only close); t: birth, death
const PIECE=[`${(V)+(DUTY)}in vec2 q;in vec2 p,b,z,w;in vec4 u,k,m;in vec2 t;uniform vec2 uGrow,uNear;uniform float uSpin,uWind;out vec2 vU;out vec4 vM;out float vR,vG;out float vAl;void main(){vG=k.x==4.?duty(k.z,k.y):1.;
  float g=uGrow.x,f=clamp((uT-t.x)/.55,0.,1.),e1=f-1.,s=f<1.?1.+(2.7*e1+1.7)*e1*e1:1.;vAl=m.x*(m.w>.5?m.w>1.5?uNear.y:uNear.x:1.);if(f<=0.)s=0.;if(t.y>0.){float d=clamp((uT-t.y)/.45,0.,1.);vAl*=1.-d;s*=1.-.55*d;}
  vec2 c=(q-w)*z,o2=b;
  if(k.x==1.){float a=k.y+uSpin*k.z;c=(q-.5)*z;c=vec2(c.x*cos(a)-c.y*sin(a),(c.x*sin(a)+c.y*cos(a))*${UP});}
  if(k.x==2.){float h=fract(uT*k.z+k.y),j=sin(k.y*61.+floor(uT*k.z+k.y)*2.4);c=(q-.5)*z*(.34+1.2*sqrt(h));o2+=vec2((22.+86.*uWind)*h*(.45+h)+9.*j*h,-(104.-26.*uWind)*h);vAl*=smoothstep(0.,.06,h)*(1.-h)*(1.-.35*h);}
  if(k.x==3.)vAl*=.66+.24*sin(uT*3.6);
  if(k.x==5.){s=1.;vAl=m.x*mix(k.y,k.z,smoothstep(0.,2.2,uT-t.x));}
  gl_Position=put(uCam.xy+uCam.z*(p+(o2+c)*g*s));vU=u.xy+q*u.zw;vM=m;vR=k.w;}`,F+`
in vec2 vU;in vec4 vM;in float vR,vG;in float vAl;uniform sampler2D tPiece,tLit,tSign,tWork,tGlow;uniform float uOn[14];
void main(){if(vAl<.004)discard;
  if(vM.z>2.5){vec4 c=texture(tWork,vU,-.55);float g=dot(c.rgb,vec3(.3,.59,.11));vec3 l=texture(tGlow,vU,-.4).rgb*c.a*vG;c.rgb=mix(c.rgb,vec3(g)*vec3(.95,.88,.76),vM.y*.66)*(1.-.24*vM.y);c.rgb=mix(mix(c.rgb,vec3(g),.5)*vec3(.55,.60,.70),c.rgb,vG);      // a works that stands still is dark, one that runs has light in its windows also by day
    c.rgb=c.rgb*mix(vec3(1.),vec3(.23,.30,.52),uNight)+l*mix(.27+.09*sin(uT*1.7+vR*2.1),1.16*uOn[int(vR+.5)],uNight);o=c*vAl;return;}
  vec4 c=vM.z<.5?texture(tPiece,vU,-.55):texture(tSign,vU,-.35);if(vM.z<.5){float g=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(c.rgb,vec3(g)*vec3(.95,.88,.76),vM.y*.66);c.rgb*=1.-.24*vM.y;
    vec3 k=c.rgb*mix(vec3(1.),vec3(.23,.30,.52),uNight);if(uNight>0.){k+=uNight*uOn[int(vR+.5)]*c.a*texture(tLit,vU,-.4).rgb*1.16;}c.rgb=k;}
  else if(vM.z>1.5)c.rgb*=mix(vec3(1.),vec3(.40,.38,.37),vM.y)*mix(vec3(1.),vec3(.34,.40,.56),uNight);
  o=c*vAl;}`];

// snow that falls while it is cold: three layers of flakes over the whole picture
const SNOW=[V+`out vec2 vS;void main(){vec2 q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,0.,1.);vS=vec2(q.x*.5+.5,.5-q.y*.5)*uSize;}`,F+`
in vec2 vS;uniform float uWind;float flakes(vec2 p,float s,float v,float k){vec2 q=(p-vec2(uT*v*(.25+1.5*uWind),uT*v)*s*.05)/s;q.x+=.16*sin(uT*.8+q.y*1.7+k);vec2 i=floor(q),f=q-i-.5;float h=fract(sin(dot(i,vec2(127.1,311.7))+k)*43758.5453),g=fract(h*57.31),r=.045+.05*fract(h*91.7);return step(.46,fract(h*13.7))*(1.-smoothstep(r*.35,r,length(f-(vec2(h,g)-.5)*.72)));}
void main(){float a=(flakes(vS,30.,24.,1.)*.9+flakes(vS,21.,20.,5.)*.75+flakes(vS,14.,17.,9.)*.55)*smoothstep(.05,.6,uCold)*mix(1.,.62,uNight);a=min(a,.92);o=vec4(vec3(.95,.97,1.)*a,a);}`];

function program(gl,[v,f]){const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},a=sh(gl.VERTEX_SHADER,v),b=sh(gl.FRAGMENT_SHADER,f),p=gl.createProgram();gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw new Error("shader: "+(gl.getShaderInfoLog(a)||"")+(gl.getShaderInfoLog(b)||"")+(gl.getProgramInfoLog(p)||""));
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i),m=q.name.replace(/\[0\]$/,"");u[m]=gl.getUniformLocation(p,q.name)}return{p,u}}

// ---------- pictures
async function pic(name){for(const x of[".avif",".webp"])try{const a=await fetch(DIR+name+x);if(!a.ok)continue;return await decode(await a.blob())}catch(e){}return null}
async function decode(b){try{return await createImageBitmap(b,{premultiplyAlpha:"premultiply",colorSpaceConversion:"none"})}catch(e){}
  const u=URL.createObjectURL(b);try{return await svgImage(u)}finally{URL.revokeObjectURL(u)}}
const svgImage=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error("picture"));i.src=u});
const paper=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};

// regions as a picture: which region a point belongs to (a little beyond the coast), and how near the next border is
const MW=1300,MH=1139;let maps=null;
function regions(){
  if(maps)return maps;const s=MW/W,c=paper(MW,MH),g=c.getContext("2d",{willReadFrequently:true}),P=REGION.map(q=>new Path2D(q.d)),code=r=>`rgb(${(r+1)*16},${((r+1)*83)%251},255)`;g.setTransform(s,0,0,MH/H,0,0);g.lineJoin="round";g.lineWidth=34;
  P.forEach((p,r)=>{g.strokeStyle=code(r);g.stroke(p)});P.forEach((p,r)=>{g.fillStyle=code(r);g.fill(p,"evenodd")});
  const d=g.getImageData(0,0,MW,MH).data,id=new Uint8Array(MW*MH);for(let i=0,j=0;i<id.length;i++,j+=4){const v=d[j];if(v&&v%16===0&&d[j+3]===255&&d[j+1]===(v/16*83)%251)id[i]=v;else if(d[j+3])id[i]=1}
  for(let k=0;k<3;k++)for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const i=y*MW+x;if(id[i]===1){const n=[id[i-1],id[i-MW],id[i+1],id[i+MW]].find(v=>v>1);if(n)id[i]=n}}for(let i=0;i<id.length;i++)if(id[i]===1)id[i]=0;
  const e=paper(MW,MH),h=e.getContext("2d",{willReadFrequently:true});h.fillStyle="#000";h.fillRect(0,0,MW,MH);h.setTransform(s,0,0,MH/H,0,0);h.lineJoin="round";const all=new Path2D();P.forEach(p=>all.addPath(p));
  for(const w of[120,106,93,81,70,60,51,43,35,28,22,17,13,9.500,6.500,4,2]){const v=Math.round(255*(1-w/120));h.strokeStyle=`rgb(${v},${v},${v})`;h.lineWidth=w;h.stroke(all)}
  const f=h.getImageData(0,0,MW,MH).data,edge=new Uint8Array(MW*MH);for(let i=0;i<edge.length;i++)edge[i]=f[4*i];
  return maps={id,edge,at:(u,v)=>{const x=u*s|0,y=v*MH/H|0;return x<0||y<0||x>=MW||y>=MH?0:id[y*MW+x]>>4}}}
// soft noise that repeats, two layers
function noise(){const n=128,o=new Uint8Array(n*n*2);let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;for(let k=0;k<2;k++){const a=new Float32Array(n*n);let sum=0;for(let f=4,w=1;f<=32;f*=2,w*=.52){const g=Float32Array.from({length:f*f},rnd),t=x=>x*x*(3-2*x);sum+=w;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*f,v=y/n*f,i=u|0,j=v|0,p=t(u-i),q=t(v-j),G=(a,b)=>g[(b%f)*f+a%f];a[y*n+x]+=w*((G(i,j)*(1-p)+G(i+1,j)*p)*(1-q)+(G(i,j+1)*(1-p)+G(i+1,j+1)*p)*q)}}
    for(let i=0;i<n*n;i++)o[2*i+k]=clamp((a[i]/sum-.5)*1.7+.5,0,1)*255}return{n,o}}
// a plain land until the picture is there
function sketch(){const w=1200,h=1051,c=paper(w,h),g=c.getContext("2d"),all=new Path2D();REGION.forEach(q=>all.addPath(new Path2D(q.d)));g.fillStyle="#0c3145";g.fillRect(0,0,w,h);g.setTransform(w/W,0,0,h/H,0,0);g.lineJoin="round";
  for(const[l,a]of[[190,.10],[130,.12],[80,.15],[40,.2]]){g.strokeStyle=`rgba(64,138,150,${a})`;g.lineWidth=l;g.stroke(all)}g.save();g.translate(20,28);g.fillStyle="rgba(3,18,28,.55)";g.fill(all,"evenodd");g.restore();g.fillStyle="#7d7455";g.save();g.translate(0,9);g.fill(all,"evenodd");g.restore();g.fillStyle="#cdc49d";g.fill(all,"evenodd");return c}
// emblems, smoke and light, drawn once: cells of 96 px, 4 x 3
async function signs(){const c=paper(384,288),g=c.getContext("2d"),s=STYLES.map((n,i)=>{const w=WHO[n],e=(x,y,z)=>`<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 24 24" fill="${w.color}" color="${w.color}">${$D(w.shape)}</svg>`;return`<circle cx="${i*96+48}" cy="48" r="41" fill="#0b1c2b" stroke="#04101a" stroke-width="5"/><circle cx="${i*96+48}" cy="48" r="39" fill="none" stroke="${w.color}" stroke-opacity=".35" stroke-width="2.500"/>${$D(e(i*96+21,21,54))}<circle cx="${i*96+48}" cy="144" r="43" fill="#0d2234" fill-opacity=".95" stroke="#04101a" stroke-width="3"/><circle cx="${i*96+48}" cy="144" r="38" fill="none" stroke="${w.color}" stroke-width="7.500" stroke-dasharray="14.900 8.980"/>${$D(e(i*96+26,122,44))}`}).join("");
  const u=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="384" height="288">${$D(s)}</svg>`],{type:"image/svg+xml"}));try{g.drawImage(await svgImage(u),0,0)}catch(e){}URL.revokeObjectURL(u);
  let r=11;const rnd=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<26;i++){const a=rnd()*6.28,d=rnd()*20,z=10+rnd()*15,x=48+Math.cos(a)*d,y=240+Math.sin(a)*d,q=g.createRadialGradient(x,y,0,x,y,z);q.addColorStop(0,"rgba(238,240,241,.46)");q.addColorStop(1,"rgba(214,219,223,0)");g.fillStyle=q;g.fillRect(0,192,96,96)}
  g.lineCap="round";for(const[k,a]of[["#0a1a28",11],["#dfe6ea",5]]){g.strokeStyle=k;g.lineWidth=a;g.beginPath();for(const[x,y,z,w]of[[144,202,128,282],[144,202,160,282],[133,256,155,256],[136,240,160,282],[152,240,128,282],[118,216,170,216],[126,232,162,232],[118,216,144,202],[170,216,144,202]]){g.moveTo(x,y);g.lineTo(z,w)}g.stroke()}return c}
const SIGN={badge:s=>[(s-1)*96,0,96,96],coin:s=>[(s-1)*96,96,96,96],puff:()=>[0,192,96,96]};

// the sheet of pieces: names -> part of the picture, size in units, anchor. pieces.js belongs to the picture; until both are there the older pictures of the game stand in
const part=(P,x,y,[a,b,c,d],ax,ay)=>({u:[(x+a)/P.W,(y+b)/P.H,(c-a)/P.W,(d-b)/P.H],z:[(c-a)/P.S,(d-b)/P.S],w:[(ax-a)/(c-a),(ay-b)/(d-b)],px:[ax,ay]});      // only the part of a tile that is not empty is drawn (half of the pixels)
async function sheet(){
  try{const[m,img,lit]=await Promise.all([import("../../../../../assets/js/game/one/pieces.js"),pic("pieces"),pic("pieces-n")]);if(!img)throw new Error("no picture");const P=m.P,S=P.S,B=P.box||{},at={},whole={},tile=(n,x,y,w,h,ax,ay)=>{whole[n]=part(P,x,y,[0,0,w,h],ax,ay);at[n]=B[n]?part(P,x,y,B[n],ax,ay):whole[n]};      // level 1 keeps the whole tiles: its picture stays the same to the last pixel
    for(const[n,[a,b]]of Object.entries(P.at))tile(n,a*P.TW,b*P.TH,P.TW,P.TH,P.AX,P.AY);const b=P.big;if(b)for(const[n,[x,y]]of Object.entries(b.at))tile(n,x,y,b.TW,b.TH,b.AX,b.AY);
    const turn={};if(P.rot)for(const[k,o]of Object.entries(P.rotor||{})){const a=P.rot.at[o.tile];if(a)turn[k]={hubs:o.hubs,d:o.d*P.rot.RW/P.rot.D,u:[a[0]/P.W,a[1]/P.H,P.rot.RW/P.W,P.rot.RH/P.H]}}
    return{img,lit,at,whole,rotor:turn,smoke:P.smoke||{},S}}catch(e){}
  const old=n=>fetch(up+"assets/img/game/"+n+".webp").then(r=>r.blob()).then(decode),[a,b]=await Promise.all([old("plants2"),old("towns")]),c=paper(2100,1460),g=c.getContext("2d"),at={};g.drawImage(a,0,0);g.drawImage(b,0,1202);const t=(x,y,w,h,z,ax,ay)=>({u:[x/2100,y/1460,w/2100,h/1460],z:[z,z*h/w],w:[ax,ay]});
  Object.entries({ww:0,wm:1,tu:2,st:3,co:3,oi:4,ga:5,wo:6,wl:7,la:7,se:8,su:9,ba:11,fx:13,nu:19,ca:20,site1:24}).forEach(([n,i])=>{at[n]=t(i%5*232,(i/5|0)*200,232,200,225,.5,.62)});for(let i=0;i<5;i++)at["town"+i+"a"]=at["town"+i+"b"]=t([0,1,3,4,6][i]*300,1202,300,258,262,.47,.62);
  return{img:c,lit:null,at,rotor:{},smoke:{st:[[150,20]],co:[[150,20]]},S:1,old:true}}

// the sheet of level 2, fetched when the first game with S.mol comes: the same shape, sheet number 3
async function works(){const[m,img,lit]=await Promise.all([import("../../../../../assets/js/game/one/works-pics.js"),pic("works"),pic("works-n")]);if(!img)return null;const P=m.P,S=P.S,at={};
  for(const[n,[a,b]]of Object.entries(P.at))at[n]={...part(P,a*P.TW,b*P.TH,(P.box||{})[n]||[0,0,P.TW,P.TH],P.AX,P.AY),s:3,S,smoke:P.smoke[n]||[]};return{img,lit,at}}

// ---------- the board
const YARDS=REGION.flatMap(q=>q.c||[]),SPOTS=REGION.flatMap(q=>["p","f","w","s","l"].flatMap(t=>q[t]||[])),LIFT=38,SPAN=125;      // how high the wires hang over the ground, as it appears on the board
const SHIPS=[[[2500,-60],[2440,820],[2330,1400],[2230,1790]],[[330,540],[250,1130],[232,1690],[150,2170]],[[3890,2730],[3440,2960],[3130,3220],[2960,3420]]];
export async function board(host,opt={}){
  const{me=0,still=false,ratio=0}=opt;let cv=paper(2,2),gl=null;const ask=()=>{try{return cv.getContext("webgl2",{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:!!opt.keep})}catch(e){return null}};gl=ask();if(!gl)return flat(host,opt);
  let dead=false,lost=false,raf=0,dirty=true,S=null,Z=null,flow=[],X=null,dpr=1,scale=1,G=null,crops=null,tCrop=-9,gusty=false,mem=0,calls=0,cost=0,slow=0,asleep=false,lastT=0,drawn=0,seen=0,start=performance.now(),spin=0,ghosted=null,marked=null;
  const seat=seating(),crop=harvest(),clock=()=>still?0:(performance.now()-start)/1000,A=frame(host,opt,()=>wake());A.root.prepend($Z($D(cv)));
  // what glides from one value to the next: night, snow, wind, light, focus and marks of the regions
  const to={night:0,cold:0,wind:.5,dim:0,run:1,on:Array(NR).fill(1),mark:Array(NR).fill(0),focus:Array(NR).fill(0)},cur=structuredClone(to);let calm=true;
  const glide=dt=>{let go=false;const f=(a,k,b,tau)=>{const d=b-a[k];if(Math.abs(d)<.003||still){a[k]=b;if(d&&still)go=true;return}a[k]+=d*(1-Math.exp(-dt/tau));go=true};f(cur,"night",to.night,170);f(cur,"cold",to.cold,420);f(cur,"wind",to.wind,700);f(cur,"dim",to.dim,120);f(cur,"run",to.run,420);for(let r=0;r<NR;r++){f(cur.on,r,to.on[r],150+r*22);f(cur.mark,r,to.mark[r],110);f(cur.focus,r,to.focus[r],110)}return go};
  // shares of homes and leaders: shown now, wanted, and when the change began
  let shares=null,share0=null,share1=null,lead=[],tShare=-9;const born=new Map();let gone=[],scene=new Map();

  // --- the graphics card
  function texture(unit,w,h,{fmt="RGBA8",src=null,data=null,near=false,rep=false,mips=1}={}){const t=gl.createTexture(),f=fmt==="R8"?gl.RED:fmt==="RG8"?gl.RG:fmt==="RGB565"?gl.RGB:gl.RGBA;gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,mips,gl[fmt],w,h);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!src&&!(window.ImageBitmap&&src instanceof ImageBitmap));
    if(src)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,f,gl.UNSIGNED_BYTE,src);else if(data)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,w,h,f,gl.UNSIGNED_BYTE,data);if(mips>1)gl.generateMipmap(gl.TEXTURE_2D);
    const q=near?gl.NEAREST:gl.LINEAR;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,q);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mips>1?gl.LINEAR_MIPMAP_LINEAR:q);const z=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,z);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,z);
    let b=0;for(let i=0;i<mips;i++)b+=Math.max(1,w>>i)*Math.max(1,h>>i)*(fmt==="R8"?1:fmt==="RGBA8"?4:2);if(G.tex[unit]){gl.deleteTexture(G.tex[unit][0]);mem-=G.tex[unit][1]}G.tex[unit]=[t,b];mem+=b;return t}
  function batch(pr,list,quad){const vao=gl.createVertexArray(),buf=gl.createBuffer();gl.bindVertexArray(vao);if(quad){gl.bindBuffer(gl.ARRAY_BUFFER,G.quad);const l=gl.getAttribLocation(pr.p,"q");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);const st=list.reduce((s,a)=>s+a[1],0);let o=0;for(const[n,k]of list){const l=gl.getAttribLocation(pr.p,n);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,4*st,4*o);if(quad)gl.vertexAttribDivisor(l,1)}o+=k}gl.bindVertexArray(null);return{vao,buf,st,n:0,size:0,a:[]}}
  const fill=b=>{const d=new Float32Array(b.a);gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);if(d.byteLength>b.size){b.size=Math.ceil(d.byteLength*1.5);gl.bufferData(gl.ARRAY_BUFFER,b.size,gl.DYNAMIC_DRAW)}gl.bufferSubData(gl.ARRAY_BUFFER,0,d);b.n=b.a.length/b.st;b.a=[]};
  function begin(){G={tex:{}};mem=0;G.land=program(gl,LAND);G.wire=program(gl,WIRE);G.disc=program(gl,DISC);G.piece=program(gl,PIECE);G.snow=program(gl,SNOW);G.quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);G.none=gl.createVertexArray();
    G.wires=batch(G.wire,[["p",2],["n",2],["a",4],["c",4],["x",4]]);G.discs=batch(G.disc,[["p",2],["s",2],["c",4],["h",4],["x",4],["t",2]],true);G.pieces=batch(G.piece,[["p",2],["b",2],["z",2],["w",2],["u",4],["k",4],["m",4],["t",2]],true);
    const m=regions(),n=noise();texture(3,MW,MH,{fmt:"R8",data:m.id,near:true});texture(4,MW,MH,{fmt:"R8",data:m.edge});texture(5,n.n,n.n,{fmt:"RG8",data:n.o,rep:true});const k=sketch();texture(0,k.width,k.height,{src:k});G.sea=rgb("#0c3145");G.mask=[-.06,.06];
    texture(1,1,1,{data:new Uint8Array([235,240,243,255])});texture(2,1,1,{fmt:"R8",data:new Uint8Array([0])});texture(6,1,1,{data:new Uint8Array(4)});texture(7,1,1,{fmt:"R8",data:new Uint8Array(1)});texture(8,1,1,{data:new Uint8Array(4)});
    for(const[p,l]of[[G.land,{tLand:0,tWinter:1,tLights:2,tId:3,tEdge:4,tNoise:5}],[G.piece,{tPiece:6,tLit:7,tSign:8,tWork:6,tGlow:7}]]){gl.useProgram(p.p);for(const[n,i]of Object.entries(l))gl.uniform1i(p.u[n],i)}
    gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
  const drop=i=>{if(i&&i.close)i.close()};
  // the colour of the open sea is read from the corners of the picture, so that the picture and the water around it are one
  const corner=i=>{const c=paper(8,8),g=c.getContext("2d",{willReadFrequently:true});g.drawImage(i,0,0,i.width*.012,i.height*.012,0,0,8,8);const d=g.getImageData(2,2,1,1).data;return[d[0]/255,d[1]/255,d[2]/255]};
  function more(){if(!G||G.asked)return;const mine=G;G.asked=true;works().then(p=>{if(!p){mine.asked=false;return}if(dead||lost||G!==mine){drop(p.img);drop(p.lit);return}texture(9,p.img.width,p.img.height,{src:p.img,mips:4});gl.useProgram(G.piece.p);gl.uniform1i(G.piece.u.tWork,9);
    if(p.lit){texture(10,p.lit.width,p.lit.height,{fmt:"RGB565",src:p.lit,mips:3});gl.uniform1i(G.piece.u.tGlow,10)}drop(p.img);drop(p.lit);G.more=p.at;dirty=true;calm=false;wake()}).catch(()=>{mine.asked=false})}
  async function load(){if(S&&S.mol)more();const mine=G,ok=()=>!dead&&!lost&&G===mine;let full=false;
    const land=(i,big)=>{if(!i||!ok()||full&&!big){drop(i);return}full=full||big;G.sea=corner(i);texture(0,i.width,i.height,{src:i,mips:2});drop(i);wake()};
    const small=pic("board-s").then(i=>land(i,false)),pieces=sheet().then(p=>{if(!ok())return;G.sheet=p;texture(6,p.img.width,p.img.height,{src:p.img,mips:4});if(p.lit)texture(7,p.lit.width,p.lit.height,{fmt:"RGB565",src:p.lit,mips:3});drop(p.img);drop(p.lit);p.img=p.lit=null;build();wake()}).catch(()=>{}),sig=signs().then(c=>{if(ok()){texture(8,c.width,c.height,{src:c,mips:3});wake()}});
    const rest=Promise.all([small,pieces]).then(()=>pic("board")).then(i=>land(i,true)).then(()=>pic("lights")).then(i=>{if(i&&ok()){texture(2,i.width,i.height,{fmt:"R8",src:i});G.lights=true;wake()}drop(i)}).then(()=>pic("winter")).then(i=>{if(i&&ok()){texture(1,i.width,i.height,{src:i});wake()}drop(i)});rest.catch(()=>{});
    await Promise.all([small,pieces,sig])}

  // --- what stands on the board, as numbers for the card
  const style=c=>ofStyle(S.co[c].style),col=c=>COL[style(c)],tile=n=>G.sheet&&((!S.mol&&G.sheet.whole||G.sheet.at)[n]||G.more&&G.more[n]),sprite=(L,name,p,{b=[0,0],s=1,al=1,gray=0,r=-1,t=[-9,0],k=0,ph=0,sp=0,when=0}={})=>{const q=tile(name);if(q)L.push(p[0],p[1],b[0],b[1],q.z[0]*s,q.z[1]*s,q.w[0],q.w[1],...q.u,k,ph,sp,r+1,al,gray,q.s||0,when,...t);return q};
  const sign=(L,cell,p,z,{b=[0,0],al=1,t=[-9,0],when=0,k=0,ph=0,sp=0,sheet=1}={})=>L.push(p[0],p[1],b[0],b[1],z,z,.5,.5,cell[0]/384,cell[1]/288,cell[2]/384,cell[3]/288,k,ph,sp,0,al,0,sheet,when,...t);
  function piece(L,o,extra={}){const{k,at,r,gray=0,t=[-9,0],al=1,id=1}=o,q=sprite(L,look(k,o.src),at,{gray,r,t,al,k:extra.k||(o.on===undefined?0:4),ph:gustOf(at),sp:o.on});if(!q||!q.px)return q&&smoke(L,o);const ro=G.sheet.rotor[k],z=G.sheet.S;
    if(ro){ro.hubs.forEach(([x,y],i)=>{L.push(at[0],at[1],(x-q.px[0])/z,(y-q.px[1])/z,ro.d,ro.d,.5,.5,...ro.u,1,id*1.7+i*2.1,(k==="wm"?.8:k==="la"?1.5:1.1)*(1+.07*((id+i)%5)),r+1,al,gray,0,0,...t)})}smoke(L,o)}
  const gustOf=at=>.07*at[0]/W;
  function smoke(L,{k,at,r,id=1,t=[-9,0],al=1,src,on}){if(al===1&&R.KIND[k]&&(R.KIND[k].fuel||isWork(k)&&on>0))puffs(L,look(k,src),at,{r,id,t})}
  // puffs from the tops of the chimneys of a picture; what is burnt decides how dark they are
  function puffs(L,k,at,{r=-1,id=1,t=[-9,0],s=1}){const q=tile(k),l=q&&(q.smoke||G.sheet.smoke[k]);if(!l||!q)return;const z=(q.S||G.sheet.S)/s,ax=q.px?q.px[0]:116,ay=q.px?q.px[1]:124,[thick,soot]={st:[1,.86],co:[1,.72],oi:[.85,.5],ga:[.6,.05],wo:[.75,.12],am:[.9,.74],"am-g":[.5,.05]}[k]||[.8,.6];
    l.forEach(([x,y],j)=>{const n=still?2:6;for(let i=0;i<n;i++)L.push(at[0],at[1],(x-ax)/z,(y-ay)/z,56*s,56*s,.5,.5,SIGN.puff()[0]/384,192/288,.25,96/288,2,(i+.37*j+.21*(id%7))/n+(still?.3:0),.145,r+1,thick,soot,2,0,...t)})}
  function build(){if(!S||!G||!G.discs)return;const now=clock(),D=G.discs.a=[],P=[],w=G.wires.a=[],y=S.y,disc=(p,r,ty,c,{h=[0,0,0,0],x=[0,-1,0,0],al=1,t=[-9,0]}={})=>D.push(p[0],p[1],r,ty,c[0],c[1],c[2],al,...h,...x,...t);
    gone=gone.filter(o=>now-o.t[1]<.6);const age=townAge(y),items=[];
    REGION.forEach((q,r)=>{const h=[];let a=0;for(let c=0;c<4;c++){a+=(shares||S.h)[c][r];h.push(Math.min(1,a))}if(h[3]>.996)h[3]=1;disc(q.at,RING,1,[1,1,1],{h,x:[0,me,0,r]});
      const n=R.people(r,y),big=n>.3?"b":"a",s=big==="b"?.82+.10*clamp((n-.3)/.7,0,1):.84+.30*clamp(n/.3,0,1),name=[`town${age}${big}`,`town${age}`,`town${age}a`].find(n=>G.sheet&&G.sheet.at[n]);if(name)items.push([q.at[1],L=>{sprite(L,name,[q.at[0],q.at[1]+4],{r,s:G.sheet.old?.9*townSize(r,y):s});puffs(L,name,[q.at[0],q.at[1]+4],{r,s,id:r})}])});
    // stations: base first (all bases lie under all pieces), then the piece, sorted from north to south
    const list=[...scene.values(),...gone];for(const o of list){const c=col(o.c),b={gray:0};
      if(o.what==="plant"){const on=[gustOf(o.at),o.on===undefined?-1:o.on];disc(o.at,BASE,o.site?2:0,o.site?COL[style(o.site.c)]:c,{x:o.site?[o.site.done,-1,o.gray,o.r]:[...on,o.gray,o.r],t:o.t});if(o.site)disc(o.at,BASE-1,0,c,{x:[...on,o.gray,o.r],t:o.t});
        items.push([o.at[1],L=>{piece(L,o);if(o.site){sprite(L,"site1",o.at,{b:[44,30],s:.6,r:o.r,t:o.site.t});sign(L,SIGN.badge(style(o.site.c)),o.at,52,{b:[66,58],when:1,t:o.site.t})}else sign(L,SIGN.badge(style(o.c)),o.at,52,{b:[64,54],when:1,t:o.t})}])}
      else if(o.what==="site"){disc(o.at,BASE,2,c,{x:[o.done,-1,0,o.r],t:o.t});items.push([o.at[1],L=>{const n=G.sheet&&G.sheet.at.site2&&o.done>.5?"site2":"site1";sprite(L,n,o.at,{r:o.r,t:o.t});sign(L,SIGN.badge(style(o.c)),o.at,52,{b:[64,54],when:1,t:o.t})}])}}
    // wishes of the rivals and waiting orders of the player: dashed coins
    S.co.forEach((o,c)=>{for(const[i,q]of[...(c!==me&&o.plan?[o.plan]:[]),...(c===me?o.queue||[]:[])].entries()){const line=q.l!==undefined&&q.k===undefined,a=line?along(q.l,.5):Z.want({c,...q}),p=line?a:beside(a,c,i);items.push([Math.max(p[1],a[1])+3,L=>sign(L,SIGN.coin(style(c)),p,92)]);if(line)strip(w,q.l,c,2,{al:.45})}});
    if(ghosted&&ghosted.k!==undefined){const o=ghosted,a=Z.want(o);disc(a,BASE*1.04,4,col(o.c),{al:.92});items.push([a[1]+1,L=>piece(L,{k:o.k,src:source(S,o),at:a,r:o.r,al:.95,id:3},{k:3})])}
    if(crops)for(const f of crops)items.push([f.at[1]-60,L=>{const q={s:.56,r:f.r};if(f.was<1||f.gold<1)sprite(L,"field0",f.at,q);sprite(L,"field1",f.at,{...q,k:5,ph:.2+.8*f.was,sp:.2+.8*f.gold,t:[tCrop,0]})}]);
    G.fleet=[];const sail=(q,i,n,out)=>items.push([99999,L=>{const a=L.length;if(!sprite(L,n,[-900,-900]))return;if(!out&&!still)puffs(L,n,[-900,-900],{id:i,s:.8});let W=0;const g=q.slice(1).map((a,j)=>{const d=Math.hypot(a[0]-q[j][0],a[1]-q[j][1]);W+=d;return d});G.fleet.push({o:a,n:(L.length-a)/22,q,i,out,g,L:W})}]);
    const green=S.mol?ports(S):[];SHIPS.forEach((q,i)=>green.some(o=>o.sea===i)||sail(q,i,i===2&&S.plants.some(p=>p.k==="fx")&&G.sheet&&G.sheet.at.ship2?"ship2":"ship1",false));green.forEach((o,i)=>sail(o.way,i,"ship3",true));      // where green fuel leaves, its ships take the place of the old steamer
    for(const l of S.lines)for(const q of masts(l.l))items.push([q[1]-2,L=>{const T=G.sheet&&G.sheet.at.mast,t=[born.get("l"+l.l)??-9,0];if(T)sprite(L,"mast",q,{when:2,t,s:.5});else L.push(q[0],q[1],0,0,46,46,.5,.96,...[96/384,192/288,96/384,96/288],0,0,0,0,1,0,2,2,...t)}]);
    items.sort((a,b)=>a[0]-b[0]);for(const i of items)i[1](P);G.pieces.a=P;G.keep=P.slice();
    S.lines.forEach((l,i)=>strip(w,l.l,l.c,0,{t:born.get("l"+l.l)??-9}));S.works.filter(q=>q.what==="line").forEach(q=>strip(w,q.l,q.c,2,{t:born.get("w"+q.l)??-9}));S.lines.forEach((l,i)=>strip(w,l.l,l.c,1,{dir:flow[i],t:born.get("l"+l.l)??-9,P}));
    if(marked&&marked.lines)for(const l of marked.lines)strip(w,l,me,4,{white:true});if(ghosted&&ghosted.l!==undefined&&ghosted.k===undefined)strip(w,ghosted.l,ghosted.c,3,{});
    fill(G.wires);G.ring=new Float32Array(D.slice(0,NR*G.discs.st));fill(G.discs);fill(G.pieces)}
  function rings(){if(!G.ring)return;const st=G.discs.st;for(let r=0;r<NR;r++){let a=0;for(let c=0;c<4;c++){a+=shares[c][r];G.ring[r*st+8+c]=c===3&&a>.996?1:Math.min(1,a)}}gl.bindBuffer(gl.ARRAY_BUFFER,G.discs.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,G.ring)}
  // places of the masts of a line: on land, clear of the rings and of the building places
  const poles=[],shapes=[],masts=l=>poles[l]=poles[l]||mast(l),mast=l=>{const P=curve(l),len=P[P.length-1][2],n=Math.max(2,Math.round(len/SPAN)),o=[];for(let j=1;j<n;j++){const q=along(l,j/n),far=j/n*len;if(far>RING+34&&len-far>RING+34&&regions().at(q[0],q[1])>0&&!SPOTS.some(a=>Math.hypot(a[0]-q[0],a[1]-q[1])<102)&&!(crops&&YARDS.some(a=>Math.hypot(a[0]-q[0],a[1]-q[1])<102)))o.push(q)}return o};
  // one line as a strip of triangles; masts stand on land every 90 units and the wire hangs between them
  function strip(w,l,c,state,{dir=0,t=-9,al=1,white=false}={}){const P=curve(l),len=P[P.length-1][2],k=white?[1,1,1]:col(c),a=shapes[l]=shapes[l]||shape(l,len),N=a.length-1;
    const v=(q,s)=>w.push(q[0],q[1],q[2],q[3],q[4],len,q[5],s,k[0],k[1],k[2],state,dir,t,(l*.37)%1,al);for(let i=0;i<N;i++){v(a[i],-1);v(a[i],1);v(a[i+1],-1);v(a[i+1],-1);v(a[i],1);v(a[i+1],1)}}
  function shape(l,len){const m=regions(),n=Math.max(2,Math.round(len/SPAN)),N=n*6,a=[];
    for(let i=0;i<=N;i++){const[x,y]=along(l,i/N),[x0,y0]=along(l,Math.max(0,i/N-.004)),[x1,y1]=along(l,Math.min(1,i/N+.004)),d=Math.hypot(x1-x0,y1-y0)||1,f=(i%6)/6,dry=m.at(x,y)>0;a.push([x,y,-(y1-y0)/d,(x1-x0)/d,i/N*len,dry?LIFT*(i<6?i/6:i>N-6?(N-i)/6:1-1.1*f*(1-f)):0])}
    for(let k=0;k<2;k++)for(let i=1,p=a[0][5];i<N;i++){const q=a[i][5];if(q<p*.6||q<a[i+1][5]*.6)a[i][5]=(p+a[i+1][5])/2;p=q}
    return a}

  // --- one picture
  function draw(t){const now=clock(),dt=Math.min(80,t-(lastT||t));lastT=t;const p0=performance.now();let go=glide(dt);spin+=dt/1000*(.35+3.1*cur.wind)*(still?0:1)*(gusty?1+.55*cur.run*Math.cos(6.2832*(now*.05-.035)):1);
    // rings and colours on their way
    const f=still?1:clamp((now-tShare)/.95,0,1);if(shares&&share0){const e=ease(f);for(let c=0;c<4;c++)for(let r=0;r<NR;r++)shares[c][r]=share0[c][r]+(share1[c][r]-share0[c][r])*e;if(f>=1)share0=null;else go=true;if(!dirty)rings()}
    if(crops&&now-tCrop<2.3)go=true;if(gone.length){go=true;if(now-gone[0].t[1]>=.6)dirty=true}if(dirty){dirty=false;build()}for(const[,b]of born)if(now-b<1){go=true;break}
    const w=Math.max(1,Math.round(A.w*dpr*scale)),h=Math.max(1,Math.round(A.h*dpr*scale));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
    const k=A.k,px=1/(k*dpr*scale),near=clamp((k-.125)/.035,0,1),grow=[1+.22*clamp((.17-k)/.06,0,1),1+.12*clamp((.17-k)/.06,0,1)],set=(p,o)=>{gl.useProgram(p.p);const u=p.u;gl.uniform4f(u.uCam,A.ox,A.oy,k,0);gl.uniform2f(u.uSize,A.w,A.h);gl.uniform1f(u.uT,now);if(u.uNight)gl.uniform1f(u.uNight,cur.night);if(u.uCold)gl.uniform1f(u.uCold,cur.cold);if(u.uPx)gl.uniform1f(u.uPx,px);if(u.uCol)gl.uniform3fv(u.uCol,COL.flat());for(const[n,v]of Object.entries(o)){const l=u[n];if(l===undefined)continue;if(v.length===undefined)gl.uniform1f(l,v);else if(v.length===2)gl.uniform2fv(l,v);else if(v.length===3)gl.uniform3fv(l,v);else gl.uniform4fv(l,v)}};calls=0;
    for(const[i,[x]]of Object.entries(G.tex)){gl.activeTexture(gl.TEXTURE0+ +i);gl.bindTexture(gl.TEXTURE_2D,x)}
    // 1 land and sea
    const K=new Float32Array(56),Q=new Float32Array(56),M=new Float32Array(56);for(let r=0;r<NR;r++){const q=lead[r]||{k0:0,k1:0,s0:0,s1:0,t:-9},i=4*(r+1),x=still?1:clamp((now-q.t)/1.25,0,1);if(x<1)go=true;const e=ease(x);K.set([q.k0,q.k1,q.s0,q.k0===q.k1?q.s0+(q.s1-q.s0)*e:q.s1],i);Q.set([REGION[r].at[0],REGION[r].at[1],q.k0===q.k1||x>=1?1e5:60+q.far*e,q.k0===q.k1||x>=1?0:1-Math.pow(x,6)],i);M.set([cur.mark[r],cur.focus[r],cur.on[r],0],i)}
    gl.disable(gl.BLEND);gl.bindVertexArray(G.none);set(G.land,{uSea:G.sea,uMask:G.mask,uK:K,uF:Q,uM:M,uAge:S?clamp(.16+(S.y-1850)/170,.16,1.1):.3,uDim:cur.dim,uRim:[Math.max(...cur.focus),Math.max(0,...cur.focus,...cur.mark)],uBox:[INSET.x+INSET.w/2,INSET.y+INSET.h/2,INSET.w/2,INSET.h/2]});gl.drawArrays(gl.TRIANGLES,0,3);calls++;gl.enable(gl.BLEND);
    if(S){const core=clamp(.8+(k-.1)*1.7,.8,1.3),hw=core*3.2+3.4;
      if(G.wires.n){set(G.wire,{uW:[hw,core],uMast:clamp((k-.12)/.08,0,1),uAa:1/(dpr*scale)});gl.bindVertexArray(G.wires.vao);gl.drawArrays(gl.TRIANGLES,0,G.wires.n);calls++}
      if(G.discs.n){const who=[0,1,2,3].map(style);set(G.disc,{uRun:cur.run,uGrow:[grow[0]*(1.03+.05*clamp((.17-k)/.06,0,1)),grow[1]],uWho:who});gl.bindVertexArray(G.discs.vao);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,G.discs.n);calls++}
      if(G.pieces.n&&G.sheet){ships(now);const on=new Float32Array(14).fill(1);for(let r=0;r<NR;r++)on[r+1]=cur.on[r];set(G.piece,{uRun:cur.run,uGrow:grow,uNear:[near,clamp((k-.12)/.05,0,1)],uSpin:spin,uWind:cur.wind});gl.uniform1fv(G.piece.u.uOn,on);gl.bindVertexArray(G.pieces.vao);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,G.pieces.n);calls++}}
    if(cur.cold>.05&&!still){gl.bindVertexArray(G.none);set(G.snow,{uWind:cur.wind});gl.drawArrays(gl.TRIANGLES,0,3);calls++}
    gl.bindVertexArray(null);cost=performance.now()-p0;drawn++;calm=!go&&!A.moving;return go}
  // ships go to and fro on three routes; those with green fuel go out from their harbour, and a little later the next one
  function ships(now){if(!G.fleet||!G.keep)return;for(const{o,n,q,i,out,g,L}of G.fleet){const T=L/26,u=out?((still?.35:now/T+.37*i+.12)%1.15):((still?.35:now/T+.37*i)%2+2)%2,back=!out&&u>1;let d=Math.min(1,back?2-u:u)*L,j=0;while(j<g.length-1&&d>g[j]){d-=g[j];j++}const f=d/g[j],a=q[j],b=q[j+1],x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,left=(b[0]<a[0])!==back,K=G.keep,W0=K[o+10];
      const e=out?Math.max(0,Math.min(1,Math.min(u*L/70,(1-u)*18))):Math.min(1,Math.min(u%1,1-u%1)*14),v=new Float32Array([x,y,0,0,K[o+4],K[o+5],left?1-K[o+6]:K[o+6],K[o+7],K[o+8]+(left?W0:0),K[o+9],left?-W0:W0,K[o+11],0,0,0,0,e]);gl.bindBuffer(gl.ARRAY_BUFFER,G.pieces.buf);gl.bufferSubData(gl.ARRAY_BUFFER,4*o,v);for(let m=1;m<n;m++)gl.bufferSubData(gl.ARRAY_BUFFER,4*(o+22*m),new Float32Array([x,y,(left?-1:1)*K[o+22*m+2]]))}}
  function loop(t){raf=0;if(dead||lost||document.hidden)return;const quick=!calm||A.moving||dirty;if(!quick&&t-seen<(asleep?96:31.5)){raf=requestAnimationFrame(loop);return}
    const gap=t-seen;seen=t;if(drawn%8===0)asleep=!!A.root.closest("[inert]");let go=false;try{go=draw(t)}catch(e){if(!gl.isContextLost()){console.error(e);return}}
    // a slow device (less than 24 pictures a second while the camera moves; a phone that saves power shows 30): fewer pixels rather than a jerky camera
    if(!ratio&&A.moving&&gap<400){slow=gap>42?slow+1:Math.max(0,slow-2);if(slow>16&&dpr*scale>1.3){scale*=.82;slow=0}}
    if(still&&!go&&!A.moving&&!dirty){calm=true;return}raf=requestAnimationFrame(loop)}
  const wake=()=>{if(!raf&&!dead&&!lost&&!document.hidden)raf=requestAnimationFrame(loop)};
  // the white rim: the region that the camera has gone to, and softly the one under the mouse
  let under=-1;const aim=()=>{const f=A.focus();to.focus=REGION.map((_,i)=>i===f?1:i===under?.5:0)};A.over=r=>{under=r;aim();calm=false;wake()};
  A.resized=()=>{dpr=ratio||Math.min(window.devicePixelRatio||1,A.w*A.h>5e5?2:3);wake()};

  // --- a lost context comes back by itself, or gets a new canvas after a while
  let wait=0;const down=e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;clearTimeout(wait);wait=setTimeout(renew,2500)},back=()=>{clearTimeout(wait);lost=false;try{begin()}catch(e){return}dirty=true;load().catch(()=>{});wake()};
  const hear=()=>{cv.addEventListener("webglcontextlost",down);cv.addEventListener("webglcontextrestored",back)};
  function renew(){if(dead||!lost)return;if(document.hidden){wait=setTimeout(renew,2500);return}const c=paper(2,2);cv.replaceWith(c);cv=c;gl=ask();if(!gl){wait=setTimeout(renew,4000);return}hear();back()}
  hear();const page=()=>{if(!document.hidden){lastT=0;wake()}};document.addEventListener("visibilitychange",page);
  try{begin()}catch(e){console.error(e);A.stop();document.removeEventListener("visibilitychange",page);return flat(host,opt)}
  A.resized();await Promise.race([load().catch(()=>{}),new Promise(ok=>setTimeout(ok,2600))]);

  const B={
    set(T,{quiet=false}={}){const first=!S,now=clock(),jump=quiet||first||still||document.hidden;if(S&&S.y!==T.y){to.cold=0;to.wind=.5}S=T;Z=seat.set(S);A.on=yards(S,Z);flow=flows(S);A.names();
      if(S.mol){more();if(!crops)poles.length=0;const u=clamp((now-tCrop)/2.2,0,1);crops=crop(S,Z,jump?1:u*u*(3-2*u));tCrop=jump?-9:now;gusty=Z.plants.some(({p})=>{const x=isWork(p.k)?running(S,p):0;return x>.02&&x<.98})}else if(crops){crops=null;gusty=false;poles.length=0}
      // stations, building sites: who is new gets a birth, who is gone fades out
      const next=new Map(),b0=(key,late=0)=>{const b=born.has(key)?born.get(key):jump?-9:now+late;born.set(key,b);return b};
      for(const{p,at}of Z.plants){const key="p"+p.id;if(!jump&&p.c===me&&!born.has(key))setTimeout(()=>dead||A.fx("ready",{at,c:me,S}),160);const o={what:"plant",id:p.id,k:p.k,c:p.c,r:p.r,at,gray:R.aged(S,p)?1:0,t:[b0(key),0]};if(isWork(p.k)){const x=running(S,p),old=scene.get(key);o.src=p.src;o.on=p.k==="hy"?2*x:still?+(x>.15):x;if(!jump&&old&&old.src!==p.src){born.set(key,now);o.t=[now,0]}}next.set(key,o)}
      for(const{key:q,w,at,old}of Z.works){const key="s"+q,done=clamp((S.y-w.y0)/Math.max(1,w.ready-w.y0),.05,1),t=[b0(key),0],o=old&&next.get("p"+w.over);if(o)o.site={c:w.c,done,t};else next.set(key,{what:"site",k:w.k,c:w.c,r:w.r,at,done,t})}
      if(!jump)for(const[k,o]of scene)if(!next.has(k))gone.push({...o,site:null,t:[o.t[0],now]});scene=next;for(const l of S.lines)b0("l"+l.l);for(const w of S.works)if(w.what==="line")b0("w"+w.l);
      for(const k of[...born.keys()]){const live=next.has(k)||k[0]==="s"&&Z.works.some(w=>"s"+w.key===k)||k[0]==="l"&&S.lines.some(l=>"l"+l.l===k)||k[0]==="w"&&S.works.some(w=>w.what==="line"&&"w"+w.l===k);if(!live)born.delete(k)}
      // homes and leaders
      const h=S.h.map(a=>a.slice());if(jump||!shares){shares=h;share0=null}else{share0=shares.map(a=>a.slice());share1=h;tShare=now}
      lead=REGION.map((q,r)=>{const L=leader(S,r),k=L.c<0?0:style(L.c),s=L.c<0?0:.27+.50*L.share,o=lead[r];if(jump||!o)return{k0:k,k1:k,s0:s,s1:s,t:-9,far:0};const far=o.far||Math.max(...q.d.match(/\d+ \d+/g).map(a=>{const[x,y]=a.split(" ").map(Number);return Math.hypot(x-q.at[0],(y-q.at[1])*1.104)}))+120;return{k0:o.k1,k1:k,s0:o.s1,s1:s,t:now,far}});
      dirty=true;calm=false;wake()},
    go(r,o){A.go(r,o);aim();calm=false;wake()},
    mark(m){marked=m;A.mark(m);const on=m&&m.regions?m.regions.filter(q=>!q.off).map(q=>q.r):[];to.mark=REGION.map((_,r)=>!m||!m.regions?0:on.includes(r)?1:-1);to.dim=m?1:0;dirty=true;calm=false;wake()},
    ghost(o){ghosted=o;dirty=true;calm=false;wake()},
    night(x,{dark}={}){to.night=clamp(x,0,1);to.run=dark?0:1;to.on=REGION.map((_,r)=>1-clamp(dark&&dark[r]||0,0,1));calm=false;wake()},
    weather({wind,cold}={}){if(wind!==undefined)to.wind=clamp(wind,0,1);if(cold!==undefined)to.cold=clamp(cold,0,1);calm=false;wake()},
    fx(n,o={}){A.fx(n,{...o,S})},xy:r=>A.xy(r),get busy(){return !calm||A.busy()},
    stop(){dead=true;cancelAnimationFrame(raf);clearTimeout(wait);document.removeEventListener("visibilitychange",page);A.stop();const x=gl&&gl.getExtension("WEBGL_lose_context");if(x)x.loseContext()},
    // numbers for tests
    get info(){return{calls,ms:cost,frames:drawn,mb:mem/1048576,ratio:dpr*scale,pieces:G.pieces.n,discs:G.discs.n,wires:G.wires.n/6,more:!!G.more,golden:crops?crops.reduce((a,f)=>a+f.gold,0):0,ships:(G.fleet||[]).map(f=>f.out?"out":"to and fro").join(),old:!!(G.sheet&&G.sheet.old)}},get gl(){return gl},draw:()=>{draw(performance.now())}};
  return B}
/* made by a program from /assets/js/game/one/board.js, sha256 88b15809a2dfd72e */
