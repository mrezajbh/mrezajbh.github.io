var qu=0,Qc=1,Yu=2;var va=1,Ku=2,Pr=3,ws=0,Fn=1,vn=2,Vs=0,Ir=1,jc=2,th=3,eh=4,sl=5;var Hs=100,$u=101,Zu=102,Ju=103,Qu=104,ju=200,rl=201,tf=202,ef=203,nh=204,_a=205,nf=206,sf=207,rf=208,af=209,of=210,lf=211,cf=212,hf=213,uf=214,wo=0,Ao=1,To=2,wr=3,Eo=4,Ro=5,Co=6,Po=7,ih=0,ff=1,df=2,Ni=0,sh=1,rh=2,ah=3,oh=4,lh=5,ch=6,hh=7;var uh=300,Ws=301,Lr=302,al=303,ol=304,zs=1e3,Ri=1001,Io=1002,sn=1003,pf=1004;var ya=1005;var qe=1006,ll=1007;var oi=1008;var rn=1009,fh=1010,dh=1011,As=1012,cl=1013,Si=1014,jn=1015,bi=1016,hl=1017,ul=1018,Xs=1020,ph=35902,mh=35899,gh=1021,xh=1022,On=1023,Yi=1026,Zi=1027,Bn=1028,fl=1029,wi=1030,dl=1031;var pl=1033,Ma=33776,Sa=33777,ba=33778,wa=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,Ml=37496,Sl=37488,bl=37489,Aa=37490,wl=37491,Al=37808,Tl=37809,El=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Nl=37816,Dl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Gl=36495,Vl=36283,Hl=36284,Ta=36285,Wl=36286;var ea=2300,Lo=2301,So=2302,qc=2303,Yc=2400,Kc=2401,$c=2402;var mf=3200;var vh=0,gf=1,ti="",Zn="srgb",ks="srgb-linear",na="linear",Fe="srgb";var bo=7680;var xf=519,vf=512,_f=513,yf=514,Ea=515,Mf=516,Sf=517,_h=518,yh=519,Mh=35044,Nr=35048;var Di="300 es",si=2e3,ia=2001;function im(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=sa("canvas");return i.style.display="block",i}var yu={},Ar=null;function ra(...i){let t="THREE."+i.shift();Ar?Ar("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=wf(i);let t="THREE."+i.shift();if(Ar)Ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=wf(i);let t="THREE."+i.shift();if(Ar)Ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ta(...i){let t=i.join(" ");t in yu||(yu[t]=!0,ie(...i))}function Af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tf={[wo]:wo,[To]:Co,[Eo]:Eo,[wr]:Ro,[Ao]:Ao,[Co]:To,[Po]:Po,[Ro]:wr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,No=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function rm(i,t){return(i%t+t)%t}function Ac(i,t,e){return(1-e)*i+e*t}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(i,t){if(t.constructor===Float32Array)return i;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Cf(i,t){if(t.constructor===Float32Array)return i;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Th=class Th{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var ye=Th,Pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],g=n[s+3],c=r[a+0],x=r[a+1],y=r[a+2],_=r[a+3];if(g!==_||l!==c||h!==x||u!==y){let m=l*c+h*x+u*y+g*_;m<0&&(c=-c,x=-x,y=-y,_=-_,m=-m);let f=1-o;if(m<.9995){let M=Math.acos(m),L=Math.sin(M);f=Math.sin(f*M)/L,o=Math.sin(o*M)/L,l=l*f+c*o,h=h*f+x*o,u=u*f+y*o,g=g*f+_*o}else{l=l*f+c*o,h=h*f+x*o,u=u*f+y*o,g=g*f+_*o;let M=1/Math.sqrt(l*l+h*h+u*u+g*g);l*=M,h*=M,u*=M,g*=M}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],g=r[a],c=r[a+1],x=r[a+2],y=r[a+3];return t[e]=o*y+u*g+l*x-h*c,t[e+1]=l*y+u*c+h*g-o*x,t[e+2]=h*y+u*x+o*c-l*g,t[e+3]=u*y-o*g-l*c-h*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),g=o(r/2),c=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=c*u*g+h*x*y,this._y=h*x*g-c*u*y,this._z=h*u*y+c*x*g,this._w=h*u*g-c*x*y;break;case"YXZ":this._x=c*u*g+h*x*y,this._y=h*x*g-c*u*y,this._z=h*u*y-c*x*g,this._w=h*u*g+c*x*y;break;case"ZXY":this._x=c*u*g-h*x*y,this._y=h*x*g+c*u*y,this._z=h*u*y+c*x*g,this._w=h*u*g-c*x*y;break;case"ZYX":this._x=c*u*g-h*x*y,this._y=h*x*g+c*u*y,this._z=h*u*y-c*x*g,this._w=h*u*g+c*x*y;break;case"YZX":this._x=c*u*g+h*x*y,this._y=h*x*g+c*u*y,this._z=h*u*y-c*x*g,this._w=h*u*g-c*x*y;break;case"XZY":this._x=c*u*g-h*x*y,this._y=h*x*g-c*u*y,this._z=h*u*y+c*x*g,this._w=h*u*g+c*x*y;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],g=e[10],c=n+o+g;if(c>0){let x=.5/Math.sqrt(c+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-h)*x,this._z=(a-s)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+h)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(r-h)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-s)/x,this._x=(r+h)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eh=class Eh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*h+a*g-o*u,this.y=n+l*u+o*h-r*g,this.z=s+l*g+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eh.prototype.isVector3=!0;var it=Eh,Tc=new it,Mu=new Pi,Rh=class Rh{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],g=n[7],c=n[2],x=n[5],y=n[8],_=s[0],m=s[3],f=s[6],M=s[1],L=s[4],E=s[7],R=s[2],I=s[5],d=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*m+o*L+l*I,r[6]=a*f+o*E+l*d,r[1]=h*_+u*M+g*R,r[4]=h*m+u*L+g*I,r[7]=h*f+u*E+g*d,r[2]=c*_+x*M+y*R,r[5]=c*m+x*L+y*I,r[8]=c*f+x*E+y*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],g=u*a-o*h,c=o*l-u*r,x=h*r-a*l,y=e*g+n*c+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=g*_,t[1]=(s*h-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=c*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=x*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var he=Rh,Ec=new he,Su=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:na,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),i}var Ee=am();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=sa("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var lm=0,Cc=new it,Rn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=qe,a=oi,o=On,l=rn,h=i.DEFAULT_ANISOTROPY,u=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=qs(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=uh;Rn.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],g=l[8],c=l[1],x=l[5],y=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-c)<.01&&Math.abs(g-_)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(g+_)<.1&&Math.abs(y+m)<.1&&Math.abs(h+x+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(h+1)/2,E=(x+1)/2,R=(f+1)/2,I=(u+c)/4,d=(g+_)/4,p=(y+m)/4;return L>E&&L>R?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=I/n,r=d/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=I/s,r=p/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=d/r,s=p/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-y)*(m-y)+(g-_)*(g-_)+(c-u)*(c-u));return Math.abs(M)<.001&&(M=1),this.x=(m-y)/M,this.y=(g-_)/M,this.z=(c-u)/M,this.w=Math.acos((h+x+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var de=Ch,Uo=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},aa=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var il=class il{constructor(t,e,n,s,r,a,o,l,h,u,g,c,x,y,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,u,g,c,x,y,_,m)}set(t,e,n,s,r,a,o,l,h,u,g,c,x,y,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=u,f[10]=g,f[14]=c,f[3]=x,f[7]=y,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),a=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let c=a*u,x=a*g,y=o*u,_=o*g;e[0]=l*u,e[4]=-l*g,e[8]=h,e[1]=x+y*h,e[5]=c-_*h,e[9]=-o*l,e[2]=_-c*h,e[6]=y+x*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*u,x=l*g,y=h*u,_=h*g;e[0]=c+_*o,e[4]=y*o-x,e[8]=a*h,e[1]=a*g,e[5]=a*u,e[9]=-o,e[2]=x*o-y,e[6]=_+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*u,x=l*g,y=h*u,_=h*g;e[0]=c-_*o,e[4]=-a*g,e[8]=y+x*o,e[1]=x+y*o,e[5]=a*u,e[9]=_-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*u,x=a*g,y=o*u,_=o*g;e[0]=l*u,e[4]=y*h-x,e[8]=c*h+_,e[1]=l*g,e[5]=_*h+c,e[9]=x*h-y,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,x=a*h,y=o*l,_=o*h;e[0]=l*u,e[4]=_-c*g,e[8]=y*g+x,e[1]=g,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=x*g+y,e[10]=c-_*g}else if(t.order==="XZY"){let c=a*l,x=a*h,y=o*l,_=o*h;e[0]=l*u,e[4]=-g,e[8]=h*u,e[1]=c*g+_,e[5]=a*u,e[9]=x*g-y,e[2]=y*g-x,e[6]=o*u,e[10]=_*g+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),us.crossVectors(n,Kn),us.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),us.crossVectors(n,Kn)),us.normalize(),ja.crossVectors(Kn,us),s[0]=us.x,s[4]=ja.x,s[8]=Kn.x,s[1]=us.y,s[5]=ja.y,s[9]=Kn.y,s[2]=us.z,s[6]=ja.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],g=n[5],c=n[9],x=n[13],y=n[2],_=n[6],m=n[10],f=n[14],M=n[3],L=n[7],E=n[11],R=n[15],I=s[0],d=s[4],p=s[8],C=s[12],A=s[1],O=s[5],D=s[9],N=s[13],U=s[2],W=s[6],K=s[10],J=s[14],rt=s[3],$=s[7],j=s[11],H=s[15];return r[0]=a*I+o*A+l*U+h*rt,r[4]=a*d+o*O+l*W+h*$,r[8]=a*p+o*D+l*K+h*j,r[12]=a*C+o*N+l*J+h*H,r[1]=u*I+g*A+c*U+x*rt,r[5]=u*d+g*O+c*W+x*$,r[9]=u*p+g*D+c*K+x*j,r[13]=u*C+g*N+c*J+x*H,r[2]=y*I+_*A+m*U+f*rt,r[6]=y*d+_*O+m*W+f*$,r[10]=y*p+_*D+m*K+f*j,r[14]=y*C+_*N+m*J+f*H,r[3]=M*I+L*A+E*U+R*rt,r[7]=M*d+L*O+E*W+R*$,r[11]=M*p+L*D+E*K+R*j,r[15]=M*C+L*N+E*J+R*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],g=t[6],c=t[10],x=t[14],y=t[3],_=t[7],m=t[11],f=t[15],M=l*x-h*c,L=o*x-h*g,E=o*c-l*g,R=a*x-h*u,I=a*c-l*u,d=a*g-o*u;return e*(_*M-m*L+f*E)-n*(y*M-m*R+f*I)+s*(y*L-_*R+f*d)-r*(y*E-_*I+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],g=t[9],c=t[10],x=t[11],y=t[12],_=t[13],m=t[14],f=t[15],M=e*o-n*a,L=e*l-s*a,E=e*h-r*a,R=n*l-s*o,I=n*h-r*o,d=s*h-r*l,p=u*_-g*y,C=u*m-c*y,A=u*f-x*y,O=g*m-c*_,D=g*f-x*_,N=c*f-x*m,U=M*N-L*D+E*O+R*A-I*C+d*p;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return t[0]=(o*N-l*D+h*O)*W,t[1]=(s*D-n*N-r*O)*W,t[2]=(_*d-m*I+f*R)*W,t[3]=(c*I-g*d-x*R)*W,t[4]=(l*A-a*N-h*C)*W,t[5]=(e*N-s*A+r*C)*W,t[6]=(m*E-y*d-f*L)*W,t[7]=(u*d-c*E+x*L)*W,t[8]=(a*D-o*A+h*p)*W,t[9]=(n*A-e*D-r*p)*W,t[10]=(y*I-_*E+f*M)*W,t[11]=(g*E-u*I-x*M)*W,t[12]=(o*C-a*O-l*p)*W,t[13]=(e*O-n*C+s*p)*W,t[14]=(_*L-y*R-m*M)*W,t[15]=(u*R-g*L+c*M)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,g=o+o,c=r*h,x=r*u,y=r*g,_=a*u,m=a*g,f=o*g,M=l*h,L=l*u,E=l*g,R=n.x,I=n.y,d=n.z;return s[0]=(1-(_+f))*R,s[1]=(x+E)*R,s[2]=(y-L)*R,s[3]=0,s[4]=(x-E)*I,s[5]=(1-(c+f))*I,s[6]=(m+M)*I,s[7]=0,s[8]=(y+L)*d,s[9]=(m-M)*d,s[10]=(1-(c+_))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),l=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let h=1/a,u=1/o,g=1/l;return mi.elements[0]*=h,mi.elements[1]*=h,mi.elements[2]*=h,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=g,mi.elements[9]*=g,mi.elements[10]*=g,e.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=si,l=!1){let h=this.elements,u=2*r/(e-t),g=2*r/(n-s),c=(e+t)/(e-t),x=(n+s)/(n-s),y,_;if(l)y=r/(a-r),_=a*r/(a-r);else if(o===si)y=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ia)y=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=g,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si,l=!1){let h=this.elements,u=2/(e-t),g=2/(n-s),c=-(e+t)/(e-t),x=-(n+s)/(n-s),y,_;if(l)y=1/(a-r),_=a/(a-r);else if(o===si)y=-2/(a-r),_=-(a+r)/(a-r);else if(o===ia)y=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=g,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=y,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};il.prototype.isMatrix4=!0;var Oe=il,ur=new it,mi=new Oe,cm=new it(0,0,0),hm=new it(1,1,1),us=new it,ja=new it,Kn=new it,wu=new Oe,Au=new Pi,xs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],g=s[2],c=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(c,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,Tu=new it,fr=new Pi,Gi=new Oe,to=new it,$r=new it,fm=new it,dm=new Pi,Eu=new it(1,0,0),Ru=new it(0,1,0),Cu=new it(0,0,1),Pu={type:"added"},pm={type:"removed"},dr={type:"childadded",child:null},Pc={type:"childremoved",child:null},Jn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new xs,n=new Pi,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new he}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt($r,to,this.up):Gi.lookAt(to,$r,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Gi),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),dr.child=t,this.dispatchEvent(dr),dr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let g=l[h];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),g=a(t.shapes),c=a(t.skeletons),x=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),c.length>0&&(n.skeletons=c),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jn.DEFAULT_UP=new it(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bs=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(h,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],c=u.position.distanceTo(g.position),x=.02,y=.005;h.inputState.pinching&&c>x+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=x-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=rm(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Zn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return Ee.workingToColorSpace(En.copy(this),t),Math.round(Ce(En.r*255,0,255))*65536+Math.round(Ce(En.g*255,0,255))*256+Math.round(Ce(En.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let g=a-o;switch(h=u<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Zn){Ee.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(eo);let n=Ac(fs.h,eo.h,e),s=Ac(fs.s,eo.s,e),r=Ac(fs.l,eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ie;Ie.NAMES=Pf;var _i=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new it,Vi=new it,Lc=new it,Hi=new it,pr=new it,mr=new it,Iu=new it,Nc=new it,Dc=new it,Uc=new it,Fc=new de,Oc=new de,Bc=new de,gs=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),Vi.subVectors(n,e),Lc.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(Vi),l=gi.dot(Lc),h=Vi.dot(Vi),u=Vi.dot(Lc),g=a*h-o*o;if(g===0)return r.set(0,0,0),null;let c=1/g,x=(h*l-o*u)*c,y=(a*u-o*l)*c;return r.set(1-x-y,y,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),Vi.subVectors(t,e),gi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),gi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,n),mr.subVectors(r,n),Nc.subVectors(t,n);let l=pr.dot(Nc),h=mr.dot(Nc);if(l<=0&&h<=0)return e.copy(n);Dc.subVectors(t,s);let u=pr.dot(Dc),g=mr.dot(Dc);if(u>=0&&g<=u)return e.copy(s);let c=l*g-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(pr,a);Uc.subVectors(t,r);let x=pr.dot(Uc),y=mr.dot(Uc);if(y>=0&&x<=y)return e.copy(r);let _=x*h-l*y;if(_<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(mr,o);let m=u*y-x*g;if(m<=0&&g-u>=0&&x-y>=0)return Iu.subVectors(r,s),o=(g-u)/(g-u+(x-y)),e.copy(s).addScaledVector(Iu,o);let f=1/(m+_+c);return a=_*f,o=c*f,e.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vs=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),io.subVectors(this.max,Zr),gr.subVectors(t.a,Zr),xr.subVectors(t.b,Zr),vr.subVectors(t.c,Zr),ds.subVectors(xr,gr),ps.subVectors(vr,xr),Ds.subVectors(gr,vr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ds.z,Ds.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ds.z,0,-Ds.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ds.y,Ds.x,0];return!zc(e,gr,xr,vr,io)||(e=[1,0,0,0,1,0,0,0,1],!zc(e,gr,xr,vr,io))?!1:(so.crossVectors(ds,ps),e=[so.x,so.y,so.z],zc(e,gr,xr,vr,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new it,new it,new it,new it,new it,new it,new it,new it],xi=new it,no=new vs,gr=new it,xr=new it,vr=new it,ds=new it,ps=new it,Ds=new it,Zr=new it,io=new it,so=new it,Us=new it;function zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),h=e.dot(Us),u=n.dot(Us);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var fn=new it,ro=new ye,gm=0,we=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cf(t,this.array)}};var la=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ca=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wn=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new vs,Jr=new it,kc=new it,Ki=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(kc)),this.expandByPoint(Jr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,ii=new Oe,Gc=new Jn,_r=new it,$n=new vs,Qr=new vs,Sn=new it,ln=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors($n.min,Qr.min),$n.expandByPoint(Sn),Sn.addVectors($n.max,Qr.max),$n.expandByPoint(Sn)):($n.expandByPoint(Qr.min),$n.expandByPoint(Qr.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Sn.fromBufferAttribute(o,h),l&&(_r.fromBufferAttribute(t,h),Sn.add(_r)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new it,l[C]=new it;let u=new it,g=new it,c=new it,x=new ye,y=new ye,_=new ye,m=new it,f=new it;function M(C,A,O){h[C]=h[A]=h[O]=1,u.fromBufferAttribute(n,C),g.fromBufferAttribute(n,A),c.fromBufferAttribute(n,O),x.fromBufferAttribute(r,C),y.fromBufferAttribute(r,A),_.fromBufferAttribute(r,O),g.sub(u),c.sub(u),y.sub(x),_.sub(x);let D=1/(y.x*_.y-_.x*y.y);isFinite(D)&&(m.copy(g).multiplyScalar(_.y).addScaledVector(c,-y.y).multiplyScalar(D),f.copy(c).multiplyScalar(y.x).addScaledVector(g,-_.x).multiplyScalar(D),o[C].add(m),o[A].add(m),o[O].add(m),l[C].add(f),l[A].add(f),l[O].add(f))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let C=0,A=L.length;C<A;++C){let O=L[C],D=O.start,N=O.count;for(let U=D,W=D+N;U<W;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new it,R=new it,I=new it,d=new it;function p(C){I.fromBufferAttribute(s,C),d.copy(I);let A=o[C];E.copy(A),E.sub(I.multiplyScalar(I.dot(A))).normalize(),R.crossVectors(d,A);let D=R.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,D)}for(let C=0,A=n.count;C<A;++C)h[C]&&p(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,x=n.count;c<x;c++)n.setXYZ(c,0,0,0);let s=new it,r=new it,a=new it,o=new it,l=new it,h=new it,u=new it,g=new it;if(t)for(let c=0,x=t.count;c<x;c+=3){let y=t.getX(c+0),_=t.getX(c+1),m=t.getX(c+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(u),l.add(u),h.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,x=e.count;c<x;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(c+0,u.x,u.y,u.z),n.setXYZ(c+1,u.x,u.y,u.z),n.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,g=o.normalized,c=new h.constructor(l.length*u),x=0,y=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?x=l[_]*o.data.stride+o.offset:x=l[_]*u;for(let f=0;f<u;f++)c[y++]=h[x++]}return new we(c,u,g)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,g=h.length;u<g;u++){let c=h[u],x=t(c,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let g=0,c=h.length;g<c;g++){let x=h[g];u.push(x.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],g=r[h];for(let c=0,x=g.length;c<x;c++)u.push(g[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let g=a[h];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new it,ri=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Xl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cf(t,this.data.array)}},Vc=new it,_m=new it,ym=new he,vi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,_s=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Ir,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=_a,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new it,Hc=new it,ao=new it,oo=new it,ha=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hc.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(Hc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),h=oo.lengthSq(),u=Math.abs(1-a*a),g,c,x,y;if(u>0)if(g=a*l-o,c=a*o-l,y=r*u,g>=0)if(c>=-y)if(c<=y){let _=1/u;g*=_,c*=_,x=g*(g+a*c+2*o)+c*(a*g+c+2*l)+h}else c=r,g=Math.max(0,-(a*c+o)),x=-g*g+c*(c+2*l)+h;else c=-r,g=Math.max(0,-(a*c+o)),x=-g*g+c*(c+2*l)+h;else c<=-y?(g=Math.max(0,-(-a*r+o)),c=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+c*(c+2*l)+h):c<=y?(g=0,c=Math.min(Math.max(-r,-l),r),x=c*(c+2*l)+h):(g=Math.max(0,-(a*r+o)),c=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+c*(c+2*l)+h);else c=a>0?-r:r,g=Math.max(0,-(a*c+o)),x=-g*g+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Hc).addScaledVector(ao,c),x}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),u>=0?(r=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-c.z)*g,l=(t.max.z-c.z)*g):(o=(t.max.z-c.z)*g,l=(t.min.z-c.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,g=t.x-a.x,c=t.y-a.y,x=t.z-a.z,y=e.x-a.x,_=e.y-a.y,m=e.z-a.z,f=n.x-a.x,M=n.y-a.y,L=n.z-a.z,E=Math.abs(l),R=Math.abs(h),I=Math.abs(u),d,p,C,A,O,D,N,U,W,K,J,rt;if(E>=R&&E>=I?(C=l,D=g,W=y,rt=f,l>=0?(d=h,p=u,A=c,O=x,N=_,U=m,K=M,J=L):(d=u,p=h,A=x,O=c,N=m,U=_,K=L,J=M)):R>=I?(C=h,D=c,W=_,rt=M,h>=0?(d=u,p=l,A=x,O=g,N=m,U=y,K=L,J=f):(d=l,p=u,A=g,O=x,N=y,U=m,K=f,J=L)):(C=u,D=x,W=m,rt=L,u>=0?(d=l,p=h,A=g,O=c,N=y,U=_,K=f,J=M):(d=h,p=l,A=c,O=g,N=_,U=y,K=M,J=f)),C===0)return null;let $=d/C,j=p/C,H=1/C,lt=A-$*D,dt=O-j*D,nt=N-$*W,vt=U-j*W,Rt=K-$*rt,_t=J-j*rt,yt=Rt*vt-_t*nt,Ft=lt*_t-dt*Rt,Me=nt*dt-vt*lt;if(s){if(yt<0||Ft<0||Me<0)return null}else if((yt<0||Ft<0||Me<0)&&(yt>0||Ft>0||Me>0))return null;let $t=yt+Ft+Me;if($t===0)return null;let Le=H*(yt*D+Ft*W+Me*rt);return($t>0?Le<0:Le>0)?null:this.at(Le/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oo=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nu=new Oe,Fs=new ha,lo=new Ki,Du=new it,co=new it,ho=new it,uo=new it,Wc=new it,fo=new it,Uu=new it,po=new it,dn=class extends Jn{constructor(t=new ln,e=new Oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],g=r[l];u!==0&&(Wc.fromBufferAttribute(g,t),a?fo.addScaledVector(Wc,u):fo.addScaledVector(Wc.sub(e),u))}e.add(fo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(lo.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(lo,Du)===null||Fs.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,c=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=c.length;y<_;y++){let m=c[y],f=a[m.materialIndex],M=Math.max(m.start,x.start),L=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let E=M,R=L;E<R;E+=3){let I=o.getX(E),d=o.getX(E+1),p=o.getX(E+2);s=mo(this,f,t,n,h,u,g,I,d,p),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),_=Math.min(o.count,x.start+x.count);for(let m=y,f=_;m<f;m+=3){let M=o.getX(m),L=o.getX(m+1),E=o.getX(m+2);s=mo(this,a,t,n,h,u,g,M,L,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,_=c.length;y<_;y++){let m=c[y],f=a[m.materialIndex],M=Math.max(m.start,x.start),L=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let E=M,R=L;E<R;E+=3){let I=E,d=E+1,p=E+2;s=mo(this,f,t,n,h,u,g,I,d,p),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),_=Math.min(l.count,x.start+x.count);for(let m=y,f=_;m<f;m+=3){let M=m,L=m+1,E=m+2;s=mo(this,a,t,n,h,u,g,M,L,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sm(i,t,e,n,s,r,a,o){let l;if(t.side===Fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ws,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(po);return h<e.near||h>e.far?null:{distance:h,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,co),i.getVertexPosition(l,ho),i.getVertexPosition(h,uo);let u=Sm(i,t,e,n,co,ho,uo,Uu);if(u){let g=new it;gs.getBarycoord(Uu,co,ho,uo,g),s&&(u.uv=gs.getInterpolatedAttribute(s,o,l,h,g,new ye)),r&&(u.uv1=gs.getInterpolatedAttribute(r,o,l,h,g,new ye)),a&&(u.normal=gs.getInterpolatedAttribute(a,o,l,h,g,new it),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new it,materialIndex:0};gs.getNormal(co,ho,uo,c.normal),u.face=c,u.barycoord=g}return u}var ai=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=sn,u=sn,g,c){super(null,a,o,l,h,u,s,r,g,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Os=new Ki,bm=new ye(.5,.5),go=new it,Gs=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],g=r[5],c=r[6],x=r[7],y=r[8],_=r[9],m=r[10],f=r[11],M=r[12],L=r[13],E=r[14],R=r[15];if(s[0].setComponents(h-a,x-u,f-y,R-M).normalize(),s[1].setComponents(h+a,x+u,f+y,R+M).normalize(),s[2].setComponents(h+o,x+g,f+_,R+L).normalize(),s[3].setComponents(h-o,x-g,f-_,R-L).normalize(),n)s[4].setComponents(l,c,m,E).normalize(),s[5].setComponents(h-l,x-c,f-m,R-E).normalize();else if(s[4].setComponents(h-l,x-c,f-m,R-E).normalize(),e===si)s[5].setComponents(h+l,x+c,f+m,R+E).normalize();else if(e===ia)s[5].setComponents(l,c,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=bm.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new Oe,Bo=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gs),n[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zo=class extends _s{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new it,Go=new it,Ou=new Oe,jr=new ha,xo=new Ki,Xc=new it,Bu=new it,Vo=class extends Jn{constructor(t=new ln,e=new zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ko.fromBufferAttribute(e,s-1),Go.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Go);t.setAttribute("lineDistance",new Wn(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;Ou.copy(s).invert(),jr.copy(t.ray).applyMatrix4(Ou);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=n.index,c=n.attributes.position;if(u!==null){let x=Math.max(0,a.start),y=Math.min(u.count,a.start+a.count);for(let _=x,m=y-1;_<m;_+=h){let f=u.getX(_),M=u.getX(_+1),L=vo(this,t,jr,l,f,M,_);L&&e.push(L)}if(this.isLineLoop){let _=u.getX(y-1),m=u.getX(x),f=vo(this,t,jr,l,_,m,y-1);f&&e.push(f)}}else{let x=Math.max(0,a.start),y=Math.min(c.count,a.start+a.count);for(let _=x,m=y-1;_<m;_+=h){let f=vo(this,t,jr,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){let _=vo(this,t,jr,l,y-1,x,y-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ko.fromBufferAttribute(o,s),Go.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Go,Xc,Bu)>n)return;Xc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Xc);if(!(h<t.near||h>t.far))return{distance:h,point:Bu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zu=new it,ku=new it,ua=class extends Vo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zu.fromBufferAttribute(e,s),ku.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zu.distanceTo(ku);t.setAttribute("lineDistance",new Wn(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fa=class extends Rn{constructor(t=[],e=Ws,n,s,r,a,o,l,h,u){super(t,e,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var yi=class extends Rn{constructor(t,e,n=Si,s,r,a,o=sn,l=sn,h,u=Yi,g=1){if(u!==Yi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:g};super(c,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends yi{constructor(t,e=Si,n=Ws,s,r,a=sn,o=sn,l,h=Yi){let u={width:t,height:t,depth:1},g=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rr=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],g=[],c=0,x=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wn(h,3)),this.setAttribute("normal",new Wn(u,3)),this.setAttribute("uv",new Wn(g,2));function y(_,m,f,M,L,E,R,I,d,p,C){let A=E/d,O=R/p,D=E/2,N=R/2,U=I/2,W=d+1,K=p+1,J=0,rt=0,$=new it;for(let j=0;j<K;j++){let H=j*O-N;for(let lt=0;lt<W;lt++){let dt=lt*A-D;$[_]=dt*M,$[m]=H*L,$[f]=U,h.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[f]=I>0?1:-1,u.push($.x,$.y,$.z),g.push(lt/d),g.push(1-j/p),J+=1}}for(let j=0;j<p;j++)for(let H=0;H<d;H++){let lt=c+H+W*j,dt=c+H+W*(j+1),nt=c+(H+1)+W*(j+1),vt=c+(H+1)+W*j;l.push(lt,dt,vt),l.push(dt,nt,vt),rt+=6}o.addGroup(x,rt,C),x+=rt,c+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ma=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,g=t/o,c=e/l,x=[],y=[],_=[],m=[];for(let f=0;f<u;f++){let M=f*c-a;for(let L=0;L<h;L++){let E=L*g-r;y.push(E,-M,0),_.push(0,0,1),m.push(L/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let L=M+h*f,E=M+h*(f+1),R=M+1+h*(f+1),I=M+1+h*f;x.push(L,E,I),x.push(E,R,I)}this.setIndex(x),this.setAttribute("position",new Wn(y,3)),this.setAttribute("normal",new Wn(_,3)),this.setAttribute("uv",new Wn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var If={clone:Ys,merge:Cn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new it().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mi=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ho=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,o=2*e-n;break;case $c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,l=2*n-e;break;case $c:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,g=this._offsetNext,c=this._weightPrev,x=this._weightNext,y=(n-e)/(s-e),_=y*y,m=_*y,f=-c*m+2*c*_-c*y,M=(1+c)*m+(-1.5-2*c)*_+(-.5+c)*y+1,L=(-1-x)*m+(1.5+x)*_+.5*y,E=x*m-x*_;for(let R=0;R!==o;++R)r[R]=f*a[u+R]+M*a[h+R]+L*a[l+R]+E*a[g+R];return r}},qo=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),g=1-u;for(let c=0;c!==o;++c)r[c]=a[h+c]*g+a[l+c]*u;return r}},Yo=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends Ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let y=(n-e)/(s-e),_=1-y;for(let m=0;m!==o;++m)r[m]=a[h+m]*_+a[l+m]*y;return r}let c=o*2,x=t-1;for(let y=0;y!==o;++y){let _=a[h+y],m=a[l+y],f=x*c+y*2,M=g[f],L=g[f+1],E=t*c+y*2,R=u[E],I=u[E+1],d=Rm(n,e,M,R,s);r[y]=Lf(d,_,L,I,m)}return r}};function Lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Em(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&sm(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){oe("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let g=o*n,c=g-n,x=g+n;for(let y=0;y!==n;++y){let _=e[g+y];if(_!==e[c+y]||_!==e[x+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,c=a*n;for(let x=0;x!==n;++x)e[c+x]=e[g+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Lo;var Ss=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ea;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var Zo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)Pi.slerpFlat(r,0,a,h-o,a,h,l);return r}},ga=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Qn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ea;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="vector";var jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return h.push(u,g),this},this.removeHandler=function(u){let g=h.indexOf(u);return g!==-1&&h.splice(g,2),this},this.getHandler=function(u){for(let g=0,c=h.length;g<c;g+=2){let x=h[g],y=h[g+1];if(x.global&&(x.lastIndex=0),x.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new jo,tl=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=new it,Mo=new Pi,Ei=new it,xa=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,Mo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yo,Mo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new it,Wu=new ye,Xu=new ye,Un=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var el=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var $i=class extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mr=-90,Sr=1,Cr=class extends Jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new Un(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new Un(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new Un(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new Un(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let h=new Un(Mr,Sr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,g=t.getRenderTarget(),c=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(g,c,x),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},nl=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",Cm=new RegExp("["+bh+"]","g"),wh="[^"+bh+"]",Pm="[^"+bh.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",wh),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),Um=new RegExp("^"+Im+Lm+Nm+Dm+"$"),Fm=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Zc;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Ph=class Ph{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ph.prototype.isMatrix2=!0;var Jc=Ph;function Ah(i,t,e,n){let s=Om(n);switch(e){case gh:return i*t;case Bn:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case wi:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case yl:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Aa:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case kl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ta:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Om(i){switch(i){case rn:case fh:return{byteLength:1,components:1};case As:case dh:case bi:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Si:case cl:case jn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ed(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zm(i){let t=new WeakMap;function e(o,l){let h=o.array,u=o.usage,g=h.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,h,u),o.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,h){let u=l.array,g=l.updateRanges;if(i.bindBuffer(h,o),g.length===0)i.bufferSubData(h,0,u);else{g.sort((x,y)=>x.start-y.start);let c=0;for(let x=1;x<g.length;x++){let y=g[c],_=g[x];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++c,g[c]=_)}g.length=c+1;for(let x=0,y=g.length;x<y;x++){let _=g[x];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,t0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,I0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ex=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ax=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ox=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Km,batching_vertex:$m,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Qm,iridescence_fragment:jm,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:f0,emissivemap_fragment:d0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:v0,envmap_pars_fragment:_0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:b0,fog_fragment:w0,fog_pars_fragment:A0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:E0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:N0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:k0,lightprobes_pars_fragment:G0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:K0,map_particle_pars_fragment:$0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:Q0,morphcolor_vertex:j0,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:wg,skinbase_vertex:Ag,skinning_pars_vertex:Tg,skinning_vertex:Eg,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Lg,transmission_fragment:Ng,transmission_pars_fragment:Dg,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:kg,backgroundCube_vert:Gg,backgroundCube_frag:Vg,cube_vert:Hg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Kg,equirect_vert:$g,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:vx},Gt={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Fi={basic:{uniforms:Cn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Cn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Cn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Cn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Cn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Cn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Cn([Gt.points,Gt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Cn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Cn([Gt.common,Gt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Cn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Cn([Gt.sprite,Gt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Cn([Gt.common,Gt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Cn([Gt.lights,Gt.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Fi.physical={uniforms:Cn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var ql={r:0,b:0,g:0},_x=new Oe,nd=new he;nd.set(-1,0,0,0,1,0,0,0,1);function yx(i,t,e,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,h,u=null,g=0,c=null;function x(M){let L=M.isScene===!0?M.background:null;if(L&&L.isTexture){let E=M.backgroundBlurriness>0;L=t.get(L,E)}return L}function y(M){let L=!1,E=x(M);E===null?m(a,o):E&&E.isColor&&(m(E,1),L=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,L){let E=x(L);E&&E.isCubeTexture?(h===void 0&&(h=new dn(new Rr(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Ys(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,I,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=E,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(L.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(nd),h.material.toneMapped=Ee.getTransfer(E.colorSpace)!==Fe,(u!==E||g!==E.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,g=E.version,c=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new dn(new ma(2,2),new Li({name:"BackgroundMaterial",uniforms:Ys(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(E.colorSpace)!==Fe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||g!==E.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,g=E.version,c=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,L){M.getRGB(ql,Sh(i)),e.buffers.color.setClear(ql.r,ql.g,ql.b,L,r)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,L=1){a.set(M),o=L,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:y,addToRenderList:_,dispose:f}}function Mx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(O,D,N,U,W){let K=!1,J=g(O,U,N,D);r!==J&&(r=J,h(r.object)),K=x(O,U,N,W),K&&y(O,U,N,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(O,D,N,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function h(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function g(O,D,N,U){let W=U.wireframe===!0,K=n[D.id];K===void 0&&(K={},n[D.id]=K);let J=O.isInstancedMesh===!0?O.id:0,rt=K[J];rt===void 0&&(rt={},K[J]=rt);let $=rt[N.id];$===void 0&&($={},rt[N.id]=$);let j=$[W];return j===void 0&&(j=c(l()),$[W]=j),j}function c(O){let D=[],N=[],U=[];for(let W=0;W<e;W++)D[W]=0,N[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:U,object:O,attributes:{},index:null}}function x(O,D,N,U){let W=r.attributes,K=D.attributes,J=0,rt=N.getAttributes();for(let $ in rt)if(rt[$].location>=0){let H=W[$],lt=K[$];if(lt===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor)),H===void 0||H.attribute!==lt||lt&&H.data!==lt.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function y(O,D,N,U){let W={},K=D.attributes,J=0,rt=N.getAttributes();for(let $ in rt)if(rt[$].location>=0){let H=K[$];H===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(H=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(H=O.instanceColor));let lt={};lt.attribute=H,H&&H.data&&(lt.data=H.data),W[$]=lt,J++}r.attributes=W,r.attributesNum=J,r.index=U}function _(){let O=r.newAttributes;for(let D=0,N=O.length;D<N;D++)O[D]=0}function m(O){f(O,0)}function f(O,D){let N=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;N[O]=1,U[O]===0&&(i.enableVertexAttribArray(O),U[O]=1),W[O]!==D&&(i.vertexAttribDivisor(O,D),W[O]=D)}function M(){let O=r.newAttributes,D=r.enabledAttributes;for(let N=0,U=D.length;N<U;N++)D[N]!==O[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function L(O,D,N,U,W,K,J){J===!0?i.vertexAttribIPointer(O,D,N,W,K):i.vertexAttribPointer(O,D,N,U,W,K)}function E(O,D,N,U){_();let W=U.attributes,K=N.getAttributes(),J=D.defaultAttributeValues;for(let rt in K){let $=K[rt];if($.location>=0){let j=W[rt];if(j===void 0&&(rt==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),rt==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),j!==void 0){let H=j.normalized,lt=j.itemSize,dt=t.get(j);if(dt===void 0)continue;let nt=dt.buffer,vt=dt.type,Rt=dt.bytesPerElement,_t=vt===i.INT||vt===i.UNSIGNED_INT||j.gpuType===cl;if(j.isInterleavedBufferAttribute){let yt=j.data,Ft=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Me=j.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let $t=0;$t<$.locationSize;$t++)f($.location+$t,yt.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let $t=0;$t<$.locationSize;$t++)m($.location+$t);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let $t=0;$t<$.locationSize;$t++)L($.location+$t,lt/$.locationSize,vt,H,Ft*Rt,(Me+lt/$.locationSize*$t)*Rt,_t)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<$.locationSize;yt++)f($.location+yt,j.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<$.locationSize;yt++)m($.location+yt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let yt=0;yt<$.locationSize;yt++)L($.location+yt,lt/$.locationSize,vt,H,lt*Rt,lt/$.locationSize*yt*Rt,_t)}}else if(J!==void 0){let H=J[rt];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv($.location,H);break;case 3:i.vertexAttrib3fv($.location,H);break;case 4:i.vertexAttrib4fv($.location,H);break;default:i.vertexAttrib1fv($.location,H)}}}}M()}function R(){C();for(let O in n){let D=n[O];for(let N in D){let U=D[N];for(let W in U){let K=U[W];for(let J in K)u(K[J].object),delete K[J];delete U[W]}}delete n[O]}}function I(O){if(n[O.id]===void 0)return;let D=n[O.id];for(let N in D){let U=D[N];for(let W in U){let K=U[W];for(let J in K)u(K[J].object),delete K[J];delete U[W]}}delete n[O.id]}function d(O){for(let D in n){let N=n[D];for(let U in N){let W=N[U];if(W[O.id]===void 0)continue;let K=W[O.id];for(let J in K)u(K[J].object),delete K[J];delete W[O.id]}}}function p(O){for(let D in n){let N=n[D],U=O.isInstancedMesh===!0?O.id:0,W=N[U];if(W!==void 0){for(let K in W){let J=W[K];for(let rt in J)u(J[rt].object),delete J[rt];delete W[K]}delete N[U],Object.keys(N).length===0&&delete n[D]}}}function C(){A(),a=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfObject:p,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Sx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let c=0;for(let x=0;x<u;x++)c+=h[x];e.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==On&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let p=d===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==rn&&d!==jn&&!p&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(ie("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:L,maxFragmentUniforms:E,maxSamples:R,samples:I}}function wx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vi,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,c){let x=g.length!==0||c||n!==0||s;return s=c,n=g.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,c){e=u(g,c,0)},this.setState=function(g,c,x){let y=g.clippingPlanes,_=g.clipIntersection,m=g.clipShadows,f=i.get(g);if(!s||y===null||y.length===0||r&&!m)r?u(null):h();else{let M=r?0:n,L=M*4,E=f.clippingState||null;l.value=E,E=u(y,c,L,x);for(let R=0;R!==L;++R)E[R]=e[R];f.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(g,c,x,y){let _=g!==null?g.length:0,m=null;if(_!==0){if(m=l.value,y!==!0||m===null){let f=x+_*4,M=c.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let L=0,E=x;L!==_;++L,E+=4)a.copy(g[L]).applyMatrix4(M,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Pa=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Rr(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Vs});r.uniforms.tEquirect.value=e;let a=new dn(s,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=qe),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Df=256,Ax=3,Tx=20,id=256,sd=16,Ex=3,Rx=new it,Cx=new Ie,Kl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new dn(new Rr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rx}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,c=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Cx));let m=new Cr(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=g,l.autoClearColor=c,l.autoClearDepth=x,l.autoClearStencil=y,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Df,Ef(t))}_fromTexture(t,e){t.mapping===Ws||t.mapping===Lr?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Uf(t,!1,!1),n=Math.log2(t)-Ax;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ws||t.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Px(),this._integrationMaterial=Ix());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ex)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Uf(i,t,e){return new Pa(i,{minFilter:oi,generateMipmaps:t,type:bi,colorSpace:ks,depthBuffer:e})}function Ia(i,t,e){return new Li({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Fn,blending:Vs,depthTest:!1,depthWrite:!1})}function Px(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ix(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lx(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ff(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Of(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,x=!1){return c==null?null:x?a(c):r(c)}function r(c){if(c&&c.isTexture){let x=c.mapping;if(x===al||x===ol)if(t.has(c)){let y=t.get(c).texture;return o(y,c.mapping)}else{let y=c.image;if(y&&y.height>0){let _=new Pa(y.height);return _.fromEquirectangularTexture(i,c),t.set(c,_),c.addEventListener("dispose",h),o(_.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let x=c.mapping,y=x===al||x===ol,_=x===Ws||x===Lr;if(y||_){let m=e.get(c),f=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new Kl(i)),m=y?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let M=c.image;return y&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Kl(i)),m=y?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function o(c,x){return x===al?c.mapping=Ws:x===ol&&(c.mapping=Lr),c}function l(c){let x=0,y=6;for(let _=0;_<y;_++)c[_]!==void 0&&x++;return x===y}function h(c){let x=c.target;x.removeEventListener("dispose",h);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function u(c){let x=c.target;x.removeEventListener("dispose",u);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ta("WebGLRenderer: "+n+" extension not supported."),s}}}function Ux(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let m in y.attributes)t.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let _=r.get(y);_&&(t.remove(_),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function h(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(y){let _=y.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function g(y){let _=y.index,m=y.attributes.position,f=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,L=m.count>=65535?ca:la,E=new L(Math.ceil(M/3)*6,1),R=E.array;if(_!==null){let d=_.array;f=_.version;for(let p=0,C=0;p<M;p+=3){let A=d[p+0],O=d[p+1],D=d[p+2];R[C++]=A,R[C++]=O,R[C++]=O,R[C++]=D,R[C++]=D,R[C++]=A}}else{f=m.version;for(let d=0,p=0;d<M;d+=3){let C=d+0,A=d+1,O=d+2;R[p++]=C,R[p++]=A,R[p++]=A,R[p++]=O,R[p++]=O,R[p++]=C}}E.version=f;let I=r.get(y);I&&t.remove(I),r.set(y,E)}function c(y){let _=r.get(y);if(_){let m=y.index;m!==null&&_.version<m.version&&g(y)}else g(y);return r.get(y)}function x(){for(let y in s){let _=s[y].deref();_!==void 0&&l(_)}}return{get:h,update:u,getWireframeAttribute:c,dispose:x}}function Fx(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,c){i.drawElements(n,c,r,g*a),e.update(c,n,1)}function h(g,c,x){x!==0&&(i.drawElementsInstanced(n,c,r,g*a,x),e.update(c,n,x))}function u(g,c,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,g,0,x);let _=0;for(let m=0;m<x;m++)_+=c[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Ox(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bx(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,c=n.get(o);if(c===void 0||c.count!==g){let C=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",C)};c!==void 0&&c.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],L=0;x===!0&&(L=1),y===!0&&(L=2),_===!0&&(L=3);let E=o.attributes.position.count*L,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let I=new Float32Array(E*R*4*g),d=new aa(I,E,R,g);d.type=jn,d.needsUpdate=!0;let p=L*4;for(let A=0;A<g;A++){let O=m[A],D=f[A],N=M[A],U=E*R*4*A;for(let W=0;W<O.count;W++){let K=W*p;x===!0&&(s.fromBufferAttribute(O,W),I[U+K+0]=s.x,I[U+K+1]=s.y,I[U+K+2]=s.z,I[U+K+3]=0),y===!0&&(s.fromBufferAttribute(D,W),I[U+K+4]=s.x,I[U+K+5]=s.y,I[U+K+6]=s.z,I[U+K+7]=0),_===!0&&(s.fromBufferAttribute(N,W),I[U+K+8]=s.x,I[U+K+9]=s.y,I[U+K+10]=s.z,I[U+K+11]=N.itemSize===4?s.w:1)}}c={count:g,texture:d,size:new ye(E,R)},n.set(o,c),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let _=0;_<h.length;_++)x+=h[_];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function zx(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,g=h.geometry,c=t.get(h,g);if(r.get(c)!==u&&(t.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return c}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var kx={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[oh]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[hh]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function Gx(i,t,e,n,s,r){let a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new ln;u.setAttribute("position",new Wn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wn([0,2,0,0,2,0],2));let g=new Mi({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new dn(u,g),x=new el(-1,1,1,-1,0,1),y=null,_=null,m=!1,f,M=null,L=[],E=!1;this.setSize=function(R,I){a.setSize(R,I),o!==null&&o.setSize(R,I),l!==null&&l.setSize(R,I);for(let d=0;d<L.length;d++){let p=L[d];p.setSize&&p.setSize(R,I)}},this.setEffects=function(R){L=R,E=L.length>0&&L[0].isRenderPass===!0;let I=a.width,d=a.height;L.length>0&&o===null&&(o=new bn(I,d,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new bn(I,d,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let p=s===!0&&L.some(C=>C.needsDepthTexture===!0);p!==(a.depthTexture!==null)&&(p===!0&&h===null&&(h=new yi(I,d),r===!0&&(h.format=Zi,h.type=Xs)),a.dispose(),a.depthTexture=p?h:null,a.resolveDepthBuffer=p,a.storeMultisampledDepthBuffer=p);for(let C=0;C<L.length;C++){let A=L[C];A.setSize&&A.setSize(I,d),p&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(h)}},this.begin=function(R,I){if(m||R.toneMapping===Ni&&L.length===0)return!1;if(M=I,I!==null){let d=I.width,p=I.height;(a.width!==d||a.height!==p)&&this.setSize(d,p)}return E===!1&&R.setRenderTarget(a),f=R.toneMapping,R.toneMapping=Ni,!0},this.hasRenderPass=function(){return E},this.end=function(R,I){R.toneMapping=f,m=!0;let d=a,p=o;for(let C=0;C<L.length;C++){let A=L[C];A.enabled!==!1&&(A.render(R,p,d,I),A.needsSwap!==!1&&(d=p,p=p===o?l:o))}if(y!==R.outputColorSpace||_!==R.toneMapping){y=R.outputColorSpace,_=R.toneMapping,g.defines={},Ee.getTransfer(y)===Fe&&(g.defines.SRGB_TRANSFER="");let C=kx[_];C&&(g.defines[C]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=d.texture,R.setRenderTarget(M),R.render(c,x),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),g.dispose()}}var rd=new Rn,ad=new yi(1,1),od=new da(1),ld=new aa,cd=new Fo,hd=new fa,Bf=[],zf=[],kf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),yn(e,n)}}function Yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),yn(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),yn(e,n)}}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Jl(i){return i.version===0&&(i.compareFunction=yh,i.needsUpdate=!0),i}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(ad):r=rd,e.setTexture2D(t||r,s)}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(od):r=hd,e.setTextureCube(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function o1(i){switch(i){case 5126:return Vx;case 35664:return Hx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Kx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Qx;case 5125:return jx;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(i,t){i.uniform1fv(this.addr,t)}function c1(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function h1(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function u1(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function f1(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d1(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p1(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m1(i,t){i.uniform1iv(this.addr,t)}function g1(i,t){i.uniform2iv(this.addr,t)}function x1(i,t){i.uniform3iv(this.addr,t)}function v1(i,t){i.uniform4iv(this.addr,t)}function _1(i,t){i.uniform1uiv(this.addr,t)}function y1(i,t){i.uniform2uiv(this.addr,t)}function M1(i,t){i.uniform3uiv(this.addr,t)}function S1(i,t){i.uniform4uiv(this.addr,t)}function b1(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jl(ad):a=rd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function w1(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cd,r[a])}function A1(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jl(od):a=hd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function T1(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ld,r[a])}function E1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return y1;case 36295:return M1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return T1}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o1(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function R1(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),a=Ih.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Hf(e,h===void 0?new Nh(o,i,t):new Dh(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Uh(o),Hf(e,g)),e=g}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);R1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var C1=37297,P1=0;function I1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xf=new he;function L1(i){Ee._getMatrix(Xf,Ee.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+I1(i.getShaderSource(t),o)}else return r}function N1(i,t){let e=L1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D1={[sh]:"Linear",[rh]:"Reinhard",[ah]:"Cineon",[oh]:"ACESFilmic",[ch]:"AgX",[hh]:"Neutral",[lh]:"Custom"};function U1(i,t){let e=D1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new it;function F1(){Ee.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function B1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ca(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(k1,G1)}function G1(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var V1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(V1,H1)}function H1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var W1={[va]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function X1(i){return W1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q1={[Lr]:"ENVMAP_MODE_REFRACTION"};function Y1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K1={[ih]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function $1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K1[i.combine]||"ENVMAP_BLENDING_NONE"}function Z1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=X1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Y1(e),g=$1(e),c=O1(e),x=B1(r),y=s.createProgram(),_,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ca).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ca).join(`
`),m.length>0&&(m+=`
`)):(_=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),m=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ni?U1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),F1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),a=Fh(a),a=Yf(a,e),a=Kf(a,e),o=Fh(o),o=Yf(o,e),o=Kf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Di?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Di?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=f+_+a,L=f+m+o,E=Wf(s,s.VERTEX_SHADER,M),R=Wf(s,s.FRAGMENT_SHADER,L);s.attachShader(y,E),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(A){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",D=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(R)||"",U=O.trim(),W=D.trim(),K=N.trim(),J=!0,rt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,R);else{let $=qf(s,E,"vertex"),j=qf(s,R,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+$+`
`+j)}else U!==""?ie("WebGLProgram: Program Info Log:",U):(W===""||K==="")&&(rt=!1);rt&&(A.diagnostics={runnable:J,programLog:U,vertexShader:{log:W,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(E),s.deleteShader(R),d=new Dr(s,y),p=z1(s,y)}let d;this.getUniforms=function(){return d===void 0&&I(this),d};let p;this.getAttributes=function(){return p===void 0&&I(this),p};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(y,C1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=R,this}var J1=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=J1++,this.code=t,this.usedTimes=0}};function Q1(i){return i===wi||i===Aa||i===Ta}function j1(i,t,e,n,s,r){let a=new oa,o=new Oh,l=new Set,h=[],u=new Map,g=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function y(d,p,C,A,O,D){let N=A.fog,U=O.geometry,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?A.environment:null,K=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,J=t.get(d.envMap||W,K),rt=c[d.type],$=n.precision;d.precision!==null&&($=n.getMaxPrecision(d.precision),$!==d.precision&&ie("WebGLProgram.getParameters:",d.precision,"not supported, using",$,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=j!==void 0?j.length:0,lt=0;U.morphAttributes.position!==void 0&&(lt=1),U.morphAttributes.normal!==void 0&&(lt=2),U.morphAttributes.color!==void 0&&(lt=3);let dt,nt,vt,Rt;if(rt){let zt=Fi[rt];dt=zt.vertexShader,nt=zt.fragmentShader}else{dt=d.vertexShader,nt=d.fragmentShader;let zt=o.getVertexShaderStage(d),Re=o.getFragmentShaderStage(d);o.update(d,zt,Re),vt=zt.id,Rt=Re.id}let _t=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,Me=O.isBatchedMesh===!0,$t=!!d.map,Le=!!d.matcap,Be=!!J,ve=Be&&J.isPMREMTexture===!0,pn=!!d.aoMap,an=!!d.lightMap,wn=!!d.bumpMap&&d.wireframe===!1,He=!!d.normalMap,Xn=!!d.displacementMap,cn=!!d.emissiveMap,Ln=!!d.metalnessMap,zn=!!d.roughnessMap,jt=d.anisotropy>0,Z=d.clearcoat>0,Nn=d.diffuseRoughness>0,le=d.dispersion>0,We=d.retroreflectivity>0,Bt=d.iridescence>0,Ze=d.sheen>0,te=d.transmission>0,ee=jt&&!!d.anisotropyMap,B=Z&&!!d.clearcoatMap,T=Z&&!!d.clearcoatNormalMap,st=Z&&!!d.clearcoatRoughnessMap,At=Nn&&!!d.diffuseRoughnessMap,xt=Bt&&!!d.iridescenceMap,Nt=Bt&&!!d.iridescenceThicknessMap,It=Ze&&!!d.sheenColorMap,ft=Ze&&!!d.sheenRoughnessMap,pt=!!d.specularMap,Dt=!!d.specularColorMap,V=!!d.specularIntensityMap,gt=te&&!!d.transmissionMap,ct=te&&!!d.thicknessMap,Lt=!!d.gradientMap,bt=!!d.alphaMap,Ct=d.alphaTest>0,Zt=!!d.alphaHash,fe=!!d.extensions,Tt=Ni;d.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let Jt=ve?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,ue={shaderID:rt,shaderType:d.type,shaderName:d.name,vertexShader:dt,fragmentShader:nt,defines:d.defines,customVertexShaderID:vt,customFragmentShaderID:Rt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:$,batching:Me,batchingColor:Me&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:$t,matcap:Le,envMap:Be,envMapMode:Be&&J.mapping,envMapPMREM:ve,envMapMaxLod:ve?Jt.length-1:null,envMapSize:ve?Jt[0].width:null,aoMap:pn,lightMap:an,bumpMap:wn,normalMap:He,displacementMap:Xn,emissiveMap:cn,normalMapObjectSpace:He&&d.normalMapType===gf,normalMapTangentSpace:He&&d.normalMapType===vh,packedNormalMap:He&&d.normalMapType===vh&&Q1(d.normalMap.format),metalnessMap:Ln,roughnessMap:zn,anisotropy:jt,anisotropyMap:ee,clearcoat:Z,clearcoatMap:B,clearcoatNormalMap:T,clearcoatRoughnessMap:st,diffuseRoughness:Nn,diffuseRoughnessMap:At,dispersion:le,retroreflection:We,iridescence:Bt,iridescenceMap:xt,iridescenceThicknessMap:Nt,sheen:Ze,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:pt,specularColorMap:Dt,specularIntensityMap:V,transmission:te,transmissionMap:gt,thicknessMap:ct,gradientMap:Lt,opaque:d.transparent===!1&&d.blending===Ir&&d.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ct,alphaHash:Zt,combine:d.combine,mapUv:$t&&x(d.map.channel),aoMapUv:pn&&x(d.aoMap.channel),lightMapUv:an&&x(d.lightMap.channel),bumpMapUv:wn&&x(d.bumpMap.channel),normalMapUv:He&&x(d.normalMap.channel),displacementMapUv:Xn&&x(d.displacementMap.channel),emissiveMapUv:cn&&x(d.emissiveMap.channel),metalnessMapUv:Ln&&x(d.metalnessMap.channel),roughnessMapUv:zn&&x(d.roughnessMap.channel),anisotropyMapUv:ee&&x(d.anisotropyMap.channel),clearcoatMapUv:B&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(d.sheenRoughnessMap.channel),specularMapUv:pt&&x(d.specularMap.channel),specularColorMapUv:Dt&&x(d.specularColorMap.channel),specularIntensityMapUv:V&&x(d.specularIntensityMap.channel),transmissionMapUv:gt&&x(d.transmissionMap.channel),thicknessMapUv:ct&&x(d.thicknessMap.channel),alphaMapUv:bt&&x(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(He||jt),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&($t||bt),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&He===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:lt,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:D.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:$t&&d.map.isVideoTexture===!0&&Ee.getTransfer(d.map.colorSpace)===Fe,decodeVideoTextureEmissive:cn&&d.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(d.emissiveMap.colorSpace)===Fe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===vn,flipSided:d.side===Fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:fe&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&d.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function _(d){let p=[];if(d.shaderID?p.push(d.shaderID):(p.push(d.customVertexShaderID),p.push(d.customFragmentShaderID)),d.defines!==void 0)for(let C in d.defines)p.push(C),p.push(d.defines[C]);return d.isRawShaderMaterial===!1&&(m(p,d),f(p,d),p.push(i.outputColorSpace)),p.push(d.customProgramCacheKey),p.join()}function m(d,p){d.push(p.precision),d.push(p.outputColorSpace),d.push(p.envMapMode),d.push(p.envMapPMREM),d.push(p.envMapMaxLod),d.push(p.envMapSize),d.push(p.mapUv),d.push(p.alphaMapUv),d.push(p.lightMapUv),d.push(p.aoMapUv),d.push(p.bumpMapUv),d.push(p.normalMapUv),d.push(p.displacementMapUv),d.push(p.emissiveMapUv),d.push(p.metalnessMapUv),d.push(p.roughnessMapUv),d.push(p.anisotropyMapUv),d.push(p.clearcoatMapUv),d.push(p.clearcoatNormalMapUv),d.push(p.clearcoatRoughnessMapUv),d.push(p.diffuseRoughnessMapUv),d.push(p.iridescenceMapUv),d.push(p.iridescenceThicknessMapUv),d.push(p.sheenColorMapUv),d.push(p.sheenRoughnessMapUv),d.push(p.specularMapUv),d.push(p.specularColorMapUv),d.push(p.specularIntensityMapUv),d.push(p.transmissionMapUv),d.push(p.thicknessMapUv),d.push(p.combine),d.push(p.fogExp2),d.push(p.sizeAttenuation),d.push(p.morphTargetsCount),d.push(p.numSunLights),d.push(p.numDirLights),d.push(p.numPointLights),d.push(p.numSpotLights),d.push(p.numSpotLightMaps),d.push(p.numHemiLights),d.push(p.numRectAreaLights),d.push(p.numSunLightShadows),d.push(p.numDirLightShadows),d.push(p.numPointLightShadows),d.push(p.numSpotLightShadows),d.push(p.numSpotLightShadowsWithMaps),d.push(p.numLightProbes),d.push(p.numLightProbeGrids),d.push(p.shadowMapType),d.push(p.toneMapping),d.push(p.numClippingPlanes),d.push(p.numClipIntersection),d.push(p.depthPacking)}function f(d,p){a.disableAll(),p.instancing&&a.enable(0),p.instancingColor&&a.enable(1),p.instancingMorph&&a.enable(2),p.matcap&&a.enable(3),p.envMap&&a.enable(4),p.normalMapObjectSpace&&a.enable(5),p.normalMapTangentSpace&&a.enable(6),p.clearcoat&&a.enable(7),p.iridescence&&a.enable(8),p.alphaTest&&a.enable(9),p.vertexColors&&a.enable(10),p.vertexAlphas&&a.enable(11),p.vertexUv1s&&a.enable(12),p.vertexUv2s&&a.enable(13),p.vertexUv3s&&a.enable(14),p.vertexTangents&&a.enable(15),p.anisotropy&&a.enable(16),p.alphaHash&&a.enable(17),p.batching&&a.enable(18),p.dispersion&&a.enable(19),p.retroreflection&&a.enable(24),p.diffuseRoughness&&a.enable(25),p.batchingColor&&a.enable(20),p.gradientMap&&a.enable(21),p.packedNormalMap&&a.enable(22),p.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),p.numLightProbeGrids>0&&a.enable(22),p.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function M(d){let p=c[d.type],C;if(p){let A=Fi[p];C=If.clone(A.uniforms)}else C=d.uniforms;return C}function L(d,p){let C=u.get(p);return C!==void 0?++C.usedTimes:(C=new Z1(i,p,d,s),h.push(C),u.set(p,C)),C}function E(d){if(--d.usedTimes===0){let p=h.indexOf(d);h[p]=h[h.length-1],h.pop(),u.delete(d.cacheKey),d.destroy()}}function R(d){o.remove(d)}function I(){o.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:M,acquireProgram:L,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function tv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(c){let x=0;return c.isInstancedMesh&&(x+=2),c.isSkinnedMesh&&(x+=1),x}function o(c,x,y,_,m,f){let M=i[t];return M===void 0?(M={id:c.id,object:c,geometry:x,material:y,materialVariant:a(c),groupOrder:_,renderOrder:c.renderOrder,z:m,group:f},i[t]=M):(M.id=c.id,M.object=c,M.geometry=x,M.material=y,M.materialVariant=a(c),M.groupOrder=_,M.renderOrder=c.renderOrder,M.z=m,M.group=f),t++,M}function l(c,x,y,_,m,f,M){M.reversedDepth===!0&&(m=-m);let L=o(c,x,y,_,m,f);y.transmission>0?n.push(L):y.transparent===!0?s.push(L):e.push(L)}function h(c,x,y,_,m,f){let M=o(c,x,y,_,m,f);y.transmission>0?n.unshift(M):y.transparent===!0?s.unshift(M):e.unshift(M)}function u(c,x){e.length>1&&e.sort(c||ev),n.length>1&&n.sort(x||Jf),s.length>1&&s.sort(x||Jf)}function g(){for(let c=t,x=i.length;c<x;c++){let y=i[c];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:g,sort:u}}function nv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qf,i.set(n,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new Ie};break;case"SpotLight":e={position:new it,direction:new it,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":e={color:new Ie,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rv=0;function av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ov(i){let t=new iv,e=sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new it);let s=new it,r=new Oe,a=new Oe;function o(h){let u=0,g=0,c=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let x=0,y=0,_=0,m=0,f=0,M=0,L=0,E=0,R=0,I=0,d=0,p=0,C=0,A=0;h.sort(av);for(let D=0,N=h.length;D<N;D++){let U=h[D],W=U.color,K=U.intensity,J=U.distance,rt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===wi?rt=U.shadow.map.texture:rt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=W.r*K,g+=W.g*K,c+=W.b*K;else if(U.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(U.sh.coefficients[$],K);A++}else if(U.isSunLight){let $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[y]=H,n.sunShadowMap[y]=rt;let lt=j.getViewportCount();for(let dt=0;dt<lt;dt++)n.sunShadowMatrix[_+dt]=j.getMatrix(dt),n.sunShadowCascade[_+dt]=j._cascadeData[dt];_+=lt,y++}n.sun[x]=$,x++}else if(U.isDirectionalLight){let $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=U.shadow.matrix,R++}n.directional[m]=$,m++}else if(U.isSpotLight){let $=t.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(W).multiplyScalar(K),$.distance=J,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,n.spot[M]=$;let j=U.shadow;if(U.map&&(n.spotLightMap[p]=U.map,p++,j.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[M]=j.matrix,U.castShadow){let H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[M]=H,n.spotShadowMap[M]=rt,d++}M++}else if(U.isRectAreaLight){let $=t.get(U);$.color.copy(W).multiplyScalar(K),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),n.rectArea[L]=$,L++}else if(U.isPointLight){let $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){let j=U.shadow,H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[f]=H,n.pointShadowMap[f]=rt,n.pointShadowMatrix[f]=U.shadow.matrix,I++}n.point[f]=$,f++}else if(U.isHemisphereLight){let $=t.get(U);$.skyColor.copy(U.color).multiplyScalar(K),$.groundColor.copy(U.groundColor).multiplyScalar(K),n.hemi[E]=$,E++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=c;let O=n.hash;(O.sunLength!==x||O.directionalLength!==m||O.pointLength!==f||O.spotLength!==M||O.rectAreaLength!==L||O.hemiLength!==E||O.numSunShadows!==y||O.numDirectionalShadows!==R||O.numPointShadows!==I||O.numSpotShadows!==d||O.numSpotMaps!==p||O.numLightProbes!==A)&&(n.sun.length=x,n.directional.length=m,n.spot.length=M,n.rectArea.length=L,n.point.length=f,n.hemi.length=E,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+p-C,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,O.sunLength=x,O.directionalLength=m,O.pointLength=f,O.spotLength=M,O.rectAreaLength=L,O.hemiLength=E,O.numSunShadows=y,O.numDirectionalShadows=R,O.numPointShadows=I,O.numSpotShadows=d,O.numSpotMaps=p,O.numLightProbes=A,n.version=rv++)}function l(h,u){let g=0,c=0,x=0,y=0,_=0,m=0,f=u.matrixWorldInverse;for(let M=0,L=h.length;M<L;M++){let E=h[M];if(E.isSunLight){let R=n.sun[g];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),g++}else if(E.isDirectionalLight){let R=n.directional[c];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),c++}else if(E.isSpotLight){let R=n.spot[y];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),y++}else if(E.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let R=n.point[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),x++}else if(E.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function jf(i){let t=new ov(i),e=[],n=[],s=[];function r(g){u.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,c)=>g.priority-c.priority||g.id-c.id)}function h(g){t.setupView(e,g)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function lv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jf(i),t.set(s,[o])):r>=a.length?(o=new jf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uv=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],fv=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],td=new Oe,Ra=new it,Lh=new it;function dv(i,t,e){let n=new Gs,s=new ye,r=new ye,a=new de,o=new Ho,l=new Wo,h={},u=e.maxTextureSize,g={[ws]:Fn,[Fn]:ws,[vn]:vn},c=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),x=c.clone();x.defines.HORIZONTAL_PASS=1;let y=new ln;y.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new dn(y,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let f=this.type;this.render=function(I,d,p){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;this.type===Ku&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Vs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=f!==this.type;N&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=I.length;U<W;U++){let K=I[U],J=K.shadow;if(J===void 0){ie("WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=$,J.map===null||N===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Pr){if(K.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new bn(s.x,s.y,{format:wi,type:bi,minFilter:qe,magFilter:qe,generateMipmaps:!1}),J.map.texture.name=K.name+".shadowMap",J.map.depthTexture=new yi(s.x,s.y,jn),J.map.depthTexture.name=K.name+".shadowMapDepth",J.map.depthTexture.format=Yi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=sn,J.map.depthTexture.magFilter=sn}else K.isPointLight?(J.map=new Pa(s.x),J.map.depthTexture=new da(s.x,Si)):(J.map=new bn(s.x,s.y),J.map.depthTexture=new yi(s.x,s.y,Si)),J.map.depthTexture.name=K.name+".shadowMap",J.map.depthTexture.format=Yi,this.type===va?(J.map.depthTexture.compareFunction=$?_h:Ea,J.map.depthTexture.minFilter=qe,J.map.depthTexture.magFilter=qe):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=sn,J.map.depthTexture.magFilter=sn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let j=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();K.isPointLight!==!0&&J.updateMatrices(K,p);let H=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:p.layers;for(let lt=0;lt<j;lt++){let dt=J.getCamera(lt);if(K.isPointLight){let nt=J.camera,vt=J.matrix,Rt=K.distance||nt.far;Rt!==nt.far&&(nt.far=Rt,nt.updateProjectionMatrix()),Ra.setFromMatrixPosition(K.matrixWorld),nt.position.copy(Ra),Lh.copy(nt.position),Lh.add(uv[lt]),nt.up.copy(fv[lt]),nt.lookAt(Lh),nt.updateMatrixWorld(),vt.makeTranslation(-Ra.x,-Ra.y,-Ra.z),td.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),J._frustum.setFromProjectionMatrix(td,nt.coordinateSystem,nt.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(J.map),i.clear());let nt=J.getViewport(lt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),D.viewport(a)}n=J.getFrustum(lt),E(d,p,dt,K,H,this.type)}J.isPointLightShadow!==!0&&this.type===Pr&&M(J,p),J.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,O)};function M(I,d){let p=t.update(_);c.defines.VSM_SAMPLES!==I.blurSamples&&(c.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,c.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null?I.mapPass=new bn(s.x,s.y,{format:wi,type:bi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),c.uniforms.shadow_pass.value=I.map.depthTexture,c.uniforms.resolution.value.set(I.map.width,I.map.height),c.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(d,null,p,c,_,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(d,null,p,x,_,null)}function L(I,d,p,C){let A=null,O=p.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)A=O;else if(A=p.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let D=A.uuid,N=d.uuid,U=h[D];U===void 0&&(U={},h[D]=U);let W=U[N];W===void 0&&(W=A.clone(),U[N]=W,d.addEventListener("dispose",R)),A=W}if(A.visible=d.visible,A.wireframe=d.wireframe,C===Pr?A.side=d.shadowSide!==null?d.shadowSide:d.side:A.side=d.shadowSide!==null?d.shadowSide:g[d.side],A.alphaMap=d.alphaMap,A.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,A.map=d.map,A.clipShadows=d.clipShadows,A.clippingPlanes=d.clippingPlanes,A.clipIntersection=d.clipIntersection,A.displacementMap=d.displacementMap,A.displacementScale=d.displacementScale,A.displacementBias=d.displacementBias,A.wireframeLinewidth=d.wireframeLinewidth,A.linewidth=d.linewidth,p.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=p}return A}function E(I,d,p,C,A,O){if(I.visible===!1)return;if(I.layers.test(A)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&O===Pr)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,I.matrixWorld);let U=t.update(I),W=I.material;if(Array.isArray(W)){let K=U.groups;for(let J=0,rt=K.length;J<rt;J++){let $=K[J],j=W[$.materialIndex];if(j&&j.visible){let H=L(I,j,C,O);I.onBeforeShadow(i,I,d,p,U,H,$),i.renderBufferDirect(p,null,U,H,I,$),I.onAfterShadow(i,I,d,p,U,H,$)}}}else if(W.visible){let K=L(I,W,C,O);I.onBeforeShadow(i,I,d,p,U,K,null),i.renderBufferDirect(p,null,U,K,I,null),I.onAfterShadow(i,I,d,p,U,K,null)}}let N=I.children;for(let U=0,W=N.length;U<W;U++)E(N[U],d,p,C,A,O)}function R(I){I.target.removeEventListener("dispose",R);for(let p in h){let C=h[p],A=I.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function pv(i,t){function e(){let V=!1,gt=new de,ct=null,Lt=new de(0,0,0,0);return{setMask:function(bt){ct!==bt&&!V&&(i.colorMask(bt,bt,bt,bt),ct=bt)},setLocked:function(bt){V=bt},setClear:function(bt,Ct,Zt,fe,Tt){Tt===!0&&(bt*=fe,Ct*=fe,Zt*=fe),gt.set(bt,Ct,Zt,fe),Lt.equals(gt)===!1&&(i.clearColor(bt,Ct,Zt,fe),Lt.copy(gt))},reset:function(){V=!1,ct=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,gt=!1,ct=null,Lt=null,bt=null;return{setReversed:function(Ct){if(gt!==Ct){let Zt=t.get("EXT_clip_control");Ct?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),gt=Ct;let fe=bt;bt=null,this.setClear(fe)}},getReversed:function(){return gt},setTest:function(Ct){Ct?yt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Ct){ct!==Ct&&!V&&(i.depthMask(Ct),ct=Ct)},setFunc:function(Ct){if(gt&&(Ct=Tf[Ct]),Lt!==Ct){switch(Ct){case wo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=Ct}},setLocked:function(Ct){V=Ct},setClear:function(Ct){bt!==Ct&&(bt=Ct,gt&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){V=!1,ct=null,Lt=null,bt=null,gt=!1}}}function s(){let V=!1,gt=null,ct=null,Lt=null,bt=null,Ct=null,Zt=null,fe=null,Tt=null;return{setTest:function(Jt){V||(Jt?yt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Jt){gt!==Jt&&!V&&(i.stencilMask(Jt),gt=Jt)},setFunc:function(Jt,ue,zt){(ct!==Jt||Lt!==ue||bt!==zt)&&(i.stencilFunc(Jt,ue,zt),ct=Jt,Lt=ue,bt=zt)},setOp:function(Jt,ue,zt){(Ct!==Jt||Zt!==ue||fe!==zt)&&(i.stencilOp(Jt,ue,zt),Ct=Jt,Zt=ue,fe=zt)},setLocked:function(Jt){V=Jt},setClear:function(Jt){Tt!==Jt&&(i.clearStencil(Jt),Tt=Jt)},reset:function(){V=!1,gt=null,ct=null,Lt=null,bt=null,Ct=null,Zt=null,fe=null,Tt=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,u={},g={},c={},x=new WeakMap,y=[],_=null,m=!1,f=null,M=null,L=null,E=null,R=null,I=null,d=null,p=new Ie(0,0,0),C=0,A=!1,O=null,D=null,N=null,U=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec($)[1]),J=rt>=1):$.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=rt>=2);let j=null,H={},lt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),nt=new de().fromArray(lt),vt=new de().fromArray(dt);function Rt(V,gt,ct,Lt){let bt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(V,Ct),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ct;Zt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(gt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Ct}let _t={};_t[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(wr),wn(!1),He(Qc),yt(i.CULL_FACE),pn(Vs);function yt(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Ft(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Me(V,gt){return c[V]!==gt?(i.bindFramebuffer(V,gt),c[V]=gt,V===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=gt),V===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function $t(V,gt){let ct=y,Lt=!1;if(V){ct=x.get(gt),ct===void 0&&(ct=[],x.set(gt,ct));let bt=V.textures;if(ct.length!==bt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Zt=bt.length;Ct<Zt;Ct++)ct[Ct]=i.COLOR_ATTACHMENT0+Ct;ct.length=bt.length,Lt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(ct)}function Le(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let Be={[Hs]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};Be[Ju]=i.MIN,Be[Qu]=i.MAX;let ve={[ju]:i.ZERO,[rl]:i.ONE,[tf]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function pn(V,gt,ct,Lt,bt,Ct,Zt,fe,Tt,Jt){if(V===Vs){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),V!==sl){if(V!==f||Jt!==A){if((M!==Hs||R!==Hs)&&(i.blendEquation(i.FUNC_ADD),M=Hs,R=Hs),Jt)switch(V){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",V);break}else switch(V){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",V);break}L=null,E=null,I=null,d=null,p.set(0,0,0),C=0,f=V,A=Jt}return}bt=bt||gt,Ct=Ct||ct,Zt=Zt||Lt,(gt!==M||bt!==R)&&(i.blendEquationSeparate(Be[gt],Be[bt]),M=gt,R=bt),(ct!==L||Lt!==E||Ct!==I||Zt!==d)&&(i.blendFuncSeparate(ve[ct],ve[Lt],ve[Ct],ve[Zt]),L=ct,E=Lt,I=Ct,d=Zt),(fe.equals(p)===!1||Tt!==C)&&(i.blendColor(fe.r,fe.g,fe.b,Tt),p.copy(fe),C=Tt),f=V,A=!1}function an(V,gt){V.side===vn?Ft(i.CULL_FACE):yt(i.CULL_FACE);let ct=V.side===Fn;gt&&(ct=!ct),wn(ct),V.blending===Ir&&V.transparent===!1?pn(Vs):pn(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Lt=V.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),cn(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function wn(V){O!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),O=V)}function He(V){V!==qu?(yt(i.CULL_FACE),V!==D&&(V===Qc?i.cullFace(i.BACK):V===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),D=V}function Xn(V){V!==N&&(J&&i.lineWidth(V),N=V)}function cn(V,gt,ct){V?(yt(i.POLYGON_OFFSET_FILL),(U!==gt||W!==ct)&&(U=gt,W=ct,a.getReversed()&&(gt=-gt,ct=-ct),i.polygonOffset(gt,ct))):Ft(i.POLYGON_OFFSET_FILL)}function Ln(V){V?yt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function zn(V){V===void 0&&(V=i.TEXTURE0+K-1),j!==V&&(i.activeTexture(V),j=V)}function jt(V,gt,ct){ct===void 0&&(j===null?ct=i.TEXTURE0+K-1:ct=j);let Lt=H[ct];Lt===void 0&&(Lt={type:void 0,texture:void 0},H[ct]=Lt),(Lt.type!==V||Lt.texture!==gt)&&(j!==ct&&(i.activeTexture(ct),j=ct),i.bindTexture(V,gt||_t[V]),Lt.type=V,Lt.texture=gt)}function Z(){let V=H[j];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Nn(){try{i.compressedTexImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function We(){try{i.texSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function ee(){try{i.texStorage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function B(){try{i.texStorage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function T(){try{i.texImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function st(){try{i.texImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function At(V){return g[V]!==void 0?g[V]:i.getParameter(V)}function xt(V,gt){g[V]!==gt&&(i.pixelStorei(V,gt),g[V]=gt)}function Nt(V){nt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),nt.copy(V))}function It(V){vt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),vt.copy(V))}function ft(V,gt){let ct=h.get(gt);ct===void 0&&(ct=new WeakMap,h.set(gt,ct));let Lt=ct.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(gt,V.name),i.uniformBlockBinding(gt,Lt,Lt),ct.set(V,Lt))}function pt(V,gt,ct){let bt=h.get(gt).get(V);l[bt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ct),l[bt]=ct)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},j=null,H={},c={},l={},x=new WeakMap,y=[],_=null,m=!1,f=null,M=null,L=null,E=null,R=null,I=null,d=null,p=new Ie(0,0,0),C=0,A=!1,O=null,D=null,N=null,U=null,W=null,nt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ft,bindFramebuffer:Me,drawBuffers:$t,useProgram:Le,setBlending:pn,setMaterial:an,setFlipSided:wn,setCullFace:He,setLineWidth:Xn,setPolygonOffset:cn,setScissorTest:Ln,activeTexture:zn,bindTexture:jt,unbindTexture:Z,compressedTexImage2D:Nn,compressedTexImage3D:le,texImage2D:T,texImage3D:st,pixelStorei:xt,getParameter:At,updateUBOMapping:ft,uniformBlockBinding:pt,texStorage2D:ee,texStorage3D:B,texSubImage2D:We,texSubImage3D:Bt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:te,scissor:Nt,viewport:It,reset:Dt}}function mv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ye,u=new WeakMap,g=new Set,c,x=new WeakMap,y=new Set,_=new FinalizationRegistry(B=>y.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(B,T){return m?new OffscreenCanvas(B,T):sa("canvas")}function M(B,T,st){let At=1,xt=ee(B);if((xt.width>st||xt.height>st)&&(At=st/Math.max(xt.width,xt.height)),At<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Nt=Math.floor(At*xt.width),It=Math.floor(At*xt.height);c===void 0&&(c=f(Nt,It));let ft=T?f(Nt,It):c;return ft.width=Nt,ft.height=It,ft.getContext("2d").drawImage(B,0,0,Nt,It),ie("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Nt+"x"+It+")."),ft}else return"data"in B&&ie("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function L(B){return B.generateMipmaps}function E(B){i.generateMipmap(B)}function R(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(B,T,st,At,xt,Nt=!1){if(B!==null){if(i[B]!==void 0)return i[B];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let It;At&&(It=t.get("EXT_texture_norm16"),It||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=T;if(T===i.RED&&(st===i.FLOAT&&(ft=i.R32F),st===i.HALF_FLOAT&&(ft=i.R16F),st===i.UNSIGNED_BYTE&&(ft=i.R8),st===i.UNSIGNED_SHORT&&It&&(ft=It.R16_EXT),st===i.SHORT&&It&&(ft=It.R16_SNORM_EXT)),T===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(ft=i.R8UI),st===i.UNSIGNED_SHORT&&(ft=i.R16UI),st===i.UNSIGNED_INT&&(ft=i.R32UI),st===i.BYTE&&(ft=i.R8I),st===i.SHORT&&(ft=i.R16I),st===i.INT&&(ft=i.R32I)),T===i.RG&&(st===i.FLOAT&&(ft=i.RG32F),st===i.HALF_FLOAT&&(ft=i.RG16F),st===i.UNSIGNED_BYTE&&(ft=i.RG8),st===i.UNSIGNED_SHORT&&It&&(ft=It.RG16_EXT),st===i.SHORT&&It&&(ft=It.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(ft=i.RG8UI),st===i.UNSIGNED_SHORT&&(ft=i.RG16UI),st===i.UNSIGNED_INT&&(ft=i.RG32UI),st===i.BYTE&&(ft=i.RG8I),st===i.SHORT&&(ft=i.RG16I),st===i.INT&&(ft=i.RG32I)),T===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),st===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),st===i.UNSIGNED_INT&&(ft=i.RGB32UI),st===i.BYTE&&(ft=i.RGB8I),st===i.SHORT&&(ft=i.RGB16I),st===i.INT&&(ft=i.RGB32I)),T===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),st===i.UNSIGNED_INT&&(ft=i.RGBA32UI),st===i.BYTE&&(ft=i.RGBA8I),st===i.SHORT&&(ft=i.RGBA16I),st===i.INT&&(ft=i.RGBA32I)),T===i.RGB&&(st===i.UNSIGNED_SHORT&&It&&(ft=It.RGB16_EXT),st===i.SHORT&&It&&(ft=It.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),T===i.RGBA){let pt=Nt?na:Ee.getTransfer(xt);st===i.FLOAT&&(ft=i.RGBA32F),st===i.HALF_FLOAT&&(ft=i.RGBA16F),st===i.UNSIGNED_BYTE&&(ft=pt===Fe?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&It&&(ft=It.RGBA16_EXT),st===i.SHORT&&It&&(ft=It.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function d(B,T){let st;return B?T===null||T===Si||T===Xs?st=i.DEPTH24_STENCIL8:T===jn?st=i.DEPTH32F_STENCIL8:T===As&&(st=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===Xs?st=i.DEPTH_COMPONENT24:T===jn?st=i.DEPTH_COMPONENT32F:T===As&&(st=i.DEPTH_COMPONENT16),st}function p(B,T){return L(B)===!0||B.isFramebufferTexture&&B.minFilter!==sn&&B.minFilter!==qe?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function C(B){let T=new WeakRef(B);n.get(B).__ref=T,y.add(T),_.register(B,T,T)}function A(B){let T=n.get(B).__ref;T!==void 0&&(y.delete(T),_.unregister(T))}function O(B){N(B.target)}function D(B){U(B.target)}function N(B){B.removeEventListener("dispose",O),A(B),K(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&g.delete(B)}function U(B){B.removeEventListener("dispose",D),A(B),rt(B)}function W(){for(let B of y){let T=B.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):N(T))}y.clear(),g.clear()}function K(B){let T=n.get(B);if(T.__webglInit===void 0)return;let st=B.source,At=x.get(st);if(At){let xt=At[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&J(B),Object.keys(At).length===0&&x.delete(st)}n.remove(B)}function J(B){let T=n.get(B);i.deleteTexture(T.__webglTexture);let st=B.source,At=x.get(st);delete At[T.__cacheKey],a.memory.textures--}function rt(B){let T=n.get(B);T.__depthDisposeCallback&&T.__depthDisposeCallback();let st=B.depthTexture;if(st&&st.renderTarget===B&&N(st),B.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Nt=0;Nt<T.__webglFramebuffer[xt].length;Nt++)i.deleteFramebuffer(T.__webglFramebuffer[xt][Nt]);else i.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[xt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let At=B.textures;for(let xt=0,Nt=At.length;xt<Nt;xt++){let It=n.get(At[xt]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(At[xt])}n.remove(B)}let $=0;function j(){$=0}function H(){return $}function lt(B){$=B}function dt(){let B=$;return B>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,B}function nt(B){let T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.mipmapsAutoUpdate),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function vt(B,T){let st=n.get(B);if(B.isVideoTexture&&Ze(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&st.__version!==B.version){let At=B.image;if(At===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{an(st,B,T);return}}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+T)}function Rt(B,T){let st=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){an(st,B,T);return}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+T)}function _t(B,T){let st=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){an(st,B,T);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+T)}function yt(B,T){let st=n.get(B);if(B.version>0&&st.__version!==B.version){wn(st,B,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+T)}let Ft={[zs]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},Me={[sn]:i.NEAREST,[pf]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},$t={[vf]:i.NEVER,[yh]:i.ALWAYS,[_f]:i.LESS,[Ea]:i.LEQUAL,[yf]:i.EQUAL,[_h]:i.GEQUAL,[Mf]:i.GREATER,[Sf]:i.NOTEQUAL};function Le(B,T){if(T.type===jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===qe||T.magFilter===ll||T.magFilter===ya||T.magFilter===oi||T.minFilter===qe||T.minFilter===ll||T.minFilter===ya||T.minFilter===oi)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Ft[T.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Ft[T.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Ft[T.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Me[T.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Me[T.minFilter]),T.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,$t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==ya&&T.minFilter!==oi||T.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Be(B,T){let st=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",O),C(T));let At=T.source,xt=x.get(At);xt===void 0&&(xt={},x.set(At,xt));let Nt=nt(T);if(Nt!==B.__cacheKey){xt[Nt]===void 0&&(xt[Nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),xt[Nt].usedTimes++;let It=xt[B.__cacheKey];It!==void 0&&(xt[B.__cacheKey].usedTimes--,It.usedTimes===0&&J(T)),B.__cacheKey=Nt,B.__webglTexture=xt[Nt].texture}return st}function ve(B,T,st){return Math.floor(Math.floor(B/st)/T)}function pn(B,T,st,At){let Nt=B.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,st,At,T.data);else{Nt.sort((V,gt)=>V.start-gt.start);let It=0;for(let V=1;V<Nt.length;V++){let gt=Nt[It],ct=Nt[V],Lt=gt.start+gt.count,bt=ve(ct.start,T.width,4),Ct=ve(gt.start,T.width,4);ct.start<=Lt+1&&bt===Ct&&ve(ct.start+ct.count-1,T.width,4)===bt?gt.count=Math.max(gt.count,ct.start+ct.count-gt.start):(++It,Nt[It]=ct)}Nt.length=It+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let V=0,gt=Nt.length;V<gt;V++){let ct=Nt[V],Lt=Math.floor(ct.start/4),bt=Math.ceil(ct.count/4),Ct=Lt%T.width,Zt=Math.floor(Lt/T.width),fe=bt,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Zt,fe,Tt,st,At,T.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function an(B,T,st){let At=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(At=i.TEXTURE_3D);let xt=Be(B,T),Nt=T.source;e.bindTexture(At,B.__webglTexture,i.TEXTURE0+st);let It=n.get(Nt);if(Nt.version!==It.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Tt=Ee.getPrimaries(Ee.workingColorSpace),Jt=T.colorSpace===ti?null:Ee.getPrimaries(T.colorSpace),ue=T.colorSpace===ti||Tt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pt=M(T.image,!1,s.maxTextureSize);pt=te(T,pt);let Dt=r.convert(T.format,T.colorSpace),V=r.convert(T.type),gt=I(T.internalFormat,Dt,V,T.normalized,T.colorSpace,T.isVideoTexture);Le(At,T);let ct,Lt=T.mipmaps,bt=T.isVideoTexture!==!0,Ct=It.__version===void 0||xt===!0,Zt=Nt.dataReady,fe=p(T,pt);if(T.isDepthTexture)gt=d(T.format===Zi,T.type),Ct&&(bt?e.texStorage2D(i.TEXTURE_2D,1,gt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,gt,pt.width,pt.height,0,Dt,V,null));else if(T.isDataTexture)if(Lt.length>0){bt&&Ct&&e.texStorage2D(i.TEXTURE_2D,fe,gt,Lt[0].width,Lt[0].height);for(let Tt=0,Jt=Lt.length;Tt<Jt;Tt++)ct=Lt[Tt],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ct.width,ct.height,Dt,V,ct.data):e.texImage2D(i.TEXTURE_2D,Tt,gt,ct.width,ct.height,0,Dt,V,ct.data);T.generateMipmaps=!1}else bt?(Ct&&e.texStorage2D(i.TEXTURE_2D,fe,gt,pt.width,pt.height),Zt&&pn(T,pt,Dt,V)):e.texImage2D(i.TEXTURE_2D,0,gt,pt.width,pt.height,0,Dt,V,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){bt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,gt,Lt[0].width,Lt[0].height,pt.depth);for(let Tt=0,Jt=Lt.length;Tt<Jt;Tt++)if(ct=Lt[Tt],T.format!==On)if(Dt!==null)if(bt){if(Zt)if(T.layerUpdates.size>0){let ue=Ah(ct.width,ct.height,T.format,T.type);for(let zt of T.layerUpdates){let Re=ct.data.subarray(zt*ue/ct.data.BYTES_PER_ELEMENT,(zt+1)*ue/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,zt,ct.width,ct.height,1,Dt,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ct.width,ct.height,pt.depth,Dt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,gt,ct.width,ct.height,pt.depth,0,ct.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ct.width,ct.height,pt.depth,Dt,V,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,gt,ct.width,ct.height,pt.depth,0,Dt,V,ct.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{bt&&Ct&&e.texStorage2D(i.TEXTURE_2D,fe,gt,Lt[0].width,Lt[0].height);for(let Tt=0,Jt=Lt.length;Tt<Jt;Tt++)ct=Lt[Tt],T.format!==On?Dt!==null?bt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,ct.width,ct.height,Dt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,gt,ct.width,ct.height,0,ct.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ct.width,ct.height,Dt,V,ct.data):e.texImage2D(i.TEXTURE_2D,Tt,gt,ct.width,ct.height,0,Dt,V,ct.data)}else if(T.isDataArrayTexture)if(bt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,gt,pt.width,pt.height,pt.depth),Zt)if(T.layerUpdates.size>0){let Tt=Ah(pt.width,pt.height,T.format,T.type);for(let Jt of T.layerUpdates){let ue=pt.data.subarray(Jt*Tt/pt.data.BYTES_PER_ELEMENT,(Jt+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,pt.width,pt.height,1,Dt,V,ue)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Dt,V,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,pt.width,pt.height,pt.depth,0,Dt,V,pt.data);else if(T.isData3DTexture)bt?(Ct&&e.texStorage3D(i.TEXTURE_3D,fe,gt,pt.width,pt.height,pt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Dt,V,pt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,pt.width,pt.height,pt.depth,0,Dt,V,pt.data);else if(T.isFramebufferTexture){if(Ct)if(bt)e.texStorage2D(i.TEXTURE_2D,fe,gt,pt.width,pt.height);else{let Tt=pt.width,Jt=pt.height;for(let ue=0;ue<fe;ue++)e.texImage2D(i.TEXTURE_2D,ue,gt,Tt,Jt,0,Dt,V,null),Tt>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Tt=i.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),pt.parentNode!==Tt){Tt.appendChild(pt),g.add(T),Tt.onpaint=Jt=>{let ue=Jt.changedElements;for(let zt of g)ue.includes(zt.image)&&(zt.needsUpdate=!0)},Tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pt);else{let ue=i.RGBA,zt=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,zt,Re,pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(bt&&Ct){let Tt=ee(Lt[0]);e.texStorage2D(i.TEXTURE_2D,fe,gt,Tt.width,Tt.height)}for(let Tt=0,Jt=Lt.length;Tt<Jt;Tt++)ct=Lt[Tt],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Dt,V,ct):e.texImage2D(i.TEXTURE_2D,Tt,gt,Dt,V,ct);T.generateMipmaps=!1}else if(bt){if(Ct){let Tt=ee(pt);e.texStorage2D(i.TEXTURE_2D,fe,gt,Tt.width,Tt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,V,pt)}else e.texImage2D(i.TEXTURE_2D,0,gt,Dt,V,pt);L(T)&&T.mipmapsAutoUpdate===!0&&E(At),It.__version=Nt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function wn(B,T,st){if(T.image.length!==6)return;let At=Be(B,T),xt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+st);let Nt=n.get(xt);if(xt.version!==Nt.__version||At===!0){e.activeTexture(i.TEXTURE0+st);let It=Ee.getPrimaries(Ee.workingColorSpace),ft=T.colorSpace===ti?null:Ee.getPrimaries(T.colorSpace),pt=T.colorSpace===ti||It===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Dt=T.isCompressedTexture||T.image[0].isCompressedTexture,V=T.image[0]&&T.image[0].isDataTexture,gt=[];for(let zt=0;zt<6;zt++)!Dt&&!V?gt[zt]=M(T.image[zt],!0,s.maxCubemapSize):gt[zt]=V?T.image[zt].image:T.image[zt],gt[zt]=te(T,gt[zt]);let ct=gt[0],Lt=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),Ct=I(T.internalFormat,Lt,bt,T.normalized,T.colorSpace),Zt=T.isVideoTexture!==!0,fe=Nt.__version===void 0||At===!0,Tt=xt.dataReady,Jt=p(T,ct);Le(i.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(Ct=d(T.format===Zi,T.type),fe)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,ct.width,ct.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ct,ct.width,ct.height,0,Lt,bt,null)}else if(Dt){Zt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ct,ct.width,ct.height);for(let zt=0;zt<6;zt++){ue=gt[zt].mipmaps;for(let Re=0;Re<ue.length;Re++){let hn=ue[Re];T.format!==On?Lt!==null?Zt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,0,0,hn.width,hn.height,Lt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,Ct,hn.width,hn.height,0,hn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,0,0,hn.width,hn.height,Lt,bt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,Ct,hn.width,hn.height,0,Lt,bt,hn.data)}}}else{if(ue=T.mipmaps,Zt&&fe){ue.length>0&&Jt++;let zt=ee(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ct,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(V){Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,gt[zt].width,gt[zt].height,Lt,bt,gt[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ct,gt[zt].width,gt[zt].height,0,Lt,bt,gt[zt].data);for(let Re=0;Re<ue.length;Re++){let kn=ue[Re].image[zt].image;Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,0,0,kn.width,kn.height,Lt,bt,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,Ct,kn.width,kn.height,0,Lt,bt,kn.data)}}else{Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Lt,bt,gt[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ct,Lt,bt,gt[zt]);for(let Re=0;Re<ue.length;Re++){let hn=ue[Re];Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,0,0,Lt,bt,hn.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,Ct,Lt,bt,hn.image[zt])}}}L(T)&&T.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Nt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function He(B,T,st,At,xt,Nt){let It=r.convert(st.format,st.colorSpace),ft=r.convert(st.type),pt=I(st.internalFormat,It,ft,st.normalized,st.colorSpace),Dt=n.get(T),V=n.get(st);if(V.__renderTarget=T,!Dt.__hasExternalTextures){let gt=Math.max(1,T.width>>Nt),ct=Math.max(1,T.height>>Nt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Nt,pt,gt,ct,T.depth,0,It,ft,null):e.texImage2D(xt,Nt,pt,gt,ct,0,It,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,xt,V.__webglTexture,0,We(T)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,xt,V.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(B,T,st){if(i.bindRenderbuffer(i.RENDERBUFFER,B),T.depthBuffer){let At=T.depthTexture,xt=At&&At.isDepthTexture?At.type:null,Nt=d(T.stencilBuffer,xt),It=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(T),Nt,T.width,T.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(T),Nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,B)}else{let At=T.textures;for(let xt=0;xt<At.length;xt++){let Nt=At[xt],It=r.convert(Nt.format,Nt.colorSpace),ft=r.convert(Nt.type),pt=I(Nt.internalFormat,It,ft,Nt.normalized,Nt.colorSpace);Bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(T),pt,T.width,T.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(T),pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function cn(B,T,st){let At=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(T.depthTexture);xt.__renderTarget=T;let Nt=At?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Nt.width!==T.width||Nt.height!==T.height)&&(Nt.width=T.width,Nt.height=T.height,T.depthTexture.needsUpdate=!0),At?yt(T.depthTexture,0):vt(T.depthTexture,0);let It=xt.__webglTexture,ft=We(T),pt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Dt=T.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yi)Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,pt,It,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,pt,It,0);else if(T.depthTexture.format===Zi)Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,pt,It,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,pt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(B){let T=n.get(B),st=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){let At=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),At){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,At.removeEventListener("dispose",xt)};At.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=At}if(B.depthTexture&&!T.__autoAllocateDepthBuffer)if(st)for(let At=0;At<6;At++)cn(T.__webglFramebuffer[At],B,At);else B.texture.mipmaps.length>0?cn(T.__webglFramebuffer[0],B,0):cn(T.__webglFramebuffer,B,0);else if(st){T.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[At]),T.__webglDepthbuffer[At]===void 0)T.__webglDepthbuffer[At]=i.createRenderbuffer(),Xn(T.__webglDepthbuffer[At],B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Nt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Xn(T.__webglDepthbuffer,B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(B,T,st){let At=n.get(B);T!==void 0&&He(At.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Ln(B)}function jt(B){let T=B.texture,st=n.get(B),At=n.get(T);B.addEventListener("dispose",D),C(B);let xt=B.textures,Nt=B.isWebGLCubeRenderTarget===!0,It=xt.length>1;if(It||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=T.version,a.memory.textures++),Nt){st.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0){st.__webglFramebuffer[ft]=[];for(let pt=0;pt<T.mipmaps.length;pt++)st.__webglFramebuffer[ft][pt]=i.createFramebuffer()}else st.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(T.mipmaps.length>0){st.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)st.__webglFramebuffer[ft]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(It)for(let ft=0,pt=xt.length;ft<pt;ft++){let Dt=n.get(xt[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Bt(B)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ft=0;ft<xt.length;ft++){let pt=xt[ft];st.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[ft]);let Dt=r.convert(pt.format,pt.colorSpace),V=r.convert(pt.type),gt=I(pt.internalFormat,Dt,V,pt.normalized,pt.colorSpace,B.isXRRenderTarget===!0),ct=We(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,gt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,st.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Xn(st.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),Le(i.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)He(st.__webglFramebuffer[ft][pt],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,pt);else He(st.__webglFramebuffer[ft],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);L(T)?E(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(It){for(let ft=0,pt=xt.length;ft<pt;ft++){let Dt=xt[ft],V=n.get(Dt),gt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(gt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,V.__webglTexture),Le(gt,Dt),He(st.__webglFramebuffer,B,Dt,i.COLOR_ATTACHMENT0+ft,gt,0),L(Dt)&&E(gt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ft=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,At.__webglTexture),Le(ft,T),T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)He(st.__webglFramebuffer[pt],B,T,i.COLOR_ATTACHMENT0,ft,pt);else He(st.__webglFramebuffer,B,T,i.COLOR_ATTACHMENT0,ft,0);L(T)?E(ft):T.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Ln(B)}function Z(B){let T=B.textures;for(let st=0,At=T.length;st<At;st++){let xt=T[st];if(L(xt)&&xt.mipmapsAutoUpdate===!0){let Nt=R(B),It=n.get(xt).__webglTexture;e.bindTexture(Nt,It),E(Nt),e.unbindTexture()}}}let Nn=[];function le(B){if(B.samples>0){if(Bt(B)===!1){let T=B.textures,st=B.width,At=B.height,xt=i.COLOR_BUFFER_BIT,Nt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(B),ft=T.length>1;if(ft)for(let Dt=0;Dt<T.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let V=n.get(T[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,st,At,0,0,st,At,xt,i.NEAREST),l===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+Dt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Nn.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Dt=0;Dt<T.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);let V=n.get(T[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let T=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function We(B){return Math.min(s.maxSamples,B.samples)}function Bt(B){let T=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ze(B){let T=a.render.frame;u.get(B)!==T&&(u.set(B,T),B.update())}function te(B,T){let st=B.colorSpace,At=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||st!==ks&&st!==ti&&(Ee.getTransfer(st)===Fe?(At!==On||xt!==rn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",st)),T}function ee(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=dt,this.resetTextureUnits=j,this.getTextureUnits=H,this.setTextureUnits=lt,this.setTexture2D=vt,this.setTexture2DArray=Rt,this.setTexture3D=_t,this.setTextureCube=yt,this.rebindTextures=zn,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Bt,this.dispose=W}function gv(i,t){function e(n,s=ti){let r,a=Ee.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===dh)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===On)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Bn)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===Ma||n===Sa||n===ba||n===wa)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===yl||n===Ml||n===Sl||n===bl||n===Aa||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===yl)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Tl||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===kl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Hl||n===Ta||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:xv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,g=null,c=null,x=null,y=null,_=typeof XRWebGLBinding<"u",m=new zh,f={},M=e.getContextAttributes(),L=null,E=null,R=[],I=[],d=new ye,p=null,C=null,A=new Un;A.viewport=new de;let O=new Un;O.viewport=new de;let D=[A,O],N=new nl,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let vt=R[nt];return vt===void 0&&(vt=new Er,R[nt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(nt){let vt=R[nt];return vt===void 0&&(vt=new Er,R[nt]=vt),vt.getGripSpace()},this.getHand=function(nt){let vt=R[nt];return vt===void 0&&(vt=new Er,R[nt]=vt),vt.getHandSpace()};function K(nt){let vt=I.indexOf(nt.inputSource);if(vt===-1)return;let Rt=R[vt];Rt!==void 0&&(Rt.update(nt.inputSource,nt.frame,h||a),Rt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function J(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let nt=0;nt<R.length;nt++){let vt=I[nt];vt!==null&&(I[nt]=null,R[nt].disconnect(vt))}U=null,W=null,m.reset();for(let nt in f)delete f[nt];if(t.setRenderTarget(L),x=null,c=null,g=null,s=null,E=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(d.width,d.height,!1),C!==null){let nt=C.camera;nt.fov=C.fov,nt.zoom=C.zoom,nt.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(nt){h=nt},this.getBaseLayer=function(){return c!==null?c:x},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),M.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,_t=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?Zi:Yi,_t=M.stencil?Xs:Si);let Ft={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};g=this.getBinding(),c=g.createProjectionLayer(Ft),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),E=new bn(c.textureWidth,c.textureHeight,{format:On,type:rn,depthTexture:new yi(c.textureWidth,c.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new bn(x.framebufferWidth,x.framebufferHeight,{format:On,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(nt){for(let vt=0;vt<nt.removed.length;vt++){let Rt=nt.removed[vt],_t=I.indexOf(Rt);_t>=0&&(I[_t]=null,R[_t].disconnect(Rt))}for(let vt=0;vt<nt.added.length;vt++){let Rt=nt.added[vt],_t=I.indexOf(Rt);if(_t===-1){for(let Ft=0;Ft<R.length;Ft++)if(Ft>=I.length){I.push(Rt),_t=Ft;break}else if(I[Ft]===null){I[Ft]=Rt,_t=Ft;break}if(_t===-1)break}let yt=R[_t];yt&&yt.connect(Rt)}}function $(nt,vt){vt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(vt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let vt=nt.near,Rt=nt.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),N.near=O.near=A.near=vt,N.far=O.far=A.far=Rt,(U!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,W=N.far),N.layers.mask=nt.layers.mask|6,A.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;let _t=nt.parent,yt=N.cameras;$(N,_t);for(let Ft=0;Ft<yt.length;Ft++)$(yt[Ft],_t);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&nt.isPerspectiveCamera&&(C={camera:nt,fov:nt.fov,zoom:nt.zoom}),j(nt,N,_t)};function j(nt,vt,Rt){Rt===null?nt.matrix.copy(vt.matrixWorld):(nt.matrix.copy(Rt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(vt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(vt.projectionMatrix),nt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=No*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&x===null))return l},this.setFoveation=function(nt){l=nt,c!==null&&(c.fixedFoveation=nt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(nt){return f[nt]};let H=null;function lt(nt,vt){if(u=vt.getViewerPose(h||a),y=vt,u!==null){let Rt=u.views;x!==null&&(t.setRenderTargetFramebuffer(E,x.framebuffer),t.setRenderTarget(E));let _t=!1;Rt.length!==N.cameras.length&&(N.cameras.length=0,_t=!0);for(let $t=0;$t<Rt.length;$t++){let Le=Rt[$t],Be=null;if(x!==null)Be=x.getViewport(Le);else{let pn=g.getViewSubImage(c,Le);Be=pn.viewport,$t===0&&(t.setRenderTargetTextures(E,pn.colorTexture,pn.depthStencilTexture),t.setRenderTarget(E))}let ve=D[$t];ve===void 0&&(ve=new Un,ve.layers.enable($t),ve.viewport=new de,D[$t]=ve),ve.matrix.fromArray(Le.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Le.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Be.x,Be.y,Be.width,Be.height),$t===0&&(N.matrix.copy(ve.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_t===!0&&N.cameras.push(ve)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let $t=g.getDepthInformation(Rt[0]);$t&&$t.isValid&&$t.texture&&m.init($t,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),g=n.getBinding();for(let $t=0;$t<Rt.length;$t++){let Le=Rt[$t].camera;if(Le){let Be=f[Le];Be||(Be=new pa,f[Le]=Be);let ve=g.getCameraImage(Le);Be.sourceTexture=ve}}}}for(let Rt=0;Rt<R.length;Rt++){let _t=I[Rt],yt=R[Rt];_t!==null&&yt!==void 0&&yt.update(_t,vt,h||a)}H&&H(nt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),y=null}let dt=new ed;dt.setAnimationLoop(lt),this.setAnimationLoop=function(nt){H=nt},this.dispose=function(){}}},_v=new Oe,ud=new he;ud.set(-1,0,0,0,1,0,0,0,1);function yv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Sh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,L,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),g(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),c(m,f),f.isMeshPhysicalMaterial&&x(m,f,E)):f.isMeshMatcapMaterial?(r(m,f),y(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,L):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Fn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Fn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),L=M.envMap,E=M.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(E)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ud),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,L){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=L*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function g(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function c(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function x(m,f,M){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mv(i,t,e,n){let s={},r={};function a(M,L){let E=L.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,L){let E=s[M.id];E===void 0&&(y(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",m));let R=L.program;n.updateUBOMapping(M,R);let I=t.render.frame;r[M.id]!==I&&(h(M),r[M.id]=I)}function l(M){let L=i.createBuffer(),E=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function h(M){let L=s[M.id],E=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let I=0,d=E.length;I<d;I++){let p=E[I];if(Array.isArray(p))for(let C=0,A=p.length;C<A;C++)u(p[C],I,C,R);else u(p,I,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,L,E,R){if(c(M,L,E,R)===!0){let I=M.__offset,d=M.value;if(Array.isArray(d)){let p=0;for(let C=0;C<d.length;C++){let A=d[C],O=_(A,!0);g(A,M.__data,p),p+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,M.__data)}}function g(M,L,E){typeof M=="number"||typeof M=="boolean"?L[E]=M:M.isMatrix3?(L[E]=M.elements[0],L[E+1]=M.elements[1],L[E+2]=M.elements[2],L[E+3]=0,L[E+4]=M.elements[3],L[E+5]=M.elements[4],L[E+6]=M.elements[5],L[E+7]=0,L[E+8]=M.elements[6],L[E+9]=M.elements[7],L[E+10]=M.elements[8],L[E+11]=0):ArrayBuffer.isView(M)?L.set(M.subarray(0,L.length-E),E):M.toArray(L,E)}function c(M,L,E,R){let I=M.value,d=L+"_"+E;if(Array.isArray(I)){R[d]===void 0&&(R[d]=[]);let p=R[d],C=!1;for(let A=0;A<I.length;A++)x(I[A],p,A)===!0&&(C=!0);return C}return x(I,R,d)}function x(M,L,E){if(L[E]===void 0)return typeof M=="number"||typeof M=="boolean"?L[E]=M:ArrayBuffer.isView(M)?L[E]=M.slice():L[E]=M.clone(),!0;{let R=L[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return L[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function y(M){let L=M.uniforms,E=0,R=16;for(let d=0,p=L.length;d<p;d++){let C=Array.isArray(L[d])?L[d]:[L[d]];for(let A=0,O=C.length;A<O;A++){let D=C[A],N=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(L[d])||Array.isArray(D.value),W=E;for(let J=0,rt=N.length;J<rt;J++){let $=N[J],j=_($,U),H=E%R,lt=H%j.boundary,dt=H+lt;E+=lt,dt!==0&&R-dt<j.storage&&(E+=R-dt),J===0&&(W=E),E+=j.storage}let K=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new K((E-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let I=E%R;return I>0&&(E+=R-I),M.__size=E,M.__cache={},this}function _(M,L){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",M),L===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let L=M.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function bv(){return Ui===null&&(Ui=new ai(Sv,16,16,wi,bi),Ui.name="DFG_LUT",Ui.minFilter=qe,Ui.magFilter=qe,Ui.wrapS=Ri,Ui.wrapT=Ri,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var $l=class{constructor(t={}){let{canvas:e=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:c=!1,outputBufferType:x=rn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let _=x,m=new Set([pl,dl,fl]),f=new Set([rn,Si,As,Xs,hl,ul]),M=new Uint32Array(4),L=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},R=null,I=null,d=[],p=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,O=!1,D=null,N=null,U=null,W=null;this._outputColorSpace=Zn;let K=0,J=0,rt=null,$=-1,j=null,H=new de,lt=new de,dt=null,nt=new Ie(0),vt=0,Rt=e.width,_t=e.height,yt=1,Ft=null,Me=null,$t=new de(0,0,Rt,_t),Le=new de(0,0,Rt,_t),Be=!1,ve=new Gs,pn=new Bo,an=!1,wn=!1,He=new Oe,Xn=new it,cn=new de,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zn=!1;function jt(){return rt===null?yt:1}let Z=n;function Nn(P,q){return e.getContext(P,q)}let le,We,Bt,Ze,te,ee,B,T,st,At,xt,Nt,It,ft,pt,Dt,V,gt,ct,Lt,bt,Ct,Zt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",zt,!1),Z===null){let q="webgl2";if(Z=Nn(q,P),Z===null)throw Nn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(P){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),oe("WebGLRenderer: "+P.message),P}function fe(){le=new Dx(Z),le.init(),bt=new gv(Z,le),We=new bx(Z,le,t,bt),Bt=new pv(Z,le),We.reversedDepthBuffer&&c&&Bt.buffers.depth.setReversed(!0),N=Z.createFramebuffer(),U=Z.createFramebuffer(),W=Z.createFramebuffer(),Ze=new Ox(Z),te=new tv,ee=new mv(Z,le,Bt,te,We,bt,Ze),B=new Nx(A),T=new zm(Z),Ct=new Mx(Z,T),st=new Ux(Z,T,Ze,Ct),At=new zx(Z,st,T,Ct,Ze),gt=new Bx(Z,We,ee),pt=new wx(te),xt=new j1(A,B,le,We,Ct,pt),Nt=new yv(A,te),It=new nv,ft=new lv(le),V=new yx(A,B,Bt,At,y,l),Dt=new dv(A,At,We),Zt=new Mv(Z,Ze,We,Bt),ct=new Sx(Z,le,Ze),Lt=new Fx(Z,le,Ze),Ze.programs=xt.programs,A.capabilities=We,A.extensions=le,A.properties=te,A.renderLists=It,A.shadowMap=Dt,A.state=Bt,A.info=Ze}_!==rn&&(C=new Gx(_,e.width,e.height,o,s,r));let Tt=new kh(A,Z);this.xr=Tt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let P=le.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=le.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(P){P!==void 0&&(yt=P,this.setSize(Rt,_t,!1))},this.getSize=function(P){return P.set(Rt,_t)},this.setSize=function(P,q,ot=!0){if(Tt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=P,_t=q,e.width=Math.floor(P*yt),e.height=Math.floor(q*yt),ot===!0&&(e.style.width=P+"px",e.style.height=q+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(Rt*yt,_t*yt).floor()},this.setDrawingBufferSize=function(P,q,ot){Rt=P,_t=q,yt=ot,e.width=Math.floor(P*ot),e.height=Math.floor(q*ot),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(_===rn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(H)},this.getViewport=function(P){return P.copy($t)},this.setViewport=function(P,q,ot,et){P.isVector4?$t.set(P.x,P.y,P.z,P.w):$t.set(P,q,ot,et),Bt.viewport(H.copy($t).multiplyScalar(jt()).round())},this.getScissor=function(P){return P.copy(Le)},this.setScissor=function(P,q,ot,et){P.isVector4?Le.set(P.x,P.y,P.z,P.w):Le.set(P,q,ot,et),Bt.scissor(lt.copy(Le).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(P){Bt.setScissorTest(Be=P)},this.setOpaqueSort=function(P){Ft=P},this.setTransparentSort=function(P){Me=P},this.getClearColor=function(P){return P.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ot=!0){let et=0;if(P){let at=!1;if(rt!==null){let Ut=rt.texture.format;at=m.has(Ut)}if(at){let Ut=rt.texture.type,Xt=f.has(Ut),Ot=V.getClearColor(),kt=V.getClearAlpha(),Wt=Ot.r,ce=Ot.g,xe=Ot.b;Xt?(M[0]=Wt,M[1]=ce,M[2]=xe,M[3]=kt,Z.clearBufferuiv(Z.COLOR,0,M)):(L[0]=Wt,L[1]=ce,L[2]=xe,L[3]=kt,Z.clearBufferiv(Z.COLOR,0,L))}else et|=Z.COLOR_BUFFER_BIT}q&&(et|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&Z.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),D=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),V.dispose(),It.dispose(),ft.dispose(),ee.dispose(),te.dispose(),B.dispose(),At.dispose(),st.dispose(),Ct.dispose(),Zt.dispose(),xt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",kr),Tt.removeEventListener("sessionend",Js),Gn.stop()};function Jt(P){P.preventDefault(),ra("WebGLRenderer: Context Lost."),O=!0}function ue(){ra("WebGLRenderer: Context Restored."),O=!1;let P=Ze.autoReset,q=Dt.enabled,ot=Dt.autoUpdate,et=Dt.needsUpdate,at=Dt.type;fe(),Ze.autoReset=P,Dt.enabled=q,Dt.autoUpdate=ot,Dt.needsUpdate=et,Dt.type=at}function zt(P){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Re(P){let q=P.target;q.removeEventListener("dispose",Re),hn(q)}function hn(P){kn(P),te.remove(P)}function kn(P){let q=te.get(P).programs;q!==void 0&&(q.forEach(function(ot){xt.releaseProgram(ot)}),P.isShaderMaterial&&xt.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ot,et,at,Ut){q===null&&(q=Ln);let Xt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ot=Ba(P,q,ot,et,at);Bt.setMaterial(et,Xt);let kt=ot.index,Wt=1;if(et.wireframe===!0){if(kt=st.getWireframeAttribute(ot),kt===void 0)return;Wt=2}let ce=ot.drawRange,xe=ot.attributes.position,qt=ce.start*Wt,_e=(ce.start+ce.count)*Wt;Ut!==null&&(qt=Math.max(qt,Ut.start*Wt),_e=Math.min(_e,(Ut.start+Ut.count)*Wt)),kt!==null?(qt=Math.max(qt,0),_e=Math.min(_e,kt.count)):xe!=null&&(qt=Math.max(qt,0),_e=Math.min(_e,xe.count));let Je=_e-qt;if(Je<0||Je===1/0)return;Ct.setup(at,et,Ot,ot,kt);let De,Ue=ct;if(kt!==null&&(De=T.get(kt),Ue=Lt,Ue.setIndex(De)),at.isMesh)et.wireframe===!0?(Bt.setLineWidth(et.wireframeLinewidth*jt()),Ue.setMode(Z.LINES)):Ue.setMode(Z.TRIANGLES);else if(at.isLine){let on=et.linewidth;on===void 0&&(on=1),Bt.setLineWidth(on*jt()),at.isLineSegments?Ue.setMode(Z.LINES):at.isLineLoop?Ue.setMode(Z.LINE_LOOP):Ue.setMode(Z.LINE_STRIP)}else at.isPoints?Ue.setMode(Z.POINTS):at.isSprite&&Ue.setMode(Z.TRIANGLES);if(at.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ue.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let on=at._multiDrawStarts,Yt=at._multiDrawCounts,un=at._multiDrawCount,Ae=kt?T.get(kt).bytesPerElement:1,Qe=te.get(et).currentProgram.getUniforms();for(let mn=0;mn<un;mn++)Qe.setValue(Z,"_gl_DrawID",mn),Ue.render(on[mn]/Ae,Yt[mn])}else if(at.isInstancedMesh)Ue.renderInstances(qt,Je,at.count);else if(ot.isInstancedBufferGeometry){let on=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Yt=Math.min(ot.instanceCount,on);Ue.renderInstances(qt,Je,Yt)}else Ue.render(qt,Je)};function Br(P,q,ot,et){D!==null&&P.isNodeMaterial&&D.setObject(et,P),an===!0&&pt.setState(P,ot,!1),P.transparent===!0&&P.side===vn&&P.forceSinglePass===!1?(P.side=Fn,P.needsUpdate=!0,Cs(P,q,et),P.side=ws,P.needsUpdate=!0,Cs(P,q,et),P.side=vn):Cs(P,q,et)}this.compile=function(P,q,ot=null){ot===null&&(ot=P),D!==null&&D.renderStart(P,q,ot),I=ft.get(ot),I.init(q),p.push(I),ot.traverseVisible(function(at){at.isLight&&at.layers.test(q.layers)&&(I.pushLight(at),at.castShadow&&I.pushShadow(at))}),P!==ot&&P.traverseVisible(function(at){at.isLight&&at.layers.test(q.layers)&&(I.pushLight(at),at.castShadow&&I.pushShadow(at))}),I.setupLights(),D!==null&&D.updateLights(I.state.lightsArray),wn=this.localClippingEnabled,an=pt.init(this.clippingPlanes,wn),an===!0&&pt.setGlobalState(this.clippingPlanes,q),D!==null&&Dt.render(I.state.shadowsArray,ot,q);let et=new Set;return P.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ut=at.material;if(Ut)if(Array.isArray(Ut))for(let Xt=0;Xt<Ut.length;Xt++){let Ot=Ut[Xt];Br(Ot,ot,q,at),et.add(Ot)}else Br(Ut,ot,q,at),et.add(Ut)}),I=p.pop(),D!==null&&D.renderEnd(),et},this.compileAsync=function(P,q,ot=null){let et=this.compile(P,q,ot);return new Promise(at=>{function Ut(){if(et.forEach(function(Xt){let kt=te.get(Xt).currentProgram;(kt===void 0||kt.isReady())&&et.delete(Xt)}),et.size===0){at(P);return}setTimeout(Ut,10)}le.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Zs=null;function zr(P){Zs&&Zs(P)}function kr(){Gn.stop()}function Js(){Gn.start()}let Gn=new ed;Gn.setAnimationLoop(zr),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(P){Zs=P,Tt.setAnimationLoop(P),P===null?Gn.stop():Gn.start()},Tt.addEventListener("sessionstart",kr),Tt.addEventListener("sessionend",Js),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;D!==null&&D.renderStart(P,q);let ot=Tt.enabled===!0&&Tt.isPresenting===!0,et=C!==null&&(rt===null||ot)&&C.begin(A,rt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(q),q=Tt.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,q,rt),I=ft.get(P,p.length),I.init(q),I.state.textureUnits=ee.getTextureUnits(),p.push(I),He.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?pn.setFromArrayCamera(q):ve.setFromProjectionMatrix(He,si,q.reversedDepth),wn=this.localClippingEnabled,an=pt.init(this.clippingPlanes,wn),R=It.get(P,d.length),R.init(),d.push(R),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let Xt=A.xr.getDepthSensingMesh();Xt!==null&&Bi(Xt,q,-1/0,A.sortObjects)}Bi(P,q,0,A.sortObjects),R.finish(),D!==null&&D.updateLights(I.state.lightsArray),A.sortObjects===!0&&R.sort(Ft,Me),zn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,zn&&V.addToRenderList(R,P),this.info.autoReset===!0&&this.info.reset(),an===!0&&pt.beginShadows();let at=I.state.shadowsArray;if(Dt.render(at,P,q),an===!0&&pt.endShadows(),(et&&C.hasRenderPass())===!1){let Xt=R.opaque,Ot=R.transmissive;if(I.setupLights(),q.isArrayCamera){let kt=q.cameras;if(Ot.length>0)for(let Wt=0,ce=kt.length;Wt<ce;Wt++){let xe=kt[Wt];Qs(Xt,Ot,P,xe)}zn&&V.render(P);for(let Wt=0,ce=kt.length;Wt<ce;Wt++){let xe=kt[Wt];Ai(R,P,xe,xe.viewport)}}else Ot.length>0&&Qs(Xt,Ot,P,q),zn&&V.render(P),Ai(R,P,q)}rt!==null&&J===0&&(ee.updateMultisampleRenderTarget(rt),ee.updateRenderTargetMipmap(rt)),et&&C.end(A),P.isScene===!0&&P.onAfterRender(A,P,q),Ct.resetDefaultState(),$=-1,j=null,p.pop(),p.length>0?(I=p[p.length-1],ee.setTextureUnits(I.state.textureUnits),an===!0&&pt.setGlobalState(A.clippingPlanes,I.state.camera)):I=null,d.pop(),d.length>0?R=d[d.length-1]:R=null,D!==null&&D.renderEnd()};function Bi(P,q,ot,et){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ot=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)I.pushLight(P),P.castShadow&&I.pushShadow(P);else if(P.isSprite){let Xt=q.isArrayCamera?pn:ve;if(!P.frustumCulled||P.intersectsFrustum(Xt)){et&&cn.setFromMatrixPosition(P.matrixWorld).applyMatrix4(He);let Ot=At.update(P),kt=P.material;kt.visible&&R.push(P,Ot,kt,ot,cn.z,null,q)}}else if(P.isMesh||P.isLine||P.isPoints){let Xt=q.isArrayCamera?pn:ve;if(!P.frustumCulled||P.intersectsFrustum(Xt)){let Ot=At.update(P),kt=P.material;if(et&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),cn.copy(P.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),cn.copy(Ot.boundingSphere.center)),cn.applyMatrix4(P.matrixWorld).applyMatrix4(He)),Array.isArray(kt)){let Wt=Ot.groups;for(let ce=0,xe=Wt.length;ce<xe;ce++){let qt=Wt[ce],_e=kt[qt.materialIndex];_e&&_e.visible&&R.push(P,Ot,_e,ot,cn.z,qt,q)}}else kt.visible&&R.push(P,Ot,kt,ot,cn.z,null,q)}}}let Ut=P.children;for(let Xt=0,Ot=Ut.length;Xt<Ot;Xt++)Bi(Ut[Xt],q,ot,et)}function Ai(P,q,ot,et){let{opaque:at,transmissive:Ut,transparent:Xt}=P;I.setupLightsView(ot),an===!0&&pt.setGlobalState(A.clippingPlanes,ot),et&&Bt.viewport(H.copy(et)),at.length>0&&An(at,q,ot),Ut.length>0&&An(Ut,q,ot),Xt.length>0&&An(Xt,q,ot),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Qs(P,q,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[et.id]===void 0){let qt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[et.id]=new bn(1,1,{generateMipmaps:!0,type:qt?bi:rn,minFilter:oi,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Ut=I.state.transmissionRenderTarget[et.id],Xt=et.viewport||H;Ut.setSize(Xt.z*A.transmissionResolutionScale,Xt.w*A.transmissionResolutionScale);let Ot=A.getRenderTarget(),kt=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(Ut),A.getClearColor(nt),vt=A.getClearAlpha(),vt<1&&A.setClearColor(16777215,.5),A.clear(),zn&&V.render(ot);let ce=A.toneMapping;A.toneMapping=Ni;let xe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),I.setupLightsView(et),an===!0&&pt.setGlobalState(A.clippingPlanes,et),An(P,ot,et),ee.updateMultisampleRenderTarget(Ut),ee.updateRenderTargetMipmap(Ut),le.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _e=0,Je=q.length;_e<Je;_e++){let De=q[_e],{object:Ue,geometry:on,material:Yt,group:un}=De;if(Yt.side===vn&&Ue.layers.test(et.layers)){let Ae=Yt.side;Yt.side=Fn,Yt.needsUpdate=!0,Gr(Ue,ot,et,on,Yt,un),Yt.side=Ae,Yt.needsUpdate=!0,qt=!0}}qt===!0&&(ee.updateMultisampleRenderTarget(Ut),ee.updateRenderTargetMipmap(Ut))}A.setRenderTarget(Ot,kt,Wt),A.setClearColor(nt,vt),xe!==void 0&&(et.viewport=xe),A.toneMapping=ce}function An(P,q,ot){let et=q.isScene===!0?q.overrideMaterial:null;for(let at=0,Ut=P.length;at<Ut;at++){let Xt=P[at],{object:Ot,geometry:kt,group:Wt}=Xt,ce=Xt.material;ce.allowOverride===!0&&et!==null&&(ce=et),Ot.layers.test(ot.layers)&&Gr(Ot,q,ot,kt,ce,Wt)}}function Gr(P,q,ot,et,at,Ut){D!==null&&at.isNodeMaterial&&D.setObject(P,at),P.onBeforeRender(A,q,ot,et,at,Ut),P.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),at.onBeforeRender(A,q,ot,et,P,Ut),at.transparent===!0&&at.side===vn&&at.forceSinglePass===!1?(at.side=Fn,at.needsUpdate=!0,A.renderBufferDirect(ot,q,et,at,P,Ut),at.side=ws,at.needsUpdate=!0,A.renderBufferDirect(ot,q,et,at,P,Ut),at.side=vn):A.renderBufferDirect(ot,q,et,at,P,Ut),P.onAfterRender(A,q,ot,et,at,Ut)}function ui(P){let q=0;for(let ot of P)ot.texture!==null&&q++;return q}function Cs(P,q,ot){q.isScene!==!0&&(q=Ln);let et=te.get(P),at=I.state.lights,Ut=I.state.shadowsArray,Xt=at.state.version,Ot=xt.getParameters(P,at.state,Ut,q,ot,I.state.lightProbeGridArray),kt=xt.getProgramCacheKey(Ot),Wt=et.programs;et.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,et.fog=q.fog;let ce=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;et.envMap=B.get(P.envMap||et.environment,ce),et.envMapRotation=et.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",Re),Wt=new Map,et.programs=Wt,et.programVariants=new Map);let xe=Wt.get(kt);if(xe!==void 0){if(et.currentProgram===xe&&et.lightsStateVersion===Xt)return ei(P,Ot),xe}else Ot.uniforms=xt.getUniforms(P),D!==null&&P.isNodeMaterial&&D.build(P,ot,Ot),P.onBeforeCompile(Ot,A),xe=xt.acquireProgram(Ot,kt),Wt.set(kt,xe),et.uniforms=Ot.uniforms;let qt=et.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qt.clippingPlanes=pt.uniform),ei(P,Ot),et.needsLights=pe(P),et.lightsStateVersion=Xt,et.needsLights&&(qt.ambientLightColor.value=at.state.ambient,qt.lightProbe.value=at.state.probe,qt.sunLights.value=at.state.sun,qt.sunLightShadows.value=at.state.sunShadow,qt.directionalLights.value=at.state.directional,qt.directionalLightShadows.value=at.state.directionalShadow,qt.spotLights.value=at.state.spot,qt.spotLightShadows.value=at.state.spotShadow,qt.rectAreaLights.value=at.state.rectArea,qt.ltc_1.value=at.state.rectAreaLTC1,qt.ltc_2.value=at.state.rectAreaLTC2,qt.pointLights.value=at.state.point,qt.pointLightShadows.value=at.state.pointShadow,qt.hemisphereLights.value=at.state.hemi,qt.sunShadowMatrix.value=at.state.sunShadowMatrix,qt.sunShadowCascade.value=at.state.sunShadowCascade,qt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,qt.spotLightMatrix.value=at.state.spotLightMatrix,qt.spotLightMap.value=at.state.spotLightMap,qt.pointShadowMatrix.value=at.state.pointShadowMatrix),et.numLightProbeGrids=ui(I.state.lightProbeGridArray),et.currentProgram=xe,et.uniformsList=null,xe}function Vn(P,q,ot,et,at){let Ut=te.get(P),Xt=Ut.currentProgram.id+","+et+","+at,Ot=Ut.programVariants.get(Xt);return Ot===void 0?(Ot=Cs(P,q,ot),Ut.programVariants.set(Xt,Ot)):(Ut.currentProgram=Ot,Ut.uniformsList=null,Ut.outputColorSpace=et,Ut.toneMapping=at),Ot}function es(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Dr.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function ei(P,q){let ot=te.get(P);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function Ba(P,q,ot,et,at){q.isScene!==!0&&(q=Ln),ee.resetTextureUnits();let Ut=q.fog,Xt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?q.environment:null,Ot=rt===null?A.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ee.workingColorSpace,kt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Wt=B.get(et.envMap||Xt,kt),ce=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,xe=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),qt=!!ot.morphAttributes.position,_e=!!ot.morphAttributes.normal,Je=!!ot.morphAttributes.color,De=Ni;et.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(De=A.toneMapping);let Ue=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,on=Ue!==void 0?Ue.length:0,Yt=te.get(et),un=I.state.lights;if(an===!0&&(wn===!0||P!==j)){let ae=P===j&&et.id===$;pt.setState(et,P,ae)}let Ae=!1,Qe=!1;et.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==un.state.version||at.isBatchedMesh&&Yt.batching===!1||!at.isBatchedMesh&&Yt.batching===!0||at.isBatchedMesh&&Yt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Yt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Yt.instancing===!1||!at.isInstancedMesh&&Yt.instancing===!0||at.isSkinnedMesh&&Yt.skinning===!1||!at.isSkinnedMesh&&Yt.skinning===!0||at.isInstancedMesh&&Yt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Yt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Yt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Yt.instancingMorph===!1&&at.morphTexture!==null||Yt.envMap!==Wt||et.fog===!0&&Yt.fog!==Ut||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==pt.numPlanes||Yt.numIntersection!==pt.numIntersection)||Yt.vertexAlphas!==ce||Yt.vertexTangents!==xe||Yt.morphTargets!==qt||Yt.morphNormals!==_e||Yt.morphColors!==Je||Yt.morphTargetsCount!==on||Yt.numLightProbeGrids!==ui(I.state.lightProbeGridArray)?Ae=!0:(Yt.outputColorSpace!==Ot||Yt.toneMapping!==De)&&(Qe=!0):(Ae=!0,Yt.__version=et.version);let mn=Yt.currentProgram;(Ae===!0||Qe===!0)&&(mn=Qe===!0?Vn(et,q,at,Ot,De):Cs(et,q,at),D&&et.isNodeMaterial&&D.onUpdateProgram(et,mn,Yt));let Ps=!1,ni=!1,gn=!1,Se=mn.getUniforms(),en=Yt.uniforms;if(Bt.useProgram(mn.program)&&(Ps=!0,ni=!0,gn=!0),et.id!==$&&($=et.id,ni=!0),Ps||j!==P){Bt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Se.setValue(Z,"projectionMatrix",P.projectionMatrix),Se.setValue(Z,"viewMatrix",P.matrixWorldInverse);let je=Se.map.cameraPosition;je!==void 0&&je.setValue(Z,Xn.setFromMatrixPosition(P.matrixWorld)),We.logarithmicDepthBuffer&&Se.setValue(Z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Se.setValue(Z,"isOrthographic",P.isOrthographicCamera===!0),j!==P&&(j=P,ni=!0,gn=!0)}if(Yt.needsLights&&(un.state.sunShadowMap.length>0&&Se.setValue(Z,"sunShadowMap",un.state.sunShadowMap,ee),un.state.directionalShadowMap.length>0&&Se.setValue(Z,"directionalShadowMap",un.state.directionalShadowMap,ee),un.state.spotShadowMap.length>0&&Se.setValue(Z,"spotShadowMap",un.state.spotShadowMap,ee),un.state.pointShadowMap.length>0&&Se.setValue(Z,"pointShadowMap",un.state.pointShadowMap,ee)),at.isSkinnedMesh){Se.setOptional(Z,at,"bindMatrix"),Se.setOptional(Z,at,"bindMatrixInverse");let ae=at.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Se.setValue(Z,"boneTexture",ae.boneTexture,ee))}at.isBatchedMesh&&(Se.setOptional(Z,at,"batchingTexture"),Se.setValue(Z,"batchingTexture",at._matricesTexture,ee),Se.setOptional(Z,at,"batchingIdTexture"),Se.setValue(Z,"batchingIdTexture",at._indirectTexture,ee),Se.setOptional(Z,at,"batchingColorTexture"),at._colorsTexture!==null&&Se.setValue(Z,"batchingColorTexture",at._colorsTexture,ee));let qn=ot.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&gt.update(at,ot,mn),(ni||Yt.receiveShadow!==at.receiveShadow)&&(Yt.receiveShadow=at.receiveShadow,Se.setValue(Z,"receiveShadow",at.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&q.environment!==null&&(en.envMapIntensity.value=q.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=bv()),ni){if(Se.setValue(Z,"toneMappingExposure",A.toneMappingExposure),Yt.needsLights&&za(en,gn),Ut&&et.fog===!0&&Nt.refreshFogUniforms(en,Ut),Nt.refreshMaterialUniforms(en,et,yt,_t,I.state.transmissionRenderTarget[P.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let ae=E,je=0;for(let Mn of I.state.lightProbeGridArray)Mn.texture!==null&&(ae.textures[je]=Mn.texture,ae.min[je]=Mn.boundingBox.min,ae.max[je]=Mn.boundingBox.max,ae.resolution[je]=Mn.resolution,je++);for(let Mn in ae)ae[Mn].length=je;en.probesSH.value=ae.textures,en.probesMin.value=ae.min,en.probesMax.value=ae.max,en.probesResolution.value=ae.resolution}Dr.upload(Z,es(Yt),en,ee)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Dr.upload(Z,es(Yt),en,ee),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Se.setValue(Z,"center",at.center),Se.setValue(Z,"modelViewMatrix",at.modelViewMatrix),Se.setValue(Z,"normalMatrix",at.normalMatrix),Se.setValue(Z,"modelMatrix",at.matrixWorld),et.uniformsGroups!==void 0){let ae=et.uniformsGroups;for(let je=0,Mn=ae.length;je<Mn;je++){let Vr=ae[je];Zt.update(Vr,mn),Zt.bind(Vr,mn)}}return mn}function za(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function pe(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(P,q,ot){let et=te.get(P);et.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),te.get(P.texture).__webglTexture=q,te.get(P.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let ot=te.get(P);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,ot=0){rt=P,K=q,J=ot;let et=null,at=!1,Ut=!1;if(P){let Ot=te.get(P);if(Ot.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(Z.FRAMEBUFFER,Ot.__webglFramebuffer),H.copy(P.viewport),lt.copy(P.scissor),dt=P.scissorTest,Bt.viewport(H),Bt.scissor(lt),Bt.setScissorTest(dt),$=-1;return}else if(Ot.__webglFramebuffer===void 0)ee.setupRenderTarget(P);else if(Ot.__hasExternalTextures)ee.rebindTextures(P,te.get(P.texture).__webglTexture,te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ce=P.depthTexture;if(Ot.__boundDepthTexture!==ce){if(ce!==null&&te.has(ce)&&(P.width!==ce.image.width||P.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(P)}}let kt=P.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ut=!0);let Wt=te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[q])?et=Wt[q][ot]:et=Wt[q],at=!0):P.samples>0&&ee.useMultisampledRTT(P)===!1?et=te.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?et=Wt[ot]:et=Wt,H.copy(P.viewport),lt.copy(P.scissor),dt=P.scissorTest}else H.copy($t).multiplyScalar(yt).floor(),lt.copy(Le).multiplyScalar(yt).floor(),dt=Be;if(ot!==0&&(et=N),Bt.bindFramebuffer(Z.FRAMEBUFFER,et)&&Bt.drawBuffers(P,et),Bt.viewport(H),Bt.scissor(lt),Bt.setScissorTest(dt),at){let Ot=te.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ot.__webglTexture,ot)}else if(Ut){let Ot=q;for(let kt=0;kt<P.textures.length;kt++){let Wt=te.get(P.textures[kt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+kt,Wt.__webglTexture,ot,Ot)}}else if(P!==null&&ot!==0){let Ot=te.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ot.__webglTexture,ot)}$=-1};function fi(P){let q=te.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=We.textureFormatReadable(P.format),q.__typeReadable=We.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,ot,et,at,Ut,Xt,Ot=0){if(!(P&&P.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt],Array.isArray(kt)&&(kt=kt[0])),kt){Bt.bindFramebuffer(Z.FRAMEBUFFER,kt);try{let Wt=P.textures[Ot],ce=Wt.format,xe=Wt.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ot);let qt=fi(Wt);if(qt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-et&&ot>=0&&ot<=P.height-at&&Z.readPixels(q,ot,et,at,bt.convert(ce),bt.convert(xe),Ut)}finally{let Wt=rt!==null?te.get(rt).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,q,ot,et,at,Ut,Xt,Ot=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt],Array.isArray(kt)&&(kt=kt[0])),kt)if(q>=0&&q<=P.width-et&&ot>=0&&ot<=P.height-at){Bt.bindFramebuffer(Z.FRAMEBUFFER,kt);let Wt=P.textures[Ot],ce=Wt.format,xe=Wt.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ot);let qt=fi(Wt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_e),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ut.byteLength,Z.STREAM_READ),Z.readPixels(q,ot,et,at,bt.convert(ce),bt.convert(xe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Je=rt!==null?te.get(rt).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,Je);let De=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Af(Z,De,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_e),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ut),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(_e),Z.deleteSync(De),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ot=0){let et=Math.pow(2,-ot),at=Math.floor(P.image.width*et),Ut=Math.floor(P.image.height*et),Xt=q!==null?q.x:0,Ot=q!==null?q.y:0;ee.setTexture2D(P,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ot,0,0,Xt,Ot,at,Ut),Bt.unbindTexture()},this.copyTextureToTexture=function(P,q,ot=null,et=null,at=0,Ut=0){let Xt,Ot,kt,Wt,ce,xe,qt,_e,Je,De=P.isCompressedTexture?P.mipmaps[Ut]:P.image;if(ot!==null)Xt=ot.max.x-ot.min.x,Ot=ot.max.y-ot.min.y,kt=ot.isBox3?ot.max.z-ot.min.z:1,Wt=ot.min.x,ce=ot.min.y,xe=ot.isBox3?ot.min.z:0;else{let Se=Math.pow(2,-at);Xt=Math.floor(De.width*Se),Ot=Math.floor(De.height*Se),P.isDataArrayTexture?kt=De.depth:P.isData3DTexture?kt=Math.floor(De.depth*Se):kt=1,Wt=0,ce=0,xe=0}et!==null?(qt=et.x,_e=et.y,Je=et.z):(qt=0,_e=0,Je=0);let Ue=bt.convert(q.format),on=bt.convert(q.type),Yt;q.isData3DTexture?(ee.setTexture3D(q,0),Yt=Z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ee.setTexture2DArray(q,0),Yt=Z.TEXTURE_2D_ARRAY):(ee.setTexture2D(q,0),Yt=Z.TEXTURE_2D),Bt.activeTexture(Z.TEXTURE0),Bt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,q.flipY),Bt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Bt.pixelStorei(Z.UNPACK_ALIGNMENT,q.unpackAlignment);let un=Bt.getParameter(Z.UNPACK_ROW_LENGTH),Ae=Bt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Qe=Bt.getParameter(Z.UNPACK_SKIP_PIXELS),mn=Bt.getParameter(Z.UNPACK_SKIP_ROWS),Ps=Bt.getParameter(Z.UNPACK_SKIP_IMAGES);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,De.width),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,De.height),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Wt),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,ce),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,xe);let ni=P.isDataArrayTexture||P.isData3DTexture,gn=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let Se=te.get(P),en=te.get(q),qn=te.get(Se.__renderTarget),ae=te.get(en.__renderTarget);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,qn.__webglFramebuffer),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let je=0;je<kt;je++)ni&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(P).__webglTexture,at,xe+je),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,te.get(q).__webglTexture,Ut,Je+je)),Z.blitFramebuffer(Wt,ce,Wt+Xt,ce+Ot,qt,_e,qt+Xt,_e+Ot,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(at!==0||P.isRenderTargetTexture||te.has(P)){let Se=te.get(P),en=te.get(q);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,U),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,W);for(let qn=0;qn<kt;qn++)ni?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Se.__webglTexture,at,xe+qn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Se.__webglTexture,at),gn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,en.__webglTexture,Ut,Je+qn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,en.__webglTexture,Ut),at!==0?Z.blitFramebuffer(Wt,ce,Wt+Xt,ce+Ot,qt,_e,qt+Xt,_e+Ot,Z.COLOR_BUFFER_BIT,Z.NEAREST):gn?Z.copyTexSubImage3D(Yt,Ut,qt,_e,Je+qn,Wt,ce,Xt,Ot):Z.copyTexSubImage2D(Yt,Ut,qt,_e,Wt,ce,Xt,Ot);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else gn?P.isDataTexture||P.isData3DTexture?Z.texSubImage3D(Yt,Ut,qt,_e,Je,Xt,Ot,kt,Ue,on,De.data):q.isCompressedArrayTexture?Z.compressedTexSubImage3D(Yt,Ut,qt,_e,Je,Xt,Ot,kt,Ue,De.data):Z.texSubImage3D(Yt,Ut,qt,_e,Je,Xt,Ot,kt,Ue,on,De):P.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ut,qt,_e,Xt,Ot,Ue,on,De.data):P.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ut,qt,_e,De.width,De.height,Ue,De.data):Z.texSubImage2D(Z.TEXTURE_2D,Ut,qt,_e,Xt,Ot,Ue,on,De);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,un),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Qe),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,mn),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ps),Ut===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Z.generateMipmap(Yt),Bt.unbindTexture()},this.initRenderTarget=function(P){te.get(P).__webglFramebuffer===void 0&&ee.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ee.setTextureCube(P,0):P.isData3DTexture?ee.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ee.setTexture2DArray(P,0):ee.setTexture2D(P,0),Bt.unbindTexture()},this.resetState=function(){K=0,J=0,rt=null,Bt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var La=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];var $e=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
uniform float uT,uMix,uPx;uniform vec3 uSun,uSunC,uSkyC,uGndC,uHaze,uEye;uniform vec2 uFog;uniform mat4 uShF,uShN;uniform vec4 uShP;uniform sampler2DShadow uMapF,uMapN;uniform vec4 uCloud[7];uniform vec4 uYa;uniform vec2 uYb;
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
vec3 out3(vec3 c){c=max(c,0.)*.60;float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.05),0.);c=c*(1.72*c+.075)/(c*(1.52*c+.50)+.095);return pow(clamp(c,0.,1.),vec3(.4545));}
/* the seasons (season.js): uYa = fresh green, coloured leaves, bare trees, snow; uYb = ploughed fields. Snow comes and goes in patches, n = 0 to 1 says which place is white first */
const vec3 SNOW=vec3(.58,.63,.71);
float patch2(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float white(float n){return uYa.w<=0.?0.:smoothstep(n*.72,n*.72+.28,uYa.w);}
/* leaves by season; c = summer green, n = which tree (0 to 1), l = light and dark of the crown */
vec3 leaves(vec3 c,float n,float l){vec3 a=n<.20?vec3(.50,.345,.045):n<.42?vec3(.44,.205,.030):n<.62?vec3(.270,.200,.055):n<.78?vec3(.31,.090,.030):vec3(.185,.215,.050);c=mix(c,vec3(.155,.300,.050)*(.55+.75*l),uYa.x*.55);c=mix(c,a*(.50+.80*l),uYa.y*smoothstep(n*.45,n*.45+.4,uYa.y)*.94);return mix(c,mix(vec3(.165,.112,.070),vec3(.120,.098,.080),n)*(.45+.95*l),uYa.z*.95);}
/* a crown without leaves, seen from above: branches that fork twice (1 = wood, 0 = one sees the ground); a = size of a pixel */
float twigs(vec4 cr,float a){vec2 n=cr.gb*2.-1.;float r=length(n),id=cr.a*61.,k=3.+floor(fract(id)*3.),w=atan(n.y,n.x+1e-5);w+=.22*sin(w*2.+id)+.12*sin(w*3.+id*1.7)+.10*sin(r*7.+id*2.3);
 float u=abs(fract(w*k/6.28318+id*.71)-.5)*6.28318/k*r,v=u-.62*max(r-.20,0.),x=abs(abs(v)-.48*max(r-.46,0.)),y=abs(u-.40*max(r-.54,0.));
 return max(max(smoothstep(.050+a,.012,u+.030*r),smoothstep(.036+a,.008,abs(v))*.92),max(smoothstep(.028+a,.006,x),smoothstep(.028+a,.006,y))*.80)*smoothstep(1.06,.86,r);}
const vec3 BARK=vec3(.105,.068,.050),HAZEL=vec3(.250,.190,.150);
/* the sea that rises (rise.js). uRs: its level in metres, the height of its surface on this map, how high a storm drives it. under = from which level on a place is under water, sea2 = the level at a place */
uniform vec4 uRs;
#ifdef RISE
uniform sampler2D uRise,uSurge;
vec2 onMap(vec2 p){return vec2((p.x+190.)/390.,(205.-p.y)/377.);}
float under(vec2 u){return texture(uRise,u).r*25.5;}
float sea2(vec2 u){return uRs.x+uRs.z*texture(uSurge,u).r*6.4;}
bool gone(vec2 p){vec2 u=onMap(p);return under(u)<sea2(u);}
#endif
vec3 haze(vec3 c,vec3 p){float d=length(p-uEye),f=smoothstep(uFog.x,uFog.y,d);return mix(c,uHaze,f*f*.96);}
/* the realm of the player in the game by the clock: s = distance to its border, above zero inside (realm.js). The border is a bright line with a glow; outside lies the old map */
uniform sampler2D uRealT;uniform float uReal,uRealK,uRealG,uOld;
float realm(vec2 p){vec2 u=vec2((p.x+190.)/390.,(205.-p.y)/377.);if(min(u.x,u.y)<0.||max(u.x,u.y)>1.)return -14.;vec2 r=texture(uRealT,u).rg;r=(r-.5)*28.;return uRealK>=1.?r.y:max(r.x-uRealK*18.*uRealG,r.y-(1.-uRealK)*18.);}
/* what does not belong to the player yet is an old map on paper, drawn in ink with a little water colour. It comes alive where the border runs over it. out1: how much of the old map shows at a place, 0 to 1 */
const vec3 INK=vec3(.050,.027,.013);
float out1(vec2 p){if(uOld<=0.)return 0.;float s=realm(p)+.55*sin(p.x*.93+2.1*sin(p.y*.57))+.35*sin(p.y*1.71+1.7*sin(p.x*.83));return smoothstep(.1,-1.3,s)*uOld;}
vec3 paper(vec2 p){float a=.5+.27*sin(p.x*.041+1.7*sin(p.y*.029))+.23*sin(p.y*.063+1.9*sin(p.x*.023));return mix(vec3(.60,.385,.195),vec3(.80,.555,.315),a)*mix(vec3(1.),vec3(.17,.20,.31),uMix);}
vec3 wash(vec2 p,float n){return mix(vec3(.405,.560,.470),paper(p)*vec3(.56,.88,.98)/mix(vec3(1.),vec3(.17,.20,.31),uMix),.45)*(1.+.16*n)*mix(vec3(1.),vec3(.17,.20,.31),uMix);}      /* the sea on it */
/* a thing that stands on the old map: ink, with a breath of its own colour */
vec3 veil(vec3 c,vec2 p,float k){float m=out1(p)*k;if(m<=0.)return c;float g=dot(c,vec3(.3,.55,.15))/mix(1.,.40,uMix);vec3 w=paper(p);return mix(c,mix(INK*mix(1.,.5,uMix),w*1.16,smoothstep(.02,.58,g))*mix(vec3(1.),c/max(dot(c,vec3(.3,.55,.15)),.02),.26),m);}
vec3 rim(vec3 c,vec2 p,float px){if(uReal<=0.)return c;float s=realm(p),w=max(.30,px*1.5),day=mix(1.,.62,uMix);vec3 gold=vec3(1.85,1.10,.30);
 c=mix(c,c*vec3(1.22,1.06,.76)+gold*.13*day,exp(-max(s,0.)/3.4)*smoothstep(-w*.4,w*.4,s)*.8*uReal);c=mix(c,c*.30,smoothstep(w*3.4,w*1.1,abs(s+w*.8))*.5*uReal);float line=smoothstep(w,w*.5,abs(s));if(uRealK<1.)line*=smoothstep(.5,1.4,length(vec2(realm(p+vec2(1.,0.))-realm(p-vec2(1.,0.)),realm(p+vec2(0.,1.))-realm(p-vec2(0.,1.)))));return mix(c,gold*day,line*uReal);}
/* seen from afar a town is drawn larger, and a little further from the sea: its things move away from its middle, first in step with the houses, then less and less. gives the place, and the size of the houses */
#ifdef TOWNS
uniform float uFar;uniform vec4 uTown[13],uBox;uniform vec3 uSwell[13];uniform sampler2D uHigh;
vec3 swell(vec2 p,int t){if(t>12||uFar<=0.)return vec3(p,1.);vec4 T=uTown[t];vec3 W=uSwell[t];vec2 d=p-T.xy;float l=max(length(d),1e-4),r=max(1.,T.z-1.5),g=uFar*W.z,k=l<r?1.:exp(-(l-r)/(1.5*r)),m=l<r?l*(1.+g):l+g*r*k;return vec3(T.xy+W.xy*uFar*k+d*(m/l),1.+g*(1.-smoothstep(r*1.05,r*1.3,l)));}
/* what came from land and would now stand in the sea (or the other way round) is left out; the rest stands on the ground of its new place. gives the change of height, and 0 or 1 */
vec2 land2(vec2 p){vec2 u=(p-uBox.xy)/(uBox.zw-uBox.xy);return texture(uHigh,vec2(u.x,1.-u.y)).rg;}
vec2 lift(vec2 a,vec2 b,int t){if(t>12||uFar<=0.)return vec2(0.,1.);vec2 A=land2(a),B=land2(b);float x=step(.5,A.r),y=step(.5,B.r);return vec2(x*y*(B.g-A.g)*8.,mix(1.,1.-abs(x-y),smoothstep(.15,.5,uFar)));}
#endif
vec3 octn(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return normalize(n);}
`,Ql=`#define TOWNS
${$e}
in vec3 position;in vec2 aN;in float aC,aK,aS;in vec2 aU;in vec4 iP,iR,iA,iB;uniform mat4 uVP;uniform sampler2D uPal;uniform float uLight[14];
out vec3 vP,vN,vC;out vec2 vU;out float vS;flat out float vK,vL,vH,vG,vM;out vec3 vQ;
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
 int tb=int(iB.w*255.+.5),metal=tb/64;tb-=metal*64;int big=tb/32;tb-=big*32;vM=float(metal);vec3 sw=swell(iP.xy,tb);vec2 lf=lift(iP.xy,sw.xy,tb);p*=(big==1?vec3(1.+uFar):vec3(sw.z,sw.z,sw.z*(1.+uFar*(tb<13?.25:0.))))*lf.y;
 float leaf=step(14.5,aK)*step(aK,15.5);if(leaf>.5)p.xy+=vec2(sin(uT*1.1+iP.x*3.),cos(uT*.9+iP.y*3.))*.018*p.z;
 p*=iP.w;vQ=p;p=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,p.z);n=vec3(n.x*iR.x-n.y*iR.y,n.x*iR.y+n.y*iR.x,n.z);
 if(metal>0&&uFar>0.){float w1=uFar*.58,c1=cos(w1),s1=sin(w1);p.yz=vec2(p.y*c1+p.z*s1,p.z*c1-p.y*s1);n.yz=vec2(n.y*c1+n.z*s1,n.z*c1-n.y*s1);}      /* seen from high above the figures lean back */
 vP=p+vec3(sw.xy,iP.z+lf.x+uRs.y*step(iP.z,.05));vN=n;
#ifdef WINTER
 {float k=smoothstep(.45,.85,uYa.w);vP=vec3(sw.xy,iP.z+lf.x)+p*k;if(k<.02)g=0.;}
#endif
#ifdef FLOATS
 vP.z+=.035*sin(uT*1.3+iP.x*.9+iP.y*.6);
#endif
 vec3 c0=texelFetch(uPal,ivec2(int(aC+.5),0),0).rgb,a=iA.rgb*iA.rgb,b=iB.rgb*iB.rgb;int k=int(aK+.5);
 vC=k==9||k==11||k==12||k==19?a:k==10||k==7&&iB.r+iB.g+iB.b<2.9?b:c0;if(leaf>.5){vC*=.82+.42*iA.w;if(abs(aC-39.)>.5&&vC.g>vC.r*1.04)vC=-vC;}if(metal>0)vC=a;
 vK=aK;vS=mix(.30,1.,aS*aS);vU=aU*.5;vL=uLight[tb];vH=iA.w;
 gl_Position=uVP*vec4(vP,1.);if(g<.002)gl_Position=vec4(2.,2.,2.,1.);
}`,fd=`${$e}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH,vG,vM;out vec4 o;
float bar(float x,float w,float px){return smoothstep(w+px,w-px,abs(x));}
void main(){
 vec3 N=normalize(vN),dQ=fwidth(vQ);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP),C=vC,E=vec3(0.);float gl=0.,ao=vS;int k=int(vK+.5);
 if(vM>2.5){o=vec4(out3(haze(C,vP)),1.);return;}                              /* the dark line around a figure */
 if(vM>.5){                                                                 /* metal: it shows the sky, the ground and the sun */
  vec3 R=reflect(-V,N),env=mix(uGndC*1.2,uSkyC*1.5,smoothstep(-.45,.60,R.z))+uSunC*(.70*pow(max(dot(R,uSun),0.),4.)+2.2*pow(max(dot(R,uSun),0.),46.));float w=pow(1.-max(dot(N,V),0.),4.);
  vec3 c=mix(C,vec3(1.),w*.45)*env*mix(.55,1.,ao)+C*uSunC*max(dot(N,uSun),0.)*.62+C*vec3(1.,.80,.50)*uMix*(.30+.35*max(-N.y,0.));c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);return;}
 vec2 f=fwidth(vU),q=fract(vU)-.5,id=floor(vU);float fine=clamp(1.6-max(f.x,f.y)*2.6,0.,1.),r=hash3(vec3(id,vH*91.+floor(dot(N,vec3(3.,7.,1.)))*5.));
 bool fall=false;float twig=0.;bool win=k==1||k==2||k==3||k==4||k==5||k==11||k==12||k==19;
 if(win){                                                                   /* windows: one for each unit of the window coordinates */
  float ww=.26,hh=.30,up=.04;if(k==3||k==12){ww=.47;hh=.24;up=.03;}else if(k==4){ww=.455;hh=.43;up=0.;}else if(k==5){ww=.34;hh=.38;up=.02;}else if(k==2||k==19){ww=.20;hh=.22;up=.02;}
  vec2 d=vec2(q.x,q.y-up);float in1=bar(d.x,ww,f.x)*bar(d.y,hh,f.y),fr=bar(d.x,ww+.07,f.x)*bar(d.y,hh+.07,f.y);
  if(k==2||k==19){float t=max(bar(abs(q.x)-.5,.045,f.x),max(bar(q.y+.46,.05,f.y),bar(q.y-.42,.05,f.y)));C=mix(C,vec3(.10,.065,.045),t*fine*.85);}
  if(k==1||k==11||k==5||k==2||k==19)C=mix(C,vec3(.72,.70,.64),fr*(1.-in1)*fine*.8);
  float cover=k==4?.78:k==3||k==12?.45:k==5?.51:k==1||k==11?.31:.17;
  vec3 G=k==4?vec3(.19,.33,.40):vec3(.075,.115,.145);G*=.75+.5*r;if(k==1||k==11){float c=max(bar(d.x,.018,f.x),bar(d.y,.018,f.y));G=mix(G,vec3(.6),c*fine*.7);}
  float m=mix(cover,in1,fine);C=mix(C,G,m);gl=m*(k==4?.9:.55);
  float on=step(r,.20+.32*vL)*vL,r2=fract(r*7.3);vec3 warm=mix(vec3(1.,.46,.13),vec3(1.,.74,.40),r2);if(k==4||k==3||k==12)warm=mix(warm,vec3(.70,.84,1.),r2>.62?.75:.12);
  E=warm*m*mix(.34*vL,on*(.50+1.05*fract(r*13.7)),fine)*uMix*1.35;
  if(vL<.03&&k!=4)E=vec3(1.,.50,.16)*m*step(r,.34)*uMix*.55;                 /* before there is power: candles and oil lamps */
 }else if(k==6||k==10){float t=vU.y>0.||vU.x>0.?vU.y:vQ.z*14.,px=fwidth(t);C*=mix(1.,.80+.34*smoothstep(.0,.75,fract(t)),clamp(1.4-px*2.,0.,1.));C*=.92+.16*hash(floor(vec2(vU.x*3.+vH*50.,t)));}
 else if(k==7){C*=.80+.36*hash(floor(vec2(dot(vQ.xy,vec2(31.,27.)),vQ.z*42.)));}
 else if(k==8){vec2 g=vec2(vU.x*1.,vU.y*3.),fg=fwidth(g);vec2 h=abs(fract(g)-.5);float l=max(smoothstep(.46-fg.x,.5,h.x),smoothstep(.44-fg.y,.5,h.y))*clamp(1.4-max(fg.x,fg.y)*2.,0.,1.);C=mix(C*(.85+.3*hash(floor(g))),vec3(.42,.47,.55),l*.55);gl=.9;}
 else if(k==13){E=vec3(1.,.72,.36)*(.15+3.2*uMix*vL);}
 else if(k==14){float b=smoothstep(.75,1.,sin(uT*1.8+vH*6.28));E=vec3(1.,.08,.04)*b*(.4+2.6*uMix);}
 else if(k==15){float n=hash3(floor(vQ*17.));fall=C.g<0.;C=abs(C);twig=hash3(floor(vQ*31.)+3.);                    /* a tree that loses its leaves has its colour below zero */
  if(fall&&uYa.z>.02){vec3 b=vQ*12.5+.42*sin(vQ.yzx*21.+vH*vec3(9.,17.,31.))+vH*vec3(3.,5.,7.),l=abs(fract(vec3(b.x+b.z*.45,b.y-b.z*.45,(b.x-b.y)*.62+b.z*.8))-.5)*2.;     /* bare: branches that cross, and one looks through between them */
   float far=smoothstep(.10,.30,length(dQ)*12.5),br=min(l.x,min(l.y,l.z));if(mix(br,twig*.62,far)>1.02-.80*uYa.z)discard;n=mix(n,.75-1.6*br,uYa.z*(1.-far));twig=mix(twig,1.-br*1.6,uYa.z*(1.-far));}
  C*=.72+.55*n;if(fall){C=mix(leaves(C,fract(vH*7.31),n),vec3(.115,.085,.062)*(.45+1.1*n),uYa.z*.85);if(uYa.x>0.&&fract(vH*13.7)<.24)C=mix(C,mix(vec3(.80,.72,.70),vec3(.78,.46,.55),step(.5,fract(vH*29.))),uYa.x*step(.42,n)*.85);}
  C+=vec3(.10,.09,.0)*max(N.z,0.)*.35*(1.-uYa.w);ao=mix(ao,1.,.25);}
 else if(k==16){float t=max(bar(abs(q.x)-.5,.03,f.x),bar(abs(q.y)-.5,.03,f.y));C=mix(C,vec3(.42,.34,.24),t*fine*.7);ao=mix(ao,1.,.4);}
 else if(k==17){C=vec3(.05,.20,.28);gl=.8;}
 else if(k==18){C*=.80+.45*hash(floor(vQ.xy*19.));}
 else C*=.965+.07*hash(floor(vQ.xy*23.+vQ.z*17.));
#if !defined(ROTOR)&&!defined(FLOATS)&&!defined(MOVES)
 if(uYa.w>0.){float top=k==15?(fall?smoothstep(.30,.95,N.z)*.72*step(.62,twig):smoothstep(.0,.85,N.z)*(.35+.55*step(.42,hash3(floor(vQ*13.))))):smoothstep(.28,.60,N.z)*(k==8?.30:k==17||k==13||k==14?0.:.96),n=uYa.w<1.?patch2(vP.xy*5.3)*.62+patch2(vP.yx*13.7+3.)*.38:.5;top*=white(clamp(n*1.5-.25,0.,1.));C=mix(C,SNOW*(.93+.10*n),top);ao=mix(ao,1.,top*.35);gl*=1.-top;}
#endif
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
}`,dd=`${$e}
in vec3 position;in vec2 aO;in vec4 aC,aB,iP,iR,iA;uniform mat4 uVP;uniform vec4 uL,uJ,uK;uniform float uLight[14];out vec3 vP,vN,vC;out float vL,vG;
/* forwards by the angle a around the point m */
vec2 fwd(vec2 q,vec2 m,float a){float s=sin(a),c=cos(a);q-=m;return m+vec2(c*q.x+s*q.y,c*q.y-s*q.x);}
void main(){
 vec3 q=uL.xyz+position*uL.w,n=octn(max(aO,-1.));int l=int(aB.x+.5),act=int(iR.w+.5);float f=iR.z,s=sin(f),c=cos(f),h=.5+.5*s,d=l==1||l==3?1.:-1.;
 float w1=aB.y/255.,w2=aB.z/255.,w0=aB.w/255.,arm=.05*sin(f*.23+d),elb=.18,leg=0.,knee=0.,lean=0.,hop=0.;
 if(act==1){leg=.52*s*d;knee=-.95*max(0.,c*d);arm=-.50*s*d;elb=.42;lean=.06;hop=.12*abs(c)-.10;}
 else if(act==2){float u=h*h*(3.-2.*h);leg=.26*d;lean=mix(.44,.06,u);if(l==1){arm=mix(.75,2.5,u);elb=mix(.30,1.15,u);}else{arm=mix(.95,1.25,u);elb=.85;}}
 else if(act==3){arm=2.75+.22*sin(f*2.1+d);elb=.22+.2*sin(f*1.7+d);hop=1.05*max(0.,s);knee=-.75*max(0.,-s);leg=.42*max(0.,-s);hop-=.28*max(0.,-s);}
 else if(act==4){leg=.24*d;lean=mix(.62,.22,h);arm=mix(.35,1.05,h);elb=.45;}
 else if(act==5){if(l==1){arm=2.65;elb=.35+.40*sin(f*1.6);}lean=-.03;}
 else if(act==6){leg=1.42;knee=-1.35;arm=.72;elb=.5;hop=.20-(uK.y+4.96);}
 else if(act==7){leg=1.02+.34*s*d;knee=-(1.05+.36*c*d);arm=.90;elb=.38;lean=.10;hop=2.46-(uK.y+4.96);}
 if(l>0&&l<3){q.yz=fwd(q.yz,uJ.zw,elb*w2);n.yz=fwd(n.yz,vec2(0.),elb*w2);q.yz=fwd(q.yz,uJ.xy,arm*w1);n.yz=fwd(n.yz,vec2(0.),arm*w1);}
 else if(l>2){q.yz=fwd(q.yz,uK.zw,knee*w2);n.yz=fwd(n.yz,vec2(0.),knee*w2);q.yz=fwd(q.yz,uK.xy,leg*w1);n.yz=fwd(n.yz,vec2(0.),leg*w1);}
 q.yz=fwd(q.yz,uK.xy,lean*w0);n.yz=fwd(n.yz,vec2(0.),lean*w0);
 vec2 a=iR.xy;vP=vec3(iP.xy+iP.w*(-q.y*a+q.x*vec2(-a.y,a.x)),iP.z+iP.w*(q.z+4.96+hop));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);
 vec3 k=aC.rgb*aC.rgb*1.25;vC=aC.a>.5?k*iA.rgb*iA.rgb*1.61:k;vL=uLight[int(iA.w+.5)];vG=0.;gl_Position=uVP*vec4(vP,1.);
}`,pd=`${$e}
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC;out float vL,vG;
void main(){
 vec4 q=vec4(uL.xyz+position*uL.w,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,Gh=`${$e}
in vec3 vP,vN,vC;in float vL,vG;out vec4 o;
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP);float sh=shade(vP,N)*cloudy(vP),g=vG*vG;
 vec3 L=mix(uGndC,uSkyC,N.z*.5+.5)*1.12+uSunC*(.16+.84*max(dot(N,uSun),0.)*mix(.35,1.,sh))+vec3(1.,.66,.36)*uMix*(.16+.45*vL)*(.6+.4*N.z);
 float r=pow(1.-max(dot(N,V),0.),3.);vec3 c=vC*L+uSkyC*r*.20*(1.-uMix*.5)+uSunC*pow(max(dot(normalize(uSun+V),N),0.),mix(10.,140.,g))*(.03+.40*g)*sh;
 c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);
}`,md=Gh,Vh="precision highp float;out vec4 o;void main(){o=vec4(1.);}",Na=`${$e}
in vec3 position;in vec2 aN;in float aS;uniform mat4 uVP;uniform vec3 uScale;out vec3 vP,vN;out float vS;
#ifdef WALL
in vec3 aW;
#elif !defined(QUIET)
uniform vec4 uTown[13];uniform vec3 uSwell[13];uniform float uFar;flat out vec4 vTn;      /* the nearest town as it is drawn: middle, radius, tone of its ground */
#endif
void main(){vP=position*uScale;vS=aS*1.7;
#ifdef WALL
 vN=aW;
#else
 vN=octn(aN);
 #ifndef QUIET
 float near=1e9;for(int i=0;i<13;i++){vec4 T=uTown[i];T.xy+=uSwell[i].xy*uFar;T.z*=1.+uSwell[i].z*uFar;float d=length(vP.xy-T.xy)/T.z;if(d<near){near=d;vTn=T;}}
 #endif
#endif
#ifdef QUIET
 vP.z+=uRs.y;
#endif
 gl_Position=uVP*vec4(vP,1.);}`,Hh=`${$e}
in vec3 vP,vN;in float vS;out vec4 o;uniform sampler2D uMask,uBase,uTile,uCrown,uCoast,uSelT,uAreaT;uniform vec4 uBox;uniform float uSel,uFar,uLev[13],uPaint;uniform int uHov;
#if !defined(WALL)&&!defined(QUIET)
flat in vec4 vTn;
#endif
/* what grows on a strip of land */
vec3 crop(float h){vec3 c=h<.24?vec3(.120,.262,.066):h<.44?vec3(.198,.315,.088):h<.62?vec3(.076,.192,.050):h<.77?vec3(.560,.415,.150):h<.83?vec3(.640,.490,.085):h<.93?vec3(.310,.190,.095):vec3(.440,.400,.190);
 if(uYa.x>0.){vec3 s=h<.24?vec3(.255,.180,.090):h<.44?vec3(.200,.330,.090):h<.62?vec3(.130,.275,.062):h<.77?vec3(.165,.305,.078):h<.86?vec3(.700,.560,.050):h<.93?vec3(.290,.185,.095):vec3(.215,.310,.105);c=mix(c,s,uYa.x);}
 if(uYb.x>0.){vec3 a=h<.24?vec3(.230,.145,.075):h<.44?vec3(.215,.255,.085):h<.62?vec3(.270,.215,.095):h<.77?vec3(.330,.205,.105):h<.83?vec3(.160,.275,.070):h<.93?vec3(.245,.150,.078):vec3(.400,.330,.170);c=mix(c,a,uYb.x);}
 return c;}
/* the land between two hedges is cut into strips. t: which piece of land, how far its hedge is; w0: how wide the strips are */
vec3 strips(vec2 q,vec4 t,float w0,float px){
 float id=floor(t.r*97.),a=id*1.71,w=w0*(.65+.85*fract(id*.373));vec2 d=vec2(cos(a),sin(a));float s=dot(q,d)/w,n=floor(s),f=fract(s),h=fract(sin(n*12.9898+id*7.233)*43758.5453),k=smoothstep(.75,.25,px/w);
 vec3 c=mix(mix(crop(fract(h+.31)),crop(h),.5),crop(h),k);float e=min(f,1.-f)*w,l=max(.018,px*.55);c=mix(c,vec3(.115,.235,.050),smoothstep(l*1.7,l*.5,e)*.62*k);
 return c*(1.+.11*sin(dot(q,vec2(-d.y,d.x)*.0+d)*26.)*smoothstep(.075,.02,px));}
/* the land on the old map: paper, a light from the upper left, lines of equal height, woods as drawn crowns, lakes and a line along the coast */
vec3 OLD(vec2 p,vec2 uv,vec3 N,float z,float px,float lake,float coast,vec2 eg){
 vec2 ub=min(uv,1.-uv);coast=mix(1.,coast,smoothstep(.0,.01,min(ub.x,ub.y)));
 float s0=textureLod(uTile,p/23.+.21,log2(max(px*24.,1.))).b-.5;z+=s0*.16;float s1=z/.8,s2=z/.4,e1=eg.x/.8,e2=eg.x/.4,ec=eg.y,n=textureLod(uTile,p.yx/9.7+.37,log2(max(px*63.,1.))).b-.5,big=textureLod(uTile,p/310.+.5,log2(max(px*2.,1.))).b-.5;
 vec3 c=paper(p)*(1.+.16*n+.22*big);float day=mix(1.,.45,uMix);
 c*=1.+clamp(dot(N.xy,vec2(-.62,.78))*1.1,-.34,.16);
 float l1=(1.-smoothstep(.5,1.2,abs(fract(s1-.5)-.5)/max(e1,1e-4)))*smoothstep(.50,.22,e1)*smoothstep(.0,.004,e1),l2=(1.-smoothstep(.5,1.2,abs(fract(s2-.5)-.5)/max(e2,1e-4)))*smoothstep(.40,.16,e2)*smoothstep(.0,.004,e2);
 #ifndef QUIET
 float ks=clamp(log2(px/.028),0.,3.4),k0=floor(ks),sz=exp2(k0)*3.2,tr=textureLod(uMask,vec2(uv.x,uv.y*.5),log2(max(px*3.6,1.))).r;vec4 cr=textureLod(uCrown,p/sz,log2(max(px*512./sz,1.)));float w=smoothstep(.40,.62,tr+(cr.r-.5)*.35)*(1.-lake);
 c=mix(c,c*vec3(.74,.84,.60),w*.75);c=mix(c,INK*day,w*smoothstep(.40,.12,cr.r)*.55);c*=1.+w*.28*dot(cr.gb*2.-1.,vec2(-.7,.7));
 c=mix(c,c*vec3(.55,.86,1.06),lake*.9);
 #endif
 c=mix(c,vec3(.34,.135,.045)*day,max(l1*.46,l2*.30)*(1.-lake)*smoothstep(.045,.13,px));
 c=mix(c,INK*day,(1.-smoothstep(.515+ec*.5,.525+ec*1.7,coast))*mix(.45,1.,smoothstep(.03,.22,px)));
 return c;}
void main(){
#ifdef RISE
 if(gone(vP.xy))discard;
#endif
 vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);uv.y=1.-uv.y;vec3 N=normalize(vN);float px=length(fwidth(vP.xy)),ao=clamp(vS,0.,1.2),dim=1.;vec3 C=vec3(.2);vec2 g0=vP.xy;
#ifdef QUIET
 float om=uOld;
#else
 float om=out1(g0);
#endif
#ifdef WALL
 vec3 old=mix(INK,paper(g0)*.62,smoothstep(-.1,.5,vP.z));float z=vP.z;C=mix(vec3(.50,.36,.20),vec3(.74,.60,.38),hash(floor(vec2(vP.x+vP.y,z*13.)*vec2(2.,1.)))*.35+.3);C=mix(C,mix(vec3(.24,.36,.10),SNOW*.92,white(.5)),smoothstep(.52,.60,z)*.85);C*=mix(.45,1.,smoothstep(-.1,.45,z));
 #ifdef QUIET
 C=mix(vec3(dot(C,vec3(.33))),vec3(.42,.43,.40),.75);
 #endif
#else
 vec3 old=vec3(0.);
 #ifdef QUIET
 float land=texture(uCoast,uv).r;vec2 eg=vec2(fwidth(vP.z),fwidth(land));if(om>0.)old=OLD(g0,uv,normalize(vN),vP.z,px,0.,land,eg);if(om<.996){vec4 t=texture(uTile,vP.xy/47.),B=texture(uTile,vP.yx/290.+.3);vec4 cr=texture(uCrown,vP.xy/21.);float w=smoothstep(.50,.56,B.b+(t.b-.5)*.42+(cr.r-.5)*.10);C=mix(vec3(.245,.275,.180)*(.88+.24*t.b),vec3(.105,.160,.098)*(.55+.70*cr.r),w*.9);C=mix(C,mix(vec3(.46,.50,.56),vec3(.20,.23,.24)*(.55+.80*cr.r),w*.9),white(t.b)*.80);N=normalize(N+vec3((B.b-.5)*1.2+(cr.g-.5)*.9*w,(t.b-.5)*.35+(cr.b-.5)*.9*w,0.));C*=mix(1.,.42,uMix);}
 #else
 float fr=smoothstep(.17,.28,px);                                          /* from afar everything is drawn with a coarser grain */
 float ml=log2(max(px*2.6,1.)),tree=textureLod(uMask,vec2(uv.x,uv.y*.5),ml).r,crops=0.,land=texture(uCoast,uv).r;vec3 b=texture(uBase,uv).rgb;b*=b;vec2 gX=dFdx(g0),gY=dFdy(g0),eg=vec2(fwidth(vP.z),fwidth(land));if(om>0.)old=OLD(g0,uv,normalize(vN),vP.z,px,smoothstep(.02,.10,b.b-b.r),land,eg);
 if(om<.996){
 /* the crowns of the trees: always some points wide, so that woods look like woods from every distance */
 float lv=clamp(log2(px/.05),0.,2.3),l0=floor(lv),lk=smoothstep(.35,.75,lv-l0),cs=exp2(l0);
 /* two sets of fields, a fine one for near and a coarse one for afar; only what is seen is read. The number of a piece of land is never mixed with that of its neighbour */
 vec4 t=vec4(.5),T=t;if(fr<1.){t=textureGrad(uTile,g0/60.,gX/60.,gY/60.);t.r=texelFetch(uTile,ivec2(fract(g0/60.)*1024.),0).r;}if(fr>0.){T=textureGrad(uTile,g0/118.+.21,gX/118.,gY/118.);T.r=texelFetch(uTile,ivec2(fract(g0/118.+.21)*1024.),0).r;}
 float tb=mix(t.b,T.b,fr),nz=textureLod(uTile,g0.yx/9.7+.37,log2(max(px*63.,1.))).b-.5,big=textureLod(uTile,g0/310.+.5,log2(max(px*2.,1.))).b-.5;
 /* meadow and heath, and the lakes and the sand of the real land cover */
 float lake=smoothstep(.02,.10,b.b-b.r),sand=smoothstep(.0,.10,b.r-b.g*.86);vec3 mead=mix(vec3(.155,.265,.070),vec3(.262,.268,.105),clamp(.5+big*2.2+nz*.7,0.,1.));mead*=.90+.35*nz+.12*(tb-.5);mead=mix(mix(mead,mead*vec3(.96,1.10,.86),uYa.x),vec3(.250,.235,.115)*(.92+.35*nz),max(uYa.y*.46,uYa.z*.62));C=mix(mix(mead,b*vec3(.80,.92,.95),lake),vec3(.80,.68,.42),sand*.8);
 if(fr<1.)crops=textureLod(uMask,vec2(uv.x,uv.y*.5+.5),ml).r;if(fr>0.)crops=mix(crops,textureLod(uMask,vec2(uv.x,uv.y*.5+.5),2.5+ml).r*1.25,fr);float cp=smoothstep(.22,.55,crops+nz*.25)*(1.-lake);
 if(cp>0.){vec3 fc=fr<=0.?strips(g0,t,1.2,px):fr>=1.?strips(g0,T,2.5,px):mix(strips(g0,t,1.2,px),strips(g0,T,2.5,px),fr);fc*=.93+.26*nz+.10*(tb-.5);C=mix(C,fc,cp*.94);}
 /* the ground of the towns is quieter than the fields */
 float tw=0.;vec2 et=vP.xy-vTn.xy;if(dot(et,et)<(vTn.z+3.)*(vTn.z+3.)){tw=smoothstep(vTn.z+2.,vTn.z-1.5,length(et)+nz*3.);C=mix(C,mix(vec3(.165,.278,.070),vec3(.185,.262,.100),vTn.w)*(.90+.32*nz),tw*.92);}cp*=1.-tw;
 /* hedges and woods: crowns with a light and a dark side, and the shadow that they throw on the land beside them */
 vec2 so=uSun.xy/uSun.z*min(.75,.17*cs);float hw=mix(max(.095,px*.60),.25,fr),hx=mix(t.g*3.75,T.g*7.4,fr),gap=smoothstep(.36,.46,tb+.10*sin(g0.x*1.3+g0.y*.9))*cp,hs=9.;
 if(fr>0.)tree=mix(tree,max(tree*.92,smoothstep(.12,.40,textureLod(uMask,vec2(uv.x,uv.y*.5),2.6+ml).r)*.72),fr*(1.-tw));
 if(gap>0.&&hx<hw*1.5+length(so)){vec2 g1=g0+so*.8;hs=(fr<1.?textureLod(uTile,g1/60.,log2(max(px*10.,1.))).g*3.75*(1.-fr):0.)+(fr>0.?textureLod(uTile,g1/118.+.21,log2(max(px*5.,1.))).g*7.4*fr:0.);}
 vec4 cr=vec4(.5);if(tree>.2||gap>0.&&hx<hw*1.7+px*.45){vec2 c0=g0/(3.4*cs),cx=gX/(3.4*cs),cy=gY/(3.4*cs);if(lk<1.)cr=textureGrad(uCrown,c0,cx,cy);if(lk>0.){vec4 c1=textureGrad(uCrown,c0*.5+.13,cx*.5,cy*.5);cr=lk<1.?mix(cr,c1,lk):c1;}}
 float hedge=smoothstep(hw+px*.45,hw*.5,hx-(cr.r-.45)*hw*1.1)*gap,wood=smoothstep(.44,.44+max(.07,px*.30),tree+(cr.r-.5)*.30+nz*.16)*(1.-lake),ws=wood<1.?smoothstep(.42,.60,textureLod(uMask,vec2(uv.x+so.x/390.,(uv.y-so.y/377.)*.5),ml).r+nz*.16):0.;
 C=mix(C,vec3(.085,.180,.045),smoothstep(.030+px*.75,.012+px*.25,hx)*cp*.8);                 /* a ditch between two pieces of land */
 dim=1.-.46*max(ws*(1.-wood),smoothstep(hw*1.5,hw*.6,hs)*gap*(1.-hedge)*.8);
 float green=max(wood,hedge);vec3 wc=mix(vec3(.030,.098,.026),vec3(.120,.250,.040),clamp(cr.a*.85+big*.8+nz*.3,0.,1.))*(.42+.85*cr.r);float leafy=smoothstep(-.06,.05,big+.22*nz+(cr.a-.5)*.10+.02);float bald=uYa.z*smoothstep(.30,.70,max(leafy,hedge));if(bald>0.){float tq=mix(.62+.25*nz,twigs(cr,px*3.2/cs),smoothstep(.040,.014,px));wc=mix(leaves(wc,fract(cr.a*3.7+nz*.8+.3),cr.r),mix(HAZEL,BARK,tq)*(.90+.30*fract(cr.a*22.57)-.30*smoothstep(.55,.20,cr.r)),bald*.95);green*=1.-bald*(1.-mix(.16,.95,tq)*smoothstep(.10,.45,cr.r+.25*nz+.10));}else wc=mix(wc,leaves(wc,fract(cr.a*3.7+nz*.8+.3),cr.r),max(leafy,hedge));    /* bare woods: the ground is seen between the branches */
 C=mix(C,wc,green);
 N=normalize(vec3(N.xy*(1.+1.9*fr),N.z)+vec3(nz,tb-.5,0.)*.16*smoothstep(.5,.1,px));N=normalize(mix(N,vec3((cr.gb*2.-1.)*1.15+N.xy*.6,.85),green*(.92-.80*bald)));ao*=1.-.10*green;
 float cold=0.;if(uYa.w>0.){float w0=white(clamp(.5+nz*.9+big*.7+(tb-.5)*.5,0.,1.))*(1.-.75*lake*(1.-uYb.y));cold=w0*mix(mix(.80,.62+.26*fract(floor(mix(t.r,T.r,step(.5,fr))*97.)*.617),cp)-.24*smoothstep(.030+px*.75,.012+px*.25,hx)*cp,mix(.34,.05,max(leafy,hedge))*smoothstep(.40,.85,cr.r)+.03,green);}
 /* the beach */
 float bw=.62+.52*(land<.95?textureLod(uTile,g0/71.,log2(max(px*9.,1.))).b-.5:0.),be=smoothstep(bw+.10,bw-.06,land+nz*.05)*(1.-lake);C=mix(C,mix(vec3(.82,.70,.45),vec3(.62,.50,.30),smoothstep(bw-.10,.50,land)*.8)*(.93+.25*nz),be*(1.-.8*wood));
 if(cold>0.){float fu=1.+.035*sin(dot(g0,vec2(cos(floor(t.r*97.)*1.71),sin(floor(t.r*97.)*1.71)))*26.)*cp*smoothstep(.075,.02,px);C=mix(C,SNOW*(.94+.12*nz)*fu,cold*(1.-.55*be));ao=mix(ao,1.,.4*cold);}
 }
 #endif
#endif
 float sh=min(shade(vP,N),dim)*cloudy(vP);vec3 c=mix(C*lit(N,ao*mix(1.,dim,.45),sh),old,om);
#ifndef QUIET
 if(uSel>0.){float s=texture(uSelT,uv).r,e=fwidth(s),in2=smoothstep(.5-e,.5+e,s);c=mix(mix(vec3(dot(c,vec3(.3,.55,.15))),c,mix(.55,.92,om))*mix(.66,.90,om),c*1.06,mix(1.-uSel,1.,in2));c=mix(c,vec3(1.,.95,.85)*mix(1.,.55,uMix),smoothstep(.10+e,.05,abs(s-.5))*uSel*.75);}
 /* something is carried over the map: where it can stand the land is lit, the better the place the more gold; the area below the hand has an orange line.
    A layer of the map (levels from 2 to 3, and -2 for none): the land itself turns pale, the number of the area gives it its strength of amber */
 if(uPaint>0.){float t0=texture(uAreaT,uv).r,g=dot(c,vec3(.3,.55,.15)),day=mix(1.,.42,uMix);int id=int(t0*255.+.5)-1;vec3 q=mix(vec3(g),c,.30)*.50;
  if(id>=0){float L=uLev[id];if(L>=2.){L-=2.;q=mix(mix(vec3(g),c,.38)*mix(1.12,.80,uMix),mix(mix(vec3(1.12,.98,.62),vec3(1.12,.36,.012),L)*(.36+g*.62),mix(vec3(.20,.19,.15),vec3(1.30,.56,.035),L)*(.36+g*1.6),uMix),.30+.58*L);}else if(L<-1.5)q=mix(vec3(g),c,.15)*mix(.70,.62,uMix);else if(L>=0.)q=mix(c*1.04,vec3(1.35,.86,.20)*(.42*day+min(g,.60)*.75),mix(.10+.55*L,.48+.46*L,max(om,smoothstep(.42,.80,g))));  /* on snow and paper the gold covers more */
  if(id==uHov)q=mix(q,vec3(1.25,1.1,.8)*day,L>=0.?.24:.05);
   vec2 w=max(fwidth(uv)*(id==uHov?2.4:.9),vec2(.7/1024.,.7/990.));float n=step(.002,abs(texture(uAreaT,uv+vec2(w.x,0.)).r-t0))+step(.002,abs(texture(uAreaT,uv-vec2(w.x,0.)).r-t0))+step(.002,abs(texture(uAreaT,uv+vec2(0.,w.y)).r-t0))+step(.002,abs(texture(uAreaT,uv-vec2(0.,w.y)).r-t0));
   if(n>0.)q=id==uHov?(L>=0.?vec3(1.7,.12,.015):vec3(.5)):mix(q,vec3(1.),.45*day);}
  c=mix(c,q,uPaint);}
#endif
 #ifndef QUIET
 c=rim(c,vP.xy,px);
 #endif
 c=haze(c,vP);
#ifdef QUIET
 {vec2 q=vP.xy;float e=max(max(smoothstep(165.,222.,q.y),smoothstep(-250.,-318.,q.y)),max(smoothstep(330.,425.,q.x),smoothstep(-330.,-415.,q.x)));if(e>.985)discard;vec2 qr=vec2(q.x*.80-q.y*.60,q.x*.60+q.y*.80);float nn=texture(uTile,qr/173.).b-.5;vec3 far=vec3(.0205,.108,.184)*(.94+.35*nn)*lit(vec3(0.,0.,1.),1.,1.)+uHaze*.024;c=mix(c,mix(far,wash(q,nn),om),e);}      /* the neighbours fade into the sea where the map ends */
#endif
 o=vec4(out3(c),1.);
}`,gd=`${$e}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;vP.z+=uRs.y;gl_Position=uVP*vec4(vP,1.);}`,xd=`${$e}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave,uOldT,uBase;uniform vec4 uBoxS;uniform vec4 uFrame;
/* the drawings on the sea of the old map (old.js): middle, half size, which one (below zero: it looks the other way) */
const vec4 INKS[${La.length}]=vec4[${La.length}](${La.map(i=>`vec4(${i.map(t=>t.toFixed(1))})`)});
float drawn(vec2 q,float px){float a=0.;for(int i=0;i<${La.length};i++){vec4 k=INKS[i];vec2 u=(q-k.xy)/k.z;if(max(abs(u.x),abs(u.y))<1.)a=textureLod(uOldT,vec2((abs(k.w)-.5+.5*u.x*sign(k.w))/4.,.5-.5*u.y),max(0.,log2(px*180./k.z)-.35)).r;}return min(1.,a*1.3);}
void main(){
 vec2 uv=(vP.xy-uBoxS.xy)/(uBoxS.zw-uBoxS.xy);uv.y=1.-uv.y;vec2 cu=clamp(uv,.002,.998);float k=texture(uSea,vec2(cu.x,cu.y*.5)).r,d=texture(uSea,vec2(cu.x,cu.y*.5+.5)).r;d=d*d*12.;float px=length(fwidth(vP.xy));
 vec3 V=uEye-vP;float D=length(V);V/=D;vec2 q=vP.xy;float ed2=smoothstep(.02,.10,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));d=mix(12.,d,ed2);k=mix(.9,k,ed2);
#ifdef RISE
 /* over land: shallow water with surf where the ground is a little lower than the sea, and the fields shine through it (the picture of the heights reaches a little beyond the drawn coast: there the sea stays as it is). The surf lies along the new coast: its distance is the depth over the slope of the ground; the surf of the old coast is gone where the land behind it is under water */
 float drown=0.;vec3 field=vec3(0.);{vec2 u=onMap(vP.xy);if(min(u.x,u.y)>0.&&max(u.x,u.y)<1.){float f=under(u),l=sea2(u);if(f>.15&&f<l){float t=smoothstep(1.1,.1,d);const vec2 e=vec2(1./1536.,1./1485.);vec2 g=vec2(under(u+vec2(e.x,0.))-under(u-vec2(e.x,0.)),under(u+vec2(0.,e.y))-under(u-vec2(0.,e.y)))/.508;d=mix(max(d,2.7),clamp((l-f)/max(length(g),.12),.10,3.),t);k=mix(k,min(k,.03+.012*(l-f)),t);drown=t*exp((f-l)*.16);field=texture(uBase,u).rgb;field*=field;}else if(f>.15){if(d<.06)discard;}else d=mix(d,max(d,2.7),smoothstep(.6,-.2,textureLod(uRise,u,4.).r*25.5-l));}}
#endif

 vec2 qr=vec2(q.x*.80-q.y*.60,q.x*.60+q.y*.80);float nn=texture(uTile,qr/173.).b-.5,sq=sqrt(d+.30)-.30,es=fwidth(sq),om=out1(q);vec3 c=vec3(0.);
 if(om<.996){
 vec2 big=vec2(textureLod(uTile,qr/190.,3.5).b,textureLod(uTile,q/210.+.37,3.5).b)-.5,qw=q+big*17.,qv=qr-big.yx*17.;      /* the pattern of the waves is bent a little, so that it never repeats; calm water and gusts */
 float gust=mix(.30,1.20,smoothstep(-.10,.10,big.y));vec3 w1=gust*.62*(texture(uWave,qw/11.+vec2(uT*.010,uT*.004)).rgb+texture(uWave,qv/17.3-vec2(uT*.007,uT*.005)).rgb-1.),w2=vec3(0.),w3=.62*(texture(uWave,qr/37.-vec2(uT*.0021,uT*.0033)).rgb+texture(uWave,q/61.7).rgb-1.);      /* (read inside a branch: at its edge the old map covers what could be read wrongly) */
 float calm=smoothstep(.46,.10,px);if(calm>0.)w2=gust*(textureGrad(uWave,qw.yx/4.1-vec2(uT*.017,-uT*.012),dFdx(q.yx)/4.1,dFdy(q.yx)/4.1).rgb-.5);float mid=smoothstep(1.5,.25,px);vec3 N=normalize(vec3((w1.xy*.55*mix(.07,1.,mid)+w2.xy*.45*calm+w3.xy*mix(.12,.22,mid))*.50,1.));
 vec3 c0=vec3(.150,.400,.420),c1=vec3(.040,.190,.270),c2=vec3(.016,.090,.165);vec3 C=k<.42?mix(c0,c1,k/.42):mix(c1,c2,(k-.42)/.58);C*=.94+(.5*w3.z+.16*w1.z)*mix(.35,1.,mid)+.35*nn;C=mix(C,vec3(dot(C,vec3(.2,.5,.3)))*vec3(.86,1.02,1.12),.34*uYa.w);
 float sh=shade(vec3(vP.xy,.02+uRs.y),vec3(0.,0.,1.))*cloudy(vP);
#ifdef RISE
 if(drown>0.){C=mix(C,field*vec3(.36,.62,.52)+vec3(.010,.045,.050),drown*.62);sh=mix(sh,cloudy(vP),min(1.,drown*3.));}
#endif
 vec3 L=lit(vec3(0.,0.,1.),1.,sh);
 vec3 R=reflect(-V,N);R.z=abs(R.z);float F=.025+.975*pow(1.-max(dot(N,V),0.),5.);vec3 sky=mix(uHaze*1.0,uSkyC*1.05,smoothstep(0.,.75,R.z));
 c=C*L+sky*F*.9+uSunC*pow(max(dot(R,uSun),0.),mix(26.,80.,calm))*sh*mix(.010,.14+.8*max(w2.z,0.),calm)*mix(.30,.62,smoothstep(.09,.03,px));
 if(d<2.6){float n=textureLod(uTile,q/23.+vec2(uT*.002,0.),log2(max(px*27.,1.))).b,wv=fract(d*.55-uT*.055+n*.55);float foam=smoothstep(.30,.0,abs(wv-.5))*smoothstep(2.6,.5,d)*smoothstep(.0,.25,d)*(.35+.65*smoothstep(.40,.62,textureLod(uTile,q.yx/6.3,log2(max(px*95.,1.))).b))+smoothstep(.55,.10,d+(n-.5)*.35)*.55;
 c=mix(c,vec3(.93,.97,.96)*L*.80,clamp(foam,0.,1.)*.62*(1.-.35*uMix));}
 /* ice in the long winter (season.js): whole along the coast and in the fjords, floes with dark water between them further out */
 if(uYb.y>0.){vec2 qi=qr+big*5.+(texture(uTile,q/27.).b-.5)*2.6;vec4 f1=mix(texture(uTile,qi/50.),texture(uTile,qi/108.),smoothstep(.20,.40,px)),f2=texture(uTile,qi.yx/15.);float cov=uYb.y*1.32-smoothstep(.0,12.,d)*.62-(textureLod(uTile,q/310.+.6,2.).b-.5)*1.5-.10*k,s1=cov-f1.r*.62,near=smoothstep(.55,.12,px),w1=mix(.30,.03,smoothstep(0.,.55,s1)),w2=mix(.34,.05,smoothstep(.1,.7,cov-f2.r*.5));
  float ic=smoothstep(.0,.05,s1)*mix(1.,smoothstep(w1*.55,w1+.03,f1.g),smoothstep(3.2,.9,px)*.86)*mix(1.,.45+.55*smoothstep(w2*.5,w2+.04,f2.g),near);
#ifdef RISE
  ic*=1.-drown;
#endif
  vec3 I=(vec3(.60,.72,.78)+vec3(.24,.19,.17)*smoothstep(.1,.7,s1+.5*nn))*(.90+.16*f1.r+.10*(f2.r-.5)*near)*L*.92;c=mix(c,I,clamp(ic,0.,1.)*.94);}}
 vec2 fr=max(uFrame.xy-q,q-uFrame.zw);float e=max(fr.x,fr.y),w=max(.42,px*.9);
 /* the sea of the old map: a pale wash, lines that follow the coast (further apart from afar), and drawings */
 if(om>0.){float fk=clamp(log2(px/.05)*.5,0.,1.6),f0=floor(fk),fs=3.4*exp2(-f0),fa=sq*fs,day=mix(1.,.45,uMix),nr=smoothstep(11.5,.5,d),la=1.-smoothstep(.5,1.25,abs(fract(fa)-.5)/max(es*fs,1e-4)),lb=1.-smoothstep(.5,1.25,abs(fract(fa*.5)-.5)/max(es*fs*.5,1e-4)),ln=mix(la,lb,smoothstep(.5,1.,fk-f0));
  vec3 w=paper(q),a=mix(wash(q,nn),w*vec3(.86,1.,.95),nr*nr*.9);a=mix(a,INK*day,max(ln*nr*.46,drawn(q,px)*.80));c=mix(c,a,om);}
 c=mix(c,om>.5?INK*mix(1.,.45,uMix):vec3(1.)*mix(.95,.35,uMix),smoothstep(w,w*.6,abs(e))*.85);
 c=rim(c,q,px);
 o=vec4(out3(haze(c,vP)),1.);
}`,vd=`#define TOWNS
${$e}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.28,.9,uFar)/gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,_d=`${$e}
in vec2 vU;in vec3 vP;flat in vec4 vA;flat in float vL;out vec4 o;uniform sampler2D uTile,uCrown,uHigh;uniform vec4 uBox;uniform float uFar;
/* vU: 0 = middle of the block, 1 = middle of the street */
void main(){
#ifdef RISE
 if(gone(vP.xy))discard;
#endif
 float px=length(fwidth(vU)),age=vA.x*255.,zone=vA.y*255.,seed=vA.z,fr=smoothstep(.035,.13,px);vec2 q=abs(vU);float m=max(q.x,q.y),e=mix(.815,.875,uFar),old=step(age,.5),
  work=step(3.5,zone)*step(zone,4.5),inner=step(zone,1.5)*(1.-.75*step(5.5,age)),garden=1.-max(inner,work);
 vec4 t=texture(uTile,vP.xy/5.3+seed),t2=texture(uTile,vP.yx/1.9),cr=mix(texture(uCrown,vP.xy/2.9),texture(uCrown,vP.yx/8.3),fr);
 /* gravel, cobbles, asphalt: from afar all streets are light */
 vec3 grav=vec3(.47,.375,.235),cob=vec3(.36,.315,.255),asph=mix(vec3(.105,.112,.125),vec3(.43,.385,.31),fr),pave=vec3(.50,.455,.375),street=age<.5?grav:age<2.5?mix(cob,grav,fr*.7):asph;
 /* gardens behind the houses, paved courts in the inner town, gravel and concrete at the works */
 vec3 lawn=mix(vec3(.130,.255,.055),vec3(.205,.320,.085),clamp(t.b*1.3-.15,0.,1.)),court=mix(vec3(.415,.345,.255),lawn,smoothstep(.52,.64,t.b)*.7),plant=mix(vec3(.385,.350,.285),vec3(.455,.375,.255),t.b),yard=zone<.5?mix(cob*1.15,pave,step(.5,fract(floor(vU.x*9.)*.5+floor(vU.y*9.)*.5))*.35):mix(mix(lawn,court,inner),plant,work);
 yard*=.86+.28*t2.b;street*=.92+.16*t2.b;float s=smoothstep(e-px,e+px,m);vec3 C=mix(yard,street,s),N=vec3(0.,0.,1.);
 if(age>1.5){C=mix(C,pave,(smoothstep(e-.075-px,e-.075+px,m)-s)*.9*(1.-fr));if(age>2.5){float a=q.x>q.y?vU.y:vU.x,l=smoothstep(.985-px,.985+px,m)*step(.5,fract(a*4.5));C=mix(C,vec3(.72),l*s*.7*smoothstep(.05,.015,px));}}
 /* trees and hedges of the gardens */
 float hd=min(q.x,q.y),leaf=max(smoothstep(.50,.58,t.b+(cr.r-.5)*.34+old*.05),smoothstep(.085+px*.5,.045,hd-(cr.r-.45)*.07)*(1.-old)*step(1.5,zone))*(garden+.35*inner*step(.5,zone))*(1.-smoothstep(e-.10-px,e-.04,m));
 float wd=0.,pk=length(fwidth(vP.xy))*.7;if(uYa.z>0.&&leaf>0.){wd=mix(.62+.5*(t2.b-.5),twigs(cr,pk*3.7),smoothstep(.040,.014,pk)*(1.-fr));leaf*=1.-uYa.z*(1.-mix(.16,.95,wd)*smoothstep(.10,.45,cr.r+.10));}
 vec3 lc=mix(vec3(.030,.098,.026),vec3(.120,.250,.040),clamp(cr.a*.9+(t2.b-.5)*.5,0.,1.))*(.42+.85*cr.r);lc=mix(leaves(lc,fract(cr.a*3.7+t.b),cr.r),mix(HAZEL,BARK,wd)*(.90+.30*fract(cr.a*22.57)),uYa.z*.95);
 C=mix(C,lc,leaf);N=normalize(mix(N,vec3((cr.gb*2.-1.)*1.15,.85),leaf*(.92-.80*uYa.z)));
 if(uYa.w>0.){float n=t2.b,w0=white(clamp(n*1.1,0.,1.));C=mix(C,SNOW*(.92+.14*n),w0*mix(mix(.90,mix(.55,.18,uYa.z*wd),leaf*mix(.6,1.,uYa.z)),(age<.5?.62:age<2.5?.34:.10)+.45*smoothstep(e+.055,e,m)*(1.-fr),s)*mix(1.,.72,work));}
 float alpha=age<.5?smoothstep(1.,.55,m+(t.b-.5)*.7)*.85:1.;if(uFar>0.){vec2 u=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);alpha*=mix(1.,smoothstep(.45,.75,texture(uHigh,vec2(u.x,1.-u.y)).r),smoothstep(.1,.45,uFar));}
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=C*lit(N,.86,sh);
 vec2 l1=vec2(.93)-q;float lamp=exp(-dot(l1,l1)*16.)+.8*exp(-dot(vec2(.93-q.x,q.y),vec2(.93-q.x,q.y))*22.)+.8*exp(-dot(vec2(q.x,.93-q.y),vec2(q.x,.93-q.y))*22.);c+=C*vec3(1.,.66,.32)*lamp*uMix*vL*2.1;c=veil(c,vP.xy,1.);
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,yd=`${$e}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,Md=`${$e}
in vec3 vP;in vec2 vU;flat in vec4 vA;flat in int vT;out vec4 o;uniform vec4 uTown[13];uniform vec3 uSwell[13];uniform float uFar;
void main(){
#ifdef RISE
 if(gone(vP.xy))discard;
#endif
 float px=fwidth(vU.y),a=abs(vU.y);vec3 C;float al=1.;
 if(vT>=0){vec4 T=uTown[vT];vec3 W=uSwell[vT];if(length(vP.xy-T.xy-W.xy*uFar)<(T.z-1.5)*.94*(1.+W.z*uFar))discard;}
 if(vA.x>.5){C=vec3(.36,.32,.28);float sl=step(.45,fract(vU.x*3.4))*smoothstep(.30,.08,px);C=mix(C,vec3(.17,.12,.085),sl*step(a,.72)*.9);float r=smoothstep(.10+px,.10-px*.2,abs(a-.42));C=mix(C,vec3(.72,.74,.76),r*.95);al=smoothstep(1.,.86,a);}
 else{C=vA.y<1.5?vec3(.50,.42,.29):vec3(.165,.175,.19);if(vA.y>1.5){C=mix(C,vec3(.75),smoothstep(.07+px,.07-px,a)*step(.5,fract(vU.x*1.3))*.8);C=mix(C,vec3(.62),smoothstep(.06+px,.06-px,abs(a-.86))*.7);}al=smoothstep(1.,.88,a);}
 if(uYa.w>0.)C=mix(C,SNOW*.95,white(hash(floor(vP.xy*2.)))*(vA.x>.5?.55*smoothstep(.16,.24,abs(a-.42)):mix(vA.y<1.5?.50:.12,.85,smoothstep(.62,.86,a))));
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,Sd=`${$e}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,bd=`${$e}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,wd=`${$e}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Ad=`${$e}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,Td=`#define TOWNS
${$e}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,Ed=`${$e}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,Rd=`${$e}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+.04);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*(iS.w<0.?.10:.45*max(1.,r))/gl_Position.w;}`,Cd=`${$e}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,Pd=`${$e}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec4 uFl;uniform vec2 uFk;out vec2 vU;flat out vec3 vC;flat out float vA;
void main(){float t=uT,k=uFk.y,f=mix(.050,.034,k)*(.75+.5*iS.w);vec3 p=iS.xyz;p.z=fract(p.z-t*f);p.xy=fract(p.xy+vec2(.020,-.007)*t*(.6+.8*iS.w)+.012*vec2(sin(t*1.3+iS.w*40.),cos(t*1.1+iS.z*50.))-uFl.xy/uFl.w)-.5;
 vec3 q=vec3(uFl.xy+p.xy*uFl.w,uFl.z+p.z*uFl.w*.46);float e=max(abs(p.x),abs(p.y)),s=uFl.w*mix(.0021,.0022,k)*(.6+.8*iS.w),a=t*(1.4+2.*iS.w)+iS.x*40.;vU=position.xy;vec2 d=position.xy;if(k>.5)d=vec2(d.x*cos(a)-d.y*sin(a),(d.x*sin(a)+d.y*cos(a))*(.35+.65*abs(sin(a*.7))));
 vC=k>.5?(iS.w<.4?vec3(.62,.34,.05):iS.w<.75?vec3(.58,.20,.04):vec3(.42,.12,.04)):vec3(1.,1.02,1.05);vA=step(iS.y,uFk.x)*smoothstep(.5,.40,e)*smoothstep(0.,.06,p.z)*smoothstep(1.,.85,p.z);
 gl_Position=uVP*vec4(q+(uRight*d.x+uUp*d.y)*s,1.);if(vA<=.01)gl_Position=vec4(2.,2.,2.,1.);}`,Id=`${$e}
in vec2 vU;flat in vec3 vC;flat in float vA;out vec4 o;uniform vec2 uFk;void main(){float d=length(uFk.y>.5?vU*vec2(1.,1.5):vU),a=smoothstep(1.,uFk.y>.5?.8:.25,d)*vA*mix(.92,.95,uFk.y);o=vec4(vC*mix(vec3(.95),vec3(.50,.56,.70),uMix)*a,a);}`,Ld=`#define TOWNS
${$e}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out float vL;void main(){vU=position.xy;vL=uLight[int(iS.w+.5)]*uMix*(1.+.9*uFar);vec3 sw=swell(iS.xy,int(iS.w+.5));vec2 lf=lift(iS.xy,sw.xy,int(iS.w+.5));vL*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*2.6*(1.+.8*uFar);gl_Position=uVP*vec4(p,1.);if(vL<.01)gl_Position=vec4(2.,2.,2.,1.);}`,Nd="precision highp float;in vec2 vU;flat in float vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vec3(1.,.60,.26)*d*d*vL*.23,0.);}",Dd=`${$e}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,Wh="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Ud=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,Fd=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,Od="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",Bd="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",zd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",kd=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;var li=[1,1,1],wv=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],Vd=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],Hd=[[.71,.33,.24],[.36,.4,.44]];function Wd({make:i,box:t,round:e,tube:n,rod:s,quad:r,face:a}){let y=()=>{t(-.52,.52,0,1.04,-.72,.03,53,0,0,95),r([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],0,9,[250,250,250,250])};i("kai",()=>{y(),t(-.52,.52,-.016,.085,-.06,.052,8),t(-.52,.52,.092,.108,.034,.0375,28,0,0,235);for(let _ of[.17,.68])t(-.52,.52,_-.028,_+.028,.034,.0365,10,0,0,230),t(-.52,.52,_-.009,_+.009,.036,.046,11,0,0,235);for(let _ of[-.36,-.02,.32])n(1,[_,-.062,-.15],.082,.082,.046,34,{n:9}),n(1,[_,-.066,-.15],.036,.036,.004,53,{n:7});for(let _ of[-.26,.26])s([_,.035,.05],[_,.035,.105],.026,34,7),s([_,.035,.105],[_,.035,.122],.038,34,7,.034);t(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),i("apron",()=>{y(),t(-.004,.004,0,1.04,.034,.0352,9,0,0,225),t(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),i("coalheap",()=>{for(let[_,m,f,M]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])e([[f,0,34],[f*.86,M*.24,34],[f*.55,M*.62,34],[f*.24,M*.92,34],[0,M,34]],{x:_,y:m,n:7,sy:.92});t(-.6,.6,.33,.365,0,.13,19);for(let _ of[-.6,.565])t(_,_+.035,-.3,.365,0,.13,19)}),i("goods",()=>{for(let[_,m,f,M]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])t(_-M/2,_+M/2,m-M/2,m+M/2,f,f+M,20+(f?1:0),0,.004);for(let[_,m]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])e([[.058,0,19],[.07,.075,20],[.07,.085,34],[.058,.16,19],[0,.16,20]],{x:_,y:m,n:9});for(let[_,m,f]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])e([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:_,y:m,z:f,n:8,sx:1.15,sy:.8})}),i("greentanks",()=>{for(let[_,m,f]of[[-.36,.1,.3],[.32,.14,.26]])e([[f*1.12,0,8],[f*1.12,.04,8],[f,.04,45],[f,.3,45],[f,.3,31],[f,.37,31],[f,.37,45],[f*.86,.47,45],[f*.5,.55,45],[0,.58,45]],{x:_,y:m,n:18}),s([_,m,.57],[_,m,.64],.014,11,5);for(let _ of[-.24,-.3]){n(0,[-.55,_,.07],.02,.02,1.1,_<-.27?11:31,{n:7});for(let m of[-.4,0,.4])t(m-.012,m+.012,_-.012,_+.012,0,.06,10)}s([-.36,-.2,.07],[-.36,-.24,.07],.02,31,6),s([.32,-.13,.07],[.32,-.24,.07],.02,31,6)}),i("windparts",()=>{for(let[_,m]of[[-.24,.14],[-.09,.14],[.06,.14]])s([-.8,_,m],[-.62,_,m],.034,0,8,.04),s([-.62,_,m],[.2,_,m+.012],.04,0,8,.026),s([.2,_,m+.012],[.82,_,m+.03],.026,0,8,.004);for(let _ of[-.66,.1])t(_-.02,_+.02,-.3,.12,0,.105,28);for(let _ of[-.44,.3]){n(0,[_-.3,.3,.115],.115,.11,.6,45,{n:14,cap:10});for(let m of[-.2,.2])t(_+m-.02,_+m+.02,.2,.4,0,.03,28)}}),i("motorship",()=>{let _=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],m=[.1,.17,.215,.225,.225,.18,.095,.006],f=M=>.155+.075*Math.max(0,(M-.35)/.77)**2+.03*Math.max(0,(-M-.6)/.5)**2;for(let M=0;M<_.length-1;M++){let[L,E]=[_[M],_[M+1]],[R,I]=[m[M],m[M+1]],d=f(L),p=f(E);for(let[C,A,O,D,N]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let U=A===1,W=U?d:A,K=U?p:A,J=$=>$*O,rt=$=>$*D;a([[L,-J(R),C],[E,-J(I),C],[E,-rt(I),K],[L,-rt(R),W]],N),a([[E,J(I),C],[L,J(R),C],[L,rt(R),W],[E,rt(I),K]],N)}a([[L,-R,d-.022],[E,-I,p-.022],[E,I,p-.022],[L,R,d-.022]],20)}a([[_[0],m[0]*.86,-.15],[_[0],-m[0]*.86,-.15],[_[0],-m[0],f(_[0])],[_[0],m[0],f(_[0])]],26),t(-.24,.2,-.185,.185,.13,.25,0),t(-.2,.16,-.165,.165,.25,.35,0),t(0,.15,-.2,.2,.35,.43,0),t(.151,.154,-.17,.17,.375,.41,10);for(let M of[-.187,.187])t(-.2,.16,M-.001,M+.001,.175,.2,10);e([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[M,L]of[[-.62,1],[.52,-1]]){for(let E of[-.17,.17])t(M+E-.115,M+E+.115,-.105,.105,.12,.175,19),t(M+E-.1,M+E+.1,-.09,.09,.175,.188,2);s([M,0,.12],[M,0,.72],.016,7,6,.01),s([M,-.09,.6],[M,.09,.6],.008,7,5);for(let E of[-.3,.3])for(let R of[-.05,.05])s([M+Math.sign(E)*.02,R*.6,.24],[M+E,R*1.5,.52],.008,7,5,.006)}for(let M of[-.17,.17])e([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:M,z:.355,n:8,sx:1.9,sy:.8})}),i("floodlight",()=>{s([0,0,0],[0,0,1.02],.018,10,6,.012),t(-.13,.13,-.022,.022,1,1.035,10);for(let _ of[-.1,0,.1])t(_-.032,_+.032,-.045,-.018,.985,1.045,47,13)})}var Da=(i,t,e)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+t*n-e*s,i.p[1]/100+t*s+e*n]},jl=i=>i.L*1.04/2,Xd=.58,Fr=i=>i.L>5,Xh=i=>Fr(i)?[i.w*jl(i)/2,-i.w*jl(i)/2]:[0],qd=i=>Da(i,Xh(i)[0],-Xd),tc=(i,t,e=0)=>i<3?"sailship":i<7||i<10&&t<.45?"steamship":i<12?"motorship":t<e?"greenship":"cargo";function Yd(i,t,e,n,s,r,a){let o=i.kai;if(!o)return;let l=e.t,h=o.a/1e3,u=o.p[2]/100,g=jl(o),c=D=>r(n*997,D),x=Xh(o),y=0,_=(D,N,U,W=1,K=0,J=li,rt=li,$=.034)=>{let[j,H]=Da(o,N,U);s(`kai${n}.${D}${y++}`,D,j,H,u+$,W,h+K,J,rt,n,c(y))};if(o.j){let[D,N]=o.j;_("jetty",D/100,N/100+.8,1,0,li,li,-.02);for(let U of[-1,1])if(U<0||!a){let[W,K]=Da(o,D/100+U*.36,N/100+.55+.3*(U>0));s(`kai${n}.b${U}`,l<8?"sailship":"fishing",W,K,0,l<8?.42:.8,h+Math.PI/2*(U>0?1:-1),li,li,n,.5)}}if(x.length>1){let[D,N]=Da(o,x[1],-Xd);s(`moor${n}`,tc(l,c(3*l),e.green),D,N,0,1,h+(c(4)<.5?0:Math.PI),li,li,n,.5)}if(t.age<1){o.s.forEach((D,N)=>{let U=Math.max(1.6,D/100+.22),W=Math.ceil(U/1.6);for(let K=0;K<W;K++)_("jetty",x[N],-.12+.8+(W>1?(U-1.6)*K/(W-1):0),1,0,li,li,-.02);_("goods",x[N]+.55,D/100+.55,.8)});return}let m=wv[l<5?0:l<11?1:2],f=l>11&&t.age>2;for(let D=0;D<o.L;D++)for(let N=0;N<o.D;N++)_(N?"apron":"kai",-g+(D+.5)*1.04,N*1.04,1,0,m,li,0);if(o.g){let[D,N,U,W]=o.g,K=Math.hypot(U-D,W-N)/100,J=Math.max(1,Math.ceil((K+.1)/.5)),rt=Math.atan2(W-N,U-D)-Math.PI/2;for(let $=0;$<J;$++){let j=($+0)/J;s(`kai${n}.g${$}`,"apron",(D+(U-D)*j)/100,(N+(W-N)*j)/100,u-.004,.52,rt,[.45,.46,.48],li,n,.5)}}for(let D of f?o.L>6?[-g*.62,0,g*.62]:Fr(o)?[-g/2,g/2]:[0]:Fr(o)?[-g*.62,0,g*.62]:[-g*.45,g*.45])_(f?"crane2":"crane1",D,.425,f?.85:1.05);let M=t.k.coal||t.hearthd>.6||t.stackd>.7||t.net==="coal",L=l>6&&(t.ride>1&&t.ride<5||t.k.oilst||t.stackd===.55),E=t.k.sea&&t.k.sea.length&&l>12,R=e.green>0||t.k.efuel||t.k.ammonia,I=[R&&"greentanks",L&&(l<12?"oiltanks":"tanks"),L&&l>11&&o.D>2&&Fr(o)&&"tanks"].filter(D=>D),d=o.D>2,p=d?1.36:1.48,C=Math.max(2,Math.floor((2*g+.1)/1.25)),A=[...Array(C)].map((D,N)=>-g+(N+.5)*2*g/C),O=[];for(M&&O.push("coalheap"),E&&o.L>3&&O.push("windparts"),M&&!f&&C>4&&O.push("coalheap");O.length<C;)O.push(f?"boxes":"goods");if(d||(O[C-1]="ware",C>2&&I.length&&(O[C-2]=I[0])),A.forEach((D,N)=>{let U=O[(N*2+(N*2>=C&&C%2===0?1:0))%C];U==="ware"?_(U,D,p,.92,0,Vd[1],Hd[0]):_(U,D,p,U.endsWith("tanks")?.72:U==="boxes"?.96:U==="windparts"?.72:.94,U==="boxes"&&c(N)<.5?Math.PI:0)}),d){let D=Math.max(2,Math.floor(2*g/1.42));for(let N=0;N<D;N++){let U=-g+(N+.5)*2*g/D,W=D-1-N<D-1?I[D-1-N]:0;W?_(W,U,2.52,.76):_("ware",U,2.5,.96,0,Vd[(N+n)%3],Hd[N%2])}}if(l>4)for(let D of Fr(o)?[-g+.12,0,g-.12]:[-g+.12,g-.12])_("floodlight",D,.9);_(t.ride>1?"lorry":"cart",A[0]+.62,d?1.94:.98,t.ride>1?2.2:2.4,Math.PI*(c(8)<.5))}function Kd(i,t,e,n,s,r){let a=i.kai;if(!a)return[];let o=jl(a),l=Xh(a),h=[],u=a.p[2]/100+(t.age<1?0:.04),g=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],c=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]];return(t.age<1?l.map((y,_)=>[y+.05,(a.s[_]??100)/100+.28]):(Fr(a)?[[o*.33,.29],[-o*.31,.93],[o*.92,.95],[-o*.9,.3],[-o*.28,.27],[o*.3,1.97]]:[[o*.22,.28],[-o*.86,.3],[o*.84,.94],[-o*.16,.96]]).slice(0,r?4:6)).forEach(([y,_],m)=>{if(t.age>0&&a.D<3&&_>1.9)return;let[f,M]=Da(a,y,_);h.push({m:g[m%3],at:[f,M,u,a.a/1e3+(m%2?.6:-Math.PI/2)+s(e*71+m,3)],phase:9*s(e*71+m,4),c:c[(e+m)%4],k:.97+.1*s(m,5)})}),h}var Av=i=>{let t=Math.imul(i^i>>>15,2246822519);return t=Math.imul(t^t>>>13,3266489917),((t^t>>>16)>>>0)/4294967296},mt=(i,t)=>Av(Math.imul(i+1,73856093)^Math.imul(t+7,19349663)),Tv=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],Pn=i=>i.map(Tv),Et=[1,1,1],ec=[Pn(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),Pn(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),Pn(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),Pn(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),Pn(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),Pn(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),Pn(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],qh=[Pn(["#b5543c"]),Pn(["#b5543c","#b9543a","#5c6670","#a94c37"]),Pn(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),Pn(["#ad5039","#5c6670","#a94c37","#b9543a"]),Pn(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),Pn(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),Pn(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],$d=Pn(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),Yh=Pn(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),Ev={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},Rv=[0,.8,.62,.28,.36,.26,.5],Zd=[.28,.42,.56,.7,.86,.95,1];var nc=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]],Ts=(i,t)=>Math.max(2,Math.min(i.b.length,Math.round(i.b.length*(.62*Zd[t.age]+.38*Math.min(1,Math.sqrt(t.grown)))))),Ua={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function Kh(i,t,e){let n=[],s=[],r=[],a=[],o=i.towns,l=(h,u,g,c,x,y=1,_=0,m=Et,f=Et,M=13,L=0)=>n.push({key:h,m:u,x:g,y:c,z:x,s:y,a:_,A:m,B:f,t:M,seed:L});return o.forEach((h,u)=>{let g=t.areas[u],c=Math.cos(h.a/1e3),x=Math.sin(h.a/1e3),y=Ts(h,g),_=h.b.length,m=g.age,f=u*997,M=(d,p,C)=>[d[0]/100+p*c-C*x,d[1]/100+p*x+C*c,d[2]/100];for(let d=0;d<y;d++){let p=h.b[d],C=p[3],A=p[5]+f,O=p[4]===15,D=0;for(;D<m&&d>=Zd[D]*_;)D++;let N=Math.min(D,m);for(let H=N+1;H<=m;H++)(mt(A,H)<Rv[H]*(C===1&&H<6&&H>3?.45:1)||C===4&&H>N)&&(N=H);let U=`p${u}.${d}`;for(let H=0;H<4;H++)if(p[4]>>H&1){let[lt,dt,nt]=M(p,0,0);s.push({key:U+H,x:lt,y:dt,z:nt,s:1.525,a:h.a/1e3+[0,1,2,3][H]*Math.PI/2,age:m,zone:C===5&&!g.rail?2:C,seed:mt(A,40),t:u})}((d&1)===0||_<8)&&a.push([p[0]/100,p[1]/100,p[2]/100+.8,u]);let W=H=>ec[N][Math.floor(mt(A,60+H)*ec[N].length)],K=H=>qh[N][Math.floor(mt(A,80+H)*qh[N].length)];if(C===0){let[H,lt,dt]=M(p,.05,.72);l(U+"c",m>1&&_>14?"church2":"church",H,lt,dt,.92,h.a/1e3,Et,Et,u);let[nt,vt,Rt]=M(p,0,-.55);m<4?l(U+"m","market",nt,vt,Rt,1.05,h.a/1e3,Et,Et,u):l(U+"m","statue",nt,vt,Rt,1.1,0,Et,Et,u);for(let _t=0;_t<(e?3:6);_t++){let[yt,Ft,Me]=M(p,-1.05+_t*.42,-1.08);l(U+"t"+_t,"tree1",yt,Ft,Me,.62,0,Et,Et,u,mt(A,_t))}if(t.t>5){let[_t,yt,Ft]=M(p,-.88,.06);l(U+"x","fir",_t,yt,Ft,1,0,Et,Et,u,.5)}if(t.t>4)for(let _t=0,yt=Math.abs(c)>.707;_t<5;_t++){let[Ft,Me,$t]=yt?M(p,.98,-.98+_t*.16):M(p,-.98+_t*.16,-.98);l(U+"y"+_t,_t%2?"bikeb":"bike",Ft,Me,$t,.56,h.a/1e3+(yt?0:-Math.PI/2)+(mt(A,_t+91)-.5)*.3,$d[Math.floor(mt(A,_t+92)*$d.length)],Et,u,mt(A,_t))}continue}if(g.ride>3&&C<4&&O&&d%3===1){let[H,lt,dt]=M(p,1.17,d%2?.58:-.58);l(U+"ch","charger",H,lt,dt,1.15,h.a/1e3,Et,Et,u)}if(C===5&&g.rail){let[H,lt,dt]=M(p,0,.25);l(U+"s","station",H,lt,dt,1,h.a/1e3,Et,Et,u);let[nt,vt,Rt]=M(p,-.75,-.75);l(U+"h",m<2?"house1":m<4?"row3":"funkis",nt,vt,Rt,.95,h.a/1e3,W(1),K(1),u,mt(A,3));let[_t,yt,Ft]=M(p,.75,-.72);l(U+"h2",m<2?"house2":m<5?"row2":"office",_t,yt,Ft,.95,h.a/1e3,W(2),K(2),u,mt(A,4));continue}let J=C===5?2:C,rt=Ev[J][N].split(" "),$=rt[Math.floor(mt(A,N*7+1)*rt.length)],j=Math.floor(mt(A,5)*4)*Math.PI/2;if(d===2&&m>1&&J===1&&O&&_>9){let[H,lt,dt]=M(p,0,.5);l(U+"th","townhall",H,lt,dt,1.25,h.a/1e3,Et,Et,u,mt(A,2));for(let nt=0;nt<4;nt++){let[vt,Rt,_t]=M(p,-.9+nt*.6,-.75);l(U+"t"+nt,"tree2",vt,Rt,_t,.7,0,Et,Et,u,mt(A,nt))}continue}if($[0]==="+"&&O){let H=$.slice(1),[lt,dt,nt]=M(p,0,0),vt=["factory","hall","hallpv"].includes(H),Rt=h.a/1e3+(vt?mt(A,9)<.5?0:Math.PI:j);if(vt){let[_t,yt]=M(p,0,.42);l(U+"b",H,_t,yt,nt,.98,Rt,W(0),K(0),u,mt(A,3));let[Ft,Me]=M(p,-.7,-.95);l(U+"b2",m<3?"workshop":m<6?"tanks":"battery",Ft,Me,nt,m<3?.8:.62,h.a/1e3,W(1),K(1),u,mt(A,4))}else l(U+"b",H,lt,dt,nt,H==="farm"?1:.98,Rt,W(0),K(0),u,mt(A,3));if(H==="block")for(let _t=0;_t<(e?1:3);_t++){let yt=mt(A,_t+50)*6.3,[Ft,Me,$t]=M(p,(.12+.2*_t)*Math.cos(yt),(.12+.2*_t)*Math.sin(yt));l(U+"t"+_t,_t===1?"tree2":"tree1",Ft,Me,$t,.62+.3*mt(A,_t+53),0,Et,Et,u,mt(A,_t+56))}if(Ua[H]&&g.stack>0&&r.push({i:u,m:H,x:lt,y:dt,z:nt,a:Rt,s:.98,p:g.stack*Ua[H],d:g.stackd,w:[lt,dt]}),H==="farm")for(let _t=0;_t<2;_t++){let[yt,Ft,Me]=M(p,-1.1+2.2*_t,-1.05+mt(A,_t)*.5);l(U+"t"+_t,"tree1",yt,Ft,Me,1,0,Et,Et,u,mt(A,_t+20))}continue}if($[0]==="="&&O){for(let H=0;H<2;H++){let[lt,dt,nt]=M(p,0,H?.66:-.6);l(U+"b"+H,$.slice(1),lt,dt,nt,.98,h.a/1e3,W(H),K(H),u,mt(A,H+3))}for(let H=0;H<4;H++){let[lt,dt,nt]=M(p,-1+H*.66,.05);l(U+"t"+H,"tree1",lt,dt,nt,.85,0,Et,Et,u,mt(A,H))}continue}if(O&&J>0&&J<4&&mt(A,71)<(e?.45:.7)){let[H,lt,dt]=M(p,(mt(A,72)-.5)*.34,(mt(A,73)-.5)*.34);l(U+"sn","snowman",H,lt,dt,.8,mt(A,74)*1.6-.8,Et,Et,u,.5)}for(let H=0;H<4;H++){if(!(p[4]>>H&1))continue;let lt=rt[Math.floor(mt(A,H*11+N*3+2)*rt.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(lt)&&(lt=J===4?N<3?"workshop":"silo":rt.find(Ft=>!/^[+=.]/.test(Ft))||"house1");let dt=N===0?.22:.05,[nt,vt,Rt]=M(p,nc[H][0]+(mt(A,H+30)-.5)*dt,nc[H][1]+(mt(A,H+34)-.5)*dt),_t=N===0?(mt(A,H+50)-.5)*1.1:0,yt=h.a/1e3+(H<2?0:Math.PI)+_t;if(lt==="."){for(let Ft=0;Ft<(e?1:3);Ft++)l(U+H+"g"+Ft,mt(A,Ft+H*5)<.5?"tree1":"tree2",nt+(mt(A,Ft+H*9+90)-.5)*.9,vt+(mt(A,Ft+H*9+95)-.5)*.9,Rt,.85+.4*mt(A,Ft+70),0,Et,Et,u,mt(A,Ft+71));continue}if(l(U+H,lt,nt,vt,Rt,N===0?1.04:.98,yt,W(H),K(H),u,mt(A,H+13)),Ua[lt]&&g.stack>0&&r.push({i:u,m:lt,x:nt,y:vt,z:Rt,a:yt,s:.98,p:g.stack*Ua[lt],d:g.stackd}),H===0&&g.hearth>0&&N<5&&(d&1)===0&&r.push({i:u,x:nt+.15*c,y:vt+.15*x,z:Rt+[.82,.95,1.45,1.3,1.3][N],r:.055,p:g.hearth,d:g.hearthd}),!e&&(m===0||m>4||H===1&&J>1)){let[Ft,Me,$t]=M(p,nc[H][0]*1.86,nc[H][1]*1.86);l(U+H+"t",m===0?"tree2":"tree1",Ft,Me,$t,.62+.3*mt(A,H+44),0,Et,Et,u,mt(A,H+45))}}}if(m>1){let d=h.b[Math.min(_-1,Math.round(_*.55))];if(d[3]<4&&y>_*.55){let[p,C,A]=M(d,1.36,1.36);l(`w${u}`,"watertower",p,C,A,1.05,0,Et,Et,u)}}if(m>3&&_>12){let[d,p,C]=M(h.b[Math.min(y,_)-1],-1.3,1.3);l(`tv${u}`,"mast",d,p,C,1.2,.4,Et,Et,u)}Yd(h,g,t,u,l,mt,e),h.s.H.forEach((d,p)=>{let C=d[0]/100,A=d[1]/100,O=d[2]/100,D=d[3]/1e3;l(`f${u}.${p}`,"farm",C,A,O,.95,D,ec[0][p%3],m>1&&mt(f,p+77)<.18+m*.12?qh[1][p%3?0:1]:Et,u,mt(f,p+90)),m>3&&l(`fs${u}.${p}`,"silo",C+1.35,A+.3,O,.6,D,Et,Et,u);for(let N=0;N<(e?2:4);N++)l(`ft${u}.${p}.${N}`,"tree1",C-1.3+mt(f+p,N)*.4,A-.9+N*.55,O,1.15,0,Et,Et,u,mt(f+p,N+9))});let L=(d,p)=>{let C=d[p];return C&&[C[0]/100,C[1]/100,(C[2]??0)/100,(C[3]??0)/1e3]},E=(d,p,C,A,O,D=0,N=0)=>{let U=L(C,A);if(U)return l(`${d}${u}.${A}`,p,U[0],U[1],U[2],O,U[3],ec[1][3],Et,u,mt(f,A)),D>0&&r.push({i:u,m:p,x:U[0],y:U[1],z:U[2],a:U[3],s:O,p:D,d:N}),U},R=g.k,I=h.s;for(let[d,p]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let C=R[d];if(!C)continue;let[A,O,D]=C;for(let N=0;N<A;N++)E(d,D?"power1":d,I.S,p+4*N,D?O*1.05:O,(g.burn[d]||0)*Ua[d],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[d])}for(let[d,p,C]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let A=R[d];if(A)for(let O=0;O<Math.min(A[0],C?2:1);O++)E(d,d,I.X,p+O*C,A[1])}for(let[d,p]of[["nuclear",I.N],["abroad",I.C],["solheat",I.T],["geo",I.G],["soec",I.Y],["char",I.K]]){let C=R[d];if(!(!C||!p))for(let A=0;A<Math.min(C[0],p.length);A++)E(d,d,p,A,C[1])}for(let d=0;d<(R.wet||0);d++)E("wet","wet",I.L,d,1);g.net&&E("net",g.net==="hp"?"heatpumps":g.net==="wood"?"woodst":g.net==="gas"?"gasst":"power1",I.X,I.X.length-1,g.net==="hp"?1:.62,g.net==="hp"?0:.35,g.net==="coal"?.6:.15);for(let d=0;d<(R.windmill||0);d++){let p=E("mill","mill",I.M,d,1);p&&l(`mills${u}.${d}`,"sails",p[0]+Math.sin(p[3])*.36,p[1]-Math.cos(p[3])*.36,p[2]+1.62,1,p[3],Et,Et,u,mt(f,d+5))}for(let d=0;d<(R.watermill||0);d++){let p=E("wm","watermill",I.R,d,1.05);p&&l(`wmw${u}.${d}`,"wheel",p[0]-.63*Math.cos(p[3]),p[1]-.63*Math.sin(p[3]),p[2]+.21,1.05,p[3],Et,Et,u,mt(f,d+5))}for(let d=0;d<(R.turbine||0);d++)E("hy","hydro",I.R,I.R.length-1-d,1.05);for(let d=0;d<(R.biogas||0);d++)E("bio","biogas",I.B,d,1);for(let d=0;d<(R.sun||0);d++)E("pv","solar",I.P,d,1.05);(R.wind||[]).forEach((d,p)=>{let C=L(I.W,p);if(!C)return;let A=t.yaw+C[3]*.25,O=d<0?"tower0":"tower",D=i.hub[O],N=Math.abs(d);l(`wt${u}.${p}`,O,C[0],C[1],C[2],N,A,Et,Et,u,mt(f,p)),l(`wb${u}.${p}`,d<0?"vanes":"blades",C[0]-D[1]*-Math.sin(A)*N,C[1]+D[1]*Math.cos(A)*N,C[2]+D[2]*N,N,A,Et,Et,u,mt(f,p+300))}),(R.sea||[]).forEach((d,p)=>{let C=I.O[p];if(!C)return;let A=t.yaw+(mt(f,p)-.5)*.12,O=i.hub.towersea,D=C[0]/100,N=C[1]/100;l(`ot${u}.${p}`,"towersea",D,N,0,d,A,Et,Et,13,mt(f,p)),l(`ob${u}.${p}`,"blades",D+O[1]*Math.sin(A)*-d,N+O[1]*Math.cos(A)*d,O[2]*d,d*1.06,A,Et,Et,13,mt(f,p+300))});for(let d=0;d<(R.forest||0);d++){let p=L(I.F,d);if(!p)continue;let C=e?9:19;for(let A=0;A<C;A++){let O=1.75*Math.sqrt((A+.5)/C),D=A*2.4+d;l(`wo${u}.${d}.${A}`,mt(f+d,A)<.45?"pine":"tree1",p[0]+O*Math.cos(D),p[1]+O*Math.sin(D),p[2],1.05+.5*mt(f+d,A+40),0,Et,Et,u,mt(f+d,A+60))}}}),t.store&&t.store.forEach((h,u)=>h&&l(`ccs${u}`,"platform",i.ccs[u][0],i.ccs[u][1],0,1.25,.3,Et,Et,13)),{out:n,plots:s,smoke:r,glow:a}}function Jd(i,t){let e=[],n=[],s=[],r=[],a=[],o=[],l=[],h=t["m.P"].length/3,u=t["m.I"].length,g=p=>Math.round(p/8*32767),c=(p,C,A,O,D)=>{let N=h+e.length/3;for(let[U,W]of p.entries())e.push(g(W[0]),g(W[1]),g(W[2])),n.push(C[0]*127,C[1]*127),s.push(A),r.push(O),a.push(D[U]),o.push(0,0);l.push(N,N+1,N+2,N,N+2,N+3)},x=(p,C,A,O,D,N,U,W=0,K=0,J=150)=>{let rt=p+K,$=C-K,j=A+K,H=O-K,lt=[J,J,245,245];c([[p,A,D],[C,A,D],[$,j,N],[rt,j,N]],[0,-1],U,W,lt),c([[C,A,D],[C,O,D],[$,H,N],[$,j,N]],[1,0],U,W,lt),c([[C,O,D],[p,O,D],[rt,H,N],[$,H,N]],[0,1],U,W,lt),c([[p,O,D],[p,A,D],[rt,j,N],[rt,H,N]],[-1,0],U,W,lt),c([[rt,j,N],[$,j,N],[$,H,N],[rt,H,N]],[0,0],U,W,[255,255,255,255])},y=([p,C,A])=>{let O=Math.abs(p)+Math.abs(C)+Math.abs(A);return p/=O,C/=O,A>=0?[p,C]:[(1-Math.abs(C))*(p<0?-1:1),(1-Math.abs(p))*(C<0?-1:1)]},_=0,m=(p,C)=>{let A=_=u+l.length;C(),i.models[p]={i:[A,u+l.length-A],f:[40,20]}},f=p=>{let C=i.pal.indexOf(p);return C<0?i.pal.push(p)-1:C},M=(p,C,A=0,O=235)=>{let D=p[0],N=p[1],U=p[3],W=[N[0]-D[0],N[1]-D[1],N[2]-D[2]],K=[U[0]-D[0],U[1]-D[1],U[2]-D[2]];c(p,y([W[1]*K[2]-W[2]*K[1],W[2]*K[0]-W[0]*K[2],W[0]*K[1]-W[1]*K[0]]),C,A,[O,O,O,O])},L=(p,{x:C=0,y:A=0,z:O=0,f:D=1,n:N=12,k:U=0,sx:W=1,sy:K=1,col:J}={})=>{let rt=p.map(($,j)=>{let H=p[Math.max(0,j-1)],lt=p[Math.min(p.length-1,j+1)],dt=lt[1]-H[1],nt=H[0]-lt[0],vt=Math.hypot(dt,nt)||1;return[dt/vt,nt/vt]});for(let $=0;$<p.length-1;$++)for(let j=0;j<N;j++){let H=[j/N*6.28319,(j+1)/N*6.28319],lt=(_t,yt)=>[C+D*W*p[yt][0]*Math.cos(_t),A+D*K*p[yt][0]*Math.sin(_t),O+D*p[yt][1]],dt=(_t,yt)=>y([rt[yt][0]*Math.cos(_t)/W,rt[yt][0]*Math.sin(_t)/K,rt[yt][1]+1e-4]),nt=J?J($,(H[0]+H[1])/2):p[$][2],vt=h+e.length/3,Rt=[[H[0],$],[H[1],$],[H[1],$+1],[H[0],$+1]];for(let[_t,yt]of Rt){e.push(...lt(_t,yt).map(g));let Ft=dt(_t,yt);n.push(Ft[0]*127,Ft[1]*127),s.push(nt),r.push(Array.isArray(U)?U[$]:U),a.push(O+D*p[yt][1]<.03?170:245),o.push(0,0)}l.push(vt,vt+1,vt+2,vt,vt+2,vt+3)}},E=(p,C,A,O,D,N,{n:U=10,k:W=0,cap:K=N}={})=>{let J=(j,H,lt)=>{let dt=[0,0,0];return dt[p]=lt,dt[(p+1)%3]=H*Math.cos(j),dt[(p+2)%3]=H*Math.sin(j),[C[0]+dt[0],C[1]+dt[1],C[2]+dt[2]]},rt=j=>{let H=[0,0,0];return H[(p+1)%3]=Math.cos(j),H[(p+2)%3]=Math.sin(j),y(H)},$=j=>{let H=[0,0,0];return H[p]=j,y(H)};for(let j=0;j<U;j++){let H=j/U*6.28319,lt=(j+1)/U*6.28319,dt=h+e.length/3;for(let[nt,vt,Rt]of[[H,A,0],[lt,A,0],[lt,O,D],[H,O,D]]){let _t=rt(nt);e.push(...J(nt,vt,Rt).map(g)),n.push(_t[0]*127,_t[1]*127),s.push(N),r.push(W),a.push(225),o.push(0,0)}l.push(dt,dt+1,dt+2,dt,dt+2,dt+3)}for(let[j,H,lt]of[[A,0,-1],[O,D,1]]){if(K<0||j<1e-4)continue;let dt=h+e.length/3,nt=$(lt);for(let vt=0;vt<U;vt++)e.push(...J(vt/U*6.28319,j,H).map(g)),n.push(nt[0]*127,nt[1]*127),s.push(K),r.push(0),a.push(235),o.push(0,0);for(let vt=1;vt<U-1;vt++)lt>0?l.push(dt,dt+vt,dt+vt+1):l.push(dt,dt+vt+1,dt+vt)}},R=(p,C,A,O,D=5,N=A,U=0)=>{let W=[C[0]-p[0],C[1]-p[1],C[2]-p[2]],K=Math.hypot(...W)||1;W.forEach((lt,dt)=>W[dt]=lt/K);let J=Math.abs(W[2])<.9?[0,0,1]:[1,0,0],rt=(lt,dt)=>[lt[1]*dt[2]-lt[2]*dt[1],lt[2]*dt[0]-lt[0]*dt[2],lt[0]*dt[1]-lt[1]*dt[0]],$=rt(J,W),j=Math.hypot(...$);$.forEach((lt,dt)=>$[dt]=lt/j);let H=rt(W,$);for(let lt=0;lt<D;lt++){let dt=h+e.length/3;for(let[nt,vt,Rt]of[[lt/D,p,A],[(lt+1)/D,p,A],[(lt+1)/D,C,N],[lt/D,C,N]]){let _t=Math.cos(nt*6.28319),yt=Math.sin(nt*6.28319),Ft=[0,1,2].map($t=>$[$t]*_t+H[$t]*yt);e.push(...Ft.map(($t,Le)=>g(vt[Le]+$t*Rt)));let Me=y(Ft);n.push(Me[0]*127,Me[1]*127),s.push(O),r.push(U),a.push(235),o.push(0,0)}l.push(dt,dt+1,dt+2,dt,dt+2,dt+3)}},I=p=>{let C=Math.cos(p),A=Math.sin(p),O=l[_-u]-h,D=1e9;for(let N=O;N<e.length/3;N++){let U=e[3*N],W=e[3*N+2];e[3*N]=Math.round(U*C-W*A),e[3*N+2]=Math.round(U*A+W*C),D=Math.min(D,e[3*N+2]);let K=n[2*N]/127,J=n[2*N+1]/127,rt=1-Math.abs(K)-Math.abs(J);rt<0&&([K,J]=[(1-Math.abs(J))*(K<0?-1:1),(1-Math.abs(K))*(J<0?-1:1)]);let $=y([K*C-rt*A,J,K*A+rt*C]);n[2*N]=$[0]*127,n[2*N+1]=$[1]*127}for(let N=O;N<e.length/3;N++)e[3*N+2]-=D};function d(){let p=(C,A,O)=>{let D=new A(t[C].length+O.length);D.set(t[C]),D.set(O,t[C].length),t[C]=D};p("m.P",Int16Array,e),p("m.N",Int8Array,n),p("m.C",Uint8Array,s),p("m.K",Uint8Array,r),p("m.S",Uint8Array,a),p("m.U",Int8Array,o),p("m.I",Uint16Array,l)}return{P:e,N:n,C:s,K:r,S:a,U:o,I:l,v0:h,q:g,oct:y,quad:c,box:x,face:M,round:L,tube:E,rod:R,make:m,lean:I,hue:f,done:d}}var Ji=0,Ks=1,ic=2,Fa=3,Qd=4,Es=5,sc=6,$h=7;var jd=6.2;function tp(i,{mesh:t,own:e,small:n}){let s=i.n,r=i.points,a=new Uint8Array(r.length),o=i.bones.map(M=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[M]||[0,0,0]);a.set(r);for(let M=0;M<s;M++){let L=M*16,E=r[L+14]/255,R=[0,0,0,0,0],I=[0,0,0,0,0],d=0;for(let[C,A]of[[r[L+12],E],[r[L+13],1-E]]){let[O,,D]=o[C];R[O]+=A,I[O]+=D*A,C>0&&C<9&&(d+=A)}let p=0;for(let C=1;C<5;C++)R[C]>(p?R[p]:0)&&(p=C);a[L+12]=p,a[L+13]=255*(p>2?Math.abs(R[3]-R[4]):R[p]),a[L+14]=255*I[p],a[L+15]=255*d}let l=new Ii(new Uint16Array(a.buffer),8),h=new Ii(a,16),u=new ri(l,3,0,!0),g=new Ii(new Int8Array(a.buffer),16),c=new ri(g,2,6,!0),x=new ri(h,4,8,!0),y=new ri(h,4,12,!1),_=new de(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),m={},f=n?90:150;for(let[M,L,E]of i.chunks){let R=new $i,I=i.joints[M],d=D=>{let N=new ys(new Float32Array(f*4),4);return N.setUsage(Nr),R.setAttribute(D,N),N},p=(D,N)=>[(I[D+"R"][1]+I[D+"L"][1])/2,(I[D+"R"][2]+I[D+"L"][2])/2],C=0,A=1e9;for(let D=L;D<L+E;D++)C=Math.max(C,i.idx[D]),A=Math.min(A,i.idx[D]);R.setIndex(new we(new Uint16Array(i.idx.subarray(L,L+E)),1)),R.setAttribute("position",u),R.setAttribute("aO",c),R.setAttribute("aC",x),R.setAttribute("aB",y);let O={c:0,g:R,P:d("iP"),R:d("iR"),A:d("iA")};O.m=t(R,e(dd,Gh,{uL:{value:_},uJ:{value:new de(...p("S"),...p("E"))},uK:{value:new de(...p("H"),...p("K"))}}),1),R.instanceCount=0,O.m.visible=!1,m[M]=O}return{has:M=>!!m[M],kinds:Object.keys(m),clear(){for(let M in m)m[M].c=0},add(M,L,E,R,I,d,p=0,C=0,A=[.6,.6,.6],O=13){let D=m[M];if(!D||D.c>=f)return;let N=4*D.c++;D.P.array.set([L,E,R,I/jd],N),D.R.array.set([Math.cos(d),Math.sin(d),C%6283.1853,p],N),D.A.array.set([A[0],A[1],A[2],O],N)},flush(){for(let M in m){let L=m[M];if(L.g.instanceCount=L.c,L.m.visible=L.c>0,L.c)for(let E of[L.P,L.R,L.A])E.clearUpdateRanges(),E.addUpdateRange(0,L.c*4),E.needsUpdate=!0}}}}function ep(i,{mesh:t,own:e,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let u=new ln,g=s.points,c=new Ii(new Uint16Array(g.buffer,g.byteOffset,g.length/2),8),x=new Ii(g,16),y=new Ii(new Int8Array(g.buffer,g.byteOffset,g.length),16);return u.setAttribute("position",new ri(c,3,0,!0)),u.setAttribute("aO",new ri(y,2,6,!0)),u.setAttribute("aC",new ri(x,4,8,!0)),u.setAttribute("aB",new ri(x,4,12,!1)),u.setIndex(new we(s.idx,1)),u})()),a=new Float32Array(252),o={uL:{value:new de(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:a},uAt:{value:new de},uTo:{value:new de}},l=e(pd,md,o),h=[0,1,2,3,4].map(()=>{let u=t(r,l,1);return u.visible=!1,u});return{P:i,show(u,g,c,x,y,_,m){i.matrices(m).forEach((M,L)=>a.set(M,L*12)),o.uAt.value.set(u,g,c,x/jd),o.uTo.value.set(Math.cos(y),Math.sin(y),_,0);let f=i.parts();h.forEach((M,L)=>{M.visible=!!f[L],f[L]&&(M.range=f[L])})},ready(){h.forEach(u=>u.onBeforeRender=()=>{r.setDrawRange(u.range[0],u.range[1])})},hide(){h.forEach(u=>u.visible=!1)},gone(){h.forEach(u=>n.remove(u)),l.dispose()}}}var np=(i,t,e)=>i<t?t:i>e?e:i;function ip({box:i,quad:t,make:e}){e("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),e("ring",()=>{for(let a=0;a<28;a++){let o=a/28*6.28319,l=(a+1)/28*6.28319,h=Math.cos,u=Math.sin;t([[.8*h(o),.8*u(o),0],[1*h(o),1*u(o),0],[1*h(l),1*u(l),0],[.8*h(l),.8*u(l),0]],[0,0],29,0,[255,255,255,255])}}),e("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,a=.71,o=.3,l=.12;for(let[h,u,g,c]of[[0,o,0,(a-l)/2],[0,o,(a+l)/2,a],[o+l,r,0,(a-l)/2],[o+l,r,(a+l)/2,a]])i(n+h,n+u,-.012,.012,s+g,s+c,27,0,0,235);i(n+o,n+o+l,-.014,.014,s,s+a,0,0,0,240),i(n,n+r,-.013,.013,s+(a-l)/2,s+(a+l)/2,0,0,0,240)})}function Qh(i,t,e){let n=i.models[e];if(n.size)return n.size;let[s,r]=n.i,a=t["m.I"],o=t["m.P"],l=0,h=0;for(let u=s;u<s+r;u++){let g=a[u]*3;l=Math.max(l,o[g+2]),h=Math.max(h,Math.abs(o[g]),Math.abs(o[g+1]))}return n.size=[l/32767*8,h/32767*8]}var rc=3.05,sp=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function Cv(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=c=>{let x=c[0]/100-r,y=c[1]/100-a;return[Math.round((x*n+y*s)/rc),Math.round((-x*s+y*n)/rc)]},l=new Map,h=(c,x)=>c*4096+x,u=(c,x,y)=>{let _=h(c,x),m=l.get(_);if(!m){let f=(c-.5)*rc,M=(x-.5)*rc;l.set(_,m={x:r+f*n-M*s,y:a+f*s+M*n,z:y,to:new Set})}return m},g=[];for(let c=0;c<t;c++){let x=i.b[c],[y,_]=o(x),m=x[2]/100,f=[u(y,_,m),u(y+1,_,m),u(y+1,_+1,m),u(y,_+1,m)];for(let M=0;M<4;M++){let L=f[(M+1)%4];e([f[M].x,f[M].y],[L.x,L.y])&&(f[M].to.add(L),L.to.add(f[M]))}g.push({z:x[3],q:f})}return{B:g,all:[...l.values()].filter(c=>c.to.size)}}function Pv(i,t){if(i===t)return[i];let e=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let a=n[r];if(a===t)break;for(let o of a.to)e.has(o)||(e.set(o,a),n.push(o))}if(!e.has(t))return null;let s=[];for(let r=t;r;r=e.get(r))s.push(r);return s.reverse()}var Zh=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],Jh=i=>i<5?0:i<10?1:i<14?2:3,jh=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function rp(i,t,e,n,s=0,r=()=>!0,a=()=>!0){let o=Ts(i,t),l=Cv(i,o,a),h=l.B.filter(f=>f.z>0&&f.z<4||f.z===5),u=l.B.filter(f=>f.z===4||f.z===0||f.z===1),g=[],c=sp[t.age<2?0:t.age<4?1:2],x=[...i.s.H.slice(0,t.age<3?7:3),...t.k.coal||t.k.gasst||t.k.woodst||t.k.oilst||t.k.nuclear?i.s.S.slice(0,1):[]].map(f=>[f[0]/100,f[1]/100,f[2]/100]),y=Math.round((n?46:80)*np(.35+o/22,.4,1.5));if(!h.length||!u.length)return g;for(let f=0;f<y;f++){let M=h[Math.floor(mt(e*97+f,11)*h.length)],L=M.q[Math.floor(mt(e*97+f,12)*4)],E=mt(e*97+f,13)<(t.age<2?.42:t.age<4?.18:.07)&&x.length,R=null,I=null;if(E){I=x[Math.floor(mt(e*97+f,14)*x.length)];let N=1e9;for(let U of l.all){let W=Math.hypot(U.x-I[0],U.y-I[1]);W<N&&(N=W,R=U)}if(!R||!a([R.x,R.y],I))continue}else R=u[Math.floor(mt(e*97+f,15)*u.length)].q[Math.floor(mt(e*97+f,16)*4)];let d=Pv(L,R);if(!d||d.length+(I?1:0)<2)continue;let p=(mt(e*97+f,17)<.5?-1:1)*(.3+.08*mt(e*97+f,37)),C=d.map((N,U)=>{let W=d[Math.min(d.length-1,U+1)],K=d[Math.max(0,U-1)],J=Math.hypot(W.x-K.x,W.y-K.y)||1;return[N.x-(W.y-K.y)/J*p,N.y+(W.x-K.x)/J*p,N.z]});I&&C.push([I[0]+(mt(f,18)-.5)*1.2,I[1]+(mt(f,19)-.5)*1.2,I[2]]);let A=[0];for(let N=1;N<C.length;N++)A.push(A[N-1]+Math.hypot(C[N][0]-C[N-1][0],C[N][1]-C[N-1][1]));let O=A[A.length-1],D=E&&s<5?"farmer":Zh[Jh(s)][Math.floor(mt(f,20)*6)];g.push({m:D,p:C,L:A,len:O,v:.46+.24*mt(f,21),rest:3+7*mt(f,22),s:0,phase:mt(e*97+f,23)*(2*O/.6+16),c:c[Math.floor(mt(f,24)*c.length)],k:(/girl|boy/.test(D)?.68:.95)+.12*mt(f,25)})}let _=Math.cos(i.a/1e3),m=Math.sin(i.a/1e3);if(l.all.length)for(let f=0;f<(n?7:12);f++){let M=l.all[Math.floor(mt(e*53+f,31)*l.all.length)],L=mt(e*53+f,32)<.5?-1:1,E=mt(e*53+f,38)<.5?-1:1,R=mt(e*53+f,39)<.5,I=A=>{let O=R?E*A:L*.345,D=R?L*.345:E*A;return[M.x+O*_-D*m,M.y+O*m+D*_]},d=I(.62),p=I(1.1);if(!r(...d)||!r(...p))continue;let C=Math.atan2(p[1]-d[1],p[0]-d[0]);for(let A of[1,-1]){let O=A>0?d:p;g.push({m:Zh[Jh(s)][Math.floor(mt(f*2+(A>0?1:0),33)*5)],at:[O[0],O[1],M.z+.05,C+(A>0?0:Math.PI)],phase:9*mt(f*2+(A>0?1:0),34),c:c[Math.floor(mt(f*2+(A>0?1:0),35)*c.length)],k:.95+.12*mt(f,36)})}}return g}var tu=(i,t,e=0)=>{let n=Zh[Jh(i)][Math.floor(mt(t,40)*6)],s=sp[e<2?0:e<4?1:2];return{m:n,c:s[Math.floor(mt(t,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*mt(t,42),phase:9*mt(t,43)}};function eu(i,t){if(i.at)return[...i.at,1,0,Math.sin(t*.37+i.phase*3)>.72?Es:Ji];let e=i.len/i.v,n=2*e+2*i.rest,s=(t+i.phase)%n,r,a=!1;if(s<i.rest)return null;if(s-=i.rest,s<e)r=s*i.v;else{if(s-=e,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,a=!0}let o=i.L,l=0;for(;l<o.length-2&&o[l+1]<r;)l++;let h=i.p[l],u=i.p[l+1],g=o[l+1]-o[l]||1,c=np((r-o[l])/g,0,1);return[h[0]+(u[0]-h[0])*c,h[1]+(u[1]-h[1])*c,h[2]+(u[2]-h[2])*c+.05,Math.atan2(u[1]-h[1],u[0]-h[0])+(a?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),a?i.len-r:r,Ks]}var Qi=3.05,ci=.145,hi=.37,Oi=Qi-2*hi,nu=(i,t,e)=>i<t?t:i>e?e:i,Iv={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function ap({make:i,box:t,round:e,tube:n,rod:s,hue:r}){let x=r("#2b2d31"),y=r("#f3ead6"),_=r("#c79a5b"),m=r("#5fd08a"),f=(R,I,d,p,C,A=11)=>{n(1,[R,I-C,d],p,p,2*C,x,{n:12});let O=I<0?-1:1;n(1,[R,I+O*C-(O<0?.003:0),d],p*.58,p*.58,.003,A,{n:8})},M=(R,I,d,p)=>{let A=(O,D,N)=>[R+D*Math.cos(O),I+N,d+D*Math.sin(O)];for(let O=0;O<14;O++){let D=O/14*6.28319,N=(O+1)/14*6.28319;s(A(D,p,0),A(N,p,0),.016,x,4)}for(let O=0;O<3;O++){let D=O*1.0472+.3;s(A(D,p,0),A(D+3.14159,p,0),.005,11,3)}s([R,I-.022,d],[R,I+.022,d],.018,11,5)},L=(R,I)=>{s([R,-.105,I],[R,.105,I],.011,11,4);for(let d of[-1,1])s([R-.002,d*.105,I],[R-.045,d*.115,I-.004],.014,x,4)},E=R=>()=>{let I=(d,p,C=.014)=>s(d,p,C,0,5,C,9);M(-.225,0,.15,.15),M(.235,0,.15,.15),I([-.225,.014,.15],[-.03,.014,.14]),I([-.03,0,.14],[-.092,0,.345]),I([-.03,0,.14],[.15,0,.33]),I([-.085,0,.32],[.148,0,.345]),I([-.225,0,.15],[-.088,0,.33],.01),I([.143,0,.405],[.235,0,.15],.015),s([.143,0,.4],[.128,0,.455],.011,11,4),L(.122,.458),t(-.15,-.03,-.034,.034,.345,.372,46,0,.008),t(-.33,-.13,-.03,.03,.312,.322,34),n(1,[-.03,-.028,.14],.036,.036,.056,34,{n:8}),R&&(t(.205,.335,-.07,.07,.325,.425,_,0,-.012),t(.211,.329,-.064,.064,.4255,.4265,46))};i("bike",E(!1)),i("bikeb",E(!0)),i("boxbike",()=>{let R=(I,d,p=.014)=>s(I,d,p,0,5,p,9);M(-.3,0,.15,.15);for(let I of[-1,1])M(.3,I*.205,.13,.13);R([-.3,.014,.15],[-.11,.014,.14]),R([-.11,0,.14],[-.165,0,.345]),R([-.11,0,.14],[.08,0,.23]),R([-.3,0,.15],[-.16,0,.33],.01),s([.08,0,.23],[.045,0,.44],.013,11,4),L(.04,.446),t(-.225,-.105,-.034,.034,.345,.372,46,0,.008),n(1,[-.11,-.028,.14],.036,.036,.056,34,{n:8}),t(.095,.505,-.165,.165,.105,.3,0,9,-.018),t(.112,.488,-.15,.15,.3005,.3015,46),s([.3,-.185,.13],[.3,.185,.13],.012,34,4)}),i("oldcar",()=>{t(-.1,.096,-.032,.032,.024,.036,34),t(-.104,.026,-.039,.039,.034,.07,0,9,.002),t(.026,.09,-.024,.024,.034,.064,0,9,.004),t(.089,.094,-.021,.021,.03,.062,11,0,.002),t(-.094,.02,-.036,.036,.07,.098,32,0,.003);for(let R of[-.094,-.038,.016])for(let I of[-1,1])t(R,R+.006,I<0?-.0385:.034,I<0?-.034:.0385,.07,.098,0,9);t(-.101,.028,-.04,.04,.098,.107,46,0,.006);for(let R of[-1,1]){let I=R<0?-.054:.034,d=R<0?-.034:.054;for(let p of[.06,-.066])t(p-.034,p+.034,I,d,.046,.055,0,9,.004),f(p,R*.045,.025,.025,.006,y);t(-.04,.034,I,d,.026,.031,34),n(0,[.078,R*.031,.06],.0085,.01,.014,11,{n:8,cap:47})}n(0,[-.112,0,.056],.021,.021,.008,x,{n:12}),n(0,[-.114,0,.056],.012,.012,.003,y,{n:8})}),i("bus",()=>{t(-.205,.205,-.052,.052,.026,.072,0,9,.002),t(-.202,.202,-.05,.05,.072,.108,32);for(let R of[-.202,-.137,-.072,-.007,.058,.123,.194])t(R,R+.008,-.0515,.0515,.072,.108,y);t(-.205,.205,-.052,.052,.106,.123,y,0,.007),t(-.206,.206,-.0528,.0528,.068,.0725,y),t(.2045,.2065,-.03,.03,.109,.118,47,0,.001);for(let R of[-1,1]){t(.2045,.207,R*.036-.008,R*.036+.008,.036,.046,47),t(-.207,-.2045,R*.036-.008,R*.036+.008,.036,.046,27);for(let I of[.128,-.118])f(I,R*.046,.026,.026,.008)}}),i("puff",()=>{let R=[];for(let I=0;I<=6;I++){let d=(I/6-.5)*3.14159;R.push([Math.cos(d),Math.sin(d),0])}e(R,{n:8,k:9})}),i("charger",()=>{t(-.03,.03,-.022,.022,0,.3,y,0,.003),t(.0295,.032,-.014,.014,.205,.265,m),t(-.034,.034,-.026,.026,.3,.314,34),s([.028,0,.15],[.07,.012,.055],.008,34,4),s([.07,.012,.055],[.03,.03,.12],.008,34,4)})}function op(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=new Map,l=[],h=(u,g,c)=>{let x=u*4096+g,y=o.get(x);if(!y){let _=(u-.5)*Qi,m=(g-.5)*Qi;o.set(x,y={x:r+_*n-m*s,y:a+_*s+m*n,z:c,out:[],by:null})}return y};for(let u=0;u<t;u++){let g=i.b[u];if(g[4]!==15)continue;let c=g[0]/100-r,x=g[1]/100-a,y=Math.round((c*n+x*s)/Qi),_=Math.round((-c*s+x*n)/Qi),m=g[2]/100,f=[h(y,_+1,m),h(y+1,_+1,m),h(y+1,_,m),h(y,_,m)],M=f.map((L,E)=>{let R=f[(E+1)%4],I=[(R.x-L.x)/Qi,(R.y-L.y)/Qi];return{A:L,B:R,d:I,r:[I[1],-I[0]],z:m,on:[]}});if(M.every(L=>[.1,.5,.9].every(E=>e(L.A.x+L.d[0]*E*Qi+L.r[0]*.2,L.A.y+L.d[1]*E*Qi+L.r[1]*.2))))for(let L of M)L.A.out.push(L),l.push(L)}return l}function Lv(i,t){let e=i.d[0]*t.d[0]+i.d[1]*t.d[1],n=i.r[0]*t.d[0]+i.r[1]*t.d[1];return e>.5?[2*hi,2*hi]:e<-.5?[3.14159*ci,4*ci]:n>0?[1.5708*(hi-ci),1.657*(hi-ci)]:[1.5708*(hi+ci),1.657*(hi+ci)]}function Nv(i,t){let e=i.a,n=i.to;if(t<=Oi){let R=hi+t;return[e.A.x+e.d[0]*R+e.r[0]*ci,e.A.y+e.d[1]*R+e.r[1]*ci,Math.atan2(e.d[1],e.d[0])]}let[s,r]=i.bend,a=nu((t-Oi)/s,0,1),o=e.B,l=o.x-e.d[0]*hi+e.r[0]*ci,h=o.y-e.d[1]*hi+e.r[1]*ci,u=o.x+n.d[0]*hi+n.r[0]*ci,g=o.y+n.d[1]*hi+n.r[1]*ci,c=a*a,x=c*a,y=2*x-3*c+1,_=x-2*c+a,m=3*c-2*x,f=x-c,M=6*c-6*a,L=3*c-4*a+1,E=3*c-2*a;return[y*l+_*r*e.d[0]+m*u+f*r*n.d[0],y*h+_*r*e.d[1]+m*g+f*r*n.d[1],Math.atan2(M*(h-g)+L*r*e.d[1]+E*r*n.d[1],M*(l-u)+L*r*e.d[0]+E*r*n.d[0])]}var $s=i=>i.map(t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255)),Rs={old:$s(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:$s(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:$s(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:$s(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:$s(["#e3a52f"]),newbus:$s(["#4fb889"]),box:$s(["#d8543f","#3d7fb5","#e9b949"])};function lp(i,t,e,n,s){let r=[];if(i.length<4)return r;let a=n>1,o=a?e<8?.24:e<11?.34:.46:e<4?.2:.34,l=Math.min(s?34:52,Math.max(2,Math.round(i.length*o)));for(let h=0;h<l;h++){let u=mt(t*61+h,71),g=mt(t*61+h,72),c="cart";if(a){let M=e<11?.34:e<16?.24:.36,L=.11,E=e<8?0:.07,R=e<9?.12:0;c=u<M?e>=14&&u<M*.34?"boxbike":g<.5?"bike":"bikeb":u<M+L?"lorry":u<M+L+E?"bus":u<M+L+E+R?"cart":e<11?"oldcar":"car"}else e>=4&&u<(e<5?.3:.62)&&(c=g<.6?"bike":"bikeb");let x=n===5||n===4&&c==="car",y=c==="oldcar"?Rs.old:c==="car"?x?Rs.clean:Rs.petrol:c.startsWith("bike")?Rs.bike:c==="boxbike"?Rs.box:c==="bus"?n===5?Rs.newbus:Rs.bus:Rs.petrol,_=i[Math.floor((h+.15+.7*mt(t*61+h,73))/l*i.length)%i.length],m=Iv[c];if(_.on.some(M=>M.k!==void 0))continue;let f={id:t*61+h,k:c,a:_,s:.3+1.2*g,f:m[2]*(.94+.12*mt(t*61+h,74)),now:0,way:9*g,turns:0,big:0,len:m[1],size:m[0],c:y[Math.floor(mt(t*61+h,75)*y.length)],smoke:a&&!x&&/car|lorry|bus/.test(c),wait:0,hold:0,free:0};cp(f),_.on.push(f),r.push(f)}for(let h of i)h.on.length=0;return r}function cp(i){let t=i.a.B.out,e=t.filter(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>-.5),n=e.length?e:t,s=n.find(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>.5),r=mt(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(mt(i.id*7+i.turns,82)*n.length)],i.bend=Lv(i.a,i.to)}function hp(i,t,e,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,a=s.bend[0],o=s.a.B,l=9;for(let g of s.a.on)g!==s&&g.s>s.s&&(l=Math.min(l,g.s-g.len/2-r));if(s.s>Oi-1.6)for(let g of s.to.on)g!==s&&(l=Math.min(l,Oi+a+g.s-g.len/2-r));if(o.out.length>1&&s.s<Oi&&r>Oi-.55&&o.by!==s&&(!o.by||s.hold>4.5?(o.by=s,s.at=o,s.hold=0):(s.hold+=t,l=Math.min(l,Oi-.06-r))),s.at&&s.at!==o&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=t,s.free<0&&s.p){let g=Math.cos(s.p[2]),c=Math.sin(s.p[2]),x=9;for(let y of e){let _=y[1]-s.p[0],m=y[2]-s.p[1],f=_*g+m*c;f>s.len*.35&&f<s.len/2+.55&&Math.abs(m*g-_*c)<.19&&(x=Math.min(x,f-s.len/2-.14))}x<9?(l=Math.min(l,x),s.wait+=t,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-t)}let h=n&&n(s)?0:s.f*(s.s>Oi?.8:1)*nu((l-.1)/.45,0,1);s.now+=nu(h-s.now,-5*t,1.5*t),s.now<0&&(s.now=0);let u=s.now*t;s.s+=u,s.way+=u,s.big=Math.min(1,s.big+t*1.5),s.s>=Oi+a&&(s.s-=Oi+a,s.a=s.to,cp(s))}for(let s of i)s.a.on.length=0,s.p=Nv(s,s.s),s.z=s.a.z}function up({make:i,box:t,round:e,tube:n,rod:s,face:r,lean:a,hue:o}){let f=o("#e7b13c"),M=(d,p,C,A,O,D=34,N=11)=>{n(1,[d,p-O,C],A,A,2*O,D,{n:12});let U=p<0?-1:1;n(1,[d,p+U*O-(U<0?.003:0),C],A*.55,A*.55,.003,N,{n:8})};i("cart",()=>{t(-.205,.035,-.05,.05,.062,.074,20);for(let d of[-1,1])t(-.207,.037,d<0?-.055:.048,d<0?-.048:.055,.07,.104,3,0,.001);t(-.21,-.203,-.052,.052,.07,.104,3);for(let d of[-1,1])M(-.12,d*.064,.044,.044,.006,19,21),t(.035,.165,d<0?-.031:.027,d<0?-.027:.031,.07,.076,19);t(-.198,-.128,-.04,0,.074,.122,7,0,.006),t(-.19,-.12,.002,.04,.074,.112,8,0,.006),t(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let d of[.098,.106,.166,.174])t(d-.006,d+.006,d%.016<.008?-.024:.012,d%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),t(.194,.234,-.01,.01,.146,.166,46,0,.002),t(.194,.199,-.009,-.004,.166,.176,34),t(.194,.199,.004,.009,.166,.176,34),t(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{t(-.2,.196,-.038,.038,.03,.046,34),t(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let d of[-1,1])r((p=>d<0?p:p.reverse())([[.094,d*.0515,.086],[.14,d*.0515,.086],[.138,d*.0495,.116],[.096,d*.0495,.116]]),32,0,255);t(.15,.198,-.046,.046,.044,.09,0,9,.004),t(.197,.202,-.04,.04,.046,.056,11);for(let d of[-1,1])t(.197,.201,d*.03-.007,d*.03+.007,.062,.076,47);t(-.202,.078,-.056,.056,.044,.056,20);for(let d of[-1,1])t(-.202,.078,d<0?-.058:.052,d<0?-.052:.058,.056,.084,3);t(-.206,-.2,-.058,.058,.05,.084,3),t(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[d,p]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,d,p],.0135,.0135,.168,31,{n:8,cap:34});for(let d of[.15,-.07,-.146])for(let p of[-1,1])M(d,p*.05,.03,.03,.009)});let L=()=>{t(-.11,.11,-.046,.046,.02,.056,0,9,.004),t(-.076,.046,-.041,.041,.056,.088,32,0,.012),t(-.062,.032,-.03,.03,.0865,.092,0,9,.002),t(-.112,-.108,-.04,.04,.026,.036,11),t(.108,.112,-.04,.04,.026,.036,11);for(let d of[-1,1]){t(.107,.111,d*.032-.007,d*.032+.007,.04,.05,47),t(-.111,-.107,d*.032-.007,d*.032+.007,.04,.05,27);for(let p of[.066,-.066])M(p,d*.042,.021,.021,.007)}};i("car",L),i("carup",()=>{L(),a(.62)});let E=(d,p,C,A)=>[[d,p,A],[d,C,A],[d,C,A]];i("plinth",()=>{e([...E(.52,0,.06,53),...E(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,f],[.4,.27,f],[.4,.31,f],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{e([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{e([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let d=.36,p=.17+d,C=[];for(let D=0;D<=10;D++){let N=(D/10-.5)*3.14159;C.push([Math.cos(N)*d,Math.sin(N)*d,30])}e(C,{z:p,n:18});let A=26,O=.42;for(let[D,N,U]of[[.47,.54,1]])for(let W=0;W<A;W++){let K=($,j,H)=>{let lt=j*Math.cos($),dt=j*Math.sin($);return[lt*Math.cos(O)-H*Math.sin(O),dt,p+lt*Math.sin(O)+H*Math.cos(O)]},J=W/A*6.28319,rt=(W+1)/A*6.28319;for(let $ of[.02,-.02])r((j=>$>0?j:j.reverse())([K(J,D,$),K(J,N,$),K(rt,N,$),K(rt,D,$)]),f);r([K(J,N,-.02),K(rt,N,-.02),K(rt,N,.02),K(J,N,.02)],f),r([K(rt,D,-.02),K(J,D,-.02),K(J,D,.02),K(rt,D,.02)],f)}}),i("flag",()=>{e([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),e([[0,1.3,f],[.065,1.345,f],[0,1.4,f]],{n:9});let d=7,p=.032,C=[.66,1.27],A=rt=>.085*Math.sin(rt*5.4)*rt,O=rt=>rt>.68?(rt-.68)/.32*.21:0,D=(C[0]+C[1])/2,N=(rt,$,j)=>[.03+rt*.82,A(rt)+j,$-.05*rt*rt],U=()=>C[1],W=()=>C[0],K=rt=>D+O(rt),J=rt=>D-O(rt);for(let rt=0;rt<d;rt++){let $=rt/d,j=(rt+1)/d;for(let[H,lt]of[[W,J],[K,U]]){for(let dt of[p,-p])r([N($,H($),dt),N(j,H(j),dt),N(j,lt(j),dt),N($,lt($),dt)],27);for(let dt of[H,lt])(dt===W||dt===U||O(j)>0)&&r([N($,dt($),-p),N(j,dt(j),-p),N(j,dt(j),p),N($,dt($),p)],27);rt===d-1&&r([N(j,H(j),-p),N(j,lt(j),-p),N(j,lt(j),p),N(j,H(j),p)],27)}}}),i("wingwheel",()=>{for(let D=0;D<20;D++){let N=D/20*6.28319,U=(D+1)/20*6.28319,W=(K,J,rt)=>[J*Math.cos(K),rt,.52+J*Math.sin(K)];r([W(N,.4,.055),W(U,.4,.055),W(U,.4,-.055),W(N,.4,-.055)],f),r([W(U,.31,.055),W(N,.31,.055),W(N,.31,-.055),W(U,.31,-.055)],f);for(let K of[1,-1])r([W(N,.31,K*.055),W(U,.31,K*.055),W(U,.4,K*.055),W(N,.4,K*.055)],f)}n(1,[0,-.09,.52],.095,.095,.18,f,{n:12});for(let D=0;D<8;D++){let N=D/8*6.28319+.39;s([.08*Math.cos(N),0,.52+.08*Math.sin(N)],[.32*Math.cos(N),0,.52+.32*Math.sin(N)],.026,f,5)}s([0,0,0],[0,0,.14],.1,f,10,.07);for(let D of[-1,1])for(let[N,U,W]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let K=D*.1,J=.1*(D>0?1:-1)*0;r([[K,.07,.52+.1-N*.07],[K,.07,.52-.02-N*.07],[D*U*.86,.02,.52+W-.1],[D*U,.02,.52+W+.05]],f)}}),i("stork",()=>{e([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let d of[-1,1])s([.01,d*.035,.92],[0,d*.035,1.15],.014,27,5);e(Array.from({length:7},(d,p)=>{let C=(p/6-.5)*3.14159;return[Math.cos(C)*.105,Math.sin(C)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),e(Array.from({length:6},(d,p)=>{let C=(p/5-.5)*3.14159;return[Math.cos(C)*.052,Math.sin(C)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let R=(d,p,C)=>{for(let A of[-p,p])for(let O=1;O<d.length-1;O+=2)r([d[0],d[O],d[O+1],d[Math.min(O+2,d.length-1)]].map(([D,N])=>[D,A,N]),C);d.forEach(([A,O],D)=>{let[N,U]=d[(D+1)%d.length];r([[A,-p,O],[N,-p,U],[N,p,U],[A,p,O]],C)})},I=(d=.2,p=.1)=>e([[d,0,f],[d,p*.6,f],[d*.45,p,f],[0,p,f]],{n:12});i("sunface",()=>{I(),s([0,0,.08],[0,0,.4],.05,f,8),n(1,[0,-.075,.66],.27,.27,.15,f,{n:18});for(let p=0;p<12;p++){let C=p/12*6.28319+.262,A=(O,D)=>[O*Math.cos(C)-D*Math.sin(C),.66+O*Math.sin(C)+D*Math.cos(C)];R([A(.31,-.075),A(.31,.075),A(p%2?.5:.58,0)],.05,f)}}),i("bolt",()=>{I(.24),R([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,f),R([[-.1,.78],[.29,.78],[-.12,.07]],.085,f)}),i("arrow",()=>{e([[.4,0,f],[.4,.09,f],[.31,.12,f],[.27,.04,34],[0,.04,34]],{n:20}),R([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,f),R([[-.33,.62],[.33,.62],[0,.1]],.1,f)}),i("rotor",()=>{I(),s([0,0,.06],[0,0,.84],.055,f,8,.036),n(1,[0,-.12,.84],.075,.075,.17,f,{n:10});for(let d=0;d<3;d++){let p=1.5708+d*2.0944,C=(A,O)=>[A*Math.cos(p)-O*Math.sin(p),.84+A*Math.sin(p)+O*Math.cos(p)];R([C(.05,-.035),C(.18,-.085),C(.56,-.012),C(.56,.012),C(.05,.045)],.03,f)}}),i("keep",()=>{e([...E(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let d=0;d<8;d++){let p=d/8*6.28319;s([.29*Math.cos(p),.29*Math.sin(p),.99],[.29*Math.cos(p),.29*Math.sin(p),1.13],.062,1,4)}for(let d=0;d<8;d++){let p=d/8*6.28319;t(.29*Math.cos(p)-.04,.29*Math.cos(p)+.04,.29*Math.sin(p)-.04,.29*Math.sin(p)+.04,1.12,1.132,1)}}),i("snowman",()=>{e([[.1,0,0],[.15,.07,0],[.135,.17,0],[.06,.235,0]],{n:12}),e([[.06,.2,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12}),e([[.03,.365,0],[.074,.41,0],[.07,.475,0],[.03,.515,0],[0,.52,0]],{n:12}),e([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.6,34],[0,.602,34]],{n:10}),s([0,-.066,.445],[0,-.16,.437],.015,29,6,.003);for(let d of[-.026,.026])t(d-.008,d+.008,-.077,-.062,.462,.478,34);for(let d of[.26,.31])t(-.009,.009,-.113,-.095,d,d+.018,34);for(let d of[-1,1])s([d*.085,0,.31],[d*.235,-.02,.4],.009,19,5),s([d*.19,-.012,.375],[d*.235,-.05,.42],.006,19,4);e([[.08,.375,27],[.088,.39,27],[.08,.405,27]],{n:12}),s([.05,-.07,.39],[.065,-.115,.27],.02,27,5,.016)}),i("fir",()=>{n(2,[0,0,0],.055,.05,.2,19,{n:7}),t(-.17,.17,-.17,.17,0,.07,20);for(let[d,p,C]of[[.42,.16,.66],[.345,.44,.92],[.265,.7,1.16],[.18,.95,1.4]])e([[0,p,39],[d,p,39],[d*.92,p+.035,39],[0,C,39]],{n:13,k:15});for(let[d,p,C]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.3,.36,9],[.24,.63,7],[.165,.885,6]])for(let A=0;A<C;A++){let O=A/C*6.283+p*5,D=d*.97*Math.cos(O),N=d*.97*Math.sin(O);t(D-.018,D+.018,N-.018,N+.018,p,p+.04,47,13)}e([[0,1.375,28],[.06,1.42,28],[0,1.47,28]],{n:5})}),i("wood",()=>{let d=(p,C,A)=>{n(2,[p,C,0],.035*A,.03*A,.2*A,19,{n:6});for(let[O,D,N]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])e([[0,D*A,39],[O*A,D*A,39],[O*A,D*A,39],[0,N*A,39]],{x:p,y:C,n:9})};d(0,.02,1.25),d(.27,-.12,.86),d(-.25,-.1,.95)})}var fp={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};var In=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Or=[0,0,0,0,0,0,0,0],iu=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]],Dv=i=>{let t=1;for(;i>iu[t][0];)t++;let[e,n]=iu[t-1],[s,r]=iu[t];return(n+(r-n)*(i-e)/(s-e))%1};function su(i,t){if(!(i>=0))return Or;i%=1;let e=i;t&&(i=Dv(i));let n=i>.5?In(.755,.86,i):1-In(0,.045,i),s=i>.5?In(.665,.75,i):1-In(.015,.085,i);return[In(.03,.1,i)*(1-In(.19,.3,i)),In(.49,.6,i)*(1-In(.7,.76,i)),s,n,i>.4?In(.455,.55,i):1-In(.02,.12,i),In(.745,.78,i)*(1-In(.93,.97,i)),In(.585,.62,i)*(1-In(.71,.75,i)),t?e>.5?In(.7,.88,e):1-In(0,.1,e):0]}var se=400,Ge=387,pp=-190,Uv=200,Fv=-172,dp=205,ru=(Uv-pp)/se,Ov=14,Bv=9;function au(i,t){let n=Math.max(se,Ge),s=new Float32Array(n),r=new Int32Array(n),a=new Float32Array(n+1),o=new Float32Array(se*Ge),l=t&&new Int32Array(se*Ge),h=(c,x,y)=>{let _=0;r[0]=0,a[0]=-1e9,a[1]=1e9;for(let m=0;m<c;m++)s[m]=x(m);for(let m=1;m<c;m++){let f;for(;;){let M=r[_];if(f=(s[m]+m*m-(s[M]+M*M))/(2*m-2*M),f<=a[_]&&_>0)_--;else break}f<=a[_]?(r[_]=m,a[_+1]=1e9):(_++,r[_]=m,a[_]=f,a[_+1]=1e9)}_=0;for(let m=0;m<c;m++){for(;a[_+1]<m;)_++;let f=r[_];y(m,(m-f)*(m-f)+s[f],f)}},u=new Float32Array(se*Ge),g=t&&new Int32Array(se*Ge);for(let c=0;c<se;c++)h(Ge,x=>i[x*se+c]?0:1e7,(x,y,_)=>{u[x*se+c]=y,g&&(g[x*se+c]=_*se+c)});for(let c=0;c<Ge;c++)h(se,x=>u[c*se+x],(x,y,_)=>{o[c*se+x]=Math.sqrt(y),l&&(l[c*se+x]=g[c*se+_])});return t?[o,l]:o}function mp(i,t,e,n,s){let r=new Uint8Array(se*Ge),a=new Uint8Array(se*Ge);for(let h=0;h<Ge;h++)for(let u=0;u<se;u++)a[h*se+u]=r[h*se+u]=i[Math.min(e-1,Math.round((h+.5)/Ge*e-.5))*t+Math.min(t-1,Math.round((u+.5)/se*t-.5))];let o=new Uint8Array(se*Ge),l=450/32767;for(let h=0;h<s.length;h+=3){let u=[0,1,2].map(y=>(n[s[h+y]*3]*l-pp)/ru),g=[0,1,2].map(y=>(dp-n[s[h+y]*3+1]*l)/(dp-Fv)*Ge),c=Math.max(0,Math.floor(Math.min(...g))),x=Math.min(Ge-1,Math.ceil(Math.max(...g)));for(let y=c;y<=x;y++){let _=[];for(let m=0,f=2;m<3;f=m++)g[m]>y+.5!=g[f]>y+.5&&_.push(u[m]+(u[f]-u[m])*(y+.5-g[m])/(g[f]-g[m]));if(_.length>1)for(let m=Math.max(0,Math.floor(Math.min(..._)));m<=Math.min(se-1,Math.ceil(Math.max(..._)));m++)o[y*se+m]=1}}{let[h,u]=au(a.map(x=>x?1:0),!0);for(let x=0;x<r.length;x++)!r[x]&&!o[x]&&h[x]*ru<Bv&&(r[x]=a[u[x]]);let g=new Uint8Array(se*Ge),c=[];for(let x=0;x<se;x++)c.push(x,(Ge-1)*se+x);for(let x=0;x<Ge;x++)c.push(x*se,x*se+se-1);for(let x of c)g[x]=1;for(;c.length;){let x=c.pop(),y=x%se;for(let _ of[y?x-1:-1,y<se-1?x+1:-1,x-se,x+se])_>=0&&_<se*Ge&&!g[_]&&!r[_]&&(g[_]=1,c.push(_))}for(let x=0;x<r.length;x++)!r[x]&&!g[x]&&!o[x]&&(r[x]=a[u[x]])}return function(u){let g=new Uint8Array(se*Ge),c=new Uint8Array(se*Ge);for(let f=0;f<g.length;f++)g[f]=r[f]&&u[r[f]-1]?1:0,c[f]=1-g[f];let x=au(c),y=au(g),_=new Float32Array(se*Ge),m=new Float32Array(se*Ge);for(let f=0;f<_.length;f++)_[f]=(g[f]?x[f]-.5:.5-y[f])*ru;for(let f=0;f<2;f++){for(let M=0;M<Ge;M++)for(let L=0;L<se;L++){let E=M*se+L;m[E]=(_[L?E-1:E]+2*_[E]+_[L<se-1?E+1:E])/4}for(let M=0;M<Ge;M++)for(let L=0;L<se;L++){let E=M*se+L;_[E]=(m[M?E-se:E]+2*m[E]+m[M<Ge-1?E+se:E])/4}}return Uint8Array.from(_,f=>Math.max(0,Math.min(255,127.5+f/Ov*127.5)))}}function ou(i,t){let e=i.ways.map(o=>({a:o.a,b:o.b,L:[t(o.p,1)]})),n=new Map,s=i.towns.map(o=>[o.c[0],o.c[1],o.c[2]]),r=qd(i.towns[12].kai).map(o=>o*100),a=i.frame;e.push({a:11,b:12,sea:!0,L:[t([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),t([[a[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let o of e)o.len=o.L.reduce((l,h)=>l+h.len,0);return(o,l)=>{let h=o*16+l;if(n.has(h))return n.get(h);let u=s.map(()=>1e9),g=[],c=new Set([o]);for(u[o]=0;c.size;){let _=-1;for(let m of c)(_<0||u[m]<u[_])&&(_=m);if(c.delete(_),_===l)break;for(let m of e){let f=m.a===_?m.b:m.b===_?m.a:-1;if(f<0)continue;let M=u[_]+m.len;M<u[f]&&(u[f]=M,g[f]=[m,_],c.add(f))}}let x=[];for(let _=l;_!==o&&g[_];_=g[_][1]){let m=g[_][0],f=m.b===g[_][1],M=m.L.map(L=>({p:L,back:f,sea:!!m.sea}));x.unshift(...f?M.reverse():M)}let y={L:x,len:x.reduce((_,m)=>_+m.p.len,0)};return n.set(h,y),y}}var zv=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},kv=.62,Gv=.02,Vv=i=>i<=0?0:kv*zv(0,.35,i)+Gv*i,gp=64,xp=62,Hv=.1/4;function vp({R:i,U:t,cam:e,picture:n,texture:s,meshes:r,ask:a}){let o=0,l=0,h=0,u=0,g=null,c=!1,x=null,y=2.6,_=new Uint8Array(gp*xp),m=new ai(_,gp,xp,Bn,rn);m.minFilter=m.magFilter=qe,m.unpackAlignment=1,m.needsUpdate=!0;let f=E=>{let R=E.uniforms;R.uRise=t.uRise,R.uSurge=t.uSurge;let I=new Mi({glslVersion:Di,uniforms:R,vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,defines:{...E.defines,RISE:1}});for(let d of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])I[d]=E[d];return I},M=()=>x=x||(async()=>{t.uRise={value:s(await n("rise"))},t.uSurge={value:m};let E=new _i;g=r.map(R=>{let I=f(R.material),d=new dn(R.geometry,I);return d.frustumCulled=!1,E.add(d),I}),await i.compileAsync(E,e)})().catch(E=>{throw x=null,E}),L=E=>{E!==c&&(c=E,r.forEach((R,I)=>{let d=R.material;R.material=g[I],g[I]=d}))};return{async to(E,{at:R,cells:I,quick:d}={}){if(await M(),I){for(let p=0;p<_.length;p++)_[p]=Math.round(Math.min(6.375,I[p])/Hv);m.needsUpdate=!0}l=Math.max(0,E),u=R||0,y=d||2.6,(l>0||u>0)&&L(!0),a()},ready:M,get on(){return c},get level(){return o},get storm(){return h},step(E,R){if(!c)return;let I=R?1:1-Math.exp(-E*y),d=(p,C)=>Math.abs(C-p)<.004?C:p+(C-p)*I;o=d(o,l),h=d(h,u),t.uRs.value.set(o,Vv(Math.max(o,h*3)),h,0),o===0&&h===0&&l===0&&u===0&&(t.uRs.value.set(0,0,0,0),L(!1))}}}var _p=i=>new URL("../../"+i,import.meta.url).href,re=(i,t,e)=>i+(t-i)*e,ze=(i,t,e)=>i<t?t:i>e?e:i,ji=(i,t,e)=>{let n=ze((e-i)/(t-i),0,1);return n*n*(3-2*n)};async function Wv(){let i=await fetch(_p("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let h=l.len,u=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let c=new Uint8Array(t,r,h),x=new Uint8Array(t,r+h,h),y=new Uint8Array(t,r+2*h,h),_=new Uint16Array(h);r+=3*h;let m=0;for(let f=0;f<h;f++){let M=c[f]|x[f]<<8|y[f]<<16;m+=M>>>1^-(M&1),_[f]=m}s[l.n]=_;continue}let g=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(h*l.c);for(let c=0;c<l.c;c++){let x=0,y=c,_=new Uint8Array(t,r,h),m=u===2?new Uint8Array(t,r+h,h):null;r+=h*u;for(let f=0;f<h;f++,y+=l.c){let M=m?_[f]|m[f]<<8:_[f];x+=M>>>1^-(M&1),g[y]=x}}s[l.n]=g}return{H:n,A:s}}async function Oa(i){for(let t of["avif","webp"])try{let e=new Image;return e.decoding="async",e.src=_p(`img/game/world/${i}.${t}`),await e.decode(),e}catch{}throw new Error("picture "+i)}var Xv=i=>{let t=e=>Math.pow(parseInt(i.slice(e,e+2),16)/255,2.2);return[t(1),t(3),t(5)]},ts={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},ac={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},oc=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],lc=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function ab(i,t={}){let e=!!t.small,[{H:n,A:s},r,a,o]=await Promise.all([Wv(),Oa("mask"),Oa("base"),Oa("sea")]);{let v=s["m.I"],b=n.models.townhall.i[0]+54;v.fill(v[b],b,b+12);let w=Jd(n,s);ip(w),up(w),ap(w),Wd(w),w.done()}let l=new $l({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=ks,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let h=l.getContext(),u={...n.map,hub:{}};for(let v in n.models)n.models[v].hub&&(u.hub[v]=n.models[v].hub);u.ccs=[[-118,96],[-150,30],[-96,150]];let g=v=>new it(...v),c={uT:{value:0},uMix:{value:t.night?1:0},uPx:{value:1},uSun:{value:g(ts.sun).normalize()},uSunC:{value:g(ts.sunC)},uSkyC:{value:g(ts.sky)},uGndC:{value:g(ts.gnd)},uHaze:{value:g(ts.haze)},uEye:{value:new it},uFog:{value:new ye(300,900)},uShF:{value:new Oe},uShN:{value:new Oe},uShP:{value:new de(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:lc.map(()=>new de)},uVP:{value:new Oe},uLight:{value:new Float32Array(14)},uRight:{value:new it},uUp:{value:new it},uWind:{value:new ye(.94,-.34)},uScale:{value:new it(450,450,8)},uBox:{value:new de(-190,-172,200,205)},uBoxS:{value:new de(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new de},uTown:{value:u.towns.map(v=>new de(v.c[0]/100,v.c[1]/100,4,0))},uSwell:{value:oc.map(g)},uNear:{value:1},uFrame:{value:new de(...u.frame.map(v=>v/100))},uWay:{value:Array.from({length:15},()=>new de)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new de},uYb:{value:new ye},uFl:{value:new de(0,0,0,100)},uFk:{value:new ye}},x=(v,b,w,S)=>{let F=new Rn(v);return F.format=b,F.flipY=!1,F.colorSpace=ti,F.minFilter=w?oi:qe,F.magFilter=qe,F.generateMipmaps=!!w,F.anisotropy=e?1:2,F.needsUpdate=!0,F};c.uMask={value:x(r,Bn,!0)},c.uBase={value:x(a,On,!0)},c.uSea={value:x(o,Bn,!1)};let y=new Float32Array(512);n.pal.forEach((v,b)=>y.set([...Xv(v),1],b*4));let _=new ai(y,128,1,On,jn);_.needsUpdate=!0,c.uPal={value:_};let m=new Ki(new it,1e5),f=new _i,M=new _i,L=(v,b,w={})=>new Mi({glslVersion:Di,uniforms:c,vertexShader:v,fragmentShader:b,...w}),E={transparent:!0,depthWrite:!1,blending:sl,blendSrc:rl,blendDst:_a},R=(v,b,w=0,S=dn,F=f)=>{v.boundingSphere=m;let k=new S(v,b);return k.frustumCulled=!1,k.renderOrder=w,k.matrixAutoUpdate=!1,F.add(k),k},I=(v,b)=>{let w=new bn(b,b,{format:On,type:rn,minFilter:oi,magFilter:qe,wrapS:zs,wrapT:zs,generateMipmaps:!0,depthBuffer:!1});w.texture.anisotropy=e?1:2,w.texture.colorSpace=ti;let S=new ln;S.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let F=new _i;return R(S,L(Wh,v,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,dn,F),l.setRenderTarget(w),l.render(F,p),l.setRenderTarget(null),w.texture},d=(v,b,w)=>L(v,b,{side:vn,uniforms:{...c,...w}}),p=new Un(27,1,1,4e3);p.up.set(0,0,1),c.uTile={value:I(Ud,1024)},c.uWave={value:I(kd,512)},c.uCrown={value:I(Fd,512)},c.uCoast={value:null},c.uHigh={value:null};let C=512,A=Math.round(512*377/390),O=new Uint8Array(C*A),D=new ai(O,C,A,Bn,rn);D.minFilter=D.magFilter=qe,D.unpackAlignment=1,D.needsUpdate=!0,c.uSelT={value:D};let N=1024,U=990,W=new Uint8Array(N*U),K=new ai(W,N,U,Bn,rn);K.minFilter=K.magFilter=sn,K.unpackAlignment=1,c.uAreaT={value:K};let J=!1,rt=new Uint8Array(se*Ge*2),$=new ai(rt,se,Ge,wi,rn);$.minFilter=$.magFilter=qe,$.unpackAlignment=1,$.needsUpdate=!0,c.uRealT={value:$},c.uRealG={value:0},c.uOldT={value:new ai(new Uint8Array(4),1,1)},c.uOldT.value.needsUpdate=!0;function j(){J||(J=!0,u.areas.forEach((v,b)=>{for(let w of v)for(let S=0;S<U;S++){let F=205-(S+.5)/U*377,k=[];for(let z=0,Q=w.length/2,Y=Q-1;z<Q;Y=z++){let G=w[2*Y+1]/10,X=w[2*z+1]/10;G>F!=X>F&&k.push((w[2*Y]+(w[2*z]-w[2*Y])*(F-G)/(X-G))/10)}k.sort((z,Q)=>z-Q);for(let z=0;z+1<k.length;z+=2)for(let Q=Math.max(0,Math.ceil((k[z]+190)/390*N-.5));Q<=Math.min(N-1,Math.floor((k[z+1]+190)/390*N-.5));Q++)W[S*N+Q]=b+1}}),K.needsUpdate=!0)}let H=(v,b)=>new we(v,b,!0),lt=(v,b)=>new we(v,b,!0),dt=(v,b,w)=>new Mi({glslVersion:Di,uniforms:{...c,uVP:nt,...w},vertexShader:b,fragmentShader:Vh,defines:v,side:vn,colorWrite:!1}),nt={value:new Oe},vt=new _i,Rt=[];for(let[v,b]of[["dk",0],["nb",1]]){let w=new ln;w.setIndex(new we(s[v+".I"],1)),w.setAttribute("position",H(s[v+".P"],3)),w.setAttribute("aN",lt(s[v+".N"],2)),w.setAttribute("aS",H(s[v+".S"],1));let S=b?{QUIET:1}:{};{let St=R(w,L(Na,Hh,{defines:S}),1);b||Rt.push(St)}R(w,L(Od,Bd,{depthTest:!1,depthWrite:!1,side:vn}),0,dn,vt),b||R(w,dt({},Na),0,dn,M);let F=s[v+".E"],k=s[v+".P"],z=F.length/2,Q=new Float32Array(z*12),Y=new Float32Array(z*12),G=new Uint32Array(z*6),X=[450/32767,450/32767,8/32767];for(let St=0;St<z;St++){let Mt=F[2*St]*3,wt=F[2*St+1]*3,Pt=k[Mt]*X[0],Vt=k[Mt+1]*X[1],Kt=k[Mt+2]*X[2],Qt=k[wt]*X[0],me=k[wt+1]*X[1],ke=k[wt+2]*X[2],be=Math.hypot(Qt-Pt,me-Vt)||1,nn=(me-Vt)/be,Ve=(Pt-Qt)/be;Q.set([Pt,Vt,Kt,Qt,me,ke,Qt,me,-.3,Pt,Vt,-.3],St*12);for(let Ne=0;Ne<4;Ne++)Y.set([nn,Ve,.12],St*12+Ne*3);G.set([St*4,St*4+2,St*4+1,St*4,St*4+3,St*4+2],St*6)}let tt=new ln;tt.setIndex(new we(G,1)),tt.setAttribute("position",new we(Q,3)),tt.setAttribute("aW",new we(Y,3));let ut={...c,uScale:{value:new it(1,1,1)}},ht=R(tt,new Mi({glslVersion:Di,uniforms:ut,vertexShader:Na.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Hh,defines:{...S,WALL:1},side:vn}),1);b||Rt.push(ht),b||R(tt,new Mi({glslVersion:Di,uniforms:{...ut,uVP:nt},vertexShader:Na.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Vh,defines:{WALL:1},side:vn,colorWrite:!1}),0,dn,M)}let _t=null,yt=null,Ft=(v,b)=>{let F=c.uBox.value;yt||(yt=new Uint8Array(1024*990*4),l.setRenderTarget(_t),h.readPixels(0,0,1024,990,h.RGBA,h.UNSIGNED_BYTE,yt),l.setRenderTarget(null));let k=Math.floor((v-F.x)/(F.z-F.x)*1024),z=Math.floor((F.w-b)/(F.w-F.y)*990);return k>=0&&z>=0&&k<1024&&z<990&&yt[4*(z*1024+k)]>127},Me=(v,b)=>{let w=Math.ceil(Math.hypot(b[0]-v[0],b[1]-v[1])/.3);for(let S=0;S<=w;S++)if(!Ft(v[0]+(b[0]-v[0])*S/w,v[1]+(b[1]-v[1])*S/w))return!1;return!0};{let v=Q=>{let Y=new bn(1024,990,{format:Q,type:rn,minFilter:qe,magFilter:qe,depthBuffer:!1});return Y.texture.colorSpace=ti,Y},b=v(wi),w=v(Bn),S=v(Bn),F=new ln;F.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let k={uIn:{value:null},uStep:{value:new ye}},z=new _i;R(F,L(Wh,zd,{depthTest:!1,depthWrite:!1,uniforms:k}),0,dn,z),l.setClearColor(0,1),l.setRenderTarget(b),l.clear(),l.render(vt,p);for(let[Q,Y,G,X]of[[b,S,1/1024,0],[S,w,0,1/990]])k.uIn.value=Q.texture,k.uStep.value.set(G,X),l.setRenderTarget(Y),l.render(z,p);l.setRenderTarget(null),l.setClearColor(10470614,1),c.uCoast.value=w.texture,c.uHigh.value=b.texture,_t=b,S.dispose()}{let v=new ln,b=2600;v.setAttribute("position",new we(new Float32Array([-b,-b,0,b,-b,0,b,b,0,-b,b,0]),3)),v.setIndex([0,1,2,0,2,3]),Rt.push(R(v,L(gd,xd),2))}let $t=H(s["m.P"],3),Le=lt(s["m.N"],2),Be=new we(s["m.C"],1),ve=new we(s["m.K"],1),pn=H(s["m.S"],1),an=new we(s["m.U"],2),wn=s["m.I"],He={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},Xn=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),cn=new Set(["snowman","fir"]),Ln={},zn=(v,b)=>{let w=He[v]?v:Xn.has(v)?"float":cn.has(v)?"cold":b?"moves":"solid";return Ln[w]||(Ln[w]=[w==="solid"?{}:w==="float"?{FLOATS:1}:w==="cold"?{WINTER:1,MOVES:1}:w==="moves"?{MOVES:1}:{ROTOR:He[v],...v==="wheel"?{WHEEL:1}:{}}].map(S=>[L(Ql,fd,{defines:S,side:vn}),dt(S,Ql)])[0])},jt={};function Z(v,b,w){let S=n.models[v],F=new $i;F.setIndex(new we(wn.subarray(S.i[0],S.i[0]+S.i[1]),1)),F.setAttribute("position",$t),F.setAttribute("aN",Le),F.setAttribute("aC",Be),F.setAttribute("aK",ve),F.setAttribute("aS",pn),F.setAttribute("aU",an);let k=(G,X,tt,ut)=>{let ht=new ys(X,tt,ut);return ht.setUsage(Nr),F.setAttribute(G,ht),ht},z={n:v,cap:b,g:F,P:k("iP",new Float32Array(b*4),4),R:k("iR",new Float32Array(b*4),4),A:k("iA",new Uint8Array(b*4),4,!0),B:k("iB",new Uint8Array(b*4),4,!0),c:0},[Q,Y]=v==="cloud"?[L(Ql,Dd,E),null]:zn(v,w);return z.m=R(F,Q,v==="cloud"?9:0),Y&&!Xn.has(v)&&!w&&(z.d=R(F,Y,0,dn,M)),F.instanceCount=0,jt[v]=z}let Nn=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char"]),le=(v,b,w,S,F,k,z,Q,Y,G,X,tt)=>{Nn.has(v.n)&&(X+=32);let ut=v.c++;v.P.array.set([b,w,S,F],ut*4),v.R.array.set([Math.cos(k),Math.sin(k),z,Q],ut*4),v.A.array.set([Y[0]*255,Y[1]*255,Y[2]*255,tt*255],ut*4),v.B.array.set([G[0]*255,G[1]*255,G[2]*255,X],ut*4)},We=["position","aN","aC","aK","aS","aU"],Bt=v=>{f.remove(v.m),v.d&&M.remove(v.d),v.g.setIndex(null);for(let b of We)v.g.deleteAttribute(b);v.g.dispose()},Ze=v=>{v.g.instanceCount=v.c;for(let b of["P","R","A","B"])v[b].needsUpdate=!0;v.m.visible=v.c>0,v.d&&(v.d.visible=v.c>0)},te=()=>{let v=new $i;return v.setAttribute("position",new we(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),v.setIndex([0,1,2,0,2,3]),v},ee=(v,b,w,S,F)=>{let k=new ys(F?new Uint8Array(w*S):new Float32Array(w*S),S,!!F);return k.setUsage(Nr),v.setAttribute(b,k),k},B=new $i;B.setAttribute("position",new we(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),B.setIndex([0,1,2,0,2,3]);let T=1400,st=ee(B,"iP",T,4),At=ee(B,"iR",T,4),xt=ee(B,"iA",T,4,!0);Rt.push(R(B,L(vd,_d,{...E}),3));{let v=[],b=[],w=[];u.ways.forEach((F,k)=>{let z=(X,tt)=>{let ut=u.towns[tt].c,ht=Math.ceil(Math.hypot(ut[0]-X[0],ut[1]-X[1])/60);return Array.from({length:ht},(St,Mt)=>[re(X[0],ut[0],(Mt+1)/ht),re(X[1],ut[1],(Mt+1)/ht),X[2],0])},Q=F.p.length,Y=z(F.p[0],F.a).reverse(),G=[...Y,...F.p,...z(F.p[Q-1],F.b)];for(let[X,tt,ut]of[[0,.3,0],[.78,.27,1]]){let ht=ut?G:F.p,St=Pt=>ut?Pt<=Y.length?16*(F.a+1):Pt>=Y.length+Q-1?16*(F.b+1):0:0,Mt=-1,wt=0;for(let Pt=0;Pt<ht.length;Pt++){let Vt=ht[Math.max(0,Pt-1)],Kt=ht[Math.min(ht.length-1,Pt+1)],Qt=ht[Pt],me=Kt[0]-Vt[0],ke=Kt[1]-Vt[1],be=Math.hypot(me,ke)||1;me/=be,ke/=be,Pt&&(wt+=Math.hypot(Qt[0]-ht[Pt-1][0],Qt[1]-ht[Pt-1][1])/100);let nn=Qt[0]/100-ke*X,Ve=Qt[1]/100+me*X,Ne=Qt[2]/100+(Qt[3]?.1:.045),tn=v.length/3,Ti=Qt[3]?3:0;v.push(nn+ke*tt,Ve-me*tt,Ne,nn-ke*tt,Ve+me*tt,Ne),b.push(wt,-1,k+St(Pt),ut,wt,1,k+St(Pt),ut),Mt>=0&&!(Qt[3]&&ht[Pt-1][3]&&!1)&&w.push(Mt,tn,tn+1,Mt,tn+1,Mt+1),Mt=tn}}});let S=new ln;S.setAttribute("position",new we(new Float32Array(v),3)),S.setAttribute("aW",new we(new Float32Array(b),4)),S.setIndex(w),Rt.push(R(S,L(yd,Md,{...E,side:vn}),4))}let Nt=[];{let v=[],b=[],w=[],S=[],F=[];u.cables.forEach((Q,Y)=>{let G=0;for(let[X,...tt]of Q.s){let ut=X===1,ht=tt.map(Mt=>[Mt[0]/100,Mt[1]/100,Mt[2]/100]),St=(Mt,wt,Pt,Vt,Kt,Qt)=>{let me=wt[0]-Mt[0],ke=wt[1]-Mt[1],be=Math.hypot(me,ke)||1,nn=ut?.22:.34,Ve=ke/be*nn,Ne=-me/be*nn,tn=w.length/3;w.push(Mt[0]+Ve,Mt[1]+Ne,Pt,Mt[0]-Ve,Mt[1]-Ne,Pt,wt[0]+Ve,wt[1]+Ne,Vt,wt[0]-Ve,wt[1]-Ne,Vt),S.push(G,-1,Y,Kt,G,1,Y,Kt,G+be,-1,Y,Qt,G+be,1,Y,Qt),F.push(tn,tn+2,tn+3,tn,tn+3,tn+1),G+=be};if(ut){ht.forEach((Mt,wt)=>{let Pt=ht[Math.max(0,wt-1)],Vt=ht[Math.min(ht.length-1,wt+1)];Nt.push([Y,Mt[0],Mt[1],Mt[2],Math.atan2(Vt[1]-Pt[1],Vt[0]-Pt[0])+Math.PI/2])});for(let Mt=1;Mt<ht.length;Mt++){let wt=ht[Mt-1],Pt=ht[Mt],Vt=Pt[0]-wt[0],Kt=Pt[1]-wt[1],Qt=Math.hypot(Vt,Kt)||1,me=6;for(let ke of[-.34,.34]){let be=-Kt/Qt*ke,nn=Vt/Qt*ke;for(let Ve=0;Ve<me;Ve++){let Ne=Ve/me,tn=(Ve+1)/me,Ti=cr=>re(wt[2],Pt[2],cr)+.93-4*.3*cr*(1-cr);v.push(wt[0]+Vt*Ne+be,wt[1]+Kt*Ne+nn,Ti(Ne),wt[0]+Vt*tn+be,wt[1]+Kt*tn+nn,Ti(tn)),b.push(Y,Y)}}for(let ke=0;ke<4;ke++){let be=ke/4,nn=(ke+1)/4,Ve=Ti=>re(wt[2],Pt[2],Ti)+1-4*.3*Ti*(1-Ti),Ne=[wt[0]+Vt*be,wt[1]+Kt*be],tn=[wt[0]+Vt*nn,wt[1]+Kt*nn];St(Ne,tn,Ve(be),Ve(nn),1,1)}}}else{let Mt=ht[0],wt=ht[1],Pt=Math.max(1,Math.round(Math.hypot(wt[0]-Mt[0],wt[1]-Mt[1])/4)),Vt=X===2||Q.e&&Q.s.indexOf(Q.s.find(Kt=>Kt[1]===tt[0]))>0;for(let Kt=0;Kt<Pt;Kt++){let Qt=Kt/Pt,me=(Kt+1)/Pt;St([re(Mt[0],wt[0],Qt),re(Mt[1],wt[1],Qt)],[re(Mt[0],wt[0],me),re(Mt[1],wt[1],me)],.06,.06,Vt?1-Qt:1,Vt?1-me:1)}}}});let k=new ln;k.setAttribute("position",new we(new Float32Array(v),3)),k.setAttribute("aL",new we(new Float32Array(b),1)),R(k,L(Sd,bd,E),5,ua);let z=new ln;z.setAttribute("position",new we(new Float32Array(w),3)),z.setAttribute("aF",new we(new Float32Array(S),4)),z.setIndex(F),R(z,L(wd,Ad,{...E,side:vn}),6)}let It=te(),ft=e?1300:3600,pt=ee(It,"iS",ft,4),Dt=ee(It,"iQ",ft,4);R(It,L(Td,Ed,E),8),It.instanceCount=0;let V=te(),gt=320,ct=ee(V,"iS",gt,4);R(V,L(Rd,Cd,E),4.5),V.instanceCount=0;let Lt=0,bt=(v,b,w,S)=>{Lt<gt&&ct.array.set([v,b,w,S],4*Lt++)},Ct=te(),Zt=260,fe=ee(Ct,"iS",Zt,4);R(Ct,L(Ld,Nd,{...E,depthTest:!1}),7),Ct.instanceCount=0;let Tt=e?300:520,Jt=te(),ue=ee(Jt,"iS",Tt,4);for(let v=0;v<Tt;v++)ue.array.set([mt(v,61),mt(v,62),mt(v,63),mt(v,64)],v*4);ue.needsUpdate=!0,Jt.instanceCount=Tt;let zt=R(Jt,L(Pd,Id,{...E,depthTest:!1}),10);zt.visible=!1;let Re=u.trees,hn=Re.length/4;for(let[v,b]of["tree1","tree2","pine"].entries()){let w=[];for(let S=0;S<hn;S++)Re[4*S+3]===v&&(!e||S%2===0)&&w.push(S);Z(("woods"+v in jt,b),w.length+1500),jt["w"+v]={m:b,L:w}}let kn=Z("cloud",lc.length);lc.forEach((v,b)=>le(kn,v[0],v[1],e?17:18,v[2]/4,mt(b,3)*.5-.25,-9,0,Et,Et,13,mt(b,1))),Ze(kn);let Br=v=>{let b=new bn(v,v,{format:Bn,type:rn,minFilter:sn,magFilter:sn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return b.depthTexture=new yi(v,v,As),b.depthTexture.compareFunction=Ea,b.depthTexture.minFilter=b.depthTexture.magFilter=qe,b},Zs=e?2048:4096,zr=2048,kr=Br(Zs),Js=Br(zr);c.uMapF.value=kr.depthTexture,c.uMapN.value=Js.depthTexture;let Gn=new it,Bi=new it,Ai=new it;function Qs(v,b,w,S,F,k){Ai.copy(c.uSun.value),Gn.crossVectors(new it(0,0,1),Ai).normalize(),Bi.crossVectors(Ai,Gn);let z=new it(b,w,1),Q=S*(S>100?.86:.8),Y=new Oe().set(Gn.x/S,Gn.y/S,Gn.z/S,-z.dot(Gn)/S,Bi.x/Q,Bi.y/Q,Bi.z/Q,-z.dot(Bi)/Q,-Ai.x/F,-Ai.y/F,-Ai.z/F,z.dot(Ai)/F,0,0,0,1);nt.value.copy(Y),k.copy(new Oe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Y)),l.setRenderTarget(v),l.clear(),l.render(M,p),l.setRenderTarget(null)}let An=null,Gr=-9,ui=2;Qs(Js,0,0,40,60,c.uShN.value);function Cs(v){(ui>1||v)&&(Qs(kr,-17,18,212,330,c.uShF.value),c.uShP.value.w=424/Zs*1.4,Gr=c.uT.value);let b=Ht.d<190?{x:Ht.x,y:Ht.y,h:ze(Ht.d*.44,13,62)}:null;b?(v||ui||!An||Math.hypot(b.x-An.x,b.y-An.y)>An.h*.16||Math.abs(b.h/An.h-1)>.22)&&(An=b,Qs(Js,An.x,An.y,An.h,60,c.uShN.value),c.uShP.value.set(1/zr,An.h*2/zr*1.6,.0011,c.uShP.value.w)):(c.uShP.value.y=0,An=null),ui=0}let Vn=new Map,es=new Map,ei=[],Ba=[],za=[],pe=null,fi=[],P=new Set,q=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/;function ot(v,b=0,w=!1,S=null){let F=c.uT.value,k=Kh(u,v,e),z=new Set,Q=G=>{if(!b)return-9;let X=mt(G.length*31+G.charCodeAt(G.length-1)*7+G.charCodeAt(1)*13+G.charCodeAt(G.length>>1)*17,5),tt=v.pace&&q.exec(G);return F+.1+(tt&&tt[1]!=="ccs"?v.pace[+tt[2]]*(.15+.85*X):X)*b};for(let G of k.out){z.add(G.key);let X=Vn.get(G.key);if(X&&X.m===G.m&&Math.hypot(X.x-G.x,X.y-G.y)<.02){X.s=G.s,X.a=G.a,X.A=G.A,X.B=G.B,!w&&X.t1<0&&(X.t0=Q(G.key),b||(X.t1=0));continue}if(w&&q.test(G.key)&&!P.has(G.key)){X&&(X.t1=.001,ei.push(X)),Vn.set(G.key,{...G,t0:1e9,t1:-(b?F+2:2)});continue}let tt=Q(G.key);X&&(X.t1=b?tt:.001,ei.push(X)),Vn.set(G.key,{...G,t0:tt,t1:0})}if(w||(P=new Set(z)),S){for(let G of Kh(u,S,e).out)if(q.test(G.key)&&!z.has(G.key)){z.add(G.key);let X=Vn.get(G.key);if(X&&X.t1<0){X.x=G.x,X.y=G.y,X.z=G.z,X.s=G.s;continue}X&&(X.t1=.001,ei.push(X)),Vn.set(G.key,{...G,t0:1e9,t1:-(b?F+2:2)})}}for(let[G,X]of Vn)z.has(G)||(b&&(X.t1<0&&(X.t0=-9),X.t1=X.t1<0||w?F+.02:Q(G),ei.push(X)),Vn.delete(G));Ae=w||b||S?qn():[],ei=b?ei.filter(G=>G.t1>F-1):[];let Y=new Set;for(let G of k.plots){Y.add(G.key);let X=es.get(G.key);X?Object.assign(X,G):es.set(G.key,{...G,t0:b?Q(G.key)*1-.1:-9})}for(let G of es.keys())Y.has(G)||es.delete(G);pe=v,Ba=k.smoke,za=k.glow,v.areas.forEach((G,X)=>{c.uLight.value[X]=G.light;let tt=u.towns[X],ut=Math.max(2,Math.round(tt.b.length*[.28,.42,.56,.7,.86,.95,1][G.age])),ht=0;for(let St=0;St<Math.min(ut,tt.b.length);St++)ht=Math.max(ht,Math.hypot(tt.b[St][0]-tt.c[0],tt.b[St][1]-tt.c[1])/100);c.uTown.value[X].z=ht+1.5,c.uTown.value[X].w=ze((G.age-1)/3,0,.8)}),c.uLight.value[13]=.7,u.ways.forEach((G,X)=>{let tt=v.areas[G.a],ut=v.areas[G.b];c.uWay.value[X].set(tt.rail&&ut.rail?1:0,tt.cars&&ut.cars?2:1,0,1)});for(let G=0;G<32;G++)c.uLink.value[G]=v.links[G]?1:0,c.uFlow.value[G]=v.flows[G]||0;at(),ce(),ui=2,Te()}let et=0;function at(){let v={};for(let S of Vn.values())(v[S.m]=v[S.m]||[]).push(S);for(let S of ei)(v[S.m]=v[S.m]||[]).push(S);Nt.forEach(([S,F,k,z,Q])=>{pe.links[S]&&(v[pe.t<8?"pole":"pylon"]=v[pe.t<8?"pole":"pylon"]||[]).push({x:F,y:k,z,s:pe.t<8?1.5:1,a:Q,t0:-9,t1:0,A:Et,B:Et,t:13,seed:.5})}),["w0","w1","w2"].forEach(S=>{let{m:F,L:k}=jt[S];v[F]=v[F]||[]});for(let S in v){let F=jt[S],k=v[S],z=S==="tree1"?jt.w0.L:S==="tree2"?jt.w1.L:S==="pine"?jt.w2.L:null,Q=k.length+(z?z.length:0);if((!F||F.cap<Q)&&(F&&F.g&&Bt(F),F=Z(S,Math.ceil(Q*1.5)+8)),F.c=0,z)for(let Y of z)le(F,Re[4*Y]/100,Re[4*Y+1]/100,Re[4*Y+2]/100-.03,1.25+.75*mt(Y,2),0,-9,0,Et,Et,13,mt(Y,3));for(let Y of k)le(F,Y.x,Y.y,Y.z,Y.s,Y.a,Y.t0,Y.t1,Y.A,Y.B,Y.t,Y.seed),et=Math.max(et,Y.t0<1e8?Y.t0+1.2:-Y.t1,Y.t1+.6);Ze(F)}for(let S in jt){let F=jt[S];F.g&&!v[S]&&S!=="cloud"&&!F.dyn&&(F.c=0,Ze(F))}let b=0;for(let S of es.values()){if(b>=T)break;st.array.set([S.x-S.s*0,S.y,S.z,S.s],b*4),At.array.set([Math.cos(S.a),Math.sin(S.a),S.t0,0],b*4),xt.array.set([S.age,S.zone,S.seed*255,S.t],b*4),b++}B.instanceCount=b,st.needsUpdate=At.needsUpdate=xt.needsUpdate=!0,b=0;let w=e?8:12;for(let S of Ba){let F=S.m?n.models[S.m].smoke||(S.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,S.r]];for(let k of F){let z=Math.cos(S.a||0),Q=Math.sin(S.a||0),Y=S.s||1,G=S.x+(k[0]*z-k[1]*Q)*Y,X=S.y+(k[0]*Q+k[1]*z)*Y,tt=S.z+k[2]*Y,ut=mt(b,9);for(let ht=0;ht<w&&b<ft;ht++)pt.array.set([G,X,tt,k[3]*Y*1.7],b*4),Dt.array.set([Math.min(1,S.p),S.d||0,ht/w,(S.i??13)+Math.min(.999,ut)],b*4),b++}}It.instanceCount=b,pt.needsUpdate=Dt.needsUpdate=!0,b=0;for(let S of za){if(b>=Zt)break;fe.array.set(S,b*4),b++}Ct.instanceCount=b,fe.needsUpdate=!0}let Ut=(v,b)=>{let w=[0];for(let S=1;S<v.length;S++)w.push(w[S-1]+Math.hypot(v[S][0]-v[S-1][0],v[S][1]-v[S-1][1])/100);return{Q:v,L:w,len:w[w.length-1],z:b}},Xt=u.lanes.map(v=>Ut(v)),Ot=u.port.map(v=>Ut(v.p)),kt=u.ways.map(v=>Ut(v.p,1)),Wt=(v,b,w=0)=>{let S=v.L;b=ze(b,0,v.len-.001);let F=0,k=S.length-1;for(;k-F>1;){let ut=F+k>>1;S[ut]<=b?F=ut:k=ut}let z=v.Q[F],Q=v.Q[F+1],Y=(b-S[F])/(S[F+1]-S[F]||1),G=Q[0]-z[0],X=Q[1]-z[1],tt=Math.hypot(G,X)||1;return[(z[0]+G*Y)/100-X/tt*w,(z[1]+X*Y)/100+G/tt*w,v.z?re(z[2],Q[2],Y)/100+.05:0,Math.atan2(X,G),z[3]]};function ce(){fi=[];let v=pe.t,b=S=>tc(v,mt(S*7+v,3),pe.green);Xt.forEach((S,F)=>{let k=Math.max(1,Math.round(S.len/(v<3?95:v<10?75:58)));for(let z=0;z<k;z++)fi.push({m:b(F*31+z),p:S,s:S.len*(z+mt(F,z))/k,v:(mt(F,z+50)<.5?1:-1)*(v<3?.9:1.35),k:1.15,o:.9,sea:1})}),Ot.forEach((S,F)=>{let k=u.towns[u.port[F].t].kai;fi.push({m:v>3&&(F%3===1||v>11&&(F%3===0||k.L<6))?"ferry":tc(v,mt(F*7+v,5),pe.green),p:S,s:S.len*mt(F,8)*mt(F,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:k.a/1e3}),F%2===0&&fi.push({m:v<8?"sailship":"fishing",p:S,s:S.len*mt(F,18),v:.7,k:v<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),kt.forEach((S,F)=>{let k=u.ways[F],z=pe.areas[k.a],Q=pe.areas[k.b];if(z.rail&&Q.rail){let X=z.rail===1||Q.rail===1,tt=S.len>60?2:1;for(let ut=0;ut<tt;ut++)fi.push({m:X?"loco":"etrain",p:S,s:S.len*(ut+mt(F,4))/tt,v:(ut?-1:1)*(X?2.1:3.4),k:1.35,back:1,train:X?4:2,rail:1})}let Y=z.cars&&Q.cars,G=Math.round(S.len/(Y?7.5:17)*(e?.6:1));for(let X=0;X<G;X++){let tt=mt(F,X+30)<.5?1:-1;fi.push({m:Y?mt(F,X)<.25?"lorry":"car":"cart",p:S,s:S.len*mt(F,X+7),v:tt*(Y?2.2+mt(F,X+9):.42),k:Y?1.7:1.9,back:1,o:.78+(tt>0?-.12:.12),c:Yh[Math.floor(mt(F,X+2)*8)],road:1})}});let w={};for(let S of fi)w[S.m]=(w[S.m]||0)+(S.train&&S.m!=="etrain"?1:S.train||1),S.m==="loco"&&(w.wagon=(w.wagon||0)+S.train-1);for(let S in w)if(!jt["$"+S]||jt["$"+S].cap<w[S]){let F=jt[S],k=jt["$"+S];k&&Bt(k);let z=Z(S,w[S]+24,!0);z.dyn=!0,jt["$"+S]=z,F?jt[S]=F:delete jt[S]}}let xe=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],qt=v=>(v.o||0)*(v.quay?ze((v.s-2)/6,0,1):1);function _e(v){Lt=0,Qe&&Qe.clear();for(let w in jt)jt[w].dyn&&(jt[w].c=0);let b=Ht.d<150;for(let w of fi){let S=w.p.len,F=w.s0||0;if(w.rest>0?w.rest-=v:w.s+=w.v*v*(w.quay?ze(.16+w.s/5,0,1):1),w.back?(w.s>S&&(w.s=S,w.v=-Math.abs(w.v)),w.s<F&&(w.s=F,w.v=Math.abs(w.v),w.quay&&(w.rest=9+7*mt(w.p.Q.length,1)))):w.s=(w.s+S)%S,w.road&&!b)continue;let k=jt["$"+w.m];if(!k)continue;let z=w.v<0?-1:1,Q=w.sea&&!w.back?ze(Math.min(w.s,S-w.s)/6,0,1):1,Y=Wt(w.p,w.s,qt(w)*(w.road?1:z));if(!(Y[4]&&w.road)){if(w.sea){let G=w.quay&&z>0&&w.s<4.2?-1:1,X=G*z,tt=Wt(w.p,w.s+X*1.2>0?w.s+X*1.2:w.s+1.2,qt(w)*z),ut=w.s+X*1.2>0?Math.atan2(tt[1]-Y[1],tt[0]-Y[0]):Math.atan2(Y[1]-tt[1],Y[0]-tt[0]);w.quay&&w.s<1.4&&w.yaw!==void 0&&(ut=Math.cos(w.yaw-w.lie)<0?w.lie+Math.PI:w.lie),w.yaw=Je(w.yaw??ut,ut,v*1.2),le(k,Y[0],Y[1],0,w.k*Q,w.yaw,-9,0,Et,Et,13,mt(k.c,1));continue}if(le(k,Y[0],Y[1],Y[2],w.road?w.k*re(1.5,1,ji(34,110,Ht.d)):w.k,Y[3]+(z<0?Math.PI:0),-9,0,w.c||Et,Et,13,.5),w.train){let G=jt["$"+(w.m==="loco"?"wagon":"etrain")],X=w.m==="loco"?.6:1.2;for(let tt=1;tt<w.train;tt++){let ut=Wt(w.p,w.s-z*tt*X*w.k,0);G&&le(G,ut[0],ut[1],ut[2],w.k,ut[3]+(z<0?Math.PI:0)+(w.m==="etrain"?Math.PI:0),-9,0,w.m==="loco"?xe[tt%4]:Et,Et,13,.5)}}}}wp(v),Lp(),Np(),Up(v),Ep(v),Qe&&Qe.flush();for(let w in jt)jt[w].dyn&&Ze(jt[w]);V.instanceCount=Lt,ct.needsUpdate=!0}let Je=(v,b,w)=>{let S=(b-v+Math.PI*3)%(Math.PI*2)-Math.PI;return v+S*Math.min(1,w)},De=[],Ue="",on=[],Yt="",un=1,Ae=[],Qe=null,mn=!1,Ps=new Float32Array(13).fill(-9),ni=()=>{mn||!t.figure||(mn=!0,t.figure("folk").then(v=>{Qe=tp(v,{mesh:R,own:d,small:e}),Te()}).catch(()=>{}))},gn=(v,b)=>{let w="$"+v;if(jt[w])return jt[w];let S=jt[v],F=Z(v,b,!0);return F.dyn=!0,jt[w]=F,S?jt[v]=S:delete jt[v],F},Se=()=>ze(.6*Ht.d/40,.6,1.15);function en(v,b,w,S,F,k,z,Q=1){if(!Qe)return;let Y=jh(pe?pe.t:0),G=Math.cos(F),X=Math.sin(F),tt=.46*S;for(let ut=0;ut<3;ut++){let ht=ut?-.3*S:.18*S,St=ut?ut===1?-tt:tt:0,Mt=v+ht*G-St*X,wt=b+ht*X+St*G;Qe.add(Y[ut],Mt,wt,w,S*(ut===1?.96:1),F+(k===Ji?(ut-1)*.18:0),k,z+ut*1.9),Q&&bt(Mt,wt,w,.24*S)}}function qn(){let v=[],b={};for(let[w,S]of Vn){if(!(S.t1<0)||S.m==="blades"||S.m==="vanes"||S.m==="sails"||S.m==="wheel")continue;let F=q.exec(w);if(!F||F[1]==="wo"&&!w.endsWith(".0")||F[1]==="ccs"||F[1][0]==="o"&&F[1]!=="oilst")continue;let k=F[1]+F[2];(b[k]=(b[k]||0)+1)>2||v.push({x:S.x,y:S.y,z:S.z,a:+F[2],k:w,tree:F[1]==="wo"||F[1]==="wet",n:v.length})}return v}let ae=null,je=-1,Mn=[],Vr=(v,b,w)=>{if(!ae||ae.w!==v||!w)return w;if(b<ae.t1){let S=ae.q;return[S[0],S[1],S[2],Math.atan2(p.position.y-S[1],p.position.x-S[0]),1,0,b<ae.t0+1.5?Es:Ji]}return v.phase!==void 0&&!v.stay&&(v.phase-=ae.t1-ae.t0),ae=null,v.stay?w:eu(v,b)||w};function yp(v,b){let w=null,S=1;if(Ht.d>70)return w;for(let F of Mn){let[,k,z,Q,Y]=F,[G,X]=Ns.project(k,z,Q+Y*.5),tt=Y/2/(2*Math.tan(p.fov*Math.PI/360)/Ye*Math.hypot(p.position.x-k,p.position.y-z,p.position.z-Q)),ut=Math.max(Math.abs(v-G)/Math.max(15,tt*.7),Math.abs(b-X)/Math.max(20,tt*1.15));ut<S&&(S=ut,w=F)}return w}function lu(v){let b=c.uT.value,[w,S,F,k]=v;return ae&&ae.w!==w&&!ae.w.stay&&ae.w.phase!==void 0&&(ae.w.phase-=Math.min(b,ae.t1)-ae.t0),ae={w,q:[S,F,k],h:v[4],t0:b,t1:b+7},Te(),{a:je,m:w.m,ride:w.ride}}let Yn=null;function Mp(v,b=1){if(!(v>=0)){Yn&&!Yn.t1&&(Yn.t1=c.uT.value),Te();return}if(!pe||Yn&&Yn.i===v&&!Yn.t1)return;let w=qr(v,0),S=u.towns[v],F=S.b.slice(0,Ts(S,pe.areas[v])),k=Math.cos(S.a/1e3),z=Math.sin(S.a/1e3),Q=Va(v).slice(0,4),Y=[],G=[],X=[],tt=e?18:26,ut=(ht,St,Mt,wt)=>ht.every(Pt=>Math.hypot(Pt[0]-St,Pt[1]-Mt)>wt);for(let ht=0,St=-3;St<=4.4;St+=.38)for(let Mt=-4.4;Mt<=4.4;Mt+=.38,ht++){let wt=w[0]+Mt+.2*(mt(ht,51)-.5),Pt=w[1]+St+.2*(mt(ht,52)-.5),Vt=Math.hypot(wt-w[0],Pt-w[1]);if(Vt<1.05||Vt>4.6||!Ft(wt,Pt))continue;let Kt=Vt+(St<0?-1.1*St:0),Qt=!0;for(let me of F){let ke=wt-me[0]/100,be=Pt-me[1]/100;if(Math.max(Math.abs(ke*k+be*z),Math.abs(be*k-ke*z))<1.24){Qt=!1;break}Math.abs(ke)<1.5&&be>0&&be<3.6&&(Kt+=(3.6-be)*.7)}Qt&&ut(Q,wt,Pt,.55)&&Y.push([wt,Pt,Kt])}if(Y.sort((ht,St)=>ht[2]-St[2]),b!==2)for(let[ht,St]of Y){if(X.length>4)break;Math.hypot(ht-w[0],St-w[1])>1.5&&St>w[1]-.4&&ut(X,ht,St,1.35)&&X.push([ht,St,er(ht,St)])}for(let[ht,St]of Y){if(G.length>=tt)break;if(!ut(G,ht,St,.5)||!ut(X,ht,St,.36))continue;let Mt=G.length,wt=Math.atan2(St-w[1],ht-w[0]);G.push(Object.assign([ht,St],tu(pe.t,Mt+37*v,pe.areas[v].age),{stay:!0,x:ht,y:St,z:er(ht,St)+.03,a:wt+Math.PI,far:[ht+1.9*Math.cos(wt),St+1.9*Math.sin(wt)],act:b===2?Ji:[Fa,Es,Ji,Fa,Es][Mt%5],late:.9*mt(Mt,53)}))}Yn={i:v,P:G,F:X,t0:c.uT.value},Te()}function Sp(v,b,w){if(!Yn)return;let S=Yn,F=S.t1?ze((v-S.t1)/1.8,0,1):0;if(F>=1){Yn=null;return}if(S.i!==w)return;for(let z of S.P){let Q=ze((v-S.t0-z.late)/1.7,0,1);if(Q<=0)continue;let Y=Pe?1:F?1-F:Q,G=Y<1&&Y>0,X=[re(z.far[0],z.x,Y),re(z.far[1],z.y,Y),z.z,z.a+(F?Math.PI:0),1,0,G?Ks:z.act];X=Vr(z,v,X);let tt=b*1.06*z.k*ze(Y*4,.2,1);Mn.push([z,X[0],X[1],X[2],tt]),Qe.add(z.m,X[0],X[1],X[2],tt,X[3],X[6],X[6]===Ks?v*7+z.phase:X[6]===Fa?v*6+z.phase:v*4.4+z.phase,z.c,w),bt(X[0],X[1],X[2],.24*tt)}let k=b*1.12;S.F.forEach((z,Q)=>{let Y=(Pe?1:ze((v-S.t0-.12*Q)/.5,0,1))*(1-F);Y>0&&le(gn("dannebrog",10),z[0],z[1],z[2]-(1-Y)*2.8*k,k,.22*Math.sin(v*1.7+Q*1.3)+.1*Math.sin(v*4.1+Q),-9,0,Et,Et,13,.5)})}let cc=v=>{let b="st$"+v;if(jt[b])return jt[b];let w=jt[v],S=Z(v,v==="puff"?140:60,!0);return S.dyn=!0,jt[b]=S,w?jt[v]=w:delete jt[v],S};function bp(v,b,w,S){let F=Yn&&Yn.i===S&&!Yn.t1;if(un=Pe?F?0:1:un+((F?0:1)-un)*(1-Math.exp(-v*2.6)),!on.length)return;hp(on,v,Mn.filter(z=>z[5]===Ks),z=>!!ae&&ae.w===z.who&&b<ae.t1);let k=(1-ji(78,116,Ht.d))*un;if(!(k<.02))for(let z of on){let[Q,Y,G]=z.p,X=z.z+.045,tt=Math.cos(G),ut=Math.sin(G),ht=k*(Pe?1:z.big),St=z.who||(z.who=Object.assign(tu(pe.t,z.id,pe.areas[S].age),{stay:!0,ride:z.k==="bikeb"?"bike":z.k})),Mt=w*St.k*ht;if(z.k.includes("bike")){let Pt=z.k==="boxbike",Vt=Pt?.165:.09;Mt=w*(.95+.1*(St.phase/9))*ht,le(cc(z.k),Q,Y,X,Mt,G,-9,0,z.c,Et,S,.5),Qe.add(St.m,Q-tt*Vt*Mt,Y-ut*Vt*Mt,X,Mt,G,$h,z.way*3.1/Mt,St.c,S),bt(Q,Y,X-.02,-.27*Mt),Mn.push([St,Q,Y,X+.1,Mt,$h]),Pt&&Qe.add(z.id%2?"girl0":"boy3",Q+tt*.27*Mt,Y+ut*.27*Mt,X+.13*Mt,Mt*.6,G,sc,0,z.c,S);continue}let wt=z.size*ht;le(cc(z.k),Q,Y,X,wt,G,-9,0,z.c,Et,S,.5);for(let Pt of z.len>.8?[-.27,.27]:[0])bt(Q+tt*Pt*z.len,Y+ut*Pt*z.len,X-.02,-(z.len>.8?.3:.32)*ht);if(z.k==="cart"&&(Qe.add(St.m,Q-tt*.062*wt,Y-ut*.062*wt,X+.093*wt,Mt*.96,G,sc,0,St.c,S),Mn.push([St,Q-tt*.062*wt,Y-ut*.062*wt,X+.06*wt,Mt,sc])),z.smoke&&Ht.d<72)for(let Pt=0;Pt<4;Pt++){let Vt=((Pe?.2:b*.8)+Pt/4+z.id*.37)%1,Kt=z.len*.5+.015+Vt*(.06+.2*z.now),Qt=(z.k==="lorry"||z.k==="bus"?.4:.56)+.26*Vt;le(cc("puff"),Q-tt*Kt+.02*Math.sin(Vt*9+z.id),Y-ut*Kt+.02*Math.cos(Vt*8+z.id),X+.05+.17*Vt,(.024+.04*Vt)*Math.min(1,(1-Vt)*2.4)*ht,0,-9,0,[Qt,Qt*.985,Qt*.96],Et,S,.5)}}}function wp(v){if(Mn.length=0,je=-1,Ht.d>150||(ni(),!Qe))return;let b=c.uT.value,w=-1,S=1e9;u.towns.forEach((G,X)=>{let tt=Math.hypot(Ht.x-G.c[0]/100,Ht.y-G.c[1]/100)/(G.R/100);tt<S&&(S=tt,w=X)});let F=pe.areas[w],k=S<2.2?[w,F.age,pe.t,Ts(u.towns[w],F),F.k.coal?1:0].join():"";k!==Ue&&(Ue=k,De=k?[...rp(u.towns[w],F,w,e,pe.t,Ft,Me),...Kd(u.towns[w],F,w,pe.t,mt,e)]:[]);{let G=k?Ts(u.towns[w],F):0,X=k?[w,G,pe.t,F.ride||0].join():"";X!==Yt&&(Yt=X,on=X?lp(op(u.towns[w],G,Ft),w,pe.t,F.ride||0,e):[])}let z=Se();if(De.length){let G=b<Ps[w];je=w;for(let X of De){let tt=Vr(X,b,eu(X,b));if(!tt)continue;let ut=z*X.k*ze(tt[4],.2,1);Mn.push([X,tt[0],tt[1],tt[2],ut,tt[6]]),Qe.add(X.m,tt[0],tt[1],tt[2],ut,tt[3],G?Fa:tt[6],G?b*7+X.phase:tt[6]===Ks?tt[5]*9.6/z:b*(tt[6]===Es?5:4)+X.phase,X.c,w),bt(tt[0],tt[1],tt[2],.24*ut)}}je=w,bp(v,b,z,w),Sp(b,z,w);let Q=Xr&&Xr.filter(G=>G.site&&G.state==="work"),Y=0;for(let G of Ae){if(Y>8)break;let X=Vn.get(G.k);if(!X||X.t0<b||Q&&!Q.some(ht=>G.k.startsWith(ht.site))||Math.hypot(G.x-Ht.x,G.y-Ht.y)>Ht.d*.5)continue;Y++;let tt=mt(G.n,3)*6.28;G.tree||le(gn("crane",24),G.x+1.25*Math.cos(tt),G.y+1.25*Math.sin(tt),G.z,1.15,b*.22+tt,-9,0,Et,Et,13,.5);let ut=jh(pe.t);for(let ht=0;ht<5;ht++){let St=tt+.9+ht*1.13+.1*Math.sin(b*.3+ht*2.1),Mt=1.05+.28*mt(G.n*7+ht,4),wt=G.x+Mt*Math.cos(St),Pt=G.y+Mt*Math.sin(St);Qe.add(ut[(G.n+ht)%3],wt,Pt,G.z+.02,z*1.05,St+Math.PI+.25*(mt(ht,G.n)-.5),G.tree||ht%3===2?Qd:ic,b*(4.6+mt(ht,5))+ht*2.2),bt(wt,Pt,G.z+.02,.25*z)}}}let Ap={flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},xn=null;function Tp(v,b){if(v==="crew")return ni(),xn={P:[],crew:!0,big:1.18,w:1,x:Ht.x,y:Ht.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},Te(),!0;let w=(v==="wind"?b>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:Ap[v]||[[v]]).map(([z,Q=0,Y=0,G=0,X=1])=>({m:z,x:Q,y:Y,z:G,s:X}));if(w.some(z=>!n.models[z.m]))return xn=null,!1;let S=0,F=0;for(let z of w){let[Q,Y]=Qh(n,s,z.m);S=Math.max(S,z.z+Q*z.s),F=Math.max(F,Math.hypot(z.x,z.y)+Y*z.s)}let k=new Map;for(let z of w)k.set(z.m,(k.get(z.m)||0)+1);for(let[z,Q]of k)if(!jt["h$"+z]){let Y=jt[z],G=Z(z,Q+4,!0);G.dyn=!0,jt["h$"+z]=G,Y?jt[z]=Y:delete jt[z]}return xn={P:w,big:Math.max(S,F*1.25),w:S>F*3?1.45:1,x:Ht.x,y:Ht.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},Te(),!0}function Ep(v){let b=xn;if(!b)return;let w=c.uT.value,S=Pe?1:1-Math.exp(-v*26);b.k+=((b.on?1:0)-b.k)*(Pe?1:1-Math.exp(-v*15)),b.on&&(b.x=re(b.x,b.gx,S),b.y=re(b.y,b.gy,S));let F=.48*Math.hypot(p.position.x-b.x,p.position.y-b.y,p.position.z)/Ye,k=b.yaw+(Pe?0:.22*Math.sin(w*1.4)),z=(e?64:78)*b.w*F/b.big*Math.max(.001,b.k),Q=b.x,Y=b.y,G=.7+z*b.big*(Pe?.12:.12+.03*Math.sin(w*5)),X=F*(e?17:21)*b.k;if(b.to){b.p=Math.min(1,(b.p||0)+(Pe?1:v*3.2));let ht=b.p*b.p*(3-2*b.p);if(Q=re(Q,b.to.x,ht),Y=re(Y,b.to.y,ht),G=re(G,b.to.z,b.p*b.p),z=re(z,b.to.s,ht),X*=1-ht,b.p>=1){xn=null;return}}else if(!b.on&&b.k<.02&&b.end){xn=null;return}let tt=Math.cos(k),ut=Math.sin(k);for(let ht of b.P){let St=jt["h$"+ht.m];St&&St.c<St.cap&&le(St,Q+(ht.x*tt-ht.y*ut)*z,Y+(ht.x*ut+ht.y*tt)*z,G+ht.z*z,z*ht.s,k,-9,0,Et,Et,13,.5)}b.crew&&en(Q,Y,G,z*1.05,k,Es,w*5,0),X>.05&&le(gn("ring",2),Q,Y,.95,X,0,-9,0,Et,Et,13,.5),bt(Q,Y,.7,z*b.big*.34)}let hc=null,Hr=0,js=0,cu=null,Wr="",uc=["",null],ka=null,Xr=null,hu=v=>Array.from(v,b=>b?1:0).join("");function uu(v){let b=hu(v);return uc[0]!==b&&(j(),hc=hc||mp(W,N,U,s["nb.P"],s["nb.I"]),uc=[b,hc(v)]),uc[1]}function Rp(v,b){if(!v){Hr=js=0,Wr="",b&&(c.uReal.value=c.uOld.value=0),Te();return}let w=hu(v);if(w===Wr)return;let S=uu(v),F=!Wr||b;c.uRealG.value=[...Wr].some((k,z)=>k==="1"&&w[z]==="0")?1:0,Wr=w;for(let k=0;k<S.length;k++)rt[2*k]=F?S[k]:rt[2*k+1],rt[2*k+1]=S[k];$.needsUpdate=!0,c.uRealK.value=F?1:0,Hr=1,js=v.every?.(k=>k)?0:1,b&&(c.uReal.value=1,c.uOld.value=js),cu=cu||Oa("old").then(k=>{let z=x(k,Bn,!0);c.uOldT.value.dispose(),c.uOldT.value=z,Te()},()=>{}),Te()}let tr=v=>{let b=u.towns[v].c,w=oc[v],S=c.uFar.value;return[b[0]/100+w[0]*S,b[1]/100+w[1]*S,1+w[2]*S]},fu={},ns=v=>fu[v]=fu[v]||Qh(n,s,v),fc=[],du=v=>{if(fc[v]!==void 0)return fc[v];let b=u.towns[v],w=c.uTown.value[v].z-1.5,S=-1.2,F=-1;for(let k of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let z of[1]){let Q=0;for(let[Y,G]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])Kr(b.c[0]/100+(w*Y+G)*Math.cos(k),b.c[1]/100+(w*Y+G)*Math.sin(k))===v&&(Q+=z);Q>F&&(F=Q,S=k)}return fc[v]=S},pu=new Map,er=(v,b)=>{let w=Math.round(v*2)*2048+Math.round(b*2),S=pu.get(w);if(S===void 0){let F=s["dk.P"],k=v*32767/450,z=b*32767/450,Q=1e18,Y=0;for(let G=0;G<F.length;G+=3){let X=(F[G]-k)**2+(F[G+1]-z)**2;X<Q&&(Q=X,Y=G)}S=Q<(3*32767/450)**2?F[Y+2]*8/32767:0,pu.set(w,S)}return S},dc=[],pc={},Cp=[[1,.74,.24],[.72,.79,.9]],Pp=[.24,.15,.07],Ip=v=>{if(pc[v]!==void 0)return pc[v];let b=u.towns[v],w=c.uTown.value[v].z-1.5,S=du(v),F=-2.5,k=-1;for(let z of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(z-S),Math.cos(z-S)))<.75)continue;let Q=0;for(let[Y,G]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])Kr(b.c[0]/100+oc[v][0]+(w*Y+G)*Math.cos(z),b.c[1]/100+oc[v][1]+(w*Y+G)*Math.sin(z))===v&&Q++;Q>k&&(k=Q,F=z)}return pc[v]=F};function Lp(){if(!dc.length)return;let v=c.uT.value,b={},w=2*Math.tan(p.fov*Math.PI/360)/Ye,S=p.matrixWorld.elements,F=(e?1:1.4)*ze(c.uFar.value*1.6-.4,0,1);for(let k of dc){let z=fp[k.k];if(!z)continue;let Q=b[k.a]=(b[k.a]??-1)+1,Y=Ip(k.a),G=tr(k.a),X=(c.uTown.value[k.a].z-1.5)*G[2],tt=Math.hypot(p.position.x-G[0],p.position.y-G[1],p.position.z),ut=Math.max(1.05,(e?31:47)*w*tt/1.76),ht=X*1.06+.9*ut+.7*(1-c.uFar.value),St=G[0]+ht*Math.cos(Y)-Q*1.45*ut*Math.sin(Y),Mt=G[1]+ht*Math.sin(Y)+Q*1.45*ut*Math.cos(Y),wt=0,Pt=0;for(let[be,nn=0,Ve=0,Ne=0]of z){let tn=ns(be);wt=Math.max(wt,Ne+tn[0]),Pt=Math.max(Pt,Math.hypot(nn,Ve)+tn[1])}let Vt=er(St,Mt),Kt=Math.min(1.45/wt,.86/Pt),Qt=re(.55,.16,c.uFar.value)+(Pe?0:.3*Math.sin(v*.55+k.a)),me=Math.cos(Qt),ke=Math.sin(Qt);bt(St,Mt,Vt,.78*ut),le(gn("plinth",16),St,Mt,Vt,ut,0,-9,0,Et,Et,13,.5);for(let[be,nn=0,Ve=0,Ne=0]of z){let tn=St+(nn*me-Ve*ke)*Kt*ut,Ti=Mt+(nn*ke+Ve*me)*Kt*ut,cr=Vt+(.31+Ne*Kt)*ut,_u=Kt*ut/(Nn.has(be)?1+c.uFar.value:1);if(le(gn(be,60),tn,Ti,cr,_u,Qt,-9,0,Cp[k.first?0:1],Et,77,.5),F>0)for(let jp of[-1,1])for(let tm of[-1,1]){let em=F*w*tt,nm=.22*ut,Sc=bc=>em*(jp*S[bc]+tm*S[4+bc])-nm*S[8+bc];le(gn(be,60),tn+Sc(0),Ti+Sc(1),cr+Sc(2),_u,Qt,-9,0,Pp,Et,205,.5)}}}}function Np(){if(!Xr)return;ni();let v=c.uT.value,b={},w=2*Math.tan(p.fov*Math.PI/360)/Ye;for(let S of Xr){if(S.state==="go"&&S.a!==S.b){let wt=(ka=ka||ou(u,Ut))(S.a,S.b),Pt=ze(S.f,0,1)*wt.len,Vt=wt.L[wt.L.length-1];for(let Ne of wt.L){if(Pt<=Ne.p.len){Vt=Ne;break}Pt-=Ne.p.len}let Kt=Wt(Vt.p,Vt.back?Vt.p.len-Pt:Pt,0),Qt=Vt.sea||Kt[4],me=Qt?pe.t<3?"sailship":"steamship":S.kind===2?"lorry":S.kind===1?"loco":"cart",ke=w*Math.hypot(p.position.x-Kt[0],p.position.y-Kt[1],p.position.z),be=Math.max(Qt?1:S.kind===1?1.35:1.8,(Qt?e?26:32:S.kind===1?e?17:22:e?25:32)*ke/(2*ns(me)[1]));Qt||bt(Kt[0],Kt[1],Kt[2],ns(me)[1]*be*.95);let nn=S.yaw=Je(S.yaw??Kt[3]+(Vt.back?Math.PI:0),Kt[3]+(Vt.back?Math.PI:0),.14);le(gn(me,40),Kt[0],Kt[1],Qt?0:Kt[2],be,nn,-9,0,me==="lorry"?Yh[6]:Et,Et,13,.5);let Ve=[Kt[0],Kt[1],(Qt?.55:.8)*ns(me)[0]*be+(Qt?0:Kt[2])];if(me==="loco"){let Ne=Wt(Vt.p,(Vt.back?Vt.p.len-Pt:Pt)-(Vt.back?-1:1)*.66*be,0);le(gn("wagon",80),Ne[0],Ne[1],Ne[2],be,nn,-9,0,xe[S.id%2],Et,13,.5),Ve=[Ne[0],Ne[1],Ne[2]+.8*ns("wagon")[0]*be]}en(Ve[0],Ve[1],Ve[2],(e?16:20)*ke,-1.45,Ji,v*4+S.id,0);continue}if(S.state==="work"&&S.site&&Ht.d<150&&Ae.some(wt=>wt.k.startsWith(S.site)))continue;if(S.state==="work"&&!S.site&&Ht.d<150){let wt=Va(S.a),Pt=b[S.a+"w"]=(b[S.a+"w"]??0)+1,Vt=wt[Math.min(wt.length-1,Pt+1)];en(Vt[0],Vt[1],Vt[2],Se()*1.05,2.2,ic,v*4.8+S.id*2);continue}let F=u.towns[S.a],k=b[S.a]=(b[S.a]??-1)+1,z=du(S.a)+Math.ceil(k/2)*.62*(k%2?-1:1),Q=c.uTown.value[S.a],Y=tr(S.a),G=(Q.z-1.5)*Y[2]+.6+k*.4,X=Y[0]+G*Math.cos(z),tt=Y[1]+G*Math.sin(z),ut=er(X,tt),ht=w*Math.hypot(p.position.x-X,p.position.y-tt,p.position.z);if(S.state==="work"){let wt=ns("crane")[0],Pt=Math.max(1.3,(e?32:42)*ht/wt);bt(X,tt,ut,.34*Pt),le(gn("crane",40),X,tt,ut,Pt,v*.45+S.id*2,-9,0,Et,Et,13,.5)}let St=Math.max(Se(),(S.state==="work"?e?27:34:e?22:28)*ht),Mt=S.state==="work"?.8*St:0;en(X+Mt,tt-Mt*.4,ut,St,-1.45+(S.state==="work"?.9:0),S.state==="work"?ic:Ji,v*(S.state==="work"?4.8:4)+S.id*2)}}let Ga={};function Va(v){let b=pe&&pe.areas[v],w=u.towns[v],S=b?Ts(w,b):4,F=S+"";if(Ga[v]&&Ga[v].key===F)return Ga[v].l;let k=w.c,z=w.b.slice(0,S).map(tt=>[tt[0]/100,tt[1]/100]),Q=[],Y=k[0]/100,G=k[1]/100;for(let tt=-7;tt<=5;tt+=.45)for(let ut=-7;ut<=7;ut+=.45){let ht=Y+ut,St=G+tt,Mt=Ft(ht,St)&&Ft(ht-.5,St)&&Ft(ht+.5,St)&&Ft(ht,St-.4),wt=Math.hypot(ut,tt*1.15);if(Mt){for(let[Pt,Vt]of z){let Kt=Math.abs(ht-Pt),Qt=St-Vt;if(Math.max(Kt,Math.abs(Qt))<1.62){Mt=!1;break}Kt<1.7&&Qt>0&&Qt<4.6&&(wt+=(4.6-Qt)*1.1)}Mt&&Q.push([wt,ht,St])}}Q.sort((tt,ut)=>tt[0]-ut[0]);let X=[];for(let[,tt,ut]of Q)if(X.every(ht=>Math.hypot(ht[0]-tt,ht[1]-ut)>1.15)&&X.push([tt,ut,er(tt,ut)+.03]),X.length>5)break;return X.length||X.push([Y,G,k[2]/100]),Ga[v]={key:F,l:X},X}let qr=(v,b)=>{let w=Va(v);return w[Math.min(w.length-1,b)]},nr=new Map,Ha=[],Dp=(v,b,w)=>{let S=(ka=ka||ou(u,Ut))(v,b),F=ze(w,0,1)*S.len,k=S.L[S.L.length-1];for(let Q of S.L){if(F<=Q.p.len){k=Q;break}F-=Q.p.len}let z=Wt(k.p,k.back?k.p.len-F:F,0);return{q:z,yaw:z[3]+(k.back?Math.PI:0),wet:k.sea||z[4]}};function Up(v){if(!Ha.length)return;let b=c.uT.value,w=2*Math.tan(p.fov*Math.PI/360)/Ye,S=c.uFar.value;for(let F of Ha){let k=nr.get(F.id);(!k||k.P!==F.P)&&(k&&k.gone(),k=ep(F.P,{mesh:R,own:d,scene:f}),k.ready(),nr.set(F.id,k));let z=(e?58:80)*(F.big||1),Q,Y,G,X,tt,ut=!1,ht=!1,St=(Mt,wt,Pt)=>Math.max(1.22,z*re(1,1.15,S)*w*Math.hypot(p.position.x-Mt,p.position.y-wt,p.position.z-Pt));if(F.b!==void 0&&F.b!==F.a){let Mt=Dp(F.a,F.b,F.f);[Q,Y,G]=Mt.q,ut=!!Mt.wet,X=Mt.yaw,ht=!0,tt=St(Q,Y,G);let wt=qr(F.a,F.k||0),Pt=qr(F.b,F.k||0),Vt=ze(F.f*14,0,1),Kt=ze((1-F.f)*14,0,1);if(Vt<1&&(Q=re(wt[0],Q,Vt),Y=re(wt[1],Y,Vt),G=re(wt[2],G,Vt)),Kt<1&&(Q=re(Pt[0],Q,Kt),Y=re(Pt[1],Y,Kt),G=re(Pt[2],G,Kt)),ut){let Qt=pe.t<3?"sailship":pe.t<10?"steamship":"ferry",me=Math.max(1.2,tt*.95/ns(Qt)[0]);le(gn(Qt,40),Q,Y,0,me,X,-9,0,Et,Et,13,.5),G=.42*ns(Qt)[0]*me}}else{let Mt=qr(F.a,F.k||0),wt=[-2.15,-2.75,-1.55,2.7][F.k||0],Pt=tr(F.a),Vt=(c.uTown.value[F.a].z-1.5)*Pt[2];tt=St(Mt[0],Mt[1],Mt[2]);let Kt=Pt[0]+(Vt+.35*tt)*Math.cos(wt),Qt=Pt[1]+(Vt+.35*tt)*Math.sin(wt);Q=re(Mt[0],Kt,S),Y=re(Mt[1],Qt,S),G=re(Mt[2],er(Kt,Qt),S),X=Math.atan2(p.position.y-Y,p.position.x-Q)+(F.turn||0)}if(k.yaw=k.yaw===void 0||Pe?X:Je(k.yaw,X,v*(ht?4:6)),F.P.walk=ht&&!ut?7.5:0,F.P.run(v,Pe),F.light&&F.light(F.a),k.at=[Q,Y,G,tt],k.show(Q,Y,G,tt,k.yaw,F.a,Pe),ut||bt(Q,Y,G,.3*tt),F.ring){let Mt=.42*tt;le(gn("ring",6),Q,Y,G+.03,Mt*(1+.05*Math.sin(b*3)),0,-9,0,Et,Et,13,.5)}}}function Fp(v){Ha=v||[];let b=new Set(Ha.map(w=>w.id));for(let[w,S]of nr)b.has(w)||(S.gone(),nr.delete(w));Te()}function mu(v,b){let w=null,S=1;for(let[F,k]of nr){if(!k.at)continue;let[z,Q,Y,G]=k.at,[X,tt]=Ns.project(z,Q,Y+G*.5),ut=G/2/(2*Math.tan(p.fov*Math.PI/360)/Ye*Math.hypot(p.position.x-z,p.position.y-Q,p.position.z-Y)),ht=Math.max(Math.abs(v-X)/Math.max(18,ut*.62),Math.abs(b-tt)/Math.max(24,ut*1.1));ht<S&&(S=ht,w=F)}return w}let Yr=-1,ir=0,mc=0;function Op(v){let b=new Float32Array(C*A),w=[-190,-172,200,205];for(let F of u.areas[v])for(let k=0;k<A;k++){let z=w[3]-(k+.5)/A*377,Q=[];for(let Y=0,G=F.length/2,X=G-1;Y<G;X=Y++){let tt=F[2*X+1]/10,ut=F[2*Y+1]/10;tt>z!=ut>z&&Q.push((F[2*X]+(F[2*Y]-F[2*X])*(z-tt)/(ut-tt))/10)}Q.sort((Y,G)=>Y-G);for(let Y=0;Y+1<Q.length;Y+=2){let G=(Q[Y]+190)/390*C,X=(Q[Y+1]+190)/390*C;for(let tt=Math.max(0,Math.floor(G));tt<=Math.min(C-1,Math.floor(X));tt++)b[k*C+tt]=Math.max(b[k*C+tt],Math.min(tt+1,X)-Math.max(tt,G))}}let S=new Float32Array(C*A);for(let F=0;F<2;F++){for(let k=0;k<A;k++)for(let z=0;z<C;z++){let Q=k*C+z;S[Q]=(b[k*C+Math.max(0,z-1)]+b[Q]*2+b[k*C+Math.min(C-1,z+1)])/4}for(let k=0;k<A;k++)for(let z=0;z<C;z++){let Q=k*C+z;b[Q]=(S[Math.max(0,k-1)*C+z]+S[Q]*2+S[Math.min(A-1,k+1)*C+z])/4}}for(let F=0;F<b.length;F++)O[F]=b[F]*255;D.needsUpdate=!0}let Kr=(v,b)=>{v*=10,b*=10;for(let w=0;w<13;w++)for(let S of u.areas[w]){let F=!1;for(let k=0,z=S.length/2,Q=z-1;k<z;Q=k++)S[2*k+1]>b!=S[2*Q+1]>b&&v<(S[2*Q]-S[2*k])*(b-S[2*k+1])/(S[2*Q+1]-S[2*k+1])+S[2*k]&&(F=!F);if(F)return w}return-1};function Bp(v,b,w,S=9){let F=Kr(v,b);if(F>=0&&(!w||w[F]))return F;let k=-1,z=S*10;v*=10,b*=10;for(let Q=0;Q<13;Q++)if(!(w&&!w[Q])){for(let Y of u.areas[Q])for(let G=0;G<Y.length;G+=4){let X=Math.hypot(Y[G]-v,Y[G+1]-b);X<z&&(z=X,k=Q)}for(let Y of u.towns[Q].s.O){let G=Math.hypot(Y[0]/10-v,Y[1]/10-b)*.8;G<z&&(z=G,k=Q)}}return k>=0?k:F}let Hn=2,Ye=2,Xe={l:0,r:0,t:0,b:0},sr=[0,0],zp=[...u.areas.flatMap(v=>v.flatMap(b=>{let w=[];for(let S=0;S<b.length;S+=16)w.push([b[S]/10,b[S+1]/10]);return w})),[c.uFrame.value.x,c.uFrame.value.y],[c.uFrame.value.x,c.uFrame.value.w],[c.uFrame.value.z,c.uFrame.value.y],[c.uFrame.value.z,c.uFrame.value.w]],gu="",gc=null;function xc(){let v=[Hn,Ye,Xe.l,Xe.r,Xe.t,Xe.b].join();if(v===gu)return{...gc};let b=Math.max(120,Hn-Xe.l-Xe.r)*.965,w=Math.max(120,Ye-Xe.t-Xe.b)*.955,S=53,F=Ye/(2*Math.tan(p.fov*Math.PI/360)),k=Math.sin(S*Math.PI/180),z=Math.cos(S*Math.PI/180),Q=-13,Y=14,G=700;for(let X=0;X<14;X++){let tt=9,ut=-9,ht=9,St=-9;for(let[Mt,wt]of zp){let Pt=G+z*(wt-Y),Vt=(Mt-Q)/Pt,Kt=k*(wt-Y)/Pt;tt=Math.min(tt,Vt),ut=Math.max(ut,Vt),ht=Math.min(ht,Kt),St=Math.max(St,Kt)}Q+=(tt+ut)/2*G,Y+=(ht+St)/2*G/k,G*=Math.max((ut-tt)*F/b,(St-ht)*F/w)}return gu=v,gc={x:Q,y:Y,d:G,az:0,el:S},{...gc}}let Ht={x:-13,y:14,d:800,az:0,el:53},ne={...Ht},kp=null,rr=v=>v<45?re(26,33,ji(22,45,v)):re(33,53,ji(45,330,v));function Gp(v){let b=v.flatMap(X=>Array.isArray(X)?[X]:u.areas[X].flatMap(tt=>{let ut=[];for(let ht=0;ht<tt.length;ht+=16)ut.push([tt[ht]/10,tt[ht+1]/10]);return ut})),w=Math.max(120,Hn-Xe.l-Xe.r)*.94,S=Math.max(120,Ye-Xe.t-Xe.b)*.9,F=Ye/(2*Math.tan(p.fov*Math.PI/360)),k=0,z=0,Q=300,Y=50;for(let[X,tt]of b)k+=X/b.length,z+=tt/b.length;for(let X=0;X<14;X++){Y=rr(Q);let tt=Math.sin(Y*Math.PI/180),ut=Math.cos(Y*Math.PI/180),ht=9,St=-9,Mt=9,wt=-9;for(let[Pt,Vt]of b){let Kt=Math.max(20,Q+ut*(Vt-z)),Qt=(Pt-k)/Kt,me=tt*(Vt-z)/Kt;ht=Math.min(ht,Qt),St=Math.max(St,Qt),Mt=Math.min(Mt,me),wt=Math.max(wt,me)}k+=(ht+St)/2*Q,z+=(Mt+wt)/2*Q/tt,Q*=Math.max((St-ht)*F/w,(wt-Mt)*F/S)}let G=xc();return Q>G.d*.96?G:{x:k,y:z,d:Math.max(60,Q),az:0,el:Y}}let Wa=0,Is=0,is=!1,xu=v=>{is=!1,Object.assign(ne,xc()),v&&Object.assign(Ht,ne),Yr=-1,ir=0,Te()};function Vp(v,b=1,w=!1,S){is=!1;let F=u.towns[v],k=Math.max(120,Hn-Xe.l-Xe.r),z=Math.max(120,Ye-Xe.t-Xe.b),Q=Math.tan(p.fov*Math.PI/360),Y=Math.max(F.R/100,7)+4,G=Math.max(2.15*Y*Ye/(2*Q)/k,2*Y*.62*Ye/(2*Q)/z)*b;Object.assign(ne,{x:F.c[0]/100,y:F.c[1]/100,d:G,az:0,el:rr(G)-3},S),w&&Object.assign(Ht,ne),Te()}function Xa(){let v=xc();ne.d=ze(ne.d,16,v.d*1.12);let b=1-ze(ne.d/v.d,0,1);ne.x=ze(ne.x,re(v.x,-185,b**.6),re(v.x,185,b**.6)),ne.y=ze(ne.y,re(v.y,-165,b**.6),re(v.y,195,b**.6))}function Hp(){let v=Ht.az*Math.PI/180,b=Ht.el*Math.PI/180,w=Ht.x-Math.sin(v)*Math.cos(b)*Ht.d,S=Ht.y-Math.cos(v)*Math.cos(b)*Ht.d,F=Math.sin(b)*Ht.d+1;p.position.set(w,S,F),p.up.set(0,0,1),p.lookAt(Ht.x,Ht.y,1),p.near=Math.max(.5,Ht.d*.06),p.far=Ht.d*9+500,c.uNear.value=p.near,p.aspect=Hn/Ye,p.setViewOffset(Hn,Ye,sr[0],sr[1],Hn,Ye),p.updateProjectionMatrix(),p.updateMatrixWorld(),p.matrixWorldInverse.copy(p.matrixWorld).invert(),c.uVP.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),c.uEye.value.copy(p.position),c.uFog.value.set(Ht.d*1.25+20,Ht.d*4.2+260);let k=p.matrixWorld.elements;c.uRight.value.set(k[0],k[1],k[2]),c.uUp.value.set(k[4],k[5],k[6])}let qa=new it;function ss(v,b,w=.62){qa.set(v/Hn*2-1,1-b/Ye*2,.5).unproject(p).sub(p.position);let S=(w-p.position.z)/qa.z;return S>0?[p.position.x+qa.x*S,p.position.y+qa.y*S]:null}let di=new Map,rs=0,Wp=null,Ls=!1,Ya=v=>{let b=i.getBoundingClientRect();return[v.clientX-b.left,v.clientY-b.top]},Xp=v=>{Ls&&(i.setPointerCapture?.(v.pointerId),di.set(v.pointerId,Ya(v)),rs=0,Wp=null,kp=null,Is=0,i.classList.add("drag"))},qp=v=>{let b=Ya(v);if(!di.has(v.pointerId)){if(v.pointerType==="mouse"&&t.onHover){let S=ss(...b);t.onHover(S?Kr(...S):-1,...b)}return}let w=di.get(v.pointerId);if(di.size===1){let S=b[0]-w[0],F=b[1]-w[1];if(rs+=Math.abs(S)+Math.abs(F),rs<5&&v.pointerType!=="mouse")return;if(v.buttons&2||v.shiftKey)ne.az=ze(ne.az+S*.25,-70,70),ne.el=ze(ne.el+F*.18,22,74),Ht.az=ne.az,Ht.el=ne.el;else{let k=ss(...w),z=ss(...b);k&&z&&(ne.x+=k[0]-z[0],ne.y+=k[1]-z[1],Xa(),Ht.x=ne.x,Ht.y=ne.y)}di.set(v.pointerId,b)}else if(di.size===2){let S=[...di].find(([tt])=>tt!==v.pointerId)[1],F=Math.hypot(b[0]-S[0],b[1]-S[1]),k=Math.hypot(w[0]-S[0],w[1]-S[1])||1,z=Math.atan2(b[1]-S[1],b[0]-S[0]),Q=Math.atan2(w[1]-S[1],w[0]-S[0]);rs+=9;let Y=[(b[0]+S[0])/2,(b[1]+S[1])/2],G=ss(...Y);vc(k/F,G,!0);let X=(z-Q)*180/Math.PI;X>180&&(X-=360),X<-180&&(X+=360),ne.az=ze(ne.az+X*.8,-70,70),Ht.az=ne.az,di.set(v.pointerId,b)}rs>=5&&(is=!0),Te()};function vc(v,b,w){let S=ne.d;ne.d*=v,Xa();let F=1-ne.d/S;b&&F>0&&(ne.x+=(b[0]-ne.x)*F,ne.y+=(b[1]-ne.y)*F),Xa(),Math.abs(ne.az)<71&&(ne.el=rr(ne.d)),w&&Object.assign(Ht,ne),is=!0,Te()}let Yp=v=>{if(!di.has(v.pointerId))return;let b=Ya(v);if(di.delete(v.pointerId),i.classList.remove("drag"),rs<6&&Ls&&t.onHero){let w=mu(...b);if(w){t.onHero(w);return}}if(rs<6&&Ls&&t.onFolk){let w=yp(...b);if(w){t.onFolk(lu(w));return}}if(rs<6&&Ls&&t.onPick){let w=ss(...b);if(w){let S=-1,F=1e9;u.towns.forEach((k,z)=>{let Q=tr(z),Y=Math.hypot(w[0]-Q[0],w[1]-Q[1]-1)/(k.R/100);Y<F&&(F=Y,S=z)}),t.onPick(F<1.15?S:Kr(...w),...b)}}},Kp=v=>{Ls&&(v.preventDefault(),vc(Math.exp(ze(v.deltaY,-120,120)*(v.ctrlKey?.006:.0016)),ss(...Ya(v))))};i.addEventListener("pointerdown",Xp),i.addEventListener("pointermove",qp),i.addEventListener("pointerup",Yp),i.addEventListener("pointercancel",v=>{di.delete(v.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>t.onHover&&t.onHover(-1)),i.addEventListener("wheel",Kp,{passive:!1}),i.addEventListener("contextmenu",v=>Ls&&v.preventDefault());let pi=1,Ka=0,as=0,ar=0,_c=0,$a=!0,Pe=!!t.still,os=t.night?1:0,or=os,lr=null,Za=!1,Ja=(v,b,w,S)=>S.set(re(v[0],b[0],w),re(v[1],b[1],w),re(v[2],b[2],w));function $p(){let v=os;if(lr){let b=(c.uT.value-lr.t)/lr.d;if(b>=1)lr=null;else{let w=ji(.18,.42,b)*(1-ji(.66,.92,b));v=os<.5?w*.92:1-w}}if(c.uMix.value=v,Ja(ts.sunC,ac.sunC,ji(0,.8,v),c.uSunC.value),Ja(ts.sky,ac.sky,v,c.uSkyC.value),Ja(ts.gnd,ac.gnd,v,c.uGndC.value),Ja(ts.haze,ac.haze,v,c.uHaze.value),v>.02&&v<.98){let b=Math.sin(v*Math.PI);c.uSunC.value.multiply(new it(1+.1*b,1-.18*b,1-.42*b)),c.uHaze.value.multiply(new it(1+.3*b,1-.02*b,1-.18*b))}}let ls=Or,cs=Or,hs=null,Qa=!1;function Zp(v){if(hs){let tt=(c.uT.value-hs.t)/hs.d;cs=tt<1?su((.36+tt)%1,Qa):Or,tt>=1&&(hs=null)}if(ls!==cs){let tt=Pe?1:1-Math.exp(-v*(hs?9:2.2)),ut=0;ls=ls.map((ht,St)=>{let Mt=cs[St]-ht;return ut=Math.max(ut,Math.abs(Mt)),ht+Mt*tt}),(ut<.002||Pe)&&(ls=cs)}let[b,w,S,F,k,z,Q,Y]=ls;if(c.uYa.value.set(b,w,S,F),c.uYb.value.set(k,Y),F>0){let tt=1-c.uMix.value;c.uSunC.value.multiply(new it(1-.13*F,1-.07*F,1+.03*F)),c.uGndC.value.multiplyScalar(1+.75*F),c.uSkyC.value.multiply(new it(1-.06*F*tt,1-.02*F*tt,1+.03*F*tt))}let G=Q*.3*ze((95-Ht.d)/40,0,1),X=Pe?0:Math.max(z*(Ht.d>200?.7:1),G);zt.visible=X>.01,X>.01&&(c.uFk.value.set(X,z>=G?0:1),c.uFl.value.set(Ht.x,Ht.y,0,ze(Ht.d*1.35,16,470)))}function vu(v){Is&&(Wa+=(Is-Wa)*(1-Math.exp(-v*2.2)),Math.abs(Math.log(ne.d/Ht.d))<.012&&Math.hypot(ne.x-Ht.x,ne.y-Ht.y)<Ht.d*.01&&(Is=0)),c.uT.value+=v;let b=c.uT.value,w=1-Math.exp(-v*(Is?Wa:4.2));Pe&&(Object.assign(Ht,ne),os=or);let S=Is?.42*Math.hypot(ne.x-Ht.x,ne.y-Ht.y):0;Ht.d*=Math.exp(Math.log((ne.d+S)/Ht.d)*w),Ht.x=re(Ht.x,ne.x,w),Ht.y=re(Ht.y,ne.y,w),Ht.az=re(Ht.az,ne.az,w),Ht.el=re(Ht.el,S>1?rr(ne.d+S):ne.el,w);{let F=Pe?1:w,k=(Xe.r-Xe.l)/2,z=(Xe.b-Xe.t)/2;sr=[re(sr[0],k,F),re(sr[1],z,F)]}if(os=Math.abs(or-os)<.004?or:re(os,or,1-Math.exp(-v*3)),c.uSel.value=re(c.uSel.value,ir,Pe?1:1-Math.exp(-v*7)),c.uPaint.value=re(c.uPaint.value,mc,Pe?1:1-Math.exp(-v*11)),c.uPaint.value<.004&&!mc&&(c.uPaint.value=0),Mc.step(v,Pe),c.uReal.value=re(c.uReal.value,Mc.on?0:Hr,Pe?1:1-Math.exp(-v*2.4)),c.uReal.value<.004&&!Hr&&(c.uReal.value=0),c.uOld.value=re(c.uOld.value,js,Pe?1:1-Math.exp(-v*(Hr&&!js?.7:2.4))),c.uOld.value<.004&&!js&&(c.uOld.value=0),c.uRealK.value=Pe?1:Math.min(1,c.uRealK.value+v/1.7),$p(),Zp(v),lc.forEach((F,k)=>{let z=(F[0]+b*.42*(1+.2*k%3)+230)%470-230;kn.P.array[k*4]=z,c.uCloud.value[k].set(z,F[1],F[2]*1.05,c.uCl.value*(1-c.uMix.value*.6))}),kn.P.needsUpdate=!0,c.uFar.value=.95*ji(150,460,Ht.d),c.uCl.value=ji(170,420,Ht.d)*(pe&&pe.clouds===0?0:.93),kn.m.visible=c.uCl.value>.01,pe&&_e(Pe?0:v),Hp(),b<et&&!Pe)!ui&&(b*30|0)%4===0&&(ui=1),b-Gr>.35&&(ui=2);else if(et&&b>=et){et=0,ui=2;let F=ei.length;ei=[],F&&at()}Cs(),l.render(f,p),t.onFrame&&t.onFrame(Ns)}function zi(v){if(Ka=0,Za||!$a)return;let b=as?Math.min(.05,(v-as)/1e3):.016;if(as&&!Pe){let w=v-as;if(w>27?ar++:w<20&&_c++,ar+_c>=50){let S=Math.min(devicePixelRatio||1,2);ar>24&&pi>.8?(pi=Math.max(.8,pi*.84),l.setPixelRatio(pi),l.setSize(Hn,Ye,!1)):ar>24&&w>90&&(zi.bad=(zi.bad||0)+1)>1?(Pe=!0,lr=null,t.onSlow&&t.onSlow()):ar<3&&pi<S&&!zi.max&&(pi=Math.min(S,pi*1.12),l.setPixelRatio(pi),l.setSize(Hn,Ye,!1),zi.n=(zi.n||0)+1,zi.n>4&&(zi.max=1)),ar=_c=0}}as=v,vu(Pe?0:b),Pe||(Ka=requestAnimationFrame(zi))}function Te(){!Ka&&$a&&!Za&&!Jp&&(Ka=requestAnimationFrame(zi))}let Jp=!!t.manual,yc=()=>{let v=i.getBoundingClientRect();Hn=Math.max(2,Math.round(v.width)),Ye=Math.max(2,Math.round(v.height)),l.setPixelRatio(pi),l.setSize(Hn,Ye,!1),Te()};pi=t.ratio||Math.min(devicePixelRatio||1,e?1.75:1.5),yc(),new ResizeObserver(()=>{yc(),Xa()}).observe(i),document.addEventListener("visibilitychange",()=>{$a=!document.hidden,as=0,$a&&Te()}),i.addEventListener("webglcontextlost",v=>{v.preventDefault(),Za=!0,t.onLost&&t.onLost()});let ki=new it,Mc=vp({R:l,U:c,cam:p,picture:Oa,texture:v=>x(v,Bn,!0),meshes:Rt,ask:Te}),Qp=()=>pe?pe.t>9?8:pe.t>4?5:0:0,Ns={map:u,set:ot,home:xu,visit:Vp,zoom:vc,cur:Ht,goal:ne,info:()=>l.info.render,get strayed(){return is},get ratio(){return pi},size:yc,pad(v,b){Xe={...Xe,...v},b&&(sr=[(Xe.r-Xe.l)/2,(Xe.b-Xe.t)/2]),Te()},free(v){Ls=v,i.style.touchAction=v?"none":""},still(v){Pe=v,as=0,Te()},stop(v){Za=v,as=0,v||Te()},round(v,b){Qa=!!b,hs=v&&!Pe?{t:c.uT.value,d:v}:null,hs||(cs=Or),Te()},season(v,b,w){hs=null,Qa=!!w,cs=su(v,Qa),b&&(ls=cs),(ls!==cs||b)&&Te()},get year(){return ls},rise:Mc,night(v,b){or=v?1:0,b&&(os=or),Te()},swing(v){lr=v&&!Pe?{t:c.uT.value,d:v}:null},select(v){v>=0?(v!==Yr&&Op(v),ir=1):ir=0,Yr=v,Te()},clouds(v){c.uCl.value=v},paint(v){v&&(j(),c.uLev.value.set(v),c.uHov.value=-1),mc=v?1:0,Te()},hover(v){c.uHov.value=v,Te()},at(v,b,w,S){let F=ss(v,b);return F?{a:Bp(F[0],F[1],w,S),x:F[0],y:F[1]}:{a:-1}},hold:Tp,holdAt(v,b){if(!xn)return;let w=ss(v,b);xn.on=!!w,w&&(xn.gx=w[0],xn.gy=w[1],xn.new&&(xn.x=w[0],xn.y=w[1],xn.new=!1)),Te()},letGo(v,b){if(!xn)return;if(xn.end=!0,v===void 0||v<0){xn.on=!1,Te();return}let w=null;if(b){for(let[F,k]of Vn)if(F.startsWith(b)&&k.t1<0&&(w=k,!xn.first))break}let S=tr(v);xn.to=w?{x:w.x,y:w.y,z:w.z,s:w.s}:{x:S[0],y:S[1],z:1,s:.4},Te()},heroes:Fp,heroAt(v){let b=nr.get(v);if(!b||!b.at)return null;let[w,S,F,k]=b.at,z=Ns.project(w,S,F),Q=Ns.project(w,S,F+k);return[Q[0],Q[1],z[1]-Q[1],w,S,F,k]},hit:mu,street(v,b=!1,w=0,S){is=!1,w=w||ze(28*Ye/844,17,31);let F=qr(v,0);Object.assign(ne,{x:F[0],y:F[1]+1.4,d:w,az:0,el:rr(w)+Qp()},S),b&&Object.assign(Ht,ne),Yr=-1,ir=0,Te()},spots:Va,glide(v){Wa=0,Is=v},look(v,b,w,S){is=!1,Object.assign(ne,{x:v,y:b,d:w,az:0,el:rr(w)},S),Te()},find(v){let b=null;for(let[w,S]of Vn)if(w.startsWith(v)&&S.m!=="blades"&&S.m!=="vanes"&&S.m!=="sails"&&S.m!=="wheel"&&(!b||S.t1<0)&&(b=S,S.t1<0))break;return b&&[b.x,b.y,b.z]},realm:Rp,prepare:v=>{uu(v)},crews(v){Xr=v,v||Te()},marks(v){dc=v||[],Te()},frame(v,b){is=!1,Object.assign(ne,Gp(v)),b&&Object.assign(Ht,ne),Yr=-1,ir=0,Te()},folkAt(){if(!ae||c.uT.value>ae.t1)return null;let v=ae.q;return Ns.project(v[0],v[1],v[2]+ae.h*1.12)},get near(){return Mn},askFolk:lu,feast:Mp,cheer(v,b=5){Ps[v]=c.uT.value+b,Te()},get folk(){return De.length},get crowd(){return Qe},get works(){return Ae.length},town(v,b){let w=tr(v),S=pe?pe.areas[v].age:0;return b?ki.set(w[0],w[1]-3.4-c.uFar.value*(c.uTown.value[v].z-1.5)*.9,.4):ki.set(w[0],w[1]+2.2+c.uFar.value*(c.uTown.value[v].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][S]*(1+c.uFar.value)),ki.project(p),[(ki.x*.5+.5)*Hn,(.5-ki.y*.5)*Ye,ki.z<1]},project(v,b,w){return ki.set(v,b,w).project(p),[(ki.x*.5+.5)*Hn,(.5-ki.y*.5)*Ye]},step(v,b=1){for(let w=0;w<b;w++)vu(v)},get puffs(){return It.instanceCount},smS:pt,smQ:Dt,renderer:l,U:c};return xu(!0),Ns}export{ab as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
