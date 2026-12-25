// Shaders of the living map. Colours are worked out in linear light and written as sRGB at the end (function out3).
// Kinds of surface, in the order of the model file: plain, windows, timber frame, window bands, glass wall, tall windows, tiles, thatch, solar cells, tint A, tint B, windows on tint A, bands on tint A, lamp, red light,
// leaves, sails, water, green roof, timber frame on tint A, field, pipe
export const HEAD=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
uniform float uT,uMix,uPx;uniform vec3 uSun,uSunC,uSkyC,uGndC,uHaze,uEye;uniform vec2 uFog;uniform mat4 uShF,uShN;uniform vec4 uShP;uniform sampler2DShadow uMapF,uMapN;uniform vec4 uCloud[7];
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
/* sunlight: a sharp shadow map around the place in view, a wide one for the whole country, and the soft shadows of the clouds */
float shade(vec3 p,vec3 N){
 float nl=1.-clamp(dot(N,uSun),0.,1.);vec3 q=(uShN*vec4(p+N*uShP.y*(1.+2.5*nl),1.)).xyz;float s;
 vec2 e=abs(q.xy-.5);
 if(max(e.x,e.y)<.49&&uShP.y>0.){q.z-=uShP.z;vec2 k=vec2(1.2,.5)*uShP.x;s=.25*(texture(uMapN,vec3(q.xy+k,q.z))+texture(uMapN,vec3(q.xy-k,q.z))+texture(uMapN,vec3(q.xy+vec2(-k.y,k.x),q.z))+texture(uMapN,vec3(q.xy+vec2(k.y,-k.x),q.z)));}
 else{q=(uShF*vec4(p+N*uShP.w*(1.+2.*nl),1.)).xyz;e=abs(q.xy-.5);if(max(e.x,e.y)>.499)return 1.;q.z-=.0006;s=texture(uMapF,q);}
 return s;}
float cloudy(vec3 p){vec2 q=p.xy-uSun.xy/uSun.z*(p.z-9.);float s=0.;for(int i=0;i<7;i++){vec4 c=uCloud[i];vec2 d=(q-c.xy)/vec2(c.z,c.z*.62);s=max(s,c.w*smoothstep(1.25,.25,length(d)));}return 1.-.42*s;}
vec3 lit(vec3 N,float ao,float sh){return mix(uGndC,uSkyC,N.z*.5+.5)*ao+uSunC*max(dot(N,uSun),0.)*sh;}
vec3 out3(vec3 c){c=max(c,0.)*.80;c=c*(1.+c*.14)/(1.+c*.52)*1.13;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.98);c*=vec3(1.015,1.,.985);return pow(clamp(c,0.,1.),vec3(.4545));}
vec3 haze(vec3 c,vec3 p){float d=length(p-uEye),f=smoothstep(uFog.x,uFog.y,d);return mix(c,uHaze,f*f*.96);}
/* the realm of the player in the game by the clock: s = distance to its border, above zero inside (realm.js). Outside, mist lies on the land; the border is a bright line with a glow */
uniform sampler2D uRealT;uniform float uReal,uRealK,uRealG;
float realm(vec2 p){vec2 u=vec2((p.x+190.)/390.,(205.-p.y)/377.);if(min(u.x,u.y)<0.||max(u.x,u.y)>1.)return -14.;vec2 r=texture(uRealT,u).rg;r=(r-.5)*28.;return uRealK>=1.?r.y:max(r.x-uRealK*18.*uRealG,r.y-(1.-uRealK)*18.);}
vec3 veil(vec3 c,vec2 p,float k){if(uReal<=0.)return c;float s=realm(p),m=smoothstep(.6,-3.4,s)*uReal*k;if(m<=0.)return c;
 float n=.5+.26*sin(p.x*.17+uT*.06+1.7*sin(p.y*.13))+.24*sin(p.y*.21-uT*.05+1.9*sin(p.x*.09+uT*.03));return mix(c,mix(mix(vec3(dot(c,vec3(.3,.55,.15))),c,.35)*.70,mix(uHaze*.55,uHaze*.96,n),.26+.36*n),m);}
vec3 rim(vec3 c,vec2 p,float px){if(uReal<=0.)return c;float s=realm(p),w=max(.30,px*1.5),day=mix(1.,.62,uMix);vec3 gold=vec3(1.85,1.10,.30);
 c=mix(c,c*vec3(1.22,1.06,.76)+gold*.13*day,exp(-max(s,0.)/3.4)*smoothstep(-w*.4,w*.4,s)*.8*uReal);c=mix(c,c*.30,smoothstep(w*3.4,w*1.1,abs(s+w*.8))*.5*uReal);float line=smoothstep(w,w*.5,abs(s));if(uRealK<1.)line*=smoothstep(.5,1.4,length(vec2(realm(p+vec2(1.,0.))-realm(p-vec2(1.,0.)),realm(p+vec2(0.,1.))-realm(p-vec2(0.,1.)))));return mix(c,gold*day,line*uReal);}
/* seen from afar a town is drawn larger: its things move away from its middle, first in step with the houses, then less and less. gives the place, and the size of the houses */
#ifdef TOWNS
uniform float uFar;uniform vec4 uTown[13];
vec3 swell(vec2 p,int t){if(t>12||uFar<=0.)return vec3(p,1.);vec4 T=uTown[t];vec2 d=p-T.xy;float l=max(length(d),1e-4),r=max(1.,T.z-1.5),g=uFar*.95;float m=l<r?l*(1.+g):l+g*r*exp(-(l-r)/(1.5*r));return vec3(T.xy+d*(m/l),1.+g*(1.-smoothstep(r*1.05,r*1.3,l)));}
#endif
vec3 octn(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return normalize(n);}
`;
/* models that stand on the map many times. iP: place and size, iR: direction (cos, sin), born, gone; iA, iB: colours of walls and roof, seed, town */
export const MODELV=`#define TOWNS
${HEAD}
in vec3 position;in vec2 aN;in float aC,aK,aS;in vec2 aU;in vec4 iP,iR,iA,iB;uniform mat4 uVP;uniform sampler2D uPal;uniform float uLight[14];
out vec3 vP,vN,vC;out vec2 vU;out float vS;flat out float vK,vL,vH,vG;out vec3 vQ;
float ease(float x){x=clamp(x,0.,1.);float s=1.-x;return 1.-s*s*s*(1.-2.2*x*1.0);}
void main(){
 vec3 p=position*8.,n=octn(aN);float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):ease((uT-iR.z)*1.35);
 vG=iR.w<0.&&uT<iR.z?1.:0.;if(vG>.5)g=ease((uT+iR.w+2.)*1.8);      /* planned, not built yet */
#ifdef ROTOR
 float w=uT*ROTOR+iA.w*40.,c=cos(w),s=sin(w);
 #ifdef WHEEL
 p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);
 #else
 p=vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);n=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);
 #endif
 p*=g;
#else
 p.z*=g;p.xy*=mix(.6,1.,min(1.,g*1.6));
#endif
 int tb=int(iB.w*255.+.5),big=tb/32;tb-=big*32;vec3 sw=swell(iP.xy,tb);p*=big==1?vec3(1.+uFar):vec3(sw.z,sw.z,sw.z*(1.+uFar*.25));
 float leaf=step(14.5,aK)*step(aK,15.5);if(leaf>.5)p.xy+=vec2(sin(uT*1.1+iP.x*3.),cos(uT*.9+iP.y*3.))*.018*p.z;
 p*=iP.w;vQ=p;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,p.z)+vec3(sw.xy,iP.z);vN=vec3(n.x*iR.x-n.y*iR.y,n.x*iR.y+n.y*iR.x,n.z);
#ifdef FLOATS
 vP.z+=.035*sin(uT*1.3+iP.x*.9+iP.y*.6);
#endif
 vec3 c0=texelFetch(uPal,ivec2(int(aC+.5),0),0).rgb,a=iA.rgb*iA.rgb,b=iB.rgb*iB.rgb;int k=int(aK+.5);
 vC=k==9||k==11||k==12||k==19?a:k==10?b:c0;if(leaf>.5)vC*=.82+.42*iA.w;vC*=vec3(1.)-.0*iA.w;
 vK=aK;vS=aS*aS;vU=aU*.5;vL=uLight[tb];vH=iA.w;
 gl_Position=uVP*vec4(vP,1.);if(g<.002)gl_Position=vec4(2.,2.,2.,1.);
}`;
export const MODELF=`${HEAD}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH,vG;out vec4 o;
float bar(float x,float w,float px){return smoothstep(w+px,w-px,abs(x));}
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP),C=vC,E=vec3(0.);float gl=0.,ao=vS;int k=int(vK+.5);
 vec2 f=fwidth(vU),q=fract(vU)-.5,id=floor(vU);float fine=clamp(1.6-max(f.x,f.y)*2.6,0.,1.),r=hash3(vec3(id,vH*91.+floor(dot(N,vec3(3.,7.,1.)))*5.));
 bool win=k==1||k==2||k==3||k==4||k==5||k==11||k==12||k==19;
 if(win){                                                                   /* windows: one for each unit of the window coordinates */
  float ww=.26,hh=.30,up=.04;if(k==3||k==12){ww=.47;hh=.24;up=.03;}else if(k==4){ww=.455;hh=.43;up=0.;}else if(k==5){ww=.34;hh=.38;up=.02;}else if(k==2||k==19){ww=.20;hh=.22;up=.02;}
  vec2 d=vec2(q.x,q.y-up);float in1=bar(d.x,ww,f.x)*bar(d.y,hh,f.y),fr=bar(d.x,ww+.07,f.x)*bar(d.y,hh+.07,f.y);
  if(k==2||k==19){float t=max(bar(abs(q.x)-.5,.045,f.x),max(bar(q.y+.46,.05,f.y),bar(q.y-.42,.05,f.y)));C=mix(C,vec3(.10,.065,.045),t*fine*.85);}
  if(k==1||k==11||k==5||k==2||k==19)C=mix(C,vec3(.72,.70,.64),fr*(1.-in1)*fine*.8);
  float cover=k==4?.78:k==3||k==12?.45:k==5?.51:k==1||k==11?.31:.17;
  vec3 G=k==4?vec3(.19,.33,.40):vec3(.075,.115,.145);G*=.75+.5*r;if(k==1||k==11){float c=max(bar(d.x,.018,f.x),bar(d.y,.018,f.y));G=mix(G,vec3(.6),c*fine*.7);}
  float m=mix(cover,in1,fine);C=mix(C,G,m);gl=m*(k==4?.9:.55);
  float on=step(r,.30+.45*vL)*vL;vec3 warm=mix(vec3(1.,.62,.25),vec3(1.,.86,.62),fract(r*7.3));if(k==4)warm=mix(warm,vec3(.75,.88,1.),.35);
  E=warm*m*mix(.42*vL,on*(1.1+1.4*fract(r*13.7)),fine)*uMix*1.5;
  if(vL<.03&&k!=4)E=vec3(1.,.50,.16)*m*step(r,.34)*uMix*.55;                 /* before there is power: candles and oil lamps */
 }else if(k==6||k==10){float t=vU.y>0.||vU.x>0.?vU.y:vQ.z*14.,px=fwidth(t);C*=mix(1.,.80+.34*smoothstep(.0,.75,fract(t)),clamp(1.4-px*2.,0.,1.));C*=.92+.16*hash(floor(vec2(vU.x*3.+vH*50.,t)));}
 else if(k==7){C*=.80+.36*hash(floor(vec2(dot(vQ.xy,vec2(31.,27.)),vQ.z*42.)));}
 else if(k==8){vec2 g=vec2(vU.x*1.,vU.y*3.),fg=fwidth(g);vec2 h=abs(fract(g)-.5);float l=max(smoothstep(.46-fg.x,.5,h.x),smoothstep(.44-fg.y,.5,h.y))*clamp(1.4-max(fg.x,fg.y)*2.,0.,1.);C=mix(C*(.85+.3*hash(floor(g))),vec3(.42,.47,.55),l*.55);gl=.9;}
 else if(k==13){E=vec3(1.,.72,.36)*(.15+3.2*uMix*vL);}
 else if(k==14){float b=smoothstep(.75,1.,sin(uT*1.8+vH*6.28));E=vec3(1.,.08,.04)*b*(.4+2.6*uMix);}
 else if(k==15){C*=.72+.55*hash3(floor(vQ*17.));C+=vec3(.10,.09,.0)*max(N.z,0.)*.35;ao=mix(ao,1.,.25);}
 else if(k==16){float t=max(bar(abs(q.x)-.5,.03,f.x),bar(abs(q.y)-.5,.03,f.y));C=mix(C,vec3(.42,.34,.24),t*fine*.7);ao=mix(ao,1.,.4);}
 else if(k==17){C=vec3(.05,.20,.28);gl=.8;}
 else if(k==18){C*=.80+.45*hash(floor(vQ.xy*19.));}
 else C*=.965+.07*hash(floor(vQ.xy*23.+vQ.z*17.));
 float sh=dot(N,uSun)>0.?shade(vP,N)*cloudy(vP):0.;
 vec3 L=lit(N,ao,sh);if(k==15||k==16)L+=uSunC*max(-dot(N,uSun),0.)*.18;
 L+=vec3(1.,.62,.30)*uMix*vL*.34*smoothstep(1.1,.0,vQ.z)*(.35+.65*(1.-abs(N.z)))*step(vK,12.5);      /* street light on the walls */
 vec3 c=C*L+E;
 if(gl>0.){vec3 R=reflect(-V,N);float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);vec3 sky=mix(uHaze*1.05,uSkyC*1.15,smoothstep(-.1,.8,R.z));c=mix(c,sky*ao,clamp(F*gl*1.3+.10*gl,0.,.8)*(k==4?1.:.75))+uSunC*pow(max(dot(R,uSun),0.),90.)*sh*gl*2.2;}
 else c+=uSunC*.018*pow(max(dot(reflect(-V,N),uSun),0.),12.)*sh;
 c=veil(c,vP.xy,1.);
 /* a plan is no building: every second point is left out, and the rest is light */
 if(vG>.5){if(mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<.5)discard;c=mix(c,vec3(.62,.92,1.25)*(.9+.12*sin(uT*3.))*mix(1.,.6,uMix),.58);}
 o=vec4(out3(haze(c,vP)),1.);
}`;
export const DEPTHF=`precision highp float;out vec4 o;void main(){o=vec4(1.);}`;
/* the ground: land cover of today, drawn as woods, fields with hedges, meadows and sand */
export const LANDV=`${HEAD}
in vec3 position;in vec2 aN;in float aS;uniform mat4 uVP;uniform vec3 uScale;out vec3 vP,vN;out float vS;
#ifdef WALL
in vec3 aW;
#endif
void main(){vP=position*uScale;vS=aS*1.7;
#ifdef WALL
 vN=aW;
#else
 vN=octn(aN);
#endif
 gl_Position=uVP*vec4(vP,1.);}`;
export const LANDF=`${HEAD}
in vec3 vP,vN;in float vS;out vec4 o;uniform sampler2D uMask,uBase,uTile,uSelT,uAreaT;uniform vec4 uBox;uniform float uSel,uFar,uLev[13],uPaint;uniform int uHov;uniform vec4 uTown[13];
void main(){
 vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);uv.y=1.-uv.y;vec3 N=normalize(vN);float px=length(fwidth(vP.xy)),ao=clamp(vS,0.,1.2);vec3 C;
#ifdef WALL
 float z=vP.z;C=mix(vec3(.62,.47,.29),vec3(.80,.68,.46),hash(floor(vec2(vP.x+vP.y,z*13.)*vec2(2.,1.)))*.35+.3);C=mix(C,vec3(.30,.40,.15),smoothstep(.50,.60,z)*.85);C*=mix(.45,1.,smoothstep(-.1,.45,z));
 #ifdef QUIET
 C=mix(vec3(dot(C,vec3(.33))),vec3(.42,.43,.40),.75);
 #endif
#else
 #ifdef QUIET
 vec4 t=texture(uTile,vP.xy/61.);C=vec3(.37,.385,.325)*(.88+.24*t.b);C=mix(C,C*vec3(.86,.93,.84),smoothstep(.45,.75,t.a)*.5);C*=mix(1.,.42,uMix);
 #else
 float tree=texture(uMask,vec2(uv.x,uv.y*.5)).r,crop=texture(uMask,vec2(uv.x,uv.y*.5+.5)).r;vec3 b=texture(uBase,uv).rgb;b*=b;
 vec4 t=texture(uTile,vP.xy/48.),t2=texture(uTile,vP.yx/9.7+.37);
 float r=t.r,nz=(t2.b-.5);
 /* fields: each cell one colour, furrows in its own direction, a hedge around it */
 vec3 f1=vec3(.37,.43,.165),f2=vec3(.60,.50,.235),f3=vec3(.215,.325,.115),f4=vec3(.46,.355,.205);b=mix(vec3(dot(b,vec3(.35,.5,.15))),b,.80)*.92;vec3 fc=r<.34?mix(f1,f3,r*2.9):r<.72?mix(f3,f1,(r-.34)*2.):r<.9?f2:f4;
 float a=floor(r*7.)*.9,w=dot(vP.xy,vec2(cos(a),sin(a)));fc*=1.+.10*sin(w*21.)*smoothstep(.16,.04,px);
 float in1=smoothstep(.02,.02+max(.03,px*.10),t.g);
 C=mix(b,fc,smoothstep(.22,.55,crop+nz*.25)*.92);C=mix(C*.62+vec3(.0,.03,.0),C,mix(1.,in1,smoothstep(.2,.5,crop)*smoothstep(.8,.25,px)));
 C*=.93+.20*nz+.06*(t.b-.5);
 float wood=smoothstep(.40,.40+max(.10,px*.5),tree+nz*.30);vec3 wc=mix(vec3(.050,.115,.045),vec3(.135,.235,.080),t2.a);C=mix(C,wc*(.85+.4*t.b),wood);
 N=normalize(N+vec3(t2.b-.5,t.b-.5,0.)*(.18+.9*wood)*smoothstep(.7,.1,px));ao*=1.-.18*wood*(1.-t2.a);
 /* the ground of the towns is quieter than the fields */
 for(int i=0;i<13;i++){vec4 T=uTown[i];T.z*=1.+.8*uFar;float d=length(vP.xy-T.xy);if(d<T.z+3.)C=mix(C,mix(vec3(.34,.43,.17),vec3(.33,.36,.27),T.w)*(.92+.25*nz),smoothstep(T.z+2.,T.z-1.5,d+nz*3.)*.9);}
 #endif
#endif
 #ifndef QUIET
 C=mix(C,C*vec3(.74,.84,.80),uFar);
 #endif
 float sh=shade(vP,N)*cloudy(vP);vec3 c=C*lit(N,ao,sh);
#ifndef QUIET
 float s=texture(uSelT,uv).r,e=fwidth(s);if(uSel>0.){float in2=smoothstep(.5-e,.5+e,s);c=mix(mix(vec3(dot(c,vec3(.3,.55,.15))),c,.55)*.66,c*1.06,mix(1.-uSel,1.,in2));c=mix(c,vec3(1.,.95,.85)*mix(1.,.55,uMix),smoothstep(.10+e,.05,abs(s-.5))*uSel*.75);}
 /* something is carried over the map: where it can stand the land is lit, the better the place the more gold; the area below the hand has an orange line.
    A layer of the map (levels from 2 to 3, and -2 for none): the land itself turns pale, the number of the area gives it its strength of amber */
 if(uPaint>0.){float t0=texture(uAreaT,uv).r,g=dot(c,vec3(.3,.55,.15)),day=mix(1.,.42,uMix);int id=int(t0*255.+.5)-1;vec3 q=mix(vec3(g),c,.30)*.50;
  if(id>=0){float L=uLev[id];if(L>=2.){L-=2.;q=mix(mix(vec3(g),c,.38)*mix(1.12,.80,uMix),mix(mix(vec3(1.12,.98,.62),vec3(1.12,.36,.012),L)*(.36+g*.62),mix(vec3(.20,.19,.15),vec3(1.30,.56,.035),L)*(.36+g*1.6),uMix),.30+.58*L);}else if(L<-1.5)q=mix(vec3(g),c,.15)*mix(.70,.62,uMix);else if(L>=0.)q=mix(c*1.04,vec3(1.35,.86,.20)*(.42*day+g*.75),.10+.55*L);if(id==uHov)q=mix(q,vec3(1.25,1.1,.8)*day,L>=0.?.24:.05);
   vec2 w=max(fwidth(uv)*(id==uHov?2.4:.9),vec2(.7/1024.,.7/990.));float n=step(.002,abs(texture(uAreaT,uv+vec2(w.x,0.)).r-t0))+step(.002,abs(texture(uAreaT,uv-vec2(w.x,0.)).r-t0))+step(.002,abs(texture(uAreaT,uv+vec2(0.,w.y)).r-t0))+step(.002,abs(texture(uAreaT,uv-vec2(0.,w.y)).r-t0));
   if(n>0.)q=id==uHov?(L>=0.?vec3(1.7,.12,.015):vec3(.5)):mix(q,vec3(1.),.45*day);}
  c=mix(c,q,uPaint);}
#endif
 #ifndef QUIET
 c=rim(veil(c,vP.xy,1.),vP.xy,px);
 #endif
 c=haze(c,vP);
#ifdef QUIET
 {vec2 q=vP.xy;float e=max(max(smoothstep(165.,222.,q.y),smoothstep(-250.,-318.,q.y)),max(smoothstep(330.,425.,q.x),smoothstep(-330.,-415.,q.x)));if(e>.985)discard;vec2 qr=vec2(q.x*.80-q.y*.60,q.x*.60+q.y*.80);c=mix(c,(vec3(.0205,.108,.184)*(.94+.35*(texture(uTile,qr/173.).b-.5))*lit(vec3(0.,0.,1.),1.,1.)+uHaze*.024),e);}      /* the neighbours fade into the sea where the map ends */
#endif
 o=vec4(out3(c),1.);
}`;
/* the sea: tint by depth, waves, foam along the coast, light of the sun */
export const SEAV=`${HEAD}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(vP,1.);}`;
export const SEAF=`${HEAD}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave;uniform vec4 uBoxS;uniform vec4 uFrame;
void main(){
 vec2 uv=(vP.xy-uBoxS.xy)/(uBoxS.zw-uBoxS.xy);uv.y=1.-uv.y;vec2 cu=clamp(uv,.002,.998);float k=texture(uSea,vec2(cu.x,cu.y*.5)).r,d=texture(uSea,vec2(cu.x,cu.y*.5+.5)).r;d=d*d*12.;float px=length(fwidth(vP.xy));
 vec3 V=uEye-vP;float D=length(V);V/=D;vec2 q=vP.xy;
 vec2 qr=vec2(q.x*.80-q.y*.60,q.x*.60+q.y*.80);vec3 w1=.62*(texture(uWave,q/11.+vec2(uT*.010,uT*.004)).rgb+texture(uWave,qr/17.3-vec2(uT*.007,uT*.005)).rgb-1.),w2=texture(uWave,q.yx/4.1-vec2(uT*.017,-uT*.012)).rgb-.5,w3=.62*(texture(uWave,qr/37.-vec2(uT*.0021,uT*.0033)).rgb+texture(uWave,q/61.7).rgb-1.);
 float calm=smoothstep(.46,.10,px),mid=smoothstep(1.5,.25,px),ed2=smoothstep(.02,.10,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));d=mix(12.,d,ed2);k=mix(.9,k,ed2);vec3 N=normalize(vec3((w1.xy*.55*mix(.07,1.,mid)+w2.xy*.45*calm+w3.xy*mix(.12,.22,mid))*.50,1.));
 vec3 c0=vec3(.150,.400,.420),c1=vec3(.040,.190,.270),c2=vec3(.016,.090,.165);vec3 C=k<.42?mix(c0,c1,k/.42):mix(c1,c2,(k-.42)/.58);float nn=texture(uTile,qr/173.).b-.5;C*=.94+(.5*w3.z+.16*w1.z)*mix(.35,1.,mid)+.35*nn;
 float sh=shade(vec3(vP.xy,.02),vec3(0.,0.,1.))*cloudy(vP);vec3 L=lit(vec3(0.,0.,1.),1.,sh);
 vec3 R=reflect(-V,N);R.z=abs(R.z);float F=.025+.975*pow(1.-max(dot(N,V),0.),5.);vec3 sky=mix(uHaze*1.0,uSkyC*1.05,smoothstep(0.,.75,R.z));
 vec3 c=C*L+sky*F*.9+uSunC*pow(max(dot(R,uSun),0.),mix(26.,80.,calm))*sh*mix(.010,.55+.9*max(w2.z,0.),calm);
 float n=texture(uTile,q/23.+vec2(uT*.002,0.)).b,wv=fract(d*.55-uT*.055+n*.55);float foam=smoothstep(.30,.0,abs(wv-.5))*smoothstep(2.6,.5,d)*smoothstep(.0,.25,d)*(.35+.65*smoothstep(.40,.62,texture(uTile,q.yx/6.3).b))+smoothstep(.55,.10,d+(n-.5)*.35)*.55;
 c=mix(c,vec3(.93,.97,.96)*L*.80,clamp(foam,0.,1.)*.62*(1.-.35*uMix));
 vec2 fr=max(uFrame.xy-q,q-uFrame.zw);float e=max(fr.x,fr.y),w=max(.42,px*.9);c=mix(c,vec3(1.)*mix(.95,.35,uMix),smoothstep(w,w*.6,abs(e))*.85);
 c=rim(veil(c,q,smoothstep(8.,.6,d)),q,px);
 o=vec4(out3(haze(c,vP)),1.);
}`;
/* streets and yards under the houses, railways, roads */
export const PLOTV=`#define TOWNS
${HEAD}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14];out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];vec3 sw=swell(iP.xy,int(iA.w*255.+.5));p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=.0006*gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`;
export const PLOTF=`${HEAD}
in vec2 vU;in vec3 vP;flat in vec4 vA;flat in float vL;out vec4 o;uniform sampler2D uTile;uniform float uFar;
/* vU: 0 = middle of the block, 1 = middle of the street */
void main(){float px=length(fwidth(vU)),age=vA.x*255.,zone=vA.y*255.,seed=vA.z;vec2 q=abs(vU);float m=max(q.x,q.y),e=.815;vec4 t=texture(uTile,vP.xy/5.3+seed),t2=texture(uTile,vP.yx/1.9);
 vec3 grass=vec3(.31,.42,.15),grav=vec3(.52,.44,.31),cob=vec3(.42,.38,.33),asph=mix(vec3(.155,.165,.18),vec3(.40,.385,.36),smoothstep(.05,.22,px)),pave=vec3(.52,.50,.46);
 vec3 street=age<.5?grav:age<2.5?cob:asph,yard=zone<.5?cob*1.12:zone<1.5?mix(cob,grass,smoothstep(.45,.6,t.b)*.6):zone>3.5&&zone<4.5?mix(vec3(.36,.35,.32),grav,t.b*.5):grass;if(age>5.5&&zone<4.)yard=mix(yard,vec3(.28,.45,.16),.7);
 yard*=.86+.28*t2.b;street*=.92+.16*t2.b;float s=smoothstep(e-px,e+px,m);vec3 C=mix(yard,street,s);
 if(age>1.5){C=mix(C,pave,(smoothstep(e-.075-px,e-.075+px,m)-smoothstep(e-px,e+px,m))*.9);if(age>2.5){float a=q.x>q.y?vU.y:vU.x,l=smoothstep(.985-px,.985+px,m)*step(.5,fract(a*4.5));C=mix(C,vec3(.72),l*s*.7*smoothstep(.05,.015,px));}}
 C=mix(C,mix(vec3(.66,.60,.49),vec3(.50,.53,.34),smoothstep(.40,.62,t.b)*.8)*(.88+.24*t2.b),uFar*.62);
 float ed=max(q.x,q.y);float alpha=age<.5?smoothstep(1.,.55,ed+(t.b-.5)*.7)*.85:1.;
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=C*lit(vec3(0.,0.,1.),.82,sh);
 vec2 l1=vec2(.93)-q;float lamp=exp(-dot(l1,l1)*16.)+.8*exp(-dot(vec2(.93-q.x,q.y),vec2(.93-q.x,q.y))*22.)+.8*exp(-dot(vec2(q.x,.93-q.y),vec2(q.x,.93-q.y))*22.);c+=C*vec3(1.,.66,.32)*lamp*uMix*vL*2.1;c=veil(c,vP.xy,1.);
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`;
export const WAYV=`${HEAD}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];out vec3 vP;out vec2 vU;flat out vec4 vA;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=.0005*gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`;
export const WAYF=`${HEAD}
in vec3 vP;in vec2 vU;flat in vec4 vA;out vec4 o;
void main(){float px=fwidth(vU.y),a=abs(vU.y);vec3 C;float al=1.;
 if(vA.x>.5){C=vec3(.36,.32,.28);float sl=step(.45,fract(vU.x*3.4))*smoothstep(.30,.08,px);C=mix(C,vec3(.17,.12,.085),sl*step(a,.72)*.9);float r=smoothstep(.10+px,.10-px*.2,abs(a-.42));C=mix(C,vec3(.72,.74,.76),r*.95);al=smoothstep(1.,.86,a);}
 else{C=vA.y<1.5?vec3(.50,.42,.29):vec3(.165,.175,.19);if(vA.y>1.5){C=mix(C,vec3(.75),smoothstep(.07+px,.07-px,a)*step(.5,fract(vU.x*1.3))*.8);C=mix(C,vec3(.62),smoothstep(.06+px,.06-px,abs(a-.86))*.7);}al=smoothstep(1.,.88,a);}
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`;
/* wires and the light that runs along them */
export const WIREV=`${HEAD}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`;
export const WIREF=`${HEAD}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`;
export const FLOWV=`${HEAD}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`;
export const FLOWF=`${HEAD}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`;
/* smoke and steam: soft puffs that rise, drift and thin out. iS: place, size; iQ: strength, darkness, number, seed */
export const SMOKEV=`${HEAD}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;uniform float uFar;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){float t=fract(uT*.075+iQ.z+iQ.w),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz;float h=hash(vec2(iQ.w*91.,iQ.z*17.));p.z*=1.+uFar*.9;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`;
export const SMOKEF=`${HEAD}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`;
/* soft light above the streets at night */
export const GLOWV=`${HEAD}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14],uFar;out vec2 vU;flat out float vL;void main(){vU=position.xy;vL=uLight[int(iS.w+.5)]*uMix*(1.+.9*uFar);vec3 p=iS.xyz+(uRight*position.x+uUp*position.y)*2.6*(1.+.8*uFar);gl_Position=uVP*vec4(p,1.);if(vL<.01)gl_Position=vec4(2.,2.,2.,1.);}`;
export const GLOWF=`precision highp float;in vec2 vU;flat in float vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vec3(1.,.60,.26)*d*d*vL*.23,0.);}`;
export const CLOUDF=`${HEAD}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`;
/* pictures made once at the start: fields, tree tops, noise; and waves */
export const FULLV=`precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
export const TILEF=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`;
export const WAVEF=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;
