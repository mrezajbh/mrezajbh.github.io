// A turning Earth, drawn by one small program on the graphics chip. The ground is NASA's Blue Marble (NASA Earth Observatory), the clouds are drawn. The light around the Earth has the colour that the window gives it.
const V="attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}";
const F=`precision highp float;varying vec2 v;uniform sampler2D map;uniform vec3 glow;uniform float spin,tilt,sky,px,on;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
 vec2 q=v*1.34;float r=length(q);const vec3 L=vec3(-.535,.42,.733);
 // the light outside of the ground
 float side=.45+.55*clamp(dot(q/max(r,.001),normalize(L.xy))*.5+.5,0.,1.),out1=exp(-(max(r,1.)-1.)*9.)*side*.95*smoothstep(1.34,1.12,r);
 vec4 c=vec4(glow*out1,out1*.55);
 if(r<1.+px){
  float z=sqrt(max(0.,1.-r*r));vec3 e=vec3(q,z);float ct=cos(tilt),st=sin(tilt);vec3 g=vec3(e.x,e.y*ct+e.z*st,e.z*ct-e.y*st);
  float lon=atan(g.x,g.z)+spin,lat=asin(clamp(g.y,-1.,1.));vec2 u=vec2(fract(lon/6.2831853+.5),.5-lat/3.1415927);
  vec3 day=texture2D(map,vec2(u.x,u.y*.498+.001)).rgb;float city=texture2D(map,vec2(u.x,.501+u.y*.498)).r;day*=day;
  float sea=smoothstep(.02,.16,day.b-day.r),d=dot(e,L),lit=smoothstep(-.12,.55,d);
  vec3 w=vec3(sin(lon+sky)*cos(lat),sin(lat),cos(lon+sky)*cos(lat));float warp=fbm(w*2.1);float cl=smoothstep(.50,.78,fbm(w*vec3(3.1,5.2,3.1)+warp*1.7))*.86;
  vec3 col=day*(1.25-.25*sea);float sp=pow(max(0.,dot(reflect(-L,e),vec3(0.,0.,1.))),26.)*sea;
  col=mix(col,vec3(.93,.95,.97),cl);col*=.035+1.15*lit;col+=vec3(.9,.95,1.)*sp*.42*(1.-cl);
  col+=vec3(1.,.72,.34)*city*(1.-smoothstep(-.1,.2,d))*1.1*(1.-cl*.8);
  float rim=pow(1.-z,2.6);col=mix(col,glow*(.25+.95*lit),clamp(rim*.92,0.,1.));
  float a=1.-smoothstep(1.-px,1.+px,r);c=mix(c,vec4(sqrt(col),1.),a);
 }
 gl_FragColor=c*on;
}`;
// returns null where the browser has no WebGL: the window then shows a still picture
export function globe(canvas,{src,calm=()=>false,spin=.17,tilt=.62}){
  const gl=canvas.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return null;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(P));return null}
  gl.useProgram(P);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,"p");gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  const u=Object.fromEntries(["map","glow","spin","tilt","sky","px","on"].map(k=>[k,gl.getUniformLocation(P,k)]));
  const now=[.6,.75,.9],goal=[.6,.75,.9];let ok=false,gone=false,frame=0,last=0,turn=spin,sky=0,hand=null,push=0,seen=true,shown=0;
  const T=gl.createTexture(),img=new Image;img.decoding="async";img.onload=()=>{if(gone)return;gl.bindTexture(gl.TEXTURE_2D,T);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);ok=true;shown=calm()?1:0;draw();go()};
  img.onerror=()=>{if(/avif$/.test(img.src))img.src=src+".webp"};img.src=src+".avif";
  function draw(){
    if(!ok||gone)return;const k=Math.min(devicePixelRatio||1,2),w=Math.max(2,Math.round(canvas.clientWidth*k)),h=Math.max(2,Math.round(canvas.clientHeight*k));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h);gl.uniform1i(u.map,0);gl.uniform3fv(u.glow,now);gl.uniform1f(u.spin,turn);gl.uniform1f(u.tilt,tilt);gl.uniform1f(u.sky,sky);gl.uniform1f(u.px,2.68/w);gl.uniform1f(u.on,shown);gl.drawArrays(gl.TRIANGLES,0,3);
  }
  // about 30 pictures a second are enough for a slow turn
  function tick(t){frame=0;if(gone||!seen||!canvas.isConnected)return;if(t-last>30){const s=Math.min(.1,(t-last)/1000||.03);last=t;if(!hand){turn+=(.05+push)*s;push*=.94**(s*60)}sky+=.012*s;shown=Math.min(1,shown+s*2.5);for(let i=0;i<3;i++)now[i]+=(goal[i]-now[i])*Math.min(1,s*7);draw()}go()}
  const go=()=>{if(!frame&&!gone&&seen&&ok&&!calm())frame=requestAnimationFrame(tick)};
  const see=new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting;last=performance.now();go()});see.observe(canvas);
  // a finger or the mouse turns the Earth
  canvas.addEventListener("pointerdown",e=>{hand=[e.pointerId,e.clientX,performance.now()];push=0;try{canvas.setPointerCapture(e.pointerId)}catch(x){}});
  canvas.addEventListener("pointermove",e=>{if(!hand||e.pointerId!==hand[0])return;const d=e.clientX-hand[1],t=performance.now();turn-=d/canvas.clientWidth*2.6;push=-d/canvas.clientWidth*2.6/Math.max(.016,(t-hand[2])/1000)*.6;hand[1]=e.clientX;hand[2]=t;if(calm())draw()});
  for(const k of["pointerup","pointercancel"])canvas.addEventListener(k,()=>{hand=null;push=Math.max(-3,Math.min(3,push))});
  return{tint(c){for(let i=0;i<3;i++)goal[i]=c[i];if(calm()){now.splice(0,3,...c);draw()}},draw,gone(){gone=true;see.disconnect();cancelAnimationFrame(frame);gl.getExtension("WEBGL_lose_context")?.loseContext()}};
}
