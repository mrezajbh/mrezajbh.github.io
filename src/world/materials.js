// One tile of periodic value noise, differentiated analytically at bake time.
// RG = tangent-space normal, B = perceptual roughness, A = pore visibility.
// All channels are linear and share a mip chain. No network textures.
export const DETAILF=`precision highp float;in vec2 vU;out vec4 o;
float seed(vec2 p,float n){
 vec3 q=fract(mod(p.xyx,n)*vec3(.1031,.11369,.13787));
 q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);
}
vec3 octave(vec2 p,float n){
 vec2 x=p*n,i=floor(x),f=fract(x),k=f*f*(3.-2.*f),dk=6.*f*(1.-f);
 float a=seed(i,n),b=seed(i+vec2(1,0),n),c=seed(i+vec2(0,1),n),d=seed(i+1.,n);
 vec2 slope=dk*vec2(mix(b-a,d-c,k.y),mix(c-a,d-b,k.x));
 return vec3(slope,mix(mix(a,b,k.x),mix(c,d,k.x),k.y));
}
void main(){
 vec3 grain=vec3(0.);float n=6.,w=.52;
 for(int i=0;i<6;i++){
   vec3 e=octave(vU,n);
   grain+=e*vec3(vec2(w*n/6.),w);n*=2.;w*=.51;
 }
 vec3 bump=normalize(vec3(grain.xy*.56,1.));
 float pore=smoothstep(.22,.55,grain.z);
 o=vec4(.5-.5*bump.xy,clamp(.24+.54*grain.z+.11*(1.-pore),.1,.95),.71+.29*pore);
}`;

export const SURFACE=`
uniform sampler2D uSurface,uColour,uRelief;
uniform float uScans;
// 4x4 atlas. Gradients are taken before wrapping, clamped within the
// repeated border as the surface shrinks towards a grazing angle.
vec3 swatch(int tile,vec2 uv,out vec3 surface){
 if(uScans<.5){surface=vec3(.5,.5,.75);return vec3(.5);}
 vec2 grid=vec2(tile%4,tile/4);
 vec2 d=vec2(.234375,-.234375);
 vec2 texel=grid*.25+.0078125+vec2(0.,.234375)+d*fract(uv);
 vec2 a=dFdx(uv)*d,b=dFdy(uv)*d;
 float w=min(1.,.006*inversesqrt(max(1.e-16,max(dot(a,a),dot(b,b)))));
 surface=textureGrad(uRelief,texel,a*w,b*w).rgb;
 return textureGrad(uColour,texel,a*w,b*w).rgb;
}
vec3 unpackRelief(vec3 p,vec2 uv,vec3 N,vec2 normal){
 vec3 x=cross(dFdy(p),N),y=cross(N,dFdx(p));
 vec2 a=dFdx(uv),b=dFdy(uv);
 vec3 T=x*a.x+y*b.x,B=x*a.y+y*b.y;
 float w=inversesqrt(max(1.e-21,max(dot(T,T),dot(B,B))));
 return w*(T*(normal.x*2.-1.)+B*(normal.y*2.-1.));
}
// Derive the frame from world-space position and the original, unposed
// coordinates so grain follows the timber, skin or cloth as it moves.
vec4 grainMap(vec3 p,vec3 local,vec3 N,out vec3 bump){
 vec3 dx=dFdx(local),dy=dFdy(local),n=abs(cross(dx,dy));
 vec2 uv=n.z>max(n.x,n.y)?local.xy:(n.x>n.y?local.yz:local.xz);
 vec2 a=dFdx(uv),b=dFdy(uv);vec3 t=cross(dFdy(p),N),s=cross(N,dFdx(p));
 vec3 T=t*a.x+s*b.x,B=t*a.y+s*b.y;
 float inv=inversesqrt(max(1.e-23,max(dot(T,T),dot(B,B))));
 vec4 m=textureGrad(uSurface,uv,a,b);
 bump=((m.r*2.-1.)*T+(m.g*2.-1.)*B)*inv;
 return m;
}
// Dielectric clear coat over a rough base. GGX distribution with Schlick
// Fresnel, visibility and energy removed from the base layer.
vec3 varnish(vec3 base,vec3 N,vec3 V,float sh,float rough,float coat,float ao){
 vec3 H=normalize(V+uSun);float nv=clamp(dot(N,V),.01,1.),nl=max(dot(N,uSun),0.),nh=max(dot(N,H),0.);
 float a=rough*rough,k=(rough+1.)*(rough+1.)*.125;
 float d=nh*nh*(a*a-1.)+1.,D=a*a/(3.141593*d*d);
 float G=1./(4.*mix(nv,1.,k)*mix(nl,1.,k));
 float F=.04+.96*pow(1.-clamp(dot(V,H),0.,1.),5.);
 float edge=(.04+.76*pow(1.-nv,5.))*(1.-rough*.62);
 vec3 sky=mix(uGndC,uSkyC,smoothstep(-.45,.65,reflect(-V,N).z));
 return base*(1.-coat*edge)+coat*(sky*ao*edge+uSunC*min(D*G*F*nl,1.75)*sh);
}`;
