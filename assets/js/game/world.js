var gf=0,mh=1,vf=2;var Sa=1,xf=2,Cr=3,ws=0,Ln=1,gn=2,Vs=0,Pr=1,gh=2,vh=3,xh=4,pl=5;var Gs=100,_f=101,yf=102,Mf=103,Sf=104,bf=200,ml=201,wf=202,Tf=203,_h=204,ba=205,Af=206,Ef=207,Rf=208,Cf=209,Pf=210,If=211,Lf=212,Nf=213,Df=214,Do=0,Uo=1,Fo=2,br=3,Oo=4,Bo=5,zo=6,ko=7,yh=0,Uf=1,Ff=2,Li=0,Mh=1,Sh=2,bh=3,wh=4,Th=5,Ah=6,Eh=7;var Rh=300,Hs=301,Ir=302,gl=303,vl=304,Bs=1e3,Ei=1001,Vo=1002,sn=1003,Of=1004;var wa=1005;var Zt=1006,xl=1007;var ri=1008;var an=1009,Ch=1010,Ph=1011,Ts=1012,_l=1013,_i=1014,Qn=1015,yi=1016,yl=1017,Ml=1018,Ws=1020,Ih=35902,Lh=35899,Nh=1021,Dh=1022,Nn=1023,qi=1026,Ki=1027,Dn=1028,Sl=1029,Mi=1030,bl=1031;var wl=1033,Ta=33776,Aa=33777,Ea=33778,Ra=33779,Tl=35840,Al=35841,El=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37488,Nl=37489,Ca=37490,Dl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Vl=37814,Gl=37815,Hl=37816,Wl=37817,ql=37818,Xl=37819,Yl=37820,Kl=37821,$l=36492,Zl=36494,Jl=36495,Ql=36283,jl=36284,Pa=36285,ec=36286;var ra=2300,Go=2301,Lo=2302,ch=2303,hh=2400,uh=2401,fh=2402;var Bf=3200;var Uh=0,zf=1,jn="",Xn="srgb",zs="srgb-linear",aa="linear",Dt="srgb";var No=7680;var kf=519,Vf=512,Gf=513,Hf=514,Ia=515,Wf=516,qf=517,Fh=518,Oh=519,Bh=35044,Lr=35048;var ai="300 es",ni=2e3,oa=2001;function k0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=la("canvas");return i.style.display="block",i}var Hu={},wr=null;function ca(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function Yf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Yf(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Yf(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function sa(...i){let e=i.join(" ");e in Hu||(Hu[e]=!0,ot(...i))}function Kf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $f={[Do]:Do,[Fo]:zo,[Oo]:Oo,[br]:Bo,[Uo]:Uo,[zo]:Fo,[ko]:ko,[Bo]:br},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Ho=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function G0(i,e){return(i%e+e)%e}function Gc(i,e,t){return(1-t)*i+t*e}function Zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,e){if(e.constructor===Float32Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qf(i,e){if(e.constructor===Float32Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Hh=class Hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hh.prototype.isVector2=!0;var mt=Hh,Ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],v=n[s+3],m=r[a+0],x=r[a+1],y=r[a+2],u=r[a+3];if(v!==u||l!==m||c!==x||h!==y){let d=l*m+c*x+h*y+v*u;d<0&&(m=-m,x=-x,y=-y,u=-u,d=-d);let f=1-o;if(d<.9995){let A=Math.acos(d),I=Math.sin(A);f=Math.sin(f*A)/I,o=Math.sin(o*A)/I,l=l*f+m*o,c=c*f+x*o,h=h*f+y*o,v=v*f+u*o}else{l=l*f+m*o,c=c*f+x*o,h=h*f+y*o,v=v*f+u*o;let A=1/Math.sqrt(l*l+c*c+h*h+v*v);l*=A,c*=A,h*=A,v*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],v=r[a],m=r[a+1],x=r[a+2],y=r[a+3];return e[t]=o*y+h*v+l*x-c*m,e[t+1]=l*y+h*m+c*v-o*x,e[t+2]=c*y+h*x+o*m-l*v,e[t+3]=h*y-o*v-l*m-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),v=o(r/2),m=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=m*h*v+c*x*y,this._y=c*x*v-m*h*y,this._z=c*h*y+m*x*v,this._w=c*h*v-m*x*y;break;case"YXZ":this._x=m*h*v+c*x*y,this._y=c*x*v-m*h*y,this._z=c*h*y-m*x*v,this._w=c*h*v+m*x*y;break;case"ZXY":this._x=m*h*v-c*x*y,this._y=c*x*v+m*h*y,this._z=c*h*y+m*x*v,this._w=c*h*v-m*x*y;break;case"ZYX":this._x=m*h*v-c*x*y,this._y=c*x*v+m*h*y,this._z=c*h*y-m*x*v,this._w=c*h*v+m*x*y;break;case"YZX":this._x=m*h*v+c*x*y,this._y=c*x*v+m*h*y,this._z=c*h*y-m*x*v,this._w=c*h*v-m*x*y;break;case"XZY":this._x=m*h*v-c*x*y,this._y=c*x*v-m*h*y,this._z=c*h*y+m*x*v,this._w=c*h*v+m*x*y;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],v=t[10],m=n+o+v;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>v){let x=2*Math.sqrt(1+n-o-v);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>v){let x=2*Math.sqrt(1+o-n-v);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+v-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wh=class Wh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),v=2*(r*n-a*t);return this.x=t+l*c+a*v-o*h,this.y=n+l*h+o*c-r*v,this.z=s+l*v+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wh.prototype.isVector3=!0;var re=Wh,Hc=new re,Wu=new Ci,qh=class qh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],v=n[7],m=n[2],x=n[5],y=n[8],u=s[0],d=s[3],f=s[6],A=s[1],I=s[4],P=s[7],E=s[2],R=s[5],p=s[8];return r[0]=a*u+o*A+l*E,r[3]=a*d+o*I+l*R,r[6]=a*f+o*P+l*p,r[1]=c*u+h*A+v*E,r[4]=c*d+h*I+v*R,r[7]=c*f+h*P+v*p,r[2]=m*u+x*A+y*E,r[5]=m*d+x*I+y*R,r[8]=m*f+x*P+y*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],v=h*a-o*c,m=o*l-h*r,x=c*r-a*l,y=t*v+n*m+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/y;return e[0]=v*u,e[1]=(s*c-h*n)*u,e[2]=(o*n-s*a)*u,e[3]=m*u,e[4]=(h*t-s*l)*u,e[5]=(s*r-o*t)*u,e[6]=x*u,e[7]=(n*l-c*t)*u,e[8]=(a*t-n*r)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return sa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return sa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return sa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;var ft=qh,Wc=new ft,qu=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H0(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:qu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:qu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var Et=H0();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=la("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W0=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var q0=0,Xc=new re,wn=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Zt,a=ri,o=Nn,l=an,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=qs(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bs:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bs:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Rh;wn.DEFAULT_ANISOTROPY=1;var Xh=class Xh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],v=l[8],m=l[1],x=l[5],y=l[9],u=l[2],d=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(v-u)<.01&&Math.abs(y-d)<.01){if(Math.abs(h+m)<.1&&Math.abs(v+u)<.1&&Math.abs(y+d)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,P=(x+1)/2,E=(f+1)/2,R=(h+m)/4,p=(v+u)/4,w=(y+d)/4;return I>P&&I>E?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=R/n,r=p/n):P>E?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=R/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=w/r),this.set(n,s,r,t),this}let A=Math.sqrt((d-y)*(d-y)+(v-u)*(v-u)+(m-h)*(m-h));return Math.abs(A)<.001&&(A=1),this.x=(d-y)/A,this.y=(v-u)/A,this.z=(m-h)/A,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xh.prototype.isVector4=!0;var dt=Xh,qo=class extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dl=class dl{constructor(e,t,n,s,r,a,o,l,c,h,v,m,x,y,u,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,v,m,x,y,u,d)}set(e,t,n,s,r,a,o,l,c,h,v,m,x,y,u,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=v,f[14]=m,f[3]=x,f[7]=y,f[11]=u,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),v=Math.sin(r);if(e.order==="XYZ"){let m=a*h,x=a*v,y=o*h,u=o*v;t[0]=l*h,t[4]=-l*v,t[8]=c,t[1]=x+y*c,t[5]=m-u*c,t[9]=-o*l,t[2]=u-m*c,t[6]=y+x*c,t[10]=a*l}else if(e.order==="YXZ"){let m=l*h,x=l*v,y=c*h,u=c*v;t[0]=m+u*o,t[4]=y*o-x,t[8]=a*c,t[1]=a*v,t[5]=a*h,t[9]=-o,t[2]=x*o-y,t[6]=u+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*h,x=l*v,y=c*h,u=c*v;t[0]=m-u*o,t[4]=-a*v,t[8]=y+x*o,t[1]=x+y*o,t[5]=a*h,t[9]=u-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*h,x=a*v,y=o*h,u=o*v;t[0]=l*h,t[4]=y*c-x,t[8]=m*c+u,t[1]=l*v,t[5]=u*c+m,t[9]=x*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,x=a*c,y=o*l,u=o*c;t[0]=l*h,t[4]=u-m*v,t[8]=y*v+x,t[1]=v,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=x*v+y,t[10]=m-u*v}else if(e.order==="XZY"){let m=a*l,x=a*c,y=o*l,u=o*c;t[0]=l*h,t[4]=-v,t[8]=c*h,t[1]=m*v+u,t[5]=a*h,t[9]=x*v-y,t[2]=y*v-x,t[6]=o*h,t[10]=u*v+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,Y0)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),us.crossVectors(n,Wn),us.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),us.crossVectors(n,Wn)),us.normalize(),co.crossVectors(Wn,us),s[0]=us.x,s[4]=co.x,s[8]=Wn.x,s[1]=us.y,s[5]=co.y,s[9]=Wn.y,s[2]=us.z,s[6]=co.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],v=n[5],m=n[9],x=n[13],y=n[2],u=n[6],d=n[10],f=n[14],A=n[3],I=n[7],P=n[11],E=n[15],R=s[0],p=s[4],w=s[8],D=s[12],b=s[1],T=s[5],g=s[9],M=s[13],S=s[2],N=s[6],z=s[10],W=s[14],Z=s[3],X=s[7],J=s[11],ne=s[15];return r[0]=a*R+o*b+l*S+c*Z,r[4]=a*p+o*T+l*N+c*X,r[8]=a*w+o*g+l*z+c*J,r[12]=a*D+o*M+l*W+c*ne,r[1]=h*R+v*b+m*S+x*Z,r[5]=h*p+v*T+m*N+x*X,r[9]=h*w+v*g+m*z+x*J,r[13]=h*D+v*M+m*W+x*ne,r[2]=y*R+u*b+d*S+f*Z,r[6]=y*p+u*T+d*N+f*X,r[10]=y*w+u*g+d*z+f*J,r[14]=y*D+u*M+d*W+f*ne,r[3]=A*R+I*b+P*S+E*Z,r[7]=A*p+I*T+P*N+E*X,r[11]=A*w+I*g+P*z+E*J,r[15]=A*D+I*M+P*W+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],v=e[6],m=e[10],x=e[14],y=e[3],u=e[7],d=e[11],f=e[15],A=l*x-c*m,I=o*x-c*v,P=o*m-l*v,E=a*x-c*h,R=a*m-l*h,p=a*v-o*h;return t*(u*A-d*I+f*P)-n*(y*A-d*E+f*R)+s*(y*I-u*E+f*p)-r*(y*P-u*R+d*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],v=e[9],m=e[10],x=e[11],y=e[12],u=e[13],d=e[14],f=e[15],A=t*o-n*a,I=t*l-s*a,P=t*c-r*a,E=n*l-s*o,R=n*c-r*o,p=s*c-r*l,w=h*u-v*y,D=h*d-m*y,b=h*f-x*y,T=v*d-m*u,g=v*f-x*u,M=m*f-x*d,S=A*M-I*g+P*T+E*b-R*D+p*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/S;return e[0]=(o*M-l*g+c*T)*N,e[1]=(s*g-n*M-r*T)*N,e[2]=(u*p-d*R+f*E)*N,e[3]=(m*R-v*p-x*E)*N,e[4]=(l*b-a*M-c*D)*N,e[5]=(t*M-s*b+r*D)*N,e[6]=(d*P-y*p-f*I)*N,e[7]=(h*p-m*P+x*I)*N,e[8]=(a*g-o*b+c*w)*N,e[9]=(n*b-t*g-r*w)*N,e[10]=(y*R-u*P+f*A)*N,e[11]=(v*P-h*R-x*A)*N,e[12]=(o*D-a*T-l*w)*N,e[13]=(t*T-n*D+s*w)*N,e[14]=(u*I-y*E-d*A)*N,e[15]=(h*E-v*I+m*A)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,v=o+o,m=r*c,x=r*h,y=r*v,u=a*h,d=a*v,f=o*v,A=l*c,I=l*h,P=l*v,E=n.x,R=n.y,p=n.z;return s[0]=(1-(u+f))*E,s[1]=(x+P)*E,s[2]=(y-I)*E,s[3]=0,s[4]=(x-P)*R,s[5]=(1-(m+f))*R,s[6]=(d+A)*R,s[7]=0,s[8]=(y+I)*p,s[9]=(d-A)*p,s[10]=(1-(m+u))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,v=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=v,mi.elements[9]*=v,mi.elements[10]*=v,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2*r/(t-e),v=2*r/(n-s),m=(t+e)/(t-e),x=(n+s)/(n-s),y,u;if(l)y=r/(a-r),u=a*r/(a-r);else if(o===ni)y=-(a+r)/(a-r),u=-2*a*r/(a-r);else if(o===oa)y=-a/(a-r),u=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=v,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=u,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2/(t-e),v=2/(n-s),m=-(t+e)/(t-e),x=-(n+s)/(n-s),y,u;if(l)y=1/(a-r),u=a/(a-r);else if(o===ni)y=-2/(a-r),u=-(a+r)/(a-r);else if(o===oa)y=-1/(a-r),u=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=v,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=u,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};dl.prototype.isMatrix4=!0;var Nt=dl,hr=new re,mi=new Nt,X0=new re(0,0,0),Y0=new re(1,1,1),us=new re,co=new re,Wn=new re,Yu=new Nt,Ku=new Ci,vs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],v=s[2],m=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},K0=0,$u=new re,ur=new Ci,zi=new Nt,ho=new re,jr=new re,$0=new re,Z0=new Ci,Zu=new re(1,0,0),Ju=new re(0,1,0),Qu=new re(0,0,1),ju={type:"added"},J0={type:"removed"},fr={type:"childadded",child:null},Yc={type:"childremoved",child:null},Yn=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new re,t=new vs,n=new Ci,s=new re(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ft}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ho.copy(e):ho.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(jr,ho,this.up):zi.lookAt(ho,jr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(zi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),fr.child=e,this.dispatchEvent(fr),fr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let v=l[c];r(e.shapes,v)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),v=a(e.shapes),m=a(e.skeletons),x=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),v.length>0&&(n.shapes=v),m.length>0&&(n.skeletons=m),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yn.DEFAULT_UP=new re(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Os=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let u of e.hand.values()){let d=t.getJointPose(u,n),f=this._getHandJoint(c,u);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],m=h.position.distanceTo(v.position),x=.02,y=.005;c.inputState.pinching&&m>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Os;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=G0(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){let n=jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return Et.workingToColorSpace(bn.copy(this),e),Math.round(Ct(bn.r*255,0,255))*65536+Math.round(Ct(bn.g*255,0,255))*256+Math.round(Ct(bn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let v=a-o;switch(c=h<=.5?v/(a+o):v/(2-a-o),a){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Xn){Et.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(uo);let n=Gc(fs.h,uo.h,t),s=Gc(fs.s,uo.s,t),r=Gc(fs.l,uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Rt;Rt.NAMES=jf;var Kn=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new re,ki=new re,$c=new re,Vi=new re,dr=new re,pr=new re,ef=new re,Zc=new re,Jc=new re,Qc=new re,jc=new dt,eh=new dt,th=new dt,gs=class i{constructor(e=new re,t=new re,n=new re){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),ki.subVectors(n,t),$c.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(ki),l=gi.dot($c),c=ki.dot(ki),h=ki.dot($c),v=a*c-o*o;if(v===0)return r.set(0,0,0),null;let m=1/v,x=(c*l-o*h)*m,y=(a*h-o*l)*m;return r.set(1-x-y,y,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return jc.setScalar(0),eh.setScalar(0),th.setScalar(0),jc.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jc,r.x),a.addScaledVector(eh,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),ki.subVectors(e,t),gi.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),gi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),pr.subVectors(r,n),Zc.subVectors(e,n);let l=dr.dot(Zc),c=pr.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Jc.subVectors(e,s);let h=dr.dot(Jc),v=pr.dot(Jc);if(h>=0&&v<=h)return t.copy(s);let m=l*v-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(dr,a);Qc.subVectors(e,r);let x=dr.dot(Qc),y=pr.dot(Qc);if(y>=0&&x<=y)return t.copy(r);let u=x*c-l*y;if(u<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(pr,o);let d=h*y-x*v;if(d<=0&&v-h>=0&&x-y>=0)return ef.subVectors(r,s),o=(v-h)/(v-h+(x-y)),t.copy(s).addScaledVector(ef,o);let f=1/(d+u+m);return a=u*f,o=m*f,t.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xs=class{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),po.subVectors(this.max,ea),mr.subVectors(e.a,ea),gr.subVectors(e.b,ea),vr.subVectors(e.c,ea),ds.subVectors(gr,mr),ps.subVectors(vr,gr),Ns.subVectors(mr,vr);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ns.z,Ns.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ns.z,0,-Ns.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ns.y,Ns.x,0];return!nh(t,mr,gr,vr,po)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,mr,gr,vr,po))?!1:(mo.crossVectors(ds,ps),t=[mo.x,mo.y,mo.z],nh(t,mr,gr,vr,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new re,new re,new re,new re,new re,new re,new re,new re],vi=new re,fo=new xs,mr=new re,gr=new re,vr=new re,ds=new re,ps=new re,Ns=new re,ea=new re,po=new re,mo=new re,Ds=new re;function nh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new re,go=new mt,j0=0,St=class extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.array)}};var fa=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var da=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vn=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},em=new xs,ta=new re,ih=new re,Xi=class{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):em.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);let t=ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(ih)),this.expandByPoint(ta.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tm=0,ti=new Nt,sh=new Yn,xr=new re,qn=new xs,na=new xs,yn=new re,tn=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(k0(e)?da:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(qn.min,na.min),qn.expandByPoint(yn),yn.addVectors(qn.max,na.max),qn.expandByPoint(yn)):(qn.expandByPoint(na.min),qn.expandByPoint(na.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),yn.add(xr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new re,l[D]=new re;let h=new re,v=new re,m=new re,x=new mt,y=new mt,u=new mt,d=new re,f=new re;function A(D,b,T){c[D]=c[b]=c[T]=1,h.fromBufferAttribute(n,D),v.fromBufferAttribute(n,b),m.fromBufferAttribute(n,T),x.fromBufferAttribute(r,D),y.fromBufferAttribute(r,b),u.fromBufferAttribute(r,T),v.sub(h),m.sub(h),y.sub(x),u.sub(x);let g=1/(y.x*u.y-u.x*y.y);isFinite(g)&&(d.copy(v).multiplyScalar(u.y).addScaledVector(m,-y.y).multiplyScalar(g),f.copy(m).multiplyScalar(y.x).addScaledVector(v,-u.x).multiplyScalar(g),o[D].add(d),o[b].add(d),o[T].add(d),l[D].add(f),l[b].add(f),l[T].add(f))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let D=0,b=I.length;D<b;++D){let T=I[D],g=T.start,M=T.count;for(let S=g,N=g+M;S<N;S+=3)A(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let P=new re,E=new re,R=new re,p=new re;function w(D){R.fromBufferAttribute(s,D),p.copy(R);let b=o[D];P.copy(b),P.sub(R.multiplyScalar(R.dot(b))).normalize(),E.crossVectors(p,b);let g=E.dot(l[D])<0?-1:1;a.setXYZW(D,P.x,P.y,P.z,g)}for(let D=0,b=n.count;D<b;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,x=n.count;m<x;m++)n.setXYZ(m,0,0,0);let s=new re,r=new re,a=new re,o=new re,l=new re,c=new re,h=new re,v=new re;if(e)for(let m=0,x=e.count;m<x;m+=3){let y=e.getX(m+0),u=e.getX(m+1),d=e.getX(m+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,u),a.fromBufferAttribute(t,d),h.subVectors(a,r),v.subVectors(s,r),h.cross(v),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,u),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(u,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,x=t.count;m<x;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,r),v.subVectors(s,r),h.cross(v),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,v=o.normalized,m=new c.constructor(l.length*h),x=0,y=0;for(let u=0,d=l.length;u<d;u++){o.isInterleavedBufferAttribute?x=l[u]*o.data.stride+o.offset:x=l[u]*h;for(let f=0;f<h;f++)m[y++]=c[x++]}return new St(m,h,v)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,v=c.length;h<v;h++){let m=c[h],x=e(m,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let v=0,m=c.length;v<m;v++){let x=c[v];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],v=r[c];for(let m=0,x=v.length;m<x;m++)h.push(v[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let v=a[c];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new re,ii=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.data.array)}},rh=new re,nm=new re,im=new ft,xi=class{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rh.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||im.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sm=0,_s=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Pr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=ba,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new re,ah=new re,vo=new re,xo=new re,pa=class{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ah.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vo),o=xo.dot(this.direction),l=-xo.dot(vo),c=xo.lengthSq(),h=Math.abs(1-a*a),v,m,x,y;if(h>0)if(v=a*l-o,m=a*o-l,y=r*h,v>=0)if(m>=-y)if(m<=y){let u=1/h;v*=u,m*=u,x=v*(v+a*m+2*o)+m*(a*v+m+2*l)+c}else m=r,v=Math.max(0,-(a*m+o)),x=-v*v+m*(m+2*l)+c;else m=-r,v=Math.max(0,-(a*m+o)),x=-v*v+m*(m+2*l)+c;else m<=-y?(v=Math.max(0,-(-a*r+o)),m=v>0?-r:Math.min(Math.max(-r,-l),r),x=-v*v+m*(m+2*l)+c):m<=y?(v=0,m=Math.min(Math.max(-r,-l),r),x=m*(m+2*l)+c):(v=Math.max(0,-(a*r+o)),m=v>0?r:Math.min(Math.max(-r,-l),r),x=-v*v+m*(m+2*l)+c);else m=a>0?-r:r,v=Math.max(0,-(a*m+o)),x=-v*v+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(ah).addScaledVector(vo,m),x}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,v=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(e.min.z-m.z)*v,l=(e.max.z-m.z)*v):(o=(e.max.z-m.z)*v,l=(e.min.z-m.z)*v),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,v=e.x-a.x,m=e.y-a.y,x=e.z-a.z,y=t.x-a.x,u=t.y-a.y,d=t.z-a.z,f=n.x-a.x,A=n.y-a.y,I=n.z-a.z,P=Math.abs(l),E=Math.abs(c),R=Math.abs(h),p,w,D,b,T,g,M,S,N,z,W,Z;if(P>=E&&P>=R?(D=l,g=v,N=y,Z=f,l>=0?(p=c,w=h,b=m,T=x,M=u,S=d,z=A,W=I):(p=h,w=c,b=x,T=m,M=d,S=u,z=I,W=A)):E>=R?(D=c,g=m,N=u,Z=A,c>=0?(p=h,w=l,b=x,T=v,M=d,S=y,z=I,W=f):(p=l,w=h,b=v,T=x,M=y,S=d,z=f,W=I)):(D=h,g=x,N=d,Z=I,h>=0?(p=l,w=c,b=v,T=m,M=y,S=u,z=f,W=A):(p=c,w=l,b=m,T=v,M=u,S=y,z=A,W=f)),D===0)return null;let X=p/D,J=w/D,ne=1/D,fe=b-X*g,j=T-J*g,K=M-X*N,ce=S-J*N,Me=z-X*Z,Ae=W-J*Z,be=Me*ce-Ae*K,ye=fe*Ae-j*Me,je=K*j-ce*fe;if(s){if(be<0||ye<0||je<0)return null}else if((be<0||ye<0||je<0)&&(be>0||ye>0||je>0))return null;let Pe=be+ye+je;if(Pe===0)return null;let nt=ne*(be*g+ye*N+je*Z);return(Pe>0?nt<0:nt>0)?null:this.at(nt/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yo=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new Nt,Us=new pa,_o=new Xi,sf=new re,yo=new re,Mo=new re,So=new re,oh=new re,bo=new re,rf=new re,wo=new re,rn=class extends Yn{constructor(e=new tn,t=new Yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],v=r[l];h!==0&&(oh.fromBufferAttribute(v,e),a?bo.addScaledVector(oh,h):bo.addScaledVector(oh.sub(t),h))}t.add(bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(_o.containsPoint(Us.origin)===!1&&(Us.intersectSphere(_o,sf)===null||Us.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),Us.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,v=r.attributes.normal,m=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,u=m.length;y<u;y++){let d=m[y],f=a[d.materialIndex],A=Math.max(d.start,x.start),I=Math.min(o.count,Math.min(d.start+d.count,x.start+x.count));for(let P=A,E=I;P<E;P+=3){let R=o.getX(P),p=o.getX(P+1),w=o.getX(P+2);s=To(this,f,e,n,c,h,v,R,p,w),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),u=Math.min(o.count,x.start+x.count);for(let d=y,f=u;d<f;d+=3){let A=o.getX(d),I=o.getX(d+1),P=o.getX(d+2);s=To(this,a,e,n,c,h,v,A,I,P),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,u=m.length;y<u;y++){let d=m[y],f=a[d.materialIndex],A=Math.max(d.start,x.start),I=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let P=A,E=I;P<E;P+=3){let R=P,p=P+1,w=P+2;s=To(this,f,e,n,c,h,v,R,p,w),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),u=Math.min(l.count,x.start+x.count);for(let d=y,f=u;d<f;d+=3){let A=d,I=d+1,P=d+2;s=To(this,a,e,n,c,h,v,A,I,P),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function rm(i,e,t,n,s,r,a,o){let l;if(e.side===Ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ws,o),l===null)return null;wo.copy(o),wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:i}}function To(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,yo),i.getVertexPosition(l,Mo),i.getVertexPosition(c,So);let h=rm(i,e,t,n,yo,Mo,So,rf);if(h){let v=new re;gs.getBarycoord(rf,yo,Mo,So,v),s&&(h.uv=gs.getInterpolatedAttribute(s,o,l,c,v,new mt)),r&&(h.uv1=gs.getInterpolatedAttribute(r,o,l,c,v,new mt)),a&&(h.normal=gs.getInterpolatedAttribute(a,o,l,c,v,new re),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new re,materialIndex:0};gs.getNormal(yo,Mo,So,m.normal),h.face=m,h.barycoord=v}return h}var si=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,h=sn,v,m){super(null,a,o,l,c,h,s,r,v,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Fs=new Xi,am=new mt(.5,.5),Ao=new re,ks=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],v=r[5],m=r[6],x=r[7],y=r[8],u=r[9],d=r[10],f=r[11],A=r[12],I=r[13],P=r[14],E=r[15];if(s[0].setComponents(c-a,x-h,f-y,E-A).normalize(),s[1].setComponents(c+a,x+h,f+y,E+A).normalize(),s[2].setComponents(c+o,x+v,f+u,E+I).normalize(),s[3].setComponents(c-o,x-v,f-u,E-I).normalize(),n)s[4].setComponents(l,m,d,P).normalize(),s[5].setComponents(c-l,x-m,f-d,E-P).normalize();else if(s[4].setComponents(c-l,x-m,f-d,E-P).normalize(),t===ni)s[5].setComponents(c+l,x+m,f+d,E+P).normalize();else if(t===oa)s[5].setComponents(l,m,d,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=am.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new Nt,Ko=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ks),n[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $o=class extends _s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new re,Jo=new re,of=new Nt,ia=new pa,Eo=new Xi,lh=new re,lf=new re,Qo=class extends Yn{constructor(e=new tn,t=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Zo.fromBufferAttribute(t,s-1),Jo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Zo.distanceTo(Jo);e.setAttribute("lineDistance",new Vn(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;of.copy(s).invert(),ia.copy(e.ray).applyMatrix4(of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let u=x,d=y-1;u<d;u+=c){let f=h.getX(u),A=h.getX(u+1),I=Ro(this,e,ia,l,f,A,u);I&&t.push(I)}if(this.isLineLoop){let u=h.getX(y-1),d=h.getX(x),f=Ro(this,e,ia,l,u,d,y-1);f&&t.push(f)}}else{let x=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let u=x,d=y-1;u<d;u+=c){let f=Ro(this,e,ia,l,u,u+1,u);f&&t.push(f)}if(this.isLineLoop){let u=Ro(this,e,ia,l,y-1,x,y-1);u&&t.push(u)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ro(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Zo.fromBufferAttribute(o,s),Jo.fromBufferAttribute(o,r),t.distanceSqToSegment(Zo,Jo,lh,lf)>n)return;lh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lh);if(!(c<e.near||c>e.far))return{distance:c,point:lf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new re,hf=new re,ma=class extends Qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cf.fromBufferAttribute(t,s),hf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(hf);e.setAttribute("lineDistance",new Vn(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ga=class extends wn{constructor(e=[],t=Hs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var $n=class extends wn{constructor(e,t,n=_i,s,r,a,o=sn,l=sn,c,h=qi,v=1){if(h!==qi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:v};super(m,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},va=class extends $n{constructor(e,t=_i,n=Hs,s,r,a=sn,o=sn,l,c=qi){let h={width:e,height:e,depth:1},v=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Er=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],v=[],m=0,x=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(h,3)),this.setAttribute("uv",new Vn(v,2));function y(u,d,f,A,I,P,E,R,p,w,D){let b=P/p,T=E/w,g=P/2,M=E/2,S=R/2,N=p+1,z=w+1,W=0,Z=0,X=new re;for(let J=0;J<z;J++){let ne=J*T-M;for(let fe=0;fe<N;fe++){let j=fe*b-g;X[u]=j*A,X[d]=ne*I,X[f]=S,c.push(X.x,X.y,X.z),X[u]=0,X[d]=0,X[f]=R>0?1:-1,h.push(X.x,X.y,X.z),v.push(fe/p),v.push(1-J/w),W+=1}}for(let J=0;J<w;J++)for(let ne=0;ne<p;ne++){let fe=m+ne+N*J,j=m+ne+N*(J+1),K=m+(ne+1)+N*(J+1),ce=m+(ne+1)+N*J;l.push(fe,j,ce),l.push(j,K,ce),Z+=6}o.addGroup(x,Z,D),x+=Z,m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,v=e/o,m=t/l,x=[],y=[],u=[],d=[];for(let f=0;f<h;f++){let A=f*m-a;for(let I=0;I<c;I++){let P=I*v-r;y.push(P,-A,0),u.push(0,0,1),d.push(I/o),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<o;A++){let I=A+c*f,P=A+c*(f+1),E=A+1+c*(f+1),R=A+1+c*f;x.push(I,P,R),x.push(P,E,R)}this.setIndex(x),this.setAttribute("position",new Vn(y,3)),this.setAttribute("normal",new Vn(u,3)),this.setAttribute("uv",new Vn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(uf(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(uf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var ed={clone:Xs,merge:Tn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new re().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zn=class extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jo=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:r=e,o=2*t-n;break;case fh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:a=e,l=2*n-t;break;case fh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,v=this._offsetNext,m=this._weightPrev,x=this._weightNext,y=(n-t)/(s-t),u=y*y,d=u*y,f=-m*d+2*m*u-m*y,A=(1+m)*d+(-1.5-2*m)*u+(-.5+m)*y+1,I=(-1-x)*d+(1.5+x)*u+.5*y,P=x*d-x*u;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+A*a[c+E]+I*a[l+E]+P*a[v+E];return r}},nl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),v=1-h;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*h;return r}},il=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends Ms{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,v=this.outTangents;if(!h||!v){let y=(n-t)/(s-t),u=1-y;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*y;return r}let m=o*2,x=e-1;for(let y=0;y!==o;++y){let u=a[c+y],d=a[l+y],f=x*m+y*2,A=v[f],I=v[f+1],P=e*m+y*2,E=h[P],R=h[P+1],p=um(n,t,A,E,s);r[y]=td(p,u,I,R,d)}return r}};function td(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function um(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=td(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Co(e.settings)&&(n.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Co(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Co(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ut("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&V0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let v=o*n,m=v-n,x=v+n;for(let y=0;y!==n;++y){let u=t[v+y];if(u!==t[m+y]||u!==t[x+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let v=o*n,m=a*n;for(let x=0;x!==n;++x)t[m+x]=t[v+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Go;var Ss=class extends Jn{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ra;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="color";var al=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="number";var ol=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Jn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ra;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,v){return c.push(h,v),this},this.removeHandler=function(h){let v=c.indexOf(h);return v!==-1&&c.splice(v,2),this},this.getHandler=function(h){for(let v=0,m=c.length;v<m;v+=2){let x=c[v],y=c[v+1];if(x.global&&(x.lastIndex=0),x.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nd=new cl,hl=class{constructor(e){this.manager=e!==void 0?e:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=new re,Io=new Ci,Ai=new re,Ma=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Po,Io,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Po,Io,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new re,pf=new mt,mf=new mt,Mn=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,pf,mf),t.subVectors(mf,pf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ul=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yi=class extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yr=-90,Mr=1,Rr=class extends Yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(yr,Mr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(yr,Mr,e,t);r.layers=this.layers,this.add(r);let a=new Mn(yr,Mr,e,t);a.layers=this.layers,this.add(a);let o=new Mn(yr,Mr,e,t);o.layers=this.layers,this.add(o);let l=new Mn(yr,Mr,e,t);l.layers=this.layers,this.add(l);let c=new Mn(yr,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,v=e.getRenderTarget(),m=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let u=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=u,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(v,m,x),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},fl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kh="\\[\\]\\.:\\/",fm=new RegExp("["+kh+"]","g"),Vh="[^"+kh+"]",dm="[^"+kh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Vh),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),xm=new RegExp("^"+pm+mm+gm+vm+"$"),_m=["material","materials","bones","map"],dh=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=dh;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var Yh=class Yh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Yh.prototype.isMatrix2=!0;var ph=Yh;function Gh(i,e,t,n){let s=ym(n);switch(t){case Nh:return i*e;case Dn:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case Mi:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case El:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Pl:case Ll:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:case Ca:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(i){switch(i){case an:case Ch:return{byteLength:1,components:1};case Ts:case Ph:case yi:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case _i:case _l:case Qn:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,v=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,l,c){let h=l.array,v=l.updateRanges;if(i.bindBuffer(c,o),v.length===0)i.bufferSubData(c,0,h);else{v.sort((x,y)=>x.start-y.start);let m=0;for(let x=1;x<v.length;x++){let y=v[m],u=v[x];u.start<=y.start+y.count+1?y.count=Math.max(y.count,u.start+u.count-y.start):(++m,v[m]=u)}v.length=m+1;for(let x=0,y=v.length;x<y;x++){let u=v[x];i.bufferSubData(c,u.start*h.BYTES_PER_ELEMENT,h,u.start,u.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,k1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,K1=`#define TOON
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
}`,$1=`#define TOON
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
}`,Z1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,j1=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:bm,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Nm,beginnormal_vertex:Dm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Vm,color_fragment:Gm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:qm,common:Xm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Km,displacementmap_vertex:$m,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:Qm,colorspace_pars_fragment:jm,envmap_fragment:eg,envmap_common_pars_fragment:tg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:vg,lights_phong_pars_fragment:xg,lights_physical_fragment:_g,lights_physical_pars_fragment:yg,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:bg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ug,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:zg,normal_fragment_begin:kg,normal_fragment_maps:Vg,normal_pars_fragment:Gg,normal_pars_vertex:Hg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:$g,opaque_fragment:Zg,packing:Jg,premultiplied_alpha_fragment:Qg,project_vertex:jg,dithering_fragment:e1,dithering_pars_fragment:t1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:a1,shadowmask_pars_fragment:o1,skinbase_vertex:l1,skinning_pars_vertex:c1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:v1,uv_pars_fragment:x1,uv_pars_vertex:_1,uv_vertex:y1,worldpos_vertex:M1,background_vert:S1,background_frag:b1,backgroundCube_vert:w1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:E1,depth_vert:R1,depth_frag:C1,distance_vert:P1,distance_frag:I1,equirect_vert:L1,equirect_frag:N1,linedashed_vert:D1,linedashed_frag:U1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:B1,meshlambert_frag:z1,meshmatcap_vert:k1,meshmatcap_frag:V1,meshnormal_vert:G1,meshnormal_frag:H1,meshphong_vert:W1,meshphong_frag:q1,meshphysical_vert:X1,meshphysical_frag:Y1,meshtoon_vert:K1,meshtoon_frag:$1,points_vert:Z1,points_frag:J1,shadow_vert:Q1,shadow_frag:j1,sprite_vert:ev,sprite_frag:tv},He={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Di={basic:{uniforms:Tn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Tn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Tn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Tn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Tn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Rt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Tn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Tn([He.points,He.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Tn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Tn([He.common,He.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Tn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Tn([He.sprite,He.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Tn([He.common,He.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Tn([He.lights,He.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Di.physical={uniforms:Tn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var nc={r:0,b:0,g:0},nv=new Nt,Td=new ft;Td.set(-1,0,0,0,1,0,0,0,1);function iv(i,e,t,n,s,r){let a=new Rt(0),o=s===!0?0:1,l,c,h=null,v=0,m=null;function x(A){let I=A.isScene===!0?A.background:null;if(I&&I.isTexture){let P=A.backgroundBlurriness>0;I=e.get(I,P)}return I}function y(A){let I=!1,P=x(A);P===null?d(a,o):P&&P.isColor&&(d(P,1),I=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(A,I){let P=x(I);P&&P.isCubeTexture?(c===void 0&&(c=new rn(new Er(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Xs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,R,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=P,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(I.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=Et.getTransfer(P.colorSpace)!==Dt,(h!==P||v!==P.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=P,v=P.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new rn(new _a(2,2),new Ii({name:"BackgroundMaterial",uniforms:Xs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Et.getTransfer(P.colorSpace)!==Dt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||v!==P.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=P,v=P.version,m=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function d(A,I){A.getRGB(nc,zh(i)),t.buffers.color.setClear(nc.r,nc.g,nc.b,I,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,I=1){a.set(A),o=I,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,d(a,o)},render:y,addToRenderList:u,dispose:f}}function sv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(T,g,M,S,N){let z=!1,W=v(T,S,M,g);r!==W&&(r=W,c(r.object)),z=x(T,S,M,N),z&&y(T,S,M,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,P(T,g,M,S),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function v(T,g,M,S){let N=S.wireframe===!0,z=n[g.id];z===void 0&&(z={},n[g.id]=z);let W=T.isInstancedMesh===!0?T.id:0,Z=z[W];Z===void 0&&(Z={},z[W]=Z);let X=Z[M.id];X===void 0&&(X={},Z[M.id]=X);let J=X[N];return J===void 0&&(J=m(l()),X[N]=J),J}function m(T){let g=[],M=[],S=[];for(let N=0;N<t;N++)g[N]=0,M[N]=0,S[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:M,attributeDivisors:S,object:T,attributes:{},index:null}}function x(T,g,M,S){let N=r.attributes,z=g.attributes,W=0,Z=M.getAttributes();for(let X in Z)if(Z[X].location>=0){let ne=N[X],fe=z[X];if(fe===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;W++}return r.attributesNum!==W||r.index!==S}function y(T,g,M,S){let N={},z=g.attributes,W=0,Z=M.getAttributes();for(let X in Z)if(Z[X].location>=0){let ne=z[X];ne===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor));let fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),N[X]=fe,W++}r.attributes=N,r.attributesNum=W,r.index=S}function u(){let T=r.newAttributes;for(let g=0,M=T.length;g<M;g++)T[g]=0}function d(T){f(T,0)}function f(T,g){let M=r.newAttributes,S=r.enabledAttributes,N=r.attributeDivisors;M[T]=1,S[T]===0&&(i.enableVertexAttribArray(T),S[T]=1),N[T]!==g&&(i.vertexAttribDivisor(T,g),N[T]=g)}function A(){let T=r.newAttributes,g=r.enabledAttributes;for(let M=0,S=g.length;M<S;M++)g[M]!==T[M]&&(i.disableVertexAttribArray(M),g[M]=0)}function I(T,g,M,S,N,z,W){W===!0?i.vertexAttribIPointer(T,g,M,N,z):i.vertexAttribPointer(T,g,M,S,N,z)}function P(T,g,M,S){u();let N=S.attributes,z=M.getAttributes(),W=g.defaultAttributeValues;for(let Z in z){let X=z[Z];if(X.location>=0){let J=N[Z];if(J===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let ne=J.normalized,fe=J.itemSize,j=e.get(J);if(j===void 0)continue;let K=j.buffer,ce=j.type,Me=j.bytesPerElement,Ae=ce===i.INT||ce===i.UNSIGNED_INT||J.gpuType===_l;if(J.isInterleavedBufferAttribute){let be=J.data,ye=be.isInterleavedBuffer===!0?be.stride:be.itemSize,je=J.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)f(X.location+Pe,be.meshPerAttribute);T.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)d(X.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Pe=0;Pe<X.locationSize;Pe++)I(X.location+Pe,fe/X.locationSize,ce,ne,ye*Me,(je+fe/X.locationSize*Pe)*Me,Ae)}else{if(J.isInstancedBufferAttribute){for(let be=0;be<X.locationSize;be++)f(X.location+be,J.meshPerAttribute);T.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let be=0;be<X.locationSize;be++)d(X.location+be);i.bindBuffer(i.ARRAY_BUFFER,K);for(let be=0;be<X.locationSize;be++)I(X.location+be,fe/X.locationSize,ce,ne,fe*Me,fe/X.locationSize*be*Me,Ae)}}else if(W!==void 0){let ne=W[Z];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(X.location,ne);break;case 3:i.vertexAttrib3fv(X.location,ne);break;case 4:i.vertexAttrib4fv(X.location,ne);break;default:i.vertexAttrib1fv(X.location,ne)}}}}A()}function E(){D();for(let T in n){let g=n[T];for(let M in g){let S=g[M];for(let N in S){let z=S[N];for(let W in z)h(z[W].object),delete z[W];delete S[N]}}delete n[T]}}function R(T){if(n[T.id]===void 0)return;let g=n[T.id];for(let M in g){let S=g[M];for(let N in S){let z=S[N];for(let W in z)h(z[W].object),delete z[W];delete S[N]}}delete n[T.id]}function p(T){for(let g in n){let M=n[g];for(let S in M){let N=M[S];if(N[T.id]===void 0)continue;let z=N[T.id];for(let W in z)h(z[W].object),delete z[W];delete N[T.id]}}}function w(T){for(let g in n){let M=n[g],S=T.isInstancedMesh===!0?T.id:0,N=M[S];if(N!==void 0){for(let z in N){let W=N[z];for(let Z in W)h(W[Z].object),delete W[Z];delete N[z]}delete M[S],Object.keys(M).length===0&&delete n[g]}}}function D(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:u,enableAttribute:d,disableUnusedAttributes:A}}function rv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let x=0;x<h;x++)m+=c[x];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Nn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==an&&p!==Qn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:y,maxTextureSize:u,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:P,maxSamples:E,samples:R}}function ov(i){let e=this,t=null,n=0,s=!1,r=!1,a=new xi,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,m){let x=v.length!==0||m||n!==0||s;return s=m,n=v.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,m){t=h(v,m,0)},this.setState=function(v,m,x){let y=v.clippingPlanes,u=v.clipIntersection,d=v.clipShadows,f=i.get(v);if(!s||y===null||y.length===0||r&&!d)r?h(null):c();else{let A=r?0:n,I=A*4,P=f.clippingState||null;l.value=P,P=h(y,m,I,x);for(let E=0;E!==I;++E)P[E]=t[E];f.clippingState=P,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(v,m,x,y){let u=v!==null?v.length:0,d=null;if(u!==0){if(d=l.value,y!==!0||d===null){let f=x+u*4,A=m.matrixWorldInverse;o.getNormalMatrix(A),(d===null||d.length<f)&&(d=new Float32Array(f));for(let I=0,P=x;I!==u;++I,P+=4)a.copy(v[I]).applyMatrix4(A,o),a.normal.toArray(d,P),d[P+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,d}}var Da=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Er(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Vs});r.uniforms.tEquirect.value=t;let a=new rn(s,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=Zt),new Rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},id=256,lv=3,cv=20,Ad=256,Ed=16,hv=3,uv=new re,fv=new Rt,sc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new rn(new Er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=uv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,m=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,u=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,u===null&&(e.background=l.getClearColor(fv));let d=new Rr(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=v,l.autoClearColor=m,l.autoClearDepth=x,l.autoClearStencil=y,e.background=u,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,Zf(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===Ir?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sd(e,!1,!1),n=Math.log2(e)-lv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=pv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function sd(i,e,t){return new Da(i,{minFilter:ri,generateMipmaps:e,type:yi,colorSpace:zs,depthBuffer:t})}function Ua(i,e,t){return new Ii({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Ln,blending:Vs,depthTest:!1,depthWrite:!1})}function dv(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ad}u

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
	`)}function pv(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function mv(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function rd(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,x=!1){return m==null?null:x?a(m):r(m)}function r(m){if(m&&m.isTexture){let x=m.mapping;if(x===gl||x===vl)if(e.has(m)){let y=e.get(m).texture;return o(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let u=new Da(y.height);return u.fromEquirectangularTexture(i,m),e.set(m,u),m.addEventListener("dispose",c),o(u.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,y=x===gl||x===vl,u=x===Hs||x===Ir;if(y||u){let d=t.get(m),f=d!==void 0?d.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==f)return n===null&&(n=new sc(i)),d=y?n.fromEquirectangular(m,d):n.fromCubemap(m,d),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),d.texture;if(d!==void 0)return d.texture;{let A=m.image;return y&&A&&A.height>0||u&&A&&l(A)?(n===null&&(n=new sc(i)),d=y?n.fromEquirectangular(m):n.fromCubemap(m),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),m.addEventListener("dispose",h),d.texture):null}}}return m}function o(m,x){return x===gl?m.mapping=Hs:x===vl&&(m.mapping=Ir),m}function l(m){let x=0,y=6;for(let u=0;u<y;u++)m[u]!==void 0&&x++;return x===y}function c(m){let x=m.target;x.removeEventListener("dispose",c);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function h(m){let x=m.target;x.removeEventListener("dispose",h);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function v(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sa("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let d in y.attributes)e.remove(y.attributes[d]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let u=r.get(y);u&&(e.remove(u),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,u){return s[u.id]!==void 0||(u.addEventListener("dispose",o),s[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u}function h(y){let u=y.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function v(y){let u=y.index,d=y.attributes.position,f=0;if(d===void 0)return;let A=u!==null?u.array.length:d.array.length/3-1,I=d.count>=65535?da:fa,P=new I(Math.ceil(A/3)*6,1),E=P.array;if(u!==null){let p=u.array;f=u.version;for(let w=0,D=0;w<A;w+=3){let b=p[w+0],T=p[w+1],g=p[w+2];E[D++]=b,E[D++]=T,E[D++]=T,E[D++]=g,E[D++]=g,E[D++]=b}}else{f=d.version;for(let p=0,w=0;p<A;p+=3){let D=p+0,b=p+1,T=p+2;E[w++]=D,E[w++]=b,E[w++]=b,E[w++]=T,E[w++]=T,E[w++]=D}}P.version=f;let R=r.get(y);R&&e.remove(R),r.set(y,P)}function m(y){let u=r.get(y);if(u){let d=y.index;d!==null&&u.version<d.version&&v(y)}else v(y);return r.get(y)}function x(){for(let y in s){let u=s[y].deref();u!==void 0&&l(u)}}return{get:c,update:h,getWireframeAttribute:m,dispose:x}}function _v(i,e,t){let n;function s(v){n=v}let r,a;function o(v){r=v.type,a=v.bytesPerElement}function l(v,m){i.drawElements(n,m,r,v*a),t.update(m,n,1)}function c(v,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,v*a,x),t.update(m,n,x))}function h(v,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,v,0,x);let u=0;for(let d=0;d<x;d++)u+=m[d];t.update(u,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mv(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==v){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};m!==void 0&&m.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,u=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],I=0;x===!0&&(I=1),y===!0&&(I=2),u===!0&&(I=3);let P=o.attributes.position.count*I,E=1;P>e.maxTextureSize&&(E=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let R=new Float32Array(P*E*4*v),p=new ha(R,P,E,v);p.type=Qn,p.needsUpdate=!0;let w=I*4;for(let b=0;b<v;b++){let T=d[b],g=f[b],M=A[b],S=P*E*4*b;for(let N=0;N<T.count;N++){let z=N*w;x===!0&&(s.fromBufferAttribute(T,N),R[S+z+0]=s.x,R[S+z+1]=s.y,R[S+z+2]=s.z,R[S+z+3]=0),y===!0&&(s.fromBufferAttribute(g,N),R[S+z+4]=s.x,R[S+z+5]=s.y,R[S+z+6]=s.z,R[S+z+7]=0),u===!0&&(s.fromBufferAttribute(M,N),R[S+z+8]=s.x,R[S+z+9]=s.y,R[S+z+10]=s.z,R[S+z+11]=M.itemSize===4?s.w:1)}}m={count:v,texture:p,size:new mt(P,E)},n.set(o,m),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let u=0;u<c.length;u++)x+=c[u];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Sv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,v=c.geometry,m=e.get(c,v);if(r.get(m)!==h&&(e.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return m}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bv={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function wv(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vn([0,2,0,0,2,0],2));let v=new Zn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new rn(h,v),x=new ul(-1,1,1,-1,0,1),y=null,u=null,d=!1,f,A=null,I=[],P=!1;this.setSize=function(E,R){a.setSize(E,R),o!==null&&o.setSize(E,R),l!==null&&l.setSize(E,R);for(let p=0;p<I.length;p++){let w=I[p];w.setSize&&w.setSize(E,R)}},this.setEffects=function(E){I=E,P=I.length>0&&I[0].isRenderPass===!0;let R=a.width,p=a.height;I.length>0&&o===null&&(o=new hn(R,p,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new hn(R,p,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&I.some(D=>D.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new $n(R,p),r===!0&&(c.format=Ki,c.type=Ws)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let D=0;D<I.length;D++){let b=I[D];b.setSize&&b.setSize(R,p),w&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(E,R){if(d||E.toneMapping===Li&&I.length===0)return!1;if(A=R,R!==null){let p=R.width,w=R.height;(a.width!==p||a.height!==w)&&this.setSize(p,w)}return P===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Li,!0},this.hasRenderPass=function(){return P},this.end=function(E,R){E.toneMapping=f,d=!0;let p=a,w=o;for(let D=0;D<I.length;D++){let b=I[D];b.enabled!==!1&&(b.render(E,w,p,R),b.needsSwap!==!1&&(p=w,w=w===o?l:o))}if(y!==E.outputColorSpace||u!==E.toneMapping){y=E.outputColorSpace,u=E.toneMapping,v.defines={},Et.getTransfer(y)===Dt&&(v.defines.SRGB_TRANSFER="");let D=bv[u];D&&(v.defines[D]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=p.texture,E.setRenderTarget(A),E.render(m,x),A=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),v.dispose()}}var Rd=new wn,Cd=new $n(1,1),Pd=new va(1),Id=new ha,Ld=new Xo,Nd=new ga,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ac(i,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),xn(t,n)}}function Pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),xn(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),xn(t,n)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function oc(i){return i.version===0&&(i.compareFunction=Oh,i.needsUpdate=!0),i}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(Cd):r=Rd,t.setTexture2D(e||r,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ld,s)}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(Pd):r=Nd,t.setTextureCube(e||r,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Id,s)}function Wv(i){switch(i){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Nv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}function qv(i,e){i.uniform1fv(this.addr,e)}function Xv(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yv(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function $v(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zv(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jv(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qv(i,e){i.uniform1iv(this.addr,e)}function jv(i,e){i.uniform2iv(this.addr,e)}function ex(i,e){i.uniform3iv(this.addr,e)}function tx(i,e){i.uniform4iv(this.addr,e)}function nx(i,e){i.uniform1uiv(this.addr,e)}function ix(i,e){i.uniform2uiv(this.addr,e)}function sx(i,e){i.uniform3uiv(this.addr,e)}function rx(i,e){i.uniform4uiv(this.addr,e)}function ax(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oc(Cd):a=Rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ox(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ld,r[a])}function lx(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oc(Pd):a=Nd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cx(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Id,r[a])}function hx(i){switch(i){case 5126:return qv;case 35664:return Xv;case 35665:return Yv;case 35666:return Kv;case 35674:return $v;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return jv;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}var Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hx(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function fd(i,e){i.seq.push(e),i.map[e.id]=e}function ux(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),a=Kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(t,c===void 0?new Zh(o,i,e):new Jh(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new Qh(o),fd(t,v)),t=v}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ux(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fx=37297,dx=0;function px(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pd=new ft;function mx(i){Et._getMatrix(pd,Et.workingColorSpace,i);let e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+px(i.getShaderSource(e),o)}else return r}function gx(i,e){let t=mx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vx={[Mh]:"Linear",[Sh]:"Reinhard",[bh]:"Cineon",[wh]:"ACESFilmic",[Ah]:"AgX",[Eh]:"Neutral",[Th]:"Custom"};function xx(i,e){let t=vx[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new re;function _x(){Et.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Na(i){return i!==""}function gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(bx,wx)}function wx(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(t)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(Tx,Ax)}function Ax(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ex={[Sa]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function Rx(i){return Ex[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cx={[Ir]:"ENVMAP_MODE_REFRACTION"};function Px(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[yh]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Ff]:"ENVMAP_BLENDING_ADD"};function Lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ix[i.combine]||"ENVMAP_BLENDING_NONE"}function Nx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Rx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Px(t),v=Lx(t),m=yx(t),x=Mx(r),y=s.createProgram(),u,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Na).join(`
`),u.length>0&&(u+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Na).join(`
`),d.length>0&&(d+=`
`)):(u=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),d=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?_t.tonemapping_pars_fragment:"",t.toneMapping!==Li?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=jh(a),a=gd(a,t),a=vd(a,t),o=jh(o),o=gd(o,t),o=vd(o,t),a=xd(a),o=xd(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,d=["#define varying in",t.glslVersion===ai?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ai?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=f+u+a,I=f+d+o,P=dd(s,s.VERTEX_SHADER,A),E=dd(s,s.FRAGMENT_SHADER,I);s.attachShader(y,P),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(b){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(y)||"",g=s.getShaderInfoLog(P)||"",M=s.getShaderInfoLog(E)||"",S=T.trim(),N=g.trim(),z=M.trim(),W=!0,Z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,P,E);else{let X=md(s,P,"vertex"),J=md(s,E,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+S+`
`+X+`
`+J)}else S!==""?ot("WebGLProgram: Program Info Log:",S):(N===""||z==="")&&(Z=!1);Z&&(b.diagnostics={runnable:W,programLog:S,vertexShader:{log:N,prefix:u},fragmentShader:{log:z,prefix:d}})}s.deleteShader(P),s.deleteShader(E),p=new Nr(s,y),w=Sx(s,y)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(y,fx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=E,this}var Dx=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}};function Ux(i){return i===Mi||i===Ca||i===Pa}function Fx(i,e,t,n,s,r){let a=new ua,o=new eu,l=new Set,c=[],h=new Map,v=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return l.add(p),p===0?"uv":`uv${p}`}function y(p,w,D,b,T,g){let M=b.fog,S=T.geometry,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||N,z),Z=m[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&ot("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let J=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,ne=J!==void 0?J.length:0,fe=0;S.morphAttributes.position!==void 0&&(fe=1),S.morphAttributes.normal!==void 0&&(fe=2),S.morphAttributes.color!==void 0&&(fe=3);let j,K,ce,Me;if(Z){let Ve=Di[Z];j=Ve.vertexShader,K=Ve.fragmentShader}else{j=p.vertexShader,K=p.fragmentShader;let Ve=o.getVertexShaderStage(p),It=o.getFragmentShaderStage(p);o.update(p,Ve,It),ce=Ve.id,Me=It.id}let Ae=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),ye=T.isInstancedMesh===!0,je=T.isBatchedMesh===!0,Pe=!!p.map,nt=!!p.matcap,yt=!!W,pt=yt&&W.isPMREMTexture===!0,qt=!!p.aoMap,Xt=!!p.lightMap,dn=!!p.bumpMap&&p.wireframe===!1,vt=!!p.normalMap,Un=!!p.displacementMap,un=!!p.emissiveMap,Fn=!!p.metalnessMap,On=!!p.roughnessMap,Bn=p.anisotropy>0,ee=p.clearcoat>0,Rn=p.diffuseRoughness>0,Yt=p.dispersion>0,Ht=p.retroreflectivity>0,ke=p.iridescence>0,Je=p.sheen>0,et=p.transmission>0,ht=Bn&&!!p.anisotropyMap,k=ee&&!!p.clearcoatMap,U=ee&&!!p.clearcoatNormalMap,oe=ee&&!!p.clearcoatRoughnessMap,we=Rn&&!!p.diffuseRoughnessMap,xe=ke&&!!p.iridescenceMap,Re=ke&&!!p.iridescenceThicknessMap,Le=Je&&!!p.sheenColorMap,pe=Je&&!!p.sheenRoughnessMap,ge=!!p.specularMap,Oe=!!p.specularColorMap,q=!!p.specularIntensityMap,ve=et&&!!p.transmissionMap,ue=et&&!!p.thicknessMap,Ue=!!p.gradientMap,Ie=!!p.alphaMap,De=p.alphaTest>0,Qe=!!p.alphaHash,gt=!!p.extensions,Ce=Li;p.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let tt=pt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,rt={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:j,fragmentShader:K,defines:p.defines,customVertexShaderID:ce,customFragmentShaderID:Me,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:je,batchingColor:je&&T._colorsTexture!==null,instancing:ye,instancingColor:ye&&T.instanceColor!==null,instancingMorph:ye&&T.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pe,matcap:nt,envMap:yt,envMapMode:yt&&W.mapping,envMapPMREM:pt,envMapMaxLod:pt?tt.length-1:null,envMapSize:pt?tt[0].width:null,aoMap:qt,lightMap:Xt,bumpMap:dn,normalMap:vt,displacementMap:Un,emissiveMap:un,normalMapObjectSpace:vt&&p.normalMapType===zf,normalMapTangentSpace:vt&&p.normalMapType===Uh,packedNormalMap:vt&&p.normalMapType===Uh&&Ux(p.normalMap.format),metalnessMap:Fn,roughnessMap:On,anisotropy:Bn,anisotropyMap:ht,clearcoat:ee,clearcoatMap:k,clearcoatNormalMap:U,clearcoatRoughnessMap:oe,diffuseRoughness:Rn,diffuseRoughnessMap:we,dispersion:Yt,retroreflection:Ht,iridescence:ke,iridescenceMap:xe,iridescenceThicknessMap:Re,sheen:Je,sheenColorMap:Le,sheenRoughnessMap:pe,specularMap:ge,specularColorMap:Oe,specularIntensityMap:q,transmission:et,transmissionMap:ve,thicknessMap:ue,gradientMap:Ue,opaque:p.transparent===!1&&p.blending===Pr&&p.alphaToCoverage===!1,alphaMap:Ie,alphaTest:De,alphaHash:Qe,combine:p.combine,mapUv:Pe&&x(p.map.channel),aoMapUv:qt&&x(p.aoMap.channel),lightMapUv:Xt&&x(p.lightMap.channel),bumpMapUv:dn&&x(p.bumpMap.channel),normalMapUv:vt&&x(p.normalMap.channel),displacementMapUv:Un&&x(p.displacementMap.channel),emissiveMapUv:un&&x(p.emissiveMap.channel),metalnessMapUv:Fn&&x(p.metalnessMap.channel),roughnessMapUv:On&&x(p.roughnessMap.channel),anisotropyMapUv:ht&&x(p.anisotropyMap.channel),clearcoatMapUv:k&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:U&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:pe&&x(p.sheenRoughnessMap.channel),specularMapUv:ge&&x(p.specularMap.channel),specularColorMapUv:Oe&&x(p.specularColorMap.channel),specularIntensityMapUv:q&&x(p.specularIntensityMap.channel),transmissionMapUv:ve&&x(p.transmissionMap.channel),thicknessMapUv:ue&&x(p.thicknessMap.channel),alphaMapUv:Ie&&x(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(vt||Bn),vertexNormals:!!S.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!S.attributes.uv&&(Pe||Ie),fog:!!M,useFog:p.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||S.attributes.normal===void 0&&vt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:be,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:g.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Pe&&p.map.isVideoTexture===!0&&Et.getTransfer(p.map.colorSpace)===Dt,decodeVideoTextureEmissive:un&&p.emissiveMap.isVideoTexture===!0&&Et.getTransfer(p.emissiveMap.colorSpace)===Dt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===gn,flipSided:p.side===Ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:gt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&p.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function u(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)w.push(D),w.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(d(w,p),f(w,p),w.push(i.outputColorSpace)),w.push(p.customProgramCacheKey),w.join()}function d(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbes),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function f(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function A(p){let w=m[p.type],D;if(w){let b=Di[w];D=ed.clone(b.uniforms)}else D=p.uniforms;return D}function I(p,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Nx(i,w,p,s),c.push(D),h.set(w,D)),D}function P(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function R(){o.dispose()}return{getParameters:y,getProgramCacheKey:u,getUniforms:A,acquireProgram:I,releaseProgram:P,releaseShaderCache:E,programs:c,dispose:R}}function Ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function o(m,x,y,u,d,f){let A=i[e];return A===void 0?(A={id:m.id,object:m,geometry:x,material:y,materialVariant:a(m),groupOrder:u,renderOrder:m.renderOrder,z:d,group:f},i[e]=A):(A.id=m.id,A.object=m,A.geometry=x,A.material=y,A.materialVariant=a(m),A.groupOrder=u,A.renderOrder=m.renderOrder,A.z=d,A.group=f),e++,A}function l(m,x,y,u,d,f,A){A.reversedDepth===!0&&(d=-d);let I=o(m,x,y,u,d,f);y.transmission>0?n.push(I):y.transparent===!0?s.push(I):t.push(I)}function c(m,x,y,u,d,f){let A=o(m,x,y,u,d,f);y.transmission>0?n.unshift(A):y.transparent===!0?s.unshift(A):t.unshift(A)}function h(m,x){t.length>1&&t.sort(m||Bx),n.length>1&&n.sort(x||yd),s.length>1&&s.sort(x||yd)}function v(){for(let m=e,x=i.length;m<x;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:h}}function zx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new Rt};break;case"SpotLight":t={position:new re,direction:new re,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new re,halfWidth:new re,halfHeight:new re};break}return i[e.id]=t,t}}}function Vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gx=0;function Hx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wx(i){let e=new kx,t=Vx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new re);let s=new re,r=new Nt,a=new Nt;function o(c){let h=0,v=0,m=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let x=0,y=0,u=0,d=0,f=0,A=0,I=0,P=0,E=0,R=0,p=0,w=0,D=0,b=0;c.sort(Hx);for(let g=0,M=c.length;g<M;g++){let S=c[g],N=S.color,z=S.intensity,W=S.distance,Z=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Mi?Z=S.shadow.map.texture:Z=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=N.r*z,v+=N.g*z,m+=N.b*z;else if(S.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(S.sh.coefficients[X],z);b++}else if(S.isSunLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let J=S.shadow,ne=t.get(S);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[y]=ne,n.sunShadowMap[y]=Z;let fe=J.getViewportCount();for(let j=0;j<fe;j++)n.sunShadowMatrix[u+j]=J.getMatrix(j),n.sunShadowCascade[u+j]=J._cascadeData[j];u+=fe,y++}n.sun[x]=X,x++}else if(S.isDirectionalLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let J=S.shadow,ne=t.get(S);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.directionalShadow[d]=ne,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=S.shadow.matrix,E++}n.directional[d]=X,d++}else if(S.isSpotLight){let X=e.get(S);X.position.setFromMatrixPosition(S.matrixWorld),X.color.copy(N).multiplyScalar(z),X.distance=W,X.coneCos=Math.cos(S.angle),X.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),X.decay=S.decay,n.spot[A]=X;let J=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,J.updateMatrices(S),S.castShadow&&D++),n.spotLightMatrix[A]=J.matrix,S.castShadow){let ne=t.get(S);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.spotShadow[A]=ne,n.spotShadowMap[A]=Z,p++}A++}else if(S.isRectAreaLight){let X=e.get(S);X.color.copy(N).multiplyScalar(z),X.halfWidth.set(S.width*.5,0,0),X.halfHeight.set(0,S.height*.5,0),n.rectArea[I]=X,I++}else if(S.isPointLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),X.distance=S.distance,X.decay=S.decay,S.castShadow){let J=S.shadow,ne=t.get(S);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,n.pointShadow[f]=ne,n.pointShadowMap[f]=Z,n.pointShadowMatrix[f]=S.shadow.matrix,R++}n.point[f]=X,f++}else if(S.isHemisphereLight){let X=e.get(S);X.skyColor.copy(S.color).multiplyScalar(z),X.groundColor.copy(S.groundColor).multiplyScalar(z),n.hemi[P]=X,P++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=v,n.ambient[2]=m;let T=n.hash;(T.sunLength!==x||T.directionalLength!==d||T.pointLength!==f||T.spotLength!==A||T.rectAreaLength!==I||T.hemiLength!==P||T.numSunShadows!==y||T.numDirectionalShadows!==E||T.numPointShadows!==R||T.numSpotShadows!==p||T.numSpotMaps!==w||T.numLightProbes!==b)&&(n.sun.length=x,n.directional.length=d,n.spot.length=A,n.rectArea.length=I,n.point.length=f,n.hemi.length=P,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=u,n.sunShadowCascade.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=b,T.sunLength=x,T.directionalLength=d,T.pointLength=f,T.spotLength=A,T.rectAreaLength=I,T.hemiLength=P,T.numSunShadows=y,T.numDirectionalShadows=E,T.numPointShadows=R,T.numSpotShadows=p,T.numSpotMaps=w,T.numLightProbes=b,n.version=Gx++)}function l(c,h){let v=0,m=0,x=0,y=0,u=0,d=0,f=h.matrixWorldInverse;for(let A=0,I=c.length;A<I;A++){let P=c[A];if(P.isSunLight){let E=n.sun[v];E.direction.setFromMatrixPosition(P.matrixWorld),E.direction.transformDirection(f),v++}else if(P.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),m++}else if(P.isSpotLight){let E=n.spot[y];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),y++}else if(P.isRectAreaLight){let E=n.rectArea[u];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(P.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(P.width*.5,0,0),E.halfHeight.set(0,P.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),u++}else if(P.isPointLight){let E=n.point[x];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(f),x++}else if(P.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(P.matrixWorld),E.direction.transformDirection(f),d++}}}return{setup:o,setupView:l,state:n}}function Sd(i){let e=new Wx(i),t=[],n=[],s=[];function r(v){h.camera=v,t.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):t.push(v)}function o(v){n.push(v)}function l(){e.setup(t),s.sort((v,m)=>v.priority-m.priority||v.id-m.id)}function c(v){e.setupView(t,v)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sd(i),e.set(s,[o])):r>=a.length?(o=new Sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`,Kx=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],$x=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],bd=new Nt,La=new re,$h=new re;function Zx(i,e,t){let n=new ks,s=new mt,r=new mt,a=new dt,o=new jo,l=new el,c={},h=t.maxTextureSize,v={[ws]:Ln,[Ln]:ws,[gn]:gn},m=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Xx,fragmentShader:Yx}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let y=new tn;y.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new rn(y,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let f=this.type;this.render=function(R,p,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;this.type===xf&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let D=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),g=i.state;g.setBlending(Vs),g.buffers.depth.getReversed()===!0?g.buffers.color.setClear(0,0,0,0):g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let M=f!==this.type;M&&p.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(N=>N.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,N=R.length;S<N;S++){let z=R[S],W=z.shadow;if(W===void 0){ot("WebGLShadowMap:",z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Z=W.getFrameExtents();s.multiply(Z),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,W.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||M===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Cr){if(z.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new hn(s.x,s.y,{format:Mi,type:yi,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),W.map.texture.name=z.name+".shadowMap",W.map.depthTexture=new $n(s.x,s.y,Qn),W.map.depthTexture.name=z.name+".shadowMapDepth",W.map.depthTexture.format=qi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=sn,W.map.depthTexture.magFilter=sn}else z.isPointLight?(W.map=new Da(s.x),W.map.depthTexture=new va(s.x,_i)):(W.map=new hn(s.x,s.y),W.map.depthTexture=new $n(s.x,s.y,_i)),W.map.depthTexture.name=z.name+".shadowMap",W.map.depthTexture.format=qi,this.type===Sa?(W.map.depthTexture.compareFunction=X?Fh:Ia,W.map.depthTexture.minFilter=Zt,W.map.depthTexture.magFilter=Zt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=sn,W.map.depthTexture.magFilter=sn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let J=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();z.isPointLight!==!0&&W.updateMatrices(z,w);let ne=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let fe=0;fe<J;fe++){let j=W.getCamera(fe);if(z.isPointLight){let K=W.camera,ce=W.matrix,Me=z.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),La.setFromMatrixPosition(z.matrixWorld),K.position.copy(La),$h.copy(K.position),$h.add(Kx[fe]),K.up.copy($x[fe]),K.lookAt($h),K.updateMatrixWorld(),ce.makeTranslation(-La.x,-La.y,-La.z),bd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(bd,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(W.map),i.clear());let K=W.getViewport(fe);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),g.viewport(a)}n=W.getFrustum(fe),P(p,w,j,z,ne,this.type)}W.isPointLightShadow!==!0&&this.type===Cr&&A(W,w),W.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(D,b,T)};function A(R,p){let w=e.update(u);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),R.mapPass===null?R.mapPass=new hn(s.x,s.y,{format:Mi,type:yi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),m.uniforms.shadow_pass.value=R.map.depthTexture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(p,null,w,m,u,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value.set(R.map.width,R.map.height),x.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(p,null,w,x,u,null)}function I(R,p,w,D){let b=null,T=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)b=T;else if(b=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let g=b.uuid,M=p.uuid,S=c[g];S===void 0&&(S={},c[g]=S);let N=S[M];N===void 0&&(N=b.clone(),S[M]=N,p.addEventListener("dispose",E)),b=N}if(b.visible=p.visible,b.wireframe=p.wireframe,D===Cr?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:v[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let g=i.properties.get(b);g.light=w}return b}function P(R,p,w,D,b,T){if(R.visible===!1)return;if(R.layers.test(b)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===Cr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let S=e.update(R),N=R.material;if(Array.isArray(N)){let z=S.groups;for(let W=0,Z=z.length;W<Z;W++){let X=z[W],J=N[X.materialIndex];if(J&&J.visible){let ne=I(R,J,D,T);R.onBeforeShadow(i,R,p,w,S,ne,X),i.renderBufferDirect(w,null,S,ne,R,X),R.onAfterShadow(i,R,p,w,S,ne,X)}}}else if(N.visible){let z=I(R,N,D,T);R.onBeforeShadow(i,R,p,w,S,z,null),i.renderBufferDirect(w,null,S,z,R,null),R.onAfterShadow(i,R,p,w,S,z,null)}}let M=R.children;for(let S=0,N=M.length;S<N;S++)P(M[S],p,w,D,b,T)}function E(R){R.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],b=R.target.uuid;b in D&&(D[b].dispose(),delete D[b])}}}function Jx(i,e){function t(){let q=!1,ve=new dt,ue=null,Ue=new dt(0,0,0,0);return{setMask:function(Ie){ue!==Ie&&!q&&(i.colorMask(Ie,Ie,Ie,Ie),ue=Ie)},setLocked:function(Ie){q=Ie},setClear:function(Ie,De,Qe,gt,Ce){Ce===!0&&(Ie*=gt,De*=gt,Qe*=gt),ve.set(Ie,De,Qe,gt),Ue.equals(ve)===!1&&(i.clearColor(Ie,De,Qe,gt),Ue.copy(ve))},reset:function(){q=!1,ue=null,Ue.set(-1,0,0,0)}}}function n(){let q=!1,ve=!1,ue=null,Ue=null,Ie=null;return{setReversed:function(De){if(ve!==De){let Qe=e.get("EXT_clip_control");De?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ve=De;let gt=Ie;Ie=null,this.setClear(gt)}},getReversed:function(){return ve},setTest:function(De){De?be(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(De){ue!==De&&!q&&(i.depthMask(De),ue=De)},setFunc:function(De){if(ve&&(De=$f[De]),Ue!==De){switch(De){case Do:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=De}},setLocked:function(De){q=De},setClear:function(De){Ie!==De&&(Ie=De,ve&&(De=1-De),i.clearDepth(De))},reset:function(){q=!1,ue=null,Ue=null,Ie=null,ve=!1}}}function s(){let q=!1,ve=null,ue=null,Ue=null,Ie=null,De=null,Qe=null,gt=null,Ce=null;return{setTest:function(tt){q||(tt?be(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(tt){ve!==tt&&!q&&(i.stencilMask(tt),ve=tt)},setFunc:function(tt,rt,Ve){(ue!==tt||Ue!==rt||Ie!==Ve)&&(i.stencilFunc(tt,rt,Ve),ue=tt,Ue=rt,Ie=Ve)},setOp:function(tt,rt,Ve){(De!==tt||Qe!==rt||gt!==Ve)&&(i.stencilOp(tt,rt,Ve),De=tt,Qe=rt,gt=Ve)},setLocked:function(tt){q=tt},setClear:function(tt){Ce!==tt&&(i.clearStencil(tt),Ce=tt)},reset:function(){q=!1,ve=null,ue=null,Ue=null,Ie=null,De=null,Qe=null,gt=null,Ce=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},v={},m={},x=new WeakMap,y=[],u=null,d=!1,f=null,A=null,I=null,P=null,E=null,R=null,p=null,w=new Rt(0,0,0),D=0,b=!1,T=null,g=null,M=null,S=null,N=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=Z>=2);let J=null,ne={},fe=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),K=new dt().fromArray(fe),ce=new dt().fromArray(j);function Me(q,ve,ue,Ue){let Ie=new Uint8Array(4),De=i.createTexture();i.bindTexture(q,De),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ue;Qe++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ve+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return De}let Ae={};Ae[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(br),dn(!1),vt(mh),be(i.CULL_FACE),qt(Vs);function be(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function ye(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function je(q,ve){return m[q]!==ve?(i.bindFramebuffer(q,ve),m[q]=ve,q===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ve),q===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Pe(q,ve){let ue=y,Ue=!1;if(q){ue=x.get(ve),ue===void 0&&(ue=[],x.set(ve,ue));let Ie=q.textures;if(ue.length!==Ie.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Qe=Ie.length;De<Qe;De++)ue[De]=i.COLOR_ATTACHMENT0+De;ue.length=Ie.length,Ue=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(ue)}function nt(q){return u!==q?(i.useProgram(q),u=q,!0):!1}let yt={[Gs]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};yt[Mf]=i.MIN,yt[Sf]=i.MAX;let pt={[bf]:i.ZERO,[ml]:i.ONE,[wf]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(q,ve,ue,Ue,Ie,De,Qe,gt,Ce,tt){if(q===Vs){d===!0&&(ye(i.BLEND),d=!1);return}if(d===!1&&(be(i.BLEND),d=!0),q!==pl){if(q!==f||tt!==b){if((A!==Gs||E!==Gs)&&(i.blendEquation(i.FUNC_ADD),A=Gs,E=Gs),tt)switch(q){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",q);break}else switch(q){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",q);break}I=null,P=null,R=null,p=null,w.set(0,0,0),D=0,f=q,b=tt}return}Ie=Ie||ve,De=De||ue,Qe=Qe||Ue,(ve!==A||Ie!==E)&&(i.blendEquationSeparate(yt[ve],yt[Ie]),A=ve,E=Ie),(ue!==I||Ue!==P||De!==R||Qe!==p)&&(i.blendFuncSeparate(pt[ue],pt[Ue],pt[De],pt[Qe]),I=ue,P=Ue,R=De,p=Qe),(gt.equals(w)===!1||Ce!==D)&&(i.blendColor(gt.r,gt.g,gt.b,Ce),w.copy(gt),D=Ce),f=q,b=!1}function Xt(q,ve){q.side===gn?ye(i.CULL_FACE):be(i.CULL_FACE);let ue=q.side===Ln;ve&&(ue=!ue),dn(ue),q.blending===Pr&&q.transparent===!1?qt(Vs):qt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ue=q.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),un(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function dn(q){T!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),T=q)}function vt(q){q!==gf?(be(i.CULL_FACE),q!==g&&(q===mh?i.cullFace(i.BACK):q===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),g=q}function Un(q){q!==M&&(W&&i.lineWidth(q),M=q)}function un(q,ve,ue){q?(be(i.POLYGON_OFFSET_FILL),(S!==ve||N!==ue)&&(S=ve,N=ue,a.getReversed()&&(ve=-ve,ue=-ue),i.polygonOffset(ve,ue))):ye(i.POLYGON_OFFSET_FILL)}function Fn(q){q?be(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function On(q){q===void 0&&(q=i.TEXTURE0+z-1),J!==q&&(i.activeTexture(q),J=q)}function Bn(q,ve,ue){ue===void 0&&(J===null?ue=i.TEXTURE0+z-1:ue=J);let Ue=ne[ue];Ue===void 0&&(Ue={type:void 0,texture:void 0},ne[ue]=Ue),(Ue.type!==q||Ue.texture!==ve)&&(J!==ue&&(i.activeTexture(ue),J=ue),i.bindTexture(q,ve||Ae[q]),Ue.type=q,Ue.texture=ve)}function ee(){let q=ne[J];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Rn(){try{i.compressedTexImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function Ht(){try{i.texSubImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function ke(){try{i.texSubImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function ht(){try{i.texStorage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function k(){try{i.texStorage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function U(){try{i.texImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function oe(){try{i.texImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function we(q){return v[q]!==void 0?v[q]:i.getParameter(q)}function xe(q,ve){v[q]!==ve&&(i.pixelStorei(q,ve),v[q]=ve)}function Re(q){K.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),K.copy(q))}function Le(q){ce.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),ce.copy(q))}function pe(q,ve){let ue=c.get(ve);ue===void 0&&(ue=new WeakMap,c.set(ve,ue));let Ue=ue.get(q);Ue===void 0&&(Ue=i.getUniformBlockIndex(ve,q.name),i.uniformBlockBinding(ve,Ue,Ue),ue.set(q,Ue))}function ge(q,ve,ue){let Ie=c.get(ve).get(q);l[Ie]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,ue),l[Ie]=ue)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},v={},J=null,ne={},m={},l={},x=new WeakMap,y=[],u=null,d=!1,f=null,A=null,I=null,P=null,E=null,R=null,p=null,w=new Rt(0,0,0),D=0,b=!1,T=null,g=null,M=null,S=null,N=null,K.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:ye,bindFramebuffer:je,drawBuffers:Pe,useProgram:nt,setBlending:qt,setMaterial:Xt,setFlipSided:dn,setCullFace:vt,setLineWidth:Un,setPolygonOffset:un,setScissorTest:Fn,activeTexture:On,bindTexture:Bn,unbindTexture:ee,compressedTexImage2D:Rn,compressedTexImage3D:Yt,texImage2D:U,texImage3D:oe,pixelStorei:xe,getParameter:we,updateUBOMapping:pe,uniformBlockBinding:ge,texStorage2D:ht,texStorage3D:k,texSubImage2D:Ht,texSubImage3D:ke,compressedTexSubImage2D:Je,compressedTexSubImage3D:et,scissor:Re,viewport:Le,reset:Oe}}function Qx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,v=new Set,m,x=new WeakMap,y=new Set,u=new FinalizationRegistry(k=>y.delete(k)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(k,U){return d?new OffscreenCanvas(k,U):la("canvas")}function A(k,U,oe){let we=1,xe=ht(k);if((xe.width>oe||xe.height>oe)&&(we=oe/Math.max(xe.width,xe.height)),we<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Re=Math.floor(we*xe.width),Le=Math.floor(we*xe.height);m===void 0&&(m=f(Re,Le));let pe=U?f(Re,Le):m;return pe.width=Re,pe.height=Le,pe.getContext("2d").drawImage(k,0,0,Re,Le),ot("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Re+"x"+Le+")."),pe}else return"data"in k&&ot("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),k;return k}function I(k){return k.generateMipmaps}function P(k){i.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(k,U,oe,we,xe,Re=!1){if(k!==null){if(i[k]!==void 0)return i[k];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Le;we&&(Le=e.get("EXT_texture_norm16"),Le||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=U;if(U===i.RED&&(oe===i.FLOAT&&(pe=i.R32F),oe===i.HALF_FLOAT&&(pe=i.R16F),oe===i.UNSIGNED_BYTE&&(pe=i.R8),oe===i.UNSIGNED_SHORT&&Le&&(pe=Le.R16_EXT),oe===i.SHORT&&Le&&(pe=Le.R16_SNORM_EXT)),U===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.R8UI),oe===i.UNSIGNED_SHORT&&(pe=i.R16UI),oe===i.UNSIGNED_INT&&(pe=i.R32UI),oe===i.BYTE&&(pe=i.R8I),oe===i.SHORT&&(pe=i.R16I),oe===i.INT&&(pe=i.R32I)),U===i.RG&&(oe===i.FLOAT&&(pe=i.RG32F),oe===i.HALF_FLOAT&&(pe=i.RG16F),oe===i.UNSIGNED_BYTE&&(pe=i.RG8),oe===i.UNSIGNED_SHORT&&Le&&(pe=Le.RG16_EXT),oe===i.SHORT&&Le&&(pe=Le.RG16_SNORM_EXT)),U===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RG8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RG16UI),oe===i.UNSIGNED_INT&&(pe=i.RG32UI),oe===i.BYTE&&(pe=i.RG8I),oe===i.SHORT&&(pe=i.RG16I),oe===i.INT&&(pe=i.RG32I)),U===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),oe===i.UNSIGNED_INT&&(pe=i.RGB32UI),oe===i.BYTE&&(pe=i.RGB8I),oe===i.SHORT&&(pe=i.RGB16I),oe===i.INT&&(pe=i.RGB32I)),U===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),oe===i.UNSIGNED_INT&&(pe=i.RGBA32UI),oe===i.BYTE&&(pe=i.RGBA8I),oe===i.SHORT&&(pe=i.RGBA16I),oe===i.INT&&(pe=i.RGBA32I)),U===i.RGB&&(oe===i.UNSIGNED_SHORT&&Le&&(pe=Le.RGB16_EXT),oe===i.SHORT&&Le&&(pe=Le.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),U===i.RGBA){let ge=Re?aa:Et.getTransfer(xe);oe===i.FLOAT&&(pe=i.RGBA32F),oe===i.HALF_FLOAT&&(pe=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(pe=ge===Dt?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&Le&&(pe=Le.RGBA16_EXT),oe===i.SHORT&&Le&&(pe=Le.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function p(k,U){let oe;return k?U===null||U===_i||U===Ws?oe=i.DEPTH24_STENCIL8:U===Qn?oe=i.DEPTH32F_STENCIL8:U===Ts&&(oe=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===_i||U===Ws?oe=i.DEPTH_COMPONENT24:U===Qn?oe=i.DEPTH_COMPONENT32F:U===Ts&&(oe=i.DEPTH_COMPONENT16),oe}function w(k,U){return I(k)===!0||k.isFramebufferTexture&&k.minFilter!==sn&&k.minFilter!==Zt?Math.log2(Math.max(U.width,U.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?U.mipmaps.length:1}function D(k){let U=new WeakRef(k);n.get(k).__ref=U,y.add(U),u.register(k,U,U)}function b(k){let U=n.get(k).__ref;U!==void 0&&(y.delete(U),u.unregister(U))}function T(k){M(k.target)}function g(k){S(k.target)}function M(k){k.removeEventListener("dispose",T),b(k),z(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&v.delete(k)}function S(k){k.removeEventListener("dispose",g),b(k),Z(k)}function N(){for(let k of y){let U=k.deref();U!==void 0&&(U.isRenderTarget===!0?S(U):M(U))}y.clear(),v.clear()}function z(k){let U=n.get(k);if(U.__webglInit===void 0)return;let oe=k.source,we=x.get(oe);if(we){let xe=we[U.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&W(k),Object.keys(we).length===0&&x.delete(oe)}n.remove(k)}function W(k){let U=n.get(k);i.deleteTexture(U.__webglTexture);let oe=k.source,we=x.get(oe);delete we[U.__cacheKey],a.memory.textures--}function Z(k){let U=n.get(k);U.__depthDisposeCallback&&U.__depthDisposeCallback();let oe=k.depthTexture;if(oe&&oe.renderTarget===k&&M(oe),k.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(U.__webglFramebuffer[xe]))for(let Re=0;Re<U.__webglFramebuffer[xe].length;Re++)i.deleteFramebuffer(U.__webglFramebuffer[xe][Re]);else i.deleteFramebuffer(U.__webglFramebuffer[xe]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[xe])}else{if(Array.isArray(U.__webglFramebuffer))for(let xe=0;xe<U.__webglFramebuffer.length;xe++)i.deleteFramebuffer(U.__webglFramebuffer[xe]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let xe=0;xe<U.__webglColorRenderbuffer.length;xe++)U.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[xe]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let we=k.textures;for(let xe=0,Re=we.length;xe<Re;xe++){let Le=n.get(we[xe]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(we[xe])}n.remove(k)}let X=0;function J(){X=0}function ne(){return X}function fe(k){X=k}function j(){let k=X;return k>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,k}function K(k){let U=[];return U.push(k.wrapS),U.push(k.wrapT),U.push(k.wrapR||0),U.push(k.magFilter),U.push(k.minFilter),U.push(k.anisotropy),U.push(k.internalFormat),U.push(k.format),U.push(k.type),U.push(k.generateMipmaps),U.push(k.mipmapsAutoUpdate),U.push(k.premultiplyAlpha),U.push(k.flipY),U.push(k.unpackAlignment),U.push(k.colorSpace),U.join()}function ce(k,U){let oe=n.get(k);if(k.isVideoTexture&&Je(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&oe.__version!==k.version){let we=k.image;if(we===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(oe,k,U);return}}else k.isExternalTexture&&(oe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+U)}function Me(k,U){let oe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&oe.__version!==k.version){Xt(oe,k,U);return}else k.isExternalTexture&&(oe.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+U)}function Ae(k,U){let oe=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&oe.__version!==k.version){Xt(oe,k,U);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+U)}function be(k,U){let oe=n.get(k);if(k.version>0&&oe.__version!==k.version){dn(oe,k,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+U)}let ye={[Bs]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},je={[sn]:i.NEAREST,[Of]:i.NEAREST_MIPMAP_NEAREST,[wa]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Pe={[Vf]:i.NEVER,[Oh]:i.ALWAYS,[Gf]:i.LESS,[Ia]:i.LEQUAL,[Hf]:i.EQUAL,[Fh]:i.GEQUAL,[Wf]:i.GREATER,[qf]:i.NOTEQUAL};function nt(k,U){if(U.type===Qn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===Zt||U.magFilter===xl||U.magFilter===wa||U.magFilter===ri||U.minFilter===Zt||U.minFilter===xl||U.minFilter===wa||U.minFilter===ri)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ye[U.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ye[U.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ye[U.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,je[U.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,je[U.minFilter]),U.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Pe[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===sn||U.minFilter!==wa&&U.minFilter!==ri||U.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function yt(k,U){let oe=!1;k.__webglInit===void 0&&(k.__webglInit=!0,U.addEventListener("dispose",T),D(U));let we=U.source,xe=x.get(we);xe===void 0&&(xe={},x.set(we,xe));let Re=K(U);if(Re!==k.__cacheKey){xe[Re]===void 0&&(xe[Re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),xe[Re].usedTimes++;let Le=xe[k.__cacheKey];Le!==void 0&&(xe[k.__cacheKey].usedTimes--,Le.usedTimes===0&&W(U)),k.__cacheKey=Re,k.__webglTexture=xe[Re].texture}return oe}function pt(k,U,oe){return Math.floor(Math.floor(k/oe)/U)}function qt(k,U,oe,we){let Re=k.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,oe,we,U.data);else{Re.sort((q,ve)=>q.start-ve.start);let Le=0;for(let q=1;q<Re.length;q++){let ve=Re[Le],ue=Re[q],Ue=ve.start+ve.count,Ie=pt(ue.start,U.width,4),De=pt(ve.start,U.width,4);ue.start<=Ue+1&&Ie===De&&pt(ue.start+ue.count-1,U.width,4)===Ie?ve.count=Math.max(ve.count,ue.start+ue.count-ve.start):(++Le,Re[Le]=ue)}Re.length=Le+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let q=0,ve=Re.length;q<ve;q++){let ue=Re[q],Ue=Math.floor(ue.start/4),Ie=Math.ceil(ue.count/4),De=Ue%U.width,Qe=Math.floor(Ue/U.width),gt=Ie,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,De,Qe,gt,Ce,oe,we,U.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function Xt(k,U,oe){let we=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(we=i.TEXTURE_3D);let xe=yt(k,U),Re=U.source;t.bindTexture(we,k.__webglTexture,i.TEXTURE0+oe);let Le=n.get(Re);if(Re.version!==Le.__version||xe===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let Ce=Et.getPrimaries(Et.workingColorSpace),tt=U.colorSpace===jn?null:Et.getPrimaries(U.colorSpace),rt=U.colorSpace===jn||Ce===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment);let ge=A(U.image,!1,s.maxTextureSize);ge=et(U,ge);let Oe=r.convert(U.format,U.colorSpace),q=r.convert(U.type),ve=R(U.internalFormat,Oe,q,U.normalized,U.colorSpace,U.isVideoTexture);nt(we,U);let ue,Ue=U.mipmaps,Ie=U.isVideoTexture!==!0,De=Le.__version===void 0||xe===!0,Qe=Re.dataReady,gt=w(U,ge);if(U.isDepthTexture)ve=p(U.format===Ki,U.type),De&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,ve,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,ve,ge.width,ge.height,0,Oe,q,null));else if(U.isDataTexture)if(Ue.length>0){Ie&&De&&t.texStorage2D(i.TEXTURE_2D,gt,ve,Ue[0].width,Ue[0].height);for(let Ce=0,tt=Ue.length;Ce<tt;Ce++)ue=Ue[Ce],Ie?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ue.width,ue.height,Oe,q,ue.data):t.texImage2D(i.TEXTURE_2D,Ce,ve,ue.width,ue.height,0,Oe,q,ue.data);U.generateMipmaps=!1}else Ie?(De&&t.texStorage2D(i.TEXTURE_2D,gt,ve,ge.width,ge.height),Qe&&qt(U,ge,Oe,q)):t.texImage2D(i.TEXTURE_2D,0,ve,ge.width,ge.height,0,Oe,q,ge.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Ie&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ve,Ue[0].width,Ue[0].height,ge.depth);for(let Ce=0,tt=Ue.length;Ce<tt;Ce++)if(ue=Ue[Ce],U.format!==Nn)if(Oe!==null)if(Ie){if(Qe)if(U.layerUpdates.size>0){let rt=Gh(ue.width,ue.height,U.format,U.type);for(let Ve of U.layerUpdates){let It=ue.data.subarray(Ve*rt/ue.data.BYTES_PER_ELEMENT,(Ve+1)*rt/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Ve,ue.width,ue.height,1,Oe,It)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ue.width,ue.height,ge.depth,Oe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,ve,ue.width,ue.height,ge.depth,0,ue.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ue.width,ue.height,ge.depth,Oe,q,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,ve,ue.width,ue.height,ge.depth,0,Oe,q,ue.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{Ie&&De&&t.texStorage2D(i.TEXTURE_2D,gt,ve,Ue[0].width,Ue[0].height);for(let Ce=0,tt=Ue.length;Ce<tt;Ce++)ue=Ue[Ce],U.format!==Nn?Oe!==null?Ie?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,ue.width,ue.height,Oe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,ve,ue.width,ue.height,0,ue.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ue.width,ue.height,Oe,q,ue.data):t.texImage2D(i.TEXTURE_2D,Ce,ve,ue.width,ue.height,0,Oe,q,ue.data)}else if(U.isDataArrayTexture)if(Ie){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ve,ge.width,ge.height,ge.depth),Qe)if(U.layerUpdates.size>0){let Ce=Gh(ge.width,ge.height,U.format,U.type);for(let tt of U.layerUpdates){let rt=ge.data.subarray(tt*Ce/ge.data.BYTES_PER_ELEMENT,(tt+1)*Ce/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ge.width,ge.height,1,Oe,q,rt)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Oe,q,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,ge.width,ge.height,ge.depth,0,Oe,q,ge.data);else if(U.isData3DTexture)Ie?(De&&t.texStorage3D(i.TEXTURE_3D,gt,ve,ge.width,ge.height,ge.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Oe,q,ge.data)):t.texImage3D(i.TEXTURE_3D,0,ve,ge.width,ge.height,ge.depth,0,Oe,q,ge.data);else if(U.isFramebufferTexture){if(De)if(Ie)t.texStorage2D(i.TEXTURE_2D,gt,ve,ge.width,ge.height);else{let Ce=ge.width,tt=ge.height;for(let rt=0;rt<gt;rt++)t.texImage2D(i.TEXTURE_2D,rt,ve,Ce,tt,0,Oe,q,null),Ce>>=1,tt>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in i){let Ce=i.canvas;if(Ce.hasAttribute("layoutsubtree")||Ce.setAttribute("layoutsubtree","true"),ge.parentNode!==Ce){Ce.appendChild(ge),v.add(U),Ce.onpaint=tt=>{let rt=tt.changedElements;for(let Ve of v)rt.includes(Ve.image)&&(Ve.needsUpdate=!0)},Ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ge);else{let rt=i.RGBA,Ve=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,Ve,It,ge)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ie&&De){let Ce=ht(Ue[0]);t.texStorage2D(i.TEXTURE_2D,gt,ve,Ce.width,Ce.height)}for(let Ce=0,tt=Ue.length;Ce<tt;Ce++)ue=Ue[Ce],Ie?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Oe,q,ue):t.texImage2D(i.TEXTURE_2D,Ce,ve,Oe,q,ue);U.generateMipmaps=!1}else if(Ie){if(De){let Ce=ht(ge);t.texStorage2D(i.TEXTURE_2D,gt,ve,Ce.width,Ce.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,q,ge)}else t.texImage2D(i.TEXTURE_2D,0,ve,Oe,q,ge);I(U)&&U.mipmapsAutoUpdate===!0&&P(we),Le.__version=Re.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function dn(k,U,oe){if(U.image.length!==6)return;let we=yt(k,U),xe=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+oe);let Re=n.get(xe);if(xe.version!==Re.__version||we===!0){t.activeTexture(i.TEXTURE0+oe);let Le=Et.getPrimaries(Et.workingColorSpace),pe=U.colorSpace===jn?null:Et.getPrimaries(U.colorSpace),ge=U.colorSpace===jn||Le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Oe=U.isCompressedTexture||U.image[0].isCompressedTexture,q=U.image[0]&&U.image[0].isDataTexture,ve=[];for(let Ve=0;Ve<6;Ve++)!Oe&&!q?ve[Ve]=A(U.image[Ve],!0,s.maxCubemapSize):ve[Ve]=q?U.image[Ve].image:U.image[Ve],ve[Ve]=et(U,ve[Ve]);let ue=ve[0],Ue=r.convert(U.format,U.colorSpace),Ie=r.convert(U.type),De=R(U.internalFormat,Ue,Ie,U.normalized,U.colorSpace),Qe=U.isVideoTexture!==!0,gt=Re.__version===void 0||we===!0,Ce=xe.dataReady,tt=w(U,ue);nt(i.TEXTURE_CUBE_MAP,U);let rt;if(U.isDepthTexture){if(De=p(U.format===Ki,U.type),gt)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,ue.width,ue.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,De,ue.width,ue.height,0,Ue,Ie,null)}else if(Oe){Qe&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,De,ue.width,ue.height);for(let Ve=0;Ve<6;Ve++){rt=ve[Ve].mipmaps;for(let It=0;It<rt.length;It++){let on=rt[It];U.format!==Nn?Ue!==null?Qe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It,0,0,on.width,on.height,Ue,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It,De,on.width,on.height,0,on.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It,0,0,on.width,on.height,Ue,Ie,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It,De,on.width,on.height,0,Ue,Ie,on.data)}}}else{if(rt=U.mipmaps,Qe&&gt){rt.length>0&&tt++;let Ve=ht(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,De,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(q){Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ve[Ve].width,ve[Ve].height,Ue,Ie,ve[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,De,ve[Ve].width,ve[Ve].height,0,Ue,Ie,ve[Ve].data);for(let It=0;It<rt.length;It++){let Gn=rt[It].image[Ve].image;Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It+1,0,0,Gn.width,Gn.height,Ue,Ie,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It+1,De,Gn.width,Gn.height,0,Ue,Ie,Gn.data)}}else{Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Ue,Ie,ve[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,De,Ue,Ie,ve[Ve]);for(let It=0;It<rt.length;It++){let on=rt[It];Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It+1,0,0,Ue,Ie,on.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,It+1,De,Ue,Ie,on.image[Ve])}}}I(U)&&U.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),Re.__version=xe.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function vt(k,U,oe,we,xe,Re){let Le=r.convert(oe.format,oe.colorSpace),pe=r.convert(oe.type),ge=R(oe.internalFormat,Le,pe,oe.normalized,oe.colorSpace),Oe=n.get(U),q=n.get(oe);if(q.__renderTarget=U,!Oe.__hasExternalTextures){let ve=Math.max(1,U.width>>Re),ue=Math.max(1,U.height>>Re);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,Re,ge,ve,ue,U.depth,0,Le,pe,null):t.texImage2D(xe,Re,ge,ve,ue,0,Le,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),ke(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,xe,q.__webglTexture,0,Ht(U)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,xe,q.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(k,U,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,k),U.depthBuffer){let we=U.depthTexture,xe=we&&we.isDepthTexture?we.type:null,Re=p(U.stencilBuffer,xe),Le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ke(U)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(U),Re,U.width,U.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(U),Re,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Re,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,k)}else{let we=U.textures;for(let xe=0;xe<we.length;xe++){let Re=we[xe],Le=r.convert(Re.format,Re.colorSpace),pe=r.convert(Re.type),ge=R(Re.internalFormat,Le,pe,Re.normalized,Re.colorSpace);ke(U)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(U),ge,U.width,U.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(U),ge,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ge,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function un(k,U,oe){let we=U.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=n.get(U.depthTexture);xe.__renderTarget=U;let Re=we?U.depthTexture.image[0]:U.depthTexture.image;(!xe.__webglTexture||Re.width!==U.width||Re.height!==U.height)&&(Re.width=U.width,Re.height=U.height,U.depthTexture.needsUpdate=!0),we?be(U.depthTexture,0):ce(U.depthTexture,0);let Le=xe.__webglTexture,pe=Ht(U),ge=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,Oe=U.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(U.depthTexture.format===qi)ke(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,ge,Le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,ge,Le,0);else if(U.depthTexture.format===Ki)ke(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,ge,Le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,ge,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(k){let U=n.get(k),oe=k.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==k.depthTexture){let we=k.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),we){let xe=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,we.removeEventListener("dispose",xe)};we.addEventListener("dispose",xe),U.__depthDisposeCallback=xe}U.__boundDepthTexture=we}if(k.depthTexture&&!U.__autoAllocateDepthBuffer)if(oe)for(let we=0;we<6;we++)un(U.__webglFramebuffer[we],k,we);else k.texture.mipmaps.length>0?un(U.__webglFramebuffer[0],k,0):un(U.__webglFramebuffer,k,0);else if(oe){U.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[we]),U.__webglDepthbuffer[we]===void 0)U.__webglDepthbuffer[we]=i.createRenderbuffer(),Un(U.__webglDepthbuffer[we],k,!1);else{let xe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=U.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Re)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),Un(U.__webglDepthbuffer,k,!1);else{let xe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(k,U,oe){let we=n.get(k);U!==void 0&&vt(we.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&Fn(k)}function Bn(k){let U=k.texture,oe=n.get(k),we=n.get(U);k.addEventListener("dispose",g),D(k);let xe=k.textures,Re=k.isWebGLCubeRenderTarget===!0,Le=xe.length>1;if(Le||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=U.version,a.memory.textures++),Re){oe.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(U.mipmaps.length>0){oe.__webglFramebuffer[pe]=[];for(let ge=0;ge<U.mipmaps.length;ge++)oe.__webglFramebuffer[pe][ge]=i.createFramebuffer()}else oe.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(U.mipmaps.length>0){oe.__webglFramebuffer=[];for(let pe=0;pe<U.mipmaps.length;pe++)oe.__webglFramebuffer[pe]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Le)for(let pe=0,ge=xe.length;pe<ge;pe++){let Oe=n.get(xe[pe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&ke(k)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let pe=0;pe<xe.length;pe++){let ge=xe[pe];oe.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let Oe=r.convert(ge.format,ge.colorSpace),q=r.convert(ge.type),ve=R(ge.internalFormat,Oe,q,ge.normalized,ge.colorSpace,k.isXRRenderTarget===!0),ue=Ht(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,ve,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),Un(oe.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),nt(i.TEXTURE_CUBE_MAP,U);for(let pe=0;pe<6;pe++)if(U.mipmaps.length>0)for(let ge=0;ge<U.mipmaps.length;ge++)vt(oe.__webglFramebuffer[pe][ge],k,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ge);else vt(oe.__webglFramebuffer[pe],k,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);I(U)?P(i.TEXTURE_CUBE_MAP):U.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let pe=0,ge=xe.length;pe<ge;pe++){let Oe=xe[pe],q=n.get(Oe),ve=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ve=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,q.__webglTexture),nt(ve,Oe),vt(oe.__webglFramebuffer,k,Oe,i.COLOR_ATTACHMENT0+pe,ve,0),I(Oe)&&P(ve)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(pe=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,we.__webglTexture),nt(pe,U),U.mipmaps.length>0)for(let ge=0;ge<U.mipmaps.length;ge++)vt(oe.__webglFramebuffer[ge],k,U,i.COLOR_ATTACHMENT0,pe,ge);else vt(oe.__webglFramebuffer,k,U,i.COLOR_ATTACHMENT0,pe,0);I(U)?P(pe):U.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Fn(k)}function ee(k){let U=k.textures;for(let oe=0,we=U.length;oe<we;oe++){let xe=U[oe];if(I(xe)&&xe.mipmapsAutoUpdate===!0){let Re=E(k),Le=n.get(xe).__webglTexture;t.bindTexture(Re,Le),P(Re),t.unbindTexture()}}}let Rn=[];function Yt(k){if(k.samples>0){if(ke(k)===!1){let U=k.textures,oe=k.width,we=k.height,xe=i.COLOR_BUFFER_BIT,Re=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(k),pe=U.length>1;if(pe)for(let Oe=0;Oe<U.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Oe=0;Oe<U.length;Oe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let q=n.get(U[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,oe,we,0,0,oe,we,xe,i.NEAREST),l===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+Oe),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Rn.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Oe=0;Oe<U.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Oe]);let q=n.get(U[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let U=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Ht(k){return Math.min(s.maxSamples,k.samples)}function ke(k){let U=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Je(k){let U=a.render.frame;h.get(k)!==U&&(h.set(k,U),k.update())}function et(k,U){let oe=k.colorSpace,we=k.format,xe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||oe!==zs&&oe!==jn&&(Et.getTransfer(oe)===Dt?(we!==Nn||xe!==an)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",oe)),U}function ht(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.getTextureUnits=ne,this.setTextureUnits=fe,this.setTexture2D=ce,this.setTexture2DArray=Me,this.setTexture3D=Ae,this.setTextureCube=be,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ke,this.dispose=N}function jx(i,e){function t(n,s=jn){let r,a=Et.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===Nn)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Dn)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ea||n===Ra)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===El||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Ca||n===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Zl||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===jl||n===Pa||n===ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ii({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new _a(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,v=null,m=null,x=null,y=null,u=typeof XRWebGLBinding<"u",d=new nu,f={},A=t.getContextAttributes(),I=null,P=null,E=[],R=[],p=new mt,w=null,D=null,b=new Mn;b.viewport=new dt;let T=new Mn;T.viewport=new dt;let g=[b,T],M=new fl,S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=E[K];return ce===void 0&&(ce=new Ar,E[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=E[K];return ce===void 0&&(ce=new Ar,E[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=E[K];return ce===void 0&&(ce=new Ar,E[K]=ce),ce.getHandSpace()};function z(K){let ce=R.indexOf(K.inputSource);if(ce===-1)return;let Me=E[ce];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<E.length;K++){let ce=R[K];ce!==null&&(R[K]=null,E[K].disconnect(ce))}S=null,N=null,d.reset();for(let K in f)delete f[K];if(e.setRenderTarget(I),x=null,m=null,v=null,s=null,P=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return v===null&&u&&(v=new XRWebGLBinding(s,t)),v},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),A.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ae=null,be=null;A.depth&&(be=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=A.stencil?Ki:qi,Ae=A.stencil?Ws:_i);let ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};v=this.getBinding(),m=v.createProjectionLayer(ye),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),P=new hn(m.textureWidth,m.textureHeight,{format:Nn,type:an,depthTexture:new $n(m.textureWidth,m.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Me={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),P=new hn(x.framebufferWidth,x.framebufferHeight,{format:Nn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Z(K){for(let ce=0;ce<K.removed.length;ce++){let Me=K.removed[ce],Ae=R.indexOf(Me);Ae>=0&&(R[Ae]=null,E[Ae].disconnect(Me))}for(let ce=0;ce<K.added.length;ce++){let Me=K.added[ce],Ae=R.indexOf(Me);if(Ae===-1){for(let ye=0;ye<E.length;ye++)if(ye>=R.length){R.push(Me),Ae=ye;break}else if(R[ye]===null){R[ye]=Me,Ae=ye;break}if(Ae===-1)break}let be=E[Ae];be&&be.connect(Me)}}function X(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ce=K.near,Me=K.far;d.texture!==null&&(d.depthNear>0&&(ce=d.depthNear),d.depthFar>0&&(Me=d.depthFar)),M.near=T.near=b.near=ce,M.far=T.far=b.far=Me,(S!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,N=M.far),M.layers.mask=K.layers.mask|6,b.layers.mask=M.layers.mask&-5,T.layers.mask=M.layers.mask&-3;let Ae=K.parent,be=M.cameras;X(M,Ae);for(let ye=0;ye<be.length;ye++)X(be[ye],Ae);M.projectionMatrix.copy(b.projectionMatrix),M.projectionMatrixInverse.copy(b.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),J(K,M,Ae)};function J(K,ce,Me){Me===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ho*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(m===null&&x===null))return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(M)},this.getCameraTexture=function(K){return f[K]};let ne=null;function fe(K,ce){if(h=ce.getViewerPose(c||a),y=ce,h!==null){let Me=h.views;x!==null&&(e.setRenderTargetFramebuffer(P,x.framebuffer),e.setRenderTarget(P));let Ae=!1;Me.length!==M.cameras.length&&(M.cameras.length=0,Ae=!0);for(let Pe=0;Pe<Me.length;Pe++){let nt=Me[Pe],yt=null;if(x!==null)yt=x.getViewport(nt);else{let qt=v.getViewSubImage(m,nt);yt=qt.viewport,Pe===0&&(e.setRenderTargetTextures(P,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(P))}let pt=g[Pe];pt===void 0&&(pt=new Mn,pt.layers.enable(Pe),pt.viewport=new dt,g[Pe]=pt),pt.matrix.fromArray(nt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(nt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(yt.x,yt.y,yt.width,yt.height),Pe===0&&(M.matrix.copy(pt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ae===!0&&M.cameras.push(pt)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){v=n.getBinding();let Pe=v.getDepthInformation(Me[0]);Pe&&Pe.isValid&&Pe.texture&&d.init(Pe,s.renderState)}if(be&&be.includes("camera-access")&&u){e.state.unbindTexture(),v=n.getBinding();for(let Pe=0;Pe<Me.length;Pe++){let nt=Me[Pe].camera;if(nt){let yt=f[nt];yt||(yt=new xa,f[nt]=yt);let pt=v.getCameraImage(nt);yt.sourceTexture=pt}}}}for(let Me=0;Me<E.length;Me++){let Ae=R[Me],be=E[Me];Ae!==null&&be!==void 0&&be.update(Ae,ce,c||a)}ne&&ne(K,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),y=null}let j=new wd;j.setAnimationLoop(fe),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},n_=new Nt,Dd=new ft;Dd.set(-1,0,0,0,1,0,0,0,1);function i_(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,zh(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,A,I,P){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),v(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),m(d,f),f.isMeshPhysicalMaterial&&x(d,f,P)):f.isMeshMatcapMaterial?(r(d,f),y(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),u(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?l(d,f,A,I):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Ln&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Ln&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let A=e.get(f),I=A.envMap,P=A.envMapRotation;I&&(d.envMap.value=I,d.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(P)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Dd),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,A,I){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*A,d.scale.value=I*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function v(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function m(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function x(d,f,A){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ln&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,f){f.matcap&&(d.matcap.value=f.matcap)}function u(d,f){let A=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,e,t,n){let s={},r={};function a(A,I){let P=I.program;n.uniformBlockBinding(A,P,s[A.id])}function o(A,I){let P=s[A.id];P===void 0&&(y(A),P=l(A),s[A.id]=P,A.addEventListener("dispose",d));let E=I.program;n.updateUBOMapping(A,E);let R=e.render.frame;r[A.id]!==R&&(c(A),r[A.id]=R)}function l(A){let I=i.createBuffer(),P=A.__size,E=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(A){let I=s[A.id],P=A.uniforms,E=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let R=0,p=P.length;R<p;R++){let w=P[R];if(Array.isArray(w))for(let D=0,b=w.length;D<b;D++)h(w[D],R,D,E);else h(w,R,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,I,P,E){if(m(A,I,P,E)===!0){let R=A.__offset,p=A.value;if(Array.isArray(p)){let w=0;for(let D=0;D<p.length;D++){let b=p[D],T=u(b,!0);v(b,A.__data,w),w+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else v(p,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}function v(A,I,P){typeof A=="number"||typeof A=="boolean"?I[P]=A:A.isMatrix3?(I[P]=A.elements[0],I[P+1]=A.elements[1],I[P+2]=A.elements[2],I[P+3]=0,I[P+4]=A.elements[3],I[P+5]=A.elements[4],I[P+6]=A.elements[5],I[P+7]=0,I[P+8]=A.elements[6],I[P+9]=A.elements[7],I[P+10]=A.elements[8],I[P+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-P),P):A.toArray(I,P)}function m(A,I,P,E){let R=A.value,p=I+"_"+P;if(Array.isArray(R)){E[p]===void 0&&(E[p]=[]);let w=E[p],D=!1;for(let b=0;b<R.length;b++)x(R[b],w,b)===!0&&(D=!0);return D}return x(R,E,p)}function x(A,I,P){if(I[P]===void 0)return typeof A=="number"||typeof A=="boolean"?I[P]=A:ArrayBuffer.isView(A)?I[P]=A.slice():I[P]=A.clone(),!0;{let E=I[P];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return I[P]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(E.equals(A)===!1)return E.copy(A),!0}}return!1}function y(A){let I=A.uniforms,P=0,E=16;for(let p=0,w=I.length;p<w;p++){let D=Array.isArray(I[p])?I[p]:[I[p]];for(let b=0,T=D.length;b<T;b++){let g=D[b],M=Array.isArray(g.value)?g.value:[g.value],S=Array.isArray(I[p])||Array.isArray(g.value),N=P;for(let W=0,Z=M.length;W<Z;W++){let X=M[W],J=u(X,S),ne=P%E,fe=ne%J.boundary,j=ne+fe;P+=fe,j!==0&&E-j<J.storage&&(P+=E-j),W===0&&(N=P),P+=J.storage}let z=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new z((P-N)/Float32Array.BYTES_PER_ELEMENT),g.__offset=N}}let R=P%E;return R>0&&(P+=E-R),A.__size=P,A.__cache={},this}function u(A,I){let P={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(P.boundary=4,P.storage=4):A.isVector2?(P.boundary=8,P.storage=8):A.isVector3||A.isColor?(P.boundary=16,P.storage=12):A.isVector4?(P.boundary=16,P.storage=16):A.isMatrix3?(P.boundary=16,P.storage=48):A.isMatrix4?(P.boundary=16,P.storage=64):A.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(P.boundary=16,P.storage=A.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function d(A){let I=A.target;I.removeEventListener("dispose",d),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:f}}var r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function a_(){return Ni===null&&(Ni=new si(r_,16,16,Mi,yi),Ni.name="DFG_LUT",Ni.minFilter=Zt,Ni.magFilter=Zt,Ni.wrapS=Ei,Ni.wrapT=Ei,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var rc=class{constructor(e={}){let{canvas:t=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:m=!1,outputBufferType:x=an}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let u=x,d=new Set([wl,bl,Sl]),f=new Set([an,_i,Ts,Ws,yl,Ml]),A=new Uint32Array(4),I=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]},E=null,R=null,p=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1,g=null,M=null,S=null,N=null;this._outputColorSpace=Xn;let z=0,W=0,Z=null,X=-1,J=null,ne=new dt,fe=new dt,j=null,K=new Rt(0),ce=0,Me=t.width,Ae=t.height,be=1,ye=null,je=null,Pe=new dt(0,0,Me,Ae),nt=new dt(0,0,Me,Ae),yt=!1,pt=new ks,qt=new Ko,Xt=!1,dn=!1,vt=new Nt,Un=new re,un=new dt,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return Z===null?be:1}let ee=n;function Rn(O,$){return t.getContext(O,$)}let Yt,Ht,ke,Je,et,ht,k,U,oe,we,xe,Re,Le,pe,ge,Oe,q,ve,ue,Ue,Ie,De,Qe;try{let O={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),ee===null){let $="webgl2";if(ee=Rn($,O),ee===null)throw Rn($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(O){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ut("WebGLRenderer: "+O.message),O}function gt(){Yt=new vv(ee),Yt.init(),Ie=new jx(ee,Yt),Ht=new av(ee,Yt,e,Ie),ke=new Jx(ee,Yt),Ht.reversedDepthBuffer&&m&&ke.buffers.depth.setReversed(!0),M=ee.createFramebuffer(),S=ee.createFramebuffer(),N=ee.createFramebuffer(),Je=new yv(ee),et=new Ox,ht=new Qx(ee,Yt,ke,et,Ht,Ie,Je),k=new gv(b),U=new Sm(ee),De=new sv(ee,U),oe=new xv(ee,U,Je,De),we=new Sv(ee,oe,U,De,Je),ve=new Mv(ee,Ht,ht),ge=new ov(et),xe=new Fx(b,k,Yt,Ht,De,ge),Re=new i_(b,et),Le=new zx,pe=new qx(Yt),q=new iv(b,k,ke,we,y,l),Oe=new Zx(b,we,Ht),Qe=new s_(ee,Je,Ht,ke),ue=new rv(ee,Yt,Je),Ue=new _v(ee,Yt,Je),Je.programs=xe.programs,b.capabilities=Ht,b.extensions=Yt,b.properties=et,b.renderLists=Le,b.shadowMap=Oe,b.state=ke,b.info=Je}u!==an&&(D=new wv(u,t.width,t.height,o,s,r));let Ce=new iu(b,ee);this.xr=Ce,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){let O=Yt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Yt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(O){O!==void 0&&(be=O,this.setSize(Me,Ae,!1))},this.getSize=function(O){return O.set(Me,Ae)},this.setSize=function(O,$,le=!0){if(Ce.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=O,Ae=$,t.width=Math.floor(O*be),t.height=Math.floor($*be),le===!0&&(t.style.width=O+"px",t.style.height=$+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,O,$)},this.getDrawingBufferSize=function(O){return O.set(Me*be,Ae*be).floor()},this.setDrawingBufferSize=function(O,$,le){Me=O,Ae=$,be=le,t.width=Math.floor(O*le),t.height=Math.floor($*le),this.setViewport(0,0,O,$)},this.setEffects=function(O){if(u===an){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let $=0;$<O.length;$++)if(O[$].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(ne)},this.getViewport=function(O){return O.copy(Pe)},this.setViewport=function(O,$,le,ae){O.isVector4?Pe.set(O.x,O.y,O.z,O.w):Pe.set(O,$,le,ae),ke.viewport(ne.copy(Pe).multiplyScalar(Bn()).round())},this.getScissor=function(O){return O.copy(nt)},this.setScissor=function(O,$,le,ae){O.isVector4?nt.set(O.x,O.y,O.z,O.w):nt.set(O,$,le,ae),ke.scissor(fe.copy(nt).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(O){ke.setScissorTest(yt=O)},this.setOpaqueSort=function(O){ye=O},this.setTransparentSort=function(O){je=O},this.getClearColor=function(O){return O.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(O=!0,$=!0,le=!0){let ae=0;if(O){let se=!1;if(Z!==null){let Be=Z.texture.format;se=d.has(Be)}if(se){let Be=Z.texture.type,We=f.has(Be),ze=q.getClearColor(),Fe=q.getClearAlpha(),Ye=ze.r,st=ze.g,Mt=ze.b;We?(A[0]=Ye,A[1]=st,A[2]=Mt,A[3]=Fe,ee.clearBufferuiv(ee.COLOR,0,A)):(I[0]=Ye,I[1]=st,I[2]=Mt,I[3]=Fe,ee.clearBufferiv(ee.COLOR,0,I))}else ae|=ee.COLOR_BUFFER_BIT}$&&(ae|=ee.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ae|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&ee.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),g=O},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),q.dispose(),Le.dispose(),pe.dispose(),ht.dispose(),et.dispose(),k.dispose(),we.dispose(),oe.dispose(),De.dispose(),Qe.dispose(),xe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",kr),Ce.removeEventListener("sessionend",Rs),hi.stop()};function tt(O){O.preventDefault(),ca("WebGLRenderer: Context Lost."),T=!0}function rt(){ca("WebGLRenderer: Context Restored."),T=!1;let O=Je.autoReset,$=Oe.enabled,le=Oe.autoUpdate,ae=Oe.needsUpdate,se=Oe.type;gt(),Je.autoReset=O,Oe.enabled=$,Oe.autoUpdate=le,Oe.needsUpdate=ae,Oe.type=se}function Ve(O){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function It(O){let $=O.target;$.removeEventListener("dispose",It),on($)}function on(O){Gn(O),et.remove(O)}function Gn(O){let $=et.get(O).programs;$!==void 0&&($.forEach(function(le){xe.releaseProgram(le)}),O.isShaderMaterial&&xe.releaseShaderCache(O))}this.renderBufferDirect=function(O,$,le,ae,se,Be){$===null&&($=Fn);let We=se.isMesh&&se.matrixWorld.determinantAffine()<0,ze=Wa(O,$,le,ae,se);ke.setMaterial(ae,We);let Fe=le.index,Ye=1;if(ae.wireframe===!0){if(Fe=oe.getWireframeAttribute(le),Fe===void 0)return;Ye=2}let st=le.drawRange,Mt=le.attributes.position,Ke=st.start*Ye,Ge=(st.start+st.count)*Ye;Be!==null&&(Ke=Math.max(Ke,Be.start*Ye),Ge=Math.min(Ge,(Be.start+Be.count)*Ye)),Fe!==null?(Ke=Math.max(Ke,0),Ge=Math.min(Ge,Fe.count)):Mt!=null&&(Ke=Math.max(Ke,0),Ge=Math.min(Ge,Mt.count));let Ut=Ge-Ke;if(Ut<0||Ut===1/0)return;De.setup(se,ae,ze,le,Fe);let Ft,Ot=ue;if(Fe!==null&&(Ft=U.get(Fe),Ot=Ue,Ot.setIndex(Ft)),se.isMesh)ae.wireframe===!0?(ke.setLineWidth(ae.wireframeLinewidth*Bn()),Ot.setMode(ee.LINES)):Ot.setMode(ee.TRIANGLES);else if(se.isLine){let Qt=ae.linewidth;Qt===void 0&&(Qt=1),ke.setLineWidth(Qt*Bn()),se.isLineSegments?Ot.setMode(ee.LINES):se.isLineLoop?Ot.setMode(ee.LINE_LOOP):Ot.setMode(ee.LINE_STRIP)}else se.isPoints?Ot.setMode(ee.POINTS):se.isSprite&&Ot.setMode(ee.TRIANGLES);if(se.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Qt=se._multiDrawStarts,$e=se._multiDrawCounts,ln=se._multiDrawCount,Pt=Fe?U.get(Fe).bytesPerElement:1,Fi=et.get(ae).currentProgram.getUniforms();for(let _n=0;_n<ln;_n++)Fi.setValue(ee,"_gl_DrawID",_n),Ot.render(Qt[_n]/Pt,$e[_n])}else if(se.isInstancedMesh)Ot.renderInstances(Ke,Ut,se.count);else if(le.isInstancedBufferGeometry){let Qt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,$e=Math.min(le.instanceCount,Qt);Ot.renderInstances(Ke,Ut,$e)}else Ot.render(Ke,Ut)};function zr(O,$,le,ae){g!==null&&O.isNodeMaterial&&g.setObject(ae,O),Xt===!0&&ge.setState(O,le,!1),O.transparent===!0&&O.side===gn&&O.forceSinglePass===!1?(O.side=Ln,O.needsUpdate=!0,ui(O,$,ae),O.side=ws,O.needsUpdate=!0,ui(O,$,ae),O.side=gn):ui(O,$,ae)}this.compile=function(O,$,le=null){le===null&&(le=O),g!==null&&g.renderStart(O,$,le),R=pe.get(le),R.init($),w.push(R),le.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(R.pushLight(se),se.castShadow&&R.pushShadow(se))}),O!==le&&O.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(R.pushLight(se),se.castShadow&&R.pushShadow(se))}),R.setupLights(),g!==null&&g.updateLights(R.state.lightsArray),dn=this.localClippingEnabled,Xt=ge.init(this.clippingPlanes,dn),Xt===!0&&ge.setGlobalState(this.clippingPlanes,$),g!==null&&Oe.render(R.state.shadowsArray,le,$);let ae=new Set;return O.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Be=se.material;if(Be)if(Array.isArray(Be))for(let We=0;We<Be.length;We++){let ze=Be[We];zr(ze,le,$,se),ae.add(ze)}else zr(Be,le,$,se),ae.add(Be)}),R=w.pop(),g!==null&&g.renderEnd(),ae},this.compileAsync=function(O,$,le=null){let ae=this.compile(O,$,le);return new Promise(se=>{function Be(){if(ae.forEach(function(We){let Fe=et.get(We).currentProgram;(Fe===void 0||Fe.isReady())&&ae.delete(We)}),ae.size===0){se(O);return}setTimeout(Be,10)}Yt.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let $s=null;function Ha(O){$s&&$s(O)}function kr(){hi.stop()}function Rs(){hi.start()}let hi=new wd;hi.setAnimationLoop(Ha),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(O){$s=O,Ce.setAnimationLoop(O),O===null?hi.stop():hi.start()},Ce.addEventListener("sessionstart",kr),Ce.addEventListener("sessionend",Rs),this.render=function(O,$){if($!==void 0&&$.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;g!==null&&g.renderStart(O,$);let le=Ce.enabled===!0&&Ce.isPresenting===!0,ae=D!==null&&(Z===null||le)&&D.begin(b,Z);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera($),$=Ce.getCamera()),O.isScene===!0&&O.onBeforeRender(b,O,$,Z),R=pe.get(O,w.length),R.init($),R.state.textureUnits=ht.getTextureUnits(),w.push(R),vt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?qt.setFromArrayCamera($):pt.setFromProjectionMatrix(vt,ni,$.reversedDepth),dn=this.localClippingEnabled,Xt=ge.init(this.clippingPlanes,dn),E=Le.get(O,p.length),E.init(),p.push(E),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let We=b.xr.getDepthSensingMesh();We!==null&&Zs(We,$,-1/0,b.sortObjects)}Zs(O,$,0,b.sortObjects),E.finish(),g!==null&&g.updateLights(R.state.lightsArray),b.sortObjects===!0&&E.sort(ye,je),On=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,On&&q.addToRenderList(E,O),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&ge.beginShadows();let se=R.state.shadowsArray;if(Oe.render(se,O,$),Xt===!0&&ge.endShadows(),(ae&&D.hasRenderPass())===!1){let We=E.opaque,ze=E.transmissive;if(R.setupLights(),$.isArrayCamera){let Fe=$.cameras;if(ze.length>0)for(let Ye=0,st=Fe.length;Ye<st;Ye++){let Mt=Fe[Ye];Js(We,ze,O,Mt)}On&&q.render(O);for(let Ye=0,st=Fe.length;Ye<st;Ye++){let Mt=Fe[Ye];Vr(E,O,Mt,Mt.viewport)}}else ze.length>0&&Js(We,ze,O,$),On&&q.render(O),Vr(E,O,$)}Z!==null&&W===0&&(ht.updateMultisampleRenderTarget(Z),ht.updateRenderTargetMipmap(Z)),ae&&D.end(b),O.isScene===!0&&O.onAfterRender(b,O,$),De.resetDefaultState(),X=-1,J=null,w.pop(),w.length>0?(R=w[w.length-1],ht.setTextureUnits(R.state.textureUnits),Xt===!0&&ge.setGlobalState(b.clippingPlanes,R.state.camera)):R=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,g!==null&&g.renderEnd()};function Zs(O,$,le,ae){if(O.visible===!1)return;if(O.layers.test($.layers)){if(O.isGroup)le=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update($);else if(O.isLight)R.pushLight(O),O.castShadow&&R.pushShadow(O);else if(O.isSprite){let We=$.isArrayCamera?qt:pt;if(!O.frustumCulled||O.intersectsFrustum(We)){ae&&un.setFromMatrixPosition(O.matrixWorld).applyMatrix4(vt);let ze=we.update(O),Fe=O.material;Fe.visible&&E.push(O,ze,Fe,le,un.z,null,$)}}else if(O.isMesh||O.isLine||O.isPoints){let We=$.isArrayCamera?qt:pt;if(!O.frustumCulled||O.intersectsFrustum(We)){let ze=we.update(O),Fe=O.material;if(ae&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),un.copy(O.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),un.copy(ze.boundingSphere.center)),un.applyMatrix4(O.matrixWorld).applyMatrix4(vt)),Array.isArray(Fe)){let Ye=ze.groups;for(let st=0,Mt=Ye.length;st<Mt;st++){let Ke=Ye[st],Ge=Fe[Ke.materialIndex];Ge&&Ge.visible&&E.push(O,ze,Ge,le,un.z,Ke,$)}}else Fe.visible&&E.push(O,ze,Fe,le,un.z,null,$)}}}let Be=O.children;for(let We=0,ze=Be.length;We<ze;We++)Zs(Be[We],$,le,ae)}function Vr(O,$,le,ae){let{opaque:se,transmissive:Be,transparent:We}=O;R.setupLightsView(le),Xt===!0&&ge.setGlobalState(b.clippingPlanes,le),ae&&ke.viewport(ne.copy(ae)),se.length>0&&es(se,$,le),Be.length>0&&es(Be,$,le),We.length>0&&es(We,$,le),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Js(O,$,le,ae){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ae.id]===void 0){let Ke=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ae.id]=new hn(1,1,{generateMipmaps:!0,type:Ke?yi:an,minFilter:ri,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Be=R.state.transmissionRenderTarget[ae.id],We=ae.viewport||ne;Be.setSize(We.z*b.transmissionResolutionScale,We.w*b.transmissionResolutionScale);let ze=b.getRenderTarget(),Fe=b.getActiveCubeFace(),Ye=b.getActiveMipmapLevel();b.setRenderTarget(Be),b.getClearColor(K),ce=b.getClearAlpha(),ce<1&&b.setClearColor(16777215,.5),b.clear(),On&&q.render(le);let st=b.toneMapping;b.toneMapping=Li;let Mt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),R.setupLightsView(ae),Xt===!0&&ge.setGlobalState(b.clippingPlanes,ae),es(O,le,ae),ht.updateMultisampleRenderTarget(Be),ht.updateRenderTargetMipmap(Be),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ge=0,Ut=$.length;Ge<Ut;Ge++){let Ft=$[Ge],{object:Ot,geometry:Qt,material:$e,group:ln}=Ft;if($e.side===gn&&Ot.layers.test(ae.layers)){let Pt=$e.side;$e.side=Ln,$e.needsUpdate=!0,Gr(Ot,le,ae,Qt,$e,ln),$e.side=Pt,$e.needsUpdate=!0,Ke=!0}}Ke===!0&&(ht.updateMultisampleRenderTarget(Be),ht.updateRenderTargetMipmap(Be))}b.setRenderTarget(ze,Fe,Ye),b.setClearColor(K,ce),Mt!==void 0&&(ae.viewport=Mt),b.toneMapping=st}function es(O,$,le){let ae=$.isScene===!0?$.overrideMaterial:null;for(let se=0,Be=O.length;se<Be;se++){let We=O[se],{object:ze,geometry:Fe,group:Ye}=We,st=We.material;st.allowOverride===!0&&ae!==null&&(st=ae),ze.layers.test(le.layers)&&Gr(ze,$,le,Fe,st,Ye)}}function Gr(O,$,le,ae,se,Be){g!==null&&se.isNodeMaterial&&g.setObject(O,se),O.onBeforeRender(b,$,le,ae,se,Be),O.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),se.onBeforeRender(b,$,le,ae,O,Be),se.transparent===!0&&se.side===gn&&se.forceSinglePass===!1?(se.side=Ln,se.needsUpdate=!0,b.renderBufferDirect(le,$,ae,se,O,Be),se.side=ws,se.needsUpdate=!0,b.renderBufferDirect(le,$,ae,se,O,Be),se.side=gn):b.renderBufferDirect(le,$,ae,se,O,Be),O.onAfterRender(b,$,le,ae,se,Be)}function Hr(O){let $=0;for(let le of O)le.texture!==null&&$++;return $}function ui(O,$,le){$.isScene!==!0&&($=Fn);let ae=et.get(O),se=R.state.lights,Be=R.state.shadowsArray,We=se.state.version,ze=xe.getParameters(O,se.state,Be,$,le,R.state.lightProbeGridArray),Fe=xe.getProgramCacheKey(ze),Ye=ae.programs;ae.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?$.environment:null,ae.fog=$.fog;let st=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ae.envMap=k.get(O.envMap||ae.environment,st),ae.envMapRotation=ae.environment!==null&&O.envMap===null?$.environmentRotation:O.envMapRotation,Ye===void 0&&(O.addEventListener("dispose",It),Ye=new Map,ae.programs=Ye,ae.programVariants=new Map);let Mt=Ye.get(Fe);if(Mt!==void 0){if(ae.currentProgram===Mt&&ae.lightsStateVersion===We)return Wr(O,ze),Mt}else ze.uniforms=xe.getUniforms(O),g!==null&&O.isNodeMaterial&&g.build(O,le,ze),O.onBeforeCompile(ze,b),Mt=xe.acquireProgram(ze,Fe),Ye.set(Fe,Mt),ae.uniforms=ze.uniforms;let Ke=ae.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ke.clippingPlanes=ge.uniform),Wr(O,ze),ae.needsLights=qa(O),ae.lightsStateVersion=We,ae.needsLights&&(Ke.ambientLightColor.value=se.state.ambient,Ke.lightProbe.value=se.state.probe,Ke.sunLights.value=se.state.sun,Ke.sunLightShadows.value=se.state.sunShadow,Ke.directionalLights.value=se.state.directional,Ke.directionalLightShadows.value=se.state.directionalShadow,Ke.spotLights.value=se.state.spot,Ke.spotLightShadows.value=se.state.spotShadow,Ke.rectAreaLights.value=se.state.rectArea,Ke.ltc_1.value=se.state.rectAreaLTC1,Ke.ltc_2.value=se.state.rectAreaLTC2,Ke.pointLights.value=se.state.point,Ke.pointLightShadows.value=se.state.pointShadow,Ke.hemisphereLights.value=se.state.hemi,Ke.sunShadowMatrix.value=se.state.sunShadowMatrix,Ke.sunShadowCascade.value=se.state.sunShadowCascade,Ke.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ke.spotLightMatrix.value=se.state.spotLightMatrix,Ke.spotLightMap.value=se.state.spotLightMap,Ke.pointShadowMatrix.value=se.state.pointShadowMatrix),ae.numLightProbeGrids=Hr(R.state.lightProbeGridArray),ae.currentProgram=Mt,ae.uniformsList=null,Mt}function Sc(O,$,le,ae,se){let Be=et.get(O),We=Be.currentProgram.id+","+ae+","+se,ze=Be.programVariants.get(We);return ze===void 0?(ze=ui(O,$,le),Be.programVariants.set(We,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=ae,Be.toneMapping=se),ze}function ts(O){if(O.uniformsList===null){let $=O.currentProgram.getUniforms();O.uniformsList=Nr.seqWithValue($.seq,O.uniforms)}return O.uniformsList}function Wr(O,$){let le=et.get(O);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function Wa(O,$,le,ae,se){$.isScene!==!0&&($=Fn),ht.resetTextureUnits();let Be=$.fog,We=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?$.environment:null,ze=Z===null?b.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Et.workingColorSpace,Fe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ye=k.get(ae.envMap||We,Fe),st=ae.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Mt=!!le.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ke=!!le.morphAttributes.position,Ge=!!le.morphAttributes.normal,Ut=!!le.morphAttributes.color,Ft=Li;ae.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ft=b.toneMapping);let Ot=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Qt=Ot!==void 0?Ot.length:0,$e=et.get(ae),ln=R.state.lights;if(Xt===!0&&(dn===!0||O!==J)){let kt=O===J&&ae.id===X;ge.setState(ae,O,kt)}let Pt=!1,Fi=!1;ae.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==ln.state.version||se.isBatchedMesh&&$e.batching===!1||!se.isBatchedMesh&&$e.batching===!0||se.isBatchedMesh&&$e.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&$e.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&$e.instancing===!1||!se.isInstancedMesh&&$e.instancing===!0||se.isSkinnedMesh&&$e.skinning===!1||!se.isSkinnedMesh&&$e.skinning===!0||se.isInstancedMesh&&$e.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&$e.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&$e.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&$e.instancingMorph===!1&&se.morphTexture!==null||$e.envMap!==Ye||ae.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ge.numPlanes||$e.numIntersection!==ge.numIntersection)||$e.vertexAlphas!==st||$e.vertexTangents!==Mt||$e.morphTargets!==Ke||$e.morphNormals!==Ge||$e.morphColors!==Ut||$e.morphTargetsCount!==Qt||$e.numLightProbeGrids!==Hr(R.state.lightProbeGridArray)?Pt=!0:($e.outputColorSpace!==ze||$e.toneMapping!==Ft)&&(Fi=!0):(Pt=!0,$e.__version=ae.version);let _n=$e.currentProgram;(Pt===!0||Fi===!0)&&(_n=Fi===!0?Sc(ae,$,se,ze,Ft):ui(ae,$,se),g&&ae.isNodeMaterial&&g.onUpdateProgram(ae,_n,$e));let ei=!1,Si=!1,bi=!1,At=_n.getUniforms(),pn=$e.uniforms;if(ke.useProgram(_n.program)&&(ei=!0,Si=!0,bi=!0),ae.id!==X&&(X=ae.id,Si=!0),ei||J!==O){ke.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),At.setValue(ee,"projectionMatrix",O.projectionMatrix),At.setValue(ee,"viewMatrix",O.matrixWorldInverse);let cn=At.map.cameraPosition;cn!==void 0&&cn.setValue(ee,Un.setFromMatrixPosition(O.matrixWorld)),Ht.logarithmicDepthBuffer&&At.setValue(ee,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&At.setValue(ee,"isOrthographic",O.isOrthographicCamera===!0),J!==O&&(J=O,Si=!0,bi=!0)}if($e.needsLights&&(ln.state.sunShadowMap.length>0&&At.setValue(ee,"sunShadowMap",ln.state.sunShadowMap,ht),ln.state.directionalShadowMap.length>0&&At.setValue(ee,"directionalShadowMap",ln.state.directionalShadowMap,ht),ln.state.spotShadowMap.length>0&&At.setValue(ee,"spotShadowMap",ln.state.spotShadowMap,ht),ln.state.pointShadowMap.length>0&&At.setValue(ee,"pointShadowMap",ln.state.pointShadowMap,ht)),se.isSkinnedMesh){At.setOptional(ee,se,"bindMatrix"),At.setOptional(ee,se,"bindMatrixInverse");let kt=se.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),At.setValue(ee,"boneTexture",kt.boneTexture,ht))}se.isBatchedMesh&&(At.setOptional(ee,se,"batchingTexture"),At.setValue(ee,"batchingTexture",se._matricesTexture,ht),At.setOptional(ee,se,"batchingIdTexture"),At.setValue(ee,"batchingIdTexture",se._indirectTexture,ht),At.setOptional(ee,se,"batchingColorTexture"),se._colorsTexture!==null&&At.setValue(ee,"batchingColorTexture",se._colorsTexture,ht));let Cn=le.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ve.update(se,le,_n),(Si||$e.receiveShadow!==se.receiveShadow)&&($e.receiveShadow=se.receiveShadow,At.setValue(ee,"receiveShadow",se.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&$.environment!==null&&(pn.envMapIntensity.value=$.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=a_()),Si){if(At.setValue(ee,"toneMappingExposure",b.toneMappingExposure),$e.needsLights&&qr(pn,bi),Be&&ae.fog===!0&&Re.refreshFogUniforms(pn,Be),Re.refreshMaterialUniforms(pn,ae,be,Ae,R.state.transmissionRenderTarget[O.id]),$e.needsLights&&$e.numLightProbeGrids>0){let kt=P,cn=0;for(let zn of R.state.lightProbeGridArray)zn.texture!==null&&(kt.textures[cn]=zn.texture,kt.min[cn]=zn.boundingBox.min,kt.max[cn]=zn.boundingBox.max,kt.resolution[cn]=zn.resolution,cn++);for(let zn in kt)kt[zn].length=cn;pn.probesSH.value=kt.textures,pn.probesMin.value=kt.min,pn.probesMax.value=kt.max,pn.probesResolution.value=kt.resolution}Nr.upload(ee,ts($e),pn,ht)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Nr.upload(ee,ts($e),pn,ht),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&At.setValue(ee,"center",se.center),At.setValue(ee,"modelViewMatrix",se.modelViewMatrix),At.setValue(ee,"normalMatrix",se.normalMatrix),At.setValue(ee,"modelMatrix",se.matrixWorld),ae.uniformsGroups!==void 0){let kt=ae.uniformsGroups;for(let cn=0,zn=kt.length;cn<zn;cn++){let Xr=kt[cn];Qe.update(Xr,_n),Qe.bind(Xr,_n)}}return _n}function qr(O,$){O.ambientLightColor.needsUpdate=$,O.lightProbe.needsUpdate=$,O.sunLights.needsUpdate=$,O.sunLightShadows.needsUpdate=$,O.directionalLights.needsUpdate=$,O.directionalLightShadows.needsUpdate=$,O.pointLights.needsUpdate=$,O.pointLightShadows.needsUpdate=$,O.spotLights.needsUpdate=$,O.spotLightShadows.needsUpdate=$,O.rectAreaLights.needsUpdate=$,O.hemisphereLights.needsUpdate=$}function qa(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(O,$,le){let ae=et.get(O);ae.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),et.get(O.texture).__webglTexture=$,et.get(O.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:le,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,$){let le=et.get(O);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(O,$=0,le=0){Z=O,z=$,W=le;let ae=null,se=!1,Be=!1;if(O){let ze=et.get(O);if(ze.__useDefaultFramebuffer!==void 0){ke.bindFramebuffer(ee.FRAMEBUFFER,ze.__webglFramebuffer),ne.copy(O.viewport),fe.copy(O.scissor),j=O.scissorTest,ke.viewport(ne),ke.scissor(fe),ke.setScissorTest(j),X=-1;return}else if(ze.__webglFramebuffer===void 0)ht.setupRenderTarget(O);else if(ze.__hasExternalTextures)ht.rebindTextures(O,et.get(O.texture).__webglTexture,et.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let st=O.depthTexture;if(ze.__boundDepthTexture!==st){if(st!==null&&et.has(st)&&(O.width!==st.image.width||O.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(O)}}let Fe=O.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Be=!0);let Ye=et.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ye[$])?ae=Ye[$][le]:ae=Ye[$],se=!0):O.samples>0&&ht.useMultisampledRTT(O)===!1?ae=et.get(O).__webglMultisampledFramebuffer:Array.isArray(Ye)?ae=Ye[le]:ae=Ye,ne.copy(O.viewport),fe.copy(O.scissor),j=O.scissorTest}else ne.copy(Pe).multiplyScalar(be).floor(),fe.copy(nt).multiplyScalar(be).floor(),j=yt;if(le!==0&&(ae=M),ke.bindFramebuffer(ee.FRAMEBUFFER,ae)&&ke.drawBuffers(O,ae),ke.viewport(ne),ke.scissor(fe),ke.setScissorTest(j),se){let ze=et.get(O.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,le)}else if(Be){let ze=$;for(let Fe=0;Fe<O.textures.length;Fe++){let Ye=et.get(O.textures[Fe]);ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0+Fe,Ye.__webglTexture,le,ze)}}else if(O!==null&&le!==0){let ze=et.get(O.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_2D,ze.__webglTexture,le)}X=-1};function Qs(O){let $=et.get(O);return($.__readFormat!==O.format||$.__readType!==O.type)&&($.__readFormat=O.format,$.__readType=O.type,$.__formatReadable=Ht.textureFormatReadable(O.format),$.__typeReadable=Ht.textureTypeReadable(O.type)),$}this.readRenderTargetPixels=function(O,$,le,ae,se,Be,We,ze=0){if(!(O&&O.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=et.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){ke.bindFramebuffer(ee.FRAMEBUFFER,Fe);try{let Ye=O.textures[ze],st=Ye.format,Mt=Ye.type;O.textures.length>1&&ee.readBuffer(ee.COLOR_ATTACHMENT0+ze);let Ke=Qs(Ye);if(Ke.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=O.width-ae&&le>=0&&le<=O.height-se&&ee.readPixels($,le,ae,se,Ie.convert(st),Ie.convert(Mt),Be)}finally{let Ye=Z!==null?et.get(Z).__webglFramebuffer:null;ke.bindFramebuffer(ee.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(O,$,le,ae,se,Be,We,ze=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=et.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if($>=0&&$<=O.width-ae&&le>=0&&le<=O.height-se){ke.bindFramebuffer(ee.FRAMEBUFFER,Fe);let Ye=O.textures[ze],st=Ye.format,Mt=Ye.type;O.textures.length>1&&ee.readBuffer(ee.COLOR_ATTACHMENT0+ze);let Ke=Qs(Ye);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=ee.createBuffer();ee.bindBuffer(ee.PIXEL_PACK_BUFFER,Ge),ee.bufferData(ee.PIXEL_PACK_BUFFER,Be.byteLength,ee.STREAM_READ),ee.readPixels($,le,ae,se,Ie.convert(st),Ie.convert(Mt),0),ee.bindBuffer(ee.PIXEL_PACK_BUFFER,null);let Ut=Z!==null?et.get(Z).__webglFramebuffer:null;ke.bindFramebuffer(ee.FRAMEBUFFER,Ut);let Ft=ee.fenceSync(ee.SYNC_GPU_COMMANDS_COMPLETE,0);return ee.flush(),await Kf(ee,Ft,4),ee.bindBuffer(ee.PIXEL_PACK_BUFFER,Ge),ee.getBufferSubData(ee.PIXEL_PACK_BUFFER,0,Be),ee.bindBuffer(ee.PIXEL_PACK_BUFFER,null),ee.deleteBuffer(Ge),ee.deleteSync(Ft),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,$=null,le=0){let ae=Math.pow(2,-le),se=Math.floor(O.image.width*ae),Be=Math.floor(O.image.height*ae),We=$!==null?$.x:0,ze=$!==null?$.y:0;ht.setTexture2D(O,0),ee.copyTexSubImage2D(ee.TEXTURE_2D,le,0,0,We,ze,se,Be),ke.unbindTexture()},this.copyTextureToTexture=function(O,$,le=null,ae=null,se=0,Be=0){let We,ze,Fe,Ye,st,Mt,Ke,Ge,Ut,Ft=O.isCompressedTexture?O.mipmaps[Be]:O.image;if(le!==null)We=le.max.x-le.min.x,ze=le.max.y-le.min.y,Fe=le.isBox3?le.max.z-le.min.z:1,Ye=le.min.x,st=le.min.y,Mt=le.isBox3?le.min.z:0;else{let At=Math.pow(2,-se);We=Math.floor(Ft.width*At),ze=Math.floor(Ft.height*At),O.isDataArrayTexture?Fe=Ft.depth:O.isData3DTexture?Fe=Math.floor(Ft.depth*At):Fe=1,Ye=0,st=0,Mt=0}ae!==null?(Ke=ae.x,Ge=ae.y,Ut=ae.z):(Ke=0,Ge=0,Ut=0);let Ot=Ie.convert($.format),Qt=Ie.convert($.type),$e;$.isData3DTexture?(ht.setTexture3D($,0),$e=ee.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ht.setTexture2DArray($,0),$e=ee.TEXTURE_2D_ARRAY):(ht.setTexture2D($,0),$e=ee.TEXTURE_2D),ke.activeTexture(ee.TEXTURE0),ke.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,$.flipY),ke.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),ke.pixelStorei(ee.UNPACK_ALIGNMENT,$.unpackAlignment);let ln=ke.getParameter(ee.UNPACK_ROW_LENGTH),Pt=ke.getParameter(ee.UNPACK_IMAGE_HEIGHT),Fi=ke.getParameter(ee.UNPACK_SKIP_PIXELS),_n=ke.getParameter(ee.UNPACK_SKIP_ROWS),ei=ke.getParameter(ee.UNPACK_SKIP_IMAGES);ke.pixelStorei(ee.UNPACK_ROW_LENGTH,Ft.width),ke.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,Ft.height),ke.pixelStorei(ee.UNPACK_SKIP_PIXELS,Ye),ke.pixelStorei(ee.UNPACK_SKIP_ROWS,st),ke.pixelStorei(ee.UNPACK_SKIP_IMAGES,Mt);let Si=O.isDataArrayTexture||O.isData3DTexture,bi=$.isDataArrayTexture||$.isData3DTexture;if(O.isDepthTexture){let At=et.get(O),pn=et.get($),Cn=et.get(At.__renderTarget),kt=et.get(pn.__renderTarget);ke.bindFramebuffer(ee.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ke.bindFramebuffer(ee.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let cn=0;cn<Fe;cn++)Si&&(ee.framebufferTextureLayer(ee.READ_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,et.get(O).__webglTexture,se,Mt+cn),ee.framebufferTextureLayer(ee.DRAW_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,et.get($).__webglTexture,Be,Ut+cn)),ee.blitFramebuffer(Ye,st,Ye+We,st+ze,Ke,Ge,Ke+We,Ge+ze,ee.DEPTH_BUFFER_BIT,ee.NEAREST);ke.bindFramebuffer(ee.READ_FRAMEBUFFER,null),ke.bindFramebuffer(ee.DRAW_FRAMEBUFFER,null)}else if(se!==0||O.isRenderTargetTexture||et.has(O)){let At=et.get(O),pn=et.get($);ke.bindFramebuffer(ee.READ_FRAMEBUFFER,S),ke.bindFramebuffer(ee.DRAW_FRAMEBUFFER,N);for(let Cn=0;Cn<Fe;Cn++)Si?ee.framebufferTextureLayer(ee.READ_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,At.__webglTexture,se,Mt+Cn):ee.framebufferTexture2D(ee.READ_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_2D,At.__webglTexture,se),bi?ee.framebufferTextureLayer(ee.DRAW_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,pn.__webglTexture,Be,Ut+Cn):ee.framebufferTexture2D(ee.DRAW_FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_2D,pn.__webglTexture,Be),se!==0?ee.blitFramebuffer(Ye,st,Ye+We,st+ze,Ke,Ge,Ke+We,Ge+ze,ee.COLOR_BUFFER_BIT,ee.NEAREST):bi?ee.copyTexSubImage3D($e,Be,Ke,Ge,Ut+Cn,Ye,st,We,ze):ee.copyTexSubImage2D($e,Be,Ke,Ge,Ye,st,We,ze);ke.bindFramebuffer(ee.READ_FRAMEBUFFER,null),ke.bindFramebuffer(ee.DRAW_FRAMEBUFFER,null)}else bi?O.isDataTexture||O.isData3DTexture?ee.texSubImage3D($e,Be,Ke,Ge,Ut,We,ze,Fe,Ot,Qt,Ft.data):$.isCompressedArrayTexture?ee.compressedTexSubImage3D($e,Be,Ke,Ge,Ut,We,ze,Fe,Ot,Ft.data):ee.texSubImage3D($e,Be,Ke,Ge,Ut,We,ze,Fe,Ot,Qt,Ft):O.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,Be,Ke,Ge,We,ze,Ot,Qt,Ft.data):O.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,Be,Ke,Ge,Ft.width,Ft.height,Ot,Ft.data):ee.texSubImage2D(ee.TEXTURE_2D,Be,Ke,Ge,We,ze,Ot,Qt,Ft);ke.pixelStorei(ee.UNPACK_ROW_LENGTH,ln),ke.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,Pt),ke.pixelStorei(ee.UNPACK_SKIP_PIXELS,Fi),ke.pixelStorei(ee.UNPACK_SKIP_ROWS,_n),ke.pixelStorei(ee.UNPACK_SKIP_IMAGES,ei),Be===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&ee.generateMipmap($e),ke.unbindTexture()},this.initRenderTarget=function(O){et.get(O).__webglFramebuffer===void 0&&ht.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ht.setTextureCube(O,0):O.isData3DTexture?ht.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ht.setTexture2DArray(O,0):ht.setTexture2D(O,0),ke.unbindTexture()},this.resetState=function(){z=0,W=0,Z=null,ke.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var su=`precision highp float;in vec2 vU;out vec4 o;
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
}`,lc=`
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
}`;var Fa=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];var Bt=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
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
vec3 paper(vec2 p){float a=.5+.27*sin(p.x*.041+1.7*sin(p.y*.029))+.23*sin(p.y*.063+1.9*sin(p.x*.023));return mix(vec3(.63,.409,.213),vec3(.91,.70,.41),a)*mix(vec3(1.),vec3(.16,.20,.32),uMix);}
/* Mineral blue wash. The chart preserves the same shore as the living sea. */
vec3 wash(vec2 p,float n){return mix(vec3(.184,.349,.385),paper(p)*vec3(.36,.79,1.14)/mix(vec3(1.),vec3(.16,.20,.32),uMix),.44)*(1.+.22*n)*mix(vec3(1.),vec3(.12,.19,.30),uMix);}
/* a thing that stands on the old map: ink, with a breath of its own colour */
vec3 veil(vec3 c,vec2 p,float k){float m=out1(p)*k;if(m<=0.)return c;float g=dot(c,vec3(.3,.55,.15))/mix(1.,.40,uMix);vec3 w=paper(p);return mix(c,mix(INK*mix(1.,.5,uMix),w*1.16,smoothstep(.02,.58,g))*mix(vec3(1.),c/max(dot(c,vec3(.3,.55,.15)),.02),.26),m);}
vec3 rim(vec3 c,vec2 p,float px){
 if(uReal<=0.)return c;
 float s=realm(p),w=max(.23,px*1.12),day=mix(1.,.64,uMix);
 if(abs(s)>11.*w+4.)return c;
 // A warm bevel on the inside, blue-black key line outside. A second,
 // thinner rule recedes with the expanding frontier when a town joins.
 float line=1.-smoothstep(.46,1.16,abs(s)/w);
 float key=1.-smoothstep(1.1,2.1,abs(s+.32*w)/w);
 float inset=1.-smoothstep(.22,.96,abs(s+3.*w)/w);
 float strength=uReal;
 if(uRealK<1.)strength*=smoothstep(.5,1.4,length(vec2(realm(p+vec2(1.,0.))-realm(p-vec2(1.,0.)),realm(p+vec2(0.,1.))-realm(p-vec2(0.,1.)))));
 vec3 gold=mix(vec3(1.8,.77,.09),vec3(2.5,1.8,.56),smoothstep(-.8,.55,s/w))*day;
 float glow=exp(-abs(s)/(2.2+w))*smoothstep(-2.*w,0.,s);
 c=mix(c,c*vec3(1.10,1.01,.92)+vec3(.31,.14,.026)*day,glow*strength);
 c=mix(c,vec3(.017,.041,.046)*day,max(key*.82,inset*.44)*strength);
 return mix(c,gold,line*strength);
}
/* seen from afar a town is drawn larger, and a little further from the sea: its things move away from its middle, first in step with the houses, then less and less. gives the place, and the size of the houses */
#ifdef TOWNS
uniform float uFar;uniform vec4 uTown[13],uBox;uniform vec3 uSwell[13];uniform sampler2D uHigh;
vec3 swell(vec2 p,int t){if(t>12||uFar<=0.)return vec3(p,1.);vec4 T=uTown[t];vec3 W=uSwell[t];vec2 d=p-T.xy;float l=max(length(d),1e-4),r=max(1.,T.z-1.5),g=uFar*W.z,k=l<r?1.:exp(-(l-r)/(1.5*r)),m=l<r?l*(1.+g):l+g*r*k;return vec3(T.xy+W.xy*uFar*k+d*(m/l),1.+g*(1.-smoothstep(r*1.05,r*1.3,l)));}
/* what came from land and would now stand in the sea (or the other way round) is left out; the rest stands on the ground of its new place. gives the change of height, and 0 or 1 */
vec2 land2(vec2 p){vec2 u=(p-uBox.xy)/(uBox.zw-uBox.xy);return texture(uHigh,vec2(u.x,1.-u.y)).rg;}
vec2 lift(vec2 a,vec2 b,int t){if(t>12||uFar<=0.)return vec2(0.,1.);vec2 A=land2(a),B=land2(b);float x=step(.5,A.r),y=step(.5,B.r);return vec2(x*y*(B.g-A.g)*8.,mix(1.,1.-abs(x-y),smoothstep(.15,.5,uFar)));}
#endif
vec3 octn(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return normalize(n);}
`,cc=`#define TOWNS
${Bt}
uniform float uStill;
in vec3 position;in vec2 aN;in float aC,aK,aS;in vec2 aU;in vec4 iP,iR,iA,iB;uniform mat4 uVP;uniform sampler2D uPal;uniform float uLight[14];
out vec3 vP,vN,vC;out vec2 vU;out float vS;flat out float vK,vL,vH,vG,vM;out vec3 vQ;
float ease(float x){x=clamp(x,0.,1.);float s=1.-x;return 1.-s*s*s*(1.-2.2*x*1.0);}
void main(){
 vec3 p=position*8.,n=octn(aN);float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):ease((uT-iR.z)*1.35);
 vG=iR.w<0.&&uT<iR.z?1.:0.;if(vG>.5)g=ease((uT+iR.w+2.)*1.8);      /* planned, not built yet */
 if(uStill>.5&&vG>.5)g=1.;      /* a stopped clock cannot animate a ghost in */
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
}`,Ud=`${Bt}
${lc}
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
  if(detail>0.&&fine>0.){
   // A shadow under the lintel and the receding sides of the reveal.
   // Change the horizon in the glass with the camera, not the window ID.
   vec2 pane=d/vec2(ww,hh);
   float recess=smoothstep(.58,1.,max(abs(pane.x),pane.y));
   vec3 reflection=reflect(-V,N);
   float horizon=smoothstep(-.40,.17,reflection.z+pane.y*.18);
   vec3 tint=mix(vec3(.71,.81,.82),vec3(.94,1.10,1.19),horizon);
   C=mix(C,C*tint*(1.-.38*recess),m*fine*detail);
   float side=1.-smoothstep(.72,.93,abs(pane.x));
   float shadeTop=.84+.16*side;
   E*=mix(1.,shadeTop*(1.-.34*recess),fine*detail);
   // Small dark joint below a sill, bright face above.
   float lip=bar(d.y+hh+.055,.028,f.y)*bar(d.x,ww+.075,f.x);
   if(k!=4)C*=1.+lip*fine*detail*(d.y+hh+.055>0.?.21:-.31);
  }
 }else if(k==6||k==10){
  float t=vU.y>0.||vU.x>0.?vU.y:vQ.z*14.,px=fwidth(t);
  float grainX=(vQ.x+vQ.y)*9.7;
  float sharp=1.-smoothstep(.19,.62,max(px,fwidth(grainX)));
  vec2 tile=vec2(grainX+.5*mod(floor(t),2.)+vH*11.,t);
  float seam=min(abs(fract(tile.x)-.5),min(fract(t),1.-fract(t)));
  float seamShadow=1.-smoothstep(.015,.095,seam);
  float baked=.90+.20*hash(floor(tile+vec2(.5,0.)));
  C*=mix(1.,(.81+.36*smoothstep(.0,.78,fract(t)))*baked*(1.-.27*seamShadow),sharp);
 }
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
 /* Cyan blueprint with the original silhouette. Stripe frequency follows
    the model, with the drawing becoming a solid tint in the distance. */
 if(vG>.5){
  float band=1.-smoothstep(.26,.39,abs(fract((vQ.z+.33*vQ.x)*4.)-.5));
  float hatch=mix(.54,band,1.-smoothstep(.03,.13,length(dQ)));
  float rimLight=pow(1.-clamp(dot(N,V),0.,1.),2.);
  vec3 plan=mix(vec3(.026,.275,.49),vec3(.32,1.38,1.65),hatch*.73+.27*rimLight);
  c=mix(c,plan*mix(1.,.65,uMix),.70);
 }
 o=vec4(out3(haze(c,vP)),1.);
}`,Fd=`${Bt}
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
}`,Od=`${Bt}
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC,vRest;out float vL,vG;
void main(){
 vRest=uL.xyz+position*uL.w;vec4 q=vec4(vRest,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,ru=`${Bt}
${lc}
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
}`,Bd=ru,au="precision highp float;out vec4 o;void main(){o=vec4(1.);}",Oa=`${Bt}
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
 gl_Position=uVP*vec4(vP,1.);}`,ou=`${Bt}
${lc}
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
 c=mix(c,c*vec3(.49,.83,1.15),lake*.9);
 #endif
 /* Fine hachures follow the shaded relief of the original height mesh. */
 float cut=abs(fract((p.x+p.y*.66+.7*z)*.55)-.5);
 float hatch=(1.-smoothstep(.055,.078+px*.68,cut))*(1.-smoothstep(.32,.90,px));
 c*=1.-.33*hatch*smoothstep(.03,.31,dot(N.xy,vec2(.62,-.78)))*(1.-lake);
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
 // Let the cooler skylight collect in the valleys. Keep snow bright and
 // leave the coast walls and the engraved sheet in their own palettes.
 #if !defined(WALL) && !defined(QUIET)
 float ridge=smoothstep(.32,2.4,vP.z),slope=dot(normalize(vN).xy,uSun.xy);
 C*=mix(vec3(.85,.96,1.07),vec3(1.09,1.01,.92),clamp(.24+.58*ridge+slope,0.,1.))*(1.-.055*uYa.w);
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
}`,zd=`${Bt}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;vP.z+=uRs.y;gl_Position=uVP*vec4(vP,1.);}`,kd=`${Bt}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave,uOldT,uBase;uniform vec4 uBoxS;uniform vec4 uFrame;
uniform sampler2D uMirror;uniform mat4 uMirrorVP;uniform float uMirrorAmount;uniform vec3 uRight;
/* the drawings on the sea of the old map (old.js): middle, half size, which one (below zero: it looks the other way) */
const vec4 INKS[${Fa.length}]=vec4[${Fa.length}](${Fa.map(i=>`vec4(${i.map(e=>e.toFixed(1))})`)});
float drawn(vec2 q,float px){float a=0.;for(int i=0;i<${Fa.length};i++){vec4 k=INKS[i];vec2 u=(q-k.xy)/k.z;if(max(abs(u.x),abs(u.y))<1.)a=textureLod(uOldT,vec2((abs(k.w)-.5+.5*u.x*sign(k.w))/4.,.5-.5*u.y),max(0.,log2(px*180./k.z)-.35)).r;}return min(1.,a*1.3);}
/* Chart rules in map coordinates. The rhumb lines meet the actual compass
   rose, including when the player rotates the map. No screen-space drift. */
vec3 chart(vec3 c,vec2 q,float px,float d,float day,float n){
 vec2 p=q-INKS[0].xy;
 float r=length(p),aw=max(.07,px*.62);
 vec2 g=abs(fract(p/42.+.5)-.5)*42.;
 float grid=1.-smoothstep(.025,.025+aw,min(g.x,g.y));
 float ticks=(1.-smoothstep(.08,.08+aw,max(g.x,g.y)-1.12))*grid;
 // Fold into a half-octant, then draw both edges of it.
 vec2 j=abs(p);
 j=vec2(max(j.x,j.y),min(j.x,j.y));
 float edge=min(min(j.y,(j.x-j.y)*.707107),abs(dot(j,vec2(.382683,-.923880))));
 float spoke=(1.-smoothstep(.06,.06+aw,edge))*smoothstep(.82,1.,r/INKS[0].z)*(1.-smoothstep(65.,290.,r));
 float ring=1.-smoothstep(.08,.08+aw,abs(r-INKS[0].z*1.12));
 float level=smoothstep(.05,.46,px);
 float ink=max(max(grid*.18,ticks*.35),max(spoke*.31,ring*.54))*level*smoothstep(.65,4.,d);
 float shore=1.-smoothstep(.5,11.,d);
 c*=1.-.18*shore+.10*n;
 return mix(c,vec3(.010,.059,.074)*day,ink);
}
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
 vec3 c0=vec3(.108,.420,.379),c1=vec3(.024,.158,.237),c2=vec3(.012,.065,.150);vec3 C=k<.42?mix(c0,c1,k/.42):mix(c1,c2,(k-.42)/.58);C*=.94+(.5*w3.z+.16*w1.z)*mix(.35,1.,mid)+.35*nn;C=mix(C,vec3(dot(C,vec3(.2,.5,.3)))*vec3(.86,1.02,1.12),.34*uYa.w);
 /* Turquoise shallows, wind streaks and caustics which disappear gently
    before the wavelets become subpixel. Use the existing wave textures. */
 float shelf=(1.-smoothstep(.45,6.8,d))*(1.-.86*uYa.w);
 float lens=1.-smoothstep(.018,.11,abs(w1.z+.44*w2.z+.32*w3.z));
 C=mix(C,vec3(.062,.36,.33)*(.78+.36*nn+.27*lens*calm),shelf*.62);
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
  vec3 w=paper(q),a=mix(wash(q,nn),w*vec3(.76,1.03,1.18),nr*nr*.95);
  a=chart(a,q,px,d,day,nn);
  a=mix(a,INK*day,max(ln*nr*.51,drawn(q,px)*.88));c=mix(c,a,om);}
 c=mix(c,om>.5?INK*mix(1.,.45,uMix):vec3(1.)*mix(.95,.35,uMix),smoothstep(w,w*.6,abs(e))*.85);
 c=rim(c,q,px);
 o=vec4(out3(haze(c,vP)),1.);
}`,Vd=`${Bt}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;
out vec3 vP;out vec2 vU;flat out vec3 vWake;
void main(){
 float span=iQ.y/iQ.x;
 vU=vec2(mix(-.83,span,position.x*.5+.5),-position.y*(.70*span+.65));
 vWake=vec3(span,iQ.z,iQ.w);
 vec2 p=iS.xy+iQ.x*(-vU.x*iS.zw+vU.y*vec2(-iS.w,iS.z));
 vP=vec3(p,uRs.y+.006);
 gl_Position=uVP*vec4(vP,1.);
 gl_Position.z-=.000001*gl_Position.w;
}`,Gd=`${Bt}
in vec3 vP;in vec2 vU;flat in vec3 vWake;uniform sampler2D uWave;
out vec4 o;
void main(){
 float x=vU.x,t=max(0.,x/vWake.x),y=abs(vU.y-vWake.y*x*t);
 float width=fwidth(y)*.46,coarse=smoothstep(.04,.48,width);
 float gain=vWake.z*(1.-smoothstep(.45,1.,t))*(1.-uYb.y)*(1.-out1(vP.xy));
 float arm=.13+.235*(x+.83);
 if(gain<.01||y>arm+.25+width)discard;
 vec3 chop=textureLod(uWave,vP.xy*.32+vec2(.044,-.029)*uT,coarse*4.).rgb-.5;
 float crest=1.-smoothstep(.02,.10+width,abs(y-arm+.17*chop.x));
 float bow=crest*smoothstep(-.83,-.40,x)*(1.-.55*t);
 float pulse=.68+.32*cos(14.*(x-.75*y)-uT*5.);
 float wash=(1.-smoothstep(.02,.20+.085*x+width,y))*smoothstep(.55,1.1,x);
 float a=gain*clamp((.55*bow+.66*wash*mix(pulse,.72,coarse))*(.96+1.25*chop.z),0.,.86);
 vec3 colour=mix(vec3(.87,.99,.98),vec3(.39,.66,.77),uMix);
 o=vec4(colour*a,a);
}`,Hd=`#define TOWNS
${Bt}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform float uNear,uStill;
out vec2 vU;flat out vec3 vSite;
void main(){
 int town=int(iQ.y+.5);
 vec3 sw=swell(iS.xy,town);vec2 lf=lift(iS.xy,sw.xy,town);
 float age=uT-iQ.x,plan=iQ.z;
 vec3 centre=vec3(sw.xy,iS.z+lf.x+uRs.y*step(iS.z,.05)+.041);
 float radius=max(iS.w*(1.+uFar),uPx*length(centre-uEye)*8.);
 float pulse=clamp(age/1.2,0.,1.);
 float size=mix(.58+1.32*pulse,1.,plan);
 vU=position.xy;vSite=vec3(pulse,plan,iQ.w);
 gl_Position=uVP*vec4(centre+vec3(radius*size*vU,0.),1.);
 gl_Position.z-=2.*uNear*mix(.10,.62,uFar)/gl_Position.w;
 if(lf.y<.5||(plan<.5&&(age<0.||age>=1.2||uStill>.5)))gl_Position=vec4(2.,2.,2.,1.);
}`,Wd=`${Bt}
in vec2 vU;flat in vec3 vSite;out vec4 o;
void main(){
 float d=length(vU),w=clamp(fwidth(d),.015,.15);
 float key=1.-smoothstep(.03,.10+w,abs(d-.80));
 float line=1.-smoothstep(.014,.028+w,abs(d-.80));
 float glow=1.-smoothstep(.08,.38,abs(d-.67));
 float tick=step(.24,fract(atan(vU.y,vU.x+.00001)*1.27324+vSite.z));
 float light=mix(1.-smoothstep(.20,1.,vSite.x),.90,vSite.y);
 float alpha=light*max(.20*glow,key*mix(1.,tick,vSite.y));
 vec3 accent=mix(vec3(1.,.78,.26),vec3(.41,.96,1.),vSite.y);
 o=vec4(mix(vec3(.017,.108,.13),accent,line)*alpha,alpha);
}`,qd=`#define TOWNS
${Bt}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.28,.9,uFar)/gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,Xd=`${Bt}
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
 float along=min(q.x,q.y),clear=1.-smoothstep(.018,.056,px);
 if(age>1.5){
  float kerb=smoothstep(e-.075-px,e-.075+px,m)-s;
  C=mix(C,pave,kerb*.9*(1.-fr));
  if(age>2.5){
   float lane=smoothstep(.985-px,.985+px,m)*step(.5,fract(along*4.5))*(1.-smoothstep(.65,.69,along));
   C=mix(C,vec3(.72),lane*s*.7*clear);
  }
  if(uQuality>.5&&clear>0.){
   float bevel=1.-smoothstep(.004,.012+px,abs(m-e));
   float joints=1.-smoothstep(.015,.09+px*10.,abs(fract(along*13.)-.5));
   C*=1.+clear*(bevel*(m>e?-.44:.26)-.20*joints*kerb);
   // Leave the corners clear. A pair of neighbouring quarters forms a
   // complete crossing, each covering its half of the carriageway.
   if(age>3.5&&zone<3.5){
    float width=1.-smoothstep(.034,.042+px,abs(along-.712));
    float bars=1.-smoothstep(.18,.28+px*13.,abs(fract((1.-m)*16.)-.5));
    C=mix(C,vec3(.77,.78,.70),width*bars*s*.90*clear);
   }
  }
 }
 if(uQuality>.5&&age>.5&&age<2.5&&clear>0.){
  // Stagger the joints of the cobbles and darken the mortar.
  vec2 st=vec2(along*13.,m*20.);
  st.x+=mod(floor(st.y),2.)*.5;
  vec2 edge=abs(fract(st)-.5);
  float joint=smoothstep(.39,.46+px*10.,max(edge.x,edge.y));
  C*=1.+s*clear*(.25*(hash(floor(st)+seed)-.5)-.28*joint);
 }
 /* trees and hedges of the gardens */
 float hd=min(q.x,q.y),leaf=max(smoothstep(.50,.58,t.b+(cr.r-.5)*.34+old*.05),smoothstep(.085+px*.5,.045,hd-(cr.r-.45)*.07)*(1.-old)*step(1.5,zone))*(garden+.35*inner*step(.5,zone))*(1.-smoothstep(e-.10-px,e-.04,m));
 float wd=0.,pk=length(fwidth(vP.xy))*.7;if(uYa.z>0.&&leaf>0.){wd=mix(.62+.5*(t2.b-.5),twigs(cr,pk*3.7),smoothstep(.040,.014,pk)*(1.-fr));leaf*=1.-uYa.z*(1.-mix(.16,.95,wd)*smoothstep(.10,.45,cr.r+.10));}
 vec3 lc=mix(vec3(.030,.098,.026),vec3(.120,.250,.040),clamp(cr.a*.9+(t2.b-.5)*.5,0.,1.))*(.42+.85*cr.r);lc=mix(leaves(lc,fract(cr.a*3.7+t.b),cr.r),mix(HAZEL,BARK,wd)*(.90+.30*fract(cr.a*22.57)),uYa.z*.95);
 C=mix(C,lc,leaf);N=normalize(mix(N,vec3((cr.gb*2.-1.)*1.15,.85),leaf*(.92-.80*uYa.z)));
 if(uYa.w>0.){float n=t2.b,w0=white(clamp(n*1.1,0.,1.));C=mix(C,SNOW*(.92+.14*n),w0*mix(mix(.90,mix(.55,.18,uYa.z*wd),leaf*mix(.6,1.,uYa.z)),(age<.5?.62:age<2.5?.34:.10)+.45*smoothstep(e+.055,e,m)*(1.-fr),s)*mix(1.,.72,work));}
 float alpha=age<.5?smoothstep(1.,.55,m+(t.b-.5)*.7)*.85:1.;if(uFar>0.){vec2 u=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);alpha*=mix(1.,smoothstep(.45,.75,texture(uHigh,vec2(u.x,1.-u.y)).r),smoothstep(.1,.45,uFar));}
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=C*lit(N,.86,sh);
 vec2 l1=vec2(.93)-q;float lamp=exp(-dot(l1,l1)*16.)+.8*exp(-dot(vec2(.93-q.x,q.y),vec2(.93-q.x,q.y))*22.)+.8*exp(-dot(vec2(q.x,.93-q.y),vec2(q.x,.93-q.y))*22.);c+=C*vec3(1.,.66,.32)*lamp*uMix*vL*2.1;c=veil(c,vP.xy,1.);
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,Yd=`${Bt}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,Kd=`${Bt}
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
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,$d=`${Bt}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Zd=`${Bt}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,Jd=`${Bt}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Qd=`${Bt}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,jd=`#define TOWNS
${Bt}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,ep=`${Bt}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,tp=`${Bt}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+.04);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*(iS.w<0.?.10:.45*max(1.,r))/gl_Position.w;}`,np=`${Bt}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,ip=`${Bt}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec4 uFl;uniform vec2 uFk;out vec2 vU;flat out vec3 vC;flat out float vA;
void main(){float t=uT,k=uFk.y,f=mix(.050,.034,k)*(.75+.5*iS.w);vec3 p=iS.xyz;p.z=fract(p.z-t*f);p.xy=fract(p.xy+vec2(.020,-.007)*t*(.6+.8*iS.w)+.012*vec2(sin(t*1.3+iS.w*40.),cos(t*1.1+iS.z*50.))-uFl.xy/uFl.w)-.5;
 vec3 q=vec3(uFl.xy+p.xy*uFl.w,uFl.z+p.z*uFl.w*.46);float e=max(abs(p.x),abs(p.y)),s=uFl.w*mix(.0021,.0022,k)*(.6+.8*iS.w),a=t*(1.4+2.*iS.w)+iS.x*40.;vU=position.xy;vec2 d=position.xy;if(k>.5)d=vec2(d.x*cos(a)-d.y*sin(a),(d.x*sin(a)+d.y*cos(a))*(.35+.65*abs(sin(a*.7))));
 vC=k>.5?(iS.w<.4?vec3(.62,.34,.05):iS.w<.75?vec3(.58,.20,.04):vec3(.42,.12,.04)):vec3(1.,1.02,1.05);vA=step(iS.y,uFk.x)*smoothstep(.5,.40,e)*smoothstep(0.,.06,p.z)*smoothstep(1.,.85,p.z);
 gl_Position=uVP*vec4(q+(uRight*d.x+uUp*d.y)*s,1.);if(vA<=.01)gl_Position=vec4(2.,2.,2.,1.);}`,sp=`${Bt}
in vec2 vU;flat in vec3 vC;flat in float vA;out vec4 o;uniform vec2 uFk;void main(){float d=length(uFk.y>.5?vU*vec2(1.,1.5):vU),a=smoothstep(1.,uFk.y>.5?.8:.25,d)*vA*mix(.92,.95,uFk.y);o=vec4(vC*mix(vec3(.95),vec3(.50,.56,.70),uMix)*a,a);}`,rp=`#define TOWNS
${Bt}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out vec4 vL;void main(){vU=position.xy;int w=int(iS.w+.5),c=w>99?(w-100)/20:-1,t=c<0?w:(w-100)%20;vec3 sw=swell(iS.xy,t);vec2 lf=lift(iS.xy,sw.xy,t);
 /* above a town the shine of its windows at night; above a plasma plant that of its flame, by day too */
 vL=c<0?vec4(vec3(1.,.60,.26)*uLight[t]*uMix*(1.+.9*uFar)*.23,2.6*(1.+.8*uFar)):vec4((c==0?vec3(1.,.62,.32):c==1?vec3(1.,.28,.70):vec3(.28,.50,1.))*mix(.34,.62,uMix)*(1.+.08*sin(uT*17.+iS.x*7.)+.06*sin(uT*29.+iS.y*5.))*(1.+.7*uFar),1.25*(1.+3.4*uFar));
 vL.rgb*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*vL.w;gl_Position=uVP*vec4(p,1.);if(vL.r+vL.b<.003)gl_Position=vec4(2.,2.,2.,1.);}`,ap="precision highp float;in vec2 vU;flat in vec4 vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vL.rgb*d*d,0.);}",op=`${Bt}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,lu="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",lp=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,cp=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,hp="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",up="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",fp="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",dp=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;var oi=[1,1,1],o_=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],mp=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],gp=[[.71,.33,.24],[.36,.4,.44]];function vp({make:i,box:e,round:t,tube:n,rod:s,quad:r,face:a}){let y=()=>{e(-.52,.52,0,1.04,-.72,.03,53,0,0,95),r([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],0,9,[250,250,250,250])};i("kai",()=>{y(),e(-.52,.52,-.016,.085,-.06,.052,8),e(-.52,.52,.092,.108,.034,.0375,28,0,0,235);for(let u of[.17,.68])e(-.52,.52,u-.028,u+.028,.034,.0365,10,0,0,230),e(-.52,.52,u-.009,u+.009,.036,.046,11,0,0,235);for(let u of[-.36,-.02,.32])n(1,[u,-.062,-.15],.082,.082,.046,34,{n:9}),n(1,[u,-.066,-.15],.036,.036,.004,53,{n:7});for(let u of[-.26,.26])s([u,.035,.05],[u,.035,.105],.026,34,7),s([u,.035,.105],[u,.035,.122],.038,34,7,.034);e(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),i("apron",()=>{y(),e(-.004,.004,0,1.04,.034,.0352,9,0,0,225),e(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),i("coalheap",()=>{for(let[u,d,f,A]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])t([[f,0,34],[f*.86,A*.24,34],[f*.55,A*.62,34],[f*.24,A*.92,34],[0,A,34]],{x:u,y:d,n:7,sy:.92});e(-.6,.6,.33,.365,0,.13,19);for(let u of[-.6,.565])e(u,u+.035,-.3,.365,0,.13,19)}),i("goods",()=>{for(let[u,d,f,A]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])e(u-A/2,u+A/2,d-A/2,d+A/2,f,f+A,20+(f?1:0),0,.004);for(let[u,d]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])t([[.058,0,19],[.07,.075,20],[.07,.085,34],[.058,.16,19],[0,.16,20]],{x:u,y:d,n:9});for(let[u,d,f]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])t([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:u,y:d,z:f,n:8,sx:1.15,sy:.8})}),i("greentanks",()=>{for(let[u,d,f]of[[-.36,.1,.3],[.32,.14,.26]])t([[f*1.12,0,8],[f*1.12,.04,8],[f,.04,45],[f,.3,45],[f,.3,31],[f,.37,31],[f,.37,45],[f*.86,.47,45],[f*.5,.55,45],[0,.58,45]],{x:u,y:d,n:18}),s([u,d,.57],[u,d,.64],.014,11,5);for(let u of[-.24,-.3]){n(0,[-.55,u,.07],.02,.02,1.1,u<-.27?11:31,{n:7});for(let d of[-.4,0,.4])e(d-.012,d+.012,u-.012,u+.012,0,.06,10)}s([-.36,-.2,.07],[-.36,-.24,.07],.02,31,6),s([.32,-.13,.07],[.32,-.24,.07],.02,31,6)}),i("windparts",()=>{for(let[u,d]of[[-.24,.14],[-.09,.14],[.06,.14]])s([-.8,u,d],[-.62,u,d],.034,0,8,.04),s([-.62,u,d],[.2,u,d+.012],.04,0,8,.026),s([.2,u,d+.012],[.82,u,d+.03],.026,0,8,.004);for(let u of[-.66,.1])e(u-.02,u+.02,-.3,.12,0,.105,28);for(let u of[-.44,.3]){n(0,[u-.3,.3,.115],.115,.11,.6,45,{n:14,cap:10});for(let d of[-.2,.2])e(u+d-.02,u+d+.02,.2,.4,0,.03,28)}}),i("motorship",()=>{let u=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],d=[.1,.17,.215,.225,.225,.18,.095,.006],f=A=>.155+.075*Math.max(0,(A-.35)/.77)**2+.03*Math.max(0,(-A-.6)/.5)**2;for(let A=0;A<u.length-1;A++){let[I,P]=[u[A],u[A+1]],[E,R]=[d[A],d[A+1]],p=f(I),w=f(P);for(let[D,b,T,g,M]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let S=b===1,N=S?p:b,z=S?w:b,W=X=>X*T,Z=X=>X*g;a([[I,-W(E),D],[P,-W(R),D],[P,-Z(R),z],[I,-Z(E),N]],M),a([[P,W(R),D],[I,W(E),D],[I,Z(E),N],[P,Z(R),z]],M)}a([[I,-E,p-.022],[P,-R,w-.022],[P,R,w-.022],[I,E,p-.022]],20)}a([[u[0],d[0]*.86,-.15],[u[0],-d[0]*.86,-.15],[u[0],-d[0],f(u[0])],[u[0],d[0],f(u[0])]],26),e(-.24,.2,-.185,.185,.13,.25,0),e(-.2,.16,-.165,.165,.25,.35,0),e(0,.15,-.2,.2,.35,.43,0),e(.151,.154,-.17,.17,.375,.41,10);for(let A of[-.187,.187])e(-.2,.16,A-.001,A+.001,.175,.2,10);t([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[A,I]of[[-.62,1],[.52,-1]]){for(let P of[-.17,.17])e(A+P-.115,A+P+.115,-.105,.105,.12,.175,19),e(A+P-.1,A+P+.1,-.09,.09,.175,.188,2);s([A,0,.12],[A,0,.72],.016,7,6,.01),s([A,-.09,.6],[A,.09,.6],.008,7,5);for(let P of[-.3,.3])for(let E of[-.05,.05])s([A+Math.sign(P)*.02,E*.6,.24],[A+P,E*1.5,.52],.008,7,5,.006)}for(let A of[-.17,.17])t([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:A,z:.355,n:8,sx:1.9,sy:.8})}),i("floodlight",()=>{s([0,0,0],[0,0,1.02],.018,10,6,.012),e(-.13,.13,-.022,.022,1,1.035,10);for(let u of[-.1,0,.1])e(u-.032,u+.032,-.045,-.018,.985,1.045,47,13)})}var Ba=(i,e,t)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+e*n-t*s,i.p[1]/100+e*s+t*n]},hc=i=>i.L*1.04/2,xp=.58,Ur=i=>i.L>5,cu=i=>Ur(i)?[i.w*hc(i)/2,-i.w*hc(i)/2]:[0],_p=i=>Ba(i,cu(i)[0],-xp),uc=(i,e,t=0)=>i<3?"sailship":i<7||i<10&&e<.45?"steamship":i<12?"motorship":e<t?"greenship":"cargo";function yp(i,e,t,n,s,r,a){let o=i.kai;if(!o)return;let l=t.t,c=o.a/1e3,h=o.p[2]/100,v=hc(o),m=g=>r(n*997,g),x=cu(o),y=0,u=(g,M,S,N=1,z=0,W=oi,Z=oi,X=.034)=>{let[J,ne]=Ba(o,M,S);s(`kai${n}.${g}${y++}`,g,J,ne,h+X,N,c+z,W,Z,n,m(y))};if(o.j){let[g,M]=o.j;u("jetty",g/100,M/100+.8,1,0,oi,oi,-.02);for(let S of[-1,1])if(S<0||!a){let[N,z]=Ba(o,g/100+S*.36,M/100+.55+.3*(S>0));s(`kai${n}.b${S}`,l<8?"sailship":"fishing",N,z,0,l<8?.42:.8,c+Math.PI/2*(S>0?1:-1),oi,oi,n,.5)}}if(x.length>1){let[g,M]=Ba(o,x[1],-xp);s(`moor${n}`,uc(l,m(3*l),t.green),g,M,0,1,c+(m(4)<.5?0:Math.PI),oi,oi,n,.5)}if(e.age<1){o.s.forEach((g,M)=>{let S=Math.max(1.6,g/100+.22),N=Math.ceil(S/1.6);for(let z=0;z<N;z++)u("jetty",x[M],-.12+.8+(N>1?(S-1.6)*z/(N-1):0),1,0,oi,oi,-.02);u("goods",x[M]+.55,g/100+.55,.8)});return}let d=o_[l<5?0:l<11?1:2],f=l>11&&e.age>2;for(let g=0;g<o.L;g++)for(let M=0;M<o.D;M++)u(M?"apron":"kai",-v+(g+.5)*1.04,M*1.04,1,0,d,oi,0);if(o.g){let[g,M,S,N]=o.g,z=Math.hypot(S-g,N-M)/100,W=Math.max(1,Math.ceil((z+.1)/.5)),Z=Math.atan2(N-M,S-g)-Math.PI/2;for(let X=0;X<W;X++){let J=(X+0)/W;s(`kai${n}.g${X}`,"apron",(g+(S-g)*J)/100,(M+(N-M)*J)/100,h-.004,.52,Z,[.45,.46,.48],oi,n,.5)}}for(let g of f?o.L>6?[-v*.62,0,v*.62]:Ur(o)?[-v/2,v/2]:[0]:Ur(o)?[-v*.62,0,v*.62]:[-v*.45,v*.45])u(f?"crane2":"crane1",g,.425,f?.85:1.05);let A=e.k.coal||e.hearthd>.6||e.stackd>.7||e.net==="coal",I=l>6&&(e.ride>1&&e.ride<5||e.k.oilst||e.stackd===.55),P=e.k.sea&&e.k.sea.length&&l>12,E=t.green>0||e.k.efuel||e.k.ammonia,R=[E&&"greentanks",I&&(l<12?"oiltanks":"tanks"),I&&l>11&&o.D>2&&Ur(o)&&"tanks"].filter(g=>g),p=o.D>2,w=p?1.36:1.48,D=Math.max(2,Math.floor((2*v+.1)/1.25)),b=[...Array(D)].map((g,M)=>-v+(M+.5)*2*v/D),T=[];for(A&&T.push("coalheap"),P&&o.L>3&&T.push("windparts"),A&&!f&&D>4&&T.push("coalheap");T.length<D;)T.push(f?"boxes":"goods");if(p||(T[D-1]="ware",D>2&&R.length&&(T[D-2]=R[0])),b.forEach((g,M)=>{let S=T[(M*2+(M*2>=D&&D%2===0?1:0))%D];S==="ware"?u(S,g,w,.92,0,mp[1],gp[0]):u(S,g,w,S.endsWith("tanks")?.72:S==="boxes"?.96:S==="windparts"?.72:.94,S==="boxes"&&m(M)<.5?Math.PI:0)}),p){let g=Math.max(2,Math.floor(2*v/1.42));for(let M=0;M<g;M++){let S=-v+(M+.5)*2*v/g,N=g-1-M<g-1?R[g-1-M]:0;N?u(N,S,2.52,.76):u("ware",S,2.5,.96,0,mp[(M+n)%3],gp[M%2])}}if(l>4)for(let g of Ur(o)?[-v+.12,0,v-.12]:[-v+.12,v-.12])u("floodlight",g,.9);u(e.ride>1?"lorry":"cart",b[0]+.62,p?1.94:.98,e.ride>1?2.2:2.4,Math.PI*(m(8)<.5))}function Mp(i,e,t,n,s,r){let a=i.kai;if(!a)return[];let o=hc(a),l=cu(a),c=[],h=a.p[2]/100+(e.age<1?0:.04),v=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],m=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]];return(e.age<1?l.map((y,u)=>[y+.05,(a.s[u]??100)/100+.28]):(Ur(a)?[[o*.33,.29],[-o*.31,.93],[o*.92,.95],[-o*.9,.3],[-o*.28,.27],[o*.3,1.97]]:[[o*.22,.28],[-o*.86,.3],[o*.84,.94],[-o*.16,.96]]).slice(0,r?4:6)).forEach(([y,u],d)=>{if(e.age>0&&a.D<3&&u>1.9)return;let[f,A]=Ba(a,y,u);c.push({m:v[d%3],at:[f,A,h,a.a/1e3+(d%2?.6:-Math.PI/2)+s(t*71+d,3)],phase:9*s(t*71+d,4),c:m[(t+d)%4],k:.97+.1*s(d,5)})}),c}function bp({make:i,box:e,round:t,tube:n,rod:s,quad:r,hue:a,U:o}){let I=a("#c8743c"),P=a("#7b5cc4"),E=(g,M)=>{e(-g,g,-M,M,-.45,.012,8,0,0,120),e(-g+.03,g-.03,-M+.03,M-.03,.012,.02,9)},R=(g,M,S,N=6)=>{for(let z=1;z<g.length;z++)s(g[z-1],g[z],M,S,N)},p=(g,M,S,N,z)=>t(Array.from({length:9},(W,Z)=>{let X=(Z/8-.5)*3.14159;return[Math.cos(X)*N,Math.sin(X)*N,z]}),{x:g,y:M,z:S,n:14}),w=(g,M,S,N,z,W,Z)=>{e(g,M,S,N,0,z,W),e(g-.012,M+.012,S-.012,N+.012,z-.13,z-.07,Z),e(g-.015,M+.015,S-.015,N+.015,z,z+.03,10);let X=Math.round((M-g)/.2);for(let J=0;J<X;J++){let ne=g+(J+.5)*(M-g)/X;for(let fe of[S-.004,N+.004])e(ne-.05,ne+.05,fe-.004,fe+.004,.12,.28,J%3?47:32,J%3?13:0)}for(let J of[g-.004,M+.004])for(let ne of[S+.14,N-.14])e(J-.004,J+.004,ne-.05,ne+.05,.12,.28,47,13)},D=(g,M,S,N,z,W,Z=24)=>{for(let X=0;X<Z;X+=2){let J=fe=>[Math.cos(fe/Z*6.28319),Math.sin(fe/Z*6.28319)],ne=[J(X),J(X+1),J(X+2)];r([[g,M,S],...ne.map(([fe,j])=>[g+fe*N,M,S+j*N])],[0,-1],z,W,[245,245,245,245]),ne.forEach(([fe,j],K)=>{o[o.length-6+2*K]=Math.round(fe*64),o[o.length-5+2*K]=Math.round(j*64)})}},b=(g,M,S,N,z,W,Z=20)=>{for(let X=0;X<Z;X++){let[J,ne]=[X/Z*6.28319,(X+1)/Z*6.28319],fe=(j,K)=>[g+K*Math.cos(j),M,S+K*Math.sin(j)];r([fe(J,N),fe(J,z),fe(ne,z),fe(ne,N)],[0,-1],W,0,[235,235,235,235])}},T=g=>{e(g-.42,g+.42,-.27-.18,-.27+.18,0,.09,8),n(1,[g,-.27-.13,.53],.385+.07,.385+.07,.26,10,{n:20,cap:-1}),b(g,-.27-.13,.53,.385,.385+.07,10),n(1,[g,-.27-.13,.53],.385,.385,.1,34,{n:20,cap:-1}),D(g,-.27-.045,.53,.385,0,20);for(let z of[-1,1])s([g+z*.53,-.27-.1,.53],[g+z*.035,-.27-.1,.53],.02,I,6),e(g+z*.5-.045,g+z*.5+.045,-.27-.11,-.27+.11,.06,.53+.07,10),n(2,[g+z*.22,-.27+.01,.53+.385+.14],.115,.115,.19,I,{n:12}),n(2,[g+z*.22,-.27+.01,.53+.385+.225],.119,.119,.02,34,{n:12,cap:-1});e(g-.44,g+.44,-.27-.085,-.27+.105,.53+.385+.045,.53+.385+.15,10),e(g-.36,g+.36,-.27-.085,-.27+.105,.53+.385+.32,.53+.385+.385,10)};i("arc",()=>{E(1.26,.94),w(-1.12,.28,.24,.8,.66,5,10);for(let g of[-.66,.36])T(g);for(let g of[.52,-.04]){n(2,[1.01,g,0],.195,.176,1.44,53,{n:12,cap:9});for(let M of[.22,.62,1.02,1.4])n(2,[1.01,g,M],.206,.206,.03,10,{n:12,cap:-1})}R([[-.42,.52,.66],[-.42,.52,1.16],[.84,.52,1.24]],.04,11),R([[1.01,.52,1.42],[1.01,.46,1.6],[1.01,.02,1.6],[1.01,-.04,1.42]],.032,11),t([[.2,0,1],[.12,.08,1],[.03,.13,1],[0,.13,1]],{x:.98,y:-.6,n:9})}),i("pyro",()=>{E(1.24,.94),w(-1.08,-.22,.22,.76,.56,45,P);for(let S of[.4,1.97,3.54,5.11])s([.14+.3*Math.cos(S),.14+.3*Math.sin(S),0],[.14+.23*Math.cos(S),.14+.23*Math.sin(S),1.14],.022,11,5);for(let S of[.44,1.06])n(2,[.14,.14,S],.31,.31,.022,11,{n:16});t([[.05,.14,34],[.17,.37,34],[.19,.37,45],[.19,.56,45]],{x:.14,y:.14,n:16}),t([[.165,.56,0],[.165,.84,0]],{x:.14,y:.14,n:18,k:21});for(let S=0;S<8;S++){let N=S/8*6.28319+.2;s([.14+.178*Math.cos(N),.14+.178*Math.sin(N),.55],[.14+.178*Math.cos(N),.14+.178*Math.sin(N),.85],.02,45,4)}t([[.19,.84,45],[.19,1.14,45],[.15,1.14,10],[.11,1.22,10],[0,1.22,10]],{x:.14,y:.14,n:16});for(let S of[.2,2.3,4.4]){let N=[.14+.15*Math.cos(S),.14+.15*Math.sin(S),1.52];s([.14+.035*Math.cos(S),.14+.035*Math.sin(S),1.14],N,.026,34,6),R([N,[.14-.18,.14+.24,1.3+.03*S],[-.46,.48,.6]],.01,I,4)}p(.88,.46,.5,.27,45);for(let S of[.6,2.2,3.7,5.3])s([.88+.21*Math.cos(S),.46+.21*Math.sin(S),0],[.88+.2*Math.cos(S),.46+.2*Math.sin(S),.34],.016,11,5);R([[.14+.18,.14,.96],[.56,.22,.96],[.78,.38,.72]],.026,30),t([[.29,0,22],[.29,.18,22],[.29,.18,45],[.22,.26,45],[.12,.32,45],[0,.34,45]],{x:-.76,y:-.44,n:16}),R([[-.48,-.42,.14],[-.2,-.2,.14],[-.12,.1,.44],[.14-.18,.14,.47]],.026,22),t([[.38,0,34],[.31,.11,34],[.17,.24,34],[.05,.32,34],[0,.33,34]],{x:.1,y:-.56,n:12,sy:.82});for(let S of[-.24,-.56]){n(0,[.66,S,.15],.105,.105,.44,45,{n:10});for(let N of[.74,1.02])e(N-.02,N+.02,S-.07,S+.07,0,.08,11)}}),i("split",()=>{E(1.24,.94),w(-1.02,.4,.42,.82,.56,45,29);for(let g=0;g<4;g++){let M=-.9+.38*g,S=-.26;n(2,[M,S,.04],.112,.112,.14,11,{n:14}),t([[.085,.18,0],[.085,.9,0]],{x:M,y:S,n:16,k:22});for(let N of[.35,.71])n(2,[M,S,N],.097,.097,.016,11,{n:14,cap:-1});n(2,[M,S,.9],.112,.112,.13,11,{n:14}),s([M,S,1.02],[M,S,1.09],.024,11,6),e(M-.075,M+.075,-.165,.2,.45,.6,I);for(let N of[-1,1])e(M+N*.115-.022,M+N*.115+.022,S-.105,S+.1,.45,.6,I);e(M-.135,M+.135,.19,.39,.02,.7,45),e(M-.138,M+.138,.186,.394,.6,.65,29)}n(0,[-1.06,-.26,.09],.026,.026,1.42,11,{n:7}),n(0,[-1.06,-.26,1.09],.03,.03,1.42,11,{n:7}),R([[.36,-.26,1.09],[.56,-.06,1.09],[.66,.24,.94]],.03,11);for(let[g,M,S,N]of[[.7,.32,.115,1.2],[1.02,.5,.09,.94]]){t([[S,0,45],[S,N,45],[S*.6,N+.06,45],[0,N+.07,45]],{x:g,y:M,n:14});for(let z of[.4,N*.78])n(2,[g,M,z],S+.055,S+.055,.022,28,{n:12,cap:11})}R([[.7,.32,1.26],[.86,.4,1.32],[1.02,.5,1]],.022,11),t([[.23,0,45],[.23,.33,45],[.17,.38,45],[0,.4,45]],{x:.86,y:-.4,n:18});for(let g of[.12,.24])n(2,[.86,-.4,g],.234,.234,.014,11,{n:18,cap:-1});R([[1.02,.41,.26],[1,.1,.26],[.92,-.18,.26]],.022,29)})}var l_="75302146 34052167 05216743 40625137 43120765 65201473 47352016 73614205 03175264 30654127 04613572 40351276 0123".split(" ").map(i=>[...i].map(Number)),c_=1.28,Sp={split:[2,[-.71,-.3,.54],[.05,-.3,.54]],pyro:[1,[.14,.1,.7]],arc:[0,[-.66,-.34,.53],[.36,-.34,.53]]};function wp(i,e,t,n,s,r){let a=l_[n],o=l=>l!==void 0&&!t.has(l)&&!!e[l];for(let[l,c]of Object.keys(Sp).entries()){let h=i[c];if(h)for(let v=0;v<Math.min(h[0],2);v++){let m=a[l+3*v];if(o(m)||(m=a.find(o)),m===void 0)break;t.add(m);let x=h[1]*c_,y=s(c,c,e,m,x);if(!y)continue;let[u,...d]=Sp[c],f=Math.cos(y[3]),A=Math.sin(y[3]);for(let[I,P,E]of d)r.push([y[0]+(I*f-P*A)*x,y[1]+(I*A+P*f)*x,y[2]+E*x,100+20*u+n])}}}var h_=["homes","services","parks"];function Tp(i,e,t){if(e.core)return;let{b:n}=e,s=e.core=n.length,r=e.a/1e3,a=Math.cos(r),o=Math.sin(r),l=n[0][0]/100,c=n[0][1]/100,h=E=>[Math.round(((E[0]/100-l)*a+(E[1]/100-c)*o)/3.05),Math.round(((E[1]/100-c)*a-(E[0]/100-l)*o)/3.05)],v=new Set(n.map(E=>h(E).join())),m=new Map,x=Object.values(e.s).flat(),y=i.ways.flatMap(E=>E.p),u=i.trees,d=(E,R,p,w)=>p.some(D=>(D[0]-E)**2+(D[1]-R)**2<w*w);function f(E,R){let p=[E,R].join();if(v.has(p)||m.has(p))return;let w=l+(E*a-R*o)*3.05,D=c+(E*o+R*a)*3.05,b=Math.round(100*w),T=Math.round(100*D);if(d(b,T,x,215)||d(b,T,y,195)||e.kai&&d(b,T,[e.kai.p],420))return;for(let N=0;N<u.length;N+=4)if((u[N]-b)**2+(u[N+1]-T)**2<200**2)return;let g=1/0,M=0;for(let N of[-1.24,0,1.24])for(let z of[-1.24,0,1.24]){let W=t(w+a*N-o*z,D+o*N+a*z);if(!(W>0))return;g=Math.min(g,W),M=Math.max(M,W)}if(M-g>(e.id==="ronne"?1.5:.85))return;let S=(E+15)*311+(R+15)*127+n[0][5]&65535;m.set(p,{i:E,j:R,score:Math.hypot(E,R)+3*(M-g),lot:[b,T,Math.round(100*M),3,15,S,M-g]})}function A(E,R){f(E-1,R),f(E+1,R),f(E,R-1),f(E,R+1)}for(n.forEach(E=>A(...h(E)));m.size&&n.length<s+12;){let E=[...m.values()].sort((p,w)=>p.score-w.score)[0],R=[E.i,E.j].join();m.delete(R),v.add(R),n.push(E.lot),A(E.i,E.j)}let I=n.map((E,R)=>R).filter(E=>E>=3&&n[E][4]===15&&n[E][3]<4),P=Math.max(3,Math.floor(.3*s));e.addresses=[...I.filter(E=>E>=P),...I.filter(E=>E<P)];for(let E=1;E<n.length&&e.addresses.length<6;E++)!e.addresses.includes(E)&&n[E][4]===15&&n[E][3]!==5&&!(E===2&&s>9)&&e.addresses.push(E);e.addresses=e.addresses.slice(0,6).sort((E,R)=>E-R)}var hu=i=>i.a/1e3-Math.round(i.a/1e3/(Math.PI/2))*Math.PI/2;function fc(i,e){let t=new Map,n={homes:0,services:0,parks:0};return!e.districts||!i.addresses||e.districts.forEach((s,r)=>{let a=i.addresses[r];a!==void 0&&h_.includes(s)&&t.set(a,{type:s,no:++n[s]})}),t}function Ap(i,e,t,n,s,r,a,o){let l="district"+n+"."+t.type+t.no,c=hu(i),h=Math.cos(c),v=Math.sin(c),m=e[2]/100,x=[[.85,.49,.28],[.98,.85,.58],[.9,.73,.6]],y=[[.67,.22,.13],[.28,.34,.39],[.66,.25,.16]];function u(d,f,A,I,P=1,E=0,R=[1,1,1],p=[1,1,1]){r(d?"trim"+l+d:l,f,e[0]/100+A*h-I*v,e[1]/100+A*v+I*h,m,P,c+E,R,p,n,a(e[5],d.length+t.no))}if(t.type==="homes"){let d=(t.no+n)%3;u("","court",0,-.55,1,0,x[d],y[d]),u("a",s.age>=5?"ecohouse":s.age>=3?"villa":"cottage2",-.61,.65,.9,0,x[(d+1)%3],y[0]),u("b",s.age>=5?"eco":s.age>=2?"row2":"house1",.62,.65,.91,0,x[(d+2)%3],y[1]),u("street","lantern",1.19,-1.12,1),u("garden","tree1",-1.13,-.1,.7)}else if(t.type==="services")u("","infirmary",0,.36,1,0,[.84,.42,.29],[.31,.51,.47]),u("flag","dannebrog",-1.02,-.88,.55),u("young","tree2",.98,-.75,.9),u("seat","parkseat",.48,-.77,1),u("street","lantern",-.6,-.81,1);else{u("","garden",0,0);for(let d of[-1,1]){u("seat"+d,"parkseat",d*.85,-.06,1,d*Math.PI/2),u("street"+d,"lantern",d*1.12,-.38,.97);for(let f of[-1,1])u("tree"+d+f,f<0?"tree1":"tree2",d*.89,f*.93,f<0?.85:1.12),o||u("hedge"+d+f,"bush",d*.62,f*.56,.86)}}s.ride>3&&t.type!=="parks"&&u("charge","charger",1.18,1.04,.94),s.age>=2&&!o&&u("cycle","bike",-.69,-1.13,.58,0,[.74,.19,.12])}function Ep({make:i,decorate:e,box:t,face:n,rod:s,tube:r,round:a,hue:o}){let l=o("#aa4831"),c=o("#ffecbd"),h=o("#f4e3bf"),v=o("#4f9788"),m=o("#2a635f"),x=o("#3a4855"),y=o("#25343b"),u=o("#b8aa97"),d=o("#e5ad51"),f=o("#63b7c8"),A=o("#86aa5b"),I=o("#984f27"),P=o("#8e6439"),E=o("#303f39");function R(g,M){t(g-.071,g+.071,M-.018,M+.004,.043,.169,c),t(g-.061,g+.061,M-.023,M-.016,.055,.159,25,13),t(g-.005,g+.005,M-.03,M-.021,.05,.16,h),t(g-.078,g+.078,M-.043,M,.039,.051,l)}function p(g){t(.005,.145,g-.022,g+.002,.005,.208,h),t(.018,.132,g-.03,g-.02,.012,.191,m),t(.031,.119,g-.035,g-.02,.124,.171,24,13),t(-.029,.184,g-.085,g,.007,.034,u)}e("cottage1",()=>{p(-.25);for(let g of[-.359,-.138,.32])R(g,-.25);for(let g of[-.51,-.246,-.027,.179,.5])t(g-.011,g+.011,-.268,.256,.01,.216,19);for(let g of[-1,1])t(.52*g-.018,.52*g+.018,-.249,.249,.172,.203,19),t(.52*g-.022,.52*g+.022,-.057,.057,.27,.39,25,13);t(.092,.231,-.07,.07,.815,.847,l),t(.124,.199,-.035,.035,.843,.854,x)}),e("cottage2",()=>{p(.02),R(.291,.02),R(-.319,-.48);for(let g of[-.507,-.13])t(g-.012,g+.012,-.494,.433,.008,.201,19);for(let g of[-.356,-.113,.124,.337])t(-.54,-.514,g-.059,g+.059,.042,.163,h),t(-.545,-.525,g-.049,g+.049,.055,.151,25,13);t(-.535,-.51,-.479,.453,.161,.192,19),t(.055,.185,.169,.31,.772,.814,l),t(.089,.154,.203,.27,.808,.821,x)}),e("church",()=>{for(let g of[-1,1]){let M=(N,z,W,Z)=>{let X=g*(.29+W);r(1,[N,X-.011,.616],z,z,.022,Z,{n:14})};M(-.725,.184,.01,P),M(-.725,.157,.028,x),M(-.725,.134,.046,c);let S=g*.352;s([-.725,S,.616],[-.773,S,.669],.012,E),s([-.725,S,.616],[-.664,S,.703],.01,E);for(let N of[-.867,-.585])t(N-.017,N+.017,g*.302-.013,g*.302+.013,.02,1.108,u);t(-.966,-.478,g*.301-.012,g*.301+.012,.788,.818,u)}t(-1.026,-.998,-.116,.116,.01,.389,l),t(-1.033,-1.013,-.092,.092,.012,.358,I),s([-.997,0,1.62],[-.997,0,1.89],.015,P,8),s([-.997,-.079,1.8],[-.997,.079,1.8],.012,P,8)}),i("retainingwall",()=>{t(-1.51,1.51,-1.51,1.51,-1.69,-.04,u),t(-1.522,1.522,-1.522,1.522,-.12,-.008,8);for(let g of[-.38,-.74,-1.1,-1.46])t(-1.515,1.515,-1.515,1.515,g,g+.034,9)});function w(g,M,S,N,z,W,Z=0,X=10,J=16){let ne=[g-N,M-z,S],fe=[g+N,M-z,S],j=[g+N,M+z,S],K=[g-N,M+z,S],ce=[g-N+Z,M,S+W],Me=[g+N-Z,M,S+W];n([ne,fe,Me,ce],J,X),n([j,K,ce,Me],J,X),n([fe,j,Me,Me],Z?J:c,Z?X:0),n([K,ne,ce,ce],Z?J:c,Z?X:0),t(g-N+Z-.012,g+N-Z+.012,M-.018,M+.018,S+W-.012,S+W+.023,J,X)}function D(g,M,S,N=.136,z=.23){t(g-N*.5-.018,g+N*.5+.018,M-.022,M+.008,S-.018,S+z+.018,h),t(g-N*.5,g+N*.5,M-.027,M-.021,S,S+z,25,13),t(g-.008,g+.008,M-.038,M-.026,S,S+z,c),t(g-N*.5,g+N*.5,M-.038,M-.026,S+z*.6,S+z*.6+.013,c),t(g-N*.5-.032,g+N*.5+.032,M-.058,M,S-.03,S-.012,u)}function b(g,M,S){t(g-.055,g+.055,M-.067,M+.067,S,S+.38,l),t(g-.069,g+.069,M-.084,M+.084,S+.32,S+.37,c),t(g-.041,g+.041,M-.05,M+.05,S+.38,S+.39,y)}i("lantern",()=>{a([[.078,0,E],[.078,.075,E],[.055,.1,E],[.041,.17,E],[.021,.66,E],[.036,.685,P],[.036,.708,P],[.087,.728,E]],{n:10}),a([[.054,.72,c],[.089,.903,c]],{n:6,k:13}),a([[.115,.9,E],[.116,.919,E],[.038,.971,E],[.009,1.016,P]],{n:8});for(let g=0;g<6;g++){let M=g*Math.PI/3,S=Math.cos(M),N=Math.sin(M);s([S*.061,N*.061,.72],[S*.094,N*.094,.909],.009,E,5)}});function T(g,M,S){for(let N of[-1,1]){let z=g*N;t(z-.011,z+.011,M-.106,M+.106,S-.145,S+.145,c),t(z-.018,z+.018,M-.086,M+.086,S-.121,S+.121,25,13),t(z-.031,z+.031,M-.01,M+.01,S-.133,S+.133,h),t(z-.031,z+.031,M-.105,M+.105,S+.018,S+.035,h),t(z-.052,z+.052,M-.119,M+.119,S-.167,S-.136,u)}}i("court",()=>{t(-1.15,1.15,-.52,.51,-.17,.07,u);for(let g=0;g<3;g++){let M=(g-1)*.745,S=g===1?1.13:.93;t(M-.37,M+.37,-.42,.43,.06,S,[d,l,c][g],g===0?9:0),t(M-.37,M+.37,-.44,.45,S-.05,S,c),t(M-.37,M+.37,-.439,.439,.51,.535,h),w(M,0,S,.388,.48,.36),b(M+.21,.13,S+.16);for(let N of[-1,1])D(M+N*.185,-.42,.6,.145,.215);D(M+.14,-.42,.185,.21,.23),t(M-.29,M-.072,-.45,-.415,.065,.445,h),t(M-.269,M-.09,-.46,-.446,.065,.427,g===1?m:x),t(M-.25,M-.11,-.472,-.45,.329,.407,24,13),t(M-.323,M-.048,-.513,-.438,.063,.103,8),r(1,[M-.113,-.492,.217],.014,.014,.033,28,{n:8}),t(M-.1,M+.1,-.31,-.06,S+.11,S+.32,c),w(M,-.185,S+.32,.125,.16,.09,0,6,x),t(M-.062,M+.062,-.323,-.308,S+.14,S+.27,y),t(M+.035,M+.245,-.51,-.43,.123,.179,I);for(let N=0;N<3;N++)t(M+.036+N*.073,M+.094+N*.073,-.492,-.445,.177,.222,N===1?28:27);for(let N of[-1,1])t(M+N*.181-.075,M+N*.181+.075,.43,.451,.64,.84,25,13);for(let N=1;N<7;N++){let z=N/7;s([M-.386,-.481*(1-z),S+.36*z],[M+.386,-.481*(1-z),S+.36*z],.009,16,5,.009,10)}r(0,[M-.385,-.477,S-.01],.021,.021,.77,x,{n:7}),r(2,[M+.332,-.456,.09],.018,.018,S-.09,x,{n:7})}for(let g of[-.205,.205])for(let M of[.32,.727])T(1.116,g,M);T(1.119,0,1.07)}),i("infirmary",()=>{t(-1.09,1.09,-.62,.65,-.19,.095,u),t(-1.04,1.04,-.55,.55,.09,1.19,l);for(let g of[.12,.64,1.14])t(-1.055,1.055,-.567,.56,g,g+.047,c);w(0,0,1.19,1.11,.63,.4,.48);for(let g of[-1,1]){for(let M of[.225,.76]){for(let S of[.48,.84])D(g*S,-.55,M,.191,.286);for(let S of[.24,.74])t(g*S-.105,g*S+.105,.55,.572,M,M+.27,24,13)}b(g*.82,.17,1.32),r(2,[g*.985,-.585,.12],.02,.02,1.06,m,{n:6}),s([g*.395,-.634,1.19],[g*.541,0,1.59],.015,v);for(let M=0;M<7;M++){let S=g*(.357+M*.097);t(S-.021,S+.021,-.602,-.556,1.091,1.14,c)}}for(let g of[-.32,0,.32])for(let M of[.36,.9])T(1.045,g,M);t(-.3,.3,-.76,.05,.09,1.56,c),t(-.173,.173,-.784,-.754,.095,.57,m),t(-.013,.013,-.798,-.78,.095,.57,h),t(-.25,.25,-.89,-.735,.58,.64,v);for(let g of[0,1,2])t(-.26,.26,-1.03+g*.09,-.76,.012,.05+g*.046,u);t(-.206,.206,-.776,-.755,.842,.965,m),t(-.063,.063,-.776,-.755,.705,1.098,m),t(-.323,.323,-.79,.09,1.155,1.21,u);for(let g of[-.142,0,.142])t(g-.043,g+.043,-.778,-.756,1.286,1.49,y);w(0,-.35,1.56,.357,.45,.28,.32,6,v),r(2,[0,-.35,1.83],.022,.013,.26,d,{n:8}),t(-.13,.14,-.362,-.344,2,2.035,d),n([[.109,-.37,1.959],[.215,-.37,2.016],[.215,-.37,2.016],[.109,-.37,2.073]],d);for(let g of[-1,1]){let M=g*.09;t(M-.057,M+.057,-.794,-.78,.354,.531,24,13),t(M-.054,M+.054,-.797,-.789,.155,.296,v),r(1,[g*.039,-.811,.326],.012,.012,.038,d,{n:8}),t(g*.23-.036,g*.23+.036,-.833,-.777,.418,.522,c,13),t(g*.23-.042,g*.23+.042,-.84,-.768,.522,.549,y)}}),i("garden",()=>{t(-1.18,1.18,-1.18,1.18,-.18,.068,A),t(-1.18,1.18,-.143,.143,.065,.076,2),t(-.143,.143,-1.18,1.18,.065,.079,2);for(let g of[-1,1])for(let M of[-.78,.78]){t(g*.389-.1,g*.389+.1,M-.205,M+.205,.04,.092,u);for(let S=-2;S<=2;S++)t(g*.389-.079,g*.389+.079,M+S*.071-.029,M+S*.071+.029,.09,.131,S%2===0?28:27)}a([[.53,.045,u],[.52,.087,u],[.425,.09,8],[.415,.22,8],[.44,.23,c],[.44,.253,c],[.364,.253,c],[.352,.204,f],[0,.204,f]],{n:32}),a([[.13,.2,m],[.11,.284,m],[.058,.362,v],[.045,.5,v],[.21,.54,v],[.215,.586,v],[0,.586,f]],{n:24}),a([[.059,.58,P],[.097,.63,v],[.088,.69,v],[.062,.727,v],[0,.74,P]],{n:16});for(let g=0;g<8;g++){let M=g*Math.PI/4,S=Math.cos(M),N=Math.sin(M),z=W=>[S*W*.31,N*W*.31,.586+.51*W-.9*W*W];for(let W=0;W<8;W++)s(z(W/8),z((W+1)/8),.012,f,6)}}),i("parkseat",()=>{for(let g of[-.2,.2])t(g-.019,g+.019,-.074,.092,0,.16,y),t(g-.019,g+.019,.072,.1,.15,.37,y),s([g,.07,.29],[g,-.08,.29],.014,E,6),s([g,-.08,.29],[g,-.08,.18],.014,E,6);for(let g=0;g<3;g++)t(-.26,.26,-.09+g*.06,-.038+g*.06,.155,.187,I),t(-.26,.26,.048,.077,.218+g*.059,.265+g*.059,I)})}var u_=i=>{let e=Math.imul(i^i>>>15,2246822519);return e=Math.imul(e^e>>>13,3266489917),((e^e>>>16)>>>0)/4294967296},me=(i,e)=>u_(Math.imul(i+1,73856093)^Math.imul(e+7,19349663)),f_=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],An=i=>i.map(f_),Ee=[1,1,1],dc=[An(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),An(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),An(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),An(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),An(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),An(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),An(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],uu=[An(["#b5543c"]),An(["#b5543c","#b9543a","#5c6670","#a94c37"]),An(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),An(["#ad5039","#5c6670","#a94c37","#b9543a"]),An(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),An(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),An(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],Rp=An(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),fu=An(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),d_={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},p_=[0,.8,.62,.28,.36,.26,.5],Cp=[.28,.42,.56,.7,.86,.95,1];var pc=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]];function $i(i,e){let t=i.core||i.b.length,n=Math.max(2,Math.min(t,Math.round(t*(.62*Cp[e.age]+.38*Math.min(1,Math.sqrt(e.grown))))));if(!e.districts?.length)return n;let s=Math.max(0,...(i.addresses||[]).slice(0,e.districts.length));return Math.min(i.b.length,Math.max(n+2*e.districts.length,s+1))}var za={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function du(i,e,t){let n=[],s=[],r=[],a=[],o=i.towns,l=(c,h,v,m,x,y=1,u=0,d=Ee,f=Ee,A=13,I=0)=>n.push({key:c,m:h,x:v,y:m,z:x,s:y,a:u,A:d,B:f,t:A,seed:I});return o.forEach((c,h)=>{let v=e.areas[h],m=Math.cos(c.a/1e3),x=Math.sin(c.a/1e3),y=$i(c,v),u=c.core||c.b.length,d=v.age,f=h*997,A=fc(c,v),I=(D,b,T)=>[D[0]/100+b*m-T*x,D[1]/100+b*x+T*m,D[2]/100];for(let D=0;D<y;D++){let b=c.b[D],T=b[3],g=b[5]+f,M=b[4]===15,S=0;for(;S<d&&D>=Cp[S]*u;)S++;let N=Math.min(S,d);for(let j=N+1;j<=d;j++)(me(g,j)<p_[j]*(T===1&&j<6&&j>3?.45:1)||T===4&&j>N)&&(N=j);let z=`p${h}.${D}`;D>=u&&l(z+"foundation","retainingwall",...I(b,0,0),1,c.a/1e3,Ee,Ee,h);for(let j=0;j<4;j++)if(b[4]>>j&1){let[K,ce,Me]=I(b,0,0);s.push({key:z+j,x:K,y:ce,z:Me,s:1.525,a:c.a/1e3+[0,1,2,3][j]*Math.PI/2,age:d,zone:T===5&&!v.rail?2:T,seed:me(g,40),t:h})}if(((D&1)===0||u<8)&&a.push([b[0]/100,b[1]/100,b[2]/100+.8,h]),A.has(D)){Ap(c,b,A.get(D),h,v,l,me,t),D&1&&u>=8&&a.push([b[0]/100,b[1]/100,b[2]/100+.8,h]);continue}let W=j=>dc[N][Math.floor(me(g,60+j)*dc[N].length)],Z=j=>uu[N][Math.floor(me(g,80+j)*uu[N].length)];if(T===0){let[j,K,ce]=I(b,.05,.72);l(z+"c",d>1&&u>14?"church2":"church",j,K,ce,.92,c.a/1e3,Ee,Ee,h);let[Me,Ae,be]=I(b,0,-.55);d<4?l(z+"m","market",Me,Ae,be,1.05,c.a/1e3,Ee,Ee,h):l(z+"m","statue",Me,Ae,be,1.1,0,Ee,Ee,h);for(let ye=0;ye<(t?3:6);ye++){let[je,Pe,nt]=I(b,-1.05+ye*.42,-1.08);l(z+"t"+ye,"tree1",je,Pe,nt,.62,0,Ee,Ee,h,me(g,ye))}if(e.t>5){let[ye,je,Pe]=I(b,-.88,.06);l(z+"x","fir",ye,je,Pe,1,0,Ee,Ee,h,.5)}if(e.t>4)for(let ye=0,je=Math.abs(m)>.707;ye<5;ye++){let[Pe,nt,yt]=je?I(b,.98,-.98+ye*.16):I(b,-.98+ye*.16,-.98);l(z+"y"+ye,ye%2?"bikeb":"bike",Pe,nt,yt,.56,c.a/1e3+(je?0:-Math.PI/2)+(me(g,ye+91)-.5)*.3,Rp[Math.floor(me(g,ye+92)*Rp.length)],Ee,h,me(g,ye))}continue}if(v.ride>3&&T<4&&M&&D%3===1){let[j,K,ce]=I(b,1.17,D%2?.58:-.58);l(z+"ch","charger",j,K,ce,1.15,c.a/1e3,Ee,Ee,h)}if(T===5&&v.rail){let[j,K,ce]=I(b,0,.25);l(z+"s","station",j,K,ce,1,c.a/1e3,Ee,Ee,h);let[Me,Ae,be]=I(b,-.75,-.75);l(z+"h",d<2?"house1":d<4?"row3":"funkis",Me,Ae,be,.95,c.a/1e3,W(1),Z(1),h,me(g,3));let[ye,je,Pe]=I(b,.75,-.72);l(z+"h2",d<2?"house2":d<5?"row2":"office",ye,je,Pe,.95,c.a/1e3,W(2),Z(2),h,me(g,4));continue}let X=T===5?2:T,J=d_[X][N].split(" "),ne=J[Math.floor(me(g,N*7+1)*J.length)],fe=Math.floor(me(g,5)*4)*Math.PI/2;if(D===2&&d>1&&X===1&&M&&u>9){let[j,K,ce]=I(b,0,.5);l(z+"th","townhall",j,K,ce,1.25,c.a/1e3,Ee,Ee,h,me(g,2));for(let Me=0;Me<4;Me++){let[Ae,be,ye]=I(b,-.9+Me*.6,-.75);l(z+"t"+Me,"tree2",Ae,be,ye,.7,0,Ee,Ee,h,me(g,Me))}continue}if(ne[0]==="+"&&M){let j=ne.slice(1),[K,ce,Me]=I(b,0,0),Ae=["factory","hall","hallpv"].includes(j),be=c.a/1e3+(Ae?me(g,9)<.5?0:Math.PI:fe);if(Ae){let[ye,je]=I(b,0,.42);l(z+"b",j,ye,je,Me,.98,be,W(0),Z(0),h,me(g,3));let[Pe,nt]=I(b,-.7,-.95);l(z+"b2",d<3?"workshop":d<6?"tanks":"battery",Pe,nt,Me,d<3?.8:.62,c.a/1e3,W(1),Z(1),h,me(g,4))}else l(z+"b",j,K,ce,Me,j==="farm"?1:.98,be,W(0),Z(0),h,me(g,3));if(j==="block")for(let ye=0;ye<(t?1:3);ye++){let je=me(g,ye+50)*6.3,[Pe,nt,yt]=I(b,(.12+.2*ye)*Math.cos(je),(.12+.2*ye)*Math.sin(je));l(z+"t"+ye,ye===1?"tree2":"tree1",Pe,nt,yt,.62+.3*me(g,ye+53),0,Ee,Ee,h,me(g,ye+56))}if(za[j]&&v.stack>0&&r.push({i:h,m:j,x:K,y:ce,z:Me,a:be,s:.98,p:v.stack*za[j],d:v.stackd,w:[K,ce]}),j==="farm")for(let ye=0;ye<2;ye++){let[je,Pe,nt]=I(b,-1.1+2.2*ye,-1.05+me(g,ye)*.5);l(z+"t"+ye,"tree1",je,Pe,nt,1,0,Ee,Ee,h,me(g,ye+20))}continue}if(ne[0]==="="&&M){for(let j=0;j<2;j++){let[K,ce,Me]=I(b,0,j?.66:-.6);l(z+"b"+j,ne.slice(1),K,ce,Me,.98,c.a/1e3,W(j),Z(j),h,me(g,j+3))}for(let j=0;j<4;j++){let[K,ce,Me]=I(b,-1+j*.66,.05);l(z+"t"+j,"tree1",K,ce,Me,.85,0,Ee,Ee,h,me(g,j))}continue}if(M&&X>0&&X<4&&me(g,71)<(t?.45:.7)){let[j,K,ce]=I(b,(me(g,72)-.5)*.34,(me(g,73)-.5)*.34);l(z+"sn","snowman",j,K,ce,.8,me(g,74)*1.6-.8,Ee,Ee,h,.5)}for(let j=0;j<4;j++){if(!(b[4]>>j&1))continue;let K=J[Math.floor(me(g,j*11+N*3+2)*J.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(K)&&(K=X===4?N<3?"workshop":"silo":J.find(Pe=>!/^[+=.]/.test(Pe))||"house1");let ce=N===0?.22:.05,[Me,Ae,be]=I(b,pc[j][0]+(me(g,j+30)-.5)*ce,pc[j][1]+(me(g,j+34)-.5)*ce),ye=N===0?(me(g,j+50)-.5)*1.1:0,je=c.a/1e3+(j<2?0:Math.PI)+ye;if(K==="."){for(let Pe=0;Pe<(t?1:3);Pe++)l(z+j+"g"+Pe,me(g,Pe+j*5)<.5?"tree1":"tree2",Me+(me(g,Pe+j*9+90)-.5)*.9,Ae+(me(g,Pe+j*9+95)-.5)*.9,be,.85+.4*me(g,Pe+70),0,Ee,Ee,h,me(g,Pe+71));continue}if(l(z+j,K,Me,Ae,be,N===0?1.04:.98,je,W(j),Z(j),h,me(g,j+13)),za[K]&&v.stack>0&&r.push({i:h,m:K,x:Me,y:Ae,z:be,a:je,s:.98,p:v.stack*za[K],d:v.stackd}),j===0&&v.hearth>0&&N<5&&(D&1)===0&&r.push({i:h,x:Me+.15*m,y:Ae+.15*x,z:be+[.82,.95,1.45,1.3,1.3][N],r:.055,p:v.hearth,d:v.hearthd}),!t&&(d===0||d>4||j===1&&X>1)){let[Pe,nt,yt]=I(b,pc[j][0]*1.86,pc[j][1]*1.86);l(z+j+"t",d===0?"tree2":"tree1",Pe,nt,yt,.62+.3*me(g,j+44),0,Ee,Ee,h,me(g,j+45))}}}if(d>1){let D=c.b[Math.min(u-1,Math.round(u*.55))];if(D[3]<4&&y>u*.55){let[b,T,g]=I(D,1.36,1.36);l(`w${h}`,"watertower",b,T,g,1.05,0,Ee,Ee,h)}}if(d>3&&u>12){let[D,b,T]=I(c.b[Math.min(y,u)-1],-1.3,1.3);l(`tv${h}`,"mast",D,b,T,1.2,.4,Ee,Ee,h)}yp(c,v,e,h,l,me,t),c.s.H.forEach((D,b)=>{let T=D[0]/100,g=D[1]/100,M=D[2]/100,S=D[3]/1e3;l(`f${h}.${b}`,"farm",T,g,M,.95,S,dc[0][b%3],d>1&&me(f,b+77)<.18+d*.12?uu[1][b%3?0:1]:Ee,h,me(f,b+90)),d>3&&l(`fs${h}.${b}`,"silo",T+1.35,g+.3,M,.6,S,Ee,Ee,h);for(let N=0;N<(t?2:4);N++)l(`ft${h}.${b}.${N}`,"tree1",T-1.3+me(f+b,N)*.4,g-.9+N*.55,M,1.15,0,Ee,Ee,h,me(f+b,N+9))});let P=(D,b)=>{let T=D[b];return T&&[T[0]/100,T[1]/100,(T[2]??0)/100,(T[3]??0)/1e3]},E=(D,b,T,g,M,S=0,N=0)=>{let z=P(T,g);if(z)return l(`${D}${h}.${g}`,b,z[0],z[1],z[2],M,z[3],dc[1][3],Ee,h,me(f,g)),S>0&&r.push({i:h,m:b,x:z[0],y:z[1],z:z[2],a:z[3],s:M,p:S,d:N}),z},R=v.k,p=c.s,w=new Set;for(let[D,b]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let T=R[D];if(!T)continue;let[g,M,S]=T;for(let N=0;N<g;N++)w.add(b+4*N)&&E(D,S?"power1":D,p.S,b+4*N,S?M*1.05:M,(v.burn[D]||0)*za[D],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[D])}for(let[D,b,T]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let g=R[D];if(g)for(let M=0;M<Math.min(g[0],T?2:1);M++)E(D,D,p.X,b+M*T,g[1])}for(let[D,b]of[["nuclear",p.N],["abroad",p.C],["solheat",p.T],["geo",p.G],["soec",p.Y],["char",p.K]]){let T=R[D];if(!(!T||!b))for(let g=0;g<Math.min(T[0],b.length);g++)E(D,D,b,g,T[1])}wp(R,p.S,w,h,E,a);for(let D=0;D<(R.wet||0);D++)E("wet","wet",p.L,D,1);v.net&&E("net",v.net==="hp"?"heatpumps":v.net==="wood"?"woodst":v.net==="gas"?"gasst":"power1",p.X,p.X.length-1,v.net==="hp"?1:.62,v.net==="hp"?0:.35,v.net==="coal"?.6:.15);for(let D=0;D<(R.windmill||0);D++){let b=E("mill","mill",p.M,D,1);b&&l(`mills${h}.${D}`,"sails",b[0]+Math.sin(b[3])*.36,b[1]-Math.cos(b[3])*.36,b[2]+1.62,1,b[3],Ee,Ee,h,me(f,D+5))}for(let D=0;D<(R.watermill||0);D++){let b=E("wm","watermill",p.R,D,1.05);b&&l(`wmw${h}.${D}`,"wheel",b[0]-.63*Math.cos(b[3]),b[1]-.63*Math.sin(b[3]),b[2]+.21,1.05,b[3],Ee,Ee,h,me(f,D+5))}for(let D=0;D<(R.turbine||0);D++)E("hy","hydro",p.R,p.R.length-1-D,1.05);for(let D=0;D<(R.biogas||0);D++)E("bio","biogas",p.B,D,1);for(let D=0;D<(R.sun||0);D++)E("pv","solar",p.P,D,1.05);(R.wind||[]).forEach((D,b)=>{let T=P(p.W,b);if(!T)return;let g=e.yaw+T[3]*.25,M=D<0?"tower0":"tower",S=i.hub[M],N=Math.abs(D);l(`wt${h}.${b}`,M,T[0],T[1],T[2],N,g,Ee,Ee,h,me(f,b)),l(`wb${h}.${b}`,D<0?"vanes":"blades",T[0]-S[1]*-Math.sin(g)*N,T[1]+S[1]*Math.cos(g)*N,T[2]+S[2]*N,N,g,Ee,Ee,h,me(f,b+300))}),(R.sea||[]).forEach((D,b)=>{let T=p.O[b];if(!T)return;let g=e.yaw+(me(f,b)-.5)*.12,M=i.hub.towersea,S=T[0]/100,N=T[1]/100;l(`ot${h}.${b}`,"towersea",S,N,0,D,g,Ee,Ee,13,me(f,b)),l(`ob${h}.${b}`,"blades",S+M[1]*Math.sin(g)*-D,N+M[1]*Math.cos(g)*D,M[2]*D,D*1.06,g,Ee,Ee,13,me(f,b+300))});for(let D=0;D<(R.forest||0);D++){let b=P(p.F,D);if(!b)continue;let T=t?9:19;for(let g=0;g<T;g++){let M=1.75*Math.sqrt((g+.5)/T),S=g*2.4+D;l(`wo${h}.${D}.${g}`,me(f+D,g)<.45?"pine":"tree1",b[0]+M*Math.cos(S),b[1]+M*Math.sin(S),b[2],1.05+.5*me(f+D,g+40),0,Ee,Ee,h,me(f+D,g+60))}}}),e.store&&e.store.forEach((c,h)=>c&&l(`ccs${h}`,"platform",i.ccs[h][0],i.ccs[h][1],0,1.25,.3,Ee,Ee,13)),{out:n,plots:s,smoke:r,glow:a}}function Pp(i,e){let t=[],n=[],s=[],r=[],a=[],o=[],l=[],c=e["m.P"].length/3,h=e["m.I"].length,v=b=>Math.round(b/8*32767),m=(b,T,g,M,S)=>{let N=c+t.length/3;for(let[z,W]of b.entries())t.push(v(W[0]),v(W[1]),v(W[2])),n.push(T[0]*127,T[1]*127),s.push(g),r.push(M),a.push(S[z]),o.push(0,0);l.push(N,N+1,N+2,N,N+2,N+3)},x=(b,T,g,M,S,N,z,W=0,Z=0,X=150)=>{let J=b+Z,ne=T-Z,fe=g+Z,j=M-Z,K=[X,X,245,245];m([[b,g,S],[T,g,S],[ne,fe,N],[J,fe,N]],[0,-1],z,W,K),m([[T,g,S],[T,M,S],[ne,j,N],[ne,fe,N]],[1,0],z,W,K),m([[T,M,S],[b,M,S],[J,j,N],[ne,j,N]],[0,1],z,W,K),m([[b,M,S],[b,g,S],[J,fe,N],[J,j,N]],[-1,0],z,W,K),m([[J,fe,N],[ne,fe,N],[ne,j,N],[J,j,N]],[0,0],z,W,[255,255,255,255])},y=([b,T,g])=>{let M=Math.abs(b)+Math.abs(T)+Math.abs(g);return b/=M,T/=M,g>=0?[b,T]:[(1-Math.abs(T))*(b<0?-1:1),(1-Math.abs(b))*(T<0?-1:1)]},u=(b,T,g,M)=>{let S=c+t.length/3;for(let N=0;N<2;N++)for(let z=0;z<b;z++){let[W,Z,X]=T(z,N);t.push(v(W[0]),v(W[1]),v(W[2])),n.push(Z[0]*127,Z[1]*127),s.push(g),r.push(M),a.push(X),o.push(0,0)}for(let N=0;N<b;N++){let z=(N+1)%b;l.push(S+N,S+z,S+b+z,S+N,S+b+z,S+b+N)}},d=0,f=(b,T)=>{let g=d=h+l.length;T(),i.models[b]={i:[g,h+l.length-g],f:[40,20]}},A=(b,T)=>{let g=i.models[b],[M,S]=g.i,N=h+l.length;for(let z=M;z<M+S;z++)l.push(e["m.I"][z]);T(),g.i=[N,h+l.length-N]},I=b=>{let T=i.pal.indexOf(b);return T<0?i.pal.push(b)-1:T},P=(b,T,g=0,M=235)=>{let S=b[0],N=b[1],z=b[3],W=[N[0]-S[0],N[1]-S[1],N[2]-S[2]],Z=[z[0]-S[0],z[1]-S[1],z[2]-S[2]];m(b,y([W[1]*Z[2]-W[2]*Z[1],W[2]*Z[0]-W[0]*Z[2],W[0]*Z[1]-W[1]*Z[0]]),T,g,[M,M,M,M])},E=(b,{x:T=0,y:g=0,z:M=0,f:S=1,n:N=12,k:z=0,sx:W=1,sy:Z=1,col:X}={})=>{let J=b.map((ne,fe)=>{let j=b[Math.max(0,fe-1)],K=b[Math.min(b.length-1,fe+1)],ce=K[1]-j[1],Me=j[0]-K[0],Ae=Math.hypot(ce,Me)||1;return[ce/Ae,Me/Ae]});if(!X){for(let ne=0;ne<b.length-1;ne++)u(N,(fe,j)=>{let K=ne+j,ce=fe/N*6.28319;return[[T+S*W*b[K][0]*Math.cos(ce),g+S*Z*b[K][0]*Math.sin(ce),M+S*b[K][1]],y([J[K][0]*Math.cos(ce)/W,J[K][0]*Math.sin(ce)/Z,J[K][1]+1e-4]),M+S*b[K][1]<.03?170:245]},b[ne][2],Array.isArray(z)?z[ne]:z);return}for(let ne=0;ne<b.length-1;ne++)for(let fe=0;fe<N;fe++){let j=[fe/N*6.28319,(fe+1)/N*6.28319],K=(ye,je)=>[T+S*W*b[je][0]*Math.cos(ye),g+S*Z*b[je][0]*Math.sin(ye),M+S*b[je][1]],ce=(ye,je)=>y([J[je][0]*Math.cos(ye)/W,J[je][0]*Math.sin(ye)/Z,J[je][1]+1e-4]),Me=X?X(ne,(j[0]+j[1])/2):b[ne][2],Ae=c+t.length/3,be=[[j[0],ne],[j[1],ne],[j[1],ne+1],[j[0],ne+1]];for(let[ye,je]of be){t.push(...K(ye,je).map(v));let Pe=ce(ye,je);n.push(Pe[0]*127,Pe[1]*127),s.push(Me),r.push(Array.isArray(z)?z[ne]:z),a.push(M+S*b[je][1]<.03?170:245),o.push(0,0)}l.push(Ae,Ae+1,Ae+2,Ae,Ae+2,Ae+3)}},R=(b,T,g,M,S,N,{n:z=10,k:W=0,cap:Z=N}={})=>{let X=(fe,j,K)=>{let ce=[0,0,0];return ce[b]=K,ce[(b+1)%3]=j*Math.cos(fe),ce[(b+2)%3]=j*Math.sin(fe),[T[0]+ce[0],T[1]+ce[1],T[2]+ce[2]]},J=fe=>{let j=[0,0,0];return j[(b+1)%3]=Math.cos(fe),j[(b+2)%3]=Math.sin(fe),y(j)},ne=fe=>{let j=[0,0,0];return j[b]=fe,y(j)};u(z,(fe,j)=>{let K=fe/z*6.28319;return[X(K,j?M:g,j?S:0),J(K),225]},N,W);for(let[fe,j,K]of[[g,0,-1],[M,S,1]]){if(Z<0||fe<1e-4)continue;let ce=c+t.length/3,Me=ne(K);for(let Ae=0;Ae<z;Ae++)t.push(...X(Ae/z*6.28319,fe,j).map(v)),n.push(Me[0]*127,Me[1]*127),s.push(Z),r.push(0),a.push(235),o.push(0,0);for(let Ae=1;Ae<z-1;Ae++)K>0?l.push(ce,ce+Ae,ce+Ae+1):l.push(ce,ce+Ae+1,ce+Ae)}},p=(b,T,g,M,S=5,N=g,z=0)=>{let W=[T[0]-b[0],T[1]-b[1],T[2]-b[2]],Z=Math.hypot(...W)||1;W.forEach((K,ce)=>W[ce]=K/Z);let X=Math.abs(W[2])<.9?[0,0,1]:[1,0,0],J=(K,ce)=>[K[1]*ce[2]-K[2]*ce[1],K[2]*ce[0]-K[0]*ce[2],K[0]*ce[1]-K[1]*ce[0]],ne=J(X,W),fe=Math.hypot(...ne);ne.forEach((K,ce)=>ne[ce]=K/fe);let j=J(W,ne);u(S,(K,ce)=>{let Me=K/S*6.28319,Ae=Math.cos(Me),be=Math.sin(Me),ye=[0,1,2].map(nt=>ne[nt]*Ae+j[nt]*be),je=ce?T:b,Pe=ce?N:g;return[ye.map((nt,yt)=>je[yt]+nt*Pe),y(ye),235]},M,z)},w=b=>{let T=Math.cos(b),g=Math.sin(b),M=l[d-h]-c,S=1e9;for(let N=M;N<t.length/3;N++){let z=t[3*N],W=t[3*N+2];t[3*N]=Math.round(z*T-W*g),t[3*N+2]=Math.round(z*g+W*T),S=Math.min(S,t[3*N+2]);let Z=n[2*N]/127,X=n[2*N+1]/127,J=1-Math.abs(Z)-Math.abs(X);J<0&&([Z,X]=[(1-Math.abs(X))*(Z<0?-1:1),(1-Math.abs(Z))*(X<0?-1:1)]);let ne=y([Z*T-J*g,X,Z*g+J*T]);n[2*N]=ne[0]*127,n[2*N+1]=ne[1]*127}for(let N=M;N<t.length/3;N++)t[3*N+2]-=S};function D(){if(c+t.length/3>65535)throw new Error("too many corners: "+(c+t.length/3));let b=(T,g,M)=>{let S=new g(e[T].length+M.length);S.set(e[T]),S.set(M,e[T].length),e[T]=S};b("m.P",Int16Array,t),b("m.N",Int8Array,n),b("m.C",Uint8Array,s),b("m.K",Uint8Array,r),b("m.S",Uint8Array,a),b("m.U",Int8Array,o),b("m.I",Uint16Array,l)}return{P:t,N:n,C:s,K:r,S:a,U:o,I:l,v0:c,q:v,oct:y,quad:m,box:x,face:P,round:E,tube:R,rod:p,make:f,decorate:A,lean:w,hue:I,done:D}}function pu(i,e=!1){let{idx:t,n}=i,s=new Uint8Array((n+t.length)*16);s.set(i.points);let r=new Int8Array(s.buffer),a=new Uint16Array(s.buffer),o=new Float32Array(3*n);for(let A=0;A<n;A++){let I=r[A*16+6]/127,P=r[A*16+7]/127,E=1-Math.abs(I)-Math.abs(P);if(E<0){let p=I;I=(1-Math.abs(P))*(p<0?-1:1),P=(1-Math.abs(p))*(P<0?-1:1)}let R=1/Math.hypot(I,P,E);o[3*A]=I*R,o[3*A+1]=P*R,o[3*A+2]=E*R}let l=new Map,c=new Uint32Array(t.length*4),h=((e?.046:.072)*8191/i.span)**2,v=n,m=0;function x(A,I){let P=A<I?A*n+I:I*n+A,E=l.get(P);if(E!==void 0)return E;let R=16*A,p=16*I,w=8*A,D=8*I,b=a[D]-a[w],T=a[D+1]-a[w+1],g=a[D+2]-a[w+2];if(b*b+T*T+g*g<h)return-1;let M=A*3,S=I*3,N=o[M],z=o[M+1],W=o[M+2],Z=o[S],X=o[S+1],J=o[S+2],ne=N*Z+z*X+W*J;if(ne<.4||ne>.99975)return-1;let fe=s[R+12],j=s[R+13],K=s[p+12],ce=s[p+13],Me=fe,Ae=j,be=s[R+14],ye=s[p+14];if(fe===j||be===255)if(be=255,fe===K)Ae=ce;else if(fe===ce)Ae=K,ye=255-ye;else if(K===ce||ye===255)Ae=K,ye=0;else return-1;else if(K===ce||ye===255){if(K!==fe&&K!==j)return-1;ye=K===fe?255:0}else if(K===j&&ce===fe)ye=255-ye;else if(K!==fe||ce!==j)return-1;let je=v++,Pe=je*16,nt=(N*b+z*T+W*g)*.125,yt=(Z*b+X*T+J*g)*.125;for(let vt=0;vt<3;vt++){let Un=(a[w+vt]+a[D+vt])*.5-nt*o[M+vt]+yt*o[S+vt];a[8*je+vt]=Math.max(0,Math.round(Un))}let pt=N+Z,qt=z+X,Xt=W+J,dn=Math.abs(pt)+Math.abs(qt)+Math.abs(Xt);if(pt/=dn,qt/=dn,Xt<0){let vt=pt;pt=(1-Math.abs(qt))*(vt<0?-1:1),qt=(1-Math.abs(vt))*(qt<0?-1:1)}r[Pe+6]=Math.round(127*pt),r[Pe+7]=Math.round(127*qt);for(let vt=8;vt<12;vt++)s[Pe+vt]=Math.round((s[R+vt]+s[p+vt])*.5);return s[Pe+12]=Me,s[Pe+13]=Ae,s[Pe+14]=Math.round((be+ye)*.5),l.set(P,je),je}function y(A,I,P){c[m++]=A,c[m++]=I,c[m++]=P}function u(A,I,P,E){y(A,E,P),y(E,I,P)}function d(A,I,P,E,R){y(E,I,R),y(A,E,P),y(E,R,P)}let f=new Map;for(let[A,I,P]of i.chunks){let E=m;for(let R=I;R<I+P;R+=3){let p=t[R],w=t[R+1],D=t[R+2],b=x(p,w),T=x(w,D),g=x(D,p);b>=0&&T>=0&&g>=0?(y(p,b,g),y(b,w,T),y(g,T,D),y(b,T,g)):b>=0&&T>=0?d(p,w,D,b,T):T>=0&&g>=0?d(w,D,p,T,g):g>=0&&b>=0?d(D,p,w,g,b):b>=0?u(p,w,D,b):T>=0?u(w,D,p,T):g>=0?u(D,p,w,g):y(p,w,D)}f.set(I,[E,m-E])}return{points:s.slice(0,16*v),idx:c.slice(0,m),ranges:f,n:v}}var Zi=0,Ys=1,gc=2,ka=3,Ip=4,As=5,vc=6,mu=7;var mc=6.2;function Lp(i,{mesh:e,own:t,small:n}){let s=pu(i,!0),r=s.n,a=s.points,o=new Uint8Array(a.length),l=i.bones.map(I=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[I]||[0,0,0]);o.set(a);for(let I=0;I<r;I++){let P=I*16,E=a[P+14]/255,R=[0,0,0,0,0],p=[0,0,0,0,0],w=0;for(let[b,T]of[[a[P+12],E],[a[P+13],1-E]]){let[g,,M]=l[b];R[g]+=T,p[g]+=M*T,b>0&&b<9&&(w+=T)}let D=0;for(let b=1;b<5;b++)R[b]>(D?R[D]:0)&&(D=b);o[P+12]=D,o[P+13]=255*(D>2?Math.abs(R[3]-R[4]):R[D]),o[P+14]=255*p[D],o[P+15]=255*w}let c=new Pi(new Uint16Array(o.buffer),8),h=new Pi(o,16),v=new ii(c,3,0,!0),m=new Pi(new Int8Array(o.buffer),16),x=new ii(m,2,6,!0),y=new ii(h,4,8,!0),u=new ii(h,4,12,!1),d=new dt(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),f={},A=n?90:150;for(let[I,P,E]of i.chunks){let R=new Yi,p=i.joints[I],w=S=>{let N=new ys(new Float32Array(A*4),4);return N.setUsage(Lr),R.setAttribute(S,N),N},D=(S,N)=>[(p[S+"R"][1]+p[S+"L"][1])/2,(p[S+"R"][2]+p[S+"L"][2])/2],[b,T]=s.ranges.get(P),g=new(s.n>65535?Uint32Array:Uint16Array)(E+T);g.set(i.idx.subarray(P,P+E)),g.set(s.idx.subarray(b,b+T),E),R.setIndex(new St(g,1)),R.setAttribute("position",v),R.setAttribute("aO",x),R.setAttribute("aC",y),R.setAttribute("aB",u);let M={c:0,g:R,P:w("iP"),R:w("iR"),A:w("iA")};M.m=e(R,t(Fd,ru,{uL:{value:d},uJ:{value:new dt(...D("S"),...D("E"))},uK:{value:new dt(...D("H"),...D("K"))}}),1),R.instanceCount=0,M.m.visible=!1,f[I]=M,M.m.onBeforeRender=(S,N,z)=>{let W=M.P.array,Z=z.position,X=S.domElement.height*z.projectionMatrix.elements[5]*mc/(n?104:80),J=!1;for(let ne=0;ne<4*M.c;ne+=4)if((Z.x-W[ne])**2+(Z.y-W[ne+1])**2+(Z.z-W[ne+2])**2<(W[ne+3]*X)**2){J=!0;break}R.setDrawRange(J?E:0,J?T:E)}}return{has:I=>!!f[I],kinds:Object.keys(f),clear(){for(let I in f)f[I].c=0},add(I,P,E,R,p,w,D=0,b=0,T=[.6,.6,.6],g=13){let M=f[I];if(!M||M.c>=A)return;let S=4*M.c++;M.P.array.set([P,E,R,p/mc],S),M.R.array.set([Math.cos(w),Math.sin(w),b%6283.1853,D],S),M.A.array.set([T[0],T[1],T[2],g],S)},flush(){for(let I in f){let P=f[I];if(P.g.instanceCount=P.c,P.m.visible=P.c>0,P.c)for(let E of[P.P,P.R,P.A])E.clearUpdateRanges(),E.addUpdateRange(0,P.c*4),E.needsUpdate=!0}}}}function Np(i,{mesh:e,own:t,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let h=pu(s),v=new tn,m=h.points,x=new Pi(new Uint16Array(m.buffer,m.byteOffset,m.length/2),8),y=new Pi(m,16),u=new Pi(new Int8Array(m.buffer,m.byteOffset,m.length),16),d=new Uint32Array(s.idx.length+h.idx.length);return d.set(s.idx),d.set(h.idx,s.idx.length),v.userData.ranges=h.ranges,v.setAttribute("position",new ii(x,3,0,!0)),v.setAttribute("aO",new ii(u,2,6,!0)),v.setAttribute("aC",new ii(y,4,8,!0)),v.setAttribute("aB",new ii(y,4,12,!1)),v.setIndex(new St(d,1)),v})()),a=new Float32Array(252),o={uL:{value:new dt(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:a},uAt:{value:new dt},uTo:{value:new dt}},l=t(Od,Bd,o),c=[0,1,2,3,4].map(()=>{let h=e(r,l,1);return h.visible=!1,h});return{P:i,show(h,v,m,x,y,u,d){i.matrices(d).forEach((A,I)=>a.set(A,I*12)),o.uAt.value.set(h,v,m,x/mc),o.uTo.value.set(Math.cos(y),Math.sin(y),u,0);let f=i.parts();c.forEach((A,I)=>{A.visible=!!f[I],f[I]&&(A.range=f[I])})},ready(){c.forEach(h=>h.onBeforeRender=(v,m,x)=>{let[y,u]=h.range,d=x.position,f=o.uAt.value;if(v.domElement.height*x.projectionMatrix.elements[5]*f.w*mc>220*Math.hypot(d.x-f.x,d.y-f.y,d.z-f.z)){let[I,P]=r.userData.ranges.get(y);r.setDrawRange(s.idx.length+I,P)}else r.setDrawRange(y,u)})},hide(){c.forEach(h=>h.visible=!1)},gone(){c.forEach(h=>n.remove(h)),l.dispose()}}}var Dp=(i,e,t)=>i<e?e:i>t?t:i;function Up({box:i,quad:e,make:t}){t("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),t("ring",()=>{for(let a=0;a<28;a++){let o=a/28*6.28319,l=(a+1)/28*6.28319,c=Math.cos,h=Math.sin;e([[.8*c(o),.8*h(o),0],[1*c(o),1*h(o),0],[1*c(l),1*h(l),0],[.8*c(l),.8*h(l),0]],[0,0],29,0,[255,255,255,255])}}),t("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,a=.71,o=.3,l=.12;for(let[c,h,v,m]of[[0,o,0,(a-l)/2],[0,o,(a+l)/2,a],[o+l,r,0,(a-l)/2],[o+l,r,(a+l)/2,a]])i(n+c,n+h,-.012,.012,s+v,s+m,27,0,0,235);i(n+o,n+o+l,-.014,.014,s,s+a,0,0,0,240),i(n,n+r,-.013,.013,s+(a-l)/2,s+(a+l)/2,0,0,0,240)})}function xu(i,e,t){let n=i.models[t];if(n.size)return n.size;let[s,r]=n.i,a=e["m.I"],o=e["m.P"],l=0,c=0;for(let h=s;h<s+r;h++){let v=a[h]*3;l=Math.max(l,o[v+2]),c=Math.max(c,Math.abs(o[v]),Math.abs(o[v+1]))}return n.size=[l/32767*8,c/32767*8]}var Va=3.05,Fp=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function m_(i,e,t){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=m=>{let x=m[0]/100-r,y=m[1]/100-a;return[Math.round((x*n+y*s)/Va),Math.round((-x*s+y*n)/Va)]},l=new Map,c=(m,x)=>m*4096+x,h=(m,x,y)=>{let u=c(m,x),d=l.get(u);if(!d){let f=(m-.5)*Va,A=(x-.5)*Va;l.set(u,d={x:r+f*n-A*s,y:a+f*s+A*n,z:y,to:new Set})}return d},v=[];for(let m=0;m<e;m++){let x=i.b[m],[y,u]=o(x),d=x[2]/100,f=[h(y,u,d),h(y+1,u,d),h(y+1,u+1,d),h(y,u+1,d)];for(let A=0;A<4;A++){let I=f[(A+1)%4];t([f[A].x,f[A].y],[I.x,I.y])&&(f[A].to.add(I),I.to.add(f[A]))}v.push({z:x[3],q:f})}return{B:v,all:[...l.values()].filter(m=>m.to.size)}}function g_(i,e){if(i===e)return[i];let t=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let a=n[r];if(a===e)break;for(let o of a.to)t.has(o)||(t.set(o,a),n.push(o))}if(!t.has(e))return null;let s=[];for(let r=e;r;r=t.get(r))s.push(r);return s.reverse()}var gu=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],vu=i=>i<5?0:i<10?1:i<14?2:3,_u=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function Op(i,e,t,n,s=0,r=()=>!0,a=()=>!0){let o=$i(i,e),l=m_(i,o,a),c=l.B.filter(f=>f.z>0&&f.z<4||f.z===5),h=l.B.filter(f=>f.z===4||f.z===0||f.z===1),v=[],m=Fp[e.age<2?0:e.age<4?1:2],x=[...i.s.H.slice(0,e.age<3?7:3),...e.k.coal||e.k.gasst||e.k.woodst||e.k.oilst||e.k.nuclear?i.s.S.slice(0,1):[]].map(f=>[f[0]/100,f[1]/100,f[2]/100]),y=Math.round((n?46:80)*Dp(.35+o/22,.4,1.5));if(!c.length||!h.length)return v;for(let f=0;f<y;f++){let A=c[Math.floor(me(t*97+f,11)*c.length)],I=A.q[Math.floor(me(t*97+f,12)*4)],P=me(t*97+f,13)<(e.age<2?.42:e.age<4?.18:.07)&&x.length,E=null,R=null;if(P){R=x[Math.floor(me(t*97+f,14)*x.length)];let M=1e9;for(let S of l.all){let N=Math.hypot(S.x-R[0],S.y-R[1]);N<M&&(M=N,E=S)}if(!E||!a([E.x,E.y],R))continue}else E=h[Math.floor(me(t*97+f,15)*h.length)].q[Math.floor(me(t*97+f,16)*4)];let p=g_(I,E);if(!p||p.length+(R?1:0)<2)continue;let w=(me(t*97+f,17)<.5?-1:1)*(.3+.08*me(t*97+f,37)),D=p.map((M,S)=>{let N=p[Math.min(p.length-1,S+1)],z=p[Math.max(0,S-1)],W=Math.hypot(N.x-z.x,N.y-z.y)||1;return[M.x-(N.y-z.y)/W*w,M.y+(N.x-z.x)/W*w,M.z]});R&&D.push([R[0]+(me(f,18)-.5)*1.2,R[1]+(me(f,19)-.5)*1.2,R[2]]);let b=[0];for(let M=1;M<D.length;M++)b.push(b[M-1]+Math.hypot(D[M][0]-D[M-1][0],D[M][1]-D[M-1][1]));let T=b[b.length-1],g=P&&s<5?"farmer":gu[vu(s)][Math.floor(me(f,20)*6)];v.push({m:g,p:D,L:b,len:T,v:.46+.24*me(f,21),rest:3+7*me(f,22),s:0,phase:me(t*97+f,23)*(2*T/.6+16),c:m[Math.floor(me(f,24)*m.length)],k:(/girl|boy/.test(g)?.68:.95)+.12*me(f,25)})}let u=Math.cos(i.a/1e3),d=Math.sin(i.a/1e3);for(let[f,{type:A}]of fc(i,e)){let I=i.b[f],P=A==="parks"?.05:A==="services"?-.39:.82,E=A==="parks"?-.87:A==="services"?-1.1:-1.19,R=hu(i),p=Math.cos(R),w=Math.sin(R);for(let D of[-1,1]){let b=P+D*.185,T=R+(D>0?Math.PI:0),g=xc(s,t*97+f*2+D,e.age);v.push({...g,at:[I[0]/100+b*p-E*w,I[1]/100+b*w+E*p,I[2]/100+.07,T]})}}if(l.all.length)for(let f=0;f<(n?7:12);f++){let A=l.all[Math.floor(me(t*53+f,31)*l.all.length)],I=me(t*53+f,32)<.5?-1:1,P=me(t*53+f,38)<.5?-1:1,E=me(t*53+f,39)<.5,R=b=>{let T=E?P*b:I*.345,g=E?I*.345:P*b;return[A.x+T*u-g*d,A.y+T*d+g*u]},p=R(.62),w=R(1.1);if(!r(...p)||!r(...w))continue;let D=Math.atan2(w[1]-p[1],w[0]-p[0]);for(let b of[1,-1]){let T=b>0?p:w;v.push({m:gu[vu(s)][Math.floor(me(f*2+(b>0?1:0),33)*5)],at:[T[0],T[1],A.z+.05,D+(b>0?0:Math.PI)],phase:9*me(f*2+(b>0?1:0),34),c:m[Math.floor(me(f*2+(b>0?1:0),35)*m.length)],k:.95+.12*me(f,36)})}}if(o>i.core){let f=i.b.slice(i.core,o),A=(I,P,E)=>{let R=-1/0;for(let p of f){let w=I-p[0]/100,D=P-p[1]/100,b=Math.max(Math.abs(w*u+D*d),Math.abs(D*u-w*d))-Va*.5;if(b>=.3)continue;let T=p[2]/100+.05;b<=0?R=Math.max(R,T):T>E&&(R=Math.max(R,E+(T-E)*(1-b/.3)))}return R===-1/0?E:R};for(let I of v)I.at?I.at[2]=A(I.at[0],I.at[1],I.at[2]):I.pavement=A}return v}var xc=(i,e,t=0)=>{let n=gu[vu(i)][Math.floor(me(e,40)*6)],s=Fp[t<2?0:t<4?1:2];return{m:n,c:s[Math.floor(me(e,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*me(e,42),phase:9*me(e,43)}};function yu(i,e){if(i.at)return[...i.at,1,0,Math.sin(e*.37+i.phase*3)>.72?As:Zi];let t=i.len/i.v,n=2*t+2*i.rest,s=(e+i.phase)%n,r,a=!1;if(s<i.rest)return null;if(s-=i.rest,s<t)r=s*i.v;else{if(s-=t,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,a=!0}let o=i.L,l=0;for(;l<o.length-2&&o[l+1]<r;)l++;let c=i.p[l],h=i.p[l+1],v=o[l+1]-o[l]||1,m=Dp((r-o[l])/v,0,1),x=c[0]+(h[0]-c[0])*m,y=c[1]+(h[1]-c[1])*m,u=c[2]+(h[2]-c[2])*m+.05;return[x,y,i.pavement?i.pavement(x,y,u):u,Math.atan2(h[1]-c[1],h[0]-c[0])+(a?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),a?i.len-r:r,Ys]}var Ji=3.05,li=.145,ci=.37,Ui=Ji-2*ci,Mu=(i,e,t)=>i<e?e:i>t?t:i,v_={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function Bp({make:i,box:e,round:t,tube:n,rod:s,hue:r}){let x=r("#2b2d31"),y=r("#f3ead6"),u=r("#c79a5b"),d=r("#5fd08a"),f=(E,R,p,w,D,b=11)=>{n(1,[E,R-D,p],w,w,2*D,x,{n:12});let T=R<0?-1:1;n(1,[E,R+T*D-(T<0?.003:0),p],w*.58,w*.58,.003,b,{n:8})},A=(E,R,p,w)=>{let b=(T,g,M)=>[E+g*Math.cos(T),R+M,p+g*Math.sin(T)];for(let T=0;T<14;T++){let g=T/14*6.28319,M=(T+1)/14*6.28319;s(b(g,w,0),b(M,w,0),.016,x,4)}for(let T=0;T<3;T++){let g=T*1.0472+.3;s(b(g,w,0),b(g+3.14159,w,0),.005,11,3)}s([E,R-.022,p],[E,R+.022,p],.018,11,5)},I=(E,R)=>{s([E,-.105,R],[E,.105,R],.011,11,4);for(let p of[-1,1])s([E-.002,p*.105,R],[E-.045,p*.115,R-.004],.014,x,4)},P=E=>()=>{let R=(p,w,D=.014)=>s(p,w,D,0,5,D,9);A(-.225,0,.15,.15),A(.235,0,.15,.15),R([-.225,.014,.15],[-.03,.014,.14]),R([-.03,0,.14],[-.092,0,.345]),R([-.03,0,.14],[.15,0,.33]),R([-.085,0,.32],[.148,0,.345]),R([-.225,0,.15],[-.088,0,.33],.01),R([.143,0,.405],[.235,0,.15],.015),s([.143,0,.4],[.128,0,.455],.011,11,4),I(.122,.458),e(-.15,-.03,-.034,.034,.345,.372,46,0,.008),e(-.33,-.13,-.03,.03,.312,.322,34),n(1,[-.03,-.028,.14],.036,.036,.056,34,{n:8}),E&&(e(.205,.335,-.07,.07,.325,.425,u,0,-.012),e(.211,.329,-.064,.064,.4255,.4265,46))};i("bike",P(!1)),i("bikeb",P(!0)),i("boxbike",()=>{let E=(R,p,w=.014)=>s(R,p,w,0,5,w,9);A(-.3,0,.15,.15);for(let R of[-1,1])A(.3,R*.205,.13,.13);E([-.3,.014,.15],[-.11,.014,.14]),E([-.11,0,.14],[-.165,0,.345]),E([-.11,0,.14],[.08,0,.23]),E([-.3,0,.15],[-.16,0,.33],.01),s([.08,0,.23],[.045,0,.44],.013,11,4),I(.04,.446),e(-.225,-.105,-.034,.034,.345,.372,46,0,.008),n(1,[-.11,-.028,.14],.036,.036,.056,34,{n:8}),e(.095,.505,-.165,.165,.105,.3,0,9,-.018),e(.112,.488,-.15,.15,.3005,.3015,46),s([.3,-.185,.13],[.3,.185,.13],.012,34,4)}),i("oldcar",()=>{e(-.1,.096,-.032,.032,.024,.036,34),e(-.104,.026,-.039,.039,.034,.07,0,9,.002),e(.026,.09,-.024,.024,.034,.064,0,9,.004),e(.089,.094,-.021,.021,.03,.062,11,0,.002),e(-.094,.02,-.036,.036,.07,.098,32,0,.003);for(let E of[-.094,-.038,.016])for(let R of[-1,1])e(E,E+.006,R<0?-.0385:.034,R<0?-.034:.0385,.07,.098,0,9);e(-.101,.028,-.04,.04,.098,.107,46,0,.006);for(let E of[-1,1]){let R=E<0?-.054:.034,p=E<0?-.034:.054;for(let w of[.06,-.066])e(w-.034,w+.034,R,p,.046,.055,0,9,.004),f(w,E*.045,.025,.025,.006,y);e(-.04,.034,R,p,.026,.031,34),n(0,[.078,E*.031,.06],.0085,.01,.014,11,{n:8,cap:47})}n(0,[-.112,0,.056],.021,.021,.008,x,{n:12}),n(0,[-.114,0,.056],.012,.012,.003,y,{n:8})}),i("bus",()=>{e(-.205,.205,-.052,.052,.026,.072,0,9,.002),e(-.202,.202,-.05,.05,.072,.108,32);for(let E of[-.202,-.137,-.072,-.007,.058,.123,.194])e(E,E+.008,-.0515,.0515,.072,.108,y);e(-.205,.205,-.052,.052,.106,.123,y,0,.007),e(-.206,.206,-.0528,.0528,.068,.0725,y),e(.2045,.2065,-.03,.03,.109,.118,47,0,.001);for(let E of[-1,1]){e(.2045,.207,E*.036-.008,E*.036+.008,.036,.046,47),e(-.207,-.2045,E*.036-.008,E*.036+.008,.036,.046,27);for(let R of[.128,-.118])f(R,E*.046,.026,.026,.008)}}),i("puff",()=>{let E=[];for(let R=0;R<=6;R++){let p=(R/6-.5)*3.14159;E.push([Math.cos(p),Math.sin(p),0])}t(E,{n:8,k:9})}),i("charger",()=>{e(-.03,.03,-.022,.022,0,.3,y,0,.003),e(.0295,.032,-.014,.014,.205,.265,d),e(-.034,.034,-.026,.026,.3,.314,34),s([.028,0,.15],[.07,.012,.055],.008,34,4),s([.07,.012,.055],[.03,.03,.12],.008,34,4)})}function zp(i,e,t){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=new Map,l=[],c=(h,v,m)=>{let x=h*4096+v,y=o.get(x);if(!y){let u=(h-.5)*Ji,d=(v-.5)*Ji;o.set(x,y={x:r+u*n-d*s,y:a+u*s+d*n,z:m,out:[],by:null})}return y};for(let h=0;h<e;h++){let v=i.b[h];if(v[4]!==15)continue;let m=v[0]/100-r,x=v[1]/100-a,y=Math.round((m*n+x*s)/Ji),u=Math.round((-m*s+x*n)/Ji),d=v[2]/100,f=[c(y,u+1,d),c(y+1,u+1,d),c(y+1,u,d),c(y,u,d)],A=f.map((I,P)=>{let E=f[(P+1)%4],R=[(E.x-I.x)/Ji,(E.y-I.y)/Ji];return{A:I,B:E,d:R,r:[R[1],-R[0]],z:d,on:[]}});if(A.every(I=>[.1,.5,.9].every(P=>t(I.A.x+I.d[0]*P*Ji+I.r[0]*.2,I.A.y+I.d[1]*P*Ji+I.r[1]*.2))))for(let I of A)I.A.out.push(I),l.push(I)}return l}function x_(i,e){let t=i.d[0]*e.d[0]+i.d[1]*e.d[1],n=i.r[0]*e.d[0]+i.r[1]*e.d[1];return t>.5?[2*ci,2*ci]:t<-.5?[3.14159*li,4*li]:n>0?[1.5708*(ci-li),1.657*(ci-li)]:[1.5708*(ci+li),1.657*(ci+li)]}function __(i,e){let t=i.a,n=i.to;if(e<=Ui){let E=ci+e;return[t.A.x+t.d[0]*E+t.r[0]*li,t.A.y+t.d[1]*E+t.r[1]*li,Math.atan2(t.d[1],t.d[0])]}let[s,r]=i.bend,a=Mu((e-Ui)/s,0,1),o=t.B,l=o.x-t.d[0]*ci+t.r[0]*li,c=o.y-t.d[1]*ci+t.r[1]*li,h=o.x+n.d[0]*ci+n.r[0]*li,v=o.y+n.d[1]*ci+n.r[1]*li,m=a*a,x=m*a,y=2*x-3*m+1,u=x-2*m+a,d=3*m-2*x,f=x-m,A=6*m-6*a,I=3*m-4*a+1,P=3*m-2*a;return[y*l+u*r*t.d[0]+d*h+f*r*n.d[0],y*c+u*r*t.d[1]+d*v+f*r*n.d[1],Math.atan2(A*(c-v)+I*r*t.d[1]+P*r*n.d[1],A*(l-h)+I*r*t.d[0]+P*r*n.d[0])]}var Ks=i=>i.map(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255)),Es={old:Ks(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:Ks(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:Ks(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:Ks(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:Ks(["#e3a52f"]),newbus:Ks(["#4fb889"]),box:Ks(["#d8543f","#3d7fb5","#e9b949"])};function kp(i,e,t,n,s){let r=[];if(i.length<4)return r;let a=n>1,o=a?t<8?.24:t<11?.34:.46:t<4?.2:.34,l=Math.min(s?34:52,Math.max(2,Math.round(i.length*o)));for(let c=0;c<l;c++){let h=me(e*61+c,71),v=me(e*61+c,72),m="cart";if(a){let A=t<11?.34:t<16?.24:.36,I=.11,P=t<8?0:.07,E=t<9?.12:0;m=h<A?t>=14&&h<A*.34?"boxbike":v<.5?"bike":"bikeb":h<A+I?"lorry":h<A+I+P?"bus":h<A+I+P+E?"cart":t<11?"oldcar":"car"}else t>=4&&h<(t<5?.3:.62)&&(m=v<.6?"bike":"bikeb");let x=n===5||n===4&&m==="car",y=m==="oldcar"?Es.old:m==="car"?x?Es.clean:Es.petrol:m.startsWith("bike")?Es.bike:m==="boxbike"?Es.box:m==="bus"?n===5?Es.newbus:Es.bus:Es.petrol,u=i[Math.floor((c+.15+.7*me(e*61+c,73))/l*i.length)%i.length],d=v_[m];if(u.on.some(A=>A.k!==void 0))continue;let f={id:e*61+c,k:m,a:u,s:.3+1.2*v,f:d[2]*(.94+.12*me(e*61+c,74)),now:0,way:9*v,turns:0,big:0,len:d[1],size:d[0],c:y[Math.floor(me(e*61+c,75)*y.length)],smoke:a&&!x&&/car|lorry|bus/.test(m),wait:0,hold:0,free:0};Vp(f),u.on.push(f),r.push(f)}for(let c of i)c.on.length=0;return r}function Vp(i){let e=i.a.B.out,t=e.filter(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>-.5),n=t.length?t:e,s=n.find(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>.5),r=me(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(me(i.id*7+i.turns,82)*n.length)],i.bend=x_(i.a,i.to)}function Gp(i,e,t,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,a=s.bend[0],o=s.a.B,l=9;for(let v of s.a.on)v!==s&&v.s>s.s&&(l=Math.min(l,v.s-v.len/2-r));if(s.s>Ui-1.6)for(let v of s.to.on)v!==s&&(l=Math.min(l,Ui+a+v.s-v.len/2-r));if(o.out.length>1&&s.s<Ui&&r>Ui-.55&&o.by!==s&&(!o.by||s.hold>4.5?(o.by=s,s.at=o,s.hold=0):(s.hold+=e,l=Math.min(l,Ui-.06-r))),s.at&&s.at!==o&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=e,s.free<0&&s.p){let v=Math.cos(s.p[2]),m=Math.sin(s.p[2]),x=9;for(let y of t){let u=y[1]-s.p[0],d=y[2]-s.p[1],f=u*v+d*m;f>s.len*.35&&f<s.len/2+.55&&Math.abs(d*v-u*m)<.19&&(x=Math.min(x,f-s.len/2-.14))}x<9?(l=Math.min(l,x),s.wait+=e,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-e)}let c=n&&n(s)?0:s.f*(s.s>Ui?.8:1)*Mu((l-.1)/.45,0,1);s.now+=Mu(c-s.now,-5*e,1.5*e),s.now<0&&(s.now=0);let h=s.now*e;s.s+=h,s.way+=h,s.big=Math.min(1,s.big+e*1.5),s.s>=Ui+a&&(s.s-=Ui+a,s.a=s.to,Vp(s))}for(let s of i)s.a.on.length=0,s.p=__(s,s.s),s.z=s.a.z}function Hp({make:i,box:e,round:t,tube:n,rod:s,face:r,lean:a,hue:o}){let f=o("#e7b13c"),A=(p,w,D,b,T,g=34,M=11)=>{n(1,[p,w-T,D],b,b,2*T,g,{n:12});let S=w<0?-1:1;n(1,[p,w+S*T-(S<0?.003:0),D],b*.55,b*.55,.003,M,{n:8})};i("cart",()=>{e(-.205,.035,-.05,.05,.062,.074,20);for(let p of[-1,1])e(-.207,.037,p<0?-.055:.048,p<0?-.048:.055,.07,.104,3,0,.001);e(-.21,-.203,-.052,.052,.07,.104,3);for(let p of[-1,1])A(-.12,p*.064,.044,.044,.006,19,21),e(.035,.165,p<0?-.031:.027,p<0?-.027:.031,.07,.076,19);e(-.198,-.128,-.04,0,.074,.122,7,0,.006),e(-.19,-.12,.002,.04,.074,.112,8,0,.006),e(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let p of[.098,.106,.166,.174])e(p-.006,p+.006,p%.016<.008?-.024:.012,p%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),e(.194,.234,-.01,.01,.146,.166,46,0,.002),e(.194,.199,-.009,-.004,.166,.176,34),e(.194,.199,.004,.009,.166,.176,34),e(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{e(-.2,.196,-.038,.038,.03,.046,34),e(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let p of[-1,1])r((w=>p<0?w:w.reverse())([[.094,p*.0515,.086],[.14,p*.0515,.086],[.138,p*.0495,.116],[.096,p*.0495,.116]]),32,0,255);e(.15,.198,-.046,.046,.044,.09,0,9,.004),e(.197,.202,-.04,.04,.046,.056,11);for(let p of[-1,1])e(.197,.201,p*.03-.007,p*.03+.007,.062,.076,47);e(-.202,.078,-.056,.056,.044,.056,20);for(let p of[-1,1])e(-.202,.078,p<0?-.058:.052,p<0?-.052:.058,.056,.084,3);e(-.206,-.2,-.058,.058,.05,.084,3),e(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[p,w]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,p,w],.0135,.0135,.168,31,{n:8,cap:34});for(let p of[.15,-.07,-.146])for(let w of[-1,1])A(p,w*.05,.03,.03,.009)});let I=()=>{e(-.11,.11,-.046,.046,.02,.056,0,9,.004),e(-.076,.046,-.041,.041,.056,.088,32,0,.012),e(-.062,.032,-.03,.03,.0865,.092,0,9,.002),e(-.112,-.108,-.04,.04,.026,.036,11),e(.108,.112,-.04,.04,.026,.036,11);for(let p of[-1,1]){e(.107,.111,p*.032-.007,p*.032+.007,.04,.05,47),e(-.111,-.107,p*.032-.007,p*.032+.007,.04,.05,27);for(let w of[.066,-.066])A(w,p*.042,.021,.021,.007)}};i("car",I),i("carup",()=>{I(),a(.62)});let P=(p,w,D,b)=>[[p,w,b],[p,D,b],[p,D,b]];i("plinth",()=>{t([...P(.52,0,.06,53),...P(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,f],[.4,.27,f],[.4,.31,f],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{t([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{t([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let p=.36,w=.17+p,D=[];for(let g=0;g<=10;g++){let M=(g/10-.5)*3.14159;D.push([Math.cos(M)*p,Math.sin(M)*p,30])}t(D,{z:w,n:18});let b=26,T=.42;for(let[g,M,S]of[[.47,.54,1]])for(let N=0;N<b;N++){let z=(X,J,ne)=>{let fe=J*Math.cos(X),j=J*Math.sin(X);return[fe*Math.cos(T)-ne*Math.sin(T),j,w+fe*Math.sin(T)+ne*Math.cos(T)]},W=N/b*6.28319,Z=(N+1)/b*6.28319;for(let X of[.02,-.02])r((J=>X>0?J:J.reverse())([z(W,g,X),z(W,M,X),z(Z,M,X),z(Z,g,X)]),f);r([z(W,M,-.02),z(Z,M,-.02),z(Z,M,.02),z(W,M,.02)],f),r([z(Z,g,-.02),z(W,g,-.02),z(W,g,.02),z(Z,g,.02)],f)}}),i("flag",()=>{t([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),t([[0,1.3,f],[.065,1.345,f],[0,1.4,f]],{n:9});let p=7,w=.032,D=[.66,1.27],b=Z=>.085*Math.sin(Z*5.4)*Z,T=Z=>Z>.68?(Z-.68)/.32*.21:0,g=(D[0]+D[1])/2,M=(Z,X,J)=>[.03+Z*.82,b(Z)+J,X-.05*Z*Z],S=()=>D[1],N=()=>D[0],z=Z=>g+T(Z),W=Z=>g-T(Z);for(let Z=0;Z<p;Z++){let X=Z/p,J=(Z+1)/p;for(let[ne,fe]of[[N,W],[z,S]]){for(let j of[w,-w])r([M(X,ne(X),j),M(J,ne(J),j),M(J,fe(J),j),M(X,fe(X),j)],27);for(let j of[ne,fe])(j===N||j===S||T(J)>0)&&r([M(X,j(X),-w),M(J,j(J),-w),M(J,j(J),w),M(X,j(X),w)],27);Z===p-1&&r([M(J,ne(J),-w),M(J,fe(J),-w),M(J,fe(J),w),M(J,ne(J),w)],27)}}}),i("wingwheel",()=>{for(let g=0;g<20;g++){let M=g/20*6.28319,S=(g+1)/20*6.28319,N=(z,W,Z)=>[W*Math.cos(z),Z,.52+W*Math.sin(z)];r([N(M,.4,.055),N(S,.4,.055),N(S,.4,-.055),N(M,.4,-.055)],f),r([N(S,.31,.055),N(M,.31,.055),N(M,.31,-.055),N(S,.31,-.055)],f);for(let z of[1,-1])r([N(M,.31,z*.055),N(S,.31,z*.055),N(S,.4,z*.055),N(M,.4,z*.055)],f)}n(1,[0,-.09,.52],.095,.095,.18,f,{n:12});for(let g=0;g<8;g++){let M=g/8*6.28319+.39;s([.08*Math.cos(M),0,.52+.08*Math.sin(M)],[.32*Math.cos(M),0,.52+.32*Math.sin(M)],.026,f,5)}s([0,0,0],[0,0,.14],.1,f,10,.07);for(let g of[-1,1])for(let[M,S,N]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let z=g*.1,W=.1*(g>0?1:-1)*0;r([[z,.07,.52+.1-M*.07],[z,.07,.52-.02-M*.07],[g*S*.86,.02,.52+N-.1],[g*S,.02,.52+N+.05]],f)}}),i("stork",()=>{t([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let p of[-1,1])s([.01,p*.035,.92],[0,p*.035,1.15],.014,27,5);t(Array.from({length:7},(p,w)=>{let D=(w/6-.5)*3.14159;return[Math.cos(D)*.105,Math.sin(D)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),t(Array.from({length:6},(p,w)=>{let D=(w/5-.5)*3.14159;return[Math.cos(D)*.052,Math.sin(D)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let E=(p,w,D)=>{for(let b of[-w,w])for(let T=1;T<p.length-1;T+=2)r([p[0],p[T],p[T+1],p[Math.min(T+2,p.length-1)]].map(([g,M])=>[g,b,M]),D);p.forEach(([b,T],g)=>{let[M,S]=p[(g+1)%p.length];r([[b,-w,T],[M,-w,S],[M,w,S],[b,w,T]],D)})},R=(p=.2,w=.1)=>t([[p,0,f],[p,w*.6,f],[p*.45,w,f],[0,w,f]],{n:12});i("sunface",()=>{R(),s([0,0,.08],[0,0,.4],.05,f,8),n(1,[0,-.075,.66],.27,.27,.15,f,{n:18});for(let w=0;w<12;w++){let D=w/12*6.28319+.262,b=(T,g)=>[T*Math.cos(D)-g*Math.sin(D),.66+T*Math.sin(D)+g*Math.cos(D)];E([b(.31,-.075),b(.31,.075),b(w%2?.5:.58,0)],.05,f)}}),i("bolt",()=>{R(.24),E([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,f),E([[-.1,.78],[.29,.78],[-.12,.07]],.085,f)}),i("arrow",()=>{t([[.4,0,f],[.4,.09,f],[.31,.12,f],[.27,.04,34],[0,.04,34]],{n:20}),E([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,f),E([[-.33,.62],[.33,.62],[0,.1]],.1,f)}),i("rotor",()=>{R(),s([0,0,.06],[0,0,.84],.055,f,8,.036),n(1,[0,-.12,.84],.075,.075,.17,f,{n:10});for(let p=0;p<3;p++){let w=1.5708+p*2.0944,D=(b,T)=>[b*Math.cos(w)-T*Math.sin(w),.84+b*Math.sin(w)+T*Math.cos(w)];E([D(.05,-.035),D(.18,-.085),D(.56,-.012),D(.56,.012),D(.05,.045)],.03,f)}}),i("keep",()=>{t([...P(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let p=0;p<8;p++){let w=p/8*6.28319;s([.29*Math.cos(w),.29*Math.sin(w),.99],[.29*Math.cos(w),.29*Math.sin(w),1.13],.062,1,4)}for(let p=0;p<8;p++){let w=p/8*6.28319;e(.29*Math.cos(w)-.04,.29*Math.cos(w)+.04,.29*Math.sin(w)-.04,.29*Math.sin(w)+.04,1.12,1.132,1)}}),i("snowman",()=>{t([[.1,0,0],[.15,.07,0],[.135,.17,0],[.06,.235,0]],{n:12}),t([[.06,.2,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12}),t([[.03,.365,0],[.074,.41,0],[.07,.475,0],[.03,.515,0],[0,.52,0]],{n:12}),t([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.6,34],[0,.602,34]],{n:10}),s([0,-.066,.445],[0,-.16,.437],.015,29,6,.003);for(let p of[-.026,.026])e(p-.008,p+.008,-.077,-.062,.462,.478,34);for(let p of[.26,.31])e(-.009,.009,-.113,-.095,p,p+.018,34);for(let p of[-1,1])s([p*.085,0,.31],[p*.235,-.02,.4],.009,19,5),s([p*.19,-.012,.375],[p*.235,-.05,.42],.006,19,4);t([[.08,.375,27],[.088,.39,27],[.08,.405,27]],{n:12}),s([.05,-.07,.39],[.065,-.115,.27],.02,27,5,.016)}),i("fir",()=>{n(2,[0,0,0],.055,.05,.2,19,{n:7}),e(-.17,.17,-.17,.17,0,.07,20);for(let[p,w,D]of[[.42,.16,.66],[.345,.44,.92],[.265,.7,1.16],[.18,.95,1.4]])t([[0,w,39],[p,w,39],[p*.92,w+.035,39],[0,D,39]],{n:13,k:15});for(let[p,w,D]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.3,.36,9],[.24,.63,7],[.165,.885,6]])for(let b=0;b<D;b++){let T=b/D*6.283+w*5,g=p*.97*Math.cos(T),M=p*.97*Math.sin(T);e(g-.018,g+.018,M-.018,M+.018,w,w+.04,47,13)}t([[0,1.375,28],[.06,1.42,28],[0,1.47,28]],{n:5})}),i("wood",()=>{let p=(w,D,b)=>{n(2,[w,D,0],.035*b,.03*b,.2*b,19,{n:6});for(let[T,g,M]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])t([[0,g*b,39],[T*b,g*b,39],[T*b,g*b,39],[0,M*b,39]],{x:w,y:D,n:9})};p(0,.02,1.25),p(.27,-.12,.86),p(-.25,-.1,.95)})}var Wp={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};var En=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),Fr=[0,0,0,0,0,0,0,0],Su=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]],y_=i=>{let e=1;for(;i>Su[e][0];)e++;let[t,n]=Su[e-1],[s,r]=Su[e];return(n+(r-n)*(i-t)/(s-t))%1};function bu(i,e){if(!(i>=0))return Fr;i%=1;let t=i;e&&(i=y_(i));let n=i>.5?En(.755,.86,i):1-En(0,.045,i),s=i>.5?En(.665,.75,i):1-En(.015,.085,i);return[En(.03,.1,i)*(1-En(.19,.3,i)),En(.49,.6,i)*(1-En(.7,.76,i)),s,n,i>.4?En(.455,.55,i):1-En(.02,.12,i),En(.745,.78,i)*(1-En(.93,.97,i)),En(.585,.62,i)*(1-En(.71,.75,i)),e?t>.5?En(.7,.88,t):1-En(0,.1,t):0]}var ct=400,Gt=387,Xp=-190,M_=200,S_=-172,qp=205,wu=(M_-Xp)/ct,b_=14,w_=9;function Tu(i,e){let n=Math.max(ct,Gt),s=new Float32Array(n),r=new Int32Array(n),a=new Float32Array(n+1),o=new Float32Array(ct*Gt),l=e&&new Int32Array(ct*Gt),c=(m,x,y)=>{let u=0;r[0]=0,a[0]=-1e9,a[1]=1e9;for(let d=0;d<m;d++)s[d]=x(d);for(let d=1;d<m;d++){let f;for(;;){let A=r[u];if(f=(s[d]+d*d-(s[A]+A*A))/(2*d-2*A),f<=a[u]&&u>0)u--;else break}f<=a[u]?(r[u]=d,a[u+1]=1e9):(u++,r[u]=d,a[u]=f,a[u+1]=1e9)}u=0;for(let d=0;d<m;d++){for(;a[u+1]<d;)u++;let f=r[u];y(d,(d-f)*(d-f)+s[f],f)}},h=new Float32Array(ct*Gt),v=e&&new Int32Array(ct*Gt);for(let m=0;m<ct;m++)c(Gt,x=>i[x*ct+m]?0:1e7,(x,y,u)=>{h[x*ct+m]=y,v&&(v[x*ct+m]=u*ct+m)});for(let m=0;m<Gt;m++)c(ct,x=>h[m*ct+x],(x,y,u)=>{o[m*ct+x]=Math.sqrt(y),l&&(l[m*ct+x]=v[m*ct+u])});return e?[o,l]:o}function Yp(i,e,t,n,s){let r=new Uint8Array(ct*Gt),a=new Uint8Array(ct*Gt);for(let c=0;c<Gt;c++)for(let h=0;h<ct;h++)a[c*ct+h]=r[c*ct+h]=i[Math.min(t-1,Math.round((c+.5)/Gt*t-.5))*e+Math.min(e-1,Math.round((h+.5)/ct*e-.5))];let o=new Uint8Array(ct*Gt),l=450/32767;for(let c=0;c<s.length;c+=3){let h=[0,1,2].map(y=>(n[s[c+y]*3]*l-Xp)/wu),v=[0,1,2].map(y=>(qp-n[s[c+y]*3+1]*l)/(qp-S_)*Gt),m=Math.max(0,Math.floor(Math.min(...v))),x=Math.min(Gt-1,Math.ceil(Math.max(...v)));for(let y=m;y<=x;y++){let u=[];for(let d=0,f=2;d<3;f=d++)v[d]>y+.5!=v[f]>y+.5&&u.push(h[d]+(h[f]-h[d])*(y+.5-v[d])/(v[f]-v[d]));if(u.length>1)for(let d=Math.max(0,Math.floor(Math.min(...u)));d<=Math.min(ct-1,Math.ceil(Math.max(...u)));d++)o[y*ct+d]=1}}{let[c,h]=Tu(a.map(x=>x?1:0),!0);for(let x=0;x<r.length;x++)!r[x]&&!o[x]&&c[x]*wu<w_&&(r[x]=a[h[x]]);let v=new Uint8Array(ct*Gt),m=[];for(let x=0;x<ct;x++)m.push(x,(Gt-1)*ct+x);for(let x=0;x<Gt;x++)m.push(x*ct,x*ct+ct-1);for(let x of m)v[x]=1;for(;m.length;){let x=m.pop(),y=x%ct;for(let u of[y?x-1:-1,y<ct-1?x+1:-1,x-ct,x+ct])u>=0&&u<ct*Gt&&!v[u]&&!r[u]&&(v[u]=1,m.push(u))}for(let x=0;x<r.length;x++)!r[x]&&!v[x]&&!o[x]&&(r[x]=a[h[x]])}return function(h){let v=new Uint8Array(ct*Gt),m=new Uint8Array(ct*Gt);for(let f=0;f<v.length;f++)v[f]=r[f]&&h[r[f]-1]?1:0,m[f]=1-v[f];let x=Tu(m),y=Tu(v),u=new Float32Array(ct*Gt),d=new Float32Array(ct*Gt);for(let f=0;f<u.length;f++)u[f]=(v[f]?x[f]-.5:.5-y[f])*wu;for(let f=0;f<2;f++){for(let A=0;A<Gt;A++)for(let I=0;I<ct;I++){let P=A*ct+I;d[P]=(u[I?P-1:P]+2*u[P]+u[I<ct-1?P+1:P])/4}for(let A=0;A<Gt;A++)for(let I=0;I<ct;I++){let P=A*ct+I;u[P]=(d[A?P-ct:P]+2*d[P]+d[A<Gt-1?P+ct:P])/4}}return Uint8Array.from(u,f=>Math.max(0,Math.min(255,127.5+f/b_*127.5)))}}function Au(i,e){let t=i.ways.map(o=>({a:o.a,b:o.b,L:[e(o.p,1)]})),n=new Map,s=i.towns.map(o=>[o.c[0],o.c[1],o.c[2]]),r=_p(i.towns[12].kai).map(o=>o*100),a=i.frame;t.push({a:11,b:12,sea:!0,L:[e([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),e([[a[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let o of t)o.len=o.L.reduce((l,c)=>l+c.len,0);return(o,l)=>{let c=o*16+l;if(n.has(c))return n.get(c);let h=s.map(()=>1e9),v=[],m=new Set([o]);for(h[o]=0;m.size;){let u=-1;for(let d of m)(u<0||h[d]<h[u])&&(u=d);if(m.delete(u),u===l)break;for(let d of t){let f=d.a===u?d.b:d.b===u?d.a:-1;if(f<0)continue;let A=h[u]+d.len;A<h[f]&&(h[f]=A,v[f]=[d,u],m.add(f))}}let x=[];for(let u=l;u!==o&&v[u];u=v[u][1]){let d=v[u][0],f=d.b===v[u][1],A=d.L.map(I=>({p:I,back:f,sea:!!d.sea}));x.unshift(...f?A.reverse():A)}let y={L:x,len:x.reduce((u,d)=>u+d.p.len,0)};return n.set(c,y),y}}var T_=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},A_=.62,E_=.02,R_=i=>i<=0?0:A_*T_(0,.35,i)+E_*i,Kp=64,$p=62,C_=.1/4;function Zp({R:i,U:e,cam:t,picture:n,texture:s,meshes:r,ask:a}){let o=0,l=0,c=0,h=0,v=null,m=!1,x=null,y=2.6,u=new Uint8Array(Kp*$p),d=new si(u,Kp,$p,Dn,an);d.minFilter=d.magFilter=Zt,d.unpackAlignment=1,d.needsUpdate=!0;let f=P=>{let E=P.uniforms;E.uRise=e.uRise,E.uSurge=e.uSurge;let R=new Zn({glslVersion:ai,uniforms:E,vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,defines:{...P.defines,RISE:1}});for(let p of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])R[p]=P[p];return R},A=()=>x=x||(async()=>{e.uRise={value:s(await n("rise"))},e.uSurge={value:d};let P=new Kn;v=r.map(E=>{let R=f(E.material),p=new rn(E.geometry,R);return p.frustumCulled=!1,P.add(p),R}),await i.compileAsync(P,t)})().catch(P=>{throw x=null,P}),I=P=>{P!==m&&(m=P,r.forEach((E,R)=>{let p=E.material;E.material=v[R],v[R]=p}))};return{async to(P,{at:E,cells:R,quick:p}={}){if(await A(),R){for(let w=0;w<u.length;w++)u[w]=Math.round(Math.min(6.375,R[w])/C_);d.needsUpdate=!0}l=Math.max(0,P),h=E||0,y=p||2.6,(l>0||h>0)&&I(!0),a()},ready:A,get on(){return m},get level(){return o},get storm(){return c},step(P,E){if(!m)return;let R=E?1:1-Math.exp(-P*y),p=(w,D)=>Math.abs(D-w)<.004?D:w+(D-w)*R;o=p(o,l),c=p(c,h),e.uRs.value.set(o,R_(Math.max(o,c*3)),c,0),o===0&&c===0&&l===0&&h===0&&(e.uRs.value.set(0,0,0,0),I(!1))}}}var P_=`precision highp float;precision highp sampler2D;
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
}`;function Jp(i,e){let t={colour:{value:null},depth:{value:null},pixel:{value:new mt},planes:{value:new mt},proj:{value:new dt},strength:{value:1}},n=new tn,s=new Kn,r=new mt;n.setAttribute("position",new St(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let a=new rn(n,new Zn({glslVersion:ai,uniforms:t,defines:{TAPS:e?8:14},depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position;void main(){gl_Position=vec4(position,1.);}",fragmentShader:P_}));a.frustumCulled=!1,s.add(a);let o;return function(c,h,v,m){i.getDrawingBufferSize(r);let{x,y}=r,u=x*y;if(!m||v>115||u>(e?22e5:62e5)){!m&&o&&(o.dispose(),o=null,t.colour.value=t.depth.value=null),i.render(c,h);return}let d=u>34e5?0:e||u>21e5?2:4;(!o||o.samples!==d)&&(o?.dispose(),o=new hn(x,y,{depthTexture:new $n(x,y),samples:d})),o.setSize(x,y);let f=h.projectionMatrix.elements;t.colour.value=o.texture,t.depth.value=o.depthTexture,t.pixel.value.set(1/x,1/y),t.planes.value.set(h.near,1-h.near/h.far),t.proj.value.set(1/f[0],1/f[5],f[8],f[9]),t.strength.value=Math.min(1,(115-v)/25);let A=i.getRenderTarget();try{i.setRenderTarget(o),i.render(c,h)}finally{i.setRenderTarget(A)}let I={...i.info.render};i.render(s,h),Object.assign(i.info.render,I)}}function Qp(i,e,t){let n={uMirror:{value:null},uMirrorVP:{value:new Nt},uMirrorAmount:{value:0}},s=new Mn,r=n.uMirrorVP.value,a=new re(1,-1,1),o=new dt,l=new dt,c=new mt,h=new Rt,v=new re,m=[];s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1;let x=null,y=-1/0,u=!1;function d(A,I){let P=s.matrixWorld.makeScale(1,1,-1).setPosition(0,0,2*I).multiply(A.matrixWorld).scale(a);s.position.setFromMatrixPosition(P),s.matrixWorldInverse.copy(P).invert();let E=s.projectionMatrix.copy(A.projectionMatrix),R=E.elements,p=P.elements;R[9]*=-1,o.set(p[2],p[6],p[10],p[14]-I-.001),l.set(Math.sign(o.x),Math.sign(o.y),1,1).applyMatrix4(s.projectionMatrixInverse.copy(E).invert());let w=o.dot(l);return w<1e-5?!1:(o.multiplyScalar(2/w),R[2]=o.x,R[6]=o.y,R[10]=o.z+1,R[14]=o.w,s.projectionMatrixInverse.copy(E).invert(),r.multiplyMatrices(E,s.matrixWorldInverse),!0)}function f(A,I,P,E,R){if(u)return;let p=e.uRs.value.y,w=e.uT.value,D=t?105:180;if(n.uMirrorAmount.value=0,!e.uQuality.value||!P.visible||E>=D||I.position.z<=p+.01){y=-1/0,!e.uQuality.value&&x&&(x.dispose(),x=null,n.uMirror.value=null);return}i.getDrawingBufferSize(c);let b=Math.min(t?.36:.5,(t?420:768)/Math.max(c.x,c.y)),T=Math.max(1,Math.round(c.x*b)),g=Math.max(1,Math.round(c.y*b));if(x||(x=new hn(T,g)),(T!==x.width||g!==x.height)&&(x.setSize(T,g),y=-1/0),R||w-y>=(t?.15:.083)||v.distanceToSquared(I.position)>.01*E*E){if(!d(I,p))return;let M=i.getRenderTarget(),S=i.getClearAlpha(),N=e.uVP.value,z=e.uEye.value;i.getClearColor(h),u=!0;try{for(let W of A.children)W.visible&&(W===P||W.material?.transparent)&&(m.push(W),W.visible=!1);e.uVP.value=r,e.uEye.value=s.position,i.setRenderTarget(x),i.setClearColor(0,0),i.render(A,s),n.uMirror.value=x.texture,y=w,v.copy(I.position)}finally{e.uVP.value=N,e.uEye.value=z;for(let W of m)W.visible=!0;m.length=0,u=!1,i.setRenderTarget(M),i.setClearColor(h,S)}}n.uMirrorAmount.value=Math.min(1,(D-E)/(.4*D))}return{uniforms:n,render:f}}var Br=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|arc|pyro|split|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/,Or=(i,e,t)=>Math.max(e,Math.min(t,i));function jp(i,e,t,n,s){let r=0,a=0;for(let[o,l]of i){if(r*4>=n.length)break;if(l.t0<t-1.2||l.t1>0)continue;let c=Br.exec(o);if(!c||/^(mills|wb|ob|wmw)$/.test(c[1]))continue;let h=c[1]==="wo";if(h&&!o.endsWith(".0"))continue;let v=h?2.15:Or(.42+e(l.m)[1]*l.s,1.05,3.8);n.set([l.x,l.y,l.z,v],r*4),s.set([l.t0,l.t,l.t0>=1e8?1:0,l.seed],r*4),a=Math.max(a,l.t0+1.2),r++}return{count:r,end:a}}function e0(i,e,t,n,s,r){if(i.rest>0||t<=0||!i.v)return;let{s:a,v:o,p:l,quay:c,k:h}=i,v=Math.sign(o),m=Math.abs(o)*(c?Or(.16+a/5,0,1):1),x=v>0?a-(i.s0||0):l.len-a,y=n*h*(1+s)*t,u=Math.min(x,y*(3.25+2.6*m));if(u<y*.62||y<=0)return;let d=c&&v>0&&a<4.2?-1:1,f=Math.cos(i.yaw)*d,A=Math.sin(i.yaw)*d,I=a-v*u,P=(i.o||0)*v*(c?Or((I-2)/6,0,1):1),E=r(l,I,P),R=Or(((E[1]-e[1])*f-(E[0]-e[0])*A)/u,-.38,.38),p=Or(m,0,1)*t*Or(u/y-.62,0,1);return{x:f,y:A,hull:y,span:u,bend:R,strength:p}}var t0=i=>new URL("../../"+i,import.meta.url).href,lt=(i,e,t)=>i+(e-i)*t,zt=(i,e,t)=>i<e?e:i>t?t:i,Qi=(i,e,t)=>{let n=zt((t-i)/(e-i),0,1);return n*n*(3-2*n)};async function I_(){let i=await fetch(t0("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={},r=4+t,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let c=l.len,h=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let m=new Uint8Array(e,r,c),x=new Uint8Array(e,r+c,c),y=new Uint8Array(e,r+2*c,c),u=new Uint16Array(c);r+=3*c;let d=0;for(let f=0;f<c;f++){let A=m[f]|x[f]<<8|y[f]<<16;d+=A>>>1^-(A&1),u[f]=d}s[l.n]=u;continue}let v=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(c*l.c);for(let m=0;m<l.c;m++){let x=0,y=m,u=new Uint8Array(e,r,c),d=h===2?new Uint8Array(e,r+c,c):null;r+=c*h;for(let f=0;f<c;f++,y+=l.c){let A=d?u[f]|d[f]<<8:u[f];x+=A>>>1^-(A&1),v[y]=x}}s[l.n]=v}return{H:n,A:s}}async function Ga(i){for(let e of["avif","webp"])try{let t=new Image;return t.decoding="async",t.src=t0(`img/game/world/${i}.${e}`),await t.decode(),t}catch{}throw new Error("picture "+i)}var L_=i=>{let e=t=>Math.pow(parseInt(i.slice(t,t+2),16)/255,2.2);return[e(1),e(3),e(5)]},ji={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},_c={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},yc=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],Mc=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function db(i,e={}){let t=!!e.small,[{H:n,A:s},r,a,o]=await Promise.all([I_(),Ga("mask"),Ga("base"),Ga("sea")]);{let _=s["m.I"],L=n.models.townhall.i[0]+54;_.fill(_[L],L,L+12);let B=Pp(n,s);Up(B),Hp(B),Bp(B),vp(B),bp(B),Ep(B),B.done()}let l=new rc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=zs,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let c=l.getContext(),h={...n.map,hub:{}};for(let _ in n.models)n.models[_].hub&&(h.hub[_]=n.models[_].hub);h.ccs=[[-118,96],[-150,30],[-96,150]];let v=new Float32Array(13),m=new Float32Array(13).fill(1),x=new Float32Array(13).fill(1),y=_=>new re(..._),u={uQuality:{value:e.high===!1?0:1},uT:{value:0},uGo:{value:0},uMix:{value:e.night?1:0},uPx:{value:1},uSun:{value:y(ji.sun).normalize()},uSunC:{value:y(ji.sunC)},uSkyC:{value:y(ji.sky)},uGndC:{value:y(ji.gnd)},uHaze:{value:y(ji.haze)},uEye:{value:new re},uFog:{value:new mt(300,900)},uShF:{value:new Nt},uShN:{value:new Nt},uShP:{value:new dt(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:Mc.map(()=>new dt)},uVP:{value:new Nt},uLight:{value:new Float32Array(14)},uRight:{value:new re},uUp:{value:new re},uWind:{value:new mt(.94,-.34)},uScale:{value:new re(450,450,8)},uBox:{value:new dt(-190,-172,200,205)},uBoxS:{value:new dt(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new dt},uTown:{value:h.towns.map(_=>new dt(_.c[0]/100,_.c[1]/100,4,0))},uSwell:{value:yc.map(y)},uNear:{value:1},uFrame:{value:new dt(...h.frame.map(_=>_/100))},uWay:{value:Array.from({length:15},()=>new dt)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new dt},uYb:{value:new mt},uFl:{value:new dt(0,0,0,100)},uFk:{value:new mt}};u.uStill={value:e.still?1:0};let d=(_,L,B,C)=>{let F=new wn(_);return F.format=L,F.flipY=!1,F.colorSpace=jn,F.minFilter=B?ri:Zt,F.magFilter=Zt,F.generateMipmaps=!!B,F.anisotropy=t?1:2,F.needsUpdate=!0,F};u.uMask={value:d(r,Dn,!0)},u.uBase={value:d(a,Nn,!0)},u.uSea={value:d(o,Dn,!1)};let f=new Float32Array(512);n.pal.forEach((_,L)=>f.set([...L_(_),1],L*4));let A=new si(f,128,1,Nn,Qn);A.needsUpdate=!0,u.uPal={value:A};let I=new Xi(new re,1e5),P=new Kn,E=new Kn,R=(_,L,B={})=>new Zn({glslVersion:ai,uniforms:u,vertexShader:_,fragmentShader:L,...B}),p={transparent:!0,depthWrite:!1,blending:pl,blendSrc:ml,blendDst:ba},w=(_,L,B=0,C=rn,F=P)=>{_.boundingSphere=I;let H=new C(_,L);return H.frustumCulled=!1,H.renderOrder=B,H.matrixAutoUpdate=!1,F.add(H),H},D=(_,L)=>{let B=new hn(L,L,{format:Nn,type:an,minFilter:ri,magFilter:Zt,wrapS:Bs,wrapT:Bs,generateMipmaps:!0,depthBuffer:!1});B.texture.anisotropy=t?1:2,B.texture.colorSpace=jn;let C=new tn;C.setAttribute("position",new St(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let F=new Kn;return w(C,R(lu,_,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,rn,F),l.setRenderTarget(B),l.render(F,T),l.setRenderTarget(null),B.texture},b=(_,L,B)=>R(_,L,{side:gn,uniforms:{...u,...B}}),T=new Mn(27,1,1,4e3);T.up.set(0,0,1),u.uSurface={value:D(su,512)},u.uTile={value:D(lp,1024)},u.uWave={value:D(dp,512)},u.uCrown={value:D(cp,512)},u.uCoast={value:null},u.uHigh={value:null};let g=512,M=Math.round(512*377/390),S=new Uint8Array(g*M),N=new si(S,g,M,Dn,an);N.minFilter=N.magFilter=Zt,N.unpackAlignment=1,N.needsUpdate=!0,u.uSelT={value:N};let z=1024,W=990,Z=new Uint8Array(z*W),X=new si(Z,z,W,Dn,an);X.minFilter=X.magFilter=sn,X.unpackAlignment=1,u.uAreaT={value:X};let J=!1,ne=new Uint8Array(ct*Gt*2),fe=new si(ne,ct,Gt,Mi,an);fe.minFilter=fe.magFilter=Zt,fe.unpackAlignment=1,fe.needsUpdate=!0,u.uRealT={value:fe},u.uRealG={value:0},u.uOldT={value:new si(new Uint8Array(4),1,1)},u.uOldT.value.needsUpdate=!0;function j(){J||(J=!0,h.areas.forEach((_,L)=>{for(let B of _)for(let C=0;C<W;C++){let F=205-(C+.5)/W*377,H=[];for(let G=0,Q=B.length/2,te=Q-1;G<Q;te=G++){let V=B[2*te+1]/10,Y=B[2*G+1]/10;V>F!=Y>F&&H.push((B[2*te]+(B[2*G]-B[2*te])*(F-V)/(Y-V))/10)}H.sort((G,Q)=>G-Q);for(let G=0;G+1<H.length;G+=2)for(let Q=Math.max(0,Math.ceil((H[G]+190)/390*z-.5));Q<=Math.min(z-1,Math.floor((H[G+1]+190)/390*z-.5));Q++)Z[C*z+Q]=L+1}}),X.needsUpdate=!0)}let K=(_,L)=>new St(_,L,!0),ce=(_,L)=>new St(_,L,!0),Me=(_,L,B)=>new Zn({glslVersion:ai,uniforms:{...u,uVP:Ae,...B},vertexShader:L,fragmentShader:au,defines:_,side:gn,colorWrite:!1}),Ae={value:new Nt},be=new Kn,ye=[];for(let[_,L]of[["dk",0],["nb",1]]){let B=new tn;B.setIndex(new St(s[_+".I"],1)),B.setAttribute("position",K(s[_+".P"],3)),B.setAttribute("aN",ce(s[_+".N"],2)),B.setAttribute("aS",K(s[_+".S"],1));let C=L?{QUIET:1}:{};{let _e=w(B,R(Oa,ou,{defines:C}),1);L||ye.push(_e)}w(B,R(hp,up,{depthTest:!1,depthWrite:!1,side:gn}),0,rn,be),L||w(B,Me({},Oa),0,rn,E);let F=s[_+".E"],H=s[_+".P"],G=F.length/2,Q=new Float32Array(G*12),te=new Float32Array(G*12),V=new Uint32Array(G*6),Y=[450/32767,450/32767,8/32767];for(let _e=0;_e<G;_e++){let Se=F[2*_e]*3,Te=F[2*_e+1]*3,Ne=H[Se]*Y[0],qe=H[Se+1]*Y[1],Ze=H[Se+2]*Y[2],it=H[Te]*Y[0],xt=H[Te+1]*Y[1],Vt=H[Te+2]*Y[2],Tt=Math.hypot(it-Ne,xt-qe)||1,nn=(xt-qe)/Tt,Wt=(Ne-it)/Tt;Q.set([Ne,qe,Ze,it,xt,Vt,it,xt,-.3,Ne,qe,-.3],_e*12);for(let Lt=0;Lt<4;Lt++)te.set([nn,Wt,.12],_e*12+Lt*3);V.set([_e*4,_e*4+2,_e*4+1,_e*4,_e*4+3,_e*4+2],_e*6)}let ie=new tn;ie.setIndex(new St(V,1)),ie.setAttribute("position",new St(Q,3)),ie.setAttribute("aW",new St(te,3));let de={...u,uScale:{value:new re(1,1,1)}},he=w(ie,new Zn({glslVersion:ai,uniforms:de,vertexShader:Oa.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:ou,defines:{...C,WALL:1},side:gn}),1);L||ye.push(he),L||w(ie,new Zn({glslVersion:ai,uniforms:{...de,uVP:Ae},vertexShader:Oa.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:au,defines:{WALL:1},side:gn,colorWrite:!1}),0,rn,E)}let je=null,Pe=null,nt=(_,L)=>{let F=u.uBox.value;Pe||(Pe=new Uint8Array(1024*990*4),l.setRenderTarget(je),c.readPixels(0,0,1024,990,c.RGBA,c.UNSIGNED_BYTE,Pe),l.setRenderTarget(null));let H=Math.floor((_-F.x)/(F.z-F.x)*1024),G=Math.floor((F.w-L)/(F.w-F.y)*990);return H>=0&&G>=0&&H<1024&&G<990&&Pe[4*(G*1024+H)]>127},yt=(_,L)=>{let B=Math.ceil(Math.hypot(L[0]-_[0],L[1]-_[1])/.3);for(let C=0;C<=B;C++)if(!nt(_[0]+(L[0]-_[0])*C/B,_[1]+(L[1]-_[1])*C/B))return!1;return!0};{let _=Q=>{let te=new hn(1024,990,{format:Q,type:an,minFilter:Zt,magFilter:Zt,depthBuffer:!1});return te.texture.colorSpace=jn,te},L=_(Mi),B=_(Dn),C=_(Dn),F=new tn;F.setAttribute("position",new St(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let H={uIn:{value:null},uStep:{value:new mt}},G=new Kn;w(F,R(lu,fp,{depthTest:!1,depthWrite:!1,uniforms:H}),0,rn,G),l.setClearColor(0,1),l.setRenderTarget(L),l.clear(),l.render(be,T);for(let[Q,te,V,Y]of[[L,C,1/1024,0],[C,B,0,1/990]])H.uIn.value=Q.texture,H.uStep.value.set(V,Y),l.setRenderTarget(te),l.render(G,T);l.setRenderTarget(null),l.setClearColor(10470614,1),u.uCoast.value=B.texture,u.uHigh.value=L.texture,je=L,C.dispose()}let pt=Qp(l,u,t),qt=Jp(l,t),Xt;{let _=new tn,L=2600;_.setAttribute("position",new St(new Float32Array([-L,-L,0,L,-L,0,L,L,0,-L,L,0]),3)),_.setIndex([0,1,2,0,2,3]),Xt=w(_,R(zd,kd,{uniforms:{...u,...pt.uniforms}}),2),ye.push(Xt)}let dn=K(s["m.P"],3),vt=ce(s["m.N"],2),Un=new St(s["m.C"],1),un=new St(s["m.K"],1),Fn=K(s["m.S"],1),On=new St(s["m.U"],2),Bn=s["m.I"],ee={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},Rn=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),Yt=new Set(["snowman","fir"]),Ht={},ke=(_,L)=>{let B=ee[_]?_:Rn.has(_)?"float":Yt.has(_)?"cold":L?"moves":"solid";return Ht[B]||(Ht[B]=[B==="solid"?{}:B==="float"?{FLOATS:1}:B==="cold"?{WINTER:1,MOVES:1}:B==="moves"?{MOVES:1}:{ROTOR:ee[_],..._==="wheel"?{WHEEL:1}:{}}].map(C=>[R(cc,Ud,{defines:C,side:gn}),Me(C,cc)])[0])},Je={};function et(_,L,B){let C=n.models[_],F=new Yi;F.setIndex(new St(Bn.subarray(C.i[0],C.i[0]+C.i[1]),1)),F.setAttribute("position",dn),F.setAttribute("aN",vt),F.setAttribute("aC",Un),F.setAttribute("aK",un),F.setAttribute("aS",Fn),F.setAttribute("aU",On);let H=(V,Y,ie,de)=>{let he=new ys(Y,ie,de);return he.setUsage(Lr),F.setAttribute(V,he),he},G={n:_,cap:L,g:F,P:H("iP",new Float32Array(L*4),4),R:H("iR",new Float32Array(L*4),4),A:H("iA",new Uint8Array(L*4),4,!0),B:H("iB",new Uint8Array(L*4),4,!0),c:0},[Q,te]=_==="cloud"?[R(cc,op,p),null]:ke(_,B);return G.m=w(F,Q,_==="cloud"?9:0),te&&!Rn.has(_)&&!B&&(G.d=w(F,te,0,rn,E)),F.instanceCount=0,Je[_]=G}let ht=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char","arc","pyro","split"]),k=(_,L,B,C,F,H,G,Q,te,V,Y,ie)=>{ht.has(_.n)&&(Y+=32);let de=_.c++;_.P.array.set([L,B,C,F],de*4),_.R.array.set([Math.cos(H),Math.sin(H),G,Q],de*4),_.A.array.set([te[0]*255,te[1]*255,te[2]*255,ie*255],de*4),_.B.array.set([V[0]*255,V[1]*255,V[2]*255,Y],de*4)},U=["position","aN","aC","aK","aS","aU"],oe=_=>{P.remove(_.m),_.d&&E.remove(_.d),_.g.setIndex(null);for(let L of U)_.g.deleteAttribute(L);_.g.dispose()},we=_=>{_.g.instanceCount=_.c;for(let L of["P","R","A","B"])_[L].needsUpdate=!0;_.m.visible=_.c>0,_.d&&(_.d.visible=_.c>0)},xe=()=>{let _=new Yi;return _.setAttribute("position",new St(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),_.setIndex([0,1,2,0,2,3]),_},Re=(_,L,B,C,F)=>{let H=new ys(F?new Uint8Array(B*C):new Float32Array(B*C),C,!!F);return H.setUsage(Lr),_.setAttribute(L,H),H},Le=new Yi;Le.setAttribute("position",new St(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),Le.setIndex([0,1,2,0,2,3]);let pe=1800,ge=Re(Le,"iP",pe,4),Oe=Re(Le,"iR",pe,4),q=Re(Le,"iA",pe,4,!0);ye.push(w(Le,R(qd,Xd,{...p}),3));{let _=[],L=[],B=[];h.ways.forEach((F,H)=>{let G=(Y,ie)=>{let de=h.towns[ie].c,he=Math.ceil(Math.hypot(de[0]-Y[0],de[1]-Y[1])/60);return Array.from({length:he},(_e,Se)=>[lt(Y[0],de[0],(Se+1)/he),lt(Y[1],de[1],(Se+1)/he),Y[2],0])},Q=F.p.length,te=G(F.p[0],F.a).reverse(),V=[...te,...F.p,...G(F.p[Q-1],F.b)];for(let[Y,ie,de]of[[0,.3,0],[.78,.27,1]]){let he=de?V:F.p,_e=Ne=>de?Ne<=te.length?16*(F.a+1):Ne>=te.length+Q-1?16*(F.b+1):0:0,Se=-1,Te=0;for(let Ne=0;Ne<he.length;Ne++){let qe=he[Math.max(0,Ne-1)],Ze=he[Math.min(he.length-1,Ne+1)],it=he[Ne],xt=Ze[0]-qe[0],Vt=Ze[1]-qe[1],Tt=Math.hypot(xt,Vt)||1;xt/=Tt,Vt/=Tt,Ne&&(Te+=Math.hypot(it[0]-he[Ne-1][0],it[1]-he[Ne-1][1])/100);let nn=it[0]/100-Vt*Y,Wt=it[1]/100+xt*Y,Lt=it[2]/100+(it[3]?.1:.045),en=_.length/3,Ti=it[3]?3:0;_.push(nn+Vt*ie,Wt-xt*ie,Lt,nn-Vt*ie,Wt+xt*ie,Lt),L.push(Te,-1,H+_e(Ne),de,Te,1,H+_e(Ne),de),Se>=0&&!(it[3]&&he[Ne-1][3]&&!1)&&B.push(Se,en,en+1,Se,en+1,Se+1),Se=en}}});let C=new tn;C.setAttribute("position",new St(new Float32Array(_),3)),C.setAttribute("aW",new St(new Float32Array(L),4)),C.setIndex(B),ye.push(w(C,R(Yd,Kd,{...p,side:gn}),4))}let ve=[];{let _=[],L=[],B=[],C=[],F=[];h.cables.forEach((Q,te)=>{let V=0;for(let[Y,...ie]of Q.s){let de=Y===1,he=ie.map(Se=>[Se[0]/100,Se[1]/100,Se[2]/100]),_e=(Se,Te,Ne,qe,Ze,it)=>{let xt=Te[0]-Se[0],Vt=Te[1]-Se[1],Tt=Math.hypot(xt,Vt)||1,nn=de?.22:.34,Wt=Vt/Tt*nn,Lt=-xt/Tt*nn,en=B.length/3;B.push(Se[0]+Wt,Se[1]+Lt,Ne,Se[0]-Wt,Se[1]-Lt,Ne,Te[0]+Wt,Te[1]+Lt,qe,Te[0]-Wt,Te[1]-Lt,qe),C.push(V,-1,te,Ze,V,1,te,Ze,V+Tt,-1,te,it,V+Tt,1,te,it),F.push(en,en+2,en+3,en,en+3,en+1),V+=Tt};if(de){he.forEach((Se,Te)=>{let Ne=he[Math.max(0,Te-1)],qe=he[Math.min(he.length-1,Te+1)];ve.push([te,Se[0],Se[1],Se[2],Math.atan2(qe[1]-Ne[1],qe[0]-Ne[0])+Math.PI/2])});for(let Se=1;Se<he.length;Se++){let Te=he[Se-1],Ne=he[Se],qe=Ne[0]-Te[0],Ze=Ne[1]-Te[1],it=Math.hypot(qe,Ze)||1,xt=6;for(let Vt of[-.34,.34]){let Tt=-Ze/it*Vt,nn=qe/it*Vt;for(let Wt=0;Wt<xt;Wt++){let Lt=Wt/xt,en=(Wt+1)/xt,Ti=lr=>lt(Te[2],Ne[2],lr)+.93-4*.3*lr*(1-lr);_.push(Te[0]+qe*Lt+Tt,Te[1]+Ze*Lt+nn,Ti(Lt),Te[0]+qe*en+Tt,Te[1]+Ze*en+nn,Ti(en)),L.push(te,te)}}for(let Vt=0;Vt<4;Vt++){let Tt=Vt/4,nn=(Vt+1)/4,Wt=Ti=>lt(Te[2],Ne[2],Ti)+1-4*.3*Ti*(1-Ti),Lt=[Te[0]+qe*Tt,Te[1]+Ze*Tt],en=[Te[0]+qe*nn,Te[1]+Ze*nn];_e(Lt,en,Wt(Tt),Wt(nn),1,1)}}}else{let Se=he[0],Te=he[1],Ne=Math.max(1,Math.round(Math.hypot(Te[0]-Se[0],Te[1]-Se[1])/4)),qe=Y===2||Q.e&&Q.s.indexOf(Q.s.find(Ze=>Ze[1]===ie[0]))>0;for(let Ze=0;Ze<Ne;Ze++){let it=Ze/Ne,xt=(Ze+1)/Ne;_e([lt(Se[0],Te[0],it),lt(Se[1],Te[1],it)],[lt(Se[0],Te[0],xt),lt(Se[1],Te[1],xt)],.06,.06,qe?1-it:1,qe?1-xt:1)}}}});let H=new tn;H.setAttribute("position",new St(new Float32Array(_),3)),H.setAttribute("aL",new St(new Float32Array(L),1)),w(H,R($d,Zd,p),5,ma);let G=new tn;G.setAttribute("position",new St(new Float32Array(B),3)),G.setAttribute("aF",new St(new Float32Array(C),4)),G.setIndex(F),w(G,R(Jd,Qd,{...p,side:gn}),6)}let ue=xe(),Ue=t?1300:3600,Ie=Re(ue,"iS",Ue,4),De=Re(ue,"iQ",Ue,4);w(ue,R(jd,ep,p),8),ue.instanceCount=0;let Qe=xe(),gt=320,Ce=Re(Qe,"iS",gt,4);w(Qe,R(tp,np,p),4.5),Qe.instanceCount=0;let tt=0,rt=(_,L,B,C)=>{tt<gt&&Ce.array.set([_,L,B,C],4*tt++)},Ve=xe(),It=420,on=Re(Ve,"iS",It,4);w(Ve,R(rp,ap,{...p,depthTest:!1}),7),Ve.instanceCount=0;let Gn=xe(),zr=Re(Gn,"iS",160,4),$s=Re(Gn,"iQ",160,4),Ha=w(Gn,R(Hd,Wd,p),6.5),kr=0,Rs=xe(),hi=Re(Rs,"iS",64,4),Zs=Re(Rs,"iQ",64,4),Vr=w(Rs,R(Vd,Gd,p),2.5);Ha.visible=Vr.visible=!1;let Js=t?300:520,es=xe(),Gr=Re(es,"iS",Js,4);for(let _=0;_<Js;_++)Gr.array.set([me(_,61),me(_,62),me(_,63),me(_,64)],_*4);Gr.needsUpdate=!0,es.instanceCount=Js;let Hr=w(es,R(ip,sp,{...p,depthTest:!1}),10);Hr.visible=!1;let ui=h.trees,Sc=ui.length/4;for(let[_,L]of["tree1","tree2","pine"].entries()){let B=[];for(let C=0;C<Sc;C++)ui[4*C+3]===_&&(!t||C%2===0)&&B.push(C);et(("woods"+_ in Je,L),B.length+1500),Je["w"+_]={m:L,L:B}}let ts=et("cloud",Mc.length);Mc.forEach((_,L)=>k(ts,_[0],_[1],t?17:18,_[2]/4,me(L,3)*.5-.25,-9,0,Ee,Ee,13,me(L,1))),we(ts);let Wr=_=>{let L=new hn(_,_,{format:Dn,type:an,minFilter:sn,magFilter:sn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return L.depthTexture=new $n(_,_,Ts),L.depthTexture.compareFunction=Ia,L.depthTexture.minFilter=L.depthTexture.magFilter=Zt,L},Wa=t?2048:4096,qr=2048,qa=Wr(Wa),Qs=Wr(qr);u.uMapF.value=qa.depthTexture,u.uMapN.value=Qs.depthTexture;let O=new re,$=new re,le=new re;function ae(_,L,B,C,F,H){le.copy(u.uSun.value),O.crossVectors(new re(0,0,1),le).normalize(),$.crossVectors(le,O);let G=new re(L,B,1),Q=C*(C>100?.86:.8),te=new Nt().set(O.x/C,O.y/C,O.z/C,-G.dot(O)/C,$.x/Q,$.y/Q,$.z/Q,-G.dot($)/Q,-le.x/F,-le.y/F,-le.z/F,G.dot(le)/F,0,0,0,1);Ae.value.copy(te),H.copy(new Nt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(te)),l.setRenderTarget(_),l.clear(),l.render(E,T),l.setRenderTarget(null)}let se=null,Be=-9,We=2;ae(Qs,0,0,40,60,u.uShN.value);function ze(_){(We>1||_)&&(ae(qa,-17,18,212,330,u.uShF.value),u.uShP.value.w=424/Wa*1.4,Be=u.uT.value);let L=Xe.d<190?{x:Xe.x,y:Xe.y,h:zt(Xe.d*.44,13,62)}:null;L?(_||We||!se||Math.hypot(L.x-se.x,L.y-se.y)>se.h*.16||Math.abs(L.h/se.h-1)>.22)&&(se=L,ae(Qs,se.x,se.y,se.h,60,u.uShN.value),u.uShP.value.set(1/qr,se.h*2/qr*1.6,.0011,u.uShP.value.w)):(u.uShP.value.y=0,se=null),We=0}let Fe=new Map,Ye=new Map,st=[],Mt=[],Ke=[],Ge=null,Ut=[],Ft=new Set;function Ot(_,L=0,B=!1,C=null){_.areas.forEach((V,Y)=>{!V.districts?.length||h.towns[Y].core||Tp(h,h.towns[Y],(ie,de)=>{if(!nt(ie,de))return 0;let he=u.uBox.value,_e=Math.floor((ie-he.x)/(he.z-he.x)*1024),Se=Math.floor((he.w-de)/(he.w-he.y)*990);return Pe[4*(Se*1024+_e)+1]*8/255})});let F=u.uT.value,H=du(h,_,t),G=new Set,Q=V=>{if(!L)return-9;let Y=me(V.length*31+V.charCodeAt(V.length-1)*7+V.charCodeAt(1)*13+V.charCodeAt(V.length>>1)*17,5),ie=_.pace&&Br.exec(V);return F+.1+(ie&&ie[1]!=="ccs"?_.pace[+ie[2]]*(.15+.85*Y):Y)*L};for(let V of H.out){G.add(V.key);let Y=Fe.get(V.key);if(Y&&Y.m===V.m&&Math.hypot(Y.x-V.x,Y.y-V.y)<.02){Y.s=V.s,Y.a=V.a,Y.A=V.A,Y.B=V.B,!B&&Y.t1<0&&(Y.t0=Q(V.key),L||(Y.t1=0));continue}if(B&&Br.test(V.key)&&!Ft.has(V.key)){Y&&(Y.t1=.001,st.push(Y)),Fe.set(V.key,{...V,t0:1e9,t1:-(L?F+2:2)});continue}let ie=Q(V.key);Y&&(Y.t1=L?ie:.001,st.push(Y)),Fe.set(V.key,{...V,t0:ie,t1:0})}if(B||(Ft=new Set(G)),C){for(let V of du(h,C,t).out)if(Br.test(V.key)&&!G.has(V.key)){G.add(V.key);let Y=Fe.get(V.key);if(Y&&Y.t1<0){Y.x=V.x,Y.y=V.y,Y.z=V.z,Y.s=V.s;continue}Y&&(Y.t1=.001,st.push(Y)),Fe.set(V.key,{...V,t0:1e9,t1:-(L?F+2:2)})}}for(let[V,Y]of Fe)G.has(V)||(L&&(Y.t1<0&&(Y.t0=-9),Y.t1=Y.t1<0||B?F+.02:Q(V),st.push(Y)),Fe.delete(V));Ya=B||L||C?n0():[],st=L?st.filter(V=>V.t1>F-1):[];let te=new Set;for(let V of H.plots){te.add(V.key);let Y=Ye.get(V.key);Y?Object.assign(Y,V):Ye.set(V.key,{...V,t0:L?Q(V.key)*1-.1:-9})}for(let V of Ye.keys())te.has(V)||Ye.delete(V);Ge=_,Mt=H.smoke,Ke=H.glow,_.areas.forEach((V,Y)=>{v[Y]=V.light,u.uLight.value[Y]=V.light*m[Y];let ie=h.towns[Y],de=V.districts?.length?$i(ie,V):Math.max(2,Math.round((ie.core||ie.b.length)*[.28,.42,.56,.7,.86,.95,1][V.age])),he=0;for(let _e=0;_e<Math.min(de,ie.b.length);_e++)he=Math.max(he,Math.hypot(ie.b[_e][0]-ie.c[0],ie.b[_e][1]-ie.c[1])/100);u.uTown.value[Y].z=he+1.5,u.uTown.value[Y].w=zt((V.age-1)/3,0,.8)}),u.uLight.value[13]=.7,h.ways.forEach((V,Y)=>{let ie=_.areas[V.a],de=_.areas[V.b];u.uWay.value[Y].set(ie.rail&&de.rail?1:0,ie.cars&&de.cars?2:1,0,1)});for(let V=0;V<32;V++)u.uLink.value[V]=_.links[V]?1:0,u.uFlow.value[V]=_.flows[V]||0;$e(),Si(),We=2,wt()}let Qt=0;function $e(){let _={};for(let F of Fe.values())(_[F.m]=_[F.m]||[]).push(F);for(let F of st)(_[F.m]=_[F.m]||[]).push(F);ve.forEach(([F,H,G,Q,te])=>{Ge.links[F]&&(_[Ge.t<8?"pole":"pylon"]=_[Ge.t<8?"pole":"pylon"]||[]).push({x:H,y:G,z:Q,s:Ge.t<8?1.5:1,a:te,t0:-9,t1:0,A:Ee,B:Ee,t:13,seed:.5})}),["w0","w1","w2"].forEach(F=>{let{m:H,L:G}=Je[F];_[H]=_[H]||[]});for(let F in _){let H=Je[F],G=_[F],Q=F==="tree1"?Je.w0.L:F==="tree2"?Je.w1.L:F==="pine"?Je.w2.L:null,te=G.length+(Q?Q.length:0);if((!H||H.cap<te)&&(H&&H.g&&oe(H),H=et(F,Math.ceil(te*1.5)+8)),H.c=0,Q)for(let V of Q)k(H,ui[4*V]/100,ui[4*V+1]/100,ui[4*V+2]/100-.03,1.25+.75*me(V,2),0,-9,0,Ee,Ee,13,me(V,3));for(let V of G)k(H,V.x,V.y,V.z,V.s,V.a,V.t0,V.t1,V.A,V.B,V.t,V.seed),Qt=Math.max(Qt,V.t0<1e8?V.t0+1.2:-V.t1,V.t1+.6);we(H)}for(let F in Je){let H=Je[F];H.g&&!_[F]&&F!=="cloud"&&!H.dyn&&(H.c=0,we(H))}let L=0;for(let F of Ye.values()){if(L>=pe)break;ge.array.set([F.x-F.s*0,F.y,F.z,F.s],L*4),Oe.array.set([Math.cos(F.a),Math.sin(F.a),F.t0,0],L*4),q.array.set([F.age,F.zone,F.seed*255,F.t],L*4),L++}Le.instanceCount=L,ge.needsUpdate=Oe.needsUpdate=q.needsUpdate=!0,L=0;let B=t?8:12;for(let F of Mt){let H=F.m?n.models[F.m].smoke||(F.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,F.r]];for(let G of H){let Q=Math.cos(F.a||0),te=Math.sin(F.a||0),V=F.s||1,Y=F.x+(G[0]*Q-G[1]*te)*V,ie=F.y+(G[0]*te+G[1]*Q)*V,de=F.z+G[2]*V,he=me(L,9);for(let _e=0;_e<B&&L<Ue;_e++)Ie.array.set([Y,ie,de,G[3]*V*1.7],L*4),De.array.set([Math.min(1,F.p),F.d||0,_e/B,(F.i??13)+Math.min(.999,he)],L*4),L++}}ue.instanceCount=L,Ie.needsUpdate=De.needsUpdate=!0,L=0;for(let F of Ke){if(L>=It)break;on.array.set(F,L*4),L++}Ve.instanceCount=L,on.needsUpdate=!0;let C=jp(Fe,wi,u.uT.value,zr.array,$s.array);kr=C.end,Gn.instanceCount=C.count,C.count&&(zr.needsUpdate=$s.needsUpdate=!0)}let ln=(_,L)=>{let B=[0];for(let C=1;C<_.length;C++)B.push(B[C-1]+Math.hypot(_[C][0]-_[C-1][0],_[C][1]-_[C-1][1])/100);return{Q:_,L:B,len:B[B.length-1],z:L}},Pt=h.lanes.map(_=>ln(_)),Fi=h.port.map(_=>ln(_.p)),_n=h.ways.map(_=>ln(_.p,1)),ei=(_,L,B=0)=>{let C=_.L;L=zt(L,0,_.len-.001);let F=0,H=C.length-1;for(;H-F>1;){let de=F+H>>1;C[de]<=L?F=de:H=de}let G=_.Q[F],Q=_.Q[F+1],te=(L-C[F])/(C[F+1]-C[F]||1),V=Q[0]-G[0],Y=Q[1]-G[1],ie=Math.hypot(V,Y)||1;return[(G[0]+V*te)/100-Y/ie*B,(G[1]+Y*te)/100+V/ie*B,_.z?lt(G[2],Q[2],te)/100+.05:0,Math.atan2(Y,V),G[3]]};function Si(){Ut=[];let _=Ge.t,L=C=>uc(_,me(C*7+_,3),Ge.green);Pt.forEach((C,F)=>{let H=Math.max(1,Math.round(C.len/(_<3?95:_<10?75:58)));for(let G=0;G<H;G++)Ut.push({m:L(F*31+G),p:C,s:C.len*(G+me(F,G))/H,v:(me(F,G+50)<.5?1:-1)*(_<3?.9:1.35),k:1.15,o:.9,sea:1})}),Fi.forEach((C,F)=>{let H=h.towns[h.port[F].t].kai;Ut.push({m:_>3&&(F%3===1||_>11&&(F%3===0||H.L<6))?"ferry":uc(_,me(F*7+_,5),Ge.green),p:C,s:C.len*me(F,8)*me(F,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:H.a/1e3}),F%2===0&&Ut.push({m:_<8?"sailship":"fishing",p:C,s:C.len*me(F,18),v:.7,k:_<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),_n.forEach((C,F)=>{let H=h.ways[F],G=Ge.areas[H.a],Q=Ge.areas[H.b];if(G.rail&&Q.rail){let Y=G.rail===1||Q.rail===1,ie=C.len>60?2:1;for(let de=0;de<ie;de++)Ut.push({m:Y?"loco":"etrain",p:C,s:C.len*(de+me(F,4))/ie,v:(de?-1:1)*(Y?2.1:3.4),k:1.35,back:1,train:Y?4:2,rail:1})}let te=G.cars&&Q.cars,V=Math.round(C.len/(te?7.5:17)*(t?.6:1));for(let Y=0;Y<V;Y++){let ie=me(F,Y+30)<.5?1:-1;Ut.push({m:te?me(F,Y)<.25?"lorry":"car":"cart",p:C,s:C.len*me(F,Y+7),v:ie*(te?2.2+me(F,Y+9):.42),k:te?1.7:1.9,back:1,o:.78+(ie>0?-.12:.12),c:fu[Math.floor(me(F,Y+2)*8)],road:1})}});let B={};for(let C of Ut)B[C.m]=(B[C.m]||0)+(C.train&&C.m!=="etrain"?1:C.train||1),C.m==="loco"&&(B.wagon=(B.wagon||0)+C.train-1);for(let C in B)if(!Je["$"+C]||Je["$"+C].cap<B[C]){let F=Je[C],H=Je["$"+C];H&&oe(H);let G=et(C,B[C]+24,!0);G.dyn=!0,Je["$"+C]=G,F?Je[C]=F:delete Je[C]}}let bi=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],At=_=>(_.o||0)*(_.quay?zt((_.s-2)/6,0,1):1);function pn(_){tt=0,Pn&&Pn.clear();for(let C in Je)Je[C].dyn&&(Je[C].c=0);let L=Xe.d<150,B=0;Ha.visible=u.uT.value<kr;for(let C of Ut){let F=C.p.len,H=C.s0||0;if(C.rest>0?C.rest-=_:C.s+=C.v*_*(C.quay?zt(.16+C.s/5,0,1):1),C.back?(C.s>F&&(C.s=F,C.v=-Math.abs(C.v)),C.s<H&&(C.s=H,C.v=Math.abs(C.v),C.quay&&(C.rest=9+7*me(C.p.Q.length,1)))):C.s=(C.s+F)%F,C.road&&!L)continue;let G=Je["$"+C.m];if(!G)continue;let Q=C.v<0?-1:1,te=C.sea&&!C.back?zt(Math.min(C.s,F-C.s)/6,0,1):1,V=ei(C.p,C.s,At(C)*(C.road?1:Q));if(!(V[4]&&C.road)){if(C.sea){let Y=C.quay&&Q>0&&C.s<4.2?-1:1,ie=Y*Q,de=ei(C.p,C.s+ie*1.2>0?C.s+ie*1.2:C.s+1.2,At(C)*Q),he=C.s+ie*1.2>0?Math.atan2(de[1]-V[1],de[0]-V[0]):Math.atan2(V[1]-de[1],V[0]-de[0]);if(C.quay&&C.s<1.4&&C.yaw!==void 0&&(he=Math.cos(C.yaw-C.lie)<0?C.lie+Math.PI:C.lie),C.yaw=Cn(C.yaw??he,he,_*1.2),k(G,V[0],V[1],0,C.k*te,C.yaw,-9,0,Ee,Ee,13,me(G.c,1)),!bt&&u.uQuality.value&&B<hi.count){let _e=e0(C,V,te,wi(C.m)[1],u.uFar.value,ei);_e&&(hi.array.set([V[0],V[1],_e.x,_e.y],B*4),Zs.array.set([_e.hull,_e.span,_e.bend,_e.strength],B*4),B++)}continue}if(k(G,V[0],V[1],V[2],C.road?C.k*lt(1.5,1,Qi(34,110,Xe.d)):C.k,V[3]+(Q<0?Math.PI:0),-9,0,C.c||Ee,Ee,13,.5),C.train){let Y=Je["$"+(C.m==="loco"?"wagon":"etrain")],ie=C.m==="loco"?.6:1.2;for(let de=1;de<C.train;de++){let he=ei(C.p,C.s-Q*de*ie*C.k,0);Y&&k(Y,he[0],he[1],he[2],C.k,he[3]+(Q<0?Math.PI:0)+(C.m==="etrain"?Math.PI:0),-9,0,C.m==="loco"?bi[de%4]:Ee,Ee,13,.5)}}}}Rs.instanceCount=B,Vr.visible=B>0,B&&(hi.needsUpdate=Zs.needsUpdate=!0),o0(_),m0(),g0(),x0(_),h0(_),Pn&&Pn.flush();for(let C in Je)Je[C].dyn&&we(Je[C]);Qe.instanceCount=tt,Ce.needsUpdate=!0}let Cn=(_,L,B)=>{let C=(L-_+Math.PI*3)%(Math.PI*2)-Math.PI;return _+C*Math.min(1,B)},kt=[],cn="",zn=[],Xr="",Xa=1,Ya=[],Pn=null,Eu=!1,Ru=new Float32Array(13).fill(-9),bc=()=>{Eu||!e.figure||(Eu=!0,e.figure("folk").then(_=>{Pn=Lp(_,{mesh:w,own:b,small:t}),wt()}).catch(()=>{}))},fi=(_,L)=>{let B="$"+_;if(Je[B])return Je[B];let C=Je[_],F=et(_,L,!0);return F.dyn=!0,Je[B]=F,C?Je[_]=C:delete Je[_],F},wc=()=>zt(.6*Xe.d/40,.6,1.15);function Ka(_,L,B,C,F,H,G,Q=1){if(!Pn)return;let te=_u(Ge?Ge.t:0),V=Math.cos(F),Y=Math.sin(F),ie=.46*C;for(let de=0;de<3;de++){let he=de?-.3*C:.18*C,_e=de?de===1?-ie:ie:0,Se=_+he*V-_e*Y,Te=L+he*Y+_e*V;Pn.add(te[de],Se,Te,B,C*(de===1?.96:1),F+(H===Zi?(de-1)*.18:0),H,G+de*1.9),Q&&rt(Se,Te,B,.24*C)}}function n0(){let _=[],L={};for(let[B,C]of Fe){if(!(C.t1<0)||C.m==="blades"||C.m==="vanes"||C.m==="sails"||C.m==="wheel")continue;let F=Br.exec(B);if(!F||F[1]==="wo"&&!B.endsWith(".0")||F[1]==="ccs"||F[1][0]==="o"&&F[1]!=="oilst")continue;let H=F[1]+F[2];(L[H]=(L[H]||0)+1)>2||_.push({x:C.x,y:C.y,z:C.z,a:+F[2],k:B,tree:F[1]==="wo"||F[1]==="wet",n:_.length})}return _}let jt=null,$a=-1,ns=[],Cu=(_,L,B)=>{if(!jt||jt.w!==_||!B)return B;if(L<jt.t1){let C=jt.q;return[C[0],C[1],C[2],Math.atan2(T.position.y-C[1],T.position.x-C[0]),1,0,L<jt.t0+1.5?As:Zi]}return _.phase!==void 0&&!_.stay&&(_.phase-=jt.t1-jt.t0),jt=null,_.stay?B:yu(_,L)||B};function i0(_,L){let B=null,C=1;if(Xe.d>70)return B;for(let F of ns){let[,H,G,Q,te]=F,[V,Y]=Ls.project(H,G,Q+te*.5),ie=te/2/(2*Math.tan(T.fov*Math.PI/360)/Kt*Math.hypot(T.position.x-H,T.position.y-G,T.position.z-Q)),de=Math.max(Math.abs(_-V)/Math.max(15,ie*.7),Math.abs(L-Y)/Math.max(20,ie*1.15));de<C&&(C=de,B=F)}return B}function Pu(_){let L=u.uT.value,[B,C,F,H]=_;return jt&&jt.w!==B&&!jt.w.stay&&jt.w.phase!==void 0&&(jt.w.phase-=Math.min(L,jt.t1)-jt.t0),jt={w:B,q:[C,F,H],h:_[4],t0:L,t1:L+7},wt(),{a:$a,m:B.m,ride:B.ride}}let Hn=null;function s0(_,L=1){if(!(_>=0)){Hn&&!Hn.t1&&(Hn.t1=u.uT.value),wt();return}if(!Ge||Hn&&Hn.i===_&&!Hn.t1)return;let B=Zr(_,0),C=h.towns[_],F=C.b.slice(0,$i(C,Ge.areas[_])),H=Math.cos(C.a/1e3),G=Math.sin(C.a/1e3),Q=Qa(_).slice(0,4),te=[],V=[],Y=[],ie=t?18:26,de=(he,_e,Se,Te)=>he.every(Ne=>Math.hypot(Ne[0]-_e,Ne[1]-Se)>Te);for(let he=0,_e=-3;_e<=4.4;_e+=.38)for(let Se=-4.4;Se<=4.4;Se+=.38,he++){let Te=B[0]+Se+.2*(me(he,51)-.5),Ne=B[1]+_e+.2*(me(he,52)-.5),qe=Math.hypot(Te-B[0],Ne-B[1]);if(qe<1.05||qe>4.6||!nt(Te,Ne))continue;let Ze=qe+(_e<0?-1.1*_e:0),it=!0;for(let xt of F){let Vt=Te-xt[0]/100,Tt=Ne-xt[1]/100;if(Math.max(Math.abs(Vt*H+Tt*G),Math.abs(Tt*H-Vt*G))<1.24){it=!1;break}Math.abs(Vt)<1.5&&Tt>0&&Tt<3.6&&(Ze+=(3.6-Tt)*.7)}it&&de(Q,Te,Ne,.55)&&te.push([Te,Ne,Ze])}if(te.sort((he,_e)=>he[2]-_e[2]),L!==2)for(let[he,_e]of te){if(Y.length>4)break;Math.hypot(he-B[0],_e-B[1])>1.5&&_e>B[1]-.4&&de(Y,he,_e,1.35)&&Y.push([he,_e,tr(he,_e)])}for(let[he,_e]of te){if(V.length>=ie)break;if(!de(V,he,_e,.5)||!de(Y,he,_e,.36))continue;let Se=V.length,Te=Math.atan2(_e-B[1],he-B[0]);V.push(Object.assign([he,_e],xc(Ge.t,Se+37*_,Ge.areas[_].age),{stay:!0,x:he,y:_e,z:tr(he,_e)+.03,a:Te+Math.PI,far:[he+1.9*Math.cos(Te),_e+1.9*Math.sin(Te)],act:L===2?Zi:[ka,As,Zi,ka,As][Se%5],late:.9*me(Se,53)}))}Hn={i:_,P:V,F:Y,t0:u.uT.value},wt()}function r0(_,L,B){if(!Hn)return;let C=Hn,F=C.t1?zt((_-C.t1)/1.8,0,1):0;if(F>=1){Hn=null;return}if(C.i!==B)return;for(let G of C.P){let Q=zt((_-C.t0-G.late)/1.7,0,1);if(Q<=0)continue;let te=bt?1:F?1-F:Q,V=te<1&&te>0,Y=[lt(G.far[0],G.x,te),lt(G.far[1],G.y,te),G.z,G.a+(F?Math.PI:0),1,0,V?Ys:G.act];Y=Cu(G,_,Y);let ie=L*1.06*G.k*zt(te*4,.2,1);ns.push([G,Y[0],Y[1],Y[2],ie]),Pn.add(G.m,Y[0],Y[1],Y[2],ie,Y[3],Y[6],Y[6]===Ys?_*7+G.phase:Y[6]===ka?_*6+G.phase:_*4.4+G.phase,G.c,B),rt(Y[0],Y[1],Y[2],.24*ie)}let H=L*1.12;C.F.forEach((G,Q)=>{let te=(bt?1:zt((_-C.t0-.12*Q)/.5,0,1))*(1-F);te>0&&k(fi("dannebrog",10),G[0],G[1],G[2]-(1-te)*2.8*H,H,.22*Math.sin(_*1.7+Q*1.3)+.1*Math.sin(_*4.1+Q),-9,0,Ee,Ee,13,.5)})}let Tc=_=>{let L="st$"+_;if(Je[L])return Je[L];let B=Je[_],C=et(_,_==="puff"?140:60,!0);return C.dyn=!0,Je[L]=C,B?Je[_]=B:delete Je[_],C};function a0(_,L,B,C){let F=Hn&&Hn.i===C&&!Hn.t1;if(Xa=bt?F?0:1:Xa+((F?0:1)-Xa)*(1-Math.exp(-_*2.6)),!zn.length)return;Gp(zn,_,ns.filter(G=>G[5]===Ys),G=>!!jt&&jt.w===G.who&&L<jt.t1);let H=(1-Qi(78,116,Xe.d))*Xa;if(!(H<.02))for(let G of zn){let[Q,te,V]=G.p,Y=G.z+.045,ie=Math.cos(V),de=Math.sin(V),he=H*(bt?1:G.big),_e=G.who||(G.who=Object.assign(xc(Ge.t,G.id,Ge.areas[C].age),{stay:!0,ride:G.k==="bikeb"?"bike":G.k})),Se=B*_e.k*he;if(G.k.includes("bike")){let Ne=G.k==="boxbike",qe=Ne?.165:.09;Se=B*(.95+.1*(_e.phase/9))*he,k(Tc(G.k),Q,te,Y,Se,V,-9,0,G.c,Ee,C,.5),Pn.add(_e.m,Q-ie*qe*Se,te-de*qe*Se,Y,Se,V,mu,G.way*3.1/Se,_e.c,C),rt(Q,te,Y-.02,-.27*Se),ns.push([_e,Q,te,Y+.1,Se,mu]),Ne&&Pn.add(G.id%2?"girl0":"boy3",Q+ie*.27*Se,te+de*.27*Se,Y+.13*Se,Se*.6,V,vc,0,G.c,C);continue}let Te=G.size*he;k(Tc(G.k),Q,te,Y,Te,V,-9,0,G.c,Ee,C,.5);for(let Ne of G.len>.8?[-.27,.27]:[0])rt(Q+ie*Ne*G.len,te+de*Ne*G.len,Y-.02,-(G.len>.8?.3:.32)*he);if(G.k==="cart"&&(Pn.add(_e.m,Q-ie*.062*Te,te-de*.062*Te,Y+.093*Te,Se*.96,V,vc,0,_e.c,C),ns.push([_e,Q-ie*.062*Te,te-de*.062*Te,Y+.06*Te,Se,vc])),G.smoke&&Xe.d<72)for(let Ne=0;Ne<4;Ne++){let qe=((bt?.2:L*.8)+Ne/4+G.id*.37)%1,Ze=G.len*.5+.015+qe*(.06+.2*G.now),it=(G.k==="lorry"||G.k==="bus"?.4:.56)+.26*qe;k(Tc("puff"),Q-ie*Ze+.02*Math.sin(qe*9+G.id),te-de*Ze+.02*Math.cos(qe*8+G.id),Y+.05+.17*qe,(.024+.04*qe)*Math.min(1,(1-qe)*2.4)*he,0,-9,0,[it,it*.985,it*.96],Ee,C,.5)}}}function o0(_){if(ns.length=0,$a=-1,Xe.d>150||(bc(),!Pn))return;let L=u.uT.value,B=-1,C=1e9;h.towns.forEach((V,Y)=>{let ie=Math.hypot(Xe.x-V.c[0]/100,Xe.y-V.c[1]/100)/(V.R/100);ie<C&&(C=ie,B=Y)});let F=Ge.areas[B],H=C<2.2?[B,F.age,Ge.t,$i(h.towns[B],F),F.k.coal?1:0,F.districts].join():"";H!==cn&&(cn=H,kt=H?[...Op(h.towns[B],F,B,t,Ge.t,nt,yt),...Mp(h.towns[B],F,B,Ge.t,me,t)]:[]);{let V=H?$i(h.towns[B],F):0,Y=H?[B,V,Ge.t,F.ride||0].join():"";Y!==Xr&&(Xr=Y,zn=Y?kp(zp(h.towns[B],V,nt),B,Ge.t,F.ride||0,t):[])}let G=wc();if(kt.length){let V=L<Ru[B];$a=B;for(let Y of kt){let ie=Cu(Y,L,yu(Y,L));if(!ie)continue;let de=G*Y.k*zt(ie[4],.2,1);ns.push([Y,ie[0],ie[1],ie[2],de,ie[6]]),Pn.add(Y.m,ie[0],ie[1],ie[2],de,ie[3],V?ka:ie[6],V?L*7+Y.phase:ie[6]===Ys?ie[5]*9.6/G:L*(ie[6]===As?5:4)+Y.phase,Y.c,B),rt(ie[0],ie[1],ie[2],.24*de)}}$a=B,a0(_,L,G,B),r0(L,G,B);let Q=$r&&$r.filter(V=>V.site&&V.state==="work"),te=0;for(let V of Ya){if(te>8)break;let Y=Fe.get(V.k);if(!Y||Y.t0<L||Q&&!Q.some(he=>V.k.startsWith(he.site))||Math.hypot(V.x-Xe.x,V.y-Xe.y)>Xe.d*.5)continue;te++;let ie=me(V.n,3)*6.28;V.tree||k(fi("crane",24),V.x+1.25*Math.cos(ie),V.y+1.25*Math.sin(ie),V.z,1.15,L*.22+ie,-9,0,Ee,Ee,13,.5);let de=_u(Ge.t);for(let he=0;he<5;he++){let _e=ie+.9+he*1.13+.1*Math.sin(L*.3+he*2.1),Se=1.05+.28*me(V.n*7+he,4),Te=V.x+Se*Math.cos(_e),Ne=V.y+Se*Math.sin(_e);Pn.add(de[(V.n+he)%3],Te,Ne,V.z+.02,G*1.05,_e+Math.PI+.25*(me(he,V.n)-.5),V.tree||he%3===2?Ip:gc,L*(4.6+me(he,5))+he*2.2),rt(Te,Ne,V.z+.02,.25*G)}}}let l0={u0:[["court"]],u1:[["infirmary"]],u2:[["garden"],["tree1",-.82,.88,.06,1.32],["tree1",.82,.88,.06,1.32],["tree2",.82,-.88,.06,.8],["tree2",-.82,-.88,.06,.8]],flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},mn=null;function c0(_,L){if(_==="crew")return bc(),mn={P:[],crew:!0,big:1.18,w:1,x:Xe.x,y:Xe.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},wt(),!0;let B=(_==="wind"?L>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:l0[_]||[[_]]).map(([G,Q=0,te=0,V=0,Y=1])=>({m:G,x:Q,y:te,z:V,s:Y}));if(B.some(G=>!n.models[G.m]))return mn=null,!1;let C=0,F=0;for(let G of B){let[Q,te]=xu(n,s,G.m);C=Math.max(C,G.z+Q*G.s),F=Math.max(F,Math.hypot(G.x,G.y)+te*G.s)}let H=new Map;for(let G of B)H.set(G.m,(H.get(G.m)||0)+1);for(let[G,Q]of H)if(!Je["h$"+G]){let te=Je[G],V=et(G,Q+4,!0);V.dyn=!0,Je["h$"+G]=V,te?Je[G]=te:delete Je[G]}return mn={P:B,big:Math.max(C,F*1.25),w:C>F*3?1.45:1,x:Xe.x,y:Xe.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},wt(),!0}function h0(_){let L=mn;if(!L)return;let B=u.uT.value,C=bt?1:1-Math.exp(-_*26);L.k+=((L.on?1:0)-L.k)*(bt?1:1-Math.exp(-_*15)),L.on&&(L.x=lt(L.x,L.gx,C),L.y=lt(L.y,L.gy,C));let F=.48*Math.hypot(T.position.x-L.x,T.position.y-L.y,T.position.z)/Kt,H=L.yaw+(bt?0:.22*Math.sin(B*1.4)),G=(t?64:78)*L.w*F/L.big*Math.max(.001,L.k),Q=L.x,te=L.y,V=.7+G*L.big*(bt?.12:.12+.03*Math.sin(B*5)),Y=F*(t?17:21)*L.k;if(L.to){L.p=Math.min(1,(L.p||0)+(bt?1:_*3.2));let he=L.p*L.p*(3-2*L.p);if(Q=lt(Q,L.to.x,he),te=lt(te,L.to.y,he),V=lt(V,L.to.z,L.p*L.p),G=lt(G,L.to.s,he),Y*=1-he,L.p>=1){mn=null;return}}else if(!L.on&&L.k<.02&&L.end){mn=null;return}let ie=Math.cos(H),de=Math.sin(H);for(let he of L.P){let _e=Je["h$"+he.m];_e&&_e.c<_e.cap&&k(_e,Q+(he.x*ie-he.y*de)*G,te+(he.x*de+he.y*ie)*G,V+he.z*G,G*he.s,H,-9,0,Ee,Ee,13,.5)}L.crew&&Ka(Q,te,V,G*1.05,H,As,B*5,0),Y>.05&&k(fi("ring",2),Q,te,.95,Y,0,-9,0,Ee,Ee,13,.5),rt(Q,te,.7,G*L.big*.34)}let Ac=null,Yr=0,js=0,Iu=null,Kr="",Ec=["",null],Za=null,$r=null,Lu=_=>Array.from(_,L=>L?1:0).join("");function Nu(_){let L=Lu(_);return Ec[0]!==L&&(j(),Ac=Ac||Yp(Z,z,W,s["nb.P"],s["nb.I"]),Ec=[L,Ac(_)]),Ec[1]}function u0(_,L){if(!_){Yr=js=0,Kr="",L&&(u.uReal.value=u.uOld.value=0),wt();return}let B=Lu(_);if(B===Kr)return;let C=Nu(_),F=!Kr||L;u.uRealG.value=[...Kr].some((H,G)=>H==="1"&&B[G]==="0")?1:0,Kr=B;for(let H=0;H<C.length;H++)ne[2*H]=F?C[H]:ne[2*H+1],ne[2*H+1]=C[H];fe.needsUpdate=!0,u.uRealK.value=F?1:0,Yr=1,js=_.every?.(H=>H)?0:1,L&&(u.uReal.value=1,u.uOld.value=js),Iu=Iu||Ga("old").then(H=>{let G=d(H,Dn,!0);u.uOldT.value.dispose(),u.uOldT.value=G,wt()},()=>{}),wt()}let er=_=>{let L=h.towns[_].c,B=yc[_],C=u.uFar.value;return[L[0]/100+B[0]*C,L[1]/100+B[1]*C,1+B[2]*C]},Du={},wi=_=>Du[_]=Du[_]||xu(n,s,_),Rc=[],Uu=_=>{if(Rc[_]!==void 0)return Rc[_];let L=h.towns[_],B=u.uTown.value[_].z-1.5,C=-1.2,F=-1;for(let H of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let G of[1]){let Q=0;for(let[te,V]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])Qr(L.c[0]/100+(B*te+V)*Math.cos(H),L.c[1]/100+(B*te+V)*Math.sin(H))===_&&(Q+=G);Q>F&&(F=Q,C=H)}return Rc[_]=C},Fu=new Map,tr=(_,L)=>{let B=Math.round(_*2)*2048+Math.round(L*2),C=Fu.get(B);if(C===void 0){let F=s["dk.P"],H=_*32767/450,G=L*32767/450,Q=1e18,te=0;for(let V=0;V<F.length;V+=3){let Y=(F[V]-H)**2+(F[V+1]-G)**2;Y<Q&&(Q=Y,te=V)}C=Q<(3*32767/450)**2?F[te+2]*8/32767:0,Fu.set(B,C)}return C},Cc=[],Pc={},f0=[[1,.74,.24],[.72,.79,.9]],d0=[.24,.15,.07],p0=_=>{if(Pc[_]!==void 0)return Pc[_];let L=h.towns[_],B=u.uTown.value[_].z-1.5,C=Uu(_),F=-2.5,H=-1;for(let G of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(G-C),Math.cos(G-C)))<.75)continue;let Q=0;for(let[te,V]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])Qr(L.c[0]/100+yc[_][0]+(B*te+V)*Math.cos(G),L.c[1]/100+yc[_][1]+(B*te+V)*Math.sin(G))===_&&Q++;Q>H&&(H=Q,F=G)}return Pc[_]=F};function m0(){if(!Cc.length)return;let _=u.uT.value,L={},B=2*Math.tan(T.fov*Math.PI/360)/Kt,C=T.matrixWorld.elements,F=(t?1:1.4)*zt(u.uFar.value*1.6-.4,0,1);for(let H of Cc){let G=Wp[H.k];if(!G)continue;let Q=L[H.a]=(L[H.a]??-1)+1,te=p0(H.a),V=er(H.a),Y=(u.uTown.value[H.a].z-1.5)*V[2],ie=Math.hypot(T.position.x-V[0],T.position.y-V[1],T.position.z),de=Math.max(1.05,(t?31:47)*B*ie/1.76),he=Y*1.06+.9*de+.7*(1-u.uFar.value),_e=V[0]+he*Math.cos(te)-Q*1.45*de*Math.sin(te),Se=V[1]+he*Math.sin(te)+Q*1.45*de*Math.cos(te),Te=0,Ne=0;for(let[Tt,nn=0,Wt=0,Lt=0]of G){let en=wi(Tt);Te=Math.max(Te,Lt+en[0]),Ne=Math.max(Ne,Math.hypot(nn,Wt)+en[1])}let qe=tr(_e,Se),Ze=Math.min(1.45/Te,.86/Ne),it=lt(.55,.16,u.uFar.value)+(bt?0:.3*Math.sin(_*.55+H.a)),xt=Math.cos(it),Vt=Math.sin(it);rt(_e,Se,qe,.78*de),k(fi("plinth",16),_e,Se,qe,de,0,-9,0,Ee,Ee,13,.5);for(let[Tt,nn=0,Wt=0,Lt=0]of G){let en=_e+(nn*xt-Wt*Vt)*Ze*de,Ti=Se+(nn*Vt+Wt*xt)*Ze*de,lr=qe+(.31+Lt*Ze)*de,Gu=Ze*de/(ht.has(Tt)?1+u.uFar.value:1);if(k(fi(Tt,60),en,Ti,lr,Gu,it,-9,0,f0[H.first?0:1],Ee,77,.5),F>0)for(let F0 of[-1,1])for(let O0 of[-1,1]){let B0=F*B*ie,z0=.22*de,zc=kc=>B0*(F0*C[kc]+O0*C[4+kc])-z0*C[8+kc];k(fi(Tt,60),en+zc(0),Ti+zc(1),lr+zc(2),Gu,it,-9,0,d0,Ee,205,.5)}}}}function g0(){if(!$r)return;bc();let _=u.uT.value,L={},B=2*Math.tan(T.fov*Math.PI/360)/Kt;for(let C of $r){if(C.state==="go"&&C.a!==C.b){let Te=(Za=Za||Au(h,ln))(C.a,C.b),Ne=zt(C.f,0,1)*Te.len,qe=Te.L[Te.L.length-1];for(let Lt of Te.L){if(Ne<=Lt.p.len){qe=Lt;break}Ne-=Lt.p.len}let Ze=ei(qe.p,qe.back?qe.p.len-Ne:Ne,0),it=qe.sea||Ze[4],xt=it?Ge.t<3?"sailship":"steamship":C.kind===2?"lorry":C.kind===1?"loco":"cart",Vt=B*Math.hypot(T.position.x-Ze[0],T.position.y-Ze[1],T.position.z),Tt=Math.max(it?1:C.kind===1?1.35:1.8,(it?t?26:32:C.kind===1?t?17:22:t?25:32)*Vt/(2*wi(xt)[1]));it||rt(Ze[0],Ze[1],Ze[2],wi(xt)[1]*Tt*.95);let nn=C.yaw=Cn(C.yaw??Ze[3]+(qe.back?Math.PI:0),Ze[3]+(qe.back?Math.PI:0),.14);k(fi(xt,40),Ze[0],Ze[1],it?0:Ze[2],Tt,nn,-9,0,xt==="lorry"?fu[6]:Ee,Ee,13,.5);let Wt=[Ze[0],Ze[1],(it?.55:.8)*wi(xt)[0]*Tt+(it?0:Ze[2])];if(xt==="loco"){let Lt=ei(qe.p,(qe.back?qe.p.len-Ne:Ne)-(qe.back?-1:1)*.66*Tt,0);k(fi("wagon",80),Lt[0],Lt[1],Lt[2],Tt,nn,-9,0,bi[C.id%2],Ee,13,.5),Wt=[Lt[0],Lt[1],Lt[2]+.8*wi("wagon")[0]*Tt]}Ka(Wt[0],Wt[1],Wt[2],(t?16:20)*Vt,-1.45,Zi,_*4+C.id,0);continue}if(C.state==="work"&&C.site&&Xe.d<150&&Ya.some(Te=>Te.k.startsWith(C.site)))continue;if(C.state==="work"&&!C.site&&Xe.d<150){let Te=Qa(C.a),Ne=L[C.a+"w"]=(L[C.a+"w"]??0)+1,qe=Te[Math.min(Te.length-1,Ne+1)];Ka(qe[0],qe[1],qe[2],wc()*1.05,2.2,gc,_*4.8+C.id*2);continue}let F=h.towns[C.a],H=L[C.a]=(L[C.a]??-1)+1,G=Uu(C.a)+Math.ceil(H/2)*.62*(H%2?-1:1),Q=u.uTown.value[C.a],te=er(C.a),V=(Q.z-1.5)*te[2]+.6+H*.4,Y=te[0]+V*Math.cos(G),ie=te[1]+V*Math.sin(G),de=tr(Y,ie),he=B*Math.hypot(T.position.x-Y,T.position.y-ie,T.position.z);if(C.state==="work"){let Te=wi("crane")[0],Ne=Math.max(1.3,(t?32:42)*he/Te);rt(Y,ie,de,.34*Ne),k(fi("crane",40),Y,ie,de,Ne,_*.45+C.id*2,-9,0,Ee,Ee,13,.5)}let _e=Math.max(wc(),(C.state==="work"?t?27:34:t?22:28)*he),Se=C.state==="work"?.8*_e:0;Ka(Y+Se,ie-Se*.4,de,_e,-1.45+(C.state==="work"?.9:0),C.state==="work"?gc:Zi,_*(C.state==="work"?4.8:4)+C.id*2)}}let Ja={};function Qa(_){let L=Ge&&Ge.areas[_],B=h.towns[_],C=L?$i(B,L):4,F=C+"";if(Ja[_]&&Ja[_].key===F)return Ja[_].l;let H=B.c,G=B.b.slice(0,C).map(ie=>[ie[0]/100,ie[1]/100]),Q=[],te=H[0]/100,V=H[1]/100;for(let ie=-7;ie<=5;ie+=.45)for(let de=-7;de<=7;de+=.45){let he=te+de,_e=V+ie,Se=nt(he,_e)&&nt(he-.5,_e)&&nt(he+.5,_e)&&nt(he,_e-.4),Te=Math.hypot(de,ie*1.15);if(Se){for(let[Ne,qe]of G){let Ze=Math.abs(he-Ne),it=_e-qe;if(Math.max(Ze,Math.abs(it))<1.62){Se=!1;break}Ze<1.7&&it>0&&it<4.6&&(Te+=(4.6-it)*1.1)}Se&&Q.push([Te,he,_e])}}Q.sort((ie,de)=>ie[0]-de[0]);let Y=[];for(let[,ie,de]of Q)if(Y.every(he=>Math.hypot(he[0]-ie,he[1]-de)>1.15)&&Y.push([ie,de,tr(ie,de)+.03]),Y.length>5)break;return Y.length||Y.push([te,V,H[2]/100]),Ja[_]={key:F,l:Y},Y}let Zr=(_,L)=>{let B=Qa(_);return B[Math.min(B.length-1,L)]},nr=new Map,ja=[],v0=(_,L,B)=>{let C=(Za=Za||Au(h,ln))(_,L),F=zt(B,0,1)*C.len,H=C.L[C.L.length-1];for(let Q of C.L){if(F<=Q.p.len){H=Q;break}F-=Q.p.len}let G=ei(H.p,H.back?H.p.len-F:F,0);return{q:G,yaw:G[3]+(H.back?Math.PI:0),wet:H.sea||G[4]}};function x0(_){if(!ja.length)return;let L=u.uT.value,B=2*Math.tan(T.fov*Math.PI/360)/Kt,C=u.uFar.value;for(let F of ja){let H=nr.get(F.id);(!H||H.P!==F.P)&&(H&&H.gone(),H=Np(F.P,{mesh:w,own:b,scene:P}),H.ready(),nr.set(F.id,H));let G=(t?58:80)*(F.big||1),Q,te,V,Y,ie,de=!1,he=!1,_e=(Se,Te,Ne)=>Math.max(1.22,G*lt(1,1.15,C)*B*Math.hypot(T.position.x-Se,T.position.y-Te,T.position.z-Ne));if(F.b!==void 0&&F.b!==F.a){let Se=v0(F.a,F.b,F.f);[Q,te,V]=Se.q,de=!!Se.wet,Y=Se.yaw,he=!0,ie=_e(Q,te,V);let Te=Zr(F.a,F.k||0),Ne=Zr(F.b,F.k||0),qe=zt(F.f*14,0,1),Ze=zt((1-F.f)*14,0,1);if(qe<1&&(Q=lt(Te[0],Q,qe),te=lt(Te[1],te,qe),V=lt(Te[2],V,qe)),Ze<1&&(Q=lt(Ne[0],Q,Ze),te=lt(Ne[1],te,Ze),V=lt(Ne[2],V,Ze)),de){let it=Ge.t<3?"sailship":Ge.t<10?"steamship":"ferry",xt=Math.max(1.2,ie*.95/wi(it)[0]);k(fi(it,40),Q,te,0,xt,Y,-9,0,Ee,Ee,13,.5),V=.42*wi(it)[0]*xt}}else{let Se=Zr(F.a,F.k||0),Te=[-2.15,-2.75,-1.55,2.7][F.k||0],Ne=er(F.a),qe=(u.uTown.value[F.a].z-1.5)*Ne[2];ie=_e(Se[0],Se[1],Se[2]);let Ze=Ne[0]+(qe+.35*ie)*Math.cos(Te),it=Ne[1]+(qe+.35*ie)*Math.sin(Te);Q=lt(Se[0],Ze,C),te=lt(Se[1],it,C),V=lt(Se[2],tr(Ze,it),C),Y=Math.atan2(T.position.y-te,T.position.x-Q)+(F.turn||0)}if(H.yaw=H.yaw===void 0||bt?Y:Cn(H.yaw,Y,_*(he?4:6)),F.P.walk=he&&!de?7.5:0,F.P.run(_,bt),F.light&&F.light(F.a),H.at=[Q,te,V,ie],H.show(Q,te,V,ie,H.yaw,F.a,bt),de||rt(Q,te,V,.3*ie),F.ring){let Se=.42*ie;k(fi("ring",6),Q,te,V+.03,Se*(1+.05*Math.sin(L*3)),0,-9,0,Ee,Ee,13,.5)}}}function _0(_){ja=_||[];let L=new Set(ja.map(B=>B.id));for(let[B,C]of nr)L.has(B)||(C.gone(),nr.delete(B));wt()}function Ou(_,L){let B=null,C=1;for(let[F,H]of nr){if(!H.at)continue;let[G,Q,te,V]=H.at,[Y,ie]=Ls.project(G,Q,te+V*.5),de=V/2/(2*Math.tan(T.fov*Math.PI/360)/Kt*Math.hypot(T.position.x-G,T.position.y-Q,T.position.z-te)),he=Math.max(Math.abs(_-Y)/Math.max(18,de*.62),Math.abs(L-ie)/Math.max(24,de*1.1));he<C&&(C=he,B=F)}return B}let Jr=-1,ir=0,Ic=0;function y0(_){let L=new Float32Array(g*M),B=[-190,-172,200,205];for(let F of h.areas[_])for(let H=0;H<M;H++){let G=B[3]-(H+.5)/M*377,Q=[];for(let te=0,V=F.length/2,Y=V-1;te<V;Y=te++){let ie=F[2*Y+1]/10,de=F[2*te+1]/10;ie>G!=de>G&&Q.push((F[2*Y]+(F[2*te]-F[2*Y])*(G-ie)/(de-ie))/10)}Q.sort((te,V)=>te-V);for(let te=0;te+1<Q.length;te+=2){let V=(Q[te]+190)/390*g,Y=(Q[te+1]+190)/390*g;for(let ie=Math.max(0,Math.floor(V));ie<=Math.min(g-1,Math.floor(Y));ie++)L[H*g+ie]=Math.max(L[H*g+ie],Math.min(ie+1,Y)-Math.max(ie,V))}}let C=new Float32Array(g*M);for(let F=0;F<2;F++){for(let H=0;H<M;H++)for(let G=0;G<g;G++){let Q=H*g+G;C[Q]=(L[H*g+Math.max(0,G-1)]+L[Q]*2+L[H*g+Math.min(g-1,G+1)])/4}for(let H=0;H<M;H++)for(let G=0;G<g;G++){let Q=H*g+G;L[Q]=(C[Math.max(0,H-1)*g+G]+C[Q]*2+C[Math.min(M-1,H+1)*g+G])/4}}for(let F=0;F<L.length;F++)S[F]=L[F]*255;N.needsUpdate=!0}let Qr=(_,L)=>{_*=10,L*=10;for(let B=0;B<13;B++)for(let C of h.areas[B]){let F=!1;for(let H=0,G=C.length/2,Q=G-1;H<G;Q=H++)C[2*H+1]>L!=C[2*Q+1]>L&&_<(C[2*Q]-C[2*H])*(L-C[2*H+1])/(C[2*Q+1]-C[2*H+1])+C[2*H]&&(F=!F);if(F)return B}return-1};function M0(_,L,B,C=9){let F=Qr(_,L);if(F>=0&&(!B||B[F]))return F;let H=-1,G=C*10;_*=10,L*=10;for(let Q=0;Q<13;Q++)if(!(B&&!B[Q])){for(let te of h.areas[Q])for(let V=0;V<te.length;V+=4){let Y=Math.hypot(te[V]-_,te[V+1]-L);Y<G&&(G=Y,H=Q)}for(let te of h.towns[Q].s.O){let V=Math.hypot(te[0]/10-_,te[1]/10-L)*.8;V<G&&(G=V,H=Q)}}return H>=0?H:F}let kn=2,Kt=2,$t={l:0,r:0,t:0,b:0},sr=[0,0],S0=[...h.areas.flatMap(_=>_.flatMap(L=>{let B=[];for(let C=0;C<L.length;C+=16)B.push([L[C]/10,L[C+1]/10]);return B})),[u.uFrame.value.x,u.uFrame.value.y],[u.uFrame.value.x,u.uFrame.value.w],[u.uFrame.value.z,u.uFrame.value.y],[u.uFrame.value.z,u.uFrame.value.w]],Bu="",Lc=null;function Nc(){let _=[kn,Kt,$t.l,$t.r,$t.t,$t.b].join();if(_===Bu)return{...Lc};let L=Math.max(120,kn-$t.l-$t.r)*.965,B=Math.max(120,Kt-$t.t-$t.b)*.955,C=53,F=Kt/(2*Math.tan(T.fov*Math.PI/360)),H=Math.sin(C*Math.PI/180),G=Math.cos(C*Math.PI/180),Q=-13,te=14,V=700;for(let Y=0;Y<14;Y++){let ie=9,de=-9,he=9,_e=-9;for(let[Se,Te]of S0){let Ne=V+G*(Te-te),qe=(Se-Q)/Ne,Ze=H*(Te-te)/Ne;ie=Math.min(ie,qe),de=Math.max(de,qe),he=Math.min(he,Ze),_e=Math.max(_e,Ze)}Q+=(ie+de)/2*V,te+=(he+_e)/2*V/H,V*=Math.max((de-ie)*F/L,(_e-he)*F/B)}return Bu=_,Lc={x:Q,y:te,d:V,az:0,el:C},{...Lc}}let Xe={x:-13,y:14,d:800,az:0,el:53},at={...Xe},b0=null,rr=_=>_<45?lt(26,33,Qi(22,45,_)):lt(33,53,Qi(45,330,_));function w0(_){let L=_.flatMap(Y=>Array.isArray(Y)?[Y]:h.areas[Y].flatMap(ie=>{let de=[];for(let he=0;he<ie.length;he+=16)de.push([ie[he]/10,ie[he+1]/10]);return de})),B=Math.max(120,kn-$t.l-$t.r)*.94,C=Math.max(120,Kt-$t.t-$t.b)*.9,F=Kt/(2*Math.tan(T.fov*Math.PI/360)),H=0,G=0,Q=300,te=50;for(let[Y,ie]of L)H+=Y/L.length,G+=ie/L.length;for(let Y=0;Y<14;Y++){te=rr(Q);let ie=Math.sin(te*Math.PI/180),de=Math.cos(te*Math.PI/180),he=9,_e=-9,Se=9,Te=-9;for(let[Ne,qe]of L){let Ze=Math.max(20,Q+de*(qe-G)),it=(Ne-H)/Ze,xt=ie*(qe-G)/Ze;he=Math.min(he,it),_e=Math.max(_e,it),Se=Math.min(Se,xt),Te=Math.max(Te,xt)}H+=(he+_e)/2*Q,G+=(Se+Te)/2*Q/ie,Q*=Math.max((_e-he)*F/B,(Te-Se)*F/C)}let V=Nc();return Q>V.d*.96?V:{x:H,y:G,d:Math.max(60,Q),az:0,el:te}}let eo=0,Cs=0,is=!1,zu=_=>{is=!1,Object.assign(at,Nc()),_&&Object.assign(Xe,at),Jr=-1,ir=0,wt()};function T0(_,L=1,B=!1,C){is=!1;let F=h.towns[_],H=Math.max(120,kn-$t.l-$t.r),G=Math.max(120,Kt-$t.t-$t.b),Q=Math.tan(T.fov*Math.PI/360),te=Math.max(F.R/100,7)+4,V=Math.max(2.15*te*Kt/(2*Q)/H,2*te*.62*Kt/(2*Q)/G)*L;Object.assign(at,{x:F.c[0]/100,y:F.c[1]/100,d:V,az:0,el:rr(V)-3},C),B&&Object.assign(Xe,at),wt()}function to(){let _=Nc();at.d=zt(at.d,16,_.d*1.12);let L=1-zt(at.d/_.d,0,1);at.x=zt(at.x,lt(_.x,-185,L**.6),lt(_.x,185,L**.6)),at.y=zt(at.y,lt(_.y,-165,L**.6),lt(_.y,195,L**.6))}function A0(){let _=Xe.az*Math.PI/180,L=Xe.el*Math.PI/180,B=Xe.x-Math.sin(_)*Math.cos(L)*Xe.d,C=Xe.y-Math.cos(_)*Math.cos(L)*Xe.d,F=Math.sin(L)*Xe.d+1;T.position.set(B,C,F),T.up.set(0,0,1),T.lookAt(Xe.x,Xe.y,1),T.near=Math.max(.5,Xe.d*.06),T.far=Xe.d*9+500,u.uNear.value=T.near,T.aspect=kn/Kt,T.setViewOffset(kn,Kt,sr[0],sr[1],kn,Kt),T.updateProjectionMatrix(),T.updateMatrixWorld(),T.matrixWorldInverse.copy(T.matrixWorld).invert(),u.uVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),u.uEye.value.copy(T.position),u.uFog.value.set(Xe.d*1.25+20,Xe.d*4.2+260);let H=T.matrixWorld.elements;u.uRight.value.set(H[0],H[1],H[2]),u.uUp.value.set(H[4],H[5],H[6])}let no=new re;function ss(_,L,B=.62){no.set(_/kn*2-1,1-L/Kt*2,.5).unproject(T).sub(T.position);let C=(B-T.position.z)/no.z;return C>0?[T.position.x+no.x*C,T.position.y+no.y*C]:null}let di=new Map,rs=0,E0=null,Ps=!1,io=_=>{let L=i.getBoundingClientRect();return[_.clientX-L.left,_.clientY-L.top]},R0=_=>{Ps&&(i.setPointerCapture?.(_.pointerId),di.set(_.pointerId,io(_)),rs=0,E0=null,b0=null,Cs=0,i.classList.add("drag"))},C0=_=>{let L=io(_);if(!di.has(_.pointerId)){if(_.pointerType==="mouse"&&e.onHover){let C=ss(...L);e.onHover(C?Qr(...C):-1,...L)}return}let B=di.get(_.pointerId);if(di.size===1){let C=L[0]-B[0],F=L[1]-B[1];if(rs+=Math.abs(C)+Math.abs(F),rs<5&&_.pointerType!=="mouse")return;if(_.buttons&2||_.shiftKey)at.az=zt(at.az+C*.25,-70,70),at.el=zt(at.el+F*.18,22,74),Xe.az=at.az,Xe.el=at.el;else{let H=ss(...B),G=ss(...L);H&&G&&(at.x+=H[0]-G[0],at.y+=H[1]-G[1],to(),Xe.x=at.x,Xe.y=at.y)}di.set(_.pointerId,L)}else if(di.size===2){let C=[...di].find(([ie])=>ie!==_.pointerId)[1],F=Math.hypot(L[0]-C[0],L[1]-C[1]),H=Math.hypot(B[0]-C[0],B[1]-C[1])||1,G=Math.atan2(L[1]-C[1],L[0]-C[0]),Q=Math.atan2(B[1]-C[1],B[0]-C[0]);rs+=9;let te=[(L[0]+C[0])/2,(L[1]+C[1])/2],V=ss(...te);Dc(H/F,V,!0);let Y=(G-Q)*180/Math.PI;Y>180&&(Y-=360),Y<-180&&(Y+=360),at.az=zt(at.az+Y*.8,-70,70),Xe.az=at.az,di.set(_.pointerId,L)}rs>=5&&(is=!0),wt()};function Dc(_,L,B){let C=at.d;at.d*=_,to();let F=1-at.d/C;L&&F>0&&(at.x+=(L[0]-at.x)*F,at.y+=(L[1]-at.y)*F),to(),Math.abs(at.az)<71&&(at.el=rr(at.d)),B&&Object.assign(Xe,at),is=!0,wt()}let P0=_=>{if(!di.has(_.pointerId))return;let L=io(_);if(di.delete(_.pointerId),i.classList.remove("drag"),rs<6&&Ps&&e.onHero){let B=Ou(...L);if(B){e.onHero(B);return}}if(rs<6&&Ps&&e.onFolk){let B=i0(...L);if(B){e.onFolk(Pu(B));return}}if(rs<6&&Ps&&e.onPick){let B=ss(...L);if(B){let C=-1,F=1e9;h.towns.forEach((H,G)=>{let Q=er(G),te=Math.hypot(B[0]-Q[0],B[1]-Q[1]-1)/(H.R/100);te<F&&(F=te,C=G)}),e.onPick(F<1.15?C:Qr(...B),...L)}}},I0=_=>{Ps&&(_.preventDefault(),Dc(Math.exp(zt(_.deltaY,-120,120)*(_.ctrlKey?.006:.0016)),ss(...io(_))))};i.addEventListener("pointerdown",R0),i.addEventListener("pointermove",C0),i.addEventListener("pointerup",P0),i.addEventListener("pointercancel",_=>{di.delete(_.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>e.onHover&&e.onHover(-1)),i.addEventListener("wheel",I0,{passive:!1}),i.addEventListener("contextmenu",_=>Ps&&_.preventDefault());let pi=1,so=0,as=0,ar=0,Uc=0,ro=!0,bt=!!e.still,os=e.night?1:0,Is=os,or=null,ao=!1,Fc=1,ku=1,oo=(_,L,B,C)=>C.set(lt(_[0],L[0],B),lt(_[1],L[1],B),lt(_[2],L[2],B));function L0(){let _=os;if(or){let L=(u.uT.value-or.t)/or.d;if(L>=1)or=null;else{let B=Qi(.18,.42,L)*(1-Qi(.66,.92,L));_=os<.5?B*.92:1-B}}if(u.uMix.value=_,oo(ji.sunC,_c.sunC,Qi(0,.8,_),u.uSunC.value),oo(ji.sky,_c.sky,_,u.uSkyC.value),oo(ji.gnd,_c.gnd,_,u.uGndC.value),oo(ji.haze,_c.haze,_,u.uHaze.value),_>.02&&_<.98){let L=Math.sin(_*Math.PI);u.uSunC.value.multiply(new re(1+.1*L,1-.18*L,1-.42*L)),u.uHaze.value.multiply(new re(1+.3*L,1-.02*L,1-.18*L))}}let ls=Fr,cs=Fr,hs=null,lo=!1;function N0(_){if(hs){let ie=(u.uT.value-hs.t)/hs.d;cs=ie<1?bu((.36+ie)%1,lo):Fr,ie>=1&&(hs=null)}if(ls!==cs){let ie=bt?1:1-Math.exp(-_*(hs?9:2.2)),de=0;ls=ls.map((he,_e)=>{let Se=cs[_e]-he;return de=Math.max(de,Math.abs(Se)),he+Se*ie}),(de<.002||bt)&&(ls=cs)}let[L,B,C,F,H,G,Q,te]=ls;if(u.uYa.value.set(L,B,C,F),u.uYb.value.set(H,te),F>0){let ie=1-u.uMix.value;u.uSunC.value.multiply(new re(1-.13*F,1-.07*F,1+.03*F)),u.uGndC.value.multiplyScalar(1+.75*F),u.uSkyC.value.multiply(new re(1-.06*F*ie,1-.02*F*ie,1+.03*F*ie))}let V=Q*.3*zt((95-Xe.d)/40,0,1),Y=bt?0:Math.max(G*(Xe.d>200?.7:1),V);Hr.visible=Y>.01,Y>.01&&(u.uFk.value.set(Y,G>=V?0:1),u.uFl.value.set(Xe.x,Xe.y,0,zt(Xe.d*1.35,16,470)))}function Vu(_){u.uStill.value=bt?1:0,u.uPx.value=2*Math.tan(T.fov*Math.PI/360)/Kt,Cs&&(eo+=(Cs-eo)*(1-Math.exp(-_*2.2)),Math.abs(Math.log(at.d/Xe.d))<.012&&Math.hypot(at.x-Xe.x,at.y-Xe.y)<Xe.d*.01&&(Cs=0)),u.uT.value+=_;let L=u.uT.value,B=1-Math.exp(-_*(Cs?eo:4.2));bt&&(Object.assign(Xe,at),os=Is);let C=Cs?.42*Math.hypot(at.x-Xe.x,at.y-Xe.y):0;Xe.d*=Math.exp(Math.log((at.d+C)/Xe.d)*B),Xe.x=lt(Xe.x,at.x,B),Xe.y=lt(Xe.y,at.y,B),Xe.az=lt(Xe.az,at.az,B),Xe.el=lt(Xe.el,C>1?rr(at.d+C):at.el,B);{let F=bt?1:B,H=($t.r-$t.l)/2,G=($t.b-$t.t)/2;sr=[lt(sr[0],H,F),lt(sr[1],G,F)]}os=Math.abs(Is-os)<.004?Is:lt(os,Is,1-Math.exp(-_*3)),u.uSel.value=lt(u.uSel.value,ir,bt?1:1-Math.exp(-_*7)),u.uPaint.value=lt(u.uPaint.value,Ic,bt?1:1-Math.exp(-_*11)),u.uPaint.value<.004&&!Ic&&(u.uPaint.value=0),Bc.step(_,bt),u.uReal.value=lt(u.uReal.value,Bc.on?0:Yr,bt?1:1-Math.exp(-_*2.4)),u.uReal.value<.004&&!Yr&&(u.uReal.value=0),u.uOld.value=lt(u.uOld.value,js,bt?1:1-Math.exp(-_*(Yr&&!js?.7:2.4))),u.uOld.value<.004&&!js&&(u.uOld.value=0),u.uRealK.value=bt?1:Math.min(1,u.uRealK.value+_/1.7),L0(),N0(_),Fc=lt(Fc,ku,1-Math.exp(-_*3)),u.uGo.value+=_*(Fc-1);for(let F=0;F<13;F++)if(m[F]!==x[F]){let H=x[F];m[F]=bt||Math.abs(m[F]-H)<.01?H:lt(m[F],H,1-Math.exp(-_*9)),u.uLight.value[F]=v[F]*m[F]}if(Mc.forEach((F,H)=>{let G=(F[0]+L*.42*(1+.2*H%3)+230)%470-230;ts.P.array[H*4]=G,u.uCloud.value[H].set(G,F[1],F[2]*1.05,u.uCl.value*(1-u.uMix.value*.6))}),ts.P.needsUpdate=!0,u.uFar.value=.95*Qi(150,460,Xe.d),u.uCl.value=Qi(170,420,Xe.d)*(Ge&&Ge.clouds===0?0:.93),ts.m.visible=u.uCl.value>.01,Ge&&pn(bt?0:_),A0(),L<Qt&&!bt)!We&&(L*30|0)%4===0&&(We=1),L-Be>.35&&(We=2);else if(Qt&&L>=Qt){Qt=0,We=2;let F=st.length;st=[],F&&$e()}ze(),pt.render(P,T,Xt,Xe.d,bt||!_),qt(P,T,Xe.d,u.uQuality.value),e.onFrame&&e.onFrame(Ls)}function Oi(_){if(so=0,ao||!ro)return;let L=as?Math.min(.05,(_-as)/1e3):.016;if(as&&!bt){let B=_-as;if(B>27?ar++:B<20&&Uc++,ar+Uc>=50){let C=Math.min(devicePixelRatio||1,2);ar>24&&pi>.8?(pi=Math.max(.8,pi*.84),l.setPixelRatio(pi),l.setSize(kn,Kt,!1)):ar>24&&B>90&&(Oi.bad=(Oi.bad||0)+1)>1?(bt=!0,or=null,e.onSlow&&e.onSlow()):ar<3&&pi<C&&!Oi.max&&(pi=Math.min(C,pi*1.12),l.setPixelRatio(pi),l.setSize(kn,Kt,!1),Oi.n=(Oi.n||0)+1,Oi.n>4&&(Oi.max=1)),ar=Uc=0}}as=_,Vu(bt?0:L),bt||(so=requestAnimationFrame(Oi))}function wt(){!so&&ro&&!ao&&!D0&&(so=requestAnimationFrame(Oi))}let D0=!!e.manual,Oc=()=>{let _=i.getBoundingClientRect();kn=Math.max(2,Math.round(_.width)),Kt=Math.max(2,Math.round(_.height)),l.setPixelRatio(pi),l.setSize(kn,Kt,!1),wt()};pi=e.ratio||Math.min(devicePixelRatio||1,t?1.75:1.5),Oc(),new ResizeObserver(()=>{Oc(),to()}).observe(i),document.addEventListener("visibilitychange",()=>{ro=!document.hidden,as=0,ro&&wt()}),i.addEventListener("webglcontextlost",_=>{_.preventDefault(),ao=!0,e.onLost&&e.onLost()});let Bi=new re,Bc=Zp({R:l,U:u,cam:T,picture:Ga,texture:_=>d(_,Dn,!0),meshes:ye,ask:wt}),U0=()=>Ge?Ge.t>9?8:Ge.t>4?5:0:0,Ls={map:h,get high(){return!!u.uQuality.value},quality(_){u.uQuality.value=_?1:0,We=2,wt()},set:Ot,home:zu,visit:T0,zoom:Dc,cur:Xe,goal:at,info:()=>l.info.render,get strayed(){return is},get ratio(){return pi},size:Oc,pad(_,L){$t={...$t,..._},L&&(sr=[($t.r-$t.l)/2,($t.b-$t.t)/2]),wt()},free(_){Ps=_,i.style.touchAction=_?"none":""},still(_){bt=_,as=0,wt()},stop(_){ao=_,as=0,_||wt()},round(_,L){lo=!!L,hs=_&&!bt?{t:u.uT.value,d:_}:null,hs||(cs=Fr),wt()},season(_,L,B){hs=null,lo=!!B,cs=bu(_,lo),L&&(ls=cs),(ls!==cs||L)&&wt()},get year(){return ls},rise:Bc,hour(_){ku=_?_.wind:1;for(let L=0;L<13;L++)x[L]=_&&_.lit?_.lit[L]:1;_&&(Is=_.dark),wt()},night(_,L){Is=_?1:0,L&&(os=Is),wt()},swing(_){or=_&&!bt?{t:u.uT.value,d:_}:null},select(_){_>=0?(_!==Jr&&y0(_),ir=1):ir=0,Jr=_,wt()},clouds(_){u.uCl.value=_},paint(_){_&&(j(),u.uLev.value.set(_),u.uHov.value=-1),Ic=_?1:0,wt()},hover(_){u.uHov.value=_,wt()},at(_,L,B,C){let F=ss(_,L);return F?{a:M0(F[0],F[1],B,C),x:F[0],y:F[1]}:{a:-1}},hold:c0,holdAt(_,L){if(!mn)return;let B=ss(_,L);mn.on=!!B,B&&(mn.gx=B[0],mn.gy=B[1],mn.new&&(mn.x=B[0],mn.y=B[1],mn.new=!1)),wt()},letGo(_,L){if(!mn)return;if(mn.end=!0,_===void 0||_<0){mn.on=!1,wt();return}let B=null;if(L){for(let[F,H]of Fe)if(F.startsWith(L)&&H.t1<0&&(B=H,!mn.first))break}let C=er(_);mn.to=B?{x:B.x,y:B.y,z:B.z,s:B.s}:{x:C[0],y:C[1],z:1,s:.4},wt()},heroes:_0,heroAt(_){let L=nr.get(_);if(!L||!L.at)return null;let[B,C,F,H]=L.at,G=Ls.project(B,C,F),Q=Ls.project(B,C,F+H);return[Q[0],Q[1],G[1]-Q[1],B,C,F,H]},hit:Ou,street(_,L=!1,B=0,C){is=!1,B=B||zt(28*Kt/844,17,31);let F=Zr(_,0);Object.assign(at,{x:F[0],y:F[1]+1.4,d:B,az:0,el:rr(B)+U0()},C),L&&Object.assign(Xe,at),Jr=-1,ir=0,wt()},spots:Qa,glide(_){eo=0,Cs=_},look(_,L,B,C){is=!1,Object.assign(at,{x:_,y:L,d:B,az:0,el:rr(B)},C),wt()},find(_){let L=null;for(let[B,C]of Fe)if(B.startsWith(_)&&C.m!=="blades"&&C.m!=="vanes"&&C.m!=="sails"&&C.m!=="wheel"&&(!L||C.t1<0)&&(L=C,C.t1<0))break;return L&&[L.x,L.y,L.z]},realm:u0,prepare:_=>{Nu(_)},crews(_){$r=_,_||wt()},marks(_){Cc=_||[],wt()},frame(_,L){is=!1,Object.assign(at,w0(_)),L&&Object.assign(Xe,at),Jr=-1,ir=0,wt()},folkAt(){if(!jt||u.uT.value>jt.t1)return null;let _=jt.q;return Ls.project(_[0],_[1],_[2]+jt.h*1.12)},get near(){return ns},askFolk:Pu,feast:s0,cheer(_,L=5){Ru[_]=u.uT.value+L,wt()},get folk(){return kt.length},get crowd(){return Pn},get works(){return Ya.length},town(_,L){let B=er(_),C=Ge?Ge.areas[_].age:0;return L?Bi.set(B[0],B[1]-3.4-u.uFar.value*(u.uTown.value[_].z-1.5)*.9,.4):Bi.set(B[0],B[1]+2.2+u.uFar.value*(u.uTown.value[_].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][C]*(1+u.uFar.value)),Bi.project(T),[(Bi.x*.5+.5)*kn,(.5-Bi.y*.5)*Kt,Bi.z<1]},project(_,L,B){return Bi.set(_,L,B).project(T),[(Bi.x*.5+.5)*kn,(.5-Bi.y*.5)*Kt]},step(_,L=1){for(let B=0;B<L;B++)Vu(_)},get puffs(){return ue.instanceCount},smS:Ie,smQ:De,renderer:l,U:u};return zu(!0),Ls}export{db as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
