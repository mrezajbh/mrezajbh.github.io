import{$D,$P}from"../i18n.js";var af=0,oh=1,of=2;var va=1,lf=2,Dr=3,As=0,Ln=1,xn=2,Hs=0,Fr=1,lh=2,ch=3,hh=4,ll=5;var Ws=100,cf=101,hf=102,uf=103,ff=104,df=200,cl=201,pf=202,mf=203,uh=204,_a=205,gf=206,xf=207,vf=208,_f=209,yf=210,Mf=211,Sf=212,bf=213,wf=214,Ro=0,Co=1,Po=2,Rr=3,Io=4,Lo=5,No=6,Do=7,fh=0,Tf=1,Af=2,Li=0,dh=1,ph=2,mh=3,gh=4,xh=5,vh=6,_h=7;var yh=300,qs=301,Ur=302,hl=303,ul=304,ks=1e3,Ei=1001,Fo=1002,rn=1003,Ef=1004;var ya=1005;var Kt=1006,fl=1007;var li=1008;var on=1009,Mh=1010,Sh=1011,Es=1012,dl=1013,Si=1014,jn=1015,bi=1016,pl=1017,ml=1018,Xs=1020,bh=35902,wh=35899,Th=1021,Ah=1022,Nn=1023,Yi=1026,Zi=1027,Dn=1028,gl=1029,wi=1030,xl=1031;var vl=1033,Ma=33776,Sa=33777,ba=33778,wa=33779,_l=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,Tl=37496,Al=37488,El=37489,Ta=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Nl=37812,Dl=37813,Fl=37814,Ul=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,ql=36495,Xl=36283,Yl=36284,Aa=36285,Kl=36286;var ta=2300,Uo=2301,Ao=2302,th=2303,nh=2400,ih=2401,sh=2402;var Rf=3200;var Eh=0,Cf=1,ei="",Yn="srgb",Gs="srgb-linear",na="linear",Ut="srgb";var Eo=7680;var Pf=519,If=512,Lf=513,Nf=514,Ea=515,Df=516,Ff=517,Rh=518,Ch=519,Ph=35044,Or=35048;var ci="300 es",ri=2e3,ia=2001;function w0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function T0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=sa("canvas");return i.style.display="block",i}var Nu={},Cr=null;function ra(...i){let e="THREE."+i.shift();Cr?Cr("log",e,...i):console.log(e,...i)}function Of(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Of(i);let e="THREE."+i.shift();if(Cr)Cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=Of(i);let e="THREE."+i.shift();if(Cr)Cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ea(...i){let e=i.join(" ");e in Nu||(Nu[e]=!0,rt(...i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zf={[Ro]:Ro,[Po]:No,[Io]:Io,[Rr]:Lo,[Co]:Co,[No]:Po,[Do]:Do,[Lo]:Rr},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,Oo=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(`${(bn[i&255])+(bn[i>>8&255])+(bn[i>>16&255])+(bn[i>>24&255])}-${bn[e&255]}${bn[e>>8&255]}-${bn[e>>16&15|64]}${bn[e>>24&255]}-${bn[t&63|128]}${bn[t>>8&255]}-${bn[t>>16&255]}${bn[t>>24&255]}${bn[n&255]}${bn[n>>8&255]}${bn[n>>16&255]}${bn[n>>24&255]}`).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function A0(i,e){return(i%e+e)%e}function Dc(i,e,t){return(1-t)*i+t*e}function kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vf(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fh=class Fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fh.prototype.isVector2=!0;var pt=Fh,Ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],x=n[s+3],m=r[a+0],v=r[a+1],y=r[a+2],f=r[a+3];if(x!==f||l!==m||c!==v||h!==y){let d=l*m+c*v+h*y+x*f;d<0&&(m=-m,v=-v,y=-y,f=-f,d=-d);let u=1-o;if(d<.9995){let A=Math.acos(d),L=Math.sin(A);u=Math.sin(u*A)/L,o=Math.sin(o*A)/L,l=l*u+m*o,c=c*u+v*o,h=h*u+y*o,x=x*u+f*o}else{l=l*u+m*o,c=c*u+v*o,h=h*u+y*o,x=x*u+f*o;let A=1/Math.sqrt(l*l+c*c+h*h+x*x);l*=A,c*=A,h*=A,x*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=x}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],x=r[a],m=r[a+1],v=r[a+2],y=r[a+3];return e[t]=o*y+h*x+l*v-c*m,e[t+1]=l*y+h*m+c*x-o*v,e[t+2]=c*y+h*v+o*m-l*x,e[t+3]=h*y-o*x-l*m-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),x=o(r/2),m=l(n/2),v=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=m*h*x+c*v*y,this._y=c*v*x-m*h*y,this._z=c*h*y+m*v*x,this._w=c*h*x-m*v*y;break;case"YXZ":this._x=m*h*x+c*v*y,this._y=c*v*x-m*h*y,this._z=c*h*y-m*v*x,this._w=c*h*x+m*v*y;break;case"ZXY":this._x=m*h*x-c*v*y,this._y=c*v*x+m*h*y,this._z=c*h*y+m*v*x,this._w=c*h*x-m*v*y;break;case"ZYX":this._x=m*h*x-c*v*y,this._y=c*v*x+m*h*y,this._z=c*h*y-m*v*x,this._w=c*h*x+m*v*y;break;case"YZX":this._x=m*h*x+c*v*y,this._y=c*v*x+m*h*y,this._z=c*h*y-m*v*x,this._w=c*h*x-m*v*y;break;case"XZY":this._x=m*h*x-c*v*y,this._y=c*v*x-m*h*y,this._z=c*h*y+m*v*x,this._w=c*h*x+m*v*y;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],x=t[10],m=n+o+x;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(h-l)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>x){let v=2*Math.sqrt(1+n-o-x);this._w=(h-l)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>x){let v=2*Math.sqrt(1+o-n-x);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(l+h)/v}else{let v=2*Math.sqrt(1+x-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(l+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),x=2*(r*n-a*t);return this.x=t+l*c+a*x-o*h,this.y=n+l*h+o*c-r*x,this.z=s+l*x+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var re=Uh,Fc=new re,Du=new Ci,Oh=class Oh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],x=n[7],m=n[2],v=n[5],y=n[8],f=s[0],d=s[3],u=s[6],A=s[1],L=s[4],C=s[7],E=s[2],R=s[5],p=s[8];return r[0]=a*f+o*A+l*E,r[3]=a*d+o*L+l*R,r[6]=a*u+o*C+l*p,r[1]=c*f+h*A+x*E,r[4]=c*d+h*L+x*R,r[7]=c*u+h*C+x*p,r[2]=m*f+v*A+y*E,r[5]=m*d+v*L+y*R,r[8]=m*u+v*C+y*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],x=h*a-o*c,m=o*l-h*r,v=c*r-a*l,y=t*x+n*m+s*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/y;return e[0]=x*f,e[1]=(s*c-h*n)*f,e[2]=(o*n-s*a)*f,e[3]=m*f,e[4]=(h*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=v*f,e[7]=(n*l-c*t)*f,e[8]=(a*t-n*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var ut=Oh,Uc=new ut,Fu=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}var Et=E0();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=sa("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R0=0,Pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oc(s[a].image)):r.push(Oc(s[a]))}else r=Oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var C0=0,Bc=new re,Tn=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Kt,a=li,o=Nn,l=on,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ys(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=yh;Tn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],x=l[8],m=l[1],v=l[5],y=l[9],f=l[2],d=l[6],u=l[10];if(Math.abs(h-m)<.01&&Math.abs(x-f)<.01&&Math.abs(y-d)<.01){if(Math.abs(h+m)<.1&&Math.abs(x+f)<.1&&Math.abs(y+d)<.1&&Math.abs(c+v+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(c+1)/2,C=(v+1)/2,E=(u+1)/2,R=(h+m)/4,p=(x+f)/4,w=(y+d)/4;return L>C&&L>E?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=R/n,r=p/n):C>E?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=R/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=w/r),this.set(n,s,r,t),this}let A=Math.sqrt((d-y)*(d-y)+(x-f)*(x-f)+(m-h)*(m-h));return Math.abs(A)<.001&&(A=1),this.x=(d-y)/A,this.y=(x-f)/A,this.z=(m-h)/A,this.w=Math.acos((c+v+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var ft=Bh,zo=class extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ol=class ol{constructor(e,t,n,s,r,a,o,l,c,h,x,m,v,y,f,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,x,m,v,y,f,d)}set(e,t,n,s,r,a,o,l,c,h,x,m,v,y,f,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=x,u[14]=m,u[3]=v,u[7]=y,u[11]=f,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ol().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),x=Math.sin(r);if(e.order==="XYZ"){let m=a*h,v=a*x,y=o*h,f=o*x;t[0]=l*h,t[4]=-l*x,t[8]=c,t[1]=v+y*c,t[5]=m-f*c,t[9]=-o*l,t[2]=f-m*c,t[6]=y+v*c,t[10]=a*l}else if(e.order==="YXZ"){let m=l*h,v=l*x,y=c*h,f=c*x;t[0]=m+f*o,t[4]=y*o-v,t[8]=a*c,t[1]=a*x,t[5]=a*h,t[9]=-o,t[2]=v*o-y,t[6]=f+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*h,v=l*x,y=c*h,f=c*x;t[0]=m-f*o,t[4]=-a*x,t[8]=y+v*o,t[1]=v+y*o,t[5]=a*h,t[9]=f-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*h,v=a*x,y=o*h,f=o*x;t[0]=l*h,t[4]=y*c-v,t[8]=m*c+f,t[1]=l*x,t[5]=f*c+m,t[9]=v*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,v=a*c,y=o*l,f=o*c;t[0]=l*h,t[4]=f-m*x,t[8]=y*x+v,t[1]=x,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=v*x+y,t[10]=m-f*x}else if(e.order==="XZY"){let m=a*l,v=a*c,y=o*l,f=o*c;t[0]=l*h,t[4]=-x,t[8]=c*h,t[1]=m*x+f,t[5]=a*h,t[9]=v*x-y,t[2]=y*x-v,t[6]=o*h,t[10]=f*x+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P0,e,I0)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ds.crossVectors(n,qn),ds.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ds.crossVectors(n,qn)),ds.normalize(),io.crossVectors(qn,ds),s[0]=ds.x,s[4]=io.x,s[8]=qn.x,s[1]=ds.y,s[5]=io.y,s[9]=qn.y,s[2]=ds.z,s[6]=io.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],x=n[5],m=n[9],v=n[13],y=n[2],f=n[6],d=n[10],u=n[14],A=n[3],L=n[7],C=n[11],E=n[15],R=s[0],p=s[4],w=s[8],F=s[12],b=s[1],T=s[5],g=s[9],M=s[13],S=s[2],D=s[6],z=s[10],V=s[14],J=s[3],X=s[7],Q=s[11],se=s[15];return r[0]=a*R+o*b+l*S+c*J,r[4]=a*p+o*T+l*D+c*X,r[8]=a*w+o*g+l*z+c*Q,r[12]=a*F+o*M+l*V+c*se,r[1]=h*R+x*b+m*S+v*J,r[5]=h*p+x*T+m*D+v*X,r[9]=h*w+x*g+m*z+v*Q,r[13]=h*F+x*M+m*V+v*se,r[2]=y*R+f*b+d*S+u*J,r[6]=y*p+f*T+d*D+u*X,r[10]=y*w+f*g+d*z+u*Q,r[14]=y*F+f*M+d*V+u*se,r[3]=A*R+L*b+C*S+E*J,r[7]=A*p+L*T+C*D+E*X,r[11]=A*w+L*g+C*z+E*Q,r[15]=A*F+L*M+C*V+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],x=e[6],m=e[10],v=e[14],y=e[3],f=e[7],d=e[11],u=e[15],A=l*v-c*m,L=o*v-c*x,C=o*m-l*x,E=a*v-c*h,R=a*m-l*h,p=a*x-o*h;return t*(f*A-d*L+u*C)-n*(y*A-d*E+u*R)+s*(y*L-f*E+u*p)-r*(y*C-f*R+d*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],x=e[9],m=e[10],v=e[11],y=e[12],f=e[13],d=e[14],u=e[15],A=t*o-n*a,L=t*l-s*a,C=t*c-r*a,E=n*l-s*o,R=n*c-r*o,p=s*c-r*l,w=h*f-x*y,F=h*d-m*y,b=h*u-v*y,T=x*d-m*f,g=x*u-v*f,M=m*u-v*d,S=A*M-L*g+C*T+E*b-R*F+p*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/S;return e[0]=(o*M-l*g+c*T)*D,e[1]=(s*g-n*M-r*T)*D,e[2]=(f*p-d*R+u*E)*D,e[3]=(m*R-x*p-v*E)*D,e[4]=(l*b-a*M-c*F)*D,e[5]=(t*M-s*b+r*F)*D,e[6]=(d*C-y*p-u*L)*D,e[7]=(h*p-m*C+v*L)*D,e[8]=(a*g-o*b+c*w)*D,e[9]=(n*b-t*g-r*w)*D,e[10]=(y*R-f*C+u*A)*D,e[11]=(x*C-h*R-v*A)*D,e[12]=(o*F-a*T-l*w)*D,e[13]=(t*T-n*F+s*w)*D,e[14]=(f*L-y*E-d*A)*D,e[15]=(h*E-x*L+m*A)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,x=o+o,m=r*c,v=r*h,y=r*x,f=a*h,d=a*x,u=o*x,A=l*c,L=l*h,C=l*x,E=n.x,R=n.y,p=n.z;return s[0]=(1-(f+u))*E,s[1]=(v+C)*E,s[2]=(y-L)*E,s[3]=0,s[4]=(v-C)*R,s[5]=(1-(m+u))*R,s[6]=(d+A)*R,s[7]=0,s[8]=(y+L)*p,s[9]=(d-A)*p,s[10]=(1-(m+f))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),l=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,x=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=x,vi.elements[9]*=x,vi.elements[10]*=x,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(t-e),x=2*r/(n-s),m=(t+e)/(t-e),v=(n+s)/(n-s),y,f;if(l)y=r/(a-r),f=a*r/(a-r);else if(o===ri)y=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===ia)y=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=x,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(t-e),x=2/(n-s),m=-(t+e)/(t-e),v=-(n+s)/(n-s),y,f;if(l)y=1/(a-r),f=a/(a-r);else if(o===ri)y=-2/(a-r),f=-(a+r)/(a-r);else if(o===ia)y=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=x,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=y,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ol.prototype.isMatrix4=!0;var Ft=ol,mr=new re,vi=new Ft,P0=new re(0,0,0),I0=new re(1,1,1),ds=new re,io=new re,qn=new re,Ou=new Ft,Bu=new Ci,_s=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],x=s[2],m=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-x,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,v),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L0=0,zu=new re,gr=new Ci,Gi=new Ft,so=new re,$r=new re,N0=new re,D0=new Ci,ku=new re(1,0,0),Gu=new re(0,1,0),Vu=new re(0,0,1),Hu={type:"added"},F0={type:"removed"},xr={type:"childadded",child:null},zc={type:"childremoved",child:null},Kn=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new re,t=new _s,n=new Ci,s=new re(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new ut}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt($r,so,this.up):Gi.lookAt(so,$r,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Gi),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),xr.child=e,this.dispatchEvent(xr),xr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let x=l[c];r(e.shapes,x)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),x=a(e.shapes),m=a(e.skeletons),v=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),x.length>0&&(n.shapes=x),m.length>0&&(n.skeletons=m),v.length>0&&(n.animations=v),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kn.DEFAULT_UP=new re(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zs=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let f of e.hand.values()){let d=t.getJointPose(f,n),u=this._getHandJoint(c,f);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],x=c.joints["thumb-tip"],m=h.position.distanceTo(x.position),v=.02,y=.005;c.inputState.pinching&&m>v+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=v-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},ro={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=A0(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Et.workingToColorSpace(wn.copy(this),e),Math.round(Pt(wn.r*255,0,255))*65536+Math.round(Pt(wn.g*255,0,255))*256+Math.round(Pt(wn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let x=a-o;switch(c=h<=.5?x/(a+o):x/(2-a-o),a){case n:l=(s-r)/x+(s<r?6:0);break;case s:l=(r-n)/x+2;break;case r:l=(n-s)/x+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Yn){Et.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(ro);let n=Dc(ps.h,ro.h,t),s=Dc(ps.s,ro.s,t),r=Dc(ps.l,ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Rt;Rt.NAMES=Hf;var $n=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new re,Vi=new re,Gc=new re,Hi=new re,vr=new re,_r=new re,Wu=new re,Vc=new re,Hc=new re,Wc=new re,qc=new ft,Xc=new ft,Yc=new ft,vs=class i{constructor(e=new re,t=new re,n=new re){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),Vi.subVectors(n,t),Gc.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(Vi),l=_i.dot(Gc),c=Vi.dot(Vi),h=Vi.dot(Gc),x=a*c-o*o;if(x===0)return r.set(0,0,0),null;let m=1/x,v=(c*l-o*h)*m,y=(a*h-o*l)*m;return r.set(1-v-y,y,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return qc.setScalar(0),Xc.setScalar(0),Yc.setScalar(0),qc.fromBufferAttribute(e,t),Xc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),Vi.subVectors(e,t),_i.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),_i.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),_r.subVectors(r,n),Vc.subVectors(e,n);let l=vr.dot(Vc),c=_r.dot(Vc);if(l<=0&&c<=0)return t.copy(n);Hc.subVectors(e,s);let h=vr.dot(Hc),x=_r.dot(Hc);if(h>=0&&x<=h)return t.copy(s);let m=l*x-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(vr,a);Wc.subVectors(e,r);let v=vr.dot(Wc),y=_r.dot(Wc);if(y>=0&&v<=y)return t.copy(r);let f=v*c-l*y;if(f<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(_r,o);let d=h*y-v*x;if(d<=0&&x-h>=0&&v-y>=0)return Wu.subVectors(r,s),o=(x-h)/(x-h+(v-y)),t.copy(s).addScaledVector(Wu,o);let u=1/(d+f+m);return a=f*u,o=m*u,t.copy(n).addScaledVector(vr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ys=class{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),oo.subVectors(this.max,Zr),yr.subVectors(e.a,Zr),Mr.subVectors(e.b,Zr),Sr.subVectors(e.c,Zr),ms.subVectors(Mr,yr),gs.subVectors(Sr,Mr),Fs.subVectors(yr,Sr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Fs.z,Fs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Fs.z,0,-Fs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Fs.y,Fs.x,0];return!Kc(t,yr,Mr,Sr,oo)||(t=[1,0,0,0,1,0,0,0,1],!Kc(t,yr,Mr,Sr,oo))?!1:(lo.crossVectors(ms,gs),t=[lo.x,lo.y,lo.z],Kc(t,yr,Mr,Sr,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new re,new re,new re,new re,new re,new re,new re,new re],yi=new re,ao=new ys,yr=new re,Mr=new re,Sr=new re,ms=new re,gs=new re,Fs=new re,Zr=new re,oo=new re,lo=new re,Us=new re;function Kc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new re,co=new pt,O0=0,Mt=class extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vf(e,this.array)}};var la=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ca=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vn=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},B0=new ys,Jr=new re,$c=new re,Ki=class{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add($c)),this.expandByPoint(Jr.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},z0=0,si=new Ft,Zc=new Kn,br=new re,Xn=new ys,Qr=new ys,yn=new re,en=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?ca:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Xn.min,Qr.min),Xn.expandByPoint(yn),yn.addVectors(Xn.max,Qr.max),Xn.expandByPoint(yn)):(Xn.expandByPoint(Qr.min),Xn.expandByPoint(Qr.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),yn.add(br)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new re,l[F]=new re;let h=new re,x=new re,m=new re,v=new pt,y=new pt,f=new pt,d=new re,u=new re;function A(F,b,T){c[F]=c[b]=c[T]=1,h.fromBufferAttribute(n,F),x.fromBufferAttribute(n,b),m.fromBufferAttribute(n,T),v.fromBufferAttribute(r,F),y.fromBufferAttribute(r,b),f.fromBufferAttribute(r,T),x.sub(h),m.sub(h),y.sub(v),f.sub(v);let g=1/(y.x*f.y-f.x*y.y);isFinite(g)&&(d.copy(x).multiplyScalar(f.y).addScaledVector(m,-y.y).multiplyScalar(g),u.copy(m).multiplyScalar(y.x).addScaledVector(x,-f.x).multiplyScalar(g),o[F].add(d),o[b].add(d),o[T].add(d),l[F].add(u),l[b].add(u),l[T].add(u))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let F=0,b=L.length;F<b;++F){let T=L[F],g=T.start,M=T.count;for(let S=g,D=g+M;S<D;S+=3)A(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let C=new re,E=new re,R=new re,p=new re;function w(F){R.fromBufferAttribute(s,F),p.copy(R);let b=o[F];C.copy(b),C.sub(R.multiplyScalar(R.dot(b))).normalize(),E.crossVectors(p,b);let g=E.dot(l[F])<0?-1:1;a.setXYZW(F,C.x,C.y,C.z,g)}for(let F=0,b=n.count;F<b;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,v=n.count;m<v;m++)n.setXYZ(m,0,0,0);let s=new re,r=new re,a=new re,o=new re,l=new re,c=new re,h=new re,x=new re;if(e)for(let m=0,v=e.count;m<v;m+=3){let y=e.getX(m+0),f=e.getX(m+1),d=e.getX(m+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,d),h.subVectors(a,r),x.subVectors(s,r),h.cross(x),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,v=t.count;m<v;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,r),x.subVectors(s,r),h.cross(x),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,x=o.normalized,m=new c.constructor(l.length*h),v=0,y=0;for(let f=0,d=l.length;f<d;f++){o.isInterleavedBufferAttribute?v=l[f]*o.data.stride+o.offset:v=l[f]*h;for(let u=0;u<h;u++)m[y++]=c[v++]}return new Mt(m,h,x)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,x=c.length;h<x;h++){let m=c[h],v=e(m,n);l.push(v)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let x=0,m=c.length;x<m;x++){let v=c[x];h.push(v.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],x=r[c];for(let m=0,v=x.length;m<v;m++)h.push(x[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let x=a[c];this.addGroup(x.start,x.count,x.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=Ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new re,ai=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vf(e,this.data.array)}},Jc=new re,k0=new re,G0=new ut,Mi=class{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jc.subVectors(n,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||G0.getNormalMatrix(e),s=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},V0=0,Ms=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Fr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=_a,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new re,Qc=new re,ho=new re,uo=new re,ha=class{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Qc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=uo.dot(this.direction),l=-uo.dot(ho),c=uo.lengthSq(),h=Math.abs(1-a*a),x,m,v,y;if(h>0)if(x=a*l-o,m=a*o-l,y=r*h,x>=0)if(m>=-y)if(m<=y){let f=1/h;x*=f,m*=f,v=x*(x+a*m+2*o)+m*(a*x+m+2*l)+c}else m=r,x=Math.max(0,-(a*m+o)),v=-x*x+m*(m+2*l)+c;else m=-r,x=Math.max(0,-(a*m+o)),v=-x*x+m*(m+2*l)+c;else m<=-y?(x=Math.max(0,-(-a*r+o)),m=x>0?-r:Math.min(Math.max(-r,-l),r),v=-x*x+m*(m+2*l)+c):m<=y?(x=0,m=Math.min(Math.max(-r,-l),r),v=m*(m+2*l)+c):(x=Math.max(0,-(a*r+o)),m=x>0?r:Math.min(Math.max(-r,-l),r),v=-x*x+m*(m+2*l)+c);else m=a>0?-r:r,x=Math.max(0,-(a*m+o)),v=-x*x+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(Qc).addScaledVector(ho,m),v}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,x=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(o=(e.min.z-m.z)*x,l=(e.max.z-m.z)*x):(o=(e.max.z-m.z)*x,l=(e.min.z-m.z)*x),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,x=e.x-a.x,m=e.y-a.y,v=e.z-a.z,y=t.x-a.x,f=t.y-a.y,d=t.z-a.z,u=n.x-a.x,A=n.y-a.y,L=n.z-a.z,C=Math.abs(l),E=Math.abs(c),R=Math.abs(h),p,w,F,b,T,g,M,S,D,z,V,J;if(C>=E&&C>=R?(F=l,g=x,D=y,J=u,l>=0?(p=c,w=h,b=m,T=v,M=f,S=d,z=A,V=L):(p=h,w=c,b=v,T=m,M=d,S=f,z=L,V=A)):E>=R?(F=c,g=m,D=f,J=A,c>=0?(p=h,w=l,b=v,T=x,M=d,S=y,z=L,V=u):(p=l,w=h,b=x,T=v,M=y,S=d,z=u,V=L)):(F=h,g=v,D=d,J=L,h>=0?(p=l,w=c,b=x,T=m,M=y,S=f,z=u,V=A):(p=c,w=l,b=m,T=x,M=f,S=y,z=A,V=u)),F===0)return null;let X=p/F,Q=w/F,se=1/F,fe=b-X*g,ee=T-Q*g,$=M-X*D,le=S-Q*D,ye=z-X*J,Ae=V-Q*J,be=ye*le-Ae*$,_e=fe*Ae-ee*ye,Qe=$*ee-le*fe;if(s){if(be<0||_e<0||Qe<0)return null}else if((be<0||_e<0||Qe<0)&&(be>0||_e>0||Qe>0))return null;let Ce=be+_e+Qe;if(Ce===0)return null;let tt=se*(be*g+_e*D+Qe*J);return(Ce>0?tt<0:tt>0)?null:this.at(tt/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Go=class extends Ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xu=new Ft,Os=new ha,fo=new Ki,Yu=new re,po=new re,mo=new re,go=new re,jc=new re,xo=new re,Ku=new re,vo=new re,an=class extends Kn{constructor(e=new en,t=new Go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],x=r[l];h!==0&&(jc.fromBufferAttribute(x,e),a?xo.addScaledVector(jc,h):xo.addScaledVector(jc.sub(t),h))}t.add(xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(fo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(fo,Yu)===null||Os.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,x=r.attributes.normal,m=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,f=m.length;y<f;y++){let d=m[y],u=a[d.materialIndex],A=Math.max(d.start,v.start),L=Math.min(o.count,Math.min(d.start+d.count,v.start+v.count));for(let C=A,E=L;C<E;C+=3){let R=o.getX(C),p=o.getX(C+1),w=o.getX(C+2);s=_o(this,u,e,n,c,h,x,R,p,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,v.start),f=Math.min(o.count,v.start+v.count);for(let d=y,u=f;d<u;d+=3){let A=o.getX(d),L=o.getX(d+1),C=o.getX(d+2);s=_o(this,a,e,n,c,h,x,A,L,C),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,f=m.length;y<f;y++){let d=m[y],u=a[d.materialIndex],A=Math.max(d.start,v.start),L=Math.min(l.count,Math.min(d.start+d.count,v.start+v.count));for(let C=A,E=L;C<E;C+=3){let R=C,p=C+1,w=C+2;s=_o(this,u,e,n,c,h,x,R,p,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,v.start),f=Math.min(l.count,v.start+v.count);for(let d=y,u=f;d<u;d+=3){let A=d,L=d+1,C=d+2;s=_o(this,a,e,n,c,h,x,A,L,C),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function H0(i,e,t,n,s,r,a,o){let l;if(e.side===Ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===As,o),l===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:i}}function _o(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,po),i.getVertexPosition(l,mo),i.getVertexPosition(c,go);let h=H0(i,e,t,n,po,mo,go,Ku);if(h){let x=new re;vs.getBarycoord(Ku,po,mo,go,x),s&&(h.uv=vs.getInterpolatedAttribute(s,o,l,c,x,new pt)),r&&(h.uv1=vs.getInterpolatedAttribute(r,o,l,c,x,new pt)),a&&(h.normal=vs.getInterpolatedAttribute(a,o,l,c,x,new re),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new re,materialIndex:0};vs.getNormal(po,mo,go,m.normal),h.face=m,h.barycoord=x}return h}var oi=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=rn,h=rn,x,m){super(null,a,o,l,c,h,s,r,x,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Bs=new Ki,W0=new pt(.5,.5),yo=new re,Vs=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],x=r[5],m=r[6],v=r[7],y=r[8],f=r[9],d=r[10],u=r[11],A=r[12],L=r[13],C=r[14],E=r[15];if(s[0].setComponents(c-a,v-h,u-y,E-A).normalize(),s[1].setComponents(c+a,v+h,u+y,E+A).normalize(),s[2].setComponents(c+o,v+x,u+f,E+L).normalize(),s[3].setComponents(c-o,v-x,u-f,E-L).normalize(),n)s[4].setComponents(l,m,d,C).normalize(),s[5].setComponents(c-l,v-m,u-d,E-C).normalize();else if(s[4].setComponents(c-l,v-m,u-d,E-C).normalize(),t===ri)s[5].setComponents(c+l,v+m,u+d,E+C).normalize();else if(t===ia)s[5].setComponents(l,m,d,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=W0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new Ft,Vo=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ho=class extends Ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new re,qo=new re,Zu=new Ft,jr=new ha,Mo=new Ki,eh=new re,Ju=new re,Xo=class extends Kn{constructor(e=new en,t=new Ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wo.fromBufferAttribute(t,s-1),qo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(qo);e.setAttribute("lineDistance",new Vn(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;Zu.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Zu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let v=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let f=v,d=y-1;f<d;f+=c){let u=h.getX(f),A=h.getX(f+1),L=So(this,e,jr,l,u,A,f);L&&t.push(L)}if(this.isLineLoop){let f=h.getX(y-1),d=h.getX(v),u=So(this,e,jr,l,f,d,y-1);u&&t.push(u)}}else{let v=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let f=v,d=y-1;f<d;f+=c){let u=So(this,e,jr,l,f,f+1,f);u&&t.push(u)}if(this.isLineLoop){let f=So(this,e,jr,l,y-1,v,y-1);f&&t.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function So(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),qo.fromBufferAttribute(o,r),t.distanceSqToSegment(Wo,qo,eh,Ju)>n)return;eh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eh);if(!(c<e.near||c>e.far))return{distance:c,point:Ju.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qu=new re,ju=new re,ua=class extends Xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qu.fromBufferAttribute(t,s),ju.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qu.distanceTo(ju);e.setAttribute("lineDistance",new Vn(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fa=class extends Tn{constructor(e=[],t=qs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Zn=class extends Tn{constructor(e,t,n=Si,s,r,a,o=rn,l=rn,c,h=Yi,x=1){if(h!==Yi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:x};super(m,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends Zn{constructor(e,t=Si,n=qs,s,r,a=rn,o=rn,l,c=Yi){let h={width:e,height:e,depth:1},x=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lr=class i extends en{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],x=[],m=0,v=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(h,3)),this.setAttribute("uv",new Vn(x,2));function y(f,d,u,A,L,C,E,R,p,w,F){let b=C/p,T=E/w,g=C/2,M=E/2,S=R/2,D=p+1,z=w+1,V=0,J=0,X=new re;for(let Q=0;Q<z;Q++){let se=Q*T-M;for(let fe=0;fe<D;fe++){let ee=fe*b-g;X[f]=ee*A,X[d]=se*L,X[u]=S,c.push(X.x,X.y,X.z),X[f]=0,X[d]=0,X[u]=R>0?1:-1,h.push(X.x,X.y,X.z),x.push(fe/p),x.push(1-Q/w),V+=1}}for(let Q=0;Q<w;Q++)for(let se=0;se<p;se++){let fe=m+se+D*Q,ee=m+se+D*(Q+1),$=m+(se+1)+D*(Q+1),le=m+(se+1)+D*Q;l.push(fe,ee,le),l.push(ee,$,le),J+=6}o.addGroup(v,J,F),v+=J,m+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ma=class i extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,x=e/o,m=t/l,v=[],y=[],f=[],d=[];for(let u=0;u<h;u++){let A=u*m-a;for(let L=0;L<c;L++){let C=L*x-r;y.push(C,-A,0),f.push(0,0,1),d.push(L/o),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let A=0;A<o;A++){let L=A+c*u,C=A+c*(u+1),E=A+1+c*(u+1),R=A+1+c*u;v.push(L,C,R),v.push(C,E,R)}this.setIndex(v),this.setAttribute("position",new Vn(y,3)),this.setAttribute("normal",new Vn(f,3)),this.setAttribute("uv",new Vn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ef(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Ks(i[t]);for(let s in n)e[s]=n[s]}return e}function ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var Wf={clone:Ks,merge:An},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new re().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jn=class extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yo=class extends Ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=e,o=2*t-n;break;case sh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=e,l=2*n-t;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,x=this._offsetNext,m=this._weightPrev,v=this._weightNext,y=(n-t)/(s-t),f=y*y,d=f*y,u=-m*d+2*m*f-m*y,A=(1+m)*d+(-1.5-2*m)*f+(-.5+m)*y+1,L=(-1-v)*d+(1.5+v)*f+.5*y,C=v*d-v*f;for(let E=0;E!==o;++E)r[E]=u*a[h+E]+A*a[c+E]+L*a[l+E]+C*a[x+E];return r}},Zo=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),x=1-h;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*h;return r}},Jo=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends bs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,x=this.outTangents;if(!h||!x){let y=(n-t)/(s-t),f=1-y;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*y;return r}let m=o*2,v=e-1;for(let y=0;y!==o;++y){let f=a[c+y],d=a[l+y],u=v*m+y*2,A=x[u],L=x[u+1],C=e*m+y*2,E=h[C],R=h[C+1],p=$0(n,t,A,E,s);r[y]=qf(p,f,L,R,d)}return r}};function qf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function K0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=qf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=K0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),bo(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break;case th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;bo(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;bo(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ht("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&T0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let x=o*n,m=x-n,v=x+n;for(let y=0;y!==n;++y){let f=t[x+y];if(f!==t[m+y]||f!==t[v+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let x=o*n,m=a*n;for(let v=0;v!==n;++v)t[m+v]=t[x+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Uo;var ws=class extends Qn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ta;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="color";var el=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="number";var tl=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Qn{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=ta;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,x){return c.push(h,x),this},this.removeHandler=function(h){let x=c.indexOf(h);return x!==-1&&c.splice(x,2),this},this.getHandler=function(h){for(let x=0,m=c.length;x<m;x+=2){let v=c[x],y=c[x+1];if(v.global&&(v.lastIndex=0),v.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new il,sl=class{constructor(e){this.manager=e!==void 0?e:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=new re,To=new Ci,Ai=new re,xa=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,To,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wo,To,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new re,sf=new pt,rf=new pt,Sn=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,sf,rf),t.subVectors(rf,sf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rl=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $i=class extends en{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Tr=-90,Ar=1,Nr=class extends Kn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Tr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Tr,Ar,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Tr,Ar,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Tr,Ar,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Tr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Tr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,x=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let f=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=f,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(x,m,v),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},al=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",Z0=new RegExp("["+Lh+"]","g"),Nh="[^"+Lh+"]",J0="[^"+Lh.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Nh),j0=/(WCOD+)?/.source.replace("WCOD",J0),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),nm=new RegExp("^"+Q0+j0+em+tm+"$"),im=["material","materials","bones","map"],rh=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=rh;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var zh=class zh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zh.prototype.isMatrix2=!0;var ah=zh;function Dh(i,e,t,n){let s=sm(n);switch(t){case Th:return i*e;case Dn:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case wi:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case Ah:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case bl:case wl:case Al:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Ta:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(i){switch(i){case on:case Mh:return{byteLength:1,components:1};case Es:case Sh:case bi:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Si:case dl:case jn:return{byteLength:4,components:1};case bh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function am(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,x=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let v;if(c instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=i.SHORT;else if(c instanceof Uint32Array)v=i.UNSIGNED_INT;else if(c instanceof Int32Array)v=i.INT;else if(c instanceof Int8Array)v=i.BYTE;else if(c instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:x}}function n(o,l,c){let h=l.array,x=l.updateRanges;if(i.bindBuffer(c,o),x.length===0)i.bufferSubData(c,0,h);else{x.sort((v,y)=>v.start-y.start);let m=0;for(let v=1;v<x.length;v++){let y=x[m],f=x[v];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++m,x[m]=f)}x.length=m+1;for(let v=0,y=x.length;v<y;v++){let f=x[v];i.bufferSubData(c,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,E1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,N1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:vm,bsdfs:_m,iridescence_fragment:ym,bumpmap_pars_fragment:Mm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Em,color_pars_vertex:Rm,color_vertex:Cm,common:Pm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Lm,displacementmap_vertex:Nm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Fm,colorspace_fragment:Um,colorspace_pars_fragment:Om,envmap_fragment:Bm,envmap_common_pars_fragment:zm,envmap_pars_fragment:km,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Hm,fog_pars_vertex:Wm,fog_fragment:qm,fog_pars_fragment:Xm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Km,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Zm,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:fg,map_fragment:dg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:vg,morphinstance_vertex:_g,morphcolor_vertex:yg,morphnormal_vertex:Mg,morphtarget_pars_vertex:Sg,morphtarget_vertex:bg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Eg,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Ng,opaque_fragment:Dg,packing:Fg,premultiplied_alpha_fragment:Ug,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:zg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Wg,shadowmask_pars_fragment:qg,skinbase_vertex:Xg,skinning_pars_vertex:Yg,skinning_vertex:Kg,skinnormal_vertex:$g,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:jg,transmission_fragment:e1,transmission_pars_fragment:t1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:a1,background_frag:o1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distance_vert:p1,distance_frag:m1,equirect_vert:g1,equirect_frag:x1,linedashed_vert:v1,linedashed_frag:_1,meshbasic_vert:y1,meshbasic_frag:M1,meshlambert_vert:S1,meshlambert_frag:b1,meshmatcap_vert:w1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:E1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:P1,meshphysical_frag:I1,meshtoon_vert:L1,meshtoon_frag:N1,points_vert:D1,points_frag:F1,shadow_vert:U1,shadow_frag:O1,sprite_vert:B1,sprite_frag:z1},Ve={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Di={basic:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:An([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:An([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:An([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:An([Ve.points,Ve.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:An([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:An([Ve.common,Ve.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:An([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:An([Ve.sprite,Ve.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:An([Ve.common,Ve.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:An([Ve.lights,Ve.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Di.physical={uniforms:An([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Zl={r:0,b:0,g:0},k1=new Ft,md=new ut;md.set(-1,0,0,0,1,0,0,0,1);function G1(i,e,t,n,s,r){let a=new Rt(0),o=s===!0?0:1,l,c,h=null,x=0,m=null;function v(A){let L=A.isScene===!0?A.background:null;if(L&&L.isTexture){let C=A.backgroundBlurriness>0;L=e.get(L,C)}return L}function y(A){let L=!1,C=v(A);C===null?d(a,o):C&&C.isColor&&(d(C,1),L=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(A,L){let C=v(L);C&&C.isCubeTexture?(c===void 0&&(c=new an(new Lr(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Ks(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,R,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=C,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(L.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=Et.getTransfer(C.colorSpace)!==Ut,(h!==C||x!==C.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,x=C.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new an(new ma(2,2),new Ii({name:"BackgroundMaterial",uniforms:Ks(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Et.getTransfer(C.colorSpace)!==Ut,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||x!==C.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=C,x=C.version,m=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function d(A,L){A.getRGB(Zl,Ih(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,L,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,L=1){a.set(A),o=L,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,d(a,o)},render:y,addToRenderList:f,dispose:u}}function V1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(T,g,M,S,D){let z=!1,V=x(T,S,M,g);r!==V&&(r=V,c(r.object)),z=v(T,S,M,D),z&&y(T,S,M,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,C(T,g,M,S),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function x(T,g,M,S){let D=S.wireframe===!0,z=n[g.id];z===void 0&&(z={},n[g.id]=z);let V=T.isInstancedMesh===!0?T.id:0,J=z[V];J===void 0&&(J={},z[V]=J);let X=J[M.id];X===void 0&&(X={},J[M.id]=X);let Q=X[D];return Q===void 0&&(Q=m(l()),X[D]=Q),Q}function m(T){let g=[],M=[],S=[];for(let D=0;D<t;D++)g[D]=0,M[D]=0,S[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:M,attributeDivisors:S,object:T,attributes:{},index:null}}function v(T,g,M,S){let D=r.attributes,z=g.attributes,V=0,J=M.getAttributes();for(let X in J)if(J[X].location>=0){let se=D[X],fe=z[X];if(fe===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor)),se===void 0||se.attribute!==fe||fe&&se.data!==fe.data)return!0;V++}return r.attributesNum!==V||r.index!==S}function y(T,g,M,S){let D={},z=g.attributes,V=0,J=M.getAttributes();for(let X in J)if(J[X].location>=0){let se=z[X];se===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(se=T.instanceColor));let fe={};fe.attribute=se,se&&se.data&&(fe.data=se.data),D[X]=fe,V++}r.attributes=D,r.attributesNum=V,r.index=S}function f(){let T=r.newAttributes;for(let g=0,M=T.length;g<M;g++)T[g]=0}function d(T){u(T,0)}function u(T,g){let M=r.newAttributes,S=r.enabledAttributes,D=r.attributeDivisors;M[T]=1,S[T]===0&&(i.enableVertexAttribArray(T),S[T]=1),D[T]!==g&&(i.vertexAttribDivisor(T,g),D[T]=g)}function A(){let T=r.newAttributes,g=r.enabledAttributes;for(let M=0,S=g.length;M<S;M++)g[M]!==T[M]&&(i.disableVertexAttribArray(M),g[M]=0)}function L(T,g,M,S,D,z,V){V===!0?i.vertexAttribIPointer(T,g,M,D,z):i.vertexAttribPointer(T,g,M,S,D,z)}function C(T,g,M,S){f();let D=S.attributes,z=M.getAttributes(),V=g.defaultAttributeValues;for(let J in z){let X=z[J];if(X.location>=0){let Q=D[J];if(Q===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){let se=Q.normalized,fe=Q.itemSize,ee=e.get(Q);if(ee===void 0)continue;let $=ee.buffer,le=ee.type,ye=ee.bytesPerElement,Ae=le===i.INT||le===i.UNSIGNED_INT||Q.gpuType===dl;if(Q.isInterleavedBufferAttribute){let be=Q.data,_e=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Qe=Q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ce=0;Ce<X.locationSize;Ce++)u(X.location+Ce,be.meshPerAttribute);T.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)d(X.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ce=0;Ce<X.locationSize;Ce++)L(X.location+Ce,fe/X.locationSize,le,se,_e*ye,(Qe+fe/X.locationSize*Ce)*ye,Ae)}else{if(Q.isInstancedBufferAttribute){for(let be=0;be<X.locationSize;be++)u(X.location+be,Q.meshPerAttribute);T.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<X.locationSize;be++)d(X.location+be);i.bindBuffer(i.ARRAY_BUFFER,$);for(let be=0;be<X.locationSize;be++)L(X.location+be,fe/X.locationSize,le,se,fe*ye,fe/X.locationSize*be*ye,Ae)}}else if(V!==void 0){let se=V[J];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(X.location,se);break;case 3:i.vertexAttrib3fv(X.location,se);break;case 4:i.vertexAttrib4fv(X.location,se);break;default:i.vertexAttrib1fv(X.location,se)}}}}A()}function E(){F();for(let T in n){let g=n[T];for(let M in g){let S=g[M];for(let D in S){let z=S[D];for(let V in z)h(z[V].object),delete z[V];delete S[D]}}delete n[T]}}function R(T){if(n[T.id]===void 0)return;let g=n[T.id];for(let M in g){let S=g[M];for(let D in S){let z=S[D];for(let V in z)h(z[V].object),delete z[V];delete S[D]}}delete n[T.id]}function p(T){for(let g in n){let M=n[g];for(let S in M){let D=M[S];if(D[T.id]===void 0)continue;let z=D[T.id];for(let V in z)h(z[V].object),delete z[V];delete D[T.id]}}}function w(T){for(let g in n){let M=n[g],S=T.isInstancedMesh===!0?T.id:0,D=M[S];if(D!==void 0){for(let z in D){let V=D[z];for(let J in V)h(V[J].object),delete V[J];delete D[z]}delete M[S],Object.keys(M).length===0&&delete n[g]}}}function F(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:f,enableAttribute:d,disableUnusedAttributes:A}}function H1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let v=0;v<h;v++)m+=c[v];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Nn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==on&&p!==jn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:v,maxVertexTextures:y,maxTextureSize:f,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:A,maxVaryings:L,maxFragmentUniforms:C,maxSamples:E,samples:R}}function q1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mi,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(x,m){let v=x.length!==0||m||n!==0||s;return s=m,n=x.length,v},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,m){t=h(x,m,0)},this.setState=function(x,m,v){let y=x.clippingPlanes,f=x.clipIntersection,d=x.clipShadows,u=i.get(x);if(!s||y===null||y.length===0||r&&!d)r?h(null):c();else{let A=r?0:n,L=A*4,C=u.clippingState||null;l.value=C,C=h(y,m,L,v);for(let E=0;E!==L;++E)C[E]=t[E];u.clippingState=C,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(x,m,v,y){let f=x!==null?x.length:0,d=null;if(f!==0){if(d=l.value,y!==!0||d===null){let u=v+f*4,A=m.matrixWorldInverse;o.getNormalMatrix(A),(d===null||d.length<u)&&(d=new Float32Array(u));for(let L=0,C=v;L!==f;++L,C+=4)a.copy(x[L]).applyMatrix4(A,o),a.normal.toArray(d,C),d[C+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,d}}var Pa=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lr(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Hs});r.uniforms.tEquirect.value=t;let a=new an(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=Kt),new Nr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yf=256,X1=3,Y1=20,gd=256,xd=16,K1=3,$1=new re,Z1=new Rt,Ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new an(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let x=l.autoClear,m=l.autoClearColor,v=l.autoClearDepth,y=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(Z1));let d=new Nr(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=x,l.autoClearColor=m,l.autoClearDepth=v,l.autoClearStencil=y,e.background=f,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yf,kf(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Ur?this._setSize(e.image.length===0?Yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kf(e,!1,!1),n=Math.log2(e)-X1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J1(),this._integrationMaterial=Q1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-K1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Kf(i,e,t){return new Pa(i,{minFilter:li,generateMipmaps:e,type:bi,colorSpace:Gs,depthBuffer:t})}function Ia(i,e,t){return new Ii({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Ln,blending:Hs,depthTest:!1,depthWrite:!1})}function J1(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function Q1(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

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
	`)}function j1(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y1}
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
	`)}function $f(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ex(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,v=!1){return m==null?null:v?a(m):r(m)}function r(m){if(m&&m.isTexture){let v=m.mapping;if(v===hl||v===ul)if(e.has(m)){let y=e.get(m).texture;return o(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let f=new Pa(y.height);return f.fromEquirectangularTexture(i,m),e.set(m,f),m.addEventListener("dispose",c),o(f.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let v=m.mapping,y=v===hl||v===ul,f=v===qs||v===Ur;if(y||f){let d=t.get(m),u=d!==void 0?d.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==u)return n===null&&(n=new Ql(i)),d=y?n.fromEquirectangular(m,d):n.fromCubemap(m,d),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),d.texture;if(d!==void 0)return d.texture;{let A=m.image;return y&&A&&A.height>0||f&&A&&l(A)?(n===null&&(n=new Ql(i)),d=y?n.fromEquirectangular(m):n.fromCubemap(m),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),m.addEventListener("dispose",h),d.texture):null}}}return m}function o(m,v){return v===hl?m.mapping=qs:v===ul&&(m.mapping=Ur),m}function l(m){let v=0,y=6;for(let f=0;f<y;f++)m[f]!==void 0&&v++;return v===y}function c(m){let v=m.target;v.removeEventListener("dispose",c);let y=e.get(v);y!==void 0&&(e.delete(v),y.dispose())}function h(m){let v=m.target;v.removeEventListener("dispose",h);let y=t.get(v);y!==void 0&&(t.delete(v),y.dispose())}function x(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function tx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ea("WebGLRenderer: "+n+" extension not supported."),s}}}function nx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let d in y.attributes)e.remove(y.attributes[d]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let f=r.get(y);f&&(e.remove(f),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function h(y){let f=y.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function x(y){let f=y.index,d=y.attributes.position,u=0;if(d===void 0)return;let A=f!==null?f.array.length:d.array.length/3-1,L=d.count>=65535?ca:la,C=new L(Math.ceil(A/3)*6,1),E=C.array;if(f!==null){let p=f.array;u=f.version;for(let w=0,F=0;w<A;w+=3){let b=p[w+0],T=p[w+1],g=p[w+2];E[F++]=b,E[F++]=T,E[F++]=T,E[F++]=g,E[F++]=g,E[F++]=b}}else{u=d.version;for(let p=0,w=0;p<A;p+=3){let F=p+0,b=p+1,T=p+2;E[w++]=F,E[w++]=b,E[w++]=b,E[w++]=T,E[w++]=T,E[w++]=F}}C.version=u;let R=r.get(y);R&&e.remove(R),r.set(y,C)}function m(y){let f=r.get(y);if(f){let d=y.index;d!==null&&f.version<d.version&&x(y)}else x(y);return r.get(y)}function v(){for(let y in s){let f=s[y].deref();f!==void 0&&l(f)}}return{get:c,update:h,getWireframeAttribute:m,dispose:v}}function ix(i,e,t){let n;function s(x){n=x}let r,a;function o(x){r=x.type,a=x.bytesPerElement}function l(x,m){i.drawElements(n,m,r,x*a),t.update(m,n,1)}function c(x,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,x*a,v),t.update(m,n,v))}function h(x,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,x,0,v);let f=0;for(let d=0;d<v;d++)f+=m[d];t.update(f,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rx(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,x=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==x){let F=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",F)};m!==void 0&&m.texture.dispose();let v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],L=0;v===!0&&(L=1),y===!0&&(L=2),f===!0&&(L=3);let C=o.attributes.position.count*L,E=1;C>e.maxTextureSize&&(E=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let R=new Float32Array(C*E*4*x),p=new aa(R,C,E,x);p.type=jn,p.needsUpdate=!0;let w=L*4;for(let b=0;b<x;b++){let T=d[b],g=u[b],M=A[b],S=C*E*4*b;for(let D=0;D<T.count;D++){let z=D*w;v===!0&&(s.fromBufferAttribute(T,D),R[S+z+0]=s.x,R[S+z+1]=s.y,R[S+z+2]=s.z,R[S+z+3]=0),y===!0&&(s.fromBufferAttribute(g,D),R[S+z+4]=s.x,R[S+z+5]=s.y,R[S+z+6]=s.z,R[S+z+7]=0),f===!0&&(s.fromBufferAttribute(M,D),R[S+z+8]=s.x,R[S+z+9]=s.y,R[S+z+10]=s.z,R[S+z+11]=M.itemSize===4?s.w:1)}}m={count:x,texture:p,size:new pt(C,E)},n.set(o,m),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let f=0;f<c.length;f++)v+=c[f];let y=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function ax(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,x=c.geometry,m=e.get(c,x);if(r.get(m)!==h&&(e.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let v=c.skeleton;r.get(v)!==h&&(v.update(),r.set(v,h))}return m}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ox={[dh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function lx(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new en;h.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vn([0,2,0,0,2,0],2));let x=new Jn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new an(h,x),v=new rl(-1,1,1,-1,0,1),y=null,f=null,d=!1,u,A=null,L=[],C=!1;this.setSize=function(E,R){a.setSize(E,R),o!==null&&o.setSize(E,R),l!==null&&l.setSize(E,R);for(let p=0;p<L.length;p++){let w=L[p];w.setSize&&w.setSize(E,R)}},this.setEffects=function(E){L=E,C=L.length>0&&L[0].isRenderPass===!0;let R=a.width,p=a.height;L.length>0&&o===null&&(o=new hn(R,p,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new hn(R,p,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&L.some(F=>F.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Zn(R,p),r===!0&&(c.format=Zi,c.type=Xs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let F=0;F<L.length;F++){let b=L[F];b.setSize&&b.setSize(R,p),w&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(E,R){if(d||E.toneMapping===Li&&L.length===0)return!1;if(A=R,R!==null){let p=R.width,w=R.height;(a.width!==p||a.height!==w)&&this.setSize(p,w)}return C===!1&&E.setRenderTarget(a),u=E.toneMapping,E.toneMapping=Li,!0},this.hasRenderPass=function(){return C},this.end=function(E,R){E.toneMapping=u,d=!0;let p=a,w=o;for(let F=0;F<L.length;F++){let b=L[F];b.enabled!==!1&&(b.render(E,w,p,R),b.needsSwap!==!1&&(p=w,w=w===o?l:o))}if(y!==E.outputColorSpace||f!==E.toneMapping){y=E.outputColorSpace,f=E.toneMapping,x.defines={},Et.getTransfer(y)===Ut&&(x.defines.SRGB_TRANSFER="");let F=ox[f];F&&(x.defines[F]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=p.texture,E.setRenderTarget(A),E.render(m,v),A=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),x.dispose()}}var vd=new Tn,_d=new Zn(1,1),yd=new da(1),Md=new aa,Sd=new ko,bd=new fa,Jf=[],Qf=[],jf=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Qf[e];t===void 0&&(t=new Int32Array(e),Qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),_n(t,n)}}function px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),_n(t,n)}}function mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),_n(t,n)}}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=Ch,i.needsUpdate=!0),i}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(_d):r=vd,t.setTexture2D(e||r,s)}function Tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sd,s)}function Ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(yd):r=bd,t.setTextureCube(e||r,s)}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Md,s)}function Rx(i){switch(i){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return vx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return Mx;case 36295:return Sx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Ex}}function Cx(i,e){i.uniform1fv(this.addr,e)}function Px(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ix(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function Lx(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Nx(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dx(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fx(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ux(i,e){i.uniform1iv(this.addr,e)}function Ox(i,e){i.uniform2iv(this.addr,e)}function Bx(i,e){i.uniform3iv(this.addr,e)}function zx(i,e){i.uniform4iv(this.addr,e)}function kx(i,e){i.uniform1uiv(this.addr,e)}function Gx(i,e){i.uniform2uiv(this.addr,e)}function Vx(i,e){i.uniform3uiv(this.addr,e)}function Hx(i,e){i.uniform4uiv(this.addr,e)}function Wx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(_d):a=vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sd,r[a])}function Xx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(yd):a=bd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Yx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Md,r[a])}function Kx(i){switch(i){case 5126:return Cx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Nx;case 35675:return Dx;case 35676:return Fx;case 5124:case 35670:return Ux;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return kx;case 36294:return Gx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return Yx}}var Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function $x(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nd(t,c===void 0?new Vh(o,i,e):new Hh(o,i,e));break}else{let x=t.map[o];x===void 0&&(x=new Wh(o),nd(t,x)),t=x}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$x(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zx=37297,Jx=0;function Qx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sd=new ut;function jx(i){Et._getMatrix(sd,Et.workingColorSpace,i);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qx(i.getShaderSource(e),o)}else return r}function ev(i,e){let t=jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[dh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[_h]:"Neutral",[xh]:"Custom"};function nv(i,e){let t=tv[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new re;function iv(){Et.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function rv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function av(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ca(i){return i!==""}function ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(ov,lv)}function lv(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qh(t)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(cv,hv)}function hv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var uv={[va]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function fv(i){return uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dv={[Ur]:"ENVMAP_MODE_REFRACTION"};function pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mv[i.combine]||"ENVMAP_BLENDING_NONE"}function xv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=fv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pv(t),x=gv(t),m=sv(t),v=rv(r),y=s.createProgram(),f,d,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ca).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ca).join(`
`),d.length>0&&(d+=`
`)):(f=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),d=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?_t.tonemapping_pars_fragment:"",t.toneMapping!==Li?nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),a=qh(a),a=ad(a,t),a=od(a,t),o=qh(o),o=ad(o,t),o=od(o,t),a=ld(a),o=ld(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===ci?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ci?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=u+f+a,L=u+d+o,C=id(s,s.VERTEX_SHADER,A),E=id(s,s.FRAGMENT_SHADER,L);s.attachShader(y,C),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(b){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(y)||"",g=s.getShaderInfoLog(C)||"",M=s.getShaderInfoLog(E)||"",S=T.trim(),D=g.trim(),z=M.trim(),V=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,E);else{let X=rd(s,C,"vertex"),Q=rd(s,E,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+S+`
`+X+`
`+Q)}else S!==""?rt("WebGLProgram: Program Info Log:",S):(D===""||z==="")&&(J=!1);J&&(b.diagnostics={runnable:V,programLog:S,vertexShader:{log:D,prefix:f},fragmentShader:{log:z,prefix:d}})}s.deleteShader(C),s.deleteShader(E),p=new Br(s,y),w=av(s,y)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(y,Zx)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=E,this}var vv=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yh(e),t.set(e,n)),n}},Yh=class{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}};function _v(i){return i===wi||i===Ta||i===Aa}function yv(i,e,t,n,s,r){let a=new oa,o=new Xh,l=new Set,c=[],h=new Map,x=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return l.add(p),p===0?"uv":`uv${p}`}function y(p,w,F,b,T,g){let M=b.fog,S=T.geometry,D=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=e.get(p.envMap||D,z),J=m[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&rt("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let Q=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,se=Q!==void 0?Q.length:0,fe=0;S.morphAttributes.position!==void 0&&(fe=1),S.morphAttributes.normal!==void 0&&(fe=2),S.morphAttributes.color!==void 0&&(fe=3);let ee,$,le,ye;if(J){let ke=Di[J];ee=ke.vertexShader,$=ke.fragmentShader}else{ee=p.vertexShader,$=p.fragmentShader;let ke=o.getVertexShaderStage(p),Nt=o.getFragmentShaderStage(p);o.update(p,ke,Nt),le=ke.id,ye=Nt.id}let Ae=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),_e=T.isInstancedMesh===!0,Qe=T.isBatchedMesh===!0,Ce=!!p.map,tt=!!p.matcap,yt=!!V,dt=yt&&V.isPMREMTexture===!0,Ht=!!p.aoMap,Wt=!!p.lightMap,dn=!!p.bumpMap&&p.wireframe===!1,gt=!!p.normalMap,Fn=!!p.displacementMap,un=!!p.emissiveMap,Un=!!p.metalnessMap,On=!!p.roughnessMap,Bn=p.anisotropy>0,te=p.clearcoat>0,Cn=p.diffuseRoughness>0,qt=p.dispersion>0,Gt=p.retroreflectivity>0,ze=p.iridescence>0,Ze=p.sheen>0,je=p.transmission>0,lt=Bn&&!!p.anisotropyMap,k=te&&!!p.clearcoatMap,U=te&&!!p.clearcoatNormalMap,oe=te&&!!p.clearcoatRoughnessMap,we=Cn&&!!p.diffuseRoughnessMap,ve=ze&&!!p.iridescenceMap,Pe=ze&&!!p.iridescenceThicknessMap,Ne=Ze&&!!p.sheenColorMap,pe=Ze&&!!p.sheenRoughnessMap,ge=!!p.specularMap,Be=!!p.specularColorMap,q=!!p.specularIntensityMap,xe=je&&!!p.transmissionMap,he=je&&!!p.thicknessMap,Ue=!!p.gradientMap,Ie=!!p.alphaMap,Fe=p.alphaTest>0,Je=!!p.alphaHash,mt=!!p.extensions,Re=Li;p.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Re=i.toneMapping);let et=dt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,it={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:ee,fragmentShader:$,defines:p.defines,customVertexShaderID:le,customFragmentShaderID:ye,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Qe,batchingColor:Qe&&T._colorsTexture!==null,instancing:_e,instancingColor:_e&&T.instanceColor!==null,instancingMorph:_e&&T.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:tt,envMap:yt,envMapMode:yt&&V.mapping,envMapPMREM:dt,envMapMaxLod:dt?et.length-1:null,envMapSize:dt?et[0].width:null,aoMap:Ht,lightMap:Wt,bumpMap:dn,normalMap:gt,displacementMap:Fn,emissiveMap:un,normalMapObjectSpace:gt&&p.normalMapType===Cf,normalMapTangentSpace:gt&&p.normalMapType===Eh,packedNormalMap:gt&&p.normalMapType===Eh&&_v(p.normalMap.format),metalnessMap:Un,roughnessMap:On,anisotropy:Bn,anisotropyMap:lt,clearcoat:te,clearcoatMap:k,clearcoatNormalMap:U,clearcoatRoughnessMap:oe,diffuseRoughness:Cn,diffuseRoughnessMap:we,dispersion:qt,retroreflection:Gt,iridescence:ze,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:Ze,sheenColorMap:Ne,sheenRoughnessMap:pe,specularMap:ge,specularColorMap:Be,specularIntensityMap:q,transmission:je,transmissionMap:xe,thicknessMap:he,gradientMap:Ue,opaque:p.transparent===!1&&p.blending===Fr&&p.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Fe,alphaHash:Je,combine:p.combine,mapUv:Ce&&v(p.map.channel),aoMapUv:Ht&&v(p.aoMap.channel),lightMapUv:Wt&&v(p.lightMap.channel),bumpMapUv:dn&&v(p.bumpMap.channel),normalMapUv:gt&&v(p.normalMap.channel),displacementMapUv:Fn&&v(p.displacementMap.channel),emissiveMapUv:un&&v(p.emissiveMap.channel),metalnessMapUv:Un&&v(p.metalnessMap.channel),roughnessMapUv:On&&v(p.roughnessMap.channel),anisotropyMapUv:lt&&v(p.anisotropyMap.channel),clearcoatMapUv:k&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:U&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&v(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&v(p.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:pe&&v(p.sheenRoughnessMap.channel),specularMapUv:ge&&v(p.specularMap.channel),specularColorMapUv:Be&&v(p.specularColorMap.channel),specularIntensityMapUv:q&&v(p.specularIntensityMap.channel),transmissionMapUv:xe&&v(p.transmissionMap.channel),thicknessMapUv:he&&v(p.thicknessMap.channel),alphaMapUv:Ie&&v(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(gt||Bn),vertexNormals:!!S.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!S.attributes.uv&&(Ce||Ie),fog:!!M,useFog:p.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||S.attributes.normal===void 0&&gt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:be,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:g.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&Et.getTransfer(p.map.colorSpace)===Ut,decodeVideoTextureEmissive:un&&p.emissiveMap.isVideoTexture===!0&&Et.getTransfer(p.emissiveMap.colorSpace)===Ut,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===xn,flipSided:p.side===Ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:mt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&p.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function f(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let F in p.defines)w.push(F),w.push(p.defines[F]);return p.isRawShaderMaterial===!1&&(d(w,p),u(w,p),w.push(i.outputColorSpace)),w.push(p.customProgramCacheKey),w.join()}function d(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbes),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function u(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function A(p){let w=m[p.type],F;if(w){let b=Di[w];F=Wf.clone(b.uniforms)}else F=p.uniforms;return F}function L(p,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new xv(i,w,p,s),c.push(F),h.set(w,F)),F}function C(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:f,getUniforms:A,acquireProgram:L,releaseProgram:C,releaseShaderCache:E,programs:c,dispose:R}}function Mv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m){let v=0;return m.isInstancedMesh&&(v+=2),m.isSkinnedMesh&&(v+=1),v}function o(m,v,y,f,d,u){let A=i[e];return A===void 0?(A={id:m.id,object:m,geometry:v,material:y,materialVariant:a(m),groupOrder:f,renderOrder:m.renderOrder,z:d,group:u},i[e]=A):(A.id=m.id,A.object=m,A.geometry=v,A.material=y,A.materialVariant=a(m),A.groupOrder=f,A.renderOrder=m.renderOrder,A.z=d,A.group=u),e++,A}function l(m,v,y,f,d,u,A){A.reversedDepth===!0&&(d=-d);let L=o(m,v,y,f,d,u);y.transmission>0?n.push(L):y.transparent===!0?s.push(L):t.push(L)}function c(m,v,y,f,d,u){let A=o(m,v,y,f,d,u);y.transmission>0?n.unshift(A):y.transparent===!0?s.unshift(A):t.unshift(A)}function h(m,v){t.length>1&&t.sort(m||Sv),n.length>1&&n.sort(v||hd),s.length>1&&s.sort(v||hd)}function x(){for(let m=e,v=i.length;m<v;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:x,sort:h}}function bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ud,i.set(n,[a])):s>=r.length?(a=new ud,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new Rt};break;case"SpotLight":t={position:new re,direction:new re,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new re,halfWidth:new re,halfHeight:new re};break}return i[e.id]=t,t}}}function Tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Av=0;function Ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rv(i){let e=new wv,t=Tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new re);let s=new re,r=new Ft,a=new Ft;function o(c){let h=0,x=0,m=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let v=0,y=0,f=0,d=0,u=0,A=0,L=0,C=0,E=0,R=0,p=0,w=0,F=0,b=0;c.sort(Ev);for(let g=0,M=c.length;g<M;g++){let S=c[g],D=S.color,z=S.intensity,V=S.distance,J=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===wi?J=S.shadow.map.texture:J=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=D.r*z,x+=D.g*z,m+=D.b*z;else if(S.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(S.sh.coefficients[X],z);b++}else if(S.isSunLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,se=t.get(S);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[y]=se,n.sunShadowMap[y]=J;let fe=Q.getViewportCount();for(let ee=0;ee<fe;ee++)n.sunShadowMatrix[f+ee]=Q.getMatrix(ee),n.sunShadowCascade[f+ee]=Q._cascadeData[ee];f+=fe,y++}n.sun[v]=X,v++}else if(S.isDirectionalLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,se=t.get(S);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,n.directionalShadow[d]=se,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=S.shadow.matrix,E++}n.directional[d]=X,d++}else if(S.isSpotLight){let X=e.get(S);X.position.setFromMatrixPosition(S.matrixWorld),X.color.copy(D).multiplyScalar(z),X.distance=V,X.coneCos=Math.cos(S.angle),X.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),X.decay=S.decay,n.spot[A]=X;let Q=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,Q.updateMatrices(S),S.castShadow&&F++),n.spotLightMatrix[A]=Q.matrix,S.castShadow){let se=t.get(S);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,n.spotShadow[A]=se,n.spotShadowMap[A]=J,p++}A++}else if(S.isRectAreaLight){let X=e.get(S);X.color.copy(D).multiplyScalar(z),X.halfWidth.set(S.width*.5,0,0),X.halfHeight.set(0,S.height*.5,0),n.rectArea[L]=X,L++}else if(S.isPointLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),X.distance=S.distance,X.decay=S.decay,S.castShadow){let Q=S.shadow,se=t.get(S);se.shadowIntensity=Q.intensity,se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,se.shadowCameraNear=Q.camera.near,se.shadowCameraFar=Q.camera.far,n.pointShadow[u]=se,n.pointShadowMap[u]=J,n.pointShadowMatrix[u]=S.shadow.matrix,R++}n.point[u]=X,u++}else if(S.isHemisphereLight){let X=e.get(S);X.skyColor.copy(S.color).multiplyScalar(z),X.groundColor.copy(S.groundColor).multiplyScalar(z),n.hemi[C]=X,C++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=x,n.ambient[2]=m;let T=n.hash;(T.sunLength!==v||T.directionalLength!==d||T.pointLength!==u||T.spotLength!==A||T.rectAreaLength!==L||T.hemiLength!==C||T.numSunShadows!==y||T.numDirectionalShadows!==E||T.numPointShadows!==R||T.numSpotShadows!==p||T.numSpotMaps!==w||T.numLightProbes!==b)&&(n.sun.length=v,n.directional.length=d,n.spot.length=A,n.rectArea.length=L,n.point.length=u,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=b,T.sunLength=v,T.directionalLength=d,T.pointLength=u,T.spotLength=A,T.rectAreaLength=L,T.hemiLength=C,T.numSunShadows=y,T.numDirectionalShadows=E,T.numPointShadows=R,T.numSpotShadows=p,T.numSpotMaps=w,T.numLightProbes=b,n.version=Av++)}function l(c,h){let x=0,m=0,v=0,y=0,f=0,d=0,u=h.matrixWorldInverse;for(let A=0,L=c.length;A<L;A++){let C=c[A];if(C.isSunLight){let E=n.sun[x];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(u),x++}else if(C.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),m++}else if(C.isSpotLight){let E=n.spot[y];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),y++}else if(C.isRectAreaLight){let E=n.rectArea[f];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(u),a.identity(),r.copy(C.matrixWorld),r.premultiply(u),a.extractRotation(r),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),f++}else if(C.isPointLight){let E=n.point[v];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(u),v++}else if(C.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(u),d++}}}return{setup:o,setupView:l,state:n}}function fd(i){let e=new Rv(i),t=[],n=[],s=[];function r(x){h.camera=x,t.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):t.push(x)}function o(x){n.push(x)}function l(){e.setup(t),s.sort((x,m)=>x.priority-m.priority||x.id-m.id)}function c(x){e.setupView(t,x)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fd(i),e.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`,Lv=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],Nv=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],dd=new Ft,Ra=new re,Gh=new re;function Dv(i,e,t){let n=new Vs,s=new pt,r=new pt,a=new ft,o=new Yo,l=new Ko,c={},h=t.maxTextureSize,x={[As]:Ln,[Ln]:As,[xn]:xn},m=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Pv,fragmentShader:Iv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new en;y.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new an(y,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let u=this.type;this.render=function(R,p,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;this.type===lf&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let F=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),g=i.state;g.setBlending(Hs),g.buffers.depth.getReversed()===!0?g.buffers.color.setClear(0,0,0,0):g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let M=u!==this.type;M&&p.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(D=>D.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,D=R.length;S<D;S++){let z=R[S],V=z.shadow;if(V===void 0){rt("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||M===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Dr){if(z.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(s.x,s.y,{format:wi,type:bi,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new Zn(s.x,s.y,jn),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Yi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn}else z.isPointLight?(V.map=new Pa(s.x),V.map.depthTexture=new da(s.x,Si)):(V.map=new hn(s.x,s.y),V.map.depthTexture=new Zn(s.x,s.y,Si)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Yi,this.type===va?(V.map.depthTexture.compareFunction=X?Rh:Ea,V.map.depthTexture.minFilter=Kt,V.map.depthTexture.magFilter=Kt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();z.isPointLight!==!0&&V.updateMatrices(z,w);let se=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let fe=0;fe<Q;fe++){let ee=V.getCamera(fe);if(z.isPointLight){let $=V.camera,le=V.matrix,ye=z.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),Ra.setFromMatrixPosition(z.matrixWorld),$.position.copy(Ra),Gh.copy($.position),Gh.add(Lv[fe]),$.up.copy(Nv[fe]),$.lookAt(Gh),$.updateMatrixWorld(),le.makeTranslation(-Ra.x,-Ra.y,-Ra.z),dd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(dd,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(fe);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),g.viewport(a)}n=V.getFrustum(fe),C(p,w,ee,z,se,this.type)}V.isPointLightShadow!==!0&&this.type===Dr&&A(V,w),V.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(F,b,T)};function A(R,p){let w=e.update(f);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,v.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),R.mapPass===null?R.mapPass=new hn(s.x,s.y,{format:wi,type:bi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),m.uniforms.shadow_pass.value=R.map.depthTexture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(p,null,w,m,f,null),v.uniforms.shadow_pass.value=R.mapPass.texture,v.uniforms.resolution.value.set(R.map.width,R.map.height),v.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(p,null,w,v,f,null)}function L(R,p,w,F){let b=null,T=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)b=T;else if(b=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let g=b.uuid,M=p.uuid,S=c[g];S===void 0&&(S={},c[g]=S);let D=S[M];D===void 0&&(D=b.clone(),S[M]=D,p.addEventListener("dispose",E)),b=D}if(b.visible=p.visible,b.wireframe=p.wireframe,F===Dr?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:x[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let g=i.properties.get(b);g.light=w}return b}function C(R,p,w,F,b,T){if(R.visible===!1)return;if(R.layers.test(b)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===Dr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let S=e.update(R),D=R.material;if(Array.isArray(D)){let z=S.groups;for(let V=0,J=z.length;V<J;V++){let X=z[V],Q=D[X.materialIndex];if(Q&&Q.visible){let se=L(R,Q,F,T);R.onBeforeShadow(i,R,p,w,S,se,X),i.renderBufferDirect(w,null,S,se,R,X),R.onAfterShadow(i,R,p,w,S,se,X)}}}else if(D.visible){let z=L(R,D,F,T);R.onBeforeShadow(i,R,p,w,S,z,null),i.renderBufferDirect(w,null,S,z,R,null),R.onAfterShadow(i,R,p,w,S,z,null)}}let M=R.children;for(let S=0,D=M.length;S<D;S++)C(M[S],p,w,F,b,T)}function E(R){R.target.removeEventListener("dispose",E);for(let w in c){let F=c[w],b=R.target.uuid;b in F&&(F[b].dispose(),delete F[b])}}}function Fv(i,e){function t(){let q=!1,xe=new ft,he=null,Ue=new ft(0,0,0,0);return{setMask:function(Ie){he!==Ie&&!q&&(i.colorMask(Ie,Ie,Ie,Ie),he=Ie)},setLocked:function(Ie){q=Ie},setClear:function(Ie,Fe,Je,mt,Re){Re===!0&&(Ie*=mt,Fe*=mt,Je*=mt),xe.set(Ie,Fe,Je,mt),Ue.equals(xe)===!1&&(i.clearColor(Ie,Fe,Je,mt),Ue.copy(xe))},reset:function(){q=!1,he=null,Ue.set(-1,0,0,0)}}}function n(){let q=!1,xe=!1,he=null,Ue=null,Ie=null;return{setReversed:function(Fe){if(xe!==Fe){let Je=e.get("EXT_clip_control");Fe?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),xe=Fe;let mt=Ie;Ie=null,this.setClear(mt)}},getReversed:function(){return xe},setTest:function(Fe){Fe?be(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Fe){he!==Fe&&!q&&(i.depthMask(Fe),he=Fe)},setFunc:function(Fe){if(xe&&(Fe=zf[Fe]),Ue!==Fe){switch(Fe){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=Fe}},setLocked:function(Fe){q=Fe},setClear:function(Fe){Ie!==Fe&&(Ie=Fe,xe&&(Fe=1-Fe),i.clearDepth(Fe))},reset:function(){q=!1,he=null,Ue=null,Ie=null,xe=!1}}}function s(){let q=!1,xe=null,he=null,Ue=null,Ie=null,Fe=null,Je=null,mt=null,Re=null;return{setTest:function(et){q||(et?be(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(et){xe!==et&&!q&&(i.stencilMask(et),xe=et)},setFunc:function(et,it,ke){(he!==et||Ue!==it||Ie!==ke)&&(i.stencilFunc(et,it,ke),he=et,Ue=it,Ie=ke)},setOp:function(et,it,ke){(Fe!==et||Je!==it||mt!==ke)&&(i.stencilOp(et,it,ke),Fe=et,Je=it,mt=ke)},setLocked:function(et){q=et},setClear:function(et){Re!==et&&(i.clearStencil(et),Re=et)},reset:function(){q=!1,xe=null,he=null,Ue=null,Ie=null,Fe=null,Je=null,mt=null,Re=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},x={},m={},v=new WeakMap,y=[],f=null,d=!1,u=null,A=null,L=null,C=null,E=null,R=null,p=null,w=new Rt(0,0,0),F=0,b=!1,T=null,g=null,M=null,S=null,D=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=J>=2);let Q=null,se={},fe=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),$=new ft().fromArray(fe),le=new ft().fromArray(ee);function ye(q,xe,he,Ue){let Ie=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(q,Fe),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<he;Je++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(xe+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Fe}let Ae={};Ae[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(Rr),dn(!1),gt(oh),be(i.CULL_FACE),Ht(Hs);function be(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function _e(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function Qe(q,xe){return m[q]!==xe?(i.bindFramebuffer(q,xe),m[q]=xe,q===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=xe),q===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ce(q,xe){let he=y,Ue=!1;if(q){he=v.get(xe),he===void 0&&(he=[],v.set(xe,he));let Ie=q.textures;if(he.length!==Ie.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,Je=Ie.length;Fe<Je;Fe++)he[Fe]=i.COLOR_ATTACHMENT0+Fe;he.length=Ie.length,Ue=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(he)}function tt(q){return f!==q?(i.useProgram(q),f=q,!0):!1}let yt={[Ws]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};yt[uf]=i.MIN,yt[ff]=i.MAX;let dt={[df]:i.ZERO,[cl]:i.ONE,[pf]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(q,xe,he,Ue,Ie,Fe,Je,mt,Re,et){if(q===Hs){d===!0&&(_e(i.BLEND),d=!1);return}if(d===!1&&(be(i.BLEND),d=!0),q!==ll){if(q!==u||et!==b){if((A!==Ws||E!==Ws)&&(i.blendEquation(i.FUNC_ADD),A=Ws,E=Ws),et)switch(q){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",q);break}else switch(q){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",q);break}L=null,C=null,R=null,p=null,w.set(0,0,0),F=0,u=q,b=et}return}Ie=Ie||xe,Fe=Fe||he,Je=Je||Ue,(xe!==A||Ie!==E)&&(i.blendEquationSeparate(yt[xe],yt[Ie]),A=xe,E=Ie),(he!==L||Ue!==C||Fe!==R||Je!==p)&&(i.blendFuncSeparate(dt[he],dt[Ue],dt[Fe],dt[Je]),L=he,C=Ue,R=Fe,p=Je),(mt.equals(w)===!1||Re!==F)&&(i.blendColor(mt.r,mt.g,mt.b,Re),w.copy(mt),F=Re),u=q,b=!1}function Wt(q,xe){q.side===xn?_e(i.CULL_FACE):be(i.CULL_FACE);let he=q.side===Ln;xe&&(he=!he),dn(he),q.blending===Fr&&q.transparent===!1?Ht(Hs):Ht(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ue=q.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),un(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function dn(q){T!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),T=q)}function gt(q){q!==af?(be(i.CULL_FACE),q!==g&&(q===oh?i.cullFace(i.BACK):q===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),g=q}function Fn(q){q!==M&&(V&&i.lineWidth(q),M=q)}function un(q,xe,he){q?(be(i.POLYGON_OFFSET_FILL),(S!==xe||D!==he)&&(S=xe,D=he,a.getReversed()&&(xe=-xe,he=-he),i.polygonOffset(xe,he))):_e(i.POLYGON_OFFSET_FILL)}function Un(q){q?be(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function On(q){q===void 0&&(q=i.TEXTURE0+z-1),Q!==q&&(i.activeTexture(q),Q=q)}function Bn(q,xe,he){he===void 0&&(Q===null?he=i.TEXTURE0+z-1:he=Q);let Ue=se[he];Ue===void 0&&(Ue={type:void 0,texture:void 0},se[he]=Ue),(Ue.type!==q||Ue.texture!==xe)&&(Q!==he&&(i.activeTexture(he),Q=he),i.bindTexture(q,xe||Ae[q]),Ue.type=q,Ue.texture=xe)}function te(){let q=se[Q];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Cn(){try{i.compressedTexImage2D(...arguments)}catch(q){ht("WebGLState:",q)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(q){ht("WebGLState:",q)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(q){ht("WebGLState:",q)}}function ze(){try{i.texSubImage3D(...arguments)}catch(q){ht("WebGLState:",q)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ht("WebGLState:",q)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ht("WebGLState:",q)}}function lt(){try{i.texStorage2D(...arguments)}catch(q){ht("WebGLState:",q)}}function k(){try{i.texStorage3D(...arguments)}catch(q){ht("WebGLState:",q)}}function U(){try{i.texImage2D(...arguments)}catch(q){ht("WebGLState:",q)}}function oe(){try{i.texImage3D(...arguments)}catch(q){ht("WebGLState:",q)}}function we(q){return x[q]!==void 0?x[q]:i.getParameter(q)}function ve(q,xe){x[q]!==xe&&(i.pixelStorei(q,xe),x[q]=xe)}function Pe(q){$.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),$.copy(q))}function Ne(q){le.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),le.copy(q))}function pe(q,xe){let he=c.get(xe);he===void 0&&(he=new WeakMap,c.set(xe,he));let Ue=he.get(q);Ue===void 0&&(Ue=i.getUniformBlockIndex(xe,q.name),i.uniformBlockBinding(xe,Ue,Ue),he.set(q,Ue))}function ge(q,xe,he){let Ie=c.get(xe).get(q);l[Ie]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,he),l[Ie]=he)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},x={},Q=null,se={},m={},l={},v=new WeakMap,y=[],f=null,d=!1,u=null,A=null,L=null,C=null,E=null,R=null,p=null,w=new Rt(0,0,0),F=0,b=!1,T=null,g=null,M=null,S=null,D=null,$.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:_e,bindFramebuffer:Qe,drawBuffers:Ce,useProgram:tt,setBlending:Ht,setMaterial:Wt,setFlipSided:dn,setCullFace:gt,setLineWidth:Fn,setPolygonOffset:un,setScissorTest:Un,activeTexture:On,bindTexture:Bn,unbindTexture:te,compressedTexImage2D:Cn,compressedTexImage3D:qt,texImage2D:U,texImage3D:oe,pixelStorei:ve,getParameter:we,updateUBOMapping:pe,uniformBlockBinding:ge,texStorage2D:lt,texStorage3D:k,texSubImage2D:Gt,texSubImage3D:ze,compressedTexSubImage2D:Ze,compressedTexSubImage3D:je,scissor:Pe,viewport:Ne,reset:Be}}function Uv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,x=new Set,m,v=new WeakMap,y=new Set,f=new FinalizationRegistry(k=>y.delete(k)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(k,U){return d?new OffscreenCanvas(k,U):sa("canvas")}function A(k,U,oe){let we=1,ve=lt(k);if((ve.width>oe||ve.height>oe)&&(we=oe/Math.max(ve.width,ve.height)),we<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Pe=Math.floor(we*ve.width),Ne=Math.floor(we*ve.height);m===void 0&&(m=u(Pe,Ne));let pe=U?u(Pe,Ne):m;return pe.width=Pe,pe.height=Ne,pe.getContext("2d").drawImage(k,0,0,Pe,Ne),rt("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Pe+"x"+Ne+")."),pe}else return"data"in k&&rt("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),k;return k}function L(k){return k.generateMipmaps}function C(k){i.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(k,U,oe,we,ve,Pe=!1){if(k!==null){if(i[k]!==void 0)return i[k];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ne;we&&(Ne=e.get("EXT_texture_norm16"),Ne||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=U;if(U===i.RED&&(oe===i.FLOAT&&(pe=i.R32F),oe===i.HALF_FLOAT&&(pe=i.R16F),oe===i.UNSIGNED_BYTE&&(pe=i.R8),oe===i.UNSIGNED_SHORT&&Ne&&(pe=Ne.R16_EXT),oe===i.SHORT&&Ne&&(pe=Ne.R16_SNORM_EXT)),U===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.R8UI),oe===i.UNSIGNED_SHORT&&(pe=i.R16UI),oe===i.UNSIGNED_INT&&(pe=i.R32UI),oe===i.BYTE&&(pe=i.R8I),oe===i.SHORT&&(pe=i.R16I),oe===i.INT&&(pe=i.R32I)),U===i.RG&&(oe===i.FLOAT&&(pe=i.RG32F),oe===i.HALF_FLOAT&&(pe=i.RG16F),oe===i.UNSIGNED_BYTE&&(pe=i.RG8),oe===i.UNSIGNED_SHORT&&Ne&&(pe=Ne.RG16_EXT),oe===i.SHORT&&Ne&&(pe=Ne.RG16_SNORM_EXT)),U===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RG8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RG16UI),oe===i.UNSIGNED_INT&&(pe=i.RG32UI),oe===i.BYTE&&(pe=i.RG8I),oe===i.SHORT&&(pe=i.RG16I),oe===i.INT&&(pe=i.RG32I)),U===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),oe===i.UNSIGNED_INT&&(pe=i.RGB32UI),oe===i.BYTE&&(pe=i.RGB8I),oe===i.SHORT&&(pe=i.RGB16I),oe===i.INT&&(pe=i.RGB32I)),U===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),oe===i.UNSIGNED_INT&&(pe=i.RGBA32UI),oe===i.BYTE&&(pe=i.RGBA8I),oe===i.SHORT&&(pe=i.RGBA16I),oe===i.INT&&(pe=i.RGBA32I)),U===i.RGB&&(oe===i.UNSIGNED_SHORT&&Ne&&(pe=Ne.RGB16_EXT),oe===i.SHORT&&Ne&&(pe=Ne.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),U===i.RGBA){let ge=Pe?na:Et.getTransfer(ve);oe===i.FLOAT&&(pe=i.RGBA32F),oe===i.HALF_FLOAT&&(pe=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(pe=ge===Ut?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&Ne&&(pe=Ne.RGBA16_EXT),oe===i.SHORT&&Ne&&(pe=Ne.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function p(k,U){let oe;return k?U===null||U===Si||U===Xs?oe=i.DEPTH24_STENCIL8:U===jn?oe=i.DEPTH32F_STENCIL8:U===Es&&(oe=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Si||U===Xs?oe=i.DEPTH_COMPONENT24:U===jn?oe=i.DEPTH_COMPONENT32F:U===Es&&(oe=i.DEPTH_COMPONENT16),oe}function w(k,U){return L(k)===!0||k.isFramebufferTexture&&k.minFilter!==rn&&k.minFilter!==Kt?Math.log2(Math.max(U.width,U.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?U.mipmaps.length:1}function F(k){let U=new WeakRef(k);n.get(k).__ref=U,y.add(U),f.register(k,U,U)}function b(k){let U=n.get(k).__ref;U!==void 0&&(y.delete(U),f.unregister(U))}function T(k){M(k.target)}function g(k){S(k.target)}function M(k){k.removeEventListener("dispose",T),b(k),z(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&x.delete(k)}function S(k){k.removeEventListener("dispose",g),b(k),J(k)}function D(){for(let k of y){let U=k.deref();U!==void 0&&(U.isRenderTarget===!0?S(U):M(U))}y.clear(),x.clear()}function z(k){let U=n.get(k);if(U.__webglInit===void 0)return;let oe=k.source,we=v.get(oe);if(we){let ve=we[U.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&V(k),Object.keys(we).length===0&&v.delete(oe)}n.remove(k)}function V(k){let U=n.get(k);i.deleteTexture(U.__webglTexture);let oe=k.source,we=v.get(oe);delete we[U.__cacheKey],a.memory.textures--}function J(k){let U=n.get(k);U.__depthDisposeCallback&&U.__depthDisposeCallback();let oe=k.depthTexture;if(oe&&oe.renderTarget===k&&M(oe),k.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(U.__webglFramebuffer[ve]))for(let Pe=0;Pe<U.__webglFramebuffer[ve].length;Pe++)i.deleteFramebuffer(U.__webglFramebuffer[ve][Pe]);else i.deleteFramebuffer(U.__webglFramebuffer[ve]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[ve])}else{if(Array.isArray(U.__webglFramebuffer))for(let ve=0;ve<U.__webglFramebuffer.length;ve++)i.deleteFramebuffer(U.__webglFramebuffer[ve]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ve=0;ve<U.__webglColorRenderbuffer.length;ve++)U.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[ve]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let we=k.textures;for(let ve=0,Pe=we.length;ve<Pe;ve++){let Ne=n.get(we[ve]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(we[ve])}n.remove(k)}let X=0;function Q(){X=0}function se(){return X}function fe(k){X=k}function ee(){let k=X;return k>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,k}function $(k){let U=[];return U.push(k.wrapS),U.push(k.wrapT),U.push(k.wrapR||0),U.push(k.magFilter),U.push(k.minFilter),U.push(k.anisotropy),U.push(k.internalFormat),U.push(k.format),U.push(k.type),U.push(k.generateMipmaps),U.push(k.mipmapsAutoUpdate),U.push(k.premultiplyAlpha),U.push(k.flipY),U.push(k.unpackAlignment),U.push(k.colorSpace),U.join()}function le(k,U){let oe=n.get(k);if(k.isVideoTexture&&Ze(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&oe.__version!==k.version){let we=k.image;if(we===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(oe,k,U);return}}else k.isExternalTexture&&(oe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+U)}function ye(k,U){let oe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&oe.__version!==k.version){Wt(oe,k,U);return}else k.isExternalTexture&&(oe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+U)}function Ae(k,U){let oe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&oe.__version!==k.version){Wt(oe,k,U);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+U)}function be(k,U){let oe=n.get(k);if(k.version>0&&oe.__version!==k.version){dn(oe,k,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+U)}let _e={[ks]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},Qe={[rn]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Ce={[If]:i.NEVER,[Ch]:i.ALWAYS,[Lf]:i.LESS,[Ea]:i.LEQUAL,[Nf]:i.EQUAL,[Rh]:i.GEQUAL,[Df]:i.GREATER,[Ff]:i.NOTEQUAL};function tt(k,U){if(U.type===jn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===Kt||U.magFilter===fl||U.magFilter===ya||U.magFilter===li||U.minFilter===Kt||U.minFilter===fl||U.minFilter===ya||U.minFilter===li)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,_e[U.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,_e[U.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,_e[U.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Qe[U.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Qe[U.minFilter]),U.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Ce[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===rn||U.minFilter!==ya&&U.minFilter!==li||U.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function yt(k,U){let oe=!1;k.__webglInit===void 0&&(k.__webglInit=!0,U.addEventListener("dispose",T),F(U));let we=U.source,ve=v.get(we);ve===void 0&&(ve={},v.set(we,ve));let Pe=$(U);if(Pe!==k.__cacheKey){ve[Pe]===void 0&&(ve[Pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),ve[Pe].usedTimes++;let Ne=ve[k.__cacheKey];Ne!==void 0&&(ve[k.__cacheKey].usedTimes--,Ne.usedTimes===0&&V(U)),k.__cacheKey=Pe,k.__webglTexture=ve[Pe].texture}return oe}function dt(k,U,oe){return Math.floor(Math.floor(k/oe)/U)}function Ht(k,U,oe,we){let Pe=k.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,oe,we,U.data);else{Pe.sort((q,xe)=>q.start-xe.start);let Ne=0;for(let q=1;q<Pe.length;q++){let xe=Pe[Ne],he=Pe[q],Ue=xe.start+xe.count,Ie=dt(he.start,U.width,4),Fe=dt(xe.start,U.width,4);he.start<=Ue+1&&Ie===Fe&&dt(he.start+he.count-1,U.width,4)===Ie?xe.count=Math.max(xe.count,he.start+he.count-xe.start):(++Ne,Pe[Ne]=he)}Pe.length=Ne+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let q=0,xe=Pe.length;q<xe;q++){let he=Pe[q],Ue=Math.floor(he.start/4),Ie=Math.ceil(he.count/4),Fe=Ue%U.width,Je=Math.floor(Ue/U.width),mt=Ie,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Je,mt,Re,oe,we,U.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function Wt(k,U,oe){let we=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(we=i.TEXTURE_3D);let ve=yt(k,U),Pe=U.source;t.bindTexture(we,k.__webglTexture,i.TEXTURE0+oe);let Ne=n.get(Pe);if(Pe.version!==Ne.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let Re=Et.getPrimaries(Et.workingColorSpace),et=U.colorSpace===ei?null:Et.getPrimaries(U.colorSpace),it=U.colorSpace===ei||Re===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment);let ge=A(U.image,!1,s.maxTextureSize);ge=je(U,ge);let Be=r.convert(U.format,U.colorSpace),q=r.convert(U.type),xe=R(U.internalFormat,Be,q,U.normalized,U.colorSpace,U.isVideoTexture);tt(we,U);let he,Ue=U.mipmaps,Ie=U.isVideoTexture!==!0,Fe=Ne.__version===void 0||ve===!0,Je=Pe.dataReady,mt=w(U,ge);if(U.isDepthTexture)xe=p(U.format===Zi,U.type),Fe&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,xe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,xe,ge.width,ge.height,0,Be,q,null));else if(U.isDataTexture)if(Ue.length>0){Ie&&Fe&&t.texStorage2D(i.TEXTURE_2D,mt,xe,Ue[0].width,Ue[0].height);for(let Re=0,et=Ue.length;Re<et;Re++)he=Ue[Re],Ie?Je&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,he.width,he.height,Be,q,he.data):t.texImage2D(i.TEXTURE_2D,Re,xe,he.width,he.height,0,Be,q,he.data);U.generateMipmaps=!1}else Ie?(Fe&&t.texStorage2D(i.TEXTURE_2D,mt,xe,ge.width,ge.height),Je&&Ht(U,ge,Be,q)):t.texImage2D(i.TEXTURE_2D,0,xe,ge.width,ge.height,0,Be,q,ge.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Ie&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,xe,Ue[0].width,Ue[0].height,ge.depth);for(let Re=0,et=Ue.length;Re<et;Re++)if(he=Ue[Re],U.format!==Nn)if(Be!==null)if(Ie){if(Je)if(U.layerUpdates.size>0){let it=Dh(he.width,he.height,U.format,U.type);for(let ke of U.layerUpdates){let Nt=he.data.subarray(ke*it/he.data.BYTES_PER_ELEMENT,(ke+1)*it/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,ke,he.width,he.height,1,Be,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,he.width,he.height,ge.depth,Be,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,xe,he.width,he.height,ge.depth,0,he.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,he.width,he.height,ge.depth,Be,q,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,xe,he.width,he.height,ge.depth,0,Be,q,he.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{Ie&&Fe&&t.texStorage2D(i.TEXTURE_2D,mt,xe,Ue[0].width,Ue[0].height);for(let Re=0,et=Ue.length;Re<et;Re++)he=Ue[Re],U.format!==Nn?Be!==null?Ie?Je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,he.width,he.height,Be,he.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,xe,he.width,he.height,0,he.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Je&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,he.width,he.height,Be,q,he.data):t.texImage2D(i.TEXTURE_2D,Re,xe,he.width,he.height,0,Be,q,he.data)}else if(U.isDataArrayTexture)if(Ie){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,xe,ge.width,ge.height,ge.depth),Je)if(U.layerUpdates.size>0){let Re=Dh(ge.width,ge.height,U.format,U.type);for(let et of U.layerUpdates){let it=ge.data.subarray(et*Re/ge.data.BYTES_PER_ELEMENT,(et+1)*Re/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ge.width,ge.height,1,Be,q,it)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Be,q,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ge.width,ge.height,ge.depth,0,Be,q,ge.data);else if(U.isData3DTexture)Ie?(Fe&&t.texStorage3D(i.TEXTURE_3D,mt,xe,ge.width,ge.height,ge.depth),Je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Be,q,ge.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ge.width,ge.height,ge.depth,0,Be,q,ge.data);else if(U.isFramebufferTexture){if(Fe)if(Ie)t.texStorage2D(i.TEXTURE_2D,mt,xe,ge.width,ge.height);else{let Re=ge.width,et=ge.height;for(let it=0;it<mt;it++)t.texImage2D(i.TEXTURE_2D,it,xe,Re,et,0,Be,q,null),Re>>=1,et>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in i){let Re=i.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),ge.parentNode!==Re){Re.appendChild(ge),x.add(U),Re.onpaint=et=>{let it=et.changedElements;for(let ke of x)it.includes(ke.image)&&(ke.needsUpdate=!0)},Re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ge);else{let it=i.RGBA,ke=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,ke,Nt,ge)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ie&&Fe){let Re=lt(Ue[0]);t.texStorage2D(i.TEXTURE_2D,mt,xe,Re.width,Re.height)}for(let Re=0,et=Ue.length;Re<et;Re++)he=Ue[Re],Ie?Je&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Be,q,he):t.texImage2D(i.TEXTURE_2D,Re,xe,Be,q,he);U.generateMipmaps=!1}else if(Ie){if(Fe){let Re=lt(ge);t.texStorage2D(i.TEXTURE_2D,mt,xe,Re.width,Re.height)}Je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,q,ge)}else t.texImage2D(i.TEXTURE_2D,0,xe,Be,q,ge);L(U)&&U.mipmapsAutoUpdate===!0&&C(we),Ne.__version=Pe.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function dn(k,U,oe){if(U.image.length!==6)return;let we=yt(k,U),ve=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+oe);let Pe=n.get(ve);if(ve.version!==Pe.__version||we===!0){t.activeTexture(i.TEXTURE0+oe);let Ne=Et.getPrimaries(Et.workingColorSpace),pe=U.colorSpace===ei?null:Et.getPrimaries(U.colorSpace),ge=U.colorSpace===ei||Ne===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Be=U.isCompressedTexture||U.image[0].isCompressedTexture,q=U.image[0]&&U.image[0].isDataTexture,xe=[];for(let ke=0;ke<6;ke++)!Be&&!q?xe[ke]=A(U.image[ke],!0,s.maxCubemapSize):xe[ke]=q?U.image[ke].image:U.image[ke],xe[ke]=je(U,xe[ke]);let he=xe[0],Ue=r.convert(U.format,U.colorSpace),Ie=r.convert(U.type),Fe=R(U.internalFormat,Ue,Ie,U.normalized,U.colorSpace),Je=U.isVideoTexture!==!0,mt=Pe.__version===void 0||we===!0,Re=ve.dataReady,et=w(U,he);tt(i.TEXTURE_CUBE_MAP,U);let it;if(U.isDepthTexture){if(Fe=p(U.format===Zi,U.type),mt)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,he.width,he.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,he.width,he.height,0,Ue,Ie,null)}else if(Be){Je&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Fe,he.width,he.height);for(let ke=0;ke<6;ke++){it=xe[ke].mipmaps;for(let Nt=0;Nt<it.length;Nt++){let ln=it[Nt];U.format!==Nn?Ue!==null?Je?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt,0,0,ln.width,ln.height,Ue,ln.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt,Fe,ln.width,ln.height,0,ln.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt,0,0,ln.width,ln.height,Ue,Ie,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt,Fe,ln.width,ln.height,0,Ue,Ie,ln.data)}}}else{if(it=U.mipmaps,Je&&mt){it.length>0&&et++;let ke=lt(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Fe,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(q){Je?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,xe[ke].width,xe[ke].height,Ue,Ie,xe[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,xe[ke].width,xe[ke].height,0,Ue,Ie,xe[ke].data);for(let Nt=0;Nt<it.length;Nt++){let ti=it[Nt].image[ke].image;Je?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt+1,0,0,ti.width,ti.height,Ue,Ie,ti.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt+1,Fe,ti.width,ti.height,0,Ue,Ie,ti.data)}}else{Je?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Ue,Ie,xe[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,Ue,Ie,xe[ke]);for(let Nt=0;Nt<it.length;Nt++){let ln=it[Nt];Je?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt+1,0,0,Ue,Ie,ln.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Nt+1,Fe,Ue,Ie,ln.image[ke])}}}L(U)&&U.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Pe.__version=ve.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function gt(k,U,oe,we,ve,Pe){let Ne=r.convert(oe.format,oe.colorSpace),pe=r.convert(oe.type),ge=R(oe.internalFormat,Ne,pe,oe.normalized,oe.colorSpace),Be=n.get(U),q=n.get(oe);if(q.__renderTarget=U,!Be.__hasExternalTextures){let xe=Math.max(1,U.width>>Pe),he=Math.max(1,U.height>>Pe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Pe,ge,xe,he,U.depth,0,Ne,pe,null):t.texImage2D(ve,Pe,ge,xe,he,0,Ne,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),ze(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ve,q.__webglTexture,0,Gt(U)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,ve,q.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(k,U,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,k),U.depthBuffer){let we=U.depthTexture,ve=we&&we.isDepthTexture?we.type:null,Pe=p(U.stencilBuffer,ve),Ne=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(U)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(U),Pe,U.width,U.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(U),Pe,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,k)}else{let we=U.textures;for(let ve=0;ve<we.length;ve++){let Pe=we[ve],Ne=r.convert(Pe.format,Pe.colorSpace),pe=r.convert(Pe.type),ge=R(Pe.internalFormat,Ne,pe,Pe.normalized,Pe.colorSpace);ze(U)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(U),ge,U.width,U.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(U),ge,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ge,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function un(k,U,oe){let we=U.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(U.depthTexture);ve.__renderTarget=U;let Pe=we?U.depthTexture.image[0]:U.depthTexture.image;(!ve.__webglTexture||Pe.width!==U.width||Pe.height!==U.height)&&(Pe.width=U.width,Pe.height=U.height,U.depthTexture.needsUpdate=!0),we?be(U.depthTexture,0):le(U.depthTexture,0);let Ne=ve.__webglTexture,pe=Gt(U),ge=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,Be=U.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(U.depthTexture.format===Yi)ze(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,ge,Ne,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,ge,Ne,0);else if(U.depthTexture.format===Zi)ze(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,ge,Ne,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,ge,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(k){let U=n.get(k),oe=k.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==k.depthTexture){let we=k.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),we){let ve=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,we.removeEventListener("dispose",ve)};we.addEventListener("dispose",ve),U.__depthDisposeCallback=ve}U.__boundDepthTexture=we}if(k.depthTexture&&!U.__autoAllocateDepthBuffer)if(oe)for(let we=0;we<6;we++)un(U.__webglFramebuffer[we],k,we);else k.texture.mipmaps.length>0?un(U.__webglFramebuffer[0],k,0):un(U.__webglFramebuffer,k,0);else if(oe){U.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[we]),U.__webglDepthbuffer[we]===void 0)U.__webglDepthbuffer[we]=i.createRenderbuffer(),Fn(U.__webglDepthbuffer[we],k,!1);else{let ve=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=U.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),Fn(U.__webglDepthbuffer,k,!1);else{let ve=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(k,U,oe){let we=n.get(k);U!==void 0&&gt(we.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&Un(k)}function Bn(k){let U=k.texture,oe=n.get(k),we=n.get(U);k.addEventListener("dispose",g),F(k);let ve=k.textures,Pe=k.isWebGLCubeRenderTarget===!0,Ne=ve.length>1;if(Ne||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=U.version,a.memory.textures++),Pe){oe.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(U.mipmaps.length>0){oe.__webglFramebuffer[pe]=[];for(let ge=0;ge<U.mipmaps.length;ge++)oe.__webglFramebuffer[pe][ge]=i.createFramebuffer()}else oe.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(U.mipmaps.length>0){oe.__webglFramebuffer=[];for(let pe=0;pe<U.mipmaps.length;pe++)oe.__webglFramebuffer[pe]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let pe=0,ge=ve.length;pe<ge;pe++){let Be=n.get(ve[pe]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&ze(k)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let pe=0;pe<ve.length;pe++){let ge=ve[pe];oe.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let Be=r.convert(ge.format,ge.colorSpace),q=r.convert(ge.type),xe=R(ge.internalFormat,Be,q,ge.normalized,ge.colorSpace,k.isXRRenderTarget===!0),he=Gt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,xe,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),Fn(oe.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),tt(i.TEXTURE_CUBE_MAP,U);for(let pe=0;pe<6;pe++)if(U.mipmaps.length>0)for(let ge=0;ge<U.mipmaps.length;ge++)gt(oe.__webglFramebuffer[pe][ge],k,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ge);else gt(oe.__webglFramebuffer[pe],k,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);L(U)?C(i.TEXTURE_CUBE_MAP):U.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let pe=0,ge=ve.length;pe<ge;pe++){let Be=ve[pe],q=n.get(Be),xe=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(xe=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,q.__webglTexture),tt(xe,Be),gt(oe.__webglFramebuffer,k,Be,i.COLOR_ATTACHMENT0+pe,xe,0),L(Be)&&C(xe)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(pe=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,we.__webglTexture),tt(pe,U),U.mipmaps.length>0)for(let ge=0;ge<U.mipmaps.length;ge++)gt(oe.__webglFramebuffer[ge],k,U,i.COLOR_ATTACHMENT0,pe,ge);else gt(oe.__webglFramebuffer,k,U,i.COLOR_ATTACHMENT0,pe,0);L(U)?C(pe):U.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Un(k)}function te(k){let U=k.textures;for(let oe=0,we=U.length;oe<we;oe++){let ve=U[oe];if(L(ve)&&ve.mipmapsAutoUpdate===!0){let Pe=E(k),Ne=n.get(ve).__webglTexture;t.bindTexture(Pe,Ne),C(Pe),t.unbindTexture()}}}let Cn=[];function qt(k){if(k.samples>0){if(ze(k)===!1){let U=k.textures,oe=k.width,we=k.height,ve=i.COLOR_BUFFER_BIT,Pe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(k),pe=U.length>1;if(pe)for(let Be=0;Be<U.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Be=0;Be<U.length;Be++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let q=n.get(U[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,oe,we,0,0,oe,we,ve,i.NEAREST),l===!0&&(Cn.length=0,Cn.push(i.COLOR_ATTACHMENT0+Be),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Cn.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Be=0;Be<U.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let q=n.get(U[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let U=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Gt(k){return Math.min(s.maxSamples,k.samples)}function ze(k){let U=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Ze(k){let U=a.render.frame;h.get(k)!==U&&(h.set(k,U),k.update())}function je(k,U){let oe=k.colorSpace,we=k.format,ve=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||oe!==Gs&&oe!==ei&&(Et.getTransfer(oe)===Ut?(we!==Nn||ve!==on)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",oe)),U}function lt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=Q,this.getTextureUnits=se,this.setTextureUnits=fe,this.setTexture2D=le,this.setTexture2DArray=ye,this.setTexture3D=Ae,this.setTextureCube=be,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ze,this.dispose=D}function Ov(i,e){function t(n,s=ei){let r,a=Et.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===Nn)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Dn)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Ma||n===Sa||n===ba||n===wa)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===yl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===Tl||n===Al||n===El||n===Ta||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Fl||n===Ul||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===Yl||n===Aa||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ii({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends Ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,x=null,m=null,v=null,y=null,f=typeof XRWebGLBinding<"u",d=new Kh,u={},A=t.getContextAttributes(),L=null,C=null,E=[],R=[],p=new pt,w=null,F=null,b=new Sn;b.viewport=new ft;let T=new Sn;T.viewport=new ft;let g=[b,T],M=new al,S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=E[$];return le===void 0&&(le=new Ir,E[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=E[$];return le===void 0&&(le=new Ir,E[$]=le),le.getGripSpace()},this.getHand=function($){let le=E[$];return le===void 0&&(le=new Ir,E[$]=le),le.getHandSpace()};function z($){let le=R.indexOf($.inputSource);if(le===-1)return;let ye=E[le];ye!==void 0&&(ye.update($.inputSource,$.frame,c||a),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let $=0;$<E.length;$++){let le=R[$];le!==null&&(R[$]=null,E[$].disconnect(le))}S=null,D=null,d.reset();for(let $ in u)delete u[$];if(e.setRenderTarget(L),v=null,m=null,x=null,s=null,C=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return x===null&&f&&(x=new XRWebGLBinding(s,t)),x},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),A.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ae=null,be=null;A.depth&&(be=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=A.stencil?Zi:Yi,Ae=A.stencil?Xs:Si);let _e={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};x=this.getBinding(),m=x.createProjectionLayer(_e),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new hn(m.textureWidth,m.textureHeight,{format:Nn,type:on,depthTexture:new Zn(m.textureWidth,m.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ye={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),C=new hn(v.framebufferWidth,v.framebufferHeight,{format:Nn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J($){for(let le=0;le<$.removed.length;le++){let ye=$.removed[le],Ae=R.indexOf(ye);Ae>=0&&(R[Ae]=null,E[Ae].disconnect(ye))}for(let le=0;le<$.added.length;le++){let ye=$.added[le],Ae=R.indexOf(ye);if(Ae===-1){for(let _e=0;_e<E.length;_e++)if(_e>=R.length){R.push(ye),Ae=_e;break}else if(R[_e]===null){R[_e]=ye,Ae=_e;break}if(Ae===-1)break}let be=E[Ae];be&&be.connect(ye)}}function X($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let le=$.near,ye=$.far;d.texture!==null&&(d.depthNear>0&&(le=d.depthNear),d.depthFar>0&&(ye=d.depthFar)),M.near=T.near=b.near=le,M.far=T.far=b.far=ye,(S!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,D=M.far),M.layers.mask=$.layers.mask|6,b.layers.mask=M.layers.mask&-5,T.layers.mask=M.layers.mask&-3;let Ae=$.parent,be=M.cameras;X(M,Ae);for(let _e=0;_e<be.length;_e++)X(be[_e],Ae);M.projectionMatrix.copy(b.projectionMatrix),M.projectionMatrixInverse.copy(b.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),Q($,M,Ae)};function Q($,le,ye){ye===null?$.matrix.copy(le.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(le.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(le.projectionMatrix),$.projectionMatrixInverse.copy(le.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Oo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(m===null&&v===null))return l},this.setFoveation=function($){l=$,m!==null&&(m.fixedFoveation=$),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(M)},this.getCameraTexture=function($){return u[$]};let se=null;function fe($,le){if(h=le.getViewerPose(c||a),y=le,h!==null){let ye=h.views;v!==null&&(e.setRenderTargetFramebuffer(C,v.framebuffer),e.setRenderTarget(C));let Ae=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,Ae=!0);for(let Ce=0;Ce<ye.length;Ce++){let tt=ye[Ce],yt=null;if(v!==null)yt=v.getViewport(tt);else{let Ht=x.getViewSubImage(m,tt);yt=Ht.viewport,Ce===0&&(e.setRenderTargetTextures(C,Ht.colorTexture,Ht.depthStencilTexture),e.setRenderTarget(C))}let dt=g[Ce];dt===void 0&&(dt=new Sn,dt.layers.enable(Ce),dt.viewport=new ft,g[Ce]=dt),dt.matrix.fromArray(tt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(tt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(yt.x,yt.y,yt.width,yt.height),Ce===0&&(M.matrix.copy(dt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ae===!0&&M.cameras.push(dt)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){x=n.getBinding();let Ce=x.getDepthInformation(ye[0]);Ce&&Ce.isValid&&Ce.texture&&d.init(Ce,s.renderState)}if(be&&be.includes("camera-access")&&f){e.state.unbindTexture(),x=n.getBinding();for(let Ce=0;Ce<ye.length;Ce++){let tt=ye[Ce].camera;if(tt){let yt=u[tt];yt||(yt=new pa,u[tt]=yt);let dt=x.getCameraImage(tt);yt.sourceTexture=dt}}}}for(let ye=0;ye<E.length;ye++){let Ae=R[ye],be=E[ye];Ae!==null&&be!==void 0&&be.update(Ae,le,c||a)}se&&se($,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),y=null}let ee=new pd;ee.setAnimationLoop(fe),this.setAnimationLoop=function($){se=$},this.dispose=function(){}}},kv=new Ft,wd=new ut;wd.set(-1,0,0,0,1,0,0,0,1);function Gv(i,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Ih(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,A,L,C){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(d,u):u.isMeshLambertMaterial?(r(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(d,u),x(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(d,u),m(d,u),u.isMeshPhysicalMaterial&&v(d,u,C)):u.isMeshMatcapMaterial?(r(d,u),y(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),f(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?l(d,u,A,L):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Ln&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Ln&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let A=e.get(u),L=A.envMap,C=A.envMapRotation;L&&(d.envMap.value=L,d.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(C)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(wd),d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,A,L){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*A,d.scale.value=L*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function x(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function m(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function v(d,u,A){d.ior.value=u.ior,u.diffuseRoughness>0&&(d.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ln&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.retroreflectivity>0&&(d.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,u){u.matcap&&(d.matcap.value=u.matcap)}function f(d,u){let A=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vv(i,e,t,n){let s={},r={};function a(A,L){let C=L.program;n.uniformBlockBinding(A,C,s[A.id])}function o(A,L){let C=s[A.id];C===void 0&&(y(A),C=l(A),s[A.id]=C,A.addEventListener("dispose",d));let E=L.program;n.updateUBOMapping(A,E);let R=e.render.frame;r[A.id]!==R&&(c(A),r[A.id]=R)}function l(A){let L=i.createBuffer(),C=A.__size,E=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(A){let L=s[A.id],C=A.uniforms,E=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let R=0,p=C.length;R<p;R++){let w=C[R];if(Array.isArray(w))for(let F=0,b=w.length;F<b;F++)h(w[F],R,F,E);else h(w,R,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,L,C,E){if(m(A,L,C,E)===!0){let R=A.__offset,p=A.value;if(Array.isArray(p)){let w=0;for(let F=0;F<p.length;F++){let b=p[F],T=f(b,!0);x(b,A.__data,w),w+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else x(p,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}function x(A,L,C){typeof A=="number"||typeof A=="boolean"?L[C]=A:A.isMatrix3?(L[C]=A.elements[0],L[C+1]=A.elements[1],L[C+2]=A.elements[2],L[C+3]=0,L[C+4]=A.elements[3],L[C+5]=A.elements[4],L[C+6]=A.elements[5],L[C+7]=0,L[C+8]=A.elements[6],L[C+9]=A.elements[7],L[C+10]=A.elements[8],L[C+11]=0):ArrayBuffer.isView(A)?L.set(A.subarray(0,L.length-C),C):A.toArray(L,C)}function m(A,L,C,E){let R=A.value,p=L+"_"+C;if(Array.isArray(R)){E[p]===void 0&&(E[p]=[]);let w=E[p],F=!1;for(let b=0;b<R.length;b++)v(R[b],w,b)===!0&&(F=!0);return F}return v(R,E,p)}function v(A,L,C){if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:ArrayBuffer.isView(A)?L[C]=A.slice():L[C]=A.clone(),!0;{let E=L[C];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return L[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(E.equals(A)===!1)return E.copy(A),!0}}return!1}function y(A){let L=A.uniforms,C=0,E=16;for(let p=0,w=L.length;p<w;p++){let F=Array.isArray(L[p])?L[p]:[L[p]];for(let b=0,T=F.length;b<T;b++){let g=F[b],M=Array.isArray(g.value)?g.value:[g.value],S=Array.isArray(L[p])||Array.isArray(g.value),D=C;for(let V=0,J=M.length;V<J;V++){let X=M[V],Q=f(X,S),se=C%E,fe=se%Q.boundary,ee=se+fe;C+=fe,ee!==0&&E-ee<Q.storage&&(C+=E-ee),V===0&&(D=C),C+=Q.storage}let z=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new z((C-D)/Float32Array.BYTES_PER_ELEMENT),g.__offset=D}}let R=C%E;return R>0&&(C+=E-R),A.__size=C,A.__cache={},this}function f(A,L){let C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",A),L===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function d(A){let L=A.target;L.removeEventListener("dispose",d),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function u(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:u}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function Wv(){return Ni===null&&(Ni=new oi(Hv,16,16,wi,bi),Ni.name="DFG_LUT",Ni.minFilter=Kt,Ni.magFilter=Kt,Ni.wrapS=Ei,Ni.wrapT=Ei,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var jl=class{constructor(e={}){let{canvas:t=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:m=!1,outputBufferType:v=on}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let f=v,d=new Set([vl,xl,gl]),u=new Set([on,Si,Es,Xs,pl,ml]),A=new Uint32Array(4),L=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},E=null,R=null,p=[],w=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1,g=null,M=null,S=null,D=null;this._outputColorSpace=Yn;let z=0,V=0,J=null,X=-1,Q=null,se=new ft,fe=new ft,ee=null,$=new Rt(0),le=0,ye=t.width,Ae=t.height,be=1,_e=null,Qe=null,Ce=new ft(0,0,ye,Ae),tt=new ft(0,0,ye,Ae),yt=!1,dt=new Vs,Ht=new Vo,Wt=!1,dn=!1,gt=new Ft,Fn=new re,un=new ft,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return J===null?be:1}let te=n;function Cn(O,K){return t.getContext(O,K)}let qt,Gt,ze,Ze,je,lt,k,U,oe,we,ve,Pe,Ne,pe,ge,Be,q,xe,he,Ue,Ie,Fe,Je;try{let O={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",ke,!1),te===null){let K="webgl2";if(te=Cn(K,O),te===null)throw Cn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(O){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),ht("WebGLRenderer: "+O.message),O}function mt(){qt=new tx(te),qt.init(),Ie=new Ov(te,qt),Gt=new W1(te,qt,e,Ie),ze=new Fv(te,qt),Gt.reversedDepthBuffer&&m&&ze.buffers.depth.setReversed(!0),M=te.createFramebuffer(),S=te.createFramebuffer(),D=te.createFramebuffer(),Ze=new sx(te),je=new Mv,lt=new Uv(te,qt,ze,je,Gt,Ie,Ze),k=new ex(b),U=new am(te),Fe=new V1(te,U),oe=new nx(te,U,Ze,Fe),we=new ax(te,oe,U,Fe,Ze),xe=new rx(te,Gt,lt),ge=new q1(je),ve=new yv(b,k,qt,Gt,Fe,ge),Pe=new Gv(b,je),Ne=new bv,pe=new Cv(qt),q=new G1(b,k,ze,we,y,l),Be=new Dv(b,we,Gt),Je=new Vv(te,Ze,Gt,ze),he=new H1(te,qt,Ze),Ue=new ix(te,qt,Ze),Ze.programs=ve.programs,b.capabilities=Gt,b.extensions=qt,b.properties=je,b.renderLists=Ne,b.shadowMap=Be,b.state=ze,b.info=Ze}f!==on&&(F=new lx(f,t.width,t.height,o,s,r));let Re=new $h(b,te);this.xr=Re,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let O=qt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=qt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(O){O!==void 0&&(be=O,this.setSize(ye,Ae,!1))},this.getSize=function(O){return O.set(ye,Ae)},this.setSize=function(O,K,ce=!0){if(Re.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=O,Ae=K,t.width=Math.floor(O*be),t.height=Math.floor(K*be),ce===!0&&(t.style.width=O+"px",t.style.height=K+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,O,K)},this.getDrawingBufferSize=function(O){return O.set(ye*be,Ae*be).floor()},this.setDrawingBufferSize=function(O,K,ce){ye=O,Ae=K,be=ce,t.width=Math.floor(O*ce),t.height=Math.floor(K*ce),this.setViewport(0,0,O,K)},this.setEffects=function(O){if(f===on){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let K=0;K<O.length;K++)if(O[K].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(se)},this.getViewport=function(O){return O.copy(Ce)},this.setViewport=function(O,K,ce,ae){O.isVector4?Ce.set(O.x,O.y,O.z,O.w):Ce.set(O,K,ce,ae),ze.viewport(se.copy(Ce).multiplyScalar(Bn()).round())},this.getScissor=function(O){return O.copy(tt)},this.setScissor=function(O,K,ce,ae){O.isVector4?tt.set(O.x,O.y,O.z,O.w):tt.set(O,K,ce,ae),ze.scissor(fe.copy(tt).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(O){ze.setScissorTest(yt=O)},this.setOpaqueSort=function(O){_e=O},this.setTransparentSort=function(O){Qe=O},this.getClearColor=function(O){return O.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(O=!0,K=!0,ce=!0){let ae=0;if(O){let j=!1;if(J!==null){let Le=J.texture.format;j=d.has(Le)}if(j){let Le=J.texture.type,qe=u.has(Le),Oe=q.getClearColor(),Ge=q.getClearAlpha(),Xe=Oe.r,ct=Oe.g,xt=Oe.b;qe?(A[0]=Xe,A[1]=ct,A[2]=xt,A[3]=Ge,te.clearBufferuiv(te.COLOR,0,A)):(L[0]=Xe,L[1]=ct,L[2]=xt,L[3]=Ge,te.clearBufferiv(te.COLOR,0,L))}else ae|=te.COLOR_BUFFER_BIT}K&&(ae|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ae|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&te.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),g=O},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),q.dispose(),Ne.dispose(),pe.dispose(),lt.dispose(),je.dispose(),k.dispose(),we.dispose(),oe.dispose(),Fe.dispose(),Je.dispose(),ve.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",ns),Re.removeEventListener("sessionend",ka),Hn.stop()};function et(O){O.preventDefault(),ra("WebGLRenderer: Context Lost."),T=!0}function it(){ra("WebGLRenderer: Context Restored."),T=!1;let O=Ze.autoReset,K=Be.enabled,ce=Be.autoUpdate,ae=Be.needsUpdate,j=Be.type;mt(),Ze.autoReset=O,Be.enabled=K,Be.autoUpdate=ce,Be.needsUpdate=ae,Be.type=j}function ke(O){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Nt(O){let K=O.target;K.removeEventListener("dispose",Nt),ln(K)}function ln(O){ti(O),je.remove(O)}function ti(O){let K=je.get(O).programs;K!==void 0&&(K.forEach(function(ce){ve.releaseProgram(ce)}),O.isShaderMaterial&&ve.releaseShaderCache(O))}this.renderBufferDirect=function(O,K,ce,ae,j,Le){K===null&&(K=Un);let qe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Oe=Ga(O,K,ce,ae,j);ze.setMaterial(ae,qe);let Ge=ce.index,Xe=1;if(ae.wireframe===!0){if(Ge=oe.getWireframeAttribute(ce),Ge===void 0)return;Xe=2}let ct=ce.drawRange,xt=ce.attributes.position,Ke=ct.start*Xe,St=(ct.start+ct.count)*Xe;Le!==null&&(Ke=Math.max(Ke,Le.start*Xe),St=Math.min(St,(Le.start+Le.count)*Xe)),Ge!==null?(Ke=Math.max(Ke,0),St=Math.min(St,Ge.count)):xt!=null&&(Ke=Math.max(Ke,0),St=Math.min(St,xt.count));let tn=St-Ke;if(tn<0||tn===1/0)return;Fe.setup(j,ae,Oe,ce,Ge);let It,Ot=he;if(Ge!==null&&(It=U.get(Ge),Ot=Ue,Ot.setIndex(It)),j.isMesh)ae.wireframe===!0?(ze.setLineWidth(ae.wireframeLinewidth*Bn()),Ot.setMode(te.LINES)):Ot.setMode(te.TRIANGLES);else if(j.isLine){let pn=ae.linewidth;pn===void 0&&(pn=1),ze.setLineWidth(pn*Bn()),j.isLineSegments?Ot.setMode(te.LINES):j.isLineLoop?Ot.setMode(te.LINE_LOOP):Ot.setMode(te.LINE_STRIP)}else j.isPoints?Ot.setMode(te.POINTS):j.isSprite&&Ot.setMode(te.TRIANGLES);if(j.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let pn=j._multiDrawStarts,Ye=j._multiDrawCounts,Mn=j._multiDrawCount,Ct=Ge?U.get(Ge).bytesPerElement:1,ni=je.get(ae).currentProgram.getUniforms();for(let mn=0;mn<Mn;mn++)ni.setValue(te,"_gl_DrawID",mn),Ot.render(pn[mn]/Ct,Ye[mn])}else if(j.isInstancedMesh)Ot.renderInstances(Ke,tn,j.count);else if(ce.isInstancedBufferGeometry){let pn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ye=Math.min(ce.instanceCount,pn);Ot.renderInstances(Ke,tn,Ye)}else Ot.render(Ke,tn)};function Js(O,K,ce,ae){g!==null&&O.isNodeMaterial&&g.setObject(ae,O),Wt===!0&&ge.setState(O,ce,!1),O.transparent===!0&&O.side===xn&&O.forceSinglePass===!1?(O.side=Ln,O.needsUpdate=!0,di(O,K,ae),O.side=As,O.needsUpdate=!0,di(O,K,ae),O.side=xn):di(O,K,ae)}this.compile=function(O,K,ce=null){ce===null&&(ce=O),g!==null&&g.renderStart(O,K,ce),R=pe.get(ce),R.init(K),w.push(R),ce.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),O!==ce&&O.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),R.setupLights(),g!==null&&g.updateLights(R.state.lightsArray),dn=this.localClippingEnabled,Wt=ge.init(this.clippingPlanes,dn),Wt===!0&&ge.setGlobalState(this.clippingPlanes,K),g!==null&&Be.render(R.state.shadowsArray,ce,K);let ae=new Set;return O.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Le=j.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){let Oe=Le[qe];Js(Oe,ce,K,j),ae.add(Oe)}else Js(Le,ce,K,j),ae.add(Le)}),R=w.pop(),g!==null&&g.renderEnd(),ae},this.compileAsync=function(O,K,ce=null){let ae=this.compile(O,K,ce);return new Promise(j=>{function Le(){if(ae.forEach(function(qe){let Ge=je.get(qe).currentProgram;(Ge===void 0||Ge.isReady())&&ae.delete(qe)}),ae.size===0){j(O);return}setTimeout(Le,10)}qt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Qs=null;function za(O){Qs&&Qs(O)}function ns(){Hn.stop()}function ka(){Hn.start()}let Hn=new pd;Hn.setAnimationLoop(za),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(O){Qs=O,Re.setAnimationLoop(O),O===null?Hn.stop():Hn.start()},Re.addEventListener("sessionstart",ns),Re.addEventListener("sessionend",ka),this.render=function(O,K){if(K!==void 0&&K.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;g!==null&&g.renderStart(O,K);let ce=Re.enabled===!0&&Re.isPresenting===!0,ae=F!==null&&(J===null||ce)&&F.begin(b,J);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(K),K=Re.getCamera()),O.isScene===!0&&O.onBeforeRender(b,O,K,J),R=pe.get(O,w.length),R.init(K),R.state.textureUnits=lt.getTextureUnits(),w.push(R),gt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Ht.setFromArrayCamera(K):dt.setFromProjectionMatrix(gt,ri,K.reversedDepth),dn=this.localClippingEnabled,Wt=ge.init(this.clippingPlanes,dn),E=Ne.get(O,p.length),E.init(),p.push(E),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let qe=b.xr.getDepthSensingMesh();qe!==null&&js(qe,K,-1/0,b.sortObjects)}js(O,K,0,b.sortObjects),E.finish(),g!==null&&g.updateLights(R.state.lightsArray),b.sortObjects===!0&&E.sort(_e,Qe),On=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,On&&q.addToRenderList(E,O),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&ge.beginShadows();let j=R.state.shadowsArray;if(Be.render(j,O,K),Wt===!0&&ge.endShadows(),(ae&&F.hasRenderPass())===!1){let qe=E.opaque,Oe=E.transmissive;if(R.setupLights(),K.isArrayCamera){let Ge=K.cameras;if(Oe.length>0)for(let Xe=0,ct=Ge.length;Xe<ct;Xe++){let xt=Ge[Xe];er(qe,Oe,O,xt)}On&&q.render(O);for(let Xe=0,ct=Ge.length;Xe<ct;Xe++){let xt=Ge[Xe];Vr(E,O,xt,xt.viewport)}}else Oe.length>0&&er(qe,Oe,O,K),On&&q.render(O),Vr(E,O,K)}J!==null&&V===0&&(lt.updateMultisampleRenderTarget(J),lt.updateRenderTargetMipmap(J)),ae&&F.end(b),O.isScene===!0&&O.onAfterRender(b,O,K),Fe.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(R=w[w.length-1],lt.setTextureUnits(R.state.textureUnits),Wt===!0&&ge.setGlobalState(b.clippingPlanes,R.state.camera)):R=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,g!==null&&g.renderEnd()};function js(O,K,ce,ae){if(O.visible===!1)return;if(O.layers.test(K.layers)){if(O.isGroup)ce=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(K);else if(O.isLight)R.pushLight(O),O.castShadow&&R.pushShadow(O);else if(O.isSprite){let qe=K.isArrayCamera?Ht:dt;if(!O.frustumCulled||O.intersectsFrustum(qe)){ae&&un.setFromMatrixPosition(O.matrixWorld).applyMatrix4(gt);let Oe=we.update(O),Ge=O.material;Ge.visible&&E.push(O,Oe,Ge,ce,un.z,null,K)}}else if(O.isMesh||O.isLine||O.isPoints){let qe=K.isArrayCamera?Ht:dt;if(!O.frustumCulled||O.intersectsFrustum(qe)){let Oe=we.update(O),Ge=O.material;if(ae&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),un.copy(O.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),un.copy(Oe.boundingSphere.center)),un.applyMatrix4(O.matrixWorld).applyMatrix4(gt)),Array.isArray(Ge)){let Xe=Oe.groups;for(let ct=0,xt=Xe.length;ct<xt;ct++){let Ke=Xe[ct],St=Ge[Ke.materialIndex];St&&St.visible&&E.push(O,Oe,St,ce,un.z,Ke,K)}}else Ge.visible&&E.push(O,Oe,Ge,ce,un.z,null,K)}}}let Le=O.children;for(let qe=0,Oe=Le.length;qe<Oe;qe++)js(Le[qe],K,ce,ae)}function Vr(O,K,ce,ae){let{opaque:j,transmissive:Le,transparent:qe}=O;R.setupLightsView(ce),Wt===!0&&ge.setGlobalState(b.clippingPlanes,ce),ae&&ze.viewport(se.copy(ae)),j.length>0&&Ps(j,K,ce),Le.length>0&&Ps(Le,K,ce),qe.length>0&&Ps(qe,K,ce),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function er(O,K,ce,ae){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ae.id]===void 0){let Ke=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ae.id]=new hn(1,1,{generateMipmaps:!0,type:Ke?bi:on,minFilter:li,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Le=R.state.transmissionRenderTarget[ae.id],qe=ae.viewport||se;Le.setSize(qe.z*b.transmissionResolutionScale,qe.w*b.transmissionResolutionScale);let Oe=b.getRenderTarget(),Ge=b.getActiveCubeFace(),Xe=b.getActiveMipmapLevel();b.setRenderTarget(Le),b.getClearColor($),le=b.getClearAlpha(),le<1&&b.setClearColor(16777215,.5),b.clear(),On&&q.render(ce);let ct=b.toneMapping;b.toneMapping=Li;let xt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),R.setupLightsView(ae),Wt===!0&&ge.setGlobalState(b.clippingPlanes,ae),Ps(O,ce,ae),lt.updateMultisampleRenderTarget(Le),lt.updateRenderTargetMipmap(Le),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let St=0,tn=K.length;St<tn;St++){let It=K[St],{object:Ot,geometry:pn,material:Ye,group:Mn}=It;if(Ye.side===xn&&Ot.layers.test(ae.layers)){let Ct=Ye.side;Ye.side=Ln,Ye.needsUpdate=!0,tr(Ot,ce,ae,pn,Ye,Mn),Ye.side=Ct,Ye.needsUpdate=!0,Ke=!0}}Ke===!0&&(lt.updateMultisampleRenderTarget(Le),lt.updateRenderTargetMipmap(Le))}b.setRenderTarget(Oe,Ge,Xe),b.setClearColor($,le),xt!==void 0&&(ae.viewport=xt),b.toneMapping=ct}function Ps(O,K,ce){let ae=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Le=O.length;j<Le;j++){let qe=O[j],{object:Oe,geometry:Ge,group:Xe}=qe,ct=qe.material;ct.allowOverride===!0&&ae!==null&&(ct=ae),Oe.layers.test(ce.layers)&&tr(Oe,K,ce,Ge,ct,Xe)}}function tr(O,K,ce,ae,j,Le){g!==null&&j.isNodeMaterial&&g.setObject(O,j),O.onBeforeRender(b,K,ce,ae,j,Le),O.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),j.onBeforeRender(b,K,ce,ae,O,Le),j.transparent===!0&&j.side===xn&&j.forceSinglePass===!1?(j.side=Ln,j.needsUpdate=!0,b.renderBufferDirect(ce,K,ae,j,O,Le),j.side=As,j.needsUpdate=!0,b.renderBufferDirect(ce,K,ae,j,O,Le),j.side=xn):b.renderBufferDirect(ce,K,ae,j,O,Le),O.onAfterRender(b,K,ce,ae,j,Le)}function Ui(O){let K=0;for(let ce of O)ce.texture!==null&&K++;return K}function di(O,K,ce){K.isScene!==!0&&(K=Un);let ae=je.get(O),j=R.state.lights,Le=R.state.shadowsArray,qe=j.state.version,Oe=ve.getParameters(O,j.state,Le,K,ce,R.state.lightProbeGridArray),Ge=ve.getProgramCacheKey(Oe),Xe=ae.programs;ae.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?K.environment:null,ae.fog=K.fog;let ct=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ae.envMap=k.get(O.envMap||ae.environment,ct),ae.envMapRotation=ae.environment!==null&&O.envMap===null?K.environmentRotation:O.envMapRotation,Xe===void 0&&(O.addEventListener("dispose",Nt),Xe=new Map,ae.programs=Xe,ae.programVariants=new Map);let xt=Xe.get(Ge);if(xt!==void 0){if(ae.currentProgram===xt&&ae.lightsStateVersion===qe)return zn(O,Oe),xt}else Oe.uniforms=ve.getUniforms(O),g!==null&&O.isNodeMaterial&&g.build(O,ce,Oe),O.onBeforeCompile(Oe,b),xt=ve.acquireProgram(Oe,Ge),Xe.set(Ge,xt),ae.uniforms=Oe.uniforms;let Ke=ae.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ke.clippingPlanes=ge.uniform),zn(O,Oe),ae.needsLights=gc(O),ae.lightsStateVersion=qe,ae.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.lightProbe.value=j.state.probe,Ke.sunLights.value=j.state.sun,Ke.sunLightShadows.value=j.state.sunShadow,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.sunShadowMatrix.value=j.state.sunShadowMatrix,Ke.sunShadowCascade.value=j.state.sunShadowCascade,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),ae.numLightProbeGrids=Ui(R.state.lightProbeGridArray),ae.currentProgram=xt,ae.uniformsList=null,xt}function Oi(O,K,ce,ae,j){let Le=je.get(O),qe=Le.currentProgram.id+","+ae+","+j,Oe=Le.programVariants.get(qe);return Oe===void 0?(Oe=di(O,K,ce),Le.programVariants.set(qe,Oe)):(Le.currentProgram=Oe,Le.uniformsList=null,Le.outputColorSpace=ae,Le.toneMapping=j),Oe}function nr(O){if(O.uniformsList===null){let K=O.currentProgram.getUniforms();O.uniformsList=Br.seqWithValue(K.seq,O.uniforms)}return O.uniformsList}function zn(O,K){let ce=je.get(O);ce.outputColorSpace=K.outputColorSpace,ce.batching=K.batching,ce.batchingColor=K.batchingColor,ce.instancing=K.instancing,ce.instancingColor=K.instancingColor,ce.instancingMorph=K.instancingMorph,ce.skinning=K.skinning,ce.morphTargets=K.morphTargets,ce.morphNormals=K.morphNormals,ce.morphColors=K.morphColors,ce.morphTargetsCount=K.morphTargetsCount,ce.numClippingPlanes=K.numClippingPlanes,ce.numIntersection=K.numClipIntersection,ce.vertexAlphas=K.vertexAlphas,ce.vertexTangents=K.vertexTangents,ce.toneMapping=K.toneMapping}function Ga(O,K,ce,ae,j){K.isScene!==!0&&(K=Un),lt.resetTextureUnits();let Le=K.fog,qe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?K.environment:null,Oe=J===null?b.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Et.workingColorSpace,Ge=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Xe=k.get(ae.envMap||qe,Ge),ct=ae.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,xt=!!ce.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ke=!!ce.morphAttributes.position,St=!!ce.morphAttributes.normal,tn=!!ce.morphAttributes.color,It=Li;ae.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(It=b.toneMapping);let Ot=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,pn=Ot!==void 0?Ot.length:0,Ye=je.get(ae),Mn=R.state.lights;if(Wt===!0&&(dn===!0||O!==Q)){let Xt=O===Q&&ae.id===X;ge.setState(ae,O,Xt)}let Ct=!1,ni=!1;ae.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Mn.state.version||j.isBatchedMesh&&Ye.batching===!1||!j.isBatchedMesh&&Ye.batching===!0||j.isBatchedMesh&&Ye.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ye.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ye.instancing===!1||!j.isInstancedMesh&&Ye.instancing===!0||j.isSkinnedMesh&&Ye.skinning===!1||!j.isSkinnedMesh&&Ye.skinning===!0||j.isInstancedMesh&&Ye.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ye.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ye.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ye.instancingMorph===!1&&j.morphTexture!==null||Ye.envMap!==Xe||ae.fog===!0&&Ye.fog!==Le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ge.numPlanes||Ye.numIntersection!==ge.numIntersection)||Ye.vertexAlphas!==ct||Ye.vertexTangents!==xt||Ye.morphTargets!==Ke||Ye.morphNormals!==St||Ye.morphColors!==tn||Ye.morphTargetsCount!==pn||Ye.numLightProbeGrids!==Ui(R.state.lightProbeGridArray)?Ct=!0:(Ye.outputColorSpace!==Oe||Ye.toneMapping!==It)&&(ni=!0):(Ct=!0,Ye.__version=ae.version);let mn=Ye.currentProgram;(Ct===!0||ni===!0)&&(mn=ni===!0?Oi(ae,K,j,Oe,It):di(ae,K,j),g&&ae.isNodeMaterial&&g.onUpdateProgram(ae,mn,Ye));let Bi=!1,mi=!1,ii=!1,bt=mn.getUniforms(),Lt=Ye.uniforms;if(ze.useProgram(mn.program)&&(Bi=!0,mi=!0,ii=!0),ae.id!==X&&(X=ae.id,mi=!0),Bi||Q!==O){ze.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),bt.setValue(te,"projectionMatrix",O.projectionMatrix),bt.setValue(te,"viewMatrix",O.matrixWorldInverse);let nn=bt.map.cameraPosition;nn!==void 0&&nn.setValue(te,Fn.setFromMatrixPosition(O.matrixWorld)),Gt.logarithmicDepthBuffer&&bt.setValue(te,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&bt.setValue(te,"isOrthographic",O.isOrthographicCamera===!0),Q!==O&&(Q=O,mi=!0,ii=!0)}if(Ye.needsLights&&(Mn.state.sunShadowMap.length>0&&bt.setValue(te,"sunShadowMap",Mn.state.sunShadowMap,lt),Mn.state.directionalShadowMap.length>0&&bt.setValue(te,"directionalShadowMap",Mn.state.directionalShadowMap,lt),Mn.state.spotShadowMap.length>0&&bt.setValue(te,"spotShadowMap",Mn.state.spotShadowMap,lt),Mn.state.pointShadowMap.length>0&&bt.setValue(te,"pointShadowMap",Mn.state.pointShadowMap,lt)),j.isSkinnedMesh){bt.setOptional(te,j,"bindMatrix"),bt.setOptional(te,j,"bindMatrixInverse");let Xt=j.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),bt.setValue(te,"boneTexture",Xt.boneTexture,lt))}j.isBatchedMesh&&(bt.setOptional(te,j,"batchingTexture"),bt.setValue(te,"batchingTexture",j._matricesTexture,lt),bt.setOptional(te,j,"batchingIdTexture"),bt.setValue(te,"batchingIdTexture",j._indirectTexture,lt),bt.setOptional(te,j,"batchingColorTexture"),j._colorsTexture!==null&&bt.setValue(te,"batchingColorTexture",j._colorsTexture,lt));let kn=ce.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&xe.update(j,ce,mn),(mi||Ye.receiveShadow!==j.receiveShadow)&&(Ye.receiveShadow=j.receiveShadow,bt.setValue(te,"receiveShadow",j.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&K.environment!==null&&(Lt.envMapIntensity.value=K.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=Wv()),mi){if(bt.setValue(te,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&pi(Lt,ii),Le&&ae.fog===!0&&Pe.refreshFogUniforms(Lt,Le),Pe.refreshMaterialUniforms(Lt,ae,be,Ae,R.state.transmissionRenderTarget[O.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Xt=C,nn=0;for(let cn of R.state.lightProbeGridArray)cn.texture!==null&&(Xt.textures[nn]=cn.texture,Xt.min[nn]=cn.boundingBox.min,Xt.max[nn]=cn.boundingBox.max,Xt.resolution[nn]=cn.resolution,nn++);for(let cn in Xt)Xt[cn].length=nn;Lt.probesSH.value=Xt.textures,Lt.probesMin.value=Xt.min,Lt.probesMax.value=Xt.max,Lt.probesResolution.value=Xt.resolution}Br.upload(te,nr(Ye),Lt,lt)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Br.upload(te,nr(Ye),Lt,lt),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&bt.setValue(te,"center",j.center),bt.setValue(te,"modelViewMatrix",j.modelViewMatrix),bt.setValue(te,"normalMatrix",j.normalMatrix),bt.setValue(te,"modelMatrix",j.matrixWorld),ae.uniformsGroups!==void 0){let Xt=ae.uniformsGroups;for(let nn=0,cn=Xt.length;nn<cn;nn++){let ir=Xt[nn];Je.update(ir,mn),Je.bind(ir,mn)}}return mn}function pi(O,K){O.ambientLightColor.needsUpdate=K,O.lightProbe.needsUpdate=K,O.sunLights.needsUpdate=K,O.sunLightShadows.needsUpdate=K,O.directionalLights.needsUpdate=K,O.directionalLightShadows.needsUpdate=K,O.pointLights.needsUpdate=K,O.pointLightShadows.needsUpdate=K,O.spotLights.needsUpdate=K,O.spotLightShadows.needsUpdate=K,O.rectAreaLights.needsUpdate=K,O.hemisphereLights.needsUpdate=K}function gc(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(O,K,ce){let ae=je.get(O);ae.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),je.get(O.texture).__webglTexture=K,je.get(O.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ce,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,K){let ce=je.get(O);ce.__webglFramebuffer=K,ce.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(O,K=0,ce=0){J=O,z=K,V=ce;let ae=null,j=!1,Le=!1;if(O){let Oe=je.get(O);if(Oe.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(te.FRAMEBUFFER,Oe.__webglFramebuffer),se.copy(O.viewport),fe.copy(O.scissor),ee=O.scissorTest,ze.viewport(se),ze.scissor(fe),ze.setScissorTest(ee),X=-1;return}else if(Oe.__webglFramebuffer===void 0)lt.setupRenderTarget(O);else if(Oe.__hasExternalTextures)lt.rebindTextures(O,je.get(O.texture).__webglTexture,je.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ct=O.depthTexture;if(Oe.__boundDepthTexture!==ct){if(ct!==null&&je.has(ct)&&(O.width!==ct.image.width||O.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(O)}}let Ge=O.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Le=!0);let Xe=je.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Xe[K])?ae=Xe[K][ce]:ae=Xe[K],j=!0):O.samples>0&&lt.useMultisampledRTT(O)===!1?ae=je.get(O).__webglMultisampledFramebuffer:Array.isArray(Xe)?ae=Xe[ce]:ae=Xe,se.copy(O.viewport),fe.copy(O.scissor),ee=O.scissorTest}else se.copy(Ce).multiplyScalar(be).floor(),fe.copy(tt).multiplyScalar(be).floor(),ee=yt;if(ce!==0&&(ae=M),ze.bindFramebuffer(te.FRAMEBUFFER,ae)&&ze.drawBuffers(O,ae),ze.viewport(se),ze.scissor(fe),ze.setScissorTest(ee),j){let Oe=je.get(O.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,ce)}else if(Le){let Oe=K;for(let Ge=0;Ge<O.textures.length;Ge++){let Xe=je.get(O.textures[Ge]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+Ge,Xe.__webglTexture,ce,Oe)}}else if(O!==null&&ce!==0){let Oe=je.get(O.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Oe.__webglTexture,ce)}X=-1};function Pn(O){let K=je.get(O);return(K.__readFormat!==O.format||K.__readType!==O.type)&&(K.__readFormat=O.format,K.__readType=O.type,K.__formatReadable=Gt.textureFormatReadable(O.format),K.__typeReadable=Gt.textureTypeReadable(O.type)),K}this.readRenderTargetPixels=function(O,K,ce,ae,j,Le,qe,Oe=0){if(!(O&&O.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=je.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){ze.bindFramebuffer(te.FRAMEBUFFER,Ge);try{let Xe=O.textures[Oe],ct=Xe.format,xt=Xe.type;O.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Oe);let Ke=Pn(Xe);if(Ke.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=O.width-ae&&ce>=0&&ce<=O.height-j&&te.readPixels(K,ce,ae,j,Ie.convert(ct),Ie.convert(xt),Le)}finally{let Xe=J!==null?je.get(J).__webglFramebuffer:null;ze.bindFramebuffer(te.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(O,K,ce,ae,j,Le,qe,Oe=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=je.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(K>=0&&K<=O.width-ae&&ce>=0&&ce<=O.height-j){ze.bindFramebuffer(te.FRAMEBUFFER,Ge);let Xe=O.textures[Oe],ct=Xe.format,xt=Xe.type;O.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Oe);let Ke=Pn(Xe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,St),te.bufferData(te.PIXEL_PACK_BUFFER,Le.byteLength,te.STREAM_READ),te.readPixels(K,ce,ae,j,Ie.convert(ct),Ie.convert(xt),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null);let tn=J!==null?je.get(J).__webglFramebuffer:null;ze.bindFramebuffer(te.FRAMEBUFFER,tn);let It=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await Bf(te,It,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,St),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,Le),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer(St),te.deleteSync(It),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,K=null,ce=0){let ae=Math.pow(2,-ce),j=Math.floor(O.image.width*ae),Le=Math.floor(O.image.height*ae),qe=K!==null?K.x:0,Oe=K!==null?K.y:0;lt.setTexture2D(O,0),te.copyTexSubImage2D(te.TEXTURE_2D,ce,0,0,qe,Oe,j,Le),ze.unbindTexture()},this.copyTextureToTexture=function(O,K,ce=null,ae=null,j=0,Le=0){let qe,Oe,Ge,Xe,ct,xt,Ke,St,tn,It=O.isCompressedTexture?O.mipmaps[Le]:O.image;if(ce!==null)qe=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,Ge=ce.isBox3?ce.max.z-ce.min.z:1,Xe=ce.min.x,ct=ce.min.y,xt=ce.isBox3?ce.min.z:0;else{let bt=Math.pow(2,-j);qe=Math.floor(It.width*bt),Oe=Math.floor(It.height*bt),O.isDataArrayTexture?Ge=It.depth:O.isData3DTexture?Ge=Math.floor(It.depth*bt):Ge=1,Xe=0,ct=0,xt=0}ae!==null?(Ke=ae.x,St=ae.y,tn=ae.z):(Ke=0,St=0,tn=0);let Ot=Ie.convert(K.format),pn=Ie.convert(K.type),Ye;K.isData3DTexture?(lt.setTexture3D(K,0),Ye=te.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(lt.setTexture2DArray(K,0),Ye=te.TEXTURE_2D_ARRAY):(lt.setTexture2D(K,0),Ye=te.TEXTURE_2D),ze.activeTexture(te.TEXTURE0),ze.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,K.flipY),ze.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),ze.pixelStorei(te.UNPACK_ALIGNMENT,K.unpackAlignment);let Mn=ze.getParameter(te.UNPACK_ROW_LENGTH),Ct=ze.getParameter(te.UNPACK_IMAGE_HEIGHT),ni=ze.getParameter(te.UNPACK_SKIP_PIXELS),mn=ze.getParameter(te.UNPACK_SKIP_ROWS),Bi=ze.getParameter(te.UNPACK_SKIP_IMAGES);ze.pixelStorei(te.UNPACK_ROW_LENGTH,It.width),ze.pixelStorei(te.UNPACK_IMAGE_HEIGHT,It.height),ze.pixelStorei(te.UNPACK_SKIP_PIXELS,Xe),ze.pixelStorei(te.UNPACK_SKIP_ROWS,ct),ze.pixelStorei(te.UNPACK_SKIP_IMAGES,xt);let mi=O.isDataArrayTexture||O.isData3DTexture,ii=K.isDataArrayTexture||K.isData3DTexture;if(O.isDepthTexture){let bt=je.get(O),Lt=je.get(K),kn=je.get(bt.__renderTarget),Xt=je.get(Lt.__renderTarget);ze.bindFramebuffer(te.READ_FRAMEBUFFER,kn.__webglFramebuffer),ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let nn=0;nn<Ge;nn++)mi&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,je.get(O).__webglTexture,j,xt+nn),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,je.get(K).__webglTexture,Le,tn+nn)),te.blitFramebuffer(Xe,ct,Xe+qe,ct+Oe,Ke,St,Ke+qe,St+Oe,te.DEPTH_BUFFER_BIT,te.NEAREST);ze.bindFramebuffer(te.READ_FRAMEBUFFER,null),ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(j!==0||O.isRenderTargetTexture||je.has(O)){let bt=je.get(O),Lt=je.get(K);ze.bindFramebuffer(te.READ_FRAMEBUFFER,S),ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,D);for(let kn=0;kn<Ge;kn++)mi?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,bt.__webglTexture,j,xt+kn):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,bt.__webglTexture,j),ii?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Lt.__webglTexture,Le,tn+kn):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Lt.__webglTexture,Le),j!==0?te.blitFramebuffer(Xe,ct,Xe+qe,ct+Oe,Ke,St,Ke+qe,St+Oe,te.COLOR_BUFFER_BIT,te.NEAREST):ii?te.copyTexSubImage3D(Ye,Le,Ke,St,tn+kn,Xe,ct,qe,Oe):te.copyTexSubImage2D(Ye,Le,Ke,St,Xe,ct,qe,Oe);ze.bindFramebuffer(te.READ_FRAMEBUFFER,null),ze.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else ii?O.isDataTexture||O.isData3DTexture?te.texSubImage3D(Ye,Le,Ke,St,tn,qe,Oe,Ge,Ot,pn,It.data):K.isCompressedArrayTexture?te.compressedTexSubImage3D(Ye,Le,Ke,St,tn,qe,Oe,Ge,Ot,It.data):te.texSubImage3D(Ye,Le,Ke,St,tn,qe,Oe,Ge,Ot,pn,It):O.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,Le,Ke,St,qe,Oe,Ot,pn,It.data):O.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,Le,Ke,St,It.width,It.height,Ot,It.data):te.texSubImage2D(te.TEXTURE_2D,Le,Ke,St,qe,Oe,Ot,pn,It);ze.pixelStorei(te.UNPACK_ROW_LENGTH,Mn),ze.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ct),ze.pixelStorei(te.UNPACK_SKIP_PIXELS,ni),ze.pixelStorei(te.UNPACK_SKIP_ROWS,mn),ze.pixelStorei(te.UNPACK_SKIP_IMAGES,Bi),Le===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&te.generateMipmap(Ye),ze.unbindTexture()},this.initRenderTarget=function(O){je.get(O).__webglFramebuffer===void 0&&lt.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?lt.setTextureCube(O,0):O.isData3DTexture?lt.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?lt.setTexture2DArray(O,0):lt.setTexture2D(O,0),ze.unbindTexture()},this.resetState=function(){z=0,V=0,J=null,ze.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Zh=`precision highp float;in vec2 vU;out vec4 o;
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
}`,nc=`
uniform sampler2D uSurface;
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
}`;var La=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];var Jt=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
uniform float uT,uMix,uPx,uGo,uQuality;uniform vec3 uSun,uSunC,uSkyC,uGndC,uHaze,uEye;uniform vec2 uFog;uniform mat4 uShF,uShN;uniform vec4 uShP;uniform sampler2DShadow uMapF,uMapN;uniform vec4 uCloud[7];uniform vec4 uYa;uniform vec2 uYb;
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
/* sunlight: a sharp shadow map around the place in view, a wide one for the whole country, and the soft shadows of the clouds */
float shade(vec3 p,vec3 N){
 float nl=1.-clamp(dot(N,uSun),0.,1.);vec3 q=(uShN*vec4(p+N*uShP.y*(1.+2.5*nl),1.)).xyz;float s;
 vec2 e=abs(q.xy-.5);
 if(max(e.x,e.y)<.49&&uShP.y>0.){q.z-=uShP.z;
 if(uQuality>.5){
   // Separable tent over 6 x 6 comparison samples, grouped into nine bilinear reads.
   vec2 t=q.xy/uShP.x-.5,b=floor(t),f=t-b;
   vec2 lo=3.-2.*f,hi=1.+2.*f;
   vec2 offL=-2.+(2.-f)/lo,offC=(2.+f)/5.,offR=2.+f/hi;
   vec3 x=(b.x+.5+vec3(offL.x,offC.x,offR.x))*uShP.x;
   vec3 y=(b.y+.5+vec3(offL.y,offC.y,offR.y))*uShP.x;
   vec3 wx=vec3(lo.x,5.,hi.x),wy=vec3(lo.y,5.,hi.y);
   s=0.;
   for(int i=0;i<3;i++)for(int j=0;j<3;j++)s+=wx[i]*wy[j]*texture(uMapN,vec3(x[i],y[j],q.z));
   return s/81.;
 }
 vec2 k=vec2(1.2,.5)*uShP.x;s=.25*(texture(uMapN,vec3(q.xy+k,q.z))+texture(uMapN,vec3(q.xy-k,q.z))+texture(uMapN,vec3(q.xy+vec2(-k.y,k.x),q.z))+texture(uMapN,vec3(q.xy+vec2(k.y,-k.x),q.z)));}
 else{q=(uShF*vec4(p+N*uShP.w*(1.+2.*nl),1.)).xyz;e=abs(q.xy-.5);if(max(e.x,e.y)>.499)return 1.;q.z-=.0006;s=texture(uMapF,q);}
 return s;}
float cloudy(vec3 p){vec2 q=p.xy-uSun.xy/uSun.z*(p.z-9.);float s=0.;for(int i=0;i<7;i++){vec4 c=uCloud[i];vec2 d=(q-c.xy)/vec2(c.z,c.z*.62);s=max(s,c.w*smoothstep(1.25,.25,length(d)));}return 1.-.42*s;}
vec3 lit(vec3 N,float ao,float sh){return mix(uGndC,uSkyC,N.z*.5+.5)*ao+uSunC*max(dot(N,uSun),0.)*sh;}
/* Filmic toe and shoulder in linear light. Share the inverse with the water pass. */
vec3 out3(vec3 c){
 c=max(c,0.)*.56;float l=dot(c,vec3(.30,.59,.11));
 c=max(mix(vec3(l),c,1.04),0.);c=c*(1.94*c+.085)/(c*(1.81*c+.51)+.092);
 return pow(clamp(c,0.,1.),vec3(.4545));
}
vec3 fromScreen(vec3 c){
 vec3 y=pow(clamp(c,0.,1.),vec3(2.2)),b=.51*y-.085,a=1.94-1.81*y;
 vec3 x=(b+sqrt(b*b+.368*a*y))/(1.12*a);
 return mix(vec3(dot(x,vec3(.30,.59,.11))),x,1./1.04);
}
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
`,ic=`#define TOWNS
${Jt}
in vec3 position;in vec2 aN;in float aC,aK,aS;in vec2 aU;in vec4 iP,iR,iA,iB;uniform mat4 uVP;uniform sampler2D uPal;uniform float uLight[14];
out vec3 vP,vN,vC;out vec2 vU;out float vS;flat out float vK,vL,vH,vG,vM;out vec3 vQ;
float ease(float x){x=clamp(x,0.,1.);float s=1.-x;return 1.-s*s*s*(1.-2.2*x*1.0);}
void main(){
 vec3 p=position*8.,n=octn(aN);float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):ease((uT-iR.z)*1.35);
 vG=iR.w<0.&&uT<iR.z?1.:0.;if(vG>.5)g=ease((uT+iR.w+2.)*1.8);      /* planned, not built yet */
#ifdef ROTOR
 #ifdef WHEEL
 float w=uT*ROTOR+iA.w*40.;
 #else
 float w=(uT+uGo)*ROTOR+iA.w*40.;          /* uGo: how far the wind of the hour has turned them more or less than usual */
 #endif
 float c=cos(w),s=sin(w);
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
}`,Td=`${Jt}
${nc}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH,vG,vM;out vec4 o;
float bar(float x,float w,float px){return smoothstep(w+px,w-px,abs(x));}
void main(){
 vec3 N=normalize(vN),dQ=fwidth(vQ);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP),C=vC,E=vec3(0.);float gl=0.,ao=vS;int k=int(vK+.5);
 vec3 micro=vec3(0.);vec4 grain=vec4(.5,.5,.5,1.);
 float detail=uQuality*(1.-smoothstep(20.,95.,length(uEye-vP)));
 if(uQuality>.5)grain=grainMap(vP,vQ*1.35,N,micro);
 if(vM>2.5){o=vec4(out3(haze(C,vP)),1.);return;}                              /* the dark line around a figure */
 if(vM>.5){                                                                 /* metal: it shows the sky, the ground and the sun */
  N=normalize(N+micro*(.11*detail));
  vec3 R=reflect(-V,N),env=mix(uGndC*1.2,uSkyC*1.5,smoothstep(-.45,.60,R.z))+uSunC*(.70*pow(max(dot(R,uSun),0.),4.)+2.2*pow(max(dot(R,uSun),0.),46.));float w=pow(1.-max(dot(N,V),0.),4.);
  vec3 c=mix(C,vec3(1.),w*.45)*env*mix(.55,1.,ao)+C*uSunC*max(dot(N,uSun),0.)*.62+C*vec3(1.,.80,.50)*uMix*(.30+.35*max(-N.y,0.));
  if(detail>0.)c=varnish(c,N,V,shade(vP,N)*cloudy(vP),.16+.26*grain.b,.72*detail,ao);
  c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);return;}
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
 else if(k>19){                                                             /* plasma shines by itself, by day too: 20 the disc of an arc (vU: how far from its middle), 21 methane, 22 CO2 */
  float w=uT*(k==20?29.:17.)+vH*40.,fl=1.+.09*sin(w+vQ.z*11.)+.07*sin(w*1.73+vQ.x*17.),core;vec3 p=k==20?vec3(1.,.60,.26):k==21?vec3(1.,.09,.52):vec3(.07,.27,1.);
  if(k==20){float r=length(vU)/32.,a=atan(vU.y,vU.x+1e-5),e=.90+.035*sin(a*9.+uT*7.)+.030*sin(a*5.-uT*11.);core=1.-smoothstep(.05,.80,r);p=mix(p,vec3(.55,.30,1.),smoothstep(e-.22,e,r));fl*=1.-.9*smoothstep(e,e+.07,r);}
  else core=.62*pow(max(dot(N,V),0.),7.);
  C=vec3(0.);E=mix(p,vec3(1.,.96,.92),.03+.80*core)*fl*mix(k==20?1.25:1.05,k==20?2.2:1.35,uMix);}
 else C*=.965+.07*hash(floor(vQ.xy*23.+vQ.z*17.));
#if !defined(ROTOR)&&!defined(FLOATS)&&!defined(MOVES)
 if(uYa.w>0.){float top=k==15?(fall?smoothstep(.30,.95,N.z)*.72*step(.62,twig):smoothstep(.0,.85,N.z)*(.35+.55*step(.42,hash3(floor(vQ*13.))))):smoothstep(.28,.60,N.z)*(k==8?.30:k==17||k==13||k==14||k>19?0.:.96),n=uYa.w<1.?patch2(vP.xy*5.3)*.62+patch2(vP.yx*13.7+3.)*.38:.5;top*=white(clamp(n*1.5-.25,0.,1.));C=mix(C,SNOW*(.93+.10*n),top);ao=mix(ao,1.,top*.35);gl*=1.-top;}
#endif
 float sh=dot(N,uSun)>0.?shade(vP,N)*cloudy(vP):0.;
 float rough=.64,coat=0.;
 if(detail>0.&&k!=13&&k!=14&&k!=15&&k<20){
   float glass=clamp(gl*1.65,0.,1.);
   float strength=k==6||k==10?.43:k==7?.54:k==8?.055:.24;
   N=normalize(N+micro*detail*strength*(1.-.91*glass));
   ao*=mix(1.,grain.a,detail*(1.-glass));
   C*=1.+detail*(.5-grain.b)*.26*(1.-glass);
   rough=clamp(mix(k==6||k==10?.52:.76,.235,glass)+.58*(grain.b-.5),.17,.95);
   coat=detail*max(glass,k==6||k==10?.39:k==8?.76:k==7?0.:.10);
 }
 vec3 L=lit(N,ao,sh);if(k==15||k==16)L+=uSunC*max(-dot(N,uSun),0.)*.18;
 L+=vec3(1.,.62,.30)*uMix*vL*.34*smoothstep(1.1,.0,vQ.z)*(.35+.65*(1.-abs(N.z)))*step(vK,12.5);      /* street light on the walls */
 vec3 c=C*L+E;
 if(gl>0.){vec3 R=reflect(-V,N);float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);vec3 sky=mix(uHaze*1.05,uSkyC*1.15,smoothstep(-.1,.8,R.z));c=mix(c,sky*ao,clamp(F*gl*1.3+.10*gl,0.,.8)*(k==4?1.:.75))+uSunC*pow(max(dot(R,uSun),0.),90.)*sh*gl*2.2;}
 else c+=uSunC*.018*pow(max(dot(reflect(-V,N),uSun),0.),12.)*sh;
 if(coat>0.)c=varnish(c,N,V,sh,rough,coat,ao);
 c=veil(c,vP.xy,1.);
 /* a plan is no building: every second point is left out, and the rest is light */
 if(vG>.5){if(mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<.5)discard;c=mix(c,vec3(.62,.92,1.25)*(.9+.12*sin(uT*3.))*mix(1.,.6,uMix),.58);}
 o=vec4(out3(haze(c,vP)),1.);
}`,Ad=`${Jt}
in vec3 position;in vec2 aO;in vec4 aC,aB,iP,iR,iA;uniform mat4 uVP;uniform vec4 uL,uJ,uK;uniform float uLight[14];out vec3 vP,vN,vC,vRest;out float vL,vG;
/* forwards by the angle a around the point m */
vec2 fwd(vec2 q,vec2 m,float a){float s=sin(a),c=cos(a);q-=m;return m+vec2(c*q.x+s*q.y,c*q.y-s*q.x);}
void main(){
 vRest=uL.xyz+position*uL.w;vec3 q=vRest,n=octn(max(aO,-1.));int l=int(aB.x+.5),act=int(iR.w+.5);float f=iR.z,s=sin(f),c=cos(f),h=.5+.5*s,d=l==1||l==3?1.:-1.;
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
}`,Ed=`${Jt}
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC,vRest;out float vL,vG;
void main(){
 vRest=uL.xyz+position*uL.w;vec4 q=vec4(vRest,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,Jh=`${Jt}
${nc}
in vec3 vP,vN,vC,vRest;in float vL,vG;out vec4 o;
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP);float sh=shade(vP,N)*cloudy(vP),g=vG*vG;
 float facing=clamp(dot(N,V),0.,1.),edge=1.-facing;
 vec3 scatter=vec3(0.);
 if(uQuality>.5){
   vec3 fibres;vec4 weave=grainMap(vP,vRest*.75,N,fibres);
   float warm=smoothstep(.04,.27,vC.r-vC.b)*smoothstep(.07,.22,vC.g);
   N=normalize(N+fibres*mix(.17,.075,warm));
   // Approximate single scattering through a rounded section of the figure.
   // Shorter chords transmit more of the warm rim of the sun.
   float nl=dot(N,uSun),path=2.*max(.05,facing)*(.55+.45*abs(nl));
   vec3 transmission=exp(-path*mix(vec3(3.2),vec3(1.3,2.4,3.8),warm));
   float back=max(0.,-nl)*(.3+.7*max(0.,-dot(V,uSun)));
   scatter=transmission*uSunC*back*mix(.12,.6,sh)*(.38+.45*warm)
           +vC*uSunC*max(0.,1.-abs(nl)*3.)*.085*sh;
   scatter+=uSkyC*pow(edge,4.)*weave.b*.13;
   g=clamp(g+(weave.b-.5)*.24,0.,1.);
 }
 vec3 L=mix(uGndC,uSkyC,N.z*.5+.5)*1.12+uSunC*(.16+.84*max(dot(N,uSun),0.)*mix(.35,1.,sh))+vec3(1.,.66,.36)*uMix*(.16+.45*vL)*(.6+.4*N.z);
 float r=pow(1.-max(dot(N,V),0.),3.);vec3 c=vC*L+scatter+uSkyC*r*.20*(1.-uMix*.5)+uSunC*pow(max(dot(normalize(uSun+V),N),0.),mix(10.,140.,g))*(.03+.40*g)*sh;
 c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);
}`,Rd=Jh,Qh="precision highp float;out vec4 o;void main(){o=vec4(1.);}",Na=`${Jt}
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
 gl_Position=uVP*vec4(vP,1.);}`,jh=`${Jt}
${nc}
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
 if(uQuality>.5){
   vec3 micro;vec4 sand=grainMap(vP,vP*.39,N,micro);
   float nearMask=(1.-smoothstep(28.,130.,length(uEye-vP)))*(1.-om);
   N=normalize(N+micro*.33*nearMask);ao*=mix(1.,sand.a,.75*nearMask);
   C*=1.+nearMask*(.50-sand.b)*.33;
 }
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
}`,Cd=`${Jt}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;vP.z+=uRs.y;gl_Position=uVP*vec4(vP,1.);}`,Pd=`${Jt}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave,uOldT,uBase;uniform vec4 uBoxS;uniform vec4 uFrame;
uniform sampler2D uMirror;uniform mat4 uMirrorVP;uniform float uMirrorAmount;uniform vec3 uRight;
/* the drawings on the sea of the old map (old.js): middle, half size, which one (below zero: it looks the other way) */
const vec4 INKS[${La.length}]=vec4[${La.length}](${La.map(i=>`vec4(${i.map(e=>e.toFixed(1))})`)});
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
 c=C*L+sky*F*.9;
 if(uMirrorAmount>0.){
  /* The mirror contains opaque land, ships and houses. Clear pixels and the
     margins of the last camera view give way to the sky above. */
  vec4 p=uMirrorVP*vec4(vP,1.);
  vec2 st=.5+.5*p.xy/max(p.w,.001);
  vec2 slope=vec2(dot(N.xy,uRight.xy),dot(N.xy,vec2(-uRight.y,uRight.x)));
  st+=slope*vec2(.042,.095)*mix(.32,1.,smoothstep(.0,1.3,d));
  float mask=1.-smoothstep(.455,.5,max(abs(st.x-.5),abs(st.y-.5)));
  vec4 mirror=textureLod(uMirror,st,0.);
  vec3 reflected=fromScreen(mirror.rgb/max(.001,mirror.a));
  c=mix(c,mix(C*L,reflected,min(.94,.24+.85*F)),mask*mirror.a*uMirrorAmount);
 }
 c+=uSunC*pow(max(dot(R,uSun),0.),mix(26.,80.,calm))*sh*mix(.010,.14+.8*max(w2.z,0.),calm)*mix(.30,.62,smoothstep(.09,.03,px));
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
}`,Id=`#define TOWNS
${Jt}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.28,.9,uFar)/gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,Ld=`${Jt}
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
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,Nd=`${Jt}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,Dd=`${Jt}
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
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,Fd=`${Jt}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Ud=`${Jt}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,Od=`${Jt}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Bd=`${Jt}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,zd=`#define TOWNS
${Jt}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,kd=`${Jt}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,Gd=`${Jt}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+.04);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*(iS.w<0.?.10:.45*max(1.,r))/gl_Position.w;}`,Vd=`${Jt}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,Hd=`${Jt}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec4 uFl;uniform vec2 uFk;out vec2 vU;flat out vec3 vC;flat out float vA;
void main(){float t=uT,k=uFk.y,f=mix(.050,.034,k)*(.75+.5*iS.w);vec3 p=iS.xyz;p.z=fract(p.z-t*f);p.xy=fract(p.xy+vec2(.020,-.007)*t*(.6+.8*iS.w)+.012*vec2(sin(t*1.3+iS.w*40.),cos(t*1.1+iS.z*50.))-uFl.xy/uFl.w)-.5;
 vec3 q=vec3(uFl.xy+p.xy*uFl.w,uFl.z+p.z*uFl.w*.46);float e=max(abs(p.x),abs(p.y)),s=uFl.w*mix(.0021,.0022,k)*(.6+.8*iS.w),a=t*(1.4+2.*iS.w)+iS.x*40.;vU=position.xy;vec2 d=position.xy;if(k>.5)d=vec2(d.x*cos(a)-d.y*sin(a),(d.x*sin(a)+d.y*cos(a))*(.35+.65*abs(sin(a*.7))));
 vC=k>.5?(iS.w<.4?vec3(.62,.34,.05):iS.w<.75?vec3(.58,.20,.04):vec3(.42,.12,.04)):vec3(1.,1.02,1.05);vA=step(iS.y,uFk.x)*smoothstep(.5,.40,e)*smoothstep(0.,.06,p.z)*smoothstep(1.,.85,p.z);
 gl_Position=uVP*vec4(q+(uRight*d.x+uUp*d.y)*s,1.);if(vA<=.01)gl_Position=vec4(2.,2.,2.,1.);}`,Wd=`${Jt}
in vec2 vU;flat in vec3 vC;flat in float vA;out vec4 o;uniform vec2 uFk;void main(){float d=length(uFk.y>.5?vU*vec2(1.,1.5):vU),a=smoothstep(1.,uFk.y>.5?.8:.25,d)*vA*mix(.92,.95,uFk.y);o=vec4(vC*mix(vec3(.95),vec3(.50,.56,.70),uMix)*a,a);}`,qd=`#define TOWNS
${Jt}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out vec4 vL;void main(){vU=position.xy;int w=int(iS.w+.5),c=w>99?(w-100)/20:-1,t=c<0?w:(w-100)%20;vec3 sw=swell(iS.xy,t);vec2 lf=lift(iS.xy,sw.xy,t);
 /* above a town the shine of its windows at night; above a plasma plant that of its flame, by day too */
 vL=c<0?vec4(vec3(1.,.60,.26)*uLight[t]*uMix*(1.+.9*uFar)*.23,2.6*(1.+.8*uFar)):vec4((c==0?vec3(1.,.62,.32):c==1?vec3(1.,.28,.70):vec3(.28,.50,1.))*mix(.34,.62,uMix)*(1.+.08*sin(uT*17.+iS.x*7.)+.06*sin(uT*29.+iS.y*5.))*(1.+.7*uFar),1.25*(1.+3.4*uFar));
 vL.rgb*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*vL.w;gl_Position=uVP*vec4(p,1.);if(vL.r+vL.b<.003)gl_Position=vec4(2.,2.,2.,1.);}`,Xd="precision highp float;in vec2 vU;flat in vec4 vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vL.rgb*d*d,0.);}",Yd=`${Jt}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,eu="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Kd=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,$d=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,Zd="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",Jd="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",Qd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",jd=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;var hi=[1,1,1],qv=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],tp=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],np=[[.71,.33,.24],[.36,.4,.44]];function ip({make:i,box:e,round:t,tube:n,rod:s,quad:r,face:a}){let y=()=>{e(-.52,.52,0,1.04,-.72,.03,53,0,0,95),r([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],0,9,[250,250,250,250])};i("kai",()=>{y(),e(-.52,.52,-.016,.085,-.06,.052,8),e(-.52,.52,.092,.108,.034,.0375,28,0,0,235);for(let f of[.17,.68])e(-.52,.52,f-.028,f+.028,.034,.0365,10,0,0,230),e(-.52,.52,f-.009,f+.009,.036,.046,11,0,0,235);for(let f of[-.36,-.02,.32])n(1,[f,-.062,-.15],.082,.082,.046,34,{n:9}),n(1,[f,-.066,-.15],.036,.036,.004,53,{n:7});for(let f of[-.26,.26])s([f,.035,.05],[f,.035,.105],.026,34,7),s([f,.035,.105],[f,.035,.122],.038,34,7,.034);e(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),i("apron",()=>{y(),e(-.004,.004,0,1.04,.034,.0352,9,0,0,225),e(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),i("coalheap",()=>{for(let[f,d,u,A]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])t([[u,0,34],[u*.86,A*.24,34],[u*.55,A*.62,34],[u*.24,A*.92,34],[0,A,34]],{x:f,y:d,n:7,sy:.92});e(-.6,.6,.33,.365,0,.13,19);for(let f of[-.6,.565])e(f,f+.035,-.3,.365,0,.13,19)}),i("goods",()=>{for(let[f,d,u,A]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])e(f-A/2,f+A/2,d-A/2,d+A/2,u,u+A,20+(u?1:0),0,.004);for(let[f,d]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])t([[.058,0,19],[.07,.075,20],[.07,.085,34],[.058,.16,19],[0,.16,20]],{x:f,y:d,n:9});for(let[f,d,u]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])t([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:f,y:d,z:u,n:8,sx:1.15,sy:.8})}),i("greentanks",()=>{for(let[f,d,u]of[[-.36,.1,.3],[.32,.14,.26]])t([[u*1.12,0,8],[u*1.12,.04,8],[u,.04,45],[u,.3,45],[u,.3,31],[u,.37,31],[u,.37,45],[u*.86,.47,45],[u*.5,.55,45],[0,.58,45]],{x:f,y:d,n:18}),s([f,d,.57],[f,d,.64],.014,11,5);for(let f of[-.24,-.3]){n(0,[-.55,f,.07],.02,.02,1.1,f<-.27?11:31,{n:7});for(let d of[-.4,0,.4])e(d-.012,d+.012,f-.012,f+.012,0,.06,10)}s([-.36,-.2,.07],[-.36,-.24,.07],.02,31,6),s([.32,-.13,.07],[.32,-.24,.07],.02,31,6)}),i("windparts",()=>{for(let[f,d]of[[-.24,.14],[-.09,.14],[.06,.14]])s([-.8,f,d],[-.62,f,d],.034,0,8,.04),s([-.62,f,d],[.2,f,d+.012],.04,0,8,.026),s([.2,f,d+.012],[.82,f,d+.03],.026,0,8,.004);for(let f of[-.66,.1])e(f-.02,f+.02,-.3,.12,0,.105,28);for(let f of[-.44,.3]){n(0,[f-.3,.3,.115],.115,.11,.6,45,{n:14,cap:10});for(let d of[-.2,.2])e(f+d-.02,f+d+.02,.2,.4,0,.03,28)}}),i("motorship",()=>{let f=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],d=[.1,.17,.215,.225,.225,.18,.095,.006],u=A=>.155+.075*Math.max(0,(A-.35)/.77)**2+.03*Math.max(0,(-A-.6)/.5)**2;for(let A=0;A<f.length-1;A++){let[L,C]=[f[A],f[A+1]],[E,R]=[d[A],d[A+1]],p=u(L),w=u(C);for(let[F,b,T,g,M]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let S=b===1,D=S?p:b,z=S?w:b,V=X=>X*T,J=X=>X*g;a([[L,-V(E),F],[C,-V(R),F],[C,-J(R),z],[L,-J(E),D]],M),a([[C,V(R),F],[L,V(E),F],[L,J(E),D],[C,J(R),z]],M)}a([[L,-E,p-.022],[C,-R,w-.022],[C,R,w-.022],[L,E,p-.022]],20)}a([[f[0],d[0]*.86,-.15],[f[0],-d[0]*.86,-.15],[f[0],-d[0],u(f[0])],[f[0],d[0],u(f[0])]],26),e(-.24,.2,-.185,.185,.13,.25,0),e(-.2,.16,-.165,.165,.25,.35,0),e(0,.15,-.2,.2,.35,.43,0),e(.151,.154,-.17,.17,.375,.41,10);for(let A of[-.187,.187])e(-.2,.16,A-.001,A+.001,.175,.2,10);t([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[A,L]of[[-.62,1],[.52,-1]]){for(let C of[-.17,.17])e(A+C-.115,A+C+.115,-.105,.105,.12,.175,19),e(A+C-.1,A+C+.1,-.09,.09,.175,.188,2);s([A,0,.12],[A,0,.72],.016,7,6,.01),s([A,-.09,.6],[A,.09,.6],.008,7,5);for(let C of[-.3,.3])for(let E of[-.05,.05])s([A+Math.sign(C)*.02,E*.6,.24],[A+C,E*1.5,.52],.008,7,5,.006)}for(let A of[-.17,.17])t([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:A,z:.355,n:8,sx:1.9,sy:.8})}),i("floodlight",()=>{s([0,0,0],[0,0,1.02],.018,10,6,.012),e(-.13,.13,-.022,.022,1,1.035,10);for(let f of[-.1,0,.1])e(f-.032,f+.032,-.045,-.018,.985,1.045,47,13)})}var Da=(i,e,t)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+e*n-t*s,i.p[1]/100+e*s+t*n]},sc=i=>i.L*1.04/2,sp=.58,kr=i=>i.L>5,tu=i=>kr(i)?[i.w*sc(i)/2,-i.w*sc(i)/2]:[0],rp=i=>Da(i,tu(i)[0],-sp),rc=(i,e,t=0)=>i<3?"sailship":i<7||i<10&&e<.45?"steamship":i<12?"motorship":e<t?"greenship":"cargo";function ap(i,e,t,n,s,r,a){let o=i.kai;if(!o)return;let l=t.t,c=o.a/1e3,h=o.p[2]/100,x=sc(o),m=g=>r(n*997,g),v=tu(o),y=0,f=(g,M,S,D=1,z=0,V=hi,J=hi,X=.034)=>{let[Q,se]=Da(o,M,S);s(`kai${n}.${g}${y++}`,g,Q,se,h+X,D,c+z,V,J,n,m(y))};if(o.j){let[g,M]=o.j;f("jetty",g/100,M/100+.8,1,0,hi,hi,-.02);for(let S of[-1,1])if(S<0||!a){let[D,z]=Da(o,g/100+S*.36,M/100+.55+.3*(S>0));s(`kai${n}.b${S}`,l<8?"sailship":"fishing",D,z,0,l<8?.42:.8,c+Math.PI/2*(S>0?1:-1),hi,hi,n,.5)}}if(v.length>1){let[g,M]=Da(o,v[1],-sp);s(`moor${n}`,rc(l,m(3*l),t.green),g,M,0,1,c+(m(4)<.5?0:Math.PI),hi,hi,n,.5)}if(e.age<1){o.s.forEach((g,M)=>{let S=Math.max(1.6,g/100+.22),D=Math.ceil(S/1.6);for(let z=0;z<D;z++)f("jetty",v[M],-.12+.8+(D>1?(S-1.6)*z/(D-1):0),1,0,hi,hi,-.02);f("goods",v[M]+.55,g/100+.55,.8)});return}let d=qv[l<5?0:l<11?1:2],u=l>11&&e.age>2;for(let g=0;g<o.L;g++)for(let M=0;M<o.D;M++)f(M?"apron":"kai",-x+(g+.5)*1.04,M*1.04,1,0,d,hi,0);if(o.g){let[g,M,S,D]=o.g,z=Math.hypot(S-g,D-M)/100,V=Math.max(1,Math.ceil((z+.1)/.5)),J=Math.atan2(D-M,S-g)-Math.PI/2;for(let X=0;X<V;X++){let Q=(X+0)/V;s(`kai${n}.g${X}`,"apron",(g+(S-g)*Q)/100,(M+(D-M)*Q)/100,h-.004,.52,J,[.45,.46,.48],hi,n,.5)}}for(let g of u?o.L>6?[-x*.62,0,x*.62]:kr(o)?[-x/2,x/2]:[0]:kr(o)?[-x*.62,0,x*.62]:[-x*.45,x*.45])f(u?"crane2":"crane1",g,.425,u?.85:1.05);let A=e.k.coal||e.hearthd>.6||e.stackd>.7||e.net==="coal",L=l>6&&(e.ride>1&&e.ride<5||e.k.oilst||e.stackd===.55),C=e.k.sea&&e.k.sea.length&&l>12,E=t.green>0||e.k.efuel||e.k.ammonia,R=[E&&"greentanks",L&&(l<12?"oiltanks":"tanks"),L&&l>11&&o.D>2&&kr(o)&&"tanks"].filter(g=>g),p=o.D>2,w=p?1.36:1.48,F=Math.max(2,Math.floor((2*x+.1)/1.25)),b=[...Array(F)].map((g,M)=>-x+(M+.5)*2*x/F),T=[];for(A&&T.push("coalheap"),C&&o.L>3&&T.push("windparts"),A&&!u&&F>4&&T.push("coalheap");T.length<F;)T.push(u?"boxes":"goods");if(p||(T[F-1]="ware",F>2&&R.length&&(T[F-2]=R[0])),b.forEach((g,M)=>{let S=T[(M*2+(M*2>=F&&F%2===0?1:0))%F];S==="ware"?f(S,g,w,.92,0,tp[1],np[0]):f(S,g,w,S.endsWith("tanks")?.72:S==="boxes"?.96:S==="windparts"?.72:.94,S==="boxes"&&m(M)<.5?Math.PI:0)}),p){let g=Math.max(2,Math.floor(2*x/1.42));for(let M=0;M<g;M++){let S=-x+(M+.5)*2*x/g,D=g-1-M<g-1?R[g-1-M]:0;D?f(D,S,2.52,.76):f("ware",S,2.5,.96,0,tp[(M+n)%3],np[M%2])}}if(l>4)for(let g of kr(o)?[-x+.12,0,x-.12]:[-x+.12,x-.12])f("floodlight",g,.9);f(e.ride>1?"lorry":"cart",b[0]+.62,p?1.94:.98,e.ride>1?2.2:2.4,Math.PI*(m(8)<.5))}function op(i,e,t,n,s,r){let a=i.kai;if(!a)return[];let o=sc(a),l=tu(a),c=[],h=a.p[2]/100+(e.age<1?0:.04),x=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],m=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]];return(e.age<1?l.map((y,f)=>[y+.05,(a.s[f]??100)/100+.28]):(kr(a)?[[o*.33,.29],[-o*.31,.93],[o*.92,.95],[-o*.9,.3],[-o*.28,.27],[o*.3,1.97]]:[[o*.22,.28],[-o*.86,.3],[o*.84,.94],[-o*.16,.96]]).slice(0,r?4:6)).forEach(([y,f],d)=>{if(e.age>0&&a.D<3&&f>1.9)return;let[u,A]=Da(a,y,f);c.push({m:x[d%3],at:[u,A,h,a.a/1e3+(d%2?.6:-Math.PI/2)+s(t*71+d,3)],phase:9*s(t*71+d,4),c:m[(t+d)%4],k:.97+.1*s(d,5)})}),c}function cp({make:i,box:e,round:t,tube:n,rod:s,quad:r,hue:a,U:o}){let L=a("#c8743c"),C=a("#7b5cc4"),E=(g,M)=>{e(-g,g,-M,M,-.45,.012,8,0,0,120),e(-g+.03,g-.03,-M+.03,M-.03,.012,.02,9)},R=(g,M,S,D=6)=>{for(let z=1;z<g.length;z++)s(g[z-1],g[z],M,S,D)},p=(g,M,S,D,z)=>t(Array.from({length:9},(V,J)=>{let X=(J/8-.5)*3.14159;return[Math.cos(X)*D,Math.sin(X)*D,z]}),{x:g,y:M,z:S,n:14}),w=(g,M,S,D,z,V,J)=>{e(g,M,S,D,0,z,V),e(g-.012,M+.012,S-.012,D+.012,z-.13,z-.07,J),e(g-.015,M+.015,S-.015,D+.015,z,z+.03,10);let X=Math.round((M-g)/.2);for(let Q=0;Q<X;Q++){let se=g+(Q+.5)*(M-g)/X;for(let fe of[S-.004,D+.004])e(se-.05,se+.05,fe-.004,fe+.004,.12,.28,Q%3?47:32,Q%3?13:0)}for(let Q of[g-.004,M+.004])for(let se of[S+.14,D-.14])e(Q-.004,Q+.004,se-.05,se+.05,.12,.28,47,13)},F=(g,M,S,D,z,V,J=24)=>{for(let X=0;X<J;X+=2){let Q=fe=>[Math.cos(fe/J*6.28319),Math.sin(fe/J*6.28319)],se=[Q(X),Q(X+1),Q(X+2)];r([[g,M,S],...se.map(([fe,ee])=>[g+fe*D,M,S+ee*D])],[0,-1],z,V,[245,245,245,245]),se.forEach(([fe,ee],$)=>{o[o.length-6+2*$]=Math.round(fe*64),o[o.length-5+2*$]=Math.round(ee*64)})}},b=(g,M,S,D,z,V,J=20)=>{for(let X=0;X<J;X++){let[Q,se]=[X/J*6.28319,(X+1)/J*6.28319],fe=(ee,$)=>[g+$*Math.cos(ee),M,S+$*Math.sin(ee)];r([fe(Q,D),fe(Q,z),fe(se,z),fe(se,D)],[0,-1],V,0,[235,235,235,235])}},T=g=>{e(g-.42,g+.42,-.27-.18,-.27+.18,0,.09,8),n(1,[g,-.27-.13,.53],.385+.07,.385+.07,.26,10,{n:20,cap:-1}),b(g,-.27-.13,.53,.385,.385+.07,10),n(1,[g,-.27-.13,.53],.385,.385,.1,34,{n:20,cap:-1}),F(g,-.27-.045,.53,.385,0,20);for(let z of[-1,1])s([g+z*.53,-.27-.1,.53],[g+z*.035,-.27-.1,.53],.02,L,6),e(g+z*.5-.045,g+z*.5+.045,-.27-.11,-.27+.11,.06,.53+.07,10),n(2,[g+z*.22,-.27+.01,.53+.385+.14],.115,.115,.19,L,{n:12}),n(2,[g+z*.22,-.27+.01,.53+.385+.225],.119,.119,.02,34,{n:12,cap:-1});e(g-.44,g+.44,-.27-.085,-.27+.105,.53+.385+.045,.53+.385+.15,10),e(g-.36,g+.36,-.27-.085,-.27+.105,.53+.385+.32,.53+.385+.385,10)};i("arc",()=>{E(1.26,.94),w(-1.12,.28,.24,.8,.66,5,10);for(let g of[-.66,.36])T(g);for(let g of[.52,-.04]){n(2,[1.01,g,0],.195,.176,1.44,53,{n:12,cap:9});for(let M of[.22,.62,1.02,1.4])n(2,[1.01,g,M],.206,.206,.03,10,{n:12,cap:-1})}R([[-.42,.52,.66],[-.42,.52,1.16],[.84,.52,1.24]],.04,11),R([[1.01,.52,1.42],[1.01,.46,1.6],[1.01,.02,1.6],[1.01,-.04,1.42]],.032,11),t([[.2,0,1],[.12,.08,1],[.03,.13,1],[0,.13,1]],{x:.98,y:-.6,n:9})}),i("pyro",()=>{E(1.24,.94),w(-1.08,-.22,.22,.76,.56,45,C);for(let S of[.4,1.97,3.54,5.11])s([.14+.3*Math.cos(S),.14+.3*Math.sin(S),0],[.14+.23*Math.cos(S),.14+.23*Math.sin(S),1.14],.022,11,5);for(let S of[.44,1.06])n(2,[.14,.14,S],.31,.31,.022,11,{n:16});t([[.05,.14,34],[.17,.37,34],[.19,.37,45],[.19,.56,45]],{x:.14,y:.14,n:16}),t([[.165,.56,0],[.165,.84,0]],{x:.14,y:.14,n:18,k:21});for(let S=0;S<8;S++){let D=S/8*6.28319+.2;s([.14+.178*Math.cos(D),.14+.178*Math.sin(D),.55],[.14+.178*Math.cos(D),.14+.178*Math.sin(D),.85],.02,45,4)}t([[.19,.84,45],[.19,1.14,45],[.15,1.14,10],[.11,1.22,10],[0,1.22,10]],{x:.14,y:.14,n:16});for(let S of[.2,2.3,4.4]){let D=[.14+.15*Math.cos(S),.14+.15*Math.sin(S),1.52];s([.14+.035*Math.cos(S),.14+.035*Math.sin(S),1.14],D,.026,34,6),R([D,[.14-.18,.14+.24,1.3+.03*S],[-.46,.48,.6]],.01,L,4)}p(.88,.46,.5,.27,45);for(let S of[.6,2.2,3.7,5.3])s([.88+.21*Math.cos(S),.46+.21*Math.sin(S),0],[.88+.2*Math.cos(S),.46+.2*Math.sin(S),.34],.016,11,5);R([[.14+.18,.14,.96],[.56,.22,.96],[.78,.38,.72]],.026,30),t([[.29,0,22],[.29,.18,22],[.29,.18,45],[.22,.26,45],[.12,.32,45],[0,.34,45]],{x:-.76,y:-.44,n:16}),R([[-.48,-.42,.14],[-.2,-.2,.14],[-.12,.1,.44],[.14-.18,.14,.47]],.026,22),t([[.38,0,34],[.31,.11,34],[.17,.24,34],[.05,.32,34],[0,.33,34]],{x:.1,y:-.56,n:12,sy:.82});for(let S of[-.24,-.56]){n(0,[.66,S,.15],.105,.105,.44,45,{n:10});for(let D of[.74,1.02])e(D-.02,D+.02,S-.07,S+.07,0,.08,11)}}),i("split",()=>{E(1.24,.94),w(-1.02,.4,.42,.82,.56,45,29);for(let g=0;g<4;g++){let M=-.9+.38*g,S=-.26;n(2,[M,S,.04],.112,.112,.14,11,{n:14}),t([[.085,.18,0],[.085,.9,0]],{x:M,y:S,n:16,k:22});for(let D of[.35,.71])n(2,[M,S,D],.097,.097,.016,11,{n:14,cap:-1});n(2,[M,S,.9],.112,.112,.13,11,{n:14}),s([M,S,1.02],[M,S,1.09],.024,11,6),e(M-.075,M+.075,-.165,.2,.45,.6,L);for(let D of[-1,1])e(M+D*.115-.022,M+D*.115+.022,S-.105,S+.1,.45,.6,L);e(M-.135,M+.135,.19,.39,.02,.7,45),e(M-.138,M+.138,.186,.394,.6,.65,29)}n(0,[-1.06,-.26,.09],.026,.026,1.42,11,{n:7}),n(0,[-1.06,-.26,1.09],.03,.03,1.42,11,{n:7}),R([[.36,-.26,1.09],[.56,-.06,1.09],[.66,.24,.94]],.03,11);for(let[g,M,S,D]of[[.7,.32,.115,1.2],[1.02,.5,.09,.94]]){t([[S,0,45],[S,D,45],[S*.6,D+.06,45],[0,D+.07,45]],{x:g,y:M,n:14});for(let z of[.4,D*.78])n(2,[g,M,z],S+.055,S+.055,.022,28,{n:12,cap:11})}R([[.7,.32,1.26],[.86,.4,1.32],[1.02,.5,1]],.022,11),t([[.23,0,45],[.23,.33,45],[.17,.38,45],[0,.4,45]],{x:.86,y:-.4,n:18});for(let g of[.12,.24])n(2,[.86,-.4,g],.234,.234,.014,11,{n:18,cap:-1});R([[1.02,.41,.26],[1,.1,.26],[.92,-.18,.26]],.022,29)})}var Xv="75302146 34052167 05216743 40625137 43120765 65201473 47352016 73614205 03175264 30654127 04613572 40351276 0123".split(" ").map(i=>[...i].map(Number)),Yv=1.28,lp={split:[2,[-.71,-.3,.54],[.05,-.3,.54]],pyro:[1,[.14,.1,.7]],arc:[0,[-.66,-.34,.53],[.36,-.34,.53]]};function hp(i,e,t,n,s,r){let a=Xv[n],o=l=>l!==void 0&&!t.has(l)&&!!e[l];for(let[l,c]of Object.keys(lp).entries()){let h=i[c];if(h)for(let x=0;x<Math.min(h[0],2);x++){let m=a[l+3*x];if(o(m)||(m=a.find(o)),m===void 0)break;t.add(m);let v=h[1]*Yv,y=s(c,c,e,m,v);if(!y)continue;let[f,...d]=lp[c],u=Math.cos(y[3]),A=Math.sin(y[3]);for(let[L,C,E]of d)r.push([y[0]+(L*u-C*A)*v,y[1]+(L*A+C*u)*v,y[2]+E*v,100+20*f+n])}}}var Kv=["homes","services","parks"];function up(i,e,t){if(e.core)return;let{b:n}=e,s=e.core=n.length,r=e.a/1e3,a=Math.cos(r),o=Math.sin(r),l=n[0][0]/100,c=n[0][1]/100,h=E=>[Math.round(((E[0]/100-l)*a+(E[1]/100-c)*o)/3.05),Math.round(((E[1]/100-c)*a-(E[0]/100-l)*o)/3.05)],x=new Set(n.map(E=>h(E).join())),m=new Map,v=Object.values(e.s).flat(),y=i.ways.flatMap(E=>E.p),f=i.trees,d=(E,R,p,w)=>p.some(F=>(F[0]-E)**2+(F[1]-R)**2<w*w);function u(E,R){let p=[E,R].join();if(x.has(p)||m.has(p))return;let w=l+(E*a-R*o)*3.05,F=c+(E*o+R*a)*3.05,b=Math.round(100*w),T=Math.round(100*F);if(d(b,T,v,215)||d(b,T,y,195)||e.kai&&d(b,T,[e.kai.p],420))return;for(let D=0;D<f.length;D+=4)if((f[D]-b)**2+(f[D+1]-T)**2<200**2)return;let g=1/0,M=0;for(let D of[-1.24,0,1.24])for(let z of[-1.24,0,1.24]){let V=t(w+a*D-o*z,F+o*D+a*z);if(!(V>0))return;g=Math.min(g,V),M=Math.max(M,V)}if(M-g>(e.id==="ronne"?1.5:.85))return;let S=(E+15)*311+(R+15)*127+n[0][5]&65535;m.set(p,{i:E,j:R,score:Math.hypot(E,R)+3*(M-g),lot:[b,T,Math.round(100*M),3,15,S,M-g]})}function A(E,R){u(E-1,R),u(E+1,R),u(E,R-1),u(E,R+1)}for(n.forEach(E=>A(...h(E)));m.size&&n.length<s+12;){let E=[...m.values()].sort((p,w)=>p.score-w.score)[0],R=[E.i,E.j].join();m.delete(R),x.add(R),n.push(E.lot),A(E.i,E.j)}let L=n.map((E,R)=>R).filter(E=>E>=3&&n[E][4]===15&&n[E][3]<4),C=Math.max(3,Math.floor(.3*s));e.addresses=[...L.filter(E=>E>=C),...L.filter(E=>E<C)];for(let E=1;E<n.length&&e.addresses.length<6;E++)!e.addresses.includes(E)&&n[E][4]===15&&n[E][3]!==5&&!(E===2&&s>9)&&e.addresses.push(E);e.addresses=e.addresses.slice(0,6).sort((E,R)=>E-R)}var nu=i=>i.a/1e3-Math.round(i.a/1e3/(Math.PI/2))*Math.PI/2;function ac(i,e){let t=new Map,n={homes:0,services:0,parks:0};return!e.districts||!i.addresses||e.districts.forEach((s,r)=>{let a=i.addresses[r];a!==void 0&&Kv.includes(s)&&t.set(a,{type:s,no:++n[s]})}),t}function fp(i,e,t,n,s,r,a,o){let l="district"+n+"."+t.type+t.no,c=nu(i),h=Math.cos(c),x=Math.sin(c),m=e[2]/100,v=[[.85,.49,.28],[.98,.85,.58],[.9,.73,.6]],y=[[.67,.22,.13],[.28,.34,.39],[.66,.25,.16]];function f(d,u,A,L,C=1,E=0,R=[1,1,1],p=[1,1,1]){r(d?"trim"+l+d:l,u,e[0]/100+A*h-L*x,e[1]/100+A*x+L*h,m,C,c+E,R,p,n,a(e[5],d.length+t.no))}if(t.type==="homes"){let d=(t.no+n)%3;f("","court",0,-.55,1,0,v[d],y[d]),f("a",s.age>=5?"ecohouse":s.age>=3?"villa":"cottage2",-.61,.65,.9,0,v[(d+1)%3],y[0]),f("b",s.age>=5?"eco":s.age>=2?"row2":"house1",.62,.65,.91,0,v[(d+2)%3],y[1]),f("street","lantern",1.19,-1.12,1),f("garden","tree1",-1.13,-.1,.7)}else if(t.type==="services")f("","infirmary",0,.36,1,0,[.84,.42,.29],[.31,.51,.47]),f("flag","dannebrog",-1.02,-.88,.55),f("young","tree2",.98,-.75,.9),f("seat","parkseat",.48,-.77,1),f("street","lantern",-.6,-.81,1);else{f("","garden",0,0);for(let d of[-1,1]){f("seat"+d,"parkseat",d*.85,-.06,1,d*Math.PI/2),f("street"+d,"lantern",d*1.12,-.38,.97);for(let u of[-1,1])f("tree"+d+u,u<0?"tree1":"tree2",d*.89,u*.93,u<0?.85:1.12),o||f("hedge"+d+u,"bush",d*.62,u*.56,.86)}}s.ride>3&&t.type!=="parks"&&f("charge","charger",1.18,1.04,.94),s.age>=2&&!o&&f("cycle","bike",-.69,-1.13,.58,0,[.74,.19,.12])}function dp({make:i,decorate:e,box:t,face:n,rod:s,tube:r,round:a,hue:o}){let l=o("#aa4831"),c=o("#ffecbd"),h=o("#f4e3bf"),x=o("#4f9788"),m=o("#2a635f"),v=o("#3a4855"),y=o("#25343b"),f=o("#b8aa97"),d=o("#e5ad51"),u=o("#63b7c8"),A=o("#86aa5b"),L=o("#984f27"),C=o("#8e6439"),E=o("#303f39");function R(g,M){t(g-.071,g+.071,M-.018,M+.004,.043,.169,c),t(g-.061,g+.061,M-.023,M-.016,.055,.159,25,13),t(g-.005,g+.005,M-.03,M-.021,.05,.16,h),t(g-.078,g+.078,M-.043,M,.039,.051,l)}function p(g){t(.005,.145,g-.022,g+.002,.005,.208,h),t(.018,.132,g-.03,g-.02,.012,.191,m),t(.031,.119,g-.035,g-.02,.124,.171,24,13),t(-.029,.184,g-.085,g,.007,.034,f)}e("cottage1",()=>{p(-.25);for(let g of[-.359,-.138,.32])R(g,-.25);for(let g of[-.51,-.246,-.027,.179,.5])t(g-.011,g+.011,-.268,.256,.01,.216,19);for(let g of[-1,1])t(.52*g-.018,.52*g+.018,-.249,.249,.172,.203,19),t(.52*g-.022,.52*g+.022,-.057,.057,.27,.39,25,13);t(.092,.231,-.07,.07,.815,.847,l),t(.124,.199,-.035,.035,.843,.854,v)}),e("cottage2",()=>{p(.02),R(.291,.02),R(-.319,-.48);for(let g of[-.507,-.13])t(g-.012,g+.012,-.494,.433,.008,.201,19);for(let g of[-.356,-.113,.124,.337])t(-.54,-.514,g-.059,g+.059,.042,.163,h),t(-.545,-.525,g-.049,g+.049,.055,.151,25,13);t(-.535,-.51,-.479,.453,.161,.192,19),t(.055,.185,.169,.31,.772,.814,l),t(.089,.154,.203,.27,.808,.821,v)}),e("church",()=>{for(let g of[-1,1]){let M=(D,z,V,J)=>{let X=g*(.29+V);r(1,[D,X-.011,.616],z,z,.022,J,{n:14})};M(-.725,.184,.01,C),M(-.725,.157,.028,v),M(-.725,.134,.046,c);let S=g*.352;s([-.725,S,.616],[-.773,S,.669],.012,E),s([-.725,S,.616],[-.664,S,.703],.01,E);for(let D of[-.867,-.585])t(D-.017,D+.017,g*.302-.013,g*.302+.013,.02,1.108,f);t(-.966,-.478,g*.301-.012,g*.301+.012,.788,.818,f)}t(-1.026,-.998,-.116,.116,.01,.389,l),t(-1.033,-1.013,-.092,.092,.012,.358,L),s([-.997,0,1.62],[-.997,0,1.89],.015,C,8),s([-.997,-.079,1.8],[-.997,.079,1.8],.012,C,8)}),i("retainingwall",()=>{t(-1.51,1.51,-1.51,1.51,-1.69,-.04,f),t(-1.522,1.522,-1.522,1.522,-.12,-.008,8);for(let g of[-.38,-.74,-1.1,-1.46])t(-1.515,1.515,-1.515,1.515,g,g+.034,9)});function w(g,M,S,D,z,V,J=0,X=10,Q=16){let se=[g-D,M-z,S],fe=[g+D,M-z,S],ee=[g+D,M+z,S],$=[g-D,M+z,S],le=[g-D+J,M,S+V],ye=[g+D-J,M,S+V];n([se,fe,ye,le],Q,X),n([ee,$,le,ye],Q,X),n([fe,ee,ye,ye],J?Q:c,J?X:0),n([$,se,le,le],J?Q:c,J?X:0),t(g-D+J-.012,g+D-J+.012,M-.018,M+.018,S+V-.012,S+V+.023,Q,X)}function F(g,M,S,D=.136,z=.23){t(g-D*.5-.018,g+D*.5+.018,M-.022,M+.008,S-.018,S+z+.018,h),t(g-D*.5,g+D*.5,M-.027,M-.021,S,S+z,25,13),t(g-.008,g+.008,M-.038,M-.026,S,S+z,c),t(g-D*.5,g+D*.5,M-.038,M-.026,S+z*.6,S+z*.6+.013,c),t(g-D*.5-.032,g+D*.5+.032,M-.058,M,S-.03,S-.012,f)}function b(g,M,S){t(g-.055,g+.055,M-.067,M+.067,S,S+.38,l),t(g-.069,g+.069,M-.084,M+.084,S+.32,S+.37,c),t(g-.041,g+.041,M-.05,M+.05,S+.38,S+.39,y)}i("lantern",()=>{a([[.078,0,E],[.078,.075,E],[.055,.1,E],[.041,.17,E],[.021,.66,E],[.036,.685,C],[.036,.708,C],[.087,.728,E]],{n:10}),a([[.054,.72,c],[.089,.903,c]],{n:6,k:13}),a([[.115,.9,E],[.116,.919,E],[.038,.971,E],[.009,1.016,C]],{n:8});for(let g=0;g<6;g++){let M=g*Math.PI/3,S=Math.cos(M),D=Math.sin(M);s([S*.061,D*.061,.72],[S*.094,D*.094,.909],.009,E,5)}});function T(g,M,S){for(let D of[-1,1]){let z=g*D;t(z-.011,z+.011,M-.106,M+.106,S-.145,S+.145,c),t(z-.018,z+.018,M-.086,M+.086,S-.121,S+.121,25,13),t(z-.031,z+.031,M-.01,M+.01,S-.133,S+.133,h),t(z-.031,z+.031,M-.105,M+.105,S+.018,S+.035,h),t(z-.052,z+.052,M-.119,M+.119,S-.167,S-.136,f)}}i("court",()=>{t(-1.15,1.15,-.52,.51,-.17,.07,f);for(let g=0;g<3;g++){let M=(g-1)*.745,S=g===1?1.13:.93;t(M-.37,M+.37,-.42,.43,.06,S,[d,l,c][g],g===0?9:0),t(M-.37,M+.37,-.44,.45,S-.05,S,c),t(M-.37,M+.37,-.439,.439,.51,.535,h),w(M,0,S,.388,.48,.36),b(M+.21,.13,S+.16);for(let D of[-1,1])F(M+D*.185,-.42,.6,.145,.215);F(M+.14,-.42,.185,.21,.23),t(M-.29,M-.072,-.45,-.415,.065,.445,h),t(M-.269,M-.09,-.46,-.446,.065,.427,g===1?m:v),t(M-.25,M-.11,-.472,-.45,.329,.407,24,13),t(M-.323,M-.048,-.513,-.438,.063,.103,8),r(1,[M-.113,-.492,.217],.014,.014,.033,28,{n:8}),t(M-.1,M+.1,-.31,-.06,S+.11,S+.32,c),w(M,-.185,S+.32,.125,.16,.09,0,6,v),t(M-.062,M+.062,-.323,-.308,S+.14,S+.27,y),t(M+.035,M+.245,-.51,-.43,.123,.179,L);for(let D=0;D<3;D++)t(M+.036+D*.073,M+.094+D*.073,-.492,-.445,.177,.222,D===1?28:27);for(let D of[-1,1])t(M+D*.181-.075,M+D*.181+.075,.43,.451,.64,.84,25,13);for(let D=1;D<7;D++){let z=D/7;s([M-.386,-.481*(1-z),S+.36*z],[M+.386,-.481*(1-z),S+.36*z],.009,16,5,.009,10)}r(0,[M-.385,-.477,S-.01],.021,.021,.77,v,{n:7}),r(2,[M+.332,-.456,.09],.018,.018,S-.09,v,{n:7})}for(let g of[-.205,.205])for(let M of[.32,.727])T(1.116,g,M);T(1.119,0,1.07)}),i("infirmary",()=>{t(-1.09,1.09,-.62,.65,-.19,.095,f),t(-1.04,1.04,-.55,.55,.09,1.19,l);for(let g of[.12,.64,1.14])t(-1.055,1.055,-.567,.56,g,g+.047,c);w(0,0,1.19,1.11,.63,.4,.48);for(let g of[-1,1]){for(let M of[.225,.76]){for(let S of[.48,.84])F(g*S,-.55,M,.191,.286);for(let S of[.24,.74])t(g*S-.105,g*S+.105,.55,.572,M,M+.27,24,13)}b(g*.82,.17,1.32),r(2,[g*.985,-.585,.12],.02,.02,1.06,m,{n:6}),s([g*.395,-.634,1.19],[g*.541,0,1.59],.015,x);for(let M=0;M<7;M++){let S=g*(.357+M*.097);t(S-.021,S+.021,-.602,-.556,1.091,1.14,c)}}for(let g of[-.32,0,.32])for(let M of[.36,.9])T(1.045,g,M);t(-.3,.3,-.76,.05,.09,1.56,c),t(-.173,.173,-.784,-.754,.095,.57,m),t(-.013,.013,-.798,-.78,.095,.57,h),t(-.25,.25,-.89,-.735,.58,.64,x);for(let g of[0,1,2])t(-.26,.26,-1.03+g*.09,-.76,.012,.05+g*.046,f);t(-.206,.206,-.776,-.755,.842,.965,m),t(-.063,.063,-.776,-.755,.705,1.098,m),t(-.323,.323,-.79,.09,1.155,1.21,f);for(let g of[-.142,0,.142])t(g-.043,g+.043,-.778,-.756,1.286,1.49,y);w(0,-.35,1.56,.357,.45,.28,.32,6,x),r(2,[0,-.35,1.83],.022,.013,.26,d,{n:8}),t(-.13,.14,-.362,-.344,2,2.035,d),n([[.109,-.37,1.959],[.215,-.37,2.016],[.215,-.37,2.016],[.109,-.37,2.073]],d);for(let g of[-1,1]){let M=g*.09;t(M-.057,M+.057,-.794,-.78,.354,.531,24,13),t(M-.054,M+.054,-.797,-.789,.155,.296,x),r(1,[g*.039,-.811,.326],.012,.012,.038,d,{n:8}),t(g*.23-.036,g*.23+.036,-.833,-.777,.418,.522,c,13),t(g*.23-.042,g*.23+.042,-.84,-.768,.522,.549,y)}}),i("garden",()=>{t(-1.18,1.18,-1.18,1.18,-.18,.068,A),t(-1.18,1.18,-.143,.143,.065,.076,2),t(-.143,.143,-1.18,1.18,.065,.079,2);for(let g of[-1,1])for(let M of[-.78,.78]){t(g*.389-.1,g*.389+.1,M-.205,M+.205,.04,.092,f);for(let S=-2;S<=2;S++)t(g*.389-.079,g*.389+.079,M+S*.071-.029,M+S*.071+.029,.09,.131,S%2===0?28:27)}a([[.53,.045,f],[.52,.087,f],[.425,.09,8],[.415,.22,8],[.44,.23,c],[.44,.253,c],[.364,.253,c],[.352,.204,u],[0,.204,u]],{n:32}),a([[.13,.2,m],[.11,.284,m],[.058,.362,x],[.045,.5,x],[.21,.54,x],[.215,.586,x],[0,.586,u]],{n:24}),a([[.059,.58,C],[.097,.63,x],[.088,.69,x],[.062,.727,x],[0,.74,C]],{n:16});for(let g=0;g<8;g++){let M=g*Math.PI/4,S=Math.cos(M),D=Math.sin(M),z=V=>[S*V*.31,D*V*.31,.586+.51*V-.9*V*V];for(let V=0;V<8;V++)s(z(V/8),z((V+1)/8),.012,u,6)}}),i("parkseat",()=>{for(let g of[-.2,.2])t(g-.019,g+.019,-.074,.092,0,.16,y),t(g-.019,g+.019,.072,.1,.15,.37,y),s([g,.07,.29],[g,-.08,.29],.014,E,6),s([g,-.08,.29],[g,-.08,.18],.014,E,6);for(let g=0;g<3;g++)t(-.26,.26,-.09+g*.06,-.038+g*.06,.155,.187,L),t(-.26,.26,.048,.077,.218+g*.059,.265+g*.059,L)})}var $v=i=>{let e=Math.imul(i^i>>>15,2246822519);return e=Math.imul(e^e>>>13,3266489917),((e^e>>>16)>>>0)/4294967296},me=(i,e)=>$v(Math.imul(i+1,73856093)^Math.imul(e+7,19349663)),Zv=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],En=i=>i.map(Zv),Ee=[1,1,1],oc=[En(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),En(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),En(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),En(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),En(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),En(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),En(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],iu=[En(["#b5543c"]),En(["#b5543c","#b9543a","#5c6670","#a94c37"]),En(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),En(["#ad5039","#5c6670","#a94c37","#b9543a"]),En(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),En(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),En(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],pp=En(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),su=En(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),Jv={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},Qv=[0,.8,.62,.28,.36,.26,.5],mp=[.28,.42,.56,.7,.86,.95,1];var lc=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]];function Ji(i,e){let t=i.core||i.b.length,n=Math.max(2,Math.min(t,Math.round(t*(.62*mp[e.age]+.38*Math.min(1,Math.sqrt(e.grown))))));if(!e.districts?.length)return n;let s=Math.max(0,...(i.addresses||[]).slice(0,e.districts.length));return Math.min(i.b.length,Math.max(n+2*e.districts.length,s+1))}var Fa={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function ru(i,e,t){let n=[],s=[],r=[],a=[],o=i.towns,l=(c,h,x,m,v,y=1,f=0,d=Ee,u=Ee,A=13,L=0)=>n.push({key:c,m:h,x,y:m,z:v,s:y,a:f,A:d,B:u,t:A,seed:L});return o.forEach((c,h)=>{let x=e.areas[h],m=Math.cos(c.a/1e3),v=Math.sin(c.a/1e3),y=Ji(c,x),f=c.core||c.b.length,d=x.age,u=h*997,A=ac(c,x),L=(F,b,T)=>[F[0]/100+b*m-T*v,F[1]/100+b*v+T*m,F[2]/100];for(let F=0;F<y;F++){let b=c.b[F],T=b[3],g=b[5]+u,M=b[4]===15,S=0;for(;S<d&&F>=mp[S]*f;)S++;let D=Math.min(S,d);for(let ee=D+1;ee<=d;ee++)(me(g,ee)<Qv[ee]*(T===1&&ee<6&&ee>3?.45:1)||T===4&&ee>D)&&(D=ee);let z=`p${h}.${F}`;F>=f&&l(z+"foundation","retainingwall",...L(b,0,0),1,c.a/1e3,Ee,Ee,h);for(let ee=0;ee<4;ee++)if(b[4]>>ee&1){let[$,le,ye]=L(b,0,0);s.push({key:z+ee,x:$,y:le,z:ye,s:1.525,a:c.a/1e3+[0,1,2,3][ee]*Math.PI/2,age:d,zone:T===5&&!x.rail?2:T,seed:me(g,40),t:h})}if(((F&1)===0||f<8)&&a.push([b[0]/100,b[1]/100,b[2]/100+.8,h]),A.has(F)){fp(c,b,A.get(F),h,x,l,me,t),F&1&&f>=8&&a.push([b[0]/100,b[1]/100,b[2]/100+.8,h]);continue}let V=ee=>oc[D][Math.floor(me(g,60+ee)*oc[D].length)],J=ee=>iu[D][Math.floor(me(g,80+ee)*iu[D].length)];if(T===0){let[ee,$,le]=L(b,.05,.72);l(z+"c",d>1&&f>14?"church2":"church",ee,$,le,.92,c.a/1e3,Ee,Ee,h);let[ye,Ae,be]=L(b,0,-.55);d<4?l(z+"m","market",ye,Ae,be,1.05,c.a/1e3,Ee,Ee,h):l(z+"m","statue",ye,Ae,be,1.1,0,Ee,Ee,h);for(let _e=0;_e<(t?3:6);_e++){let[Qe,Ce,tt]=L(b,-1.05+_e*.42,-1.08);l(`⁦${$D(z)}t${$D(_e)}⁩`,"tree1",Qe,Ce,tt,.62,0,Ee,Ee,h,me(g,_e))}if(e.t>5){let[_e,Qe,Ce]=L(b,-.88,.06);l(z+"x","fir",_e,Qe,Ce,1,0,Ee,Ee,h,.5)}if(e.t>4)for(let _e=0,Qe=Math.abs(m)>.707;_e<5;_e++){let[Ce,tt,yt]=Qe?L(b,.98,-.98+_e*.16):L(b,-.98+_e*.16,-.98);l(`⁦${$D(z)}y${$D(_e)}⁩`,_e%2?"bikeb":"bike",Ce,tt,yt,.56,c.a/1e3+(Qe?0:-Math.PI/2)+(me(g,_e+91)-.5)*.3,pp[Math.floor(me(g,_e+92)*pp.length)],Ee,h,me(g,_e))}continue}if(x.ride>3&&T<4&&M&&F%3===1){let[ee,$,le]=L(b,1.17,F%2?.58:-.58);l(z+"ch","charger",ee,$,le,1.15,c.a/1e3,Ee,Ee,h)}if(T===5&&x.rail){let[ee,$,le]=L(b,0,.25);l(z+"s","station",ee,$,le,1,c.a/1e3,Ee,Ee,h);let[ye,Ae,be]=L(b,-.75,-.75);l(z+"h",d<2?"house1":d<4?"row3":"funkis",ye,Ae,be,.95,c.a/1e3,V(1),J(1),h,me(g,3));let[_e,Qe,Ce]=L(b,.75,-.72);l(`⁦${$D(z)}h2⁩`,d<2?"house2":d<5?"row2":"office",_e,Qe,Ce,.95,c.a/1e3,V(2),J(2),h,me(g,4));continue}let X=T===5?2:T,Q=Jv[X][D].split(" "),se=Q[Math.floor(me(g,D*7+1)*Q.length)],fe=Math.floor(me(g,5)*4)*Math.PI/2;if(F===2&&d>1&&X===1&&M&&f>9){let[ee,$,le]=L(b,0,.5);l(z+"th","townhall",ee,$,le,1.25,c.a/1e3,Ee,Ee,h,me(g,2));for(let ye=0;ye<4;ye++){let[Ae,be,_e]=L(b,-.9+ye*.6,-.75);l(`⁦${$D(z)}t${$D(ye)}⁩`,"tree2",Ae,be,_e,.7,0,Ee,Ee,h,me(g,ye))}continue}if(se[0]==="+"&&M){let ee=se.slice(1),[$,le,ye]=L(b,0,0),Ae=["factory","hall","hallpv"].includes(ee),be=c.a/1e3+(Ae?me(g,9)<.5?0:Math.PI:fe);if(Ae){let[_e,Qe]=L(b,0,.42);l(z+"b",ee,_e,Qe,ye,.98,be,V(0),J(0),h,me(g,3));let[Ce,tt]=L(b,-.7,-.95);l(z+"b2",d<3?"workshop":d<6?"tanks":"battery",Ce,tt,ye,d<3?.8:.62,c.a/1e3,V(1),J(1),h,me(g,4))}else l(z+"b",ee,$,le,ye,ee==="farm"?1:.98,be,V(0),J(0),h,me(g,3));if(ee==="block")for(let _e=0;_e<(t?1:3);_e++){let Qe=me(g,_e+50)*6.3,[Ce,tt,yt]=L(b,(.12+.2*_e)*Math.cos(Qe),(.12+.2*_e)*Math.sin(Qe));l(`⁦${$D(z)}t${$D(_e)}⁩`,_e===1?"tree2":"tree1",Ce,tt,yt,.62+.3*me(g,_e+53),0,Ee,Ee,h,me(g,_e+56))}if(Fa[ee]&&x.stack>0&&r.push({i:h,m:ee,x:$,y:le,z:ye,a:be,s:.98,p:x.stack*Fa[ee],d:x.stackd,w:[$,le]}),ee==="farm")for(let _e=0;_e<2;_e++){let[Qe,Ce,tt]=L(b,-1.1+2.2*_e,-1.05+me(g,_e)*.5);l(`⁦${$D(z)}t${$D(_e)}⁩`,"tree1",Qe,Ce,tt,1,0,Ee,Ee,h,me(g,_e+20))}continue}if(se[0]==="="&&M){for(let ee=0;ee<2;ee++){let[$,le,ye]=L(b,0,ee?.66:-.6);l(z+"b"+ee,se.slice(1),$,le,ye,.98,c.a/1e3,V(ee),J(ee),h,me(g,ee+3))}for(let ee=0;ee<4;ee++){let[$,le,ye]=L(b,-1+ee*.66,.05);l(`⁦${$D(z)}t${$D(ee)}⁩`,"tree1",$,le,ye,.85,0,Ee,Ee,h,me(g,ee))}continue}if(M&&X>0&&X<4&&me(g,71)<(t?.45:.7)){let[ee,$,le]=L(b,(me(g,72)-.5)*.34,(me(g,73)-.5)*.34);l(z+"sn","snowman",ee,$,le,.8,me(g,74)*1.6-.8,Ee,Ee,h,.5)}for(let ee=0;ee<4;ee++){if(!(b[4]>>ee&1))continue;let $=Q[Math.floor(me(g,ee*11+D*3+2)*Q.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes($)&&($=X===4?D<3?"workshop":"silo":Q.find(Ce=>!/^[+=.]/.test(Ce))||"house1");let le=D===0?.22:.05,[ye,Ae,be]=L(b,lc[ee][0]+(me(g,ee+30)-.5)*le,lc[ee][1]+(me(g,ee+34)-.5)*le),_e=D===0?(me(g,ee+50)-.5)*1.1:0,Qe=c.a/1e3+(ee<2?0:Math.PI)+_e;if($==="."){for(let Ce=0;Ce<(t?1:3);Ce++)l(`⁦${(z)+(ee)}g${$D(Ce)}⁩`,me(g,Ce+ee*5)<.5?"tree1":"tree2",ye+(me(g,Ce+ee*9+90)-.5)*.9,Ae+(me(g,Ce+ee*9+95)-.5)*.9,be,.85+.4*me(g,Ce+70),0,Ee,Ee,h,me(g,Ce+71));continue}if(l(z+ee,$,ye,Ae,be,D===0?1.04:.98,Qe,V(ee),J(ee),h,me(g,ee+13)),Fa[$]&&x.stack>0&&r.push({i:h,m:$,x:ye,y:Ae,z:be,a:Qe,s:.98,p:x.stack*Fa[$],d:x.stackd}),ee===0&&x.hearth>0&&D<5&&(F&1)===0&&r.push({i:h,x:ye+.15*m,y:Ae+.15*v,z:be+[.82,.95,1.45,1.3,1.3][D],r:.055,p:x.hearth,d:x.hearthd}),!t&&(d===0||d>4||ee===1&&X>1)){let[Ce,tt,yt]=L(b,lc[ee][0]*1.86,lc[ee][1]*1.86);l(`⁦${(z)+(ee)}t⁩`,d===0?"tree2":"tree1",Ce,tt,yt,.62+.3*me(g,ee+44),0,Ee,Ee,h,me(g,ee+45))}}}if(d>1){let F=c.b[Math.min(f-1,Math.round(f*.55))];if(F[3]<4&&y>f*.55){let[b,T,g]=L(F,1.36,1.36);l(`w${h}`,"watertower",b,T,g,1.05,0,Ee,Ee,h)}}if(d>3&&f>12){let[F,b,T]=L(c.b[Math.min(y,f)-1],-1.3,1.3);l(`tv${h}`,"mast",F,b,T,1.2,.4,Ee,Ee,h)}ap(c,x,e,h,l,me,t),c.s.H.forEach((F,b)=>{let T=F[0]/100,g=F[1]/100,M=F[2]/100,S=F[3]/1e3;l(`f${h}.${b}`,"farm",T,g,M,.95,S,oc[0][b%3],d>1&&me(u,b+77)<.18+d*.12?iu[1][b%3?0:1]:Ee,h,me(u,b+90)),d>3&&l(`fs${h}.${b}`,"silo",T+1.35,g+.3,M,.6,S,Ee,Ee,h);for(let D=0;D<(t?2:4);D++)l(`ft${h}.${b}.${D}`,"tree1",T-1.3+me(u+b,D)*.4,g-.9+D*.55,M,1.15,0,Ee,Ee,h,me(u+b,D+9))});let C=(F,b)=>{let T=F[b];return T&&[T[0]/100,T[1]/100,(T[2]??0)/100,(T[3]??0)/1e3]},E=(F,b,T,g,M,S=0,D=0)=>{let z=C(T,g);if(z)return l(`${F}${h}.${g}`,b,z[0],z[1],z[2],M,z[3],oc[1][3],Ee,h,me(u,g)),S>0&&r.push({i:h,m:b,x:z[0],y:z[1],z:z[2],a:z[3],s:M,p:S,d:D}),z},R=x.k,p=c.s,w=new Set;for(let[F,b]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let T=R[F];if(!T)continue;let[g,M,S]=T;for(let D=0;D<g;D++)w.add(b+4*D)&&E(F,S?"power1":F,p.S,b+4*D,S?M*1.05:M,(x.burn[F]||0)*Fa[F],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[F])}for(let[F,b,T]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let g=R[F];if(g)for(let M=0;M<Math.min(g[0],T?2:1);M++)E(F,F,p.X,b+M*T,g[1])}for(let[F,b]of[["nuclear",p.N],["abroad",p.C],["solheat",p.T],["geo",p.G],["soec",p.Y],["char",p.K]]){let T=R[F];if(!(!T||!b))for(let g=0;g<Math.min(T[0],b.length);g++)E(F,F,b,g,T[1])}hp(R,p.S,w,h,E,a);for(let F=0;F<(R.wet||0);F++)E("wet","wet",p.L,F,1);x.net&&E("net",x.net==="hp"?"heatpumps":x.net==="wood"?"woodst":x.net==="gas"?"gasst":"power1",p.X,p.X.length-1,x.net==="hp"?1:.62,x.net==="hp"?0:.35,x.net==="coal"?.6:.15);for(let F=0;F<(R.windmill||0);F++){let b=E("mill","mill",p.M,F,1);b&&l(`mills${h}.${F}`,"sails",b[0]+Math.sin(b[3])*.36,b[1]-Math.cos(b[3])*.36,b[2]+1.62,1,b[3],Ee,Ee,h,me(u,F+5))}for(let F=0;F<(R.watermill||0);F++){let b=E("wm","watermill",p.R,F,1.05);b&&l(`wmw${h}.${F}`,"wheel",b[0]-.63*Math.cos(b[3]),b[1]-.63*Math.sin(b[3]),b[2]+.21,1.05,b[3],Ee,Ee,h,me(u,F+5))}for(let F=0;F<(R.turbine||0);F++)E("hy","hydro",p.R,p.R.length-1-F,1.05);for(let F=0;F<(R.biogas||0);F++)E("bio","biogas",p.B,F,1);for(let F=0;F<(R.sun||0);F++)E("pv","solar",p.P,F,1.05);(R.wind||[]).forEach((F,b)=>{let T=C(p.W,b);if(!T)return;let g=e.yaw+T[3]*.25,M=F<0?"tower0":"tower",S=i.hub[M],D=Math.abs(F);l(`wt${h}.${b}`,M,T[0],T[1],T[2],D,g,Ee,Ee,h,me(u,b)),l(`wb${h}.${b}`,F<0?"vanes":"blades",T[0]-S[1]*-Math.sin(g)*D,T[1]+S[1]*Math.cos(g)*D,T[2]+S[2]*D,D,g,Ee,Ee,h,me(u,b+300))}),(R.sea||[]).forEach((F,b)=>{let T=p.O[b];if(!T)return;let g=e.yaw+(me(u,b)-.5)*.12,M=i.hub.towersea,S=T[0]/100,D=T[1]/100;l(`ot${h}.${b}`,"towersea",S,D,0,F,g,Ee,Ee,13,me(u,b)),l(`ob${h}.${b}`,"blades",S+M[1]*Math.sin(g)*-F,D+M[1]*Math.cos(g)*F,M[2]*F,F*1.06,g,Ee,Ee,13,me(u,b+300))});for(let F=0;F<(R.forest||0);F++){let b=C(p.F,F);if(!b)continue;let T=t?9:19;for(let g=0;g<T;g++){let M=1.75*Math.sqrt((g+.5)/T),S=g*2.4+F;l(`wo${h}.${F}.${g}`,me(u+F,g)<.45?"pine":"tree1",b[0]+M*Math.cos(S),b[1]+M*Math.sin(S),b[2],1.05+.5*me(u+F,g+40),0,Ee,Ee,h,me(u+F,g+60))}}}),e.store&&e.store.forEach((c,h)=>c&&l(`ccs${h}`,"platform",i.ccs[h][0],i.ccs[h][1],0,1.25,.3,Ee,Ee,13)),{out:n,plots:s,smoke:r,glow:a}}function gp(i,e){let t=[],n=[],s=[],r=[],a=[],o=[],l=[],c=e["m.P"].length/3,h=e["m.I"].length,x=b=>Math.round(b/8*32767),m=(b,T,g,M,S)=>{let D=c+t.length/3;for(let[z,V]of b.entries())t.push(x(V[0]),x(V[1]),x(V[2])),n.push(T[0]*127,T[1]*127),s.push(g),r.push(M),a.push(S[z]),o.push(0,0);l.push(D,D+1,D+2,D,D+2,D+3)},v=(b,T,g,M,S,D,z,V=0,J=0,X=150)=>{let Q=b+J,se=T-J,fe=g+J,ee=M-J,$=[X,X,245,245];m([[b,g,S],[T,g,S],[se,fe,D],[Q,fe,D]],[0,-1],z,V,$),m([[T,g,S],[T,M,S],[se,ee,D],[se,fe,D]],[1,0],z,V,$),m([[T,M,S],[b,M,S],[Q,ee,D],[se,ee,D]],[0,1],z,V,$),m([[b,M,S],[b,g,S],[Q,fe,D],[Q,ee,D]],[-1,0],z,V,$),m([[Q,fe,D],[se,fe,D],[se,ee,D],[Q,ee,D]],[0,0],z,V,[255,255,255,255])},y=([b,T,g])=>{let M=Math.abs(b)+Math.abs(T)+Math.abs(g);return b/=M,T/=M,g>=0?[b,T]:[(1-Math.abs(T))*(b<0?-1:1),(1-Math.abs(b))*(T<0?-1:1)]},f=(b,T,g,M)=>{let S=c+t.length/3;for(let D=0;D<2;D++)for(let z=0;z<b;z++){let[V,J,X]=T(z,D);t.push(x(V[0]),x(V[1]),x(V[2])),n.push(J[0]*127,J[1]*127),s.push(g),r.push(M),a.push(X),o.push(0,0)}for(let D=0;D<b;D++){let z=(D+1)%b;l.push(S+D,S+z,S+b+z,S+D,S+b+z,S+b+D)}},d=0,u=(b,T)=>{let g=d=h+l.length;T(),i.models[b]={i:[g,h+l.length-g],f:[40,20]}},A=(b,T)=>{let g=i.models[b],[M,S]=g.i,D=h+l.length;for(let z=M;z<M+S;z++)l.push(e["m.I"][z]);T(),g.i=[D,h+l.length-D]},L=b=>{let T=i.pal.indexOf(b);return T<0?i.pal.push(b)-1:T},C=(b,T,g=0,M=235)=>{let S=b[0],D=b[1],z=b[3],V=[D[0]-S[0],D[1]-S[1],D[2]-S[2]],J=[z[0]-S[0],z[1]-S[1],z[2]-S[2]];m(b,y([V[1]*J[2]-V[2]*J[1],V[2]*J[0]-V[0]*J[2],V[0]*J[1]-V[1]*J[0]]),T,g,[M,M,M,M])},E=(b,{x:T=0,y:g=0,z:M=0,f:S=1,n:D=12,k:z=0,sx:V=1,sy:J=1,col:X}={})=>{let Q=b.map((se,fe)=>{let ee=b[Math.max(0,fe-1)],$=b[Math.min(b.length-1,fe+1)],le=$[1]-ee[1],ye=ee[0]-$[0],Ae=Math.hypot(le,ye)||1;return[le/Ae,ye/Ae]});if(!X){for(let se=0;se<b.length-1;se++)f(D,(fe,ee)=>{let $=se+ee,le=fe/D*6.28319;return[[T+S*V*b[$][0]*Math.cos(le),g+S*J*b[$][0]*Math.sin(le),M+S*b[$][1]],y([Q[$][0]*Math.cos(le)/V,Q[$][0]*Math.sin(le)/J,Q[$][1]+1e-4]),M+S*b[$][1]<.03?170:245]},b[se][2],Array.isArray(z)?z[se]:z);return}for(let se=0;se<b.length-1;se++)for(let fe=0;fe<D;fe++){let ee=[fe/D*6.28319,(fe+1)/D*6.28319],$=(_e,Qe)=>[T+S*V*b[Qe][0]*Math.cos(_e),g+S*J*b[Qe][0]*Math.sin(_e),M+S*b[Qe][1]],le=(_e,Qe)=>y([Q[Qe][0]*Math.cos(_e)/V,Q[Qe][0]*Math.sin(_e)/J,Q[Qe][1]+1e-4]),ye=X?X(se,(ee[0]+ee[1])/2):b[se][2],Ae=c+t.length/3,be=[[ee[0],se],[ee[1],se],[ee[1],se+1],[ee[0],se+1]];for(let[_e,Qe]of be){t.push(...$(_e,Qe).map(x));let Ce=le(_e,Qe);n.push(Ce[0]*127,Ce[1]*127),s.push(ye),r.push(Array.isArray(z)?z[se]:z),a.push(M+S*b[Qe][1]<.03?170:245),o.push(0,0)}l.push(Ae,Ae+1,Ae+2,Ae,Ae+2,Ae+3)}},R=(b,T,g,M,S,D,{n:z=10,k:V=0,cap:J=D}={})=>{let X=(fe,ee,$)=>{let le=[0,0,0];return le[b]=$,le[(b+1)%3]=ee*Math.cos(fe),le[(b+2)%3]=ee*Math.sin(fe),[T[0]+le[0],T[1]+le[1],T[2]+le[2]]},Q=fe=>{let ee=[0,0,0];return ee[(b+1)%3]=Math.cos(fe),ee[(b+2)%3]=Math.sin(fe),y(ee)},se=fe=>{let ee=[0,0,0];return ee[b]=fe,y(ee)};f(z,(fe,ee)=>{let $=fe/z*6.28319;return[X($,ee?M:g,ee?S:0),Q($),225]},D,V);for(let[fe,ee,$]of[[g,0,-1],[M,S,1]]){if(J<0||fe<1e-4)continue;let le=c+t.length/3,ye=se($);for(let Ae=0;Ae<z;Ae++)t.push(...X(Ae/z*6.28319,fe,ee).map(x)),n.push(ye[0]*127,ye[1]*127),s.push(J),r.push(0),a.push(235),o.push(0,0);for(let Ae=1;Ae<z-1;Ae++)$>0?l.push(le,le+Ae,le+Ae+1):l.push(le,le+Ae+1,le+Ae)}},p=(b,T,g,M,S=5,D=g,z=0)=>{let V=[T[0]-b[0],T[1]-b[1],T[2]-b[2]],J=Math.hypot(...V)||1;V.forEach(($,le)=>V[le]=$/J);let X=Math.abs(V[2])<.9?[0,0,1]:[1,0,0],Q=($,le)=>[$[1]*le[2]-$[2]*le[1],$[2]*le[0]-$[0]*le[2],$[0]*le[1]-$[1]*le[0]],se=Q(X,V),fe=Math.hypot(...se);se.forEach(($,le)=>se[le]=$/fe);let ee=Q(V,se);f(S,($,le)=>{let ye=$/S*6.28319,Ae=Math.cos(ye),be=Math.sin(ye),_e=[0,1,2].map(tt=>se[tt]*Ae+ee[tt]*be),Qe=le?T:b,Ce=le?D:g;return[_e.map((tt,yt)=>Qe[yt]+tt*Ce),y(_e),235]},M,z)},w=b=>{let T=Math.cos(b),g=Math.sin(b),M=l[d-h]-c,S=1e9;for(let D=M;D<t.length/3;D++){let z=t[3*D],V=t[3*D+2];t[3*D]=Math.round(z*T-V*g),t[3*D+2]=Math.round(z*g+V*T),S=Math.min(S,t[3*D+2]);let J=n[2*D]/127,X=n[2*D+1]/127,Q=1-Math.abs(J)-Math.abs(X);Q<0&&([J,X]=[(1-Math.abs(X))*(J<0?-1:1),(1-Math.abs(J))*(X<0?-1:1)]);let se=y([J*T-Q*g,X,J*g+Q*T]);n[2*D]=se[0]*127,n[2*D+1]=se[1]*127}for(let D=M;D<t.length/3;D++)t[3*D+2]-=S};function F(){if(c+t.length/3>65535)throw new Error("too many corners: "+(c+t.length/3));let b=(T,g,M)=>{let S=new g(e[T].length+M.length);S.set(e[T]),S.set(M,e[T].length),e[T]=S};b("m.P",Int16Array,t),b("m.N",Int8Array,n),b("m.C",Uint8Array,s),b("m.K",Uint8Array,r),b("m.S",Uint8Array,a),b("m.U",Int8Array,o),b("m.I",Uint16Array,l)}return{P:t,N:n,C:s,K:r,S:a,U:o,I:l,v0:c,q:x,oct:y,quad:m,box:v,face:C,round:E,tube:R,rod:p,make:u,decorate:A,lean:w,hue:L,done:F}}function au(i,e=!1){let{idx:t,n}=i,s=new Uint8Array((n+t.length)*16);s.set(i.points);let r=new Int8Array(s.buffer),a=new Uint16Array(s.buffer),o=new Float32Array(3*n);for(let A=0;A<n;A++){let L=r[A*16+6]/127,C=r[A*16+7]/127,E=1-Math.abs(L)-Math.abs(C);if(E<0){let p=L;L=(1-Math.abs(C))*(p<0?-1:1),C=(1-Math.abs(p))*(C<0?-1:1)}let R=1/Math.hypot(L,C,E);o[3*A]=L*R,o[3*A+1]=C*R,o[3*A+2]=E*R}let l=new Map,c=new Uint32Array(t.length*4),h=((e?.046:.072)*8191/i.span)**2,x=n,m=0;function v(A,L){let C=A<L?A*n+L:L*n+A,E=l.get(C);if(E!==void 0)return E;let R=16*A,p=16*L,w=8*A,F=8*L,b=a[F]-a[w],T=a[F+1]-a[w+1],g=a[F+2]-a[w+2];if(b*b+T*T+g*g<h)return-1;let M=A*3,S=L*3,D=o[M],z=o[M+1],V=o[M+2],J=o[S],X=o[S+1],Q=o[S+2],se=D*J+z*X+V*Q;if(se<.4||se>.99975)return-1;let fe=s[R+12],ee=s[R+13],$=s[p+12],le=s[p+13],ye=fe,Ae=ee,be=s[R+14],_e=s[p+14];if(fe===ee||be===255)if(be=255,fe===$)Ae=le;else if(fe===le)Ae=$,_e=255-_e;else if($===le||_e===255)Ae=$,_e=0;else return-1;else if($===le||_e===255){if($!==fe&&$!==ee)return-1;_e=$===fe?255:0}else if($===ee&&le===fe)_e=255-_e;else if($!==fe||le!==ee)return-1;let Qe=x++,Ce=Qe*16,tt=(D*b+z*T+V*g)*.125,yt=(J*b+X*T+Q*g)*.125;for(let gt=0;gt<3;gt++){let Fn=(a[w+gt]+a[F+gt])*.5-tt*o[M+gt]+yt*o[S+gt];a[8*Qe+gt]=Math.max(0,Math.round(Fn))}let dt=D+J,Ht=z+X,Wt=V+Q,dn=Math.abs(dt)+Math.abs(Ht)+Math.abs(Wt);if(dt/=dn,Ht/=dn,Wt<0){let gt=dt;dt=(1-Math.abs(Ht))*(gt<0?-1:1),Ht=(1-Math.abs(gt))*(Ht<0?-1:1)}r[Ce+6]=Math.round(127*dt),r[Ce+7]=Math.round(127*Ht);for(let gt=8;gt<12;gt++)s[Ce+gt]=Math.round((s[R+gt]+s[p+gt])*.5);return s[Ce+12]=ye,s[Ce+13]=Ae,s[Ce+14]=Math.round((be+_e)*.5),l.set(C,Qe),Qe}function y(A,L,C){c[m++]=A,c[m++]=L,c[m++]=C}function f(A,L,C,E){y(A,E,C),y(E,L,C)}function d(A,L,C,E,R){y(E,L,R),y(A,E,C),y(E,R,C)}let u=new Map;for(let[A,L,C]of i.chunks){let E=m;for(let R=L;R<L+C;R+=3){let p=t[R],w=t[R+1],F=t[R+2],b=v(p,w),T=v(w,F),g=v(F,p);b>=0&&T>=0&&g>=0?(y(p,b,g),y(b,w,T),y(g,T,F),y(b,T,g)):b>=0&&T>=0?d(p,w,F,b,T):T>=0&&g>=0?d(w,F,p,T,g):g>=0&&b>=0?d(F,p,w,g,b):b>=0?f(p,w,F,b):T>=0?f(w,F,p,T):g>=0?f(F,p,w,g):y(p,w,F)}u.set(L,[E,m-E])}return{points:s.slice(0,16*x),idx:c.slice(0,m),ranges:u,n:x}}var Qi=0,$s=1,hc=2,Ua=3,xp=4,Rs=5,uc=6,ou=7;var cc=6.2;function vp(i,{mesh:e,own:t,small:n}){let s=au(i,!0),r=s.n,a=s.points,o=new Uint8Array(a.length),l=i.bones.map(L=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[L]||[0,0,0]);o.set(a);for(let L=0;L<r;L++){let C=L*16,E=a[C+14]/255,R=[0,0,0,0,0],p=[0,0,0,0,0],w=0;for(let[b,T]of[[a[C+12],E],[a[C+13],1-E]]){let[g,,M]=l[b];R[g]+=T,p[g]+=M*T,b>0&&b<9&&(w+=T)}let F=0;for(let b=1;b<5;b++)R[b]>(F?R[F]:0)&&(F=b);o[C+12]=F,o[C+13]=255*(F>2?Math.abs(R[3]-R[4]):R[F]),o[C+14]=255*p[F],o[C+15]=255*w}let c=new Pi(new Uint16Array(o.buffer),8),h=new Pi(o,16),x=new ai(c,3,0,!0),m=new Pi(new Int8Array(o.buffer),16),v=new ai(m,2,6,!0),y=new ai(h,4,8,!0),f=new ai(h,4,12,!1),d=new ft(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),u={},A=n?90:150;for(let[L,C,E]of i.chunks){let R=new $i,p=i.joints[L],w=S=>{let D=new Ss(new Float32Array(A*4),4);return D.setUsage(Or),R.setAttribute(S,D),D},F=(S,D)=>[(p[S+"R"][1]+p[S+"L"][1])/2,(p[S+"R"][2]+p[S+"L"][2])/2],[b,T]=s.ranges.get(C),g=new(s.n>65535?Uint32Array:Uint16Array)(E+T);g.set(i.idx.subarray(C,C+E)),g.set(s.idx.subarray(b,b+T),E),R.setIndex(new Mt(g,1)),R.setAttribute("position",x),R.setAttribute("aO",v),R.setAttribute("aC",y),R.setAttribute("aB",f);let M={c:0,g:R,P:w("iP"),R:w("iR"),A:w("iA")};M.m=e(R,t(Ad,Jh,{uL:{value:d},uJ:{value:new ft(...F("S"),...F("E"))},uK:{value:new ft(...F("H"),...F("K"))}}),1),R.instanceCount=0,M.m.visible=!1,u[L]=M,M.m.onBeforeRender=(S,D,z)=>{let V=M.P.array,J=z.position,X=S.domElement.height*z.projectionMatrix.elements[5]*cc/(n?104:80),Q=!1;for(let se=0;se<4*M.c;se+=4)if((J.x-V[se])**2+(J.y-V[se+1])**2+(J.z-V[se+2])**2<(V[se+3]*X)**2){Q=!0;break}R.setDrawRange(Q?E:0,Q?T:E)}}return{has:L=>!!u[L],kinds:Object.keys(u),clear(){for(let L in u)u[L].c=0},add(L,C,E,R,p,w,F=0,b=0,T=[.6,.6,.6],g=13){let M=u[L];if(!M||M.c>=A)return;let S=4*M.c++;M.P.array.set([C,E,R,p/cc],S),M.R.array.set([Math.cos(w),Math.sin(w),b%6283.1853,F],S),M.A.array.set([T[0],T[1],T[2],g],S)},flush(){for(let L in u){let C=u[L];if(C.g.instanceCount=C.c,C.m.visible=C.c>0,C.c)for(let E of[C.P,C.R,C.A])E.clearUpdateRanges(),E.addUpdateRange(0,C.c*4),E.needsUpdate=!0}}}}function _p(i,{mesh:e,own:t,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let h=au(s),x=new en,m=h.points,v=new Pi(new Uint16Array(m.buffer,m.byteOffset,m.length/2),8),y=new Pi(m,16),f=new Pi(new Int8Array(m.buffer,m.byteOffset,m.length),16),d=new Uint32Array(s.idx.length+h.idx.length);return d.set(s.idx),d.set(h.idx,s.idx.length),x.userData.ranges=h.ranges,x.setAttribute("position",new ai(v,3,0,!0)),x.setAttribute("aO",new ai(f,2,6,!0)),x.setAttribute("aC",new ai(y,4,8,!0)),x.setAttribute("aB",new ai(y,4,12,!1)),x.setIndex(new Mt(d,1)),x})()),a=new Float32Array(252),o={uL:{value:new ft(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:a},uAt:{value:new ft},uTo:{value:new ft}},l=t(Ed,Rd,o),c=[0,1,2,3,4].map(()=>{let h=e(r,l,1);return h.visible=!1,h});return{P:i,show(h,x,m,v,y,f,d){i.matrices(d).forEach((A,L)=>a.set(A,L*12)),o.uAt.value.set(h,x,m,v/cc),o.uTo.value.set(Math.cos(y),Math.sin(y),f,0);let u=i.parts();c.forEach((A,L)=>{A.visible=!!u[L],u[L]&&(A.range=u[L])})},ready(){c.forEach(h=>h.onBeforeRender=(x,m,v)=>{let[y,f]=h.range,d=v.position,u=o.uAt.value;if(x.domElement.height*v.projectionMatrix.elements[5]*u.w*cc>220*Math.hypot(d.x-u.x,d.y-u.y,d.z-u.z)){let[L,C]=r.userData.ranges.get(y);r.setDrawRange(s.idx.length+L,C)}else r.setDrawRange(y,f)})},hide(){c.forEach(h=>h.visible=!1)},gone(){c.forEach(h=>n.remove(h)),l.dispose()}}}var yp=(i,e,t)=>i<e?e:i>t?t:i;function Mp({box:i,quad:e,make:t}){t("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),t("ring",()=>{for(let a=0;a<28;a++){let o=a/28*6.28319,l=(a+1)/28*6.28319,c=Math.cos,h=Math.sin;e([[.8*c(o),.8*h(o),0],[1*c(o),1*h(o),0],[1*c(l),1*h(l),0],[.8*c(l),.8*h(l),0]],[0,0],29,0,[255,255,255,255])}}),t("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,a=.71,o=.3,l=.12;for(let[c,h,x,m]of[[0,o,0,(a-l)/2],[0,o,(a+l)/2,a],[o+l,r,0,(a-l)/2],[o+l,r,(a+l)/2,a]])i(n+c,n+h,-.012,.012,s+x,s+m,27,0,0,235);i(n+o,n+o+l,-.014,.014,s,s+a,0,0,0,240),i(n,n+r,-.013,.013,s+(a-l)/2,s+(a+l)/2,0,0,0,240)})}function hu(i,e,t){let n=i.models[t];if(n.size)return n.size;let[s,r]=n.i,a=e["m.I"],o=e["m.P"],l=0,c=0;for(let h=s;h<s+r;h++){let x=a[h]*3;l=Math.max(l,o[x+2]),c=Math.max(c,Math.abs(o[x]),Math.abs(o[x+1]))}return n.size=[l/32767*8,c/32767*8]}var Oa=3.05,Sp=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function jv(i,e,t){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=m=>{let v=m[0]/100-r,y=m[1]/100-a;return[Math.round((v*n+y*s)/Oa),Math.round((-v*s+y*n)/Oa)]},l=new Map,c=(m,v)=>m*4096+v,h=(m,v,y)=>{let f=c(m,v),d=l.get(f);if(!d){let u=(m-.5)*Oa,A=(v-.5)*Oa;l.set(f,d={x:r+u*n-A*s,y:a+u*s+A*n,z:y,to:new Set})}return d},x=[];for(let m=0;m<e;m++){let v=i.b[m],[y,f]=o(v),d=v[2]/100,u=[h(y,f,d),h(y+1,f,d),h(y+1,f+1,d),h(y,f+1,d)];for(let A=0;A<4;A++){let L=u[(A+1)%4];t([u[A].x,u[A].y],[L.x,L.y])&&(u[A].to.add(L),L.to.add(u[A]))}x.push({z:v[3],q:u})}return{B:x,all:[...l.values()].filter(m=>m.to.size)}}function e_(i,e){if(i===e)return[i];let t=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let a=n[r];if(a===e)break;for(let o of a.to)t.has(o)||(t.set(o,a),n.push(o))}if(!t.has(e))return null;let s=[];for(let r=e;r;r=t.get(r))s.push(r);return s.reverse()}var lu=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],cu=i=>i<5?0:i<10?1:i<14?2:3,uu=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function bp(i,e,t,n,s=0,r=()=>!0,a=()=>!0){let o=Ji(i,e),l=jv(i,o,a),c=l.B.filter(u=>u.z>0&&u.z<4||u.z===5),h=l.B.filter(u=>u.z===4||u.z===0||u.z===1),x=[],m=Sp[e.age<2?0:e.age<4?1:2],v=[...i.s.H.slice(0,e.age<3?7:3),...e.k.coal||e.k.gasst||e.k.woodst||e.k.oilst||e.k.nuclear?i.s.S.slice(0,1):[]].map(u=>[u[0]/100,u[1]/100,u[2]/100]),y=Math.round((n?46:80)*yp(.35+o/22,.4,1.5));if(!c.length||!h.length)return x;for(let u=0;u<y;u++){let A=c[Math.floor(me(t*97+u,11)*c.length)],L=A.q[Math.floor(me(t*97+u,12)*4)],C=me(t*97+u,13)<(e.age<2?.42:e.age<4?.18:.07)&&v.length,E=null,R=null;if(C){R=v[Math.floor(me(t*97+u,14)*v.length)];let M=1e9;for(let S of l.all){let D=Math.hypot(S.x-R[0],S.y-R[1]);D<M&&(M=D,E=S)}if(!E||!a([E.x,E.y],R))continue}else E=h[Math.floor(me(t*97+u,15)*h.length)].q[Math.floor(me(t*97+u,16)*4)];let p=e_(L,E);if(!p||p.length+(R?1:0)<2)continue;let w=(me(t*97+u,17)<.5?-1:1)*(.3+.08*me(t*97+u,37)),F=p.map((M,S)=>{let D=p[Math.min(p.length-1,S+1)],z=p[Math.max(0,S-1)],V=Math.hypot(D.x-z.x,D.y-z.y)||1;return[M.x-(D.y-z.y)/V*w,M.y+(D.x-z.x)/V*w,M.z]});R&&F.push([R[0]+(me(u,18)-.5)*1.2,R[1]+(me(u,19)-.5)*1.2,R[2]]);let b=[0];for(let M=1;M<F.length;M++)b.push(b[M-1]+Math.hypot(F[M][0]-F[M-1][0],F[M][1]-F[M-1][1]));let T=b[b.length-1],g=C&&s<5?"farmer":lu[cu(s)][Math.floor(me(u,20)*6)];x.push({m:g,p:F,L:b,len:T,v:.46+.24*me(u,21),rest:3+7*me(u,22),s:0,phase:me(t*97+u,23)*(2*T/.6+16),c:m[Math.floor(me(u,24)*m.length)],k:(/girl|boy/.test(g)?.68:.95)+.12*me(u,25)})}let f=Math.cos(i.a/1e3),d=Math.sin(i.a/1e3);for(let[u,{type:A}]of ac(i,e)){let L=i.b[u],C=A==="parks"?.05:A==="services"?-.39:.82,E=A==="parks"?-.87:A==="services"?-1.1:-1.19,R=nu(i),p=Math.cos(R),w=Math.sin(R);for(let F of[-1,1]){let b=C+F*.185,T=R+(F>0?Math.PI:0),g=fc(s,t*97+u*2+F,e.age);x.push({...g,at:[L[0]/100+b*p-E*w,L[1]/100+b*w+E*p,L[2]/100+.07,T]})}}if(l.all.length)for(let u=0;u<(n?7:12);u++){let A=l.all[Math.floor(me(t*53+u,31)*l.all.length)],L=me(t*53+u,32)<.5?-1:1,C=me(t*53+u,38)<.5?-1:1,E=me(t*53+u,39)<.5,R=b=>{let T=E?C*b:L*.345,g=E?L*.345:C*b;return[A.x+T*f-g*d,A.y+T*d+g*f]},p=R(.62),w=R(1.1);if(!r(...p)||!r(...w))continue;let F=Math.atan2(w[1]-p[1],w[0]-p[0]);for(let b of[1,-1]){let T=b>0?p:w;x.push({m:lu[cu(s)][Math.floor(me(u*2+(b>0?1:0),33)*5)],at:[T[0],T[1],A.z+.05,F+(b>0?0:Math.PI)],phase:9*me(u*2+(b>0?1:0),34),c:m[Math.floor(me(u*2+(b>0?1:0),35)*m.length)],k:.95+.12*me(u,36)})}}if(o>i.core){let u=i.b.slice(i.core,o),A=(L,C,E)=>{let R=-1/0;for(let p of u){let w=L-p[0]/100,F=C-p[1]/100,b=Math.max(Math.abs(w*f+F*d),Math.abs(F*f-w*d))-Oa*.5;if(b>=.3)continue;let T=p[2]/100+.05;b<=0?R=Math.max(R,T):T>E&&(R=Math.max(R,E+(T-E)*(1-b/.3)))}return R===-1/0?E:R};for(let L of x)L.at?L.at[2]=A(L.at[0],L.at[1],L.at[2]):L.pavement=A}return x}var fc=(i,e,t=0)=>{let n=lu[cu(i)][Math.floor(me(e,40)*6)],s=Sp[t<2?0:t<4?1:2];return{m:n,c:s[Math.floor(me(e,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*me(e,42),phase:9*me(e,43)}};function fu(i,e){if(i.at)return[...i.at,1,0,Math.sin(e*.37+i.phase*3)>.72?Rs:Qi];let t=i.len/i.v,n=2*t+2*i.rest,s=(e+i.phase)%n,r,a=!1;if(s<i.rest)return null;if(s-=i.rest,s<t)r=s*i.v;else{if(s-=t,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,a=!0}let o=i.L,l=0;for(;l<o.length-2&&o[l+1]<r;)l++;let c=i.p[l],h=i.p[l+1],x=o[l+1]-o[l]||1,m=yp((r-o[l])/x,0,1),v=c[0]+(h[0]-c[0])*m,y=c[1]+(h[1]-c[1])*m,f=c[2]+(h[2]-c[2])*m+.05;return[v,y,i.pavement?i.pavement(v,y,f):f,Math.atan2(h[1]-c[1],h[0]-c[0])+(a?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),a?i.len-r:r,$s]}var ji=3.05,ui=.145,fi=.37,Fi=ji-2*fi,du=(i,e,t)=>i<e?e:i>t?t:i,t_={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function wp({make:i,box:e,round:t,tube:n,rod:s,hue:r}){let v=r("#2b2d31"),y=r("#f3ead6"),f=r("#c79a5b"),d=r("#5fd08a"),u=(E,R,p,w,F,b=11)=>{n(1,[E,R-F,p],w,w,2*F,v,{n:12});let T=R<0?-1:1;n(1,[E,R+T*F-(T<0?.003:0),p],w*.58,w*.58,.003,b,{n:8})},A=(E,R,p,w)=>{let b=(T,g,M)=>[E+g*Math.cos(T),R+M,p+g*Math.sin(T)];for(let T=0;T<14;T++){let g=T/14*6.28319,M=(T+1)/14*6.28319;s(b(g,w,0),b(M,w,0),.016,v,4)}for(let T=0;T<3;T++){let g=T*1.0472+.3;s(b(g,w,0),b(g+3.14159,w,0),.005,11,3)}s([E,R-.022,p],[E,R+.022,p],.018,11,5)},L=(E,R)=>{s([E,-.105,R],[E,.105,R],.011,11,4);for(let p of[-1,1])s([E-.002,p*.105,R],[E-.045,p*.115,R-.004],.014,v,4)},C=E=>()=>{let R=(p,w,F=.014)=>s(p,w,F,0,5,F,9);A(-.225,0,.15,.15),A(.235,0,.15,.15),R([-.225,.014,.15],[-.03,.014,.14]),R([-.03,0,.14],[-.092,0,.345]),R([-.03,0,.14],[.15,0,.33]),R([-.085,0,.32],[.148,0,.345]),R([-.225,0,.15],[-.088,0,.33],.01),R([.143,0,.405],[.235,0,.15],.015),s([.143,0,.4],[.128,0,.455],.011,11,4),L(.122,.458),e(-.15,-.03,-.034,.034,.345,.372,46,0,.008),e(-.33,-.13,-.03,.03,.312,.322,34),n(1,[-.03,-.028,.14],.036,.036,.056,34,{n:8}),E&&(e(.205,.335,-.07,.07,.325,.425,f,0,-.012),e(.211,.329,-.064,.064,.4255,.4265,46))};i("bike",C(!1)),i("bikeb",C(!0)),i("boxbike",()=>{let E=(R,p,w=.014)=>s(R,p,w,0,5,w,9);A(-.3,0,.15,.15);for(let R of[-1,1])A(.3,R*.205,.13,.13);E([-.3,.014,.15],[-.11,.014,.14]),E([-.11,0,.14],[-.165,0,.345]),E([-.11,0,.14],[.08,0,.23]),E([-.3,0,.15],[-.16,0,.33],.01),s([.08,0,.23],[.045,0,.44],.013,11,4),L(.04,.446),e(-.225,-.105,-.034,.034,.345,.372,46,0,.008),n(1,[-.11,-.028,.14],.036,.036,.056,34,{n:8}),e(.095,.505,-.165,.165,.105,.3,0,9,-.018),e(.112,.488,-.15,.15,.3005,.3015,46),s([.3,-.185,.13],[.3,.185,.13],.012,34,4)}),i("oldcar",()=>{e(-.1,.096,-.032,.032,.024,.036,34),e(-.104,.026,-.039,.039,.034,.07,0,9,.002),e(.026,.09,-.024,.024,.034,.064,0,9,.004),e(.089,.094,-.021,.021,.03,.062,11,0,.002),e(-.094,.02,-.036,.036,.07,.098,32,0,.003);for(let E of[-.094,-.038,.016])for(let R of[-1,1])e(E,E+.006,R<0?-.0385:.034,R<0?-.034:.0385,.07,.098,0,9);e(-.101,.028,-.04,.04,.098,.107,46,0,.006);for(let E of[-1,1]){let R=E<0?-.054:.034,p=E<0?-.034:.054;for(let w of[.06,-.066])e(w-.034,w+.034,R,p,.046,.055,0,9,.004),u(w,E*.045,.025,.025,.006,y);e(-.04,.034,R,p,.026,.031,34),n(0,[.078,E*.031,.06],.0085,.01,.014,11,{n:8,cap:47})}n(0,[-.112,0,.056],.021,.021,.008,v,{n:12}),n(0,[-.114,0,.056],.012,.012,.003,y,{n:8})}),i("bus",()=>{e(-.205,.205,-.052,.052,.026,.072,0,9,.002),e(-.202,.202,-.05,.05,.072,.108,32);for(let E of[-.202,-.137,-.072,-.007,.058,.123,.194])e(E,E+.008,-.0515,.0515,.072,.108,y);e(-.205,.205,-.052,.052,.106,.123,y,0,.007),e(-.206,.206,-.0528,.0528,.068,.0725,y),e(.2045,.2065,-.03,.03,.109,.118,47,0,.001);for(let E of[-1,1]){e(.2045,.207,E*.036-.008,E*.036+.008,.036,.046,47),e(-.207,-.2045,E*.036-.008,E*.036+.008,.036,.046,27);for(let R of[.128,-.118])u(R,E*.046,.026,.026,.008)}}),i("puff",()=>{let E=[];for(let R=0;R<=6;R++){let p=(R/6-.5)*3.14159;E.push([Math.cos(p),Math.sin(p),0])}t(E,{n:8,k:9})}),i("charger",()=>{e(-.03,.03,-.022,.022,0,.3,y,0,.003),e(.0295,.032,-.014,.014,.205,.265,d),e(-.034,.034,-.026,.026,.3,.314,34),s([.028,0,.15],[.07,.012,.055],.008,34,4),s([.07,.012,.055],[.03,.03,.12],.008,34,4)})}function Tp(i,e,t){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=new Map,l=[],c=(h,x,m)=>{let v=h*4096+x,y=o.get(v);if(!y){let f=(h-.5)*ji,d=(x-.5)*ji;o.set(v,y={x:r+f*n-d*s,y:a+f*s+d*n,z:m,out:[],by:null})}return y};for(let h=0;h<e;h++){let x=i.b[h];if(x[4]!==15)continue;let m=x[0]/100-r,v=x[1]/100-a,y=Math.round((m*n+v*s)/ji),f=Math.round((-m*s+v*n)/ji),d=x[2]/100,u=[c(y,f+1,d),c(y+1,f+1,d),c(y+1,f,d),c(y,f,d)],A=u.map((L,C)=>{let E=u[(C+1)%4],R=[(E.x-L.x)/ji,(E.y-L.y)/ji];return{A:L,B:E,d:R,r:[R[1],-R[0]],z:d,on:[]}});if(A.every(L=>[.1,.5,.9].every(C=>t(L.A.x+L.d[0]*C*ji+L.r[0]*.2,L.A.y+L.d[1]*C*ji+L.r[1]*.2))))for(let L of A)L.A.out.push(L),l.push(L)}return l}function n_(i,e){let t=i.d[0]*e.d[0]+i.d[1]*e.d[1],n=i.r[0]*e.d[0]+i.r[1]*e.d[1];return t>.5?[2*fi,2*fi]:t<-.5?[3.14159*ui,4*ui]:n>0?[1.5708*(fi-ui),1.657*(fi-ui)]:[1.5708*(fi+ui),1.657*(fi+ui)]}function i_(i,e){let t=i.a,n=i.to;if(e<=Fi){let E=fi+e;return[t.A.x+t.d[0]*E+t.r[0]*ui,t.A.y+t.d[1]*E+t.r[1]*ui,Math.atan2(t.d[1],t.d[0])]}let[s,r]=i.bend,a=du((e-Fi)/s,0,1),o=t.B,l=o.x-t.d[0]*fi+t.r[0]*ui,c=o.y-t.d[1]*fi+t.r[1]*ui,h=o.x+n.d[0]*fi+n.r[0]*ui,x=o.y+n.d[1]*fi+n.r[1]*ui,m=a*a,v=m*a,y=2*v-3*m+1,f=v-2*m+a,d=3*m-2*v,u=v-m,A=6*m-6*a,L=3*m-4*a+1,C=3*m-2*a;return[y*l+f*r*t.d[0]+d*h+u*r*n.d[0],y*c+f*r*t.d[1]+d*x+u*r*n.d[1],Math.atan2(A*(c-x)+L*r*t.d[1]+C*r*n.d[1],A*(l-h)+L*r*t.d[0]+C*r*n.d[0])]}var Zs=i=>i.map(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255)),Cs={old:Zs(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:Zs(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:Zs(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:Zs(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:Zs(["#e3a52f"]),newbus:Zs(["#4fb889"]),box:Zs(["#d8543f","#3d7fb5","#e9b949"])};function Ap(i,e,t,n,s){let r=[];if(i.length<4)return r;let a=n>1,o=a?t<8?.24:t<11?.34:.46:t<4?.2:.34,l=Math.min(s?34:52,Math.max(2,Math.round(i.length*o)));for(let c=0;c<l;c++){let h=me(e*61+c,71),x=me(e*61+c,72),m="cart";if(a){let A=t<11?.34:t<16?.24:.36,L=.11,C=t<8?0:.07,E=t<9?.12:0;m=h<A?t>=14&&h<A*.34?"boxbike":x<.5?"bike":"bikeb":h<A+L?"lorry":h<A+L+C?"bus":h<A+L+C+E?"cart":t<11?"oldcar":"car"}else t>=4&&h<(t<5?.3:.62)&&(m=x<.6?"bike":"bikeb");let v=n===5||n===4&&m==="car",y=m==="oldcar"?Cs.old:m==="car"?v?Cs.clean:Cs.petrol:m.startsWith("bike")?Cs.bike:m==="boxbike"?Cs.box:m==="bus"?n===5?Cs.newbus:Cs.bus:Cs.petrol,f=i[Math.floor((c+.15+.7*me(e*61+c,73))/l*i.length)%i.length],d=t_[m];if(f.on.some(A=>A.k!==void 0))continue;let u={id:e*61+c,k:m,a:f,s:.3+1.2*x,f:d[2]*(.94+.12*me(e*61+c,74)),now:0,way:9*x,turns:0,big:0,len:d[1],size:d[0],c:y[Math.floor(me(e*61+c,75)*y.length)],smoke:a&&!v&&/car|lorry|bus/.test(m),wait:0,hold:0,free:0};Ep(u),f.on.push(u),r.push(u)}for(let c of i)c.on.length=0;return r}function Ep(i){let e=i.a.B.out,t=e.filter(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>-.5),n=t.length?t:e,s=n.find(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>.5),r=me(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(me(i.id*7+i.turns,82)*n.length)],i.bend=n_(i.a,i.to)}function Rp(i,e,t,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,a=s.bend[0],o=s.a.B,l=9;for(let x of s.a.on)x!==s&&x.s>s.s&&(l=Math.min(l,x.s-x.len/2-r));if(s.s>Fi-1.6)for(let x of s.to.on)x!==s&&(l=Math.min(l,Fi+a+x.s-x.len/2-r));if(o.out.length>1&&s.s<Fi&&r>Fi-.55&&o.by!==s&&(!o.by||s.hold>4.5?(o.by=s,s.at=o,s.hold=0):(s.hold+=e,l=Math.min(l,Fi-.06-r))),s.at&&s.at!==o&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=e,s.free<0&&s.p){let x=Math.cos(s.p[2]),m=Math.sin(s.p[2]),v=9;for(let y of t){let f=y[1]-s.p[0],d=y[2]-s.p[1],u=f*x+d*m;u>s.len*.35&&u<s.len/2+.55&&Math.abs(d*x-f*m)<.19&&(v=Math.min(v,u-s.len/2-.14))}v<9?(l=Math.min(l,v),s.wait+=e,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-e)}let c=n&&n(s)?0:s.f*(s.s>Fi?.8:1)*du((l-.1)/.45,0,1);s.now+=du(c-s.now,-5*e,1.5*e),s.now<0&&(s.now=0);let h=s.now*e;s.s+=h,s.way+=h,s.big=Math.min(1,s.big+e*1.5),s.s>=Fi+a&&(s.s-=Fi+a,s.a=s.to,Ep(s))}for(let s of i)s.a.on.length=0,s.p=i_(s,s.s),s.z=s.a.z}function Cp({make:i,box:e,round:t,tube:n,rod:s,face:r,lean:a,hue:o}){let u=o("#e7b13c"),A=(p,w,F,b,T,g=34,M=11)=>{n(1,[p,w-T,F],b,b,2*T,g,{n:12});let S=w<0?-1:1;n(1,[p,w+S*T-(S<0?.003:0),F],b*.55,b*.55,.003,M,{n:8})};i("cart",()=>{e(-.205,.035,-.05,.05,.062,.074,20);for(let p of[-1,1])e(-.207,.037,p<0?-.055:.048,p<0?-.048:.055,.07,.104,3,0,.001);e(-.21,-.203,-.052,.052,.07,.104,3);for(let p of[-1,1])A(-.12,p*.064,.044,.044,.006,19,21),e(.035,.165,p<0?-.031:.027,p<0?-.027:.031,.07,.076,19);e(-.198,-.128,-.04,0,.074,.122,7,0,.006),e(-.19,-.12,.002,.04,.074,.112,8,0,.006),e(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let p of[.098,.106,.166,.174])e(p-.006,p+.006,p%.016<.008?-.024:.012,p%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),e(.194,.234,-.01,.01,.146,.166,46,0,.002),e(.194,.199,-.009,-.004,.166,.176,34),e(.194,.199,.004,.009,.166,.176,34),e(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{e(-.2,.196,-.038,.038,.03,.046,34),e(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let p of[-1,1])r((w=>p<0?w:w.reverse())([[.094,p*.0515,.086],[.14,p*.0515,.086],[.138,p*.0495,.116],[.096,p*.0495,.116]]),32,0,255);e(.15,.198,-.046,.046,.044,.09,0,9,.004),e(.197,.202,-.04,.04,.046,.056,11);for(let p of[-1,1])e(.197,.201,p*.03-.007,p*.03+.007,.062,.076,47);e(-.202,.078,-.056,.056,.044,.056,20);for(let p of[-1,1])e(-.202,.078,p<0?-.058:.052,p<0?-.052:.058,.056,.084,3);e(-.206,-.2,-.058,.058,.05,.084,3),e(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[p,w]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,p,w],.0135,.0135,.168,31,{n:8,cap:34});for(let p of[.15,-.07,-.146])for(let w of[-1,1])A(p,w*.05,.03,.03,.009)});let L=()=>{e(-.11,.11,-.046,.046,.02,.056,0,9,.004),e(-.076,.046,-.041,.041,.056,.088,32,0,.012),e(-.062,.032,-.03,.03,.0865,.092,0,9,.002),e(-.112,-.108,-.04,.04,.026,.036,11),e(.108,.112,-.04,.04,.026,.036,11);for(let p of[-1,1]){e(.107,.111,p*.032-.007,p*.032+.007,.04,.05,47),e(-.111,-.107,p*.032-.007,p*.032+.007,.04,.05,27);for(let w of[.066,-.066])A(w,p*.042,.021,.021,.007)}};i("car",L),i("carup",()=>{L(),a(.62)});let C=(p,w,F,b)=>[[p,w,b],[p,F,b],[p,F,b]];i("plinth",()=>{t([...C(.52,0,.06,53),...C(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,u],[.4,.27,u],[.4,.31,u],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{t([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{t([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let p=.36,w=.17+p,F=[];for(let g=0;g<=10;g++){let M=(g/10-.5)*3.14159;F.push([Math.cos(M)*p,Math.sin(M)*p,30])}t(F,{z:w,n:18});let b=26,T=.42;for(let[g,M,S]of[[.47,.54,1]])for(let D=0;D<b;D++){let z=(X,Q,se)=>{let fe=Q*Math.cos(X),ee=Q*Math.sin(X);return[fe*Math.cos(T)-se*Math.sin(T),ee,w+fe*Math.sin(T)+se*Math.cos(T)]},V=D/b*6.28319,J=(D+1)/b*6.28319;for(let X of[.02,-.02])r((Q=>X>0?Q:Q.reverse())([z(V,g,X),z(V,M,X),z(J,M,X),z(J,g,X)]),u);r([z(V,M,-.02),z(J,M,-.02),z(J,M,.02),z(V,M,.02)],u),r([z(J,g,-.02),z(V,g,-.02),z(V,g,.02),z(J,g,.02)],u)}}),i("flag",()=>{t([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),t([[0,1.3,u],[.065,1.345,u],[0,1.4,u]],{n:9});let p=7,w=.032,F=[.66,1.27],b=J=>.085*Math.sin(J*5.4)*J,T=J=>J>.68?(J-.68)/.32*.21:0,g=(F[0]+F[1])/2,M=(J,X,Q)=>[.03+J*.82,b(J)+Q,X-.05*J*J],S=()=>F[1],D=()=>F[0],z=J=>g+T(J),V=J=>g-T(J);for(let J=0;J<p;J++){let X=J/p,Q=(J+1)/p;for(let[se,fe]of[[D,V],[z,S]]){for(let ee of[w,-w])r([M(X,se(X),ee),M(Q,se(Q),ee),M(Q,fe(Q),ee),M(X,fe(X),ee)],27);for(let ee of[se,fe])(ee===D||ee===S||T(Q)>0)&&r([M(X,ee(X),-w),M(Q,ee(Q),-w),M(Q,ee(Q),w),M(X,ee(X),w)],27);J===p-1&&r([M(Q,se(Q),-w),M(Q,fe(Q),-w),M(Q,fe(Q),w),M(Q,se(Q),w)],27)}}}),i("wingwheel",()=>{for(let g=0;g<20;g++){let M=g/20*6.28319,S=(g+1)/20*6.28319,D=(z,V,J)=>[V*Math.cos(z),J,.52+V*Math.sin(z)];r([D(M,.4,.055),D(S,.4,.055),D(S,.4,-.055),D(M,.4,-.055)],u),r([D(S,.31,.055),D(M,.31,.055),D(M,.31,-.055),D(S,.31,-.055)],u);for(let z of[1,-1])r([D(M,.31,z*.055),D(S,.31,z*.055),D(S,.4,z*.055),D(M,.4,z*.055)],u)}n(1,[0,-.09,.52],.095,.095,.18,u,{n:12});for(let g=0;g<8;g++){let M=g/8*6.28319+.39;s([.08*Math.cos(M),0,.52+.08*Math.sin(M)],[.32*Math.cos(M),0,.52+.32*Math.sin(M)],.026,u,5)}s([0,0,0],[0,0,.14],.1,u,10,.07);for(let g of[-1,1])for(let[M,S,D]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let z=g*.1,V=.1*(g>0?1:-1)*0;r([[z,.07,.52+.1-M*.07],[z,.07,.52-.02-M*.07],[g*S*.86,.02,.52+D-.1],[g*S,.02,.52+D+.05]],u)}}),i("stork",()=>{t([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let p of[-1,1])s([.01,p*.035,.92],[0,p*.035,1.15],.014,27,5);t(Array.from({length:7},(p,w)=>{let F=(w/6-.5)*3.14159;return[Math.cos(F)*.105,Math.sin(F)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),t(Array.from({length:6},(p,w)=>{let F=(w/5-.5)*3.14159;return[Math.cos(F)*.052,Math.sin(F)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let E=(p,w,F)=>{for(let b of[-w,w])for(let T=1;T<p.length-1;T+=2)r([p[0],p[T],p[T+1],p[Math.min(T+2,p.length-1)]].map(([g,M])=>[g,b,M]),F);p.forEach(([b,T],g)=>{let[M,S]=p[(g+1)%p.length];r([[b,-w,T],[M,-w,S],[M,w,S],[b,w,T]],F)})},R=(p=.2,w=.1)=>t([[p,0,u],[p,w*.6,u],[p*.45,w,u],[0,w,u]],{n:12});i("sunface",()=>{R(),s([0,0,.08],[0,0,.4],.05,u,8),n(1,[0,-.075,.66],.27,.27,.15,u,{n:18});for(let w=0;w<12;w++){let F=w/12*6.28319+.262,b=(T,g)=>[T*Math.cos(F)-g*Math.sin(F),.66+T*Math.sin(F)+g*Math.cos(F)];E([b(.31,-.075),b(.31,.075),b(w%2?.5:.58,0)],.05,u)}}),i("bolt",()=>{R(.24),E([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,u),E([[-.1,.78],[.29,.78],[-.12,.07]],.085,u)}),i("arrow",()=>{t([[.4,0,u],[.4,.09,u],[.31,.12,u],[.27,.04,34],[0,.04,34]],{n:20}),E([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,u),E([[-.33,.62],[.33,.62],[0,.1]],.1,u)}),i("rotor",()=>{R(),s([0,0,.06],[0,0,.84],.055,u,8,.036),n(1,[0,-.12,.84],.075,.075,.17,u,{n:10});for(let p=0;p<3;p++){let w=1.5708+p*2.0944,F=(b,T)=>[b*Math.cos(w)-T*Math.sin(w),.84+b*Math.sin(w)+T*Math.cos(w)];E([F(.05,-.035),F(.18,-.085),F(.56,-.012),F(.56,.012),F(.05,.045)],.03,u)}}),i("keep",()=>{t([...C(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let p=0;p<8;p++){let w=p/8*6.28319;s([.29*Math.cos(w),.29*Math.sin(w),.99],[.29*Math.cos(w),.29*Math.sin(w),1.13],.062,1,4)}for(let p=0;p<8;p++){let w=p/8*6.28319;e(.29*Math.cos(w)-.04,.29*Math.cos(w)+.04,.29*Math.sin(w)-.04,.29*Math.sin(w)+.04,1.12,1.132,1)}}),i("snowman",()=>{t([[.1,0,0],[.15,.07,0],[.135,.17,0],[.06,.235,0]],{n:12}),t([[.06,.2,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12}),t([[.03,.365,0],[.074,.41,0],[.07,.475,0],[.03,.515,0],[0,.52,0]],{n:12}),t([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.6,34],[0,.602,34]],{n:10}),s([0,-.066,.445],[0,-.16,.437],.015,29,6,.003);for(let p of[-.026,.026])e(p-.008,p+.008,-.077,-.062,.462,.478,34);for(let p of[.26,.31])e(-.009,.009,-.113,-.095,p,p+.018,34);for(let p of[-1,1])s([p*.085,0,.31],[p*.235,-.02,.4],.009,19,5),s([p*.19,-.012,.375],[p*.235,-.05,.42],.006,19,4);t([[.08,.375,27],[.088,.39,27],[.08,.405,27]],{n:12}),s([.05,-.07,.39],[.065,-.115,.27],.02,27,5,.016)}),i("fir",()=>{n(2,[0,0,0],.055,.05,.2,19,{n:7}),e(-.17,.17,-.17,.17,0,.07,20);for(let[p,w,F]of[[.42,.16,.66],[.345,.44,.92],[.265,.7,1.16],[.18,.95,1.4]])t([[0,w,39],[p,w,39],[p*.92,w+.035,39],[0,F,39]],{n:13,k:15});for(let[p,w,F]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.3,.36,9],[.24,.63,7],[.165,.885,6]])for(let b=0;b<F;b++){let T=b/F*6.283+w*5,g=p*.97*Math.cos(T),M=p*.97*Math.sin(T);e(g-.018,g+.018,M-.018,M+.018,w,w+.04,47,13)}t([[0,1.375,28],[.06,1.42,28],[0,1.47,28]],{n:5})}),i("wood",()=>{let p=(w,F,b)=>{n(2,[w,F,0],.035*b,.03*b,.2*b,19,{n:6});for(let[T,g,M]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])t([[0,g*b,39],[T*b,g*b,39],[T*b,g*b,39],[0,M*b,39]],{x:w,y:F,n:9})};p(0,.02,1.25),p(.27,-.12,.86),p(-.25,-.1,.95)})}var Pp={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};var Rn=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),Gr=[0,0,0,0,0,0,0,0],pu=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]],s_=i=>{let e=1;for(;i>pu[e][0];)e++;let[t,n]=pu[e-1],[s,r]=pu[e];return(n+(r-n)*(i-t)/(s-t))%1};function mu(i,e){if(!(i>=0))return Gr;i%=1;let t=i;e&&(i=s_(i));let n=i>.5?Rn(.755,.86,i):1-Rn(0,.045,i),s=i>.5?Rn(.665,.75,i):1-Rn(.015,.085,i);return[Rn(.03,.1,i)*(1-Rn(.19,.3,i)),Rn(.49,.6,i)*(1-Rn(.7,.76,i)),s,n,i>.4?Rn(.455,.55,i):1-Rn(.02,.12,i),Rn(.745,.78,i)*(1-Rn(.93,.97,i)),Rn(.585,.62,i)*(1-Rn(.71,.75,i)),e?t>.5?Rn(.7,.88,t):1-Rn(0,.1,t):0]}var ot=400,kt=387,Lp=-190,r_=200,a_=-172,Ip=205,gu=(r_-Lp)/ot,o_=14,l_=9;function xu(i,e){let n=Math.max(ot,kt),s=new Float32Array(n),r=new Int32Array(n),a=new Float32Array(n+1),o=new Float32Array(ot*kt),l=e&&new Int32Array(ot*kt),c=(m,v,y)=>{let f=0;r[0]=0,a[0]=-1e9,a[1]=1e9;for(let d=0;d<m;d++)s[d]=v(d);for(let d=1;d<m;d++){let u;for(;;){let A=r[f];if(u=(s[d]+d*d-(s[A]+A*A))/(2*d-2*A),u<=a[f]&&f>0)f--;else break}u<=a[f]?(r[f]=d,a[f+1]=1e9):(f++,r[f]=d,a[f]=u,a[f+1]=1e9)}f=0;for(let d=0;d<m;d++){for(;a[f+1]<d;)f++;let u=r[f];y(d,(d-u)*(d-u)+s[u],u)}},h=new Float32Array(ot*kt),x=e&&new Int32Array(ot*kt);for(let m=0;m<ot;m++)c(kt,v=>i[v*ot+m]?0:1e7,(v,y,f)=>{h[v*ot+m]=y,x&&(x[v*ot+m]=f*ot+m)});for(let m=0;m<kt;m++)c(ot,v=>h[m*ot+v],(v,y,f)=>{o[m*ot+v]=Math.sqrt(y),l&&(l[m*ot+v]=x[m*ot+f])});return e?[o,l]:o}function Np(i,e,t,n,s){let r=new Uint8Array(ot*kt),a=new Uint8Array(ot*kt);for(let c=0;c<kt;c++)for(let h=0;h<ot;h++)a[c*ot+h]=r[c*ot+h]=i[Math.min(t-1,Math.round((c+.5)/kt*t-.5))*e+Math.min(e-1,Math.round((h+.5)/ot*e-.5))];let o=new Uint8Array(ot*kt),l=450/32767;for(let c=0;c<s.length;c+=3){let h=[0,1,2].map(y=>(n[s[c+y]*3]*l-Lp)/gu),x=[0,1,2].map(y=>(Ip-n[s[c+y]*3+1]*l)/(Ip-a_)*kt),m=Math.max(0,Math.floor(Math.min(...x))),v=Math.min(kt-1,Math.ceil(Math.max(...x)));for(let y=m;y<=v;y++){let f=[];for(let d=0,u=2;d<3;u=d++)x[d]>y+.5!=x[u]>y+.5&&f.push(h[d]+(h[u]-h[d])*(y+.5-x[d])/(x[u]-x[d]));if(f.length>1)for(let d=Math.max(0,Math.floor(Math.min(...f)));d<=Math.min(ot-1,Math.ceil(Math.max(...f)));d++)o[y*ot+d]=1}}{let[c,h]=xu(a.map(v=>v?1:0),!0);for(let v=0;v<r.length;v++)!r[v]&&!o[v]&&c[v]*gu<l_&&(r[v]=a[h[v]]);let x=new Uint8Array(ot*kt),m=[];for(let v=0;v<ot;v++)m.push(v,(kt-1)*ot+v);for(let v=0;v<kt;v++)m.push(v*ot,v*ot+ot-1);for(let v of m)x[v]=1;for(;m.length;){let v=m.pop(),y=v%ot;for(let f of[y?v-1:-1,y<ot-1?v+1:-1,v-ot,v+ot])f>=0&&f<ot*kt&&!x[f]&&!r[f]&&(x[f]=1,m.push(f))}for(let v=0;v<r.length;v++)!r[v]&&!x[v]&&!o[v]&&(r[v]=a[h[v]])}return function(h){let x=new Uint8Array(ot*kt),m=new Uint8Array(ot*kt);for(let u=0;u<x.length;u++)x[u]=r[u]&&h[r[u]-1]?1:0,m[u]=1-x[u];let v=xu(m),y=xu(x),f=new Float32Array(ot*kt),d=new Float32Array(ot*kt);for(let u=0;u<f.length;u++)f[u]=(x[u]?v[u]-.5:.5-y[u])*gu;for(let u=0;u<2;u++){for(let A=0;A<kt;A++)for(let L=0;L<ot;L++){let C=A*ot+L;d[C]=(f[L?C-1:C]+2*f[C]+f[L<ot-1?C+1:C])/4}for(let A=0;A<kt;A++)for(let L=0;L<ot;L++){let C=A*ot+L;f[C]=(d[A?C-ot:C]+2*d[C]+d[A<kt-1?C+ot:C])/4}}return Uint8Array.from(f,u=>Math.max(0,Math.min(255,127.5+u/o_*127.5)))}}function vu(i,e){let t=i.ways.map(o=>({a:o.a,b:o.b,L:[e(o.p,1)]})),n=new Map,s=i.towns.map(o=>[o.c[0],o.c[1],o.c[2]]),r=rp(i.towns[12].kai).map(o=>o*100),a=i.frame;t.push({a:11,b:12,sea:!0,L:[e([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),e([[a[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let o of t)o.len=o.L.reduce((l,c)=>l+c.len,0);return(o,l)=>{let c=o*16+l;if(n.has(c))return n.get(c);let h=s.map(()=>1e9),x=[],m=new Set([o]);for(h[o]=0;m.size;){let f=-1;for(let d of m)(f<0||h[d]<h[f])&&(f=d);if(m.delete(f),f===l)break;for(let d of t){let u=d.a===f?d.b:d.b===f?d.a:-1;if(u<0)continue;let A=h[f]+d.len;A<h[u]&&(h[u]=A,x[u]=[d,f],m.add(u))}}let v=[];for(let f=l;f!==o&&x[f];f=x[f][1]){let d=x[f][0],u=d.b===x[f][1],A=d.L.map(L=>({p:L,back:u,sea:!!d.sea}));v.unshift(...u?A.reverse():A)}let y={L:v,len:v.reduce((f,d)=>f+d.p.len,0)};return n.set(c,y),y}}var c_=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},h_=.62,u_=.02,f_=i=>i<=0?0:h_*c_(0,.35,i)+u_*i,Dp=64,Fp=62,d_=.1/4;function Up({R:i,U:e,cam:t,picture:n,texture:s,meshes:r,ask:a}){let o=0,l=0,c=0,h=0,x=null,m=!1,v=null,y=2.6,f=new Uint8Array(Dp*Fp),d=new oi(f,Dp,Fp,Dn,on);d.minFilter=d.magFilter=Kt,d.unpackAlignment=1,d.needsUpdate=!0;let u=C=>{let E=C.uniforms;E.uRise=e.uRise,E.uSurge=e.uSurge;let R=new Jn({glslVersion:ci,uniforms:E,vertexShader:C.vertexShader,fragmentShader:C.fragmentShader,defines:{...C.defines,RISE:1}});for(let p of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])R[p]=C[p];return R},A=()=>v=v||(async()=>{e.uRise={value:s(await n("rise"))},e.uSurge={value:d};let C=new $n;x=r.map(E=>{let R=u(E.material),p=new an(E.geometry,R);return p.frustumCulled=!1,C.add(p),R}),await i.compileAsync(C,t)})().catch(C=>{throw v=null,C}),L=C=>{C!==m&&(m=C,r.forEach((E,R)=>{let p=E.material;E.material=x[R],x[R]=p}))};return{async to(C,{at:E,cells:R,quick:p}={}){if(await A(),R){for(let w=0;w<f.length;w++)f[w]=Math.round(Math.min(6.375,R[w])/d_);d.needsUpdate=!0}l=Math.max(0,C),h=E||0,y=p||2.6,(l>0||h>0)&&L(!0),a()},ready:A,get on(){return m},get level(){return o},get storm(){return c},step(C,E){if(!m)return;let R=E?1:1-Math.exp(-C*y),p=(w,F)=>Math.abs(F-w)<.004?F:w+(F-w)*R;o=p(o,l),c=p(c,h),e.uRs.value.set(o,f_(Math.max(o,c*3)),c,0),o===0&&c===0&&l===0&&h===0&&(e.uRs.value.set(0,0,0,0),L(!1))}}}var p_=`precision highp float;precision highp sampler2D;
uniform sampler2D colour,depth;
uniform vec2 pixel,planes;uniform vec4 proj;
uniform float strength;out vec4 o;
vec3 positionAt(vec2 uv){
 float d=textureLod(depth,uv,0.).r,z=planes.x/(1.-d*planes.y);
 return vec3(((2.*uv-1.)+proj.zw)*proj.xy,-1.)*z;
}
void main(){
 vec2 uv=gl_FragCoord.xy*pixel;
 vec3 c=texture(colour,uv).rgb,p=positionAt(uv);
 if(-p.z>135.||-p.z>planes.x/(1.-planes.y)*.995){o=vec4(c,1.);return;}
 // Use the shallower difference on both axes at silhouettes. Screen-space
 // derivatives there would otherwise create a dark border around each roof.
 vec3 l=p-positionAt(uv-vec2(pixel.x,0)),r=positionAt(uv+vec2(pixel.x,0))-p;
 vec3 b=p-positionAt(uv-vec2(0,pixel.y)),t=positionAt(uv+vec2(0,pixel.y))-p;
 vec3 n=cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t);
 n*=inversesqrt(max(1.e-19,dot(n,n)));
 float stepSize=-2.*p.z*proj.y*pixel.y;
 float radius=clamp(stepSize*16.,.18,.68);
 float radiusPx=clamp(radius/stepSize,2.,32.);
 float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 vec2 direction=vec2(cos(angle),sin(angle));float occ=0.;
 for(int i=0;i<TAPS;i++){
   float w=(float(i)+.7)/float(TAPS);
   vec2 shift=round((1.+w*w*radiusPx)*direction);
   vec3 d=positionAt(uv+pixel*shift)-p;
   float dd=dot(d,d);
   float vis=max(0.,dot(n,d)*inversesqrt(max(dd,1.e-9))-.12);
   occ+=vis*(1.-smoothstep(.10,1.,dd/(radius*radius)));
   direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
 }
 float ao=min(.29,1.13*occ/float(TAPS))*strength*(1.-smoothstep(75.,135.,-p.z));
 o=vec4(c*(1.-ao*vec3(1.,.96,.89)),1.);
}`;function Op(i,e){let t={colour:{value:null},depth:{value:null},pixel:{value:new pt},planes:{value:new pt},proj:{value:new ft},strength:{value:1}},n=new en,s=new $n,r=new pt;n.setAttribute("position",new Mt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let a=new an(n,new Jn({glslVersion:ci,uniforms:t,defines:{TAPS:e?8:14},depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position;void main(){gl_Position=vec4(position,1.);}",fragmentShader:p_}));a.frustumCulled=!1,s.add(a);let o;return function(c,h,x,m){i.getDrawingBufferSize(r);let{x:v,y}=r,f=v*y;if(!m||x>115||f>(e?22e5:62e5)){!m&&o&&(o.dispose(),o=null,t.colour.value=t.depth.value=null),i.render(c,h);return}let d=f>34e5?0:e||f>21e5?2:4;(!o||o.samples!==d)&&(o?.dispose(),o=new hn(v,y,{depthTexture:new Zn(v,y),samples:d})),o.setSize(v,y);let u=h.projectionMatrix.elements;t.colour.value=o.texture,t.depth.value=o.depthTexture,t.pixel.value.set(1/v,1/y),t.planes.value.set(h.near,1-h.near/h.far),t.proj.value.set(1/u[0],1/u[5],u[8],u[9]),t.strength.value=Math.min(1,(115-x)/25);let A=i.getRenderTarget();try{i.setRenderTarget(o),i.render(c,h)}finally{i.setRenderTarget(A)}let L={...i.info.render};i.render(s,h),Object.assign(i.info.render,L)}}function Bp(i,e,t){let n={uMirror:{value:null},uMirrorVP:{value:new Ft},uMirrorAmount:{value:0}},s=new Sn,r=n.uMirrorVP.value,a=new re(1,-1,1),o=new ft,l=new ft,c=new pt,h=new Rt,x=new re,m=[];s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1;let v=null,y=-1/0,f=!1;function d(A,L){let C=s.matrixWorld.makeScale(1,1,-1).setPosition(0,0,2*L).multiply(A.matrixWorld).scale(a);s.position.setFromMatrixPosition(C),s.matrixWorldInverse.copy(C).invert();let E=s.projectionMatrix.copy(A.projectionMatrix),R=E.elements,p=C.elements;R[9]*=-1,o.set(p[2],p[6],p[10],p[14]-L-.001),l.set(Math.sign(o.x),Math.sign(o.y),1,1).applyMatrix4(s.projectionMatrixInverse.copy(E).invert());let w=o.dot(l);return w<1e-5?!1:(o.multiplyScalar(2/w),R[2]=o.x,R[6]=o.y,R[10]=o.z+1,R[14]=o.w,s.projectionMatrixInverse.copy(E).invert(),r.multiplyMatrices(E,s.matrixWorldInverse),!0)}function u(A,L,C,E,R){if(f)return;let p=e.uRs.value.y,w=e.uT.value,F=t?105:180;if(n.uMirrorAmount.value=0,!e.uQuality.value||!C.visible||E>=F||L.position.z<=p+.01){y=-1/0,!e.uQuality.value&&v&&(v.dispose(),v=null,n.uMirror.value=null);return}i.getDrawingBufferSize(c);let b=Math.min(t?.36:.5,(t?420:768)/Math.max(c.x,c.y)),T=Math.max(1,Math.round(c.x*b)),g=Math.max(1,Math.round(c.y*b));if(v||(v=new hn(T,g)),(T!==v.width||g!==v.height)&&(v.setSize(T,g),y=-1/0),R||w-y>=(t?.15:.083)||x.distanceToSquared(L.position)>.01*E*E){if(!d(L,p))return;let M=i.getRenderTarget(),S=i.getClearAlpha(),D=e.uVP.value,z=e.uEye.value;i.getClearColor(h),f=!0;try{for(let V of A.children)V.visible&&(V===C||V.material?.transparent)&&(m.push(V),V.visible=!1);e.uVP.value=r,e.uEye.value=s.position,i.setRenderTarget(v),i.setClearColor(0,0),i.render(A,s),n.uMirror.value=v.texture,y=w,x.copy(L.position)}finally{e.uVP.value=D,e.uEye.value=z;for(let V of m)V.visible=!0;m.length=0,f=!1,i.setRenderTarget(M),i.setClearColor(h,S)}}n.uMirrorAmount.value=Math.min(1,(F-E)/(.4*F))}return{uniforms:n,render:u}}var zp=i=>new URL("../../"+i,new URL("../../../../assets/js/game/world.js",import.meta.url)).href,at=(i,e,t)=>i+(e-i)*t,Bt=(i,e,t)=>i<e?e:i>t?t:i,es=(i,e,t)=>{let n=Bt((t-i)/(e-i),0,1);return n*n*(3-2*n)};async function m_(){let i=await fetch(zp("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={},r=4+t,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let c=l.len,h=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let m=new Uint8Array(e,r,c),v=new Uint8Array(e,r+c,c),y=new Uint8Array(e,r+2*c,c),f=new Uint16Array(c);r+=3*c;let d=0;for(let u=0;u<c;u++){let A=m[u]|v[u]<<8|y[u]<<16;d+=A>>>1^-(A&1),f[u]=d}s[l.n]=f;continue}let x=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(c*l.c);for(let m=0;m<l.c;m++){let v=0,y=m,f=new Uint8Array(e,r,c),d=h===2?new Uint8Array(e,r+c,c):null;r+=c*h;for(let u=0;u<c;u++,y+=l.c){let A=d?f[u]|d[u]<<8:f[u];v+=A>>>1^-(A&1),x[y]=v}}s[l.n]=x}return{H:n,A:s}}async function Ba(i){for(let e of["avif","webp"])try{let t=new Image;return t.decoding="async",t.src=zp(`img/game/world/${i}.${e}`),await t.decode(),t}catch{}throw new Error("picture "+i)}var g_=i=>{let e=t=>Math.pow(parseInt(i.slice(t,t+2),16)/255,2.2);return[e(1),e(3),e(5)]},ts={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},dc={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},pc=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],mc=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function $S(i,e={}){let t=!!e.small,[{H:n,A:s},r,a,o]=await Promise.all([m_(),Ba("mask"),Ba("base"),Ba("sea")]);{let _=s["m.I"],I=n.models.townhall.i[0]+54;_.fill(_[I],I,I+12);let N=gp(n,s);Mp(N),Cp(N),wp(N),ip(N),cp(N),dp(N),N.done()}let l=new jl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=Gs,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let c=l.getContext(),h={...n.map,hub:{}};for(let _ in n.models)n.models[_].hub&&(h.hub[_]=n.models[_].hub);h.ccs=[[-118,96],[-150,30],[-96,150]];let x=new Float32Array(13),m=new Float32Array(13).fill(1),v=new Float32Array(13).fill(1),y=_=>new re(..._),f={uQuality:{value:e.high===!1?0:1},uT:{value:0},uGo:{value:0},uMix:{value:e.night?1:0},uPx:{value:1},uSun:{value:y(ts.sun).normalize()},uSunC:{value:y(ts.sunC)},uSkyC:{value:y(ts.sky)},uGndC:{value:y(ts.gnd)},uHaze:{value:y(ts.haze)},uEye:{value:new re},uFog:{value:new pt(300,900)},uShF:{value:new Ft},uShN:{value:new Ft},uShP:{value:new ft(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:mc.map(()=>new ft)},uVP:{value:new Ft},uLight:{value:new Float32Array(14)},uRight:{value:new re},uUp:{value:new re},uWind:{value:new pt(.94,-.34)},uScale:{value:new re(450,450,8)},uBox:{value:new ft(-190,-172,200,205)},uBoxS:{value:new ft(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new ft},uTown:{value:h.towns.map(_=>new ft(_.c[0]/100,_.c[1]/100,4,0))},uSwell:{value:pc.map(y)},uNear:{value:1},uFrame:{value:new ft(...h.frame.map(_=>_/100))},uWay:{value:Array.from({length:15},()=>new ft)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new ft},uYb:{value:new pt},uFl:{value:new ft(0,0,0,100)},uFk:{value:new pt}},d=(_,I,N,P)=>{let B=new Tn(_);return B.format=I,B.flipY=!1,B.colorSpace=ei,B.minFilter=N?li:Kt,B.magFilter=Kt,B.generateMipmaps=!!N,B.anisotropy=t?1:2,B.needsUpdate=!0,B};f.uMask={value:d(r,Dn,!0)},f.uBase={value:d(a,Nn,!0)},f.uSea={value:d(o,Dn,!1)};let u=new Float32Array(512);n.pal.forEach((_,I)=>u.set([...g_(_),1],I*4));let A=new oi(u,128,1,Nn,jn);A.needsUpdate=!0,f.uPal={value:A};let L=new Ki(new re,1e5),C=new $n,E=new $n,R=(_,I,N={})=>new Jn({glslVersion:ci,uniforms:f,vertexShader:_,fragmentShader:I,...N}),p={transparent:!0,depthWrite:!1,blending:ll,blendSrc:cl,blendDst:_a},w=(_,I,N=0,P=an,B=C)=>{_.boundingSphere=L;let H=new P(_,I);return H.frustumCulled=!1,H.renderOrder=N,H.matrixAutoUpdate=!1,B.add(H),H},F=(_,I)=>{let N=new hn(I,I,{format:Nn,type:on,minFilter:li,magFilter:Kt,wrapS:ks,wrapT:ks,generateMipmaps:!0,depthBuffer:!1});N.texture.anisotropy=t?1:2,N.texture.colorSpace=ei;let P=new en;P.setAttribute("position",new Mt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let B=new $n;return w(P,R(eu,_,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,an,B),l.setRenderTarget(N),l.render(B,T),l.setRenderTarget(null),N.texture},b=(_,I,N)=>R(_,I,{side:xn,uniforms:{...f,...N}}),T=new Sn(27,1,1,4e3);T.up.set(0,0,1),f.uSurface={value:F(Zh,512)},f.uTile={value:F(Kd,1024)},f.uWave={value:F(jd,512)},f.uCrown={value:F($d,512)},f.uCoast={value:null},f.uHigh={value:null};let g=512,M=Math.round(512*377/390),S=new Uint8Array(g*M),D=new oi(S,g,M,Dn,on);D.minFilter=D.magFilter=Kt,D.unpackAlignment=1,D.needsUpdate=!0,f.uSelT={value:D};let z=1024,V=990,J=new Uint8Array(z*V),X=new oi(J,z,V,Dn,on);X.minFilter=X.magFilter=rn,X.unpackAlignment=1,f.uAreaT={value:X};let Q=!1,se=new Uint8Array(ot*kt*2),fe=new oi(se,ot,kt,wi,on);fe.minFilter=fe.magFilter=Kt,fe.unpackAlignment=1,fe.needsUpdate=!0,f.uRealT={value:fe},f.uRealG={value:0},f.uOldT={value:new oi(new Uint8Array(4),1,1)},f.uOldT.value.needsUpdate=!0;function ee(){Q||(Q=!0,h.areas.forEach((_,I)=>{for(let N of _)for(let P=0;P<V;P++){let B=205-(P+.5)/V*377,H=[];for(let G=0,ne=N.length/2,Z=ne-1;G<ne;Z=G++){let W=N[2*Z+1]/10,Y=N[2*G+1]/10;W>B!=Y>B&&H.push((N[2*Z]+(N[2*G]-N[2*Z])*(B-W)/(Y-W))/10)}H.sort((G,ne)=>G-ne);for(let G=0;G+1<H.length;G+=2)for(let ne=Math.max(0,Math.ceil((H[G]+190)/390*z-.5));ne<=Math.min(z-1,Math.floor((H[G+1]+190)/390*z-.5));ne++)J[P*z+ne]=I+1}}),X.needsUpdate=!0)}let $=(_,I)=>new Mt(_,I,!0),le=(_,I)=>new Mt(_,I,!0),ye=(_,I,N)=>new Jn({glslVersion:ci,uniforms:{...f,uVP:Ae,...N},vertexShader:I,fragmentShader:Qh,defines:_,side:xn,colorWrite:!1}),Ae={value:new Ft},be=new $n,_e=[];for(let[_,I]of[["dk",0],["nb",1]]){let N=new en;N.setIndex(new Mt(s[_+".I"],1)),N.setAttribute("position",$(s[_+".P"],3)),N.setAttribute("aN",le(s[_+".N"],2)),N.setAttribute("aS",$(s[_+".S"],1));let P=I?{QUIET:1}:{};{let Se=w(N,R(Na,jh,{defines:P}),1);I||_e.push(Se)}w(N,R(Zd,Jd,{depthTest:!1,depthWrite:!1,side:xn}),0,an,be),I||w(N,ye({},Na),0,an,E);let B=s[_+".E"],H=s[_+".P"],G=B.length/2,ne=new Float32Array(G*12),Z=new Float32Array(G*12),W=new Uint32Array(G*6),Y=[450/32767,450/32767,8/32767];for(let Se=0;Se<G;Se++){let Me=B[2*Se]*3,Te=B[2*Se+1]*3,De=H[Me]*Y[0],He=H[Me+1]*Y[1],$e=H[Me+2]*Y[2],nt=H[Te]*Y[0],vt=H[Te+1]*Y[1],zt=H[Te+2]*Y[2],Tt=Math.hypot(nt-De,vt-He)||1,sn=(vt-He)/Tt,Vt=(De-nt)/Tt;ne.set([De,He,$e,nt,vt,zt,nt,vt,-.3,De,He,-.3],Se*12);for(let Dt=0;Dt<4;Dt++)Z.set([sn,Vt,.12],Se*12+Dt*3);W.set([Se*4,Se*4+2,Se*4+1,Se*4,Se*4+3,Se*4+2],Se*6)}let ie=new en;ie.setIndex(new Mt(W,1)),ie.setAttribute("position",new Mt(ne,3)),ie.setAttribute("aW",new Mt(Z,3));let de={...f,uScale:{value:new re(1,1,1)}},ue=w(ie,new Jn({glslVersion:ci,uniforms:de,vertexShader:Na.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:jh,defines:{...P,WALL:1},side:xn}),1);I||_e.push(ue),I||w(ie,new Jn({glslVersion:ci,uniforms:{...de,uVP:Ae},vertexShader:Na.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Qh,defines:{WALL:1},side:xn,colorWrite:!1}),0,an,E)}let Qe=null,Ce=null,tt=(_,I)=>{let B=f.uBox.value;Ce||(Ce=new Uint8Array(1024*990*4),l.setRenderTarget(Qe),c.readPixels(0,0,1024,990,c.RGBA,c.UNSIGNED_BYTE,Ce),l.setRenderTarget(null));let H=Math.floor((_-B.x)/(B.z-B.x)*1024),G=Math.floor((B.w-I)/(B.w-B.y)*990);return H>=0&&G>=0&&H<1024&&G<990&&Ce[4*(G*1024+H)]>127},yt=(_,I)=>{let N=Math.ceil(Math.hypot(I[0]-_[0],I[1]-_[1])/.3);for(let P=0;P<=N;P++)if(!tt(_[0]+(I[0]-_[0])*P/N,_[1]+(I[1]-_[1])*P/N))return!1;return!0};{let _=ne=>{let Z=new hn(1024,990,{format:ne,type:on,minFilter:Kt,magFilter:Kt,depthBuffer:!1});return Z.texture.colorSpace=ei,Z},I=_(wi),N=_(Dn),P=_(Dn),B=new en;B.setAttribute("position",new Mt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let H={uIn:{value:null},uStep:{value:new pt}},G=new $n;w(B,R(eu,Qd,{depthTest:!1,depthWrite:!1,uniforms:H}),0,an,G),l.setClearColor(0,1),l.setRenderTarget(I),l.clear(),l.render(be,T);for(let[ne,Z,W,Y]of[[I,P,1/1024,0],[P,N,0,1/990]])H.uIn.value=ne.texture,H.uStep.value.set(W,Y),l.setRenderTarget(Z),l.render(G,T);l.setRenderTarget(null),l.setClearColor(10470614,1),f.uCoast.value=N.texture,f.uHigh.value=I.texture,Qe=I,P.dispose()}let dt=Bp(l,f,t),Ht=Op(l,t),Wt;{let _=new en,I=2600;_.setAttribute("position",new Mt(new Float32Array([-I,-I,0,I,-I,0,I,I,0,-I,I,0]),3)),_.setIndex([0,1,2,0,2,3]),Wt=w(_,R(Cd,Pd,{uniforms:{...f,...dt.uniforms}}),2),_e.push(Wt)}let dn=$(s["m.P"],3),gt=le(s["m.N"],2),Fn=new Mt(s["m.C"],1),un=new Mt(s["m.K"],1),Un=$(s["m.S"],1),On=new Mt(s["m.U"],2),Bn=s["m.I"],te={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},Cn=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),qt=new Set(["snowman","fir"]),Gt={},ze=(_,I)=>{let N=te[_]?_:Cn.has(_)?"float":qt.has(_)?"cold":I?"moves":"solid";return Gt[N]||(Gt[N]=[N==="solid"?{}:N==="float"?{FLOATS:1}:N==="cold"?{WINTER:1,MOVES:1}:N==="moves"?{MOVES:1}:{ROTOR:te[_],..._==="wheel"?{WHEEL:1}:{}}].map(P=>[R(ic,Td,{defines:P,side:xn}),ye(P,ic)])[0])},Ze={};function je(_,I,N){let P=n.models[_],B=new $i;B.setIndex(new Mt(Bn.subarray(P.i[0],P.i[0]+P.i[1]),1)),B.setAttribute("position",dn),B.setAttribute("aN",gt),B.setAttribute("aC",Fn),B.setAttribute("aK",un),B.setAttribute("aS",Un),B.setAttribute("aU",On);let H=(W,Y,ie,de)=>{let ue=new Ss(Y,ie,de);return ue.setUsage(Or),B.setAttribute(W,ue),ue},G={n:_,cap:I,g:B,P:H("iP",new Float32Array(I*4),4),R:H("iR",new Float32Array(I*4),4),A:H("iA",new Uint8Array(I*4),4,!0),B:H("iB",new Uint8Array(I*4),4,!0),c:0},[ne,Z]=_==="cloud"?[R(ic,Yd,p),null]:ze(_,N);return G.m=w(B,ne,_==="cloud"?9:0),Z&&!Cn.has(_)&&!N&&(G.d=w(B,Z,0,an,E)),B.instanceCount=0,Ze[_]=G}let lt=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char","arc","pyro","split"]),k=(_,I,N,P,B,H,G,ne,Z,W,Y,ie)=>{lt.has(_.n)&&(Y+=32);let de=_.c++;_.P.array.set([I,N,P,B],de*4),_.R.array.set([Math.cos(H),Math.sin(H),G,ne],de*4),_.A.array.set([Z[0]*255,Z[1]*255,Z[2]*255,ie*255],de*4),_.B.array.set([W[0]*255,W[1]*255,W[2]*255,Y],de*4)},U=["position","aN","aC","aK","aS","aU"],oe=_=>{C.remove(_.m),_.d&&E.remove(_.d),_.g.setIndex(null);for(let I of U)_.g.deleteAttribute(I);_.g.dispose()},we=_=>{_.g.instanceCount=_.c;for(let I of["P","R","A","B"])_[I].needsUpdate=!0;_.m.visible=_.c>0,_.d&&(_.d.visible=_.c>0)},ve=()=>{let _=new $i;return _.setAttribute("position",new Mt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),_.setIndex([0,1,2,0,2,3]),_},Pe=(_,I,N,P,B)=>{let H=new Ss(B?new Uint8Array(N*P):new Float32Array(N*P),P,!!B);return H.setUsage(Or),_.setAttribute(I,H),H},Ne=new $i;Ne.setAttribute("position",new Mt(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),Ne.setIndex([0,1,2,0,2,3]);let pe=1800,ge=Pe(Ne,"iP",pe,4),Be=Pe(Ne,"iR",pe,4),q=Pe(Ne,"iA",pe,4,!0);_e.push(w(Ne,R(Id,Ld,{...p}),3));{let _=[],I=[],N=[];h.ways.forEach((B,H)=>{let G=(Y,ie)=>{let de=h.towns[ie].c,ue=Math.ceil(Math.hypot(de[0]-Y[0],de[1]-Y[1])/60);return Array.from({length:ue},(Se,Me)=>[at(Y[0],de[0],(Me+1)/ue),at(Y[1],de[1],(Me+1)/ue),Y[2],0])},ne=B.p.length,Z=G(B.p[0],B.a).reverse(),W=[...Z,...B.p,...G(B.p[ne-1],B.b)];for(let[Y,ie,de]of[[0,.3,0],[.78,.27,1]]){let ue=de?W:B.p,Se=De=>de?De<=Z.length?16*(B.a+1):De>=Z.length+ne-1?16*(B.b+1):0:0,Me=-1,Te=0;for(let De=0;De<ue.length;De++){let He=ue[Math.max(0,De-1)],$e=ue[Math.min(ue.length-1,De+1)],nt=ue[De],vt=$e[0]-He[0],zt=$e[1]-He[1],Tt=Math.hypot(vt,zt)||1;vt/=Tt,zt/=Tt,De&&(Te+=Math.hypot(nt[0]-ue[De-1][0],nt[1]-ue[De-1][1])/100);let sn=nt[0]/100-zt*Y,Vt=nt[1]/100+vt*Y,Dt=nt[2]/100+(nt[3]?.1:.045),jt=_.length/3,Ti=nt[3]?3:0;_.push(sn+zt*ie,Vt-vt*ie,Dt,sn-zt*ie,Vt+vt*ie,Dt),I.push(Te,-1,H+Se(De),de,Te,1,H+Se(De),de),Me>=0&&!(nt[3]&&ue[De-1][3]&&!1)&&N.push(Me,jt,jt+1,Me,jt+1,Me+1),Me=jt}}});let P=new en;P.setAttribute("position",new Mt(new Float32Array(_),3)),P.setAttribute("aW",new Mt(new Float32Array(I),4)),P.setIndex(N),_e.push(w(P,R(Nd,Dd,{...p,side:xn}),4))}let xe=[];{let _=[],I=[],N=[],P=[],B=[];h.cables.forEach((ne,Z)=>{let W=0;for(let[Y,...ie]of ne.s){let de=Y===1,ue=ie.map(Me=>[Me[0]/100,Me[1]/100,Me[2]/100]),Se=(Me,Te,De,He,$e,nt)=>{let vt=Te[0]-Me[0],zt=Te[1]-Me[1],Tt=Math.hypot(vt,zt)||1,sn=de?.22:.34,Vt=zt/Tt*sn,Dt=-vt/Tt*sn,jt=N.length/3;N.push(Me[0]+Vt,Me[1]+Dt,De,Me[0]-Vt,Me[1]-Dt,De,Te[0]+Vt,Te[1]+Dt,He,Te[0]-Vt,Te[1]-Dt,He),P.push(W,-1,Z,$e,W,1,Z,$e,W+Tt,-1,Z,nt,W+Tt,1,Z,nt),B.push(jt,jt+2,jt+3,jt,jt+3,jt+1),W+=Tt};if(de){ue.forEach((Me,Te)=>{let De=ue[Math.max(0,Te-1)],He=ue[Math.min(ue.length-1,Te+1)];xe.push([Z,Me[0],Me[1],Me[2],Math.atan2(He[1]-De[1],He[0]-De[0])+Math.PI/2])});for(let Me=1;Me<ue.length;Me++){let Te=ue[Me-1],De=ue[Me],He=De[0]-Te[0],$e=De[1]-Te[1],nt=Math.hypot(He,$e)||1,vt=6;for(let zt of[-.34,.34]){let Tt=-$e/nt*zt,sn=He/nt*zt;for(let Vt=0;Vt<vt;Vt++){let Dt=Vt/vt,jt=(Vt+1)/vt,Ti=dr=>at(Te[2],De[2],dr)+.93-4*.3*dr*(1-dr);_.push(Te[0]+He*Dt+Tt,Te[1]+$e*Dt+sn,Ti(Dt),Te[0]+He*jt+Tt,Te[1]+$e*jt+sn,Ti(jt)),I.push(Z,Z)}}for(let zt=0;zt<4;zt++){let Tt=zt/4,sn=(zt+1)/4,Vt=Ti=>at(Te[2],De[2],Ti)+1-4*.3*Ti*(1-Ti),Dt=[Te[0]+He*Tt,Te[1]+$e*Tt],jt=[Te[0]+He*sn,Te[1]+$e*sn];Se(Dt,jt,Vt(Tt),Vt(sn),1,1)}}}else{let Me=ue[0],Te=ue[1],De=Math.max(1,Math.round(Math.hypot(Te[0]-Me[0],Te[1]-Me[1])/4)),He=Y===2||ne.e&&ne.s.indexOf(ne.s.find($e=>$e[1]===ie[0]))>0;for(let $e=0;$e<De;$e++){let nt=$e/De,vt=($e+1)/De;Se([at(Me[0],Te[0],nt),at(Me[1],Te[1],nt)],[at(Me[0],Te[0],vt),at(Me[1],Te[1],vt)],.06,.06,He?1-nt:1,He?1-vt:1)}}}});let H=new en;H.setAttribute("position",new Mt(new Float32Array(_),3)),H.setAttribute("aL",new Mt(new Float32Array(I),1)),w(H,R(Fd,Ud,p),5,ua);let G=new en;G.setAttribute("position",new Mt(new Float32Array(N),3)),G.setAttribute("aF",new Mt(new Float32Array(P),4)),G.setIndex(B),w(G,R(Od,Bd,{...p,side:xn}),6)}let he=ve(),Ue=t?1300:3600,Ie=Pe(he,"iS",Ue,4),Fe=Pe(he,"iQ",Ue,4);w(he,R(zd,kd,p),8),he.instanceCount=0;let Je=ve(),mt=320,Re=Pe(Je,"iS",mt,4);w(Je,R(Gd,Vd,p),4.5),Je.instanceCount=0;let et=0,it=(_,I,N,P)=>{et<mt&&Re.array.set([_,I,N,P],4*et++)},ke=ve(),Nt=420,ln=Pe(ke,"iS",Nt,4);w(ke,R(qd,Xd,{...p,depthTest:!1}),7),ke.instanceCount=0;let ti=t?300:520,Js=ve(),Qs=Pe(Js,"iS",ti,4);for(let _=0;_<ti;_++)Qs.array.set([me(_,61),me(_,62),me(_,63),me(_,64)],_*4);Qs.needsUpdate=!0,Js.instanceCount=ti;let za=w(Js,R(Hd,Wd,{...p,depthTest:!1}),10);za.visible=!1;let ns=h.trees,ka=ns.length/4;for(let[_,I]of["tree1","tree2","pine"].entries()){let N=[];for(let P=0;P<ka;P++)ns[4*P+3]===_&&(!t||P%2===0)&&N.push(P);je(("woods"+_ in Ze,I),N.length+1500),Ze["w"+_]={m:I,L:N}}let Hn=je("cloud",mc.length);mc.forEach((_,I)=>k(Hn,_[0],_[1],t?17:18,_[2]/4,me(I,3)*.5-.25,-9,0,Ee,Ee,13,me(I,1))),we(Hn);let js=_=>{let I=new hn(_,_,{format:Dn,type:on,minFilter:rn,magFilter:rn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return I.depthTexture=new Zn(_,_,Es),I.depthTexture.compareFunction=Ea,I.depthTexture.minFilter=I.depthTexture.magFilter=Kt,I},Vr=t?2048:4096,er=2048,Ps=js(Vr),tr=js(er);f.uMapF.value=Ps.depthTexture,f.uMapN.value=tr.depthTexture;let Ui=new re,di=new re,Oi=new re;function nr(_,I,N,P,B,H){Oi.copy(f.uSun.value),Ui.crossVectors(new re(0,0,1),Oi).normalize(),di.crossVectors(Oi,Ui);let G=new re(I,N,1),ne=P*(P>100?.86:.8),Z=new Ft().set(Ui.x/P,Ui.y/P,Ui.z/P,-G.dot(Ui)/P,di.x/ne,di.y/ne,di.z/ne,-G.dot(di)/ne,-Oi.x/B,-Oi.y/B,-Oi.z/B,G.dot(Oi)/B,0,0,0,1);Ae.value.copy(Z),H.copy(new Ft().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Z)),l.setRenderTarget(_),l.clear(),l.render(E,T),l.setRenderTarget(null)}let zn=null,Ga=-9,pi=2;nr(tr,0,0,40,60,f.uShN.value);function gc(_){(pi>1||_)&&(nr(Ps,-17,18,212,330,f.uShF.value),f.uShP.value.w=424/Vr*1.4,Ga=f.uT.value);let I=We.d<190?{x:We.x,y:We.y,h:Bt(We.d*.44,13,62)}:null;I?(_||pi||!zn||Math.hypot(I.x-zn.x,I.y-zn.y)>zn.h*.16||Math.abs(I.h/zn.h-1)>.22)&&(zn=I,nr(tr,zn.x,zn.y,zn.h,60,f.uShN.value),f.uShP.value.set(1/er,zn.h*2/er*1.6,.0011,f.uShP.value.w)):(f.uShP.value.y=0,zn=null),pi=0}let Pn=new Map,O=new Map,K=[],ce=[],ae=[],j=null,Le=[],qe=new Set,Oe=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|arc|pyro|split|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/;function Ge(_,I=0,N=!1,P=null){_.areas.forEach((W,Y)=>{!W.districts?.length||h.towns[Y].core||up(h,h.towns[Y],(ie,de)=>{if(!tt(ie,de))return 0;let ue=f.uBox.value,Se=Math.floor((ie-ue.x)/(ue.z-ue.x)*1024),Me=Math.floor((ue.w-de)/(ue.w-ue.y)*990);return Ce[4*(Me*1024+Se)+1]*8/255})});let B=f.uT.value,H=ru(h,_,t),G=new Set,ne=W=>{if(!I)return-9;let Y=me(W.length*31+W.charCodeAt(W.length-1)*7+W.charCodeAt(1)*13+W.charCodeAt(W.length>>1)*17,5),ie=_.pace&&Oe.exec(W);return B+.1+(ie&&ie[1]!=="ccs"?_.pace[+ie[2]]*(.15+.85*Y):Y)*I};for(let W of H.out){G.add(W.key);let Y=Pn.get(W.key);if(Y&&Y.m===W.m&&Math.hypot(Y.x-W.x,Y.y-W.y)<.02){Y.s=W.s,Y.a=W.a,Y.A=W.A,Y.B=W.B,!N&&Y.t1<0&&(Y.t0=ne(W.key),I||(Y.t1=0));continue}if(N&&Oe.test(W.key)&&!qe.has(W.key)){Y&&(Y.t1=.001,K.push(Y)),Pn.set(W.key,{...W,t0:1e9,t1:-(I?B+2:2)});continue}let ie=ne(W.key);Y&&(Y.t1=I?ie:.001,K.push(Y)),Pn.set(W.key,{...W,t0:ie,t1:0})}if(N||(qe=new Set(G)),P){for(let W of ru(h,P,t).out)if(Oe.test(W.key)&&!G.has(W.key)){G.add(W.key);let Y=Pn.get(W.key);if(Y&&Y.t1<0){Y.x=W.x,Y.y=W.y,Y.z=W.z,Y.s=W.s;continue}Y&&(Y.t1=.001,K.push(Y)),Pn.set(W.key,{...W,t0:1e9,t1:-(I?B+2:2)})}}for(let[W,Y]of Pn)G.has(W)||(I&&(Y.t1<0&&(Y.t0=-9),Y.t1=Y.t1<0||N?B+.02:ne(W),K.push(Y)),Pn.delete(W));bt=N||I||P?kp():[],K=I?K.filter(W=>W.t1>B-1):[];let Z=new Set;for(let W of H.plots){Z.add(W.key);let Y=O.get(W.key);Y?Object.assign(Y,W):O.set(W.key,{...W,t0:I?ne(W.key)*1-.1:-9})}for(let W of O.keys())Z.has(W)||O.delete(W);j=_,ce=H.smoke,ae=H.glow,_.areas.forEach((W,Y)=>{x[Y]=W.light,f.uLight.value[Y]=W.light*m[Y];let ie=h.towns[Y],de=W.districts?.length?Ji(ie,W):Math.max(2,Math.round((ie.core||ie.b.length)*[.28,.42,.56,.7,.86,.95,1][W.age])),ue=0;for(let Se=0;Se<Math.min(de,ie.b.length);Se++)ue=Math.max(ue,Math.hypot(ie.b[Se][0]-ie.c[0],ie.b[Se][1]-ie.c[1])/100);f.uTown.value[Y].z=ue+1.5,f.uTown.value[Y].w=Bt((W.age-1)/3,0,.8)}),f.uLight.value[13]=.7,h.ways.forEach((W,Y)=>{let ie=_.areas[W.a],de=_.areas[W.b];f.uWay.value[Y].set(ie.rail&&de.rail?1:0,ie.cars&&de.cars?2:1,0,1)});for(let W=0;W<32;W++)f.uLink.value[W]=_.links[W]?1:0,f.uFlow.value[W]=_.flows[W]||0;ct(),Ot(),pi=2,wt()}let Xe=0;function ct(){let _={};for(let P of Pn.values())(_[P.m]=_[P.m]||[]).push(P);for(let P of K)(_[P.m]=_[P.m]||[]).push(P);xe.forEach(([P,B,H,G,ne])=>{j.links[P]&&(_[j.t<8?"pole":"pylon"]=_[j.t<8?"pole":"pylon"]||[]).push({x:B,y:H,z:G,s:j.t<8?1.5:1,a:ne,t0:-9,t1:0,A:Ee,B:Ee,t:13,seed:.5})}),["w0","w1","w2"].forEach(P=>{let{m:B,L:H}=Ze[P];_[B]=_[B]||[]});for(let P in _){let B=Ze[P],H=_[P],G=P==="tree1"?Ze.w0.L:P==="tree2"?Ze.w1.L:P==="pine"?Ze.w2.L:null,ne=H.length+(G?G.length:0);if((!B||B.cap<ne)&&(B&&B.g&&oe(B),B=je(P,Math.ceil(ne*1.5)+8)),B.c=0,G)for(let Z of G)k(B,ns[4*Z]/100,ns[4*Z+1]/100,ns[4*Z+2]/100-.03,1.25+.75*me(Z,2),0,-9,0,Ee,Ee,13,me(Z,3));for(let Z of H)k(B,Z.x,Z.y,Z.z,Z.s,Z.a,Z.t0,Z.t1,Z.A,Z.B,Z.t,Z.seed),Xe=Math.max(Xe,Z.t0<1e8?Z.t0+1.2:-Z.t1,Z.t1+.6);we(B)}for(let P in Ze){let B=Ze[P];B.g&&!_[P]&&P!=="cloud"&&!B.dyn&&(B.c=0,we(B))}let I=0;for(let P of O.values()){if(I>=pe)break;ge.array.set([P.x-P.s*0,P.y,P.z,P.s],I*4),Be.array.set([Math.cos(P.a),Math.sin(P.a),P.t0,0],I*4),q.array.set([P.age,P.zone,P.seed*255,P.t],I*4),I++}Ne.instanceCount=I,ge.needsUpdate=Be.needsUpdate=q.needsUpdate=!0,I=0;let N=t?8:12;for(let P of ce){let B=P.m?n.models[P.m].smoke||(P.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,P.r]];for(let H of B){let G=Math.cos(P.a||0),ne=Math.sin(P.a||0),Z=P.s||1,W=P.x+(H[0]*G-H[1]*ne)*Z,Y=P.y+(H[0]*ne+H[1]*G)*Z,ie=P.z+H[2]*Z,de=me(I,9);for(let ue=0;ue<N&&I<Ue;ue++)Ie.array.set([W,Y,ie,H[3]*Z*1.7],I*4),Fe.array.set([Math.min(1,P.p),P.d||0,ue/N,(P.i??13)+Math.min(.999,de)],I*4),I++}}he.instanceCount=I,Ie.needsUpdate=Fe.needsUpdate=!0,I=0;for(let P of ae){if(I>=Nt)break;ln.array.set(P,I*4),I++}ke.instanceCount=I,ln.needsUpdate=!0}let xt=(_,I)=>{let N=[0];for(let P=1;P<_.length;P++)N.push(N[P-1]+Math.hypot(_[P][0]-_[P-1][0],_[P][1]-_[P-1][1])/100);return{Q:_,L:N,len:N[N.length-1],z:I}},Ke=h.lanes.map(_=>xt(_)),St=h.port.map(_=>xt(_.p)),tn=h.ways.map(_=>xt(_.p,1)),It=(_,I,N=0)=>{let P=_.L;I=Bt(I,0,_.len-.001);let B=0,H=P.length-1;for(;H-B>1;){let de=B+H>>1;P[de]<=I?B=de:H=de}let G=_.Q[B],ne=_.Q[B+1],Z=(I-P[B])/(P[B+1]-P[B]||1),W=ne[0]-G[0],Y=ne[1]-G[1],ie=Math.hypot(W,Y)||1;return[(G[0]+W*Z)/100-Y/ie*N,(G[1]+Y*Z)/100+W/ie*N,_.z?at(G[2],ne[2],Z)/100+.05:0,Math.atan2(Y,W),G[3]]};function Ot(){Le=[];let _=j.t,I=P=>rc(_,me(P*7+_,3),j.green);Ke.forEach((P,B)=>{let H=Math.max(1,Math.round(P.len/(_<3?95:_<10?75:58)));for(let G=0;G<H;G++)Le.push({m:I(B*31+G),p:P,s:P.len*(G+me(B,G))/H,v:(me(B,G+50)<.5?1:-1)*(_<3?.9:1.35),k:1.15,o:.9,sea:1})}),St.forEach((P,B)=>{let H=h.towns[h.port[B].t].kai;Le.push({m:_>3&&(B%3===1||_>11&&(B%3===0||H.L<6))?"ferry":rc(_,me(B*7+_,5),j.green),p:P,s:P.len*me(B,8)*me(B,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:H.a/1e3}),B%2===0&&Le.push({m:_<8?"sailship":"fishing",p:P,s:P.len*me(B,18),v:.7,k:_<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),tn.forEach((P,B)=>{let H=h.ways[B],G=j.areas[H.a],ne=j.areas[H.b];if(G.rail&&ne.rail){let Y=G.rail===1||ne.rail===1,ie=P.len>60?2:1;for(let de=0;de<ie;de++)Le.push({m:Y?"loco":"etrain",p:P,s:P.len*(de+me(B,4))/ie,v:(de?-1:1)*(Y?2.1:3.4),k:1.35,back:1,train:Y?4:2,rail:1})}let Z=G.cars&&ne.cars,W=Math.round(P.len/(Z?7.5:17)*(t?.6:1));for(let Y=0;Y<W;Y++){let ie=me(B,Y+30)<.5?1:-1;Le.push({m:Z?me(B,Y)<.25?"lorry":"car":"cart",p:P,s:P.len*me(B,Y+7),v:ie*(Z?2.2+me(B,Y+9):.42),k:Z?1.7:1.9,back:1,o:.78+(ie>0?-.12:.12),c:su[Math.floor(me(B,Y+2)*8)],road:1})}});let N={};for(let P of Le)N[P.m]=(N[P.m]||0)+(P.train&&P.m!=="etrain"?1:P.train||1),P.m==="loco"&&(N.wagon=(N.wagon||0)+P.train-1);for(let P in N)if(!Ze["$"+P]||Ze["$"+P].cap<N[P]){let B=Ze[P],H=Ze["$"+P];H&&oe(H);let G=je(P,N[P]+24,!0);G.dyn=!0,Ze["$"+P]=G,B?Ze[P]=B:delete Ze[P]}}let pn=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],Ye=_=>(_.o||0)*(_.quay?Bt((_.s-2)/6,0,1):1);function Mn(_){et=0,Lt&&Lt.clear();for(let N in Ze)Ze[N].dyn&&(Ze[N].c=0);let I=We.d<150;for(let N of Le){let P=N.p.len,B=N.s0||0;if(N.rest>0?N.rest-=_:N.s+=N.v*_*(N.quay?Bt(.16+N.s/5,0,1):1),N.back?(N.s>P&&(N.s=P,N.v=-Math.abs(N.v)),N.s<B&&(N.s=B,N.v=Math.abs(N.v),N.quay&&(N.rest=9+7*me(N.p.Q.length,1)))):N.s=(N.s+P)%P,N.road&&!I)continue;let H=Ze["$"+N.m];if(!H)continue;let G=N.v<0?-1:1,ne=N.sea&&!N.back?Bt(Math.min(N.s,P-N.s)/6,0,1):1,Z=It(N.p,N.s,Ye(N)*(N.road?1:G));if(!(Z[4]&&N.road)){if(N.sea){let W=N.quay&&G>0&&N.s<4.2?-1:1,Y=W*G,ie=It(N.p,N.s+Y*1.2>0?N.s+Y*1.2:N.s+1.2,Ye(N)*G),de=N.s+Y*1.2>0?Math.atan2(ie[1]-Z[1],ie[0]-Z[0]):Math.atan2(Z[1]-ie[1],Z[0]-ie[0]);N.quay&&N.s<1.4&&N.yaw!==void 0&&(de=Math.cos(N.yaw-N.lie)<0?N.lie+Math.PI:N.lie),N.yaw=Ct(N.yaw??de,de,_*1.2),k(H,Z[0],Z[1],0,N.k*ne,N.yaw,-9,0,Ee,Ee,13,me(H.c,1));continue}if(k(H,Z[0],Z[1],Z[2],N.road?N.k*at(1.5,1,es(34,110,We.d)):N.k,Z[3]+(G<0?Math.PI:0),-9,0,N.c||Ee,Ee,13,.5),N.train){let W=Ze["$"+(N.m==="loco"?"wagon":"etrain")],Y=N.m==="loco"?.6:1.2;for(let ie=1;ie<N.train;ie++){let de=It(N.p,N.s-G*ie*Y*N.k,0);W&&k(W,de[0],de[1],de[2],N.k,de[3]+(G<0?Math.PI:0)+(N.m==="etrain"?Math.PI:0),-9,0,N.m==="loco"?pn[ie%4]:Ee,Ee,13,.5)}}}}qp(_),jp(),e0(),n0(_),Kp(_),Lt&&Lt.flush();for(let N in Ze)Ze[N].dyn&&we(Ze[N]);Je.instanceCount=et,Re.needsUpdate=!0}let Ct=(_,I,N)=>{let P=(I-_+Math.PI*3)%(Math.PI*2)-Math.PI;return _+P*Math.min(1,N)},ni=[],mn="",Bi=[],mi="",ii=1,bt=[],Lt=null,kn=!1,Xt=new Float32Array(13).fill(-9),nn=()=>{kn||!e.figure||(kn=!0,e.figure("folk").then(_=>{Lt=vp(_,{mesh:w,own:b,small:t}),wt()}).catch(()=>{}))},cn=(_,I)=>{let N="$"+_;if(Ze[N])return Ze[N];let P=Ze[_],B=je(_,I,!0);return B.dyn=!0,Ze[N]=B,P?Ze[_]=P:delete Ze[_],B},ir=()=>Bt(.6*We.d/40,.6,1.15);function Va(_,I,N,P,B,H,G,ne=1){if(!Lt)return;let Z=uu(j?j.t:0),W=Math.cos(B),Y=Math.sin(B),ie=.46*P;for(let de=0;de<3;de++){let ue=de?-.3*P:.18*P,Se=de?de===1?-ie:ie:0,Me=_+ue*W-Se*Y,Te=I+ue*Y+Se*W;Lt.add(Z[de],Me,Te,N,P*(de===1?.96:1),B+(H===Qi?(de-1)*.18:0),H,G+de*1.9),ne&&it(Me,Te,N,.24*P)}}function kp(){let _=[],I={};for(let[N,P]of Pn){if(!(P.t1<0)||P.m==="blades"||P.m==="vanes"||P.m==="sails"||P.m==="wheel")continue;let B=Oe.exec(N);if(!B||B[1]==="wo"&&!N.endsWith(".0")||B[1]==="ccs"||B[1][0]==="o"&&B[1]!=="oilst")continue;let H=B[1]+B[2];(I[H]=(I[H]||0)+1)>2||_.push({x:P.x,y:P.y,z:P.z,a:+B[2],k:N,tree:B[1]==="wo"||B[1]==="wet",n:_.length})}return _}let Qt=null,Ha=-1,is=[],_u=(_,I,N)=>{if(!Qt||Qt.w!==_||!N)return N;if(I<Qt.t1){let P=Qt.q;return[P[0],P[1],P[2],Math.atan2(T.position.y-P[1],T.position.x-P[0]),1,0,I<Qt.t0+1.5?Rs:Qi]}return _.phase!==void 0&&!_.stay&&(_.phase-=Qt.t1-Qt.t0),Qt=null,_.stay?N:fu(_,I)||N};function Gp(_,I){let N=null,P=1;if(We.d>70)return N;for(let B of is){let[,H,G,ne,Z]=B,[W,Y]=Ds.project(H,G,ne+Z*.5),ie=Z/2/(2*Math.tan(T.fov*Math.PI/360)/$t*Math.hypot(T.position.x-H,T.position.y-G,T.position.z-ne)),de=Math.max(Math.abs(_-W)/Math.max(15,ie*.7),Math.abs(I-Y)/Math.max(20,ie*1.15));de<P&&(P=de,N=B)}return N}function yu(_){let I=f.uT.value,[N,P,B,H]=_;return Qt&&Qt.w!==N&&!Qt.w.stay&&Qt.w.phase!==void 0&&(Qt.w.phase-=Math.min(I,Qt.t1)-Qt.t0),Qt={w:N,q:[P,B,H],h:_[4],t0:I,t1:I+7},wt(),{a:Ha,m:N.m,ride:N.ride}}let Wn=null;function Vp(_,I=1){if(!(_>=0)){Wn&&!Wn.t1&&(Wn.t1=f.uT.value),wt();return}if(!j||Wn&&Wn.i===_&&!Wn.t1)return;let N=Xr(_,0),P=h.towns[_],B=P.b.slice(0,Ji(P,j.areas[_])),H=Math.cos(P.a/1e3),G=Math.sin(P.a/1e3),ne=Xa(_).slice(0,4),Z=[],W=[],Y=[],ie=t?18:26,de=(ue,Se,Me,Te)=>ue.every(De=>Math.hypot(De[0]-Se,De[1]-Me)>Te);for(let ue=0,Se=-3;Se<=4.4;Se+=.38)for(let Me=-4.4;Me<=4.4;Me+=.38,ue++){let Te=N[0]+Me+.2*(me(ue,51)-.5),De=N[1]+Se+.2*(me(ue,52)-.5),He=Math.hypot(Te-N[0],De-N[1]);if(He<1.05||He>4.6||!tt(Te,De))continue;let $e=He+(Se<0?-1.1*Se:0),nt=!0;for(let vt of B){let zt=Te-vt[0]/100,Tt=De-vt[1]/100;if(Math.max(Math.abs(zt*H+Tt*G),Math.abs(Tt*H-zt*G))<1.24){nt=!1;break}Math.abs(zt)<1.5&&Tt>0&&Tt<3.6&&($e+=(3.6-Tt)*.7)}nt&&de(ne,Te,De,.55)&&Z.push([Te,De,$e])}if(Z.sort((ue,Se)=>ue[2]-Se[2]),I!==2)for(let[ue,Se]of Z){if(Y.length>4)break;Math.hypot(ue-N[0],Se-N[1])>1.5&&Se>N[1]-.4&&de(Y,ue,Se,1.35)&&Y.push([ue,Se,ar(ue,Se)])}for(let[ue,Se]of Z){if(W.length>=ie)break;if(!de(W,ue,Se,.5)||!de(Y,ue,Se,.36))continue;let Me=W.length,Te=Math.atan2(Se-N[1],ue-N[0]);W.push(Object.assign([ue,Se],fc(j.t,Me+37*_,j.areas[_].age),{stay:!0,x:ue,y:Se,z:ar(ue,Se)+.03,a:Te+Math.PI,far:[ue+1.9*Math.cos(Te),Se+1.9*Math.sin(Te)],act:I===2?Qi:[Ua,Rs,Qi,Ua,Rs][Me%5],late:.9*me(Me,53)}))}Wn={i:_,P:W,F:Y,t0:f.uT.value},wt()}function Hp(_,I,N){if(!Wn)return;let P=Wn,B=P.t1?Bt((_-P.t1)/1.8,0,1):0;if(B>=1){Wn=null;return}if(P.i!==N)return;for(let G of P.P){let ne=Bt((_-P.t0-G.late)/1.7,0,1);if(ne<=0)continue;let Z=At?1:B?1-B:ne,W=Z<1&&Z>0,Y=[at(G.far[0],G.x,Z),at(G.far[1],G.y,Z),G.z,G.a+(B?Math.PI:0),1,0,W?$s:G.act];Y=_u(G,_,Y);let ie=I*1.06*G.k*Bt(Z*4,.2,1);is.push([G,Y[0],Y[1],Y[2],ie]),Lt.add(G.m,Y[0],Y[1],Y[2],ie,Y[3],Y[6],Y[6]===$s?_*7+G.phase:Y[6]===Ua?_*6+G.phase:_*4.4+G.phase,G.c,N),it(Y[0],Y[1],Y[2],.24*ie)}let H=I*1.12;P.F.forEach((G,ne)=>{let Z=(At?1:Bt((_-P.t0-.12*ne)/.5,0,1))*(1-B);Z>0&&k(cn("dannebrog",10),G[0],G[1],G[2]-(1-Z)*2.8*H,H,.22*Math.sin(_*1.7+ne*1.3)+.1*Math.sin(_*4.1+ne),-9,0,Ee,Ee,13,.5)})}let xc=_=>{let I="st$"+_;if(Ze[I])return Ze[I];let N=Ze[_],P=je(_,_==="puff"?140:60,!0);return P.dyn=!0,Ze[I]=P,N?Ze[_]=N:delete Ze[_],P};function Wp(_,I,N,P){let B=Wn&&Wn.i===P&&!Wn.t1;if(ii=At?B?0:1:ii+((B?0:1)-ii)*(1-Math.exp(-_*2.6)),!Bi.length)return;Rp(Bi,_,is.filter(G=>G[5]===$s),G=>!!Qt&&Qt.w===G.who&&I<Qt.t1);let H=(1-es(78,116,We.d))*ii;if(!(H<.02))for(let G of Bi){let[ne,Z,W]=G.p,Y=G.z+.045,ie=Math.cos(W),de=Math.sin(W),ue=H*(At?1:G.big),Se=G.who||(G.who=Object.assign(fc(j.t,G.id,j.areas[P].age),{stay:!0,ride:G.k==="bikeb"?"bike":G.k})),Me=N*Se.k*ue;if(G.k.includes("bike")){let De=G.k==="boxbike",He=De?.165:.09;Me=N*(.95+.1*(Se.phase/9))*ue,k(xc(G.k),ne,Z,Y,Me,W,-9,0,G.c,Ee,P,.5),Lt.add(Se.m,ne-ie*He*Me,Z-de*He*Me,Y,Me,W,ou,G.way*3.1/Me,Se.c,P),it(ne,Z,Y-.02,-.27*Me),is.push([Se,ne,Z,Y+.1,Me,ou]),De&&Lt.add(G.id%2?"girl0":"boy3",ne+ie*.27*Me,Z+de*.27*Me,Y+.13*Me,Me*.6,W,uc,0,G.c,P);continue}let Te=G.size*ue;k(xc(G.k),ne,Z,Y,Te,W,-9,0,G.c,Ee,P,.5);for(let De of G.len>.8?[-.27,.27]:[0])it(ne+ie*De*G.len,Z+de*De*G.len,Y-.02,-(G.len>.8?.3:.32)*ue);if(G.k==="cart"&&(Lt.add(Se.m,ne-ie*.062*Te,Z-de*.062*Te,Y+.093*Te,Me*.96,W,uc,0,Se.c,P),is.push([Se,ne-ie*.062*Te,Z-de*.062*Te,Y+.06*Te,Me,uc])),G.smoke&&We.d<72)for(let De=0;De<4;De++){let He=((At?.2:I*.8)+De/4+G.id*.37)%1,$e=G.len*.5+.015+He*(.06+.2*G.now),nt=(G.k==="lorry"||G.k==="bus"?.4:.56)+.26*He;k(xc("puff"),ne-ie*$e+.02*Math.sin(He*9+G.id),Z-de*$e+.02*Math.cos(He*8+G.id),Y+.05+.17*He,(.024+.04*He)*Math.min(1,(1-He)*2.4)*ue,0,-9,0,[nt,nt*.985,nt*.96],Ee,P,.5)}}}function qp(_){if(is.length=0,Ha=-1,We.d>150||(nn(),!Lt))return;let I=f.uT.value,N=-1,P=1e9;h.towns.forEach((W,Y)=>{let ie=Math.hypot(We.x-W.c[0]/100,We.y-W.c[1]/100)/(W.R/100);ie<P&&(P=ie,N=Y)});let B=j.areas[N],H=P<2.2?[N,B.age,j.t,Ji(h.towns[N],B),B.k.coal?1:0,B.districts].join():"";H!==mn&&(mn=H,ni=H?[...bp(h.towns[N],B,N,t,j.t,tt,yt),...op(h.towns[N],B,N,j.t,me,t)]:[]);{let W=H?Ji(h.towns[N],B):0,Y=H?[N,W,j.t,B.ride||0].join():"";Y!==mi&&(mi=Y,Bi=Y?Ap(Tp(h.towns[N],W,tt),N,j.t,B.ride||0,t):[])}let G=ir();if(ni.length){let W=I<Xt[N];Ha=N;for(let Y of ni){let ie=_u(Y,I,fu(Y,I));if(!ie)continue;let de=G*Y.k*Bt(ie[4],.2,1);is.push([Y,ie[0],ie[1],ie[2],de,ie[6]]),Lt.add(Y.m,ie[0],ie[1],ie[2],de,ie[3],W?Ua:ie[6],W?I*7+Y.phase:ie[6]===$s?ie[5]*9.6/G:I*(ie[6]===Rs?5:4)+Y.phase,Y.c,N),it(ie[0],ie[1],ie[2],.24*de)}}Ha=N,Wp(_,I,G,N),Hp(I,G,N);let ne=qr&&qr.filter(W=>W.site&&W.state==="work"),Z=0;for(let W of bt){if(Z>8)break;let Y=Pn.get(W.k);if(!Y||Y.t0<I||ne&&!ne.some(ue=>W.k.startsWith(ue.site))||Math.hypot(W.x-We.x,W.y-We.y)>We.d*.5)continue;Z++;let ie=me(W.n,3)*6.28;W.tree||k(cn("crane",24),W.x+1.25*Math.cos(ie),W.y+1.25*Math.sin(ie),W.z,1.15,I*.22+ie,-9,0,Ee,Ee,13,.5);let de=uu(j.t);for(let ue=0;ue<5;ue++){let Se=ie+.9+ue*1.13+.1*Math.sin(I*.3+ue*2.1),Me=1.05+.28*me(W.n*7+ue,4),Te=W.x+Me*Math.cos(Se),De=W.y+Me*Math.sin(Se);Lt.add(de[(W.n+ue)%3],Te,De,W.z+.02,G*1.05,Se+Math.PI+.25*(me(ue,W.n)-.5),W.tree||ue%3===2?xp:hc,I*(4.6+me(ue,5))+ue*2.2),it(Te,De,W.z+.02,.25*G)}}}let Xp={u0:[["court"]],u1:[["infirmary"]],u2:[["garden"],["tree1",-.82,.88,.06,1.32],["tree1",.82,.88,.06,1.32],["tree2",.82,-.88,.06,.8],["tree2",-.82,-.88,.06,.8]],flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},gn=null;function Yp(_,I){if(_==="crew")return nn(),gn={P:[],crew:!0,big:1.18,w:1,x:We.x,y:We.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},wt(),!0;let N=(_==="wind"?I>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:Xp[_]||[[_]]).map(([G,ne=0,Z=0,W=0,Y=1])=>({m:G,x:ne,y:Z,z:W,s:Y}));if(N.some(G=>!n.models[G.m]))return gn=null,!1;let P=0,B=0;for(let G of N){let[ne,Z]=hu(n,s,G.m);P=Math.max(P,G.z+ne*G.s),B=Math.max(B,Math.hypot(G.x,G.y)+Z*G.s)}let H=new Map;for(let G of N)H.set(G.m,(H.get(G.m)||0)+1);for(let[G,ne]of H)if(!Ze["h$"+G]){let Z=Ze[G],W=je(G,ne+4,!0);W.dyn=!0,Ze["h$"+G]=W,Z?Ze[G]=Z:delete Ze[G]}return gn={P:N,big:Math.max(P,B*1.25),w:P>B*3?1.45:1,x:We.x,y:We.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},wt(),!0}function Kp(_){let I=gn;if(!I)return;let N=f.uT.value,P=At?1:1-Math.exp(-_*26);I.k+=((I.on?1:0)-I.k)*(At?1:1-Math.exp(-_*15)),I.on&&(I.x=at(I.x,I.gx,P),I.y=at(I.y,I.gy,P));let B=.48*Math.hypot(T.position.x-I.x,T.position.y-I.y,T.position.z)/$t,H=I.yaw+(At?0:.22*Math.sin(N*1.4)),G=(t?64:78)*I.w*B/I.big*Math.max(.001,I.k),ne=I.x,Z=I.y,W=.7+G*I.big*(At?.12:.12+.03*Math.sin(N*5)),Y=B*(t?17:21)*I.k;if(I.to){I.p=Math.min(1,(I.p||0)+(At?1:_*3.2));let ue=I.p*I.p*(3-2*I.p);if(ne=at(ne,I.to.x,ue),Z=at(Z,I.to.y,ue),W=at(W,I.to.z,I.p*I.p),G=at(G,I.to.s,ue),Y*=1-ue,I.p>=1){gn=null;return}}else if(!I.on&&I.k<.02&&I.end){gn=null;return}let ie=Math.cos(H),de=Math.sin(H);for(let ue of I.P){let Se=Ze["h$"+ue.m];Se&&Se.c<Se.cap&&k(Se,ne+(ue.x*ie-ue.y*de)*G,Z+(ue.x*de+ue.y*ie)*G,W+ue.z*G,G*ue.s,H,-9,0,Ee,Ee,13,.5)}I.crew&&Va(ne,Z,W,G*1.05,H,Rs,N*5,0),Y>.05&&k(cn("ring",2),ne,Z,.95,Y,0,-9,0,Ee,Ee,13,.5),it(ne,Z,.7,G*I.big*.34)}let vc=null,Hr=0,sr=0,Mu=null,Wr="",_c=["",null],Wa=null,qr=null,Su=_=>Array.from(_,I=>I?1:0).join("");function bu(_){let I=Su(_);return _c[0]!==I&&(ee(),vc=vc||Np(J,z,V,s["nb.P"],s["nb.I"]),_c=[I,vc(_)]),_c[1]}function $p(_,I){if(!_){Hr=sr=0,Wr="",I&&(f.uReal.value=f.uOld.value=0),wt();return}let N=Su(_);if(N===Wr)return;let P=bu(_),B=!Wr||I;f.uRealG.value=[...Wr].some((H,G)=>H==="1"&&N[G]==="0")?1:0,Wr=N;for(let H=0;H<P.length;H++)se[2*H]=B?P[H]:se[2*H+1],se[2*H+1]=P[H];fe.needsUpdate=!0,f.uRealK.value=B?1:0,Hr=1,sr=_.every?.(H=>H)?0:1,I&&(f.uReal.value=1,f.uOld.value=sr),Mu=Mu||Ba("old").then(H=>{let G=d(H,Dn,!0);f.uOldT.value.dispose(),f.uOldT.value=G,wt()},()=>{}),wt()}let rr=_=>{let I=h.towns[_].c,N=pc[_],P=f.uFar.value;return[I[0]/100+N[0]*P,I[1]/100+N[1]*P,1+N[2]*P]},wu={},ss=_=>wu[_]=wu[_]||hu(n,s,_),yc=[],Tu=_=>{if(yc[_]!==void 0)return yc[_];let I=h.towns[_],N=f.uTown.value[_].z-1.5,P=-1.2,B=-1;for(let H of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let G of[1]){let ne=0;for(let[Z,W]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])Kr(I.c[0]/100+(N*Z+W)*Math.cos(H),I.c[1]/100+(N*Z+W)*Math.sin(H))===_&&(ne+=G);ne>B&&(B=ne,P=H)}return yc[_]=P},Au=new Map,ar=(_,I)=>{let N=Math.round(_*2)*2048+Math.round(I*2),P=Au.get(N);if(P===void 0){let B=s["dk.P"],H=_*32767/450,G=I*32767/450,ne=1e18,Z=0;for(let W=0;W<B.length;W+=3){let Y=(B[W]-H)**2+(B[W+1]-G)**2;Y<ne&&(ne=Y,Z=W)}P=ne<(3*32767/450)**2?B[Z+2]*8/32767:0,Au.set(N,P)}return P},Mc=[],Sc={},Zp=[[1,.74,.24],[.72,.79,.9]],Jp=[.24,.15,.07],Qp=_=>{if(Sc[_]!==void 0)return Sc[_];let I=h.towns[_],N=f.uTown.value[_].z-1.5,P=Tu(_),B=-2.5,H=-1;for(let G of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(G-P),Math.cos(G-P)))<.75)continue;let ne=0;for(let[Z,W]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])Kr(I.c[0]/100+pc[_][0]+(N*Z+W)*Math.cos(G),I.c[1]/100+pc[_][1]+(N*Z+W)*Math.sin(G))===_&&ne++;ne>H&&(H=ne,B=G)}return Sc[_]=B};function jp(){if(!Mc.length)return;let _=f.uT.value,I={},N=2*Math.tan(T.fov*Math.PI/360)/$t,P=T.matrixWorld.elements,B=(t?1:1.4)*Bt(f.uFar.value*1.6-.4,0,1);for(let H of Mc){let G=Pp[H.k];if(!G)continue;let ne=I[H.a]=(I[H.a]??-1)+1,Z=Qp(H.a),W=rr(H.a),Y=(f.uTown.value[H.a].z-1.5)*W[2],ie=Math.hypot(T.position.x-W[0],T.position.y-W[1],T.position.z),de=Math.max(1.05,(t?31:47)*N*ie/1.76),ue=Y*1.06+.9*de+.7*(1-f.uFar.value),Se=W[0]+ue*Math.cos(Z)-ne*1.45*de*Math.sin(Z),Me=W[1]+ue*Math.sin(Z)+ne*1.45*de*Math.cos(Z),Te=0,De=0;for(let[Tt,sn=0,Vt=0,Dt=0]of G){let jt=ss(Tt);Te=Math.max(Te,Dt+jt[0]),De=Math.max(De,Math.hypot(sn,Vt)+jt[1])}let He=ar(Se,Me),$e=Math.min(1.45/Te,.86/De),nt=at(.55,.16,f.uFar.value)+(At?0:.3*Math.sin(_*.55+H.a)),vt=Math.cos(nt),zt=Math.sin(nt);it(Se,Me,He,.78*de),k(cn("plinth",16),Se,Me,He,de,0,-9,0,Ee,Ee,13,.5);for(let[Tt,sn=0,Vt=0,Dt=0]of G){let jt=Se+(sn*vt-Vt*zt)*$e*de,Ti=Me+(sn*zt+Vt*vt)*$e*de,dr=He+(.31+Dt*$e)*de,Lu=$e*de/(lt.has(Tt)?1+f.uFar.value:1);if(k(cn(Tt,60),jt,Ti,dr,Lu,nt,-9,0,Zp[H.first?0:1],Ee,77,.5),B>0)for(let y0 of[-1,1])for(let M0 of[-1,1]){let S0=B*N*ie,b0=.22*de,Ic=Lc=>S0*(y0*P[Lc]+M0*P[4+Lc])-b0*P[8+Lc];k(cn(Tt,60),jt+Ic(0),Ti+Ic(1),dr+Ic(2),Lu,nt,-9,0,Jp,Ee,205,.5)}}}}function e0(){if(!qr)return;nn();let _=f.uT.value,I={},N=2*Math.tan(T.fov*Math.PI/360)/$t;for(let P of qr){if(P.state==="go"&&P.a!==P.b){let Te=(Wa=Wa||vu(h,xt))(P.a,P.b),De=Bt(P.f,0,1)*Te.len,He=Te.L[Te.L.length-1];for(let Dt of Te.L){if(De<=Dt.p.len){He=Dt;break}De-=Dt.p.len}let $e=It(He.p,He.back?He.p.len-De:De,0),nt=He.sea||$e[4],vt=nt?j.t<3?"sailship":"steamship":P.kind===2?"lorry":P.kind===1?"loco":"cart",zt=N*Math.hypot(T.position.x-$e[0],T.position.y-$e[1],T.position.z),Tt=Math.max(nt?1:P.kind===1?1.35:1.8,(nt?t?26:32:P.kind===1?t?17:22:t?25:32)*zt/(2*ss(vt)[1]));nt||it($e[0],$e[1],$e[2],ss(vt)[1]*Tt*.95);let sn=P.yaw=Ct(P.yaw??$e[3]+(He.back?Math.PI:0),$e[3]+(He.back?Math.PI:0),.14);k(cn(vt,40),$e[0],$e[1],nt?0:$e[2],Tt,sn,-9,0,vt==="lorry"?su[6]:Ee,Ee,13,.5);let Vt=[$e[0],$e[1],(nt?.55:.8)*ss(vt)[0]*Tt+(nt?0:$e[2])];if(vt==="loco"){let Dt=It(He.p,(He.back?He.p.len-De:De)-(He.back?-1:1)*.66*Tt,0);k(cn("wagon",80),Dt[0],Dt[1],Dt[2],Tt,sn,-9,0,pn[P.id%2],Ee,13,.5),Vt=[Dt[0],Dt[1],Dt[2]+.8*ss("wagon")[0]*Tt]}Va(Vt[0],Vt[1],Vt[2],(t?16:20)*zt,-1.45,Qi,_*4+P.id,0);continue}if(P.state==="work"&&P.site&&We.d<150&&bt.some(Te=>Te.k.startsWith(P.site)))continue;if(P.state==="work"&&!P.site&&We.d<150){let Te=Xa(P.a),De=I[P.a+"w"]=(I[P.a+"w"]??0)+1,He=Te[Math.min(Te.length-1,De+1)];Va(He[0],He[1],He[2],ir()*1.05,2.2,hc,_*4.8+P.id*2);continue}let B=h.towns[P.a],H=I[P.a]=(I[P.a]??-1)+1,G=Tu(P.a)+Math.ceil(H/2)*.62*(H%2?-1:1),ne=f.uTown.value[P.a],Z=rr(P.a),W=(ne.z-1.5)*Z[2]+.6+H*.4,Y=Z[0]+W*Math.cos(G),ie=Z[1]+W*Math.sin(G),de=ar(Y,ie),ue=N*Math.hypot(T.position.x-Y,T.position.y-ie,T.position.z);if(P.state==="work"){let Te=ss("crane")[0],De=Math.max(1.3,(t?32:42)*ue/Te);it(Y,ie,de,.34*De),k(cn("crane",40),Y,ie,de,De,_*.45+P.id*2,-9,0,Ee,Ee,13,.5)}let Se=Math.max(ir(),(P.state==="work"?t?27:34:t?22:28)*ue),Me=P.state==="work"?.8*Se:0;Va(Y+Me,ie-Me*.4,de,Se,-1.45+(P.state==="work"?.9:0),P.state==="work"?hc:Qi,_*(P.state==="work"?4.8:4)+P.id*2)}}let qa={};function Xa(_){let I=j&&j.areas[_],N=h.towns[_],P=I?Ji(N,I):4,B=P+"";if(qa[_]&&qa[_].key===B)return qa[_].l;let H=N.c,G=N.b.slice(0,P).map(ie=>[ie[0]/100,ie[1]/100]),ne=[],Z=H[0]/100,W=H[1]/100;for(let ie=-7;ie<=5;ie+=.45)for(let de=-7;de<=7;de+=.45){let ue=Z+de,Se=W+ie,Me=tt(ue,Se)&&tt(ue-.5,Se)&&tt(ue+.5,Se)&&tt(ue,Se-.4),Te=Math.hypot(de,ie*1.15);if(Me){for(let[De,He]of G){let $e=Math.abs(ue-De),nt=Se-He;if(Math.max($e,Math.abs(nt))<1.62){Me=!1;break}$e<1.7&&nt>0&&nt<4.6&&(Te+=(4.6-nt)*1.1)}Me&&ne.push([Te,ue,Se])}}ne.sort((ie,de)=>ie[0]-de[0]);let Y=[];for(let[,ie,de]of ne)if(Y.every(ue=>Math.hypot(ue[0]-ie,ue[1]-de)>1.15)&&Y.push([ie,de,ar(ie,de)+.03]),Y.length>5)break;return Y.length||Y.push([Z,W,H[2]/100]),qa[_]={key:B,l:Y},Y}let Xr=(_,I)=>{let N=Xa(_);return N[Math.min(N.length-1,I)]},or=new Map,Ya=[],t0=(_,I,N)=>{let P=(Wa=Wa||vu(h,xt))(_,I),B=Bt(N,0,1)*P.len,H=P.L[P.L.length-1];for(let ne of P.L){if(B<=ne.p.len){H=ne;break}B-=ne.p.len}let G=It(H.p,H.back?H.p.len-B:B,0);return{q:G,yaw:G[3]+(H.back?Math.PI:0),wet:H.sea||G[4]}};function n0(_){if(!Ya.length)return;let I=f.uT.value,N=2*Math.tan(T.fov*Math.PI/360)/$t,P=f.uFar.value;for(let B of Ya){let H=or.get(B.id);(!H||H.P!==B.P)&&(H&&H.gone(),H=_p(B.P,{mesh:w,own:b,scene:C}),H.ready(),or.set(B.id,H));let G=(t?58:80)*(B.big||1),ne,Z,W,Y,ie,de=!1,ue=!1,Se=(Me,Te,De)=>Math.max(1.22,G*at(1,1.15,P)*N*Math.hypot(T.position.x-Me,T.position.y-Te,T.position.z-De));if(B.b!==void 0&&B.b!==B.a){let Me=t0(B.a,B.b,B.f);[ne,Z,W]=Me.q,de=!!Me.wet,Y=Me.yaw,ue=!0,ie=Se(ne,Z,W);let Te=Xr(B.a,B.k||0),De=Xr(B.b,B.k||0),He=Bt(B.f*14,0,1),$e=Bt((1-B.f)*14,0,1);if(He<1&&(ne=at(Te[0],ne,He),Z=at(Te[1],Z,He),W=at(Te[2],W,He)),$e<1&&(ne=at(De[0],ne,$e),Z=at(De[1],Z,$e),W=at(De[2],W,$e)),de){let nt=j.t<3?"sailship":j.t<10?"steamship":"ferry",vt=Math.max(1.2,ie*.95/ss(nt)[0]);k(cn(nt,40),ne,Z,0,vt,Y,-9,0,Ee,Ee,13,.5),W=.42*ss(nt)[0]*vt}}else{let Me=Xr(B.a,B.k||0),Te=[-2.15,-2.75,-1.55,2.7][B.k||0],De=rr(B.a),He=(f.uTown.value[B.a].z-1.5)*De[2];ie=Se(Me[0],Me[1],Me[2]);let $e=De[0]+(He+.35*ie)*Math.cos(Te),nt=De[1]+(He+.35*ie)*Math.sin(Te);ne=at(Me[0],$e,P),Z=at(Me[1],nt,P),W=at(Me[2],ar($e,nt),P),Y=Math.atan2(T.position.y-Z,T.position.x-ne)+(B.turn||0)}if(H.yaw=H.yaw===void 0||At?Y:Ct(H.yaw,Y,_*(ue?4:6)),B.P.walk=ue&&!de?7.5:0,B.P.run(_,At),B.light&&B.light(B.a),H.at=[ne,Z,W,ie],H.show(ne,Z,W,ie,H.yaw,B.a,At),de||it(ne,Z,W,.3*ie),B.ring){let Me=.42*ie;k(cn("ring",6),ne,Z,W+.03,Me*(1+.05*Math.sin(I*3)),0,-9,0,Ee,Ee,13,.5)}}}function i0(_){Ya=_||[];let I=new Set(Ya.map(N=>N.id));for(let[N,P]of or)I.has(N)||(P.gone(),or.delete(N));wt()}function Eu(_,I){let N=null,P=1;for(let[B,H]of or){if(!H.at)continue;let[G,ne,Z,W]=H.at,[Y,ie]=Ds.project(G,ne,Z+W*.5),de=W/2/(2*Math.tan(T.fov*Math.PI/360)/$t*Math.hypot(T.position.x-G,T.position.y-ne,T.position.z-Z)),ue=Math.max(Math.abs(_-Y)/Math.max(18,de*.62),Math.abs(I-ie)/Math.max(24,de*1.1));ue<P&&(P=ue,N=B)}return N}let Yr=-1,lr=0,bc=0;function s0(_){let I=new Float32Array(g*M),N=[-190,-172,200,205];for(let B of h.areas[_])for(let H=0;H<M;H++){let G=N[3]-(H+.5)/M*377,ne=[];for(let Z=0,W=B.length/2,Y=W-1;Z<W;Y=Z++){let ie=B[2*Y+1]/10,de=B[2*Z+1]/10;ie>G!=de>G&&ne.push((B[2*Y]+(B[2*Z]-B[2*Y])*(G-ie)/(de-ie))/10)}ne.sort((Z,W)=>Z-W);for(let Z=0;Z+1<ne.length;Z+=2){let W=(ne[Z]+190)/390*g,Y=(ne[Z+1]+190)/390*g;for(let ie=Math.max(0,Math.floor(W));ie<=Math.min(g-1,Math.floor(Y));ie++)I[H*g+ie]=Math.max(I[H*g+ie],Math.min(ie+1,Y)-Math.max(ie,W))}}let P=new Float32Array(g*M);for(let B=0;B<2;B++){for(let H=0;H<M;H++)for(let G=0;G<g;G++){let ne=H*g+G;P[ne]=(I[H*g+Math.max(0,G-1)]+I[ne]*2+I[H*g+Math.min(g-1,G+1)])/4}for(let H=0;H<M;H++)for(let G=0;G<g;G++){let ne=H*g+G;I[ne]=(P[Math.max(0,H-1)*g+G]+P[ne]*2+P[Math.min(M-1,H+1)*g+G])/4}}for(let B=0;B<I.length;B++)S[B]=I[B]*255;D.needsUpdate=!0}let Kr=(_,I)=>{_*=10,I*=10;for(let N=0;N<13;N++)for(let P of h.areas[N]){let B=!1;for(let H=0,G=P.length/2,ne=G-1;H<G;ne=H++)P[2*H+1]>I!=P[2*ne+1]>I&&_<(P[2*ne]-P[2*H])*(I-P[2*H+1])/(P[2*ne+1]-P[2*H+1])+P[2*H]&&(B=!B);if(B)return N}return-1};function r0(_,I,N,P=9){let B=Kr(_,I);if(B>=0&&(!N||N[B]))return B;let H=-1,G=P*10;_*=10,I*=10;for(let ne=0;ne<13;ne++)if(!(N&&!N[ne])){for(let Z of h.areas[ne])for(let W=0;W<Z.length;W+=4){let Y=Math.hypot(Z[W]-_,Z[W+1]-I);Y<G&&(G=Y,H=ne)}for(let Z of h.towns[ne].s.O){let W=Math.hypot(Z[0]/10-_,Z[1]/10-I)*.8;W<G&&(G=W,H=ne)}}return H>=0?H:B}let Gn=2,$t=2,Yt={l:0,r:0,t:0,b:0},cr=[0,0],a0=[...h.areas.flatMap(_=>_.flatMap(I=>{let N=[];for(let P=0;P<I.length;P+=16)N.push([I[P]/10,I[P+1]/10]);return N})),[f.uFrame.value.x,f.uFrame.value.y],[f.uFrame.value.x,f.uFrame.value.w],[f.uFrame.value.z,f.uFrame.value.y],[f.uFrame.value.z,f.uFrame.value.w]],Ru="",wc=null;function Tc(){let _=[Gn,$t,Yt.l,Yt.r,Yt.t,Yt.b].join();if(_===Ru)return{...wc};let I=Math.max(120,Gn-Yt.l-Yt.r)*.965,N=Math.max(120,$t-Yt.t-Yt.b)*.955,P=53,B=$t/(2*Math.tan(T.fov*Math.PI/360)),H=Math.sin(P*Math.PI/180),G=Math.cos(P*Math.PI/180),ne=-13,Z=14,W=700;for(let Y=0;Y<14;Y++){let ie=9,de=-9,ue=9,Se=-9;for(let[Me,Te]of a0){let De=W+G*(Te-Z),He=(Me-ne)/De,$e=H*(Te-Z)/De;ie=Math.min(ie,He),de=Math.max(de,He),ue=Math.min(ue,$e),Se=Math.max(Se,$e)}ne+=(ie+de)/2*W,Z+=(ue+Se)/2*W/H,W*=Math.max((de-ie)*B/I,(Se-ue)*B/N)}return Ru=_,wc={x:ne,y:Z,d:W,az:0,el:P},{...wc}}let We={x:-13,y:14,d:800,az:0,el:53},st={...We},o0=null,hr=_=>_<45?at(26,33,es(22,45,_)):at(33,53,es(45,330,_));function l0(_){let I=_.flatMap(Y=>Array.isArray(Y)?[Y]:h.areas[Y].flatMap(ie=>{let de=[];for(let ue=0;ue<ie.length;ue+=16)de.push([ie[ue]/10,ie[ue+1]/10]);return de})),N=Math.max(120,Gn-Yt.l-Yt.r)*.94,P=Math.max(120,$t-Yt.t-Yt.b)*.9,B=$t/(2*Math.tan(T.fov*Math.PI/360)),H=0,G=0,ne=300,Z=50;for(let[Y,ie]of I)H+=Y/I.length,G+=ie/I.length;for(let Y=0;Y<14;Y++){Z=hr(ne);let ie=Math.sin(Z*Math.PI/180),de=Math.cos(Z*Math.PI/180),ue=9,Se=-9,Me=9,Te=-9;for(let[De,He]of I){let $e=Math.max(20,ne+de*(He-G)),nt=(De-H)/$e,vt=ie*(He-G)/$e;ue=Math.min(ue,nt),Se=Math.max(Se,nt),Me=Math.min(Me,vt),Te=Math.max(Te,vt)}H+=(ue+Se)/2*ne,G+=(Me+Te)/2*ne/ie,ne*=Math.max((Se-ue)*B/N,(Te-Me)*B/P)}let W=Tc();return ne>W.d*.96?W:{x:H,y:G,d:Math.max(60,ne),az:0,el:Z}}let Ka=0,Is=0,rs=!1,Cu=_=>{rs=!1,Object.assign(st,Tc()),_&&Object.assign(We,st),Yr=-1,lr=0,wt()};function c0(_,I=1,N=!1,P){rs=!1;let B=h.towns[_],H=Math.max(120,Gn-Yt.l-Yt.r),G=Math.max(120,$t-Yt.t-Yt.b),ne=Math.tan(T.fov*Math.PI/360),Z=Math.max(B.R/100,7)+4,W=Math.max(2.15*Z*$t/(2*ne)/H,2*Z*.62*$t/(2*ne)/G)*I;Object.assign(st,{x:B.c[0]/100,y:B.c[1]/100,d:W,az:0,el:hr(W)-3},P),N&&Object.assign(We,st),wt()}function $a(){let _=Tc();st.d=Bt(st.d,16,_.d*1.12);let I=1-Bt(st.d/_.d,0,1);st.x=Bt(st.x,at(_.x,-185,I**.6),at(_.x,185,I**.6)),st.y=Bt(st.y,at(_.y,-165,I**.6),at(_.y,195,I**.6))}function h0(){let _=We.az*Math.PI/180,I=We.el*Math.PI/180,N=We.x-Math.sin(_)*Math.cos(I)*We.d,P=We.y-Math.cos(_)*Math.cos(I)*We.d,B=Math.sin(I)*We.d+1;T.position.set(N,P,B),T.up.set(0,0,1),T.lookAt(We.x,We.y,1),T.near=Math.max(.5,We.d*.06),T.far=We.d*9+500,f.uNear.value=T.near,T.aspect=Gn/$t,T.setViewOffset(Gn,$t,cr[0],cr[1],Gn,$t),T.updateProjectionMatrix(),T.updateMatrixWorld(),T.matrixWorldInverse.copy(T.matrixWorld).invert(),f.uVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),f.uEye.value.copy(T.position),f.uFog.value.set(We.d*1.25+20,We.d*4.2+260);let H=T.matrixWorld.elements;f.uRight.value.set(H[0],H[1],H[2]),f.uUp.value.set(H[4],H[5],H[6])}let Za=new re;function as(_,I,N=.62){Za.set(_/Gn*2-1,1-I/$t*2,.5).unproject(T).sub(T.position);let P=(N-T.position.z)/Za.z;return P>0?[T.position.x+Za.x*P,T.position.y+Za.y*P]:null}let gi=new Map,os=0,u0=null,Ls=!1,Ja=_=>{let I=i.getBoundingClientRect();return[_.clientX-I.left,_.clientY-I.top]},f0=_=>{Ls&&(i.setPointerCapture?.(_.pointerId),gi.set(_.pointerId,Ja(_)),os=0,u0=null,o0=null,Is=0,i.classList.add("drag"))},d0=_=>{let I=Ja(_);if(!gi.has(_.pointerId)){if(_.pointerType==="mouse"&&e.onHover){let P=as(...I);e.onHover(P?Kr(...P):-1,...I)}return}let N=gi.get(_.pointerId);if(gi.size===1){let P=I[0]-N[0],B=I[1]-N[1];if(os+=Math.abs(P)+Math.abs(B),os<5&&_.pointerType!=="mouse")return;if(_.buttons&2||_.shiftKey)st.az=Bt(st.az+P*.25,-70,70),st.el=Bt(st.el+B*.18,22,74),We.az=st.az,We.el=st.el;else{let H=as(...N),G=as(...I);H&&G&&(st.x+=H[0]-G[0],st.y+=H[1]-G[1],$a(),We.x=st.x,We.y=st.y)}gi.set(_.pointerId,I)}else if(gi.size===2){let P=[...gi].find(([ie])=>ie!==_.pointerId)[1],B=Math.hypot(I[0]-P[0],I[1]-P[1]),H=Math.hypot(N[0]-P[0],N[1]-P[1])||1,G=Math.atan2(I[1]-P[1],I[0]-P[0]),ne=Math.atan2(N[1]-P[1],N[0]-P[0]);os+=9;let Z=[(I[0]+P[0])/2,(I[1]+P[1])/2],W=as(...Z);Ac(H/B,W,!0);let Y=(G-ne)*180/Math.PI;Y>180&&(Y-=360),Y<-180&&(Y+=360),st.az=Bt(st.az+Y*.8,-70,70),We.az=st.az,gi.set(_.pointerId,I)}os>=5&&(rs=!0),wt()};function Ac(_,I,N){let P=st.d;st.d*=_,$a();let B=1-st.d/P;I&&B>0&&(st.x+=(I[0]-st.x)*B,st.y+=(I[1]-st.y)*B),$a(),Math.abs(st.az)<71&&(st.el=hr(st.d)),N&&Object.assign(We,st),rs=!0,wt()}let p0=_=>{if(!gi.has(_.pointerId))return;let I=Ja(_);if(gi.delete(_.pointerId),i.classList.remove("drag"),os<6&&Ls&&e.onHero){let N=Eu(...I);if(N){e.onHero(N);return}}if(os<6&&Ls&&e.onFolk){let N=Gp(...I);if(N){e.onFolk(yu(N));return}}if(os<6&&Ls&&e.onPick){let N=as(...I);if(N){let P=-1,B=1e9;h.towns.forEach((H,G)=>{let ne=rr(G),Z=Math.hypot(N[0]-ne[0],N[1]-ne[1]-1)/(H.R/100);Z<B&&(B=Z,P=G)}),e.onPick(B<1.15?P:Kr(...N),...I)}}},m0=_=>{Ls&&(_.preventDefault(),Ac(Math.exp(Bt(_.deltaY,-120,120)*(_.ctrlKey?.006:.0016)),as(...Ja(_))))};i.addEventListener("pointerdown",f0),i.addEventListener("pointermove",d0),i.addEventListener("pointerup",p0),i.addEventListener("pointercancel",_=>{gi.delete(_.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>e.onHover&&e.onHover(-1)),i.addEventListener("wheel",m0,{passive:!1}),i.addEventListener("contextmenu",_=>Ls&&_.preventDefault());let xi=1,Qa=0,ls=0,ur=0,Ec=0,ja=!0,At=!!e.still,cs=e.night?1:0,Ns=cs,fr=null,eo=!1,Rc=1,Pu=1,to=(_,I,N,P)=>P.set(at(_[0],I[0],N),at(_[1],I[1],N),at(_[2],I[2],N));function g0(){let _=cs;if(fr){let I=(f.uT.value-fr.t)/fr.d;if(I>=1)fr=null;else{let N=es(.18,.42,I)*(1-es(.66,.92,I));_=cs<.5?N*.92:1-N}}if(f.uMix.value=_,to(ts.sunC,dc.sunC,es(0,.8,_),f.uSunC.value),to(ts.sky,dc.sky,_,f.uSkyC.value),to(ts.gnd,dc.gnd,_,f.uGndC.value),to(ts.haze,dc.haze,_,f.uHaze.value),_>.02&&_<.98){let I=Math.sin(_*Math.PI);f.uSunC.value.multiply(new re(1+.1*I,1-.18*I,1-.42*I)),f.uHaze.value.multiply(new re(1+.3*I,1-.02*I,1-.18*I))}}let hs=Gr,us=Gr,fs=null,no=!1;function x0(_){if(fs){let ie=(f.uT.value-fs.t)/fs.d;us=ie<1?mu((.36+ie)%1,no):Gr,ie>=1&&(fs=null)}if(hs!==us){let ie=At?1:1-Math.exp(-_*(fs?9:2.2)),de=0;hs=hs.map((ue,Se)=>{let Me=us[Se]-ue;return de=Math.max(de,Math.abs(Me)),ue+Me*ie}),(de<.002||At)&&(hs=us)}let[I,N,P,B,H,G,ne,Z]=hs;if(f.uYa.value.set(I,N,P,B),f.uYb.value.set(H,Z),B>0){let ie=1-f.uMix.value;f.uSunC.value.multiply(new re(1-.13*B,1-.07*B,1+.03*B)),f.uGndC.value.multiplyScalar(1+.75*B),f.uSkyC.value.multiply(new re(1-.06*B*ie,1-.02*B*ie,1+.03*B*ie))}let W=ne*.3*Bt((95-We.d)/40,0,1),Y=At?0:Math.max(G*(We.d>200?.7:1),W);za.visible=Y>.01,Y>.01&&(f.uFk.value.set(Y,G>=W?0:1),f.uFl.value.set(We.x,We.y,0,Bt(We.d*1.35,16,470)))}function Iu(_){Is&&(Ka+=(Is-Ka)*(1-Math.exp(-_*2.2)),Math.abs(Math.log(st.d/We.d))<.012&&Math.hypot(st.x-We.x,st.y-We.y)<We.d*.01&&(Is=0)),f.uT.value+=_;let I=f.uT.value,N=1-Math.exp(-_*(Is?Ka:4.2));At&&(Object.assign(We,st),cs=Ns);let P=Is?.42*Math.hypot(st.x-We.x,st.y-We.y):0;We.d*=Math.exp(Math.log((st.d+P)/We.d)*N),We.x=at(We.x,st.x,N),We.y=at(We.y,st.y,N),We.az=at(We.az,st.az,N),We.el=at(We.el,P>1?hr(st.d+P):st.el,N);{let B=At?1:N,H=(Yt.r-Yt.l)/2,G=(Yt.b-Yt.t)/2;cr=[at(cr[0],H,B),at(cr[1],G,B)]}cs=Math.abs(Ns-cs)<.004?Ns:at(cs,Ns,1-Math.exp(-_*3)),f.uSel.value=at(f.uSel.value,lr,At?1:1-Math.exp(-_*7)),f.uPaint.value=at(f.uPaint.value,bc,At?1:1-Math.exp(-_*11)),f.uPaint.value<.004&&!bc&&(f.uPaint.value=0),Pc.step(_,At),f.uReal.value=at(f.uReal.value,Pc.on?0:Hr,At?1:1-Math.exp(-_*2.4)),f.uReal.value<.004&&!Hr&&(f.uReal.value=0),f.uOld.value=at(f.uOld.value,sr,At?1:1-Math.exp(-_*(Hr&&!sr?.7:2.4))),f.uOld.value<.004&&!sr&&(f.uOld.value=0),f.uRealK.value=At?1:Math.min(1,f.uRealK.value+_/1.7),g0(),x0(_),Rc=at(Rc,Pu,1-Math.exp(-_*3)),f.uGo.value+=_*(Rc-1);for(let B=0;B<13;B++)if(m[B]!==v[B]){let H=v[B];m[B]=At||Math.abs(m[B]-H)<.01?H:at(m[B],H,1-Math.exp(-_*9)),f.uLight.value[B]=x[B]*m[B]}if(mc.forEach((B,H)=>{let G=(B[0]+I*.42*(1+.2*H%3)+230)%470-230;Hn.P.array[H*4]=G,f.uCloud.value[H].set(G,B[1],B[2]*1.05,f.uCl.value*(1-f.uMix.value*.6))}),Hn.P.needsUpdate=!0,f.uFar.value=.95*es(150,460,We.d),f.uCl.value=es(170,420,We.d)*(j&&j.clouds===0?0:.93),Hn.m.visible=f.uCl.value>.01,j&&Mn(At?0:_),h0(),I<Xe&&!At)!pi&&(I*30|0)%4===0&&(pi=1),I-Ga>.35&&(pi=2);else if(Xe&&I>=Xe){Xe=0,pi=2;let B=K.length;K=[],B&&ct()}gc(),dt.render(C,T,Wt,We.d,At||!_),Ht(C,T,We.d,f.uQuality.value),e.onFrame&&e.onFrame(Ds)}function zi(_){if(Qa=0,eo||!ja)return;let I=ls?Math.min(.05,(_-ls)/1e3):.016;if(ls&&!At){let N=_-ls;if(N>27?ur++:N<20&&Ec++,ur+Ec>=50){let P=Math.min(devicePixelRatio||1,2);ur>24&&xi>.8?(xi=Math.max(.8,xi*.84),l.setPixelRatio(xi),l.setSize(Gn,$t,!1)):ur>24&&N>90&&(zi.bad=(zi.bad||0)+1)>1?(At=!0,fr=null,e.onSlow&&e.onSlow()):ur<3&&xi<P&&!zi.max&&(xi=Math.min(P,xi*1.12),l.setPixelRatio(xi),l.setSize(Gn,$t,!1),zi.n=(zi.n||0)+1,zi.n>4&&(zi.max=1)),ur=Ec=0}}ls=_,Iu(At?0:I),At||(Qa=requestAnimationFrame(zi))}function wt(){!Qa&&ja&&!eo&&!v0&&(Qa=requestAnimationFrame(zi))}let v0=!!e.manual,Cc=()=>{let _=i.getBoundingClientRect();Gn=Math.max(2,Math.round(_.width)),$t=Math.max(2,Math.round(_.height)),l.setPixelRatio(xi),l.setSize(Gn,$t,!1),wt()};xi=e.ratio||Math.min(devicePixelRatio||1,t?1.75:1.5),Cc(),new ResizeObserver(()=>{Cc(),$a()}).observe(i),document.addEventListener("visibilitychange",()=>{ja=!document.hidden,ls=0,ja&&wt()}),i.addEventListener("webglcontextlost",_=>{_.preventDefault(),eo=!0,e.onLost&&e.onLost()});let ki=new re,Pc=Up({R:l,U:f,cam:T,picture:Ba,texture:_=>d(_,Dn,!0),meshes:_e,ask:wt}),_0=()=>j?j.t>9?8:j.t>4?5:0:0,Ds={map:h,get high(){return!!f.uQuality.value},quality(_){f.uQuality.value=_?1:0,pi=2,wt()},set:Ge,home:Cu,visit:c0,zoom:Ac,cur:We,goal:st,info:()=>l.info.render,get strayed(){return rs},get ratio(){return xi},size:Cc,pad(_,I){Yt={...Yt,..._},I&&(cr=[(Yt.r-Yt.l)/2,(Yt.b-Yt.t)/2]),wt()},free(_){Ls=_,i.style.touchAction=_?"none":""},still(_){At=_,ls=0,wt()},stop(_){eo=_,ls=0,_||wt()},round(_,I){no=!!I,fs=_&&!At?{t:f.uT.value,d:_}:null,fs||(us=Gr),wt()},season(_,I,N){fs=null,no=!!N,us=mu(_,no),I&&(hs=us),(hs!==us||I)&&wt()},get year(){return hs},rise:Pc,hour(_){Pu=_?_.wind:1;for(let I=0;I<13;I++)v[I]=_&&_.lit?_.lit[I]:1;_&&(Ns=_.dark),wt()},night(_,I){Ns=_?1:0,I&&(cs=Ns),wt()},swing(_){fr=_&&!At?{t:f.uT.value,d:_}:null},select(_){_>=0?(_!==Yr&&s0(_),lr=1):lr=0,Yr=_,wt()},clouds(_){f.uCl.value=_},paint(_){_&&(ee(),f.uLev.value.set(_),f.uHov.value=-1),bc=_?1:0,wt()},hover(_){f.uHov.value=_,wt()},at(_,I,N,P){let B=as(_,I);return B?{a:r0(B[0],B[1],N,P),x:B[0],y:B[1]}:{a:-1}},hold:Yp,holdAt(_,I){if(!gn)return;let N=as(_,I);gn.on=!!N,N&&(gn.gx=N[0],gn.gy=N[1],gn.new&&(gn.x=N[0],gn.y=N[1],gn.new=!1)),wt()},letGo(_,I){if(!gn)return;if(gn.end=!0,_===void 0||_<0){gn.on=!1,wt();return}let N=null;if(I){for(let[B,H]of Pn)if(B.startsWith(I)&&H.t1<0&&(N=H,!gn.first))break}let P=rr(_);gn.to=N?{x:N.x,y:N.y,z:N.z,s:N.s}:{x:P[0],y:P[1],z:1,s:.4},wt()},heroes:i0,heroAt(_){let I=or.get(_);if(!I||!I.at)return null;let[N,P,B,H]=I.at,G=Ds.project(N,P,B),ne=Ds.project(N,P,B+H);return[ne[0],ne[1],G[1]-ne[1],N,P,B,H]},hit:Eu,street(_,I=!1,N=0,P){rs=!1,N=N||Bt(28*$t/844,17,31);let B=Xr(_,0);Object.assign(st,{x:B[0],y:B[1]+1.4,d:N,az:0,el:hr(N)+_0()},P),I&&Object.assign(We,st),Yr=-1,lr=0,wt()},spots:Xa,glide(_){Ka=0,Is=_},look(_,I,N,P){rs=!1,Object.assign(st,{x:_,y:I,d:N,az:0,el:hr(N)},P),wt()},find(_){let I=null;for(let[N,P]of Pn)if(N.startsWith(_)&&P.m!=="blades"&&P.m!=="vanes"&&P.m!=="sails"&&P.m!=="wheel"&&(!I||P.t1<0)&&(I=P,P.t1<0))break;return I&&[I.x,I.y,I.z]},realm:$p,prepare:_=>{bu(_)},crews(_){qr=_,_||wt()},marks(_){Mc=_||[],wt()},frame(_,I){rs=!1,Object.assign(st,l0(_)),I&&Object.assign(We,st),Yr=-1,lr=0,wt()},folkAt(){if(!Qt||f.uT.value>Qt.t1)return null;let _=Qt.q;return Ds.project(_[0],_[1],_[2]+Qt.h*1.12)},get near(){return is},askFolk:yu,feast:Vp,cheer(_,I=5){Xt[_]=f.uT.value+I,wt()},get folk(){return ni.length},get crowd(){return Lt},get works(){return bt.length},town(_,I){let N=rr(_),P=j?j.areas[_].age:0;return I?ki.set(N[0],N[1]-3.4-f.uFar.value*(f.uTown.value[_].z-1.5)*.9,.4):ki.set(N[0],N[1]+2.2+f.uFar.value*(f.uTown.value[_].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][P]*(1+f.uFar.value)),ki.project(T),[(ki.x*.5+.5)*Gn,(.5-ki.y*.5)*$t,ki.z<1]},project(_,I,N){return ki.set(_,I,N).project(T),[(ki.x*.5+.5)*Gn,(.5-ki.y*.5)*$t]},step(_,I=1){for(let N=0;N<I;N++)Iu(_)},get puffs(){return he.instanceCount},smS:Ie,smQ:Fe,renderer:l,U:f};return Cu(!0),Ds}export{$S as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
/* made by a program from /assets/js/game/world.js, sha256 002989a8a8169dcd */
