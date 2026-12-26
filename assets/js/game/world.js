var Su=0,Nc=1,bu=2;var ra=1,wu=2,_r=3,xs=0,Dn=1,mn=2,Us=0,yr=1,Dc=2,Uc=3,Fc=4,Ho=5;var Fs=100,Au=101,Tu=102,Eu=103,Ru=104,Cu=200,Wo=201,Pu=202,Iu=203,Oc=204,aa=205,Lu=206,Nu=207,Du=208,Uu=209,Fu=210,Ou=211,Bu=212,zu=213,ku=214,lo=0,co=1,ho=2,dr=3,uo=4,fo=5,po=6,mo=7,Bc=0,Vu=1,Gu=2,bi=0,zc=1,kc=2,Vc=3,Gc=4,Hc=5,Wc=6,Xc=7;var qc=300,Os=301,Mr=302,Xo=303,qo=304,Ls=1e3,vi=1001,go=1002,en=1003,Hu=1004;var oa=1005;var $e=1006,Yo=1007;var jn=1008;var un=1009,Yc=1010,Kc=1011,vs=1012,Ko=1013,hi=1014,Kn=1015,ui=1016,Zo=1017,$o=1018,Bs=1020,Zc=35902,$c=35899,Jc=1021,Qc=1022,Un=1023,Oi=1026,Hi=1027,fi=1028,Jo=1029,di=1030,Qo=1031;var jo=1033,la=33776,ca=33777,ha=33778,ua=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,fa=37490,cl=37491,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,_l=37817,yl=37818,Ml=37819,Sl=37820,bl=37821,wl=36492,Al=36494,Tl=36495,El=36283,Rl=36284,da=36285,Cl=36286;var Gr=2300,xo=2301,ao=2302,Ec=2303,Rc=2400,Cc=2401,Pc=2402;var Wu=3200;var jc=0,Xu=1,Zn="",Xn="srgb",Ns="srgb-linear",Hr="linear",Le="srgb";var oo=7680;var qu=519,Yu=512,Ku=513,Zu=514,pa=515,$u=516,Ju=517,th=518,eh=519,nh=35044,Sr=35048;var _s="300 es",Jn=2e3,Wr=2001;function gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qu(){let i=Xr("canvas");return i.style.display="block",i}var $h={},pr=null;function qr(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function ju(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=ju(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=ju(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vr(...i){let t=i.join(" ");t in $h||($h[t]=!0,ne(...i))}function tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ef={[lo]:lo,[ho]:po,[uo]:uo,[dr]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:dr},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,vo=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function vp(i,t){return(i%t+t)%t}function ac(i,t,e){return(1-e)*i+e*t}function nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(i,t){if(t.constructor===Float32Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rf(i,t){if(t.constructor===Float32Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oh=class oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var Ae=oh,yi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],g=n[s+3],h=r[a+0],x=r[a+1],_=r[a+2],y=r[a+3];if(g!==y||l!==h||c!==x||u!==_){let p=l*h+c*x+u*_+g*y;p<0&&(h=-h,x=-x,_=-_,y=-y,p=-p);let f=1-o;if(p<.9995){let S=Math.acos(p),I=Math.sin(S);f=Math.sin(f*S)/I,o=Math.sin(o*S)/I,l=l*f+h*o,c=c*f+x*o,u=u*f+_*o,g=g*f+y*o}else{l=l*f+h*o,c=c*f+x*o,u=u*f+_*o,g=g*f+y*o;let S=1/Math.sqrt(l*l+c*c+u*u+g*g);l*=S,c*=S,u*=S,g*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],g=r[a],h=r[a+1],x=r[a+2],_=r[a+3];return t[e]=o*_+u*g+l*x-c*h,t[e+1]=l*_+u*h+c*g-o*x,t[e+2]=c*_+u*x+o*h-l*g,t[e+3]=u*_-o*g-l*h-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),g=o(r/2),h=l(n/2),x=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*g+c*x*_,this._y=c*x*g-h*u*_,this._z=c*u*_+h*x*g,this._w=c*u*g-h*x*_;break;case"YXZ":this._x=h*u*g+c*x*_,this._y=c*x*g-h*u*_,this._z=c*u*_-h*x*g,this._w=c*u*g+h*x*_;break;case"ZXY":this._x=h*u*g-c*x*_,this._y=c*x*g+h*u*_,this._z=c*u*_+h*x*g,this._w=c*u*g-h*x*_;break;case"ZYX":this._x=h*u*g-c*x*_,this._y=c*x*g+h*u*_,this._z=c*u*_-h*x*g,this._w=c*u*g+h*x*_;break;case"YZX":this._x=h*u*g+c*x*_,this._y=c*x*g+h*u*_,this._z=c*u*_-h*x*g,this._w=c*u*g-h*x*_;break;case"XZY":this._x=h*u*g-c*x*_,this._y=c*x*g-h*u*_,this._z=c*u*_+h*x*g,this._w=c*u*g+h*x*_;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],g=e[10],h=n+o+g;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lh=class lh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*u,this.y=n+l*u+o*c-r*g,this.z=s+l*g+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lh.prototype.isVector3=!0;var et=lh,oc=new et,Jh=new yi,ch=class ch{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],g=n[7],h=n[2],x=n[5],_=n[8],y=s[0],p=s[3],f=s[6],S=s[1],I=s[4],L=s[7],P=s[2],N=s[5],m=s[8];return r[0]=a*y+o*S+l*P,r[3]=a*p+o*I+l*N,r[6]=a*f+o*L+l*m,r[1]=c*y+u*S+g*P,r[4]=c*p+u*I+g*N,r[7]=c*f+u*L+g*m,r[2]=h*y+x*S+_*P,r[5]=h*p+x*I+_*N,r[8]=h*f+x*L+_*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],g=u*a-o*c,h=o*l-u*r,x=c*r-a*l,_=e*g+n*h+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=g*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=x*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ch.prototype.isMatrix3=!0;var le=ch,lc=new le,Qh=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var we=_p();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=Xr("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Mp=0,hc=new et,Tn=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=$e,a=jn,o=Un,l=un,c=i.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=zs(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=qc;Tn.DEFAULT_ANISOTROPY=1;var hh=class hh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],g=l[8],h=l[1],x=l[5],_=l[9],y=l[2],p=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(g-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(g+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,L=(x+1)/2,P=(f+1)/2,N=(u+h)/4,m=(g+y)/4,d=(_+p)/4;return I>L&&I>P?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=N/n,r=m/n):L>P?L<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(L),n=N/s,r=d/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=m/r,s=d/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(g-y)*(g-y)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(g-y)/S,this.z=(h-u)/S,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hh.prototype.isVector4=!0;var ve=hh,yo=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Go=class Go{constructor(t,e,n,s,r,a,o,l,c,u,g,h,x,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,g,h,x,_,y,p)}set(t,e,n,s,r,a,o,l,c,u,g,h,x,_,y,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=g,f[14]=h,f[3]=x,f[7]=_,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let h=a*u,x=a*g,_=o*u,y=o*g;e[0]=l*u,e[4]=-l*g,e[8]=c,e[1]=x+_*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=_+x*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,x=l*g,_=c*u,y=c*g;e[0]=h+y*o,e[4]=_*o-x,e[8]=a*c,e[1]=a*g,e[5]=a*u,e[9]=-o,e[2]=x*o-_,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,x=l*g,_=c*u,y=c*g;e[0]=h-y*o,e[4]=-a*g,e[8]=_+x*o,e[1]=x+_*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,x=a*g,_=o*u,y=o*g;e[0]=l*u,e[4]=_*c-x,e[8]=h*c+y,e[1]=l*g,e[5]=y*c+h,e[9]=x*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,x=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=y-h*g,e[8]=_*g+x,e[1]=g,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=x*g+_,e[10]=h-y*g}else if(t.order==="XZY"){let h=a*l,x=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=-g,e[8]=c*u,e[1]=h*g+y,e[5]=a*u,e[9]=x*g-_,e[2]=_*g-x,e[6]=o*u,e[10]=y*g+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,bp)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ss.crossVectors(n,Hn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ss.crossVectors(n,Hn)),ss.normalize(),Ba.crossVectors(Hn,ss),s[0]=ss.x,s[4]=Ba.x,s[8]=Hn.x,s[1]=ss.y,s[5]=Ba.y,s[9]=Hn.y,s[2]=ss.z,s[6]=Ba.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],g=n[5],h=n[9],x=n[13],_=n[2],y=n[6],p=n[10],f=n[14],S=n[3],I=n[7],L=n[11],P=n[15],N=s[0],m=s[4],d=s[8],w=s[12],E=s[1],C=s[5],F=s[9],O=s[13],U=s[2],V=s[6],$=s[10],Q=s[14],at=s[3],Z=s[7],j=s[11],ot=s[15];return r[0]=a*N+o*E+l*U+c*at,r[4]=a*m+o*C+l*V+c*Z,r[8]=a*d+o*F+l*$+c*j,r[12]=a*w+o*O+l*Q+c*ot,r[1]=u*N+g*E+h*U+x*at,r[5]=u*m+g*C+h*V+x*Z,r[9]=u*d+g*F+h*$+x*j,r[13]=u*w+g*O+h*Q+x*ot,r[2]=_*N+y*E+p*U+f*at,r[6]=_*m+y*C+p*V+f*Z,r[10]=_*d+y*F+p*$+f*j,r[14]=_*w+y*O+p*Q+f*ot,r[3]=S*N+I*E+L*U+P*at,r[7]=S*m+I*C+L*V+P*Z,r[11]=S*d+I*F+L*$+P*j,r[15]=S*w+I*O+L*Q+P*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],g=t[6],h=t[10],x=t[14],_=t[3],y=t[7],p=t[11],f=t[15],S=l*x-c*h,I=o*x-c*g,L=o*h-l*g,P=a*x-c*u,N=a*h-l*u,m=a*g-o*u;return e*(y*S-p*I+f*L)-n*(_*S-p*P+f*N)+s*(_*I-y*P+f*m)-r*(_*L-y*N+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],g=t[9],h=t[10],x=t[11],_=t[12],y=t[13],p=t[14],f=t[15],S=e*o-n*a,I=e*l-s*a,L=e*c-r*a,P=n*l-s*o,N=n*c-r*o,m=s*c-r*l,d=u*y-g*_,w=u*p-h*_,E=u*f-x*_,C=g*p-h*y,F=g*f-x*y,O=h*f-x*p,U=S*O-I*F+L*C+P*E-N*w+m*d;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return t[0]=(o*O-l*F+c*C)*V,t[1]=(s*F-n*O-r*C)*V,t[2]=(y*m-p*N+f*P)*V,t[3]=(h*N-g*m-x*P)*V,t[4]=(l*E-a*O-c*w)*V,t[5]=(e*O-s*E+r*w)*V,t[6]=(p*L-_*m-f*I)*V,t[7]=(u*m-h*L+x*I)*V,t[8]=(a*F-o*E+c*d)*V,t[9]=(n*E-e*F-r*d)*V,t[10]=(_*N-y*L+f*S)*V,t[11]=(g*L-u*N-x*S)*V,t[12]=(o*w-a*C-l*d)*V,t[13]=(e*C-n*w+s*d)*V,t[14]=(y*I-_*P-p*S)*V,t[15]=(u*P-g*I+h*S)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,g=o+o,h=r*c,x=r*u,_=r*g,y=a*u,p=a*g,f=o*g,S=l*c,I=l*u,L=l*g,P=n.x,N=n.y,m=n.z;return s[0]=(1-(y+f))*P,s[1]=(x+L)*P,s[2]=(_-I)*P,s[3]=0,s[4]=(x-L)*N,s[5]=(1-(h+f))*N,s[6]=(p+S)*N,s[7]=0,s[8]=(_+I)*m,s[9]=(p-S)*m,s[10]=(1-(h+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let c=1/a,u=1/o,g=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=g,ri.elements[9]*=g,ri.elements[10]*=g,e.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,u=2*r/(e-t),g=2*r/(n-s),h=(e+t)/(e-t),x=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Jn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Wr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=g,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,u=2/(e-t),g=2/(n-s),h=-(e+t)/(e-t),x=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Jn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Wr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=g,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Go.prototype.isMatrix4=!0;var Ne=Go,tr=new et,ri=new Ne,Sp=new et(0,0,0),bp=new et(1,1,1),ss=new et,Ba=new et,Hn=new et,tu=new Ne,eu=new yi,hs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],g=s[2],h=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,nu=new et,er=new yi,Ii=new Ne,za=new et,Fr=new et,Ap=new et,Tp=new yi,iu=new et(1,0,0),su=new et(0,1,0),ru=new et(0,0,1),au={type:"added"},Ep={type:"removed"},nr={type:"childadded",child:null},uc={type:"childremoved",child:null},qn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new hs,n=new yi,s=new et(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new le}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Fr,za,this.up):Ii.lookAt(za,Fr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ii),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),nr.child=t,this.dispatchEvent(nr),nr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ep),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),g=a(t.shapes),h=a(t.skeletons),x=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),h.length>0&&(n.skeletons=h),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qn.DEFAULT_UP=new et(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Is=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),f=this._getHandJoint(c,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],h=u.position.distanceTo(g.position),x=.02,_=.005;c.inputState.pinching&&h>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Is;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},ka={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=vp(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return we.workingToColorSpace(An.copy(this),t),Math.round(Ee(An.r*255,0,255))*65536+Math.round(Ee(An.g*255,0,255))*256+Math.round(Ee(An.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=u<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Xn){we.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(ka);let n=ac(rs.h,ka.h,e),s=ac(rs.s,ka.s,e),r=ac(rs.l,ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Re;Re.NAMES=af;var Bi=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new et,Li=new et,dc=new et,Ni=new et,ir=new et,sr=new et,ou=new et,pc=new et,mc=new et,gc=new et,xc=new ve,vc=new ve,_c=new ve,cs=class i{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Li.subVectors(n,e),dc.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Li),l=ai.dot(dc),c=Li.dot(Li),u=Li.dot(dc),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let h=1/g,x=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),vc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Li.subVectors(t,e),ai.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ai.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),pc.subVectors(t,n);let l=ir.dot(pc),c=sr.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,s);let u=ir.dot(mc),g=sr.dot(mc);if(u>=0&&g<=u)return e.copy(s);let h=l*g-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(ir,a);gc.subVectors(t,r);let x=ir.dot(gc),_=sr.dot(gc);if(_>=0&&x<=_)return e.copy(r);let y=x*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(sr,o);let p=u*_-x*g;if(p<=0&&g-u>=0&&x-_>=0)return ou.subVectors(r,s),o=(g-u)/(g-u+(x-_)),e.copy(s).addScaledVector(ou,o);let f=1/(p+y+h);return a=y*f,o=h*f,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Ga.subVectors(this.max,Or),rr.subVectors(t.a,Or),ar.subVectors(t.b,Or),or.subVectors(t.c,Or),as.subVectors(ar,rr),os.subVectors(or,ar),Es.subVectors(rr,or);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Es.z,Es.y,as.z,0,-as.x,os.z,0,-os.x,Es.z,0,-Es.x,-as.y,as.x,0,-os.y,os.x,0,-Es.y,Es.x,0];return!yc(e,rr,ar,or,Ga)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,rr,ar,or,Ga))?!1:(Ha.crossVectors(as,os),e=[Ha.x,Ha.y,Ha.z],yc(e,rr,ar,or,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new et,new et,new et,new et,new et,new et,new et,new et],oi=new et,Va=new us,rr=new et,ar=new et,or=new et,as=new et,os=new et,Es=new et,Or=new et,Ga=new et,Ha=new et,Rs=new et;function yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var hn=new et,Wa=new Ae,Cp=0,ye=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rf(t,this.array)}};var Zr=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kn=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pp=new us,Br=new et,Mc=new et,zi=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Mc)),this.expandByPoint(Br.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,$n=new Ne,Sc=new qn,lr=new et,Wn=new us,zr=new us,vn=new et,sn=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gp(t)?$r:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(Wn.min,zr.min),Wn.expandByPoint(vn),vn.addVectors(Wn.max,zr.max),Wn.expandByPoint(vn)):(Wn.expandByPoint(zr.min),Wn.expandByPoint(zr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(t,c),vn.add(lr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new et,l[w]=new et;let u=new et,g=new et,h=new et,x=new Ae,_=new Ae,y=new Ae,p=new et,f=new et;function S(w,E,C){c[w]=c[E]=c[C]=1,u.fromBufferAttribute(n,w),g.fromBufferAttribute(n,E),h.fromBufferAttribute(n,C),x.fromBufferAttribute(r,w),_.fromBufferAttribute(r,E),y.fromBufferAttribute(r,C),g.sub(u),h.sub(u),_.sub(x),y.sub(x);let F=1/(_.x*y.y-y.x*_.y);isFinite(F)&&(p.copy(g).multiplyScalar(y.y).addScaledVector(h,-_.y).multiplyScalar(F),f.copy(h).multiplyScalar(_.x).addScaledVector(g,-y.x).multiplyScalar(F),o[w].add(p),o[E].add(p),o[C].add(p),l[w].add(f),l[E].add(f),l[C].add(f))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let w=0,E=I.length;w<E;++w){let C=I[w],F=C.start,O=C.count;for(let U=F,V=F+O;U<V;U+=3)S(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let L=new et,P=new et,N=new et,m=new et;function d(w){N.fromBufferAttribute(s,w),m.copy(N);let E=o[w];L.copy(E),L.sub(N.multiplyScalar(N.dot(E))).normalize(),P.crossVectors(m,E);let F=P.dot(l[w])<0?-1:1;a.setXYZW(w,L.x,L.y,L.z,F)}for(let w=0,E=n.count;w<E;++w)c[w]&&d(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,x=n.count;h<x;h++)n.setXYZ(h,0,0,0);let s=new et,r=new et,a=new et,o=new et,l=new et,c=new et,u=new et,g=new et;if(t)for(let h=0,x=t.count;h<x;h+=3){let _=t.getX(h+0),y=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,x=e.count;h<x;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,g=o.normalized,h=new c.constructor(l.length*u),x=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*u;for(let f=0;f<u;f++)h[_++]=c[x++]}return new ye(h,u,g)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,g=c.length;u<g;u++){let h=c[u],x=t(h,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let g=0,h=c.length;g<h;g++){let x=c[g];u.push(x.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],g=r[c];for(let h=0,x=g.length;h<x;h++)u.push(g[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new et,Qn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rf(t,this.data.array)}},bc=new et,Lp=new et,Np=new le,li=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Np.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dp=0,fs=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=yr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=aa,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new et,wc=new et,Xa=new et,qa=new et,Jr=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),u=Math.abs(1-a*a),g,h,x,_;if(u>0)if(g=a*l-o,h=a*o-l,_=r*u,g>=0)if(h>=-_)if(h<=_){let y=1/u;g*=y,h*=y,x=g*(g+a*h+2*o)+h*(a*g+h+2*l)+c}else h=r,g=Math.max(0,-(a*h+o)),x=-g*g+h*(h+2*l)+c;else h=-r,g=Math.max(0,-(a*h+o)),x=-g*g+h*(h+2*l)+c;else h<=-_?(g=Math.max(0,-(-a*r+o)),h=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+h*(h+2*l)+c):h<=_?(g=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(g=Math.max(0,-(a*r+o)),h=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+h*(h+2*l)+c);else h=a>0?-r:r,g=Math.max(0,-(a*h+o)),x=-g*g+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(wc).addScaledVector(Xa,h),x}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-h.z)*g,l=(t.max.z-h.z)*g):(o=(t.max.z-h.z)*g,l=(t.min.z-h.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,g=t.x-a.x,h=t.y-a.y,x=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,f=n.x-a.x,S=n.y-a.y,I=n.z-a.z,L=Math.abs(l),P=Math.abs(c),N=Math.abs(u),m,d,w,E,C,F,O,U,V,$,Q,at;if(L>=P&&L>=N?(w=l,F=g,V=_,at=f,l>=0?(m=c,d=u,E=h,C=x,O=y,U=p,$=S,Q=I):(m=u,d=c,E=x,C=h,O=p,U=y,$=I,Q=S)):P>=N?(w=c,F=h,V=y,at=S,c>=0?(m=u,d=l,E=x,C=g,O=p,U=_,$=I,Q=f):(m=l,d=u,E=g,C=x,O=_,U=p,$=f,Q=I)):(w=u,F=x,V=p,at=I,u>=0?(m=l,d=c,E=g,C=h,O=_,U=y,$=f,Q=S):(m=c,d=l,E=h,C=g,O=y,U=_,$=S,Q=f)),w===0)return null;let Z=m/w,j=d/w,ot=1/w,J=E-Z*F,ft=C-j*F,st=O-Z*V,pt=U-j*V,Pt=$-Z*at,Lt=Q-j*at,ut=Pt*pt-Lt*st,Ht=J*Lt-ft*Pt,ie=st*ft-pt*J;if(s){if(ut<0||Ht<0||ie<0)return null}else if((ut<0||Ht<0||ie<0)&&(ut>0||Ht>0||ie>0))return null;let Wt=ut+Ht+ie;if(Wt===0)return null;let me=ot*(ut*F+Ht*V+ie*at);return(Wt>0?me<0:me>0)?null:this.at(me/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},So=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new Ne,Cs=new Jr,Ya=new zi,hu=new et,Ka=new et,Za=new et,$a=new et,Ac=new et,Ja=new et,uu=new et,Qa=new et,_n=class extends qn{constructor(t=new sn,e=new So){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],g=r[l];u!==0&&(Ac.fromBufferAttribute(g,t),a?Ja.addScaledVector(Ac,u):Ja.addScaledVector(Ac.sub(e),u))}e.add(Ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Ya.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Ya,hu)===null||Cs.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let p=h[_],f=a[p.materialIndex],S=Math.max(p.start,x.start),I=Math.min(o.count,Math.min(p.start+p.count,x.start+x.count));for(let L=S,P=I;L<P;L+=3){let N=o.getX(L),m=o.getX(L+1),d=o.getX(L+2);s=ja(this,f,t,n,c,u,g,N,m,d),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let p=_,f=y;p<f;p+=3){let S=o.getX(p),I=o.getX(p+1),L=o.getX(p+2);s=ja(this,a,t,n,c,u,g,S,I,L),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){let p=h[_],f=a[p.materialIndex],S=Math.max(p.start,x.start),I=Math.min(l.count,Math.min(p.start+p.count,x.start+x.count));for(let L=S,P=I;L<P;L+=3){let N=L,m=L+1,d=L+2;s=ja(this,f,t,n,c,u,g,N,m,d),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let p=_,f=y;p<f;p+=3){let S=p,I=p+1,L=p+2;s=ja(this,a,t,n,c,u,g,S,I,L),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Up(i,t,e,n,s,r,a,o){let l;if(t.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xs,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:i}}function ja(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ka),i.getVertexPosition(l,Za),i.getVertexPosition(c,$a);let u=Up(i,t,e,n,Ka,Za,$a,uu);if(u){let g=new et;cs.getBarycoord(uu,Ka,Za,$a,g),s&&(u.uv=cs.getInterpolatedAttribute(s,o,l,c,g,new Ae)),r&&(u.uv1=cs.getInterpolatedAttribute(r,o,l,c,g,new Ae)),a&&(u.normal=cs.getInterpolatedAttribute(a,o,l,c,g,new et),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new et,materialIndex:0};cs.getNormal(Ka,Za,$a,h.normal),u.face=h,u.barycoord=g}return u}var ki=class extends Tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=en,u=en,g,h){super(null,a,o,l,c,u,s,r,g,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ps=new zi,Fp=new Ae(.5,.5),to=new et,Ds=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],g=r[5],h=r[6],x=r[7],_=r[8],y=r[9],p=r[10],f=r[11],S=r[12],I=r[13],L=r[14],P=r[15];if(s[0].setComponents(c-a,x-u,f-_,P-S).normalize(),s[1].setComponents(c+a,x+u,f+_,P+S).normalize(),s[2].setComponents(c+o,x+g,f+y,P+I).normalize(),s[3].setComponents(c-o,x-g,f-y,P-I).normalize(),n)s[4].setComponents(l,h,p,L).normalize(),s[5].setComponents(c-l,x-h,f-p,P-L).normalize();else if(s[4].setComponents(c-l,x-h,f-p,P-L).normalize(),e===Jn)s[5].setComponents(c+l,x+h,f+p,P+L).normalize();else if(e===Wr)s[5].setComponents(l,h,p,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=Fp.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new Ne,bo=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wo=class extends fs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ao=new et,To=new et,du=new Ne,kr=new Jr,eo=new zi,Tc=new et,pu=new et,Eo=class extends qn{constructor(t=new sn,e=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ao.fromBufferAttribute(e,s-1),To.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ao.distanceTo(To);t.setAttribute("lineDistance",new kn(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;du.copy(s).invert(),kr.copy(t.ray).applyMatrix4(du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let x=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=x,p=_-1;y<p;y+=c){let f=u.getX(y),S=u.getX(y+1),I=no(this,t,kr,l,f,S,y);I&&e.push(I)}if(this.isLineLoop){let y=u.getX(_-1),p=u.getX(x),f=no(this,t,kr,l,y,p,_-1);f&&e.push(f)}}else{let x=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=x,p=_-1;y<p;y+=c){let f=no(this,t,kr,l,y,y+1,y);f&&e.push(f)}if(this.isLineLoop){let y=no(this,t,kr,l,_-1,x,_-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function no(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),To.fromBufferAttribute(o,r),e.distanceSqToSegment(Ao,To,Tc,pu)>n)return;Tc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tc);if(!(c<t.near||c>t.far))return{distance:c,point:pu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var mu=new et,gu=new et,Qr=class extends Eo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)mu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mu.distanceTo(gu);t.setAttribute("lineDistance",new kn(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jr=class extends Tn{constructor(t=[],e=Os,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends Tn{constructor(t,e,n=hi,s,r,a,o=en,l=en,c,u=Oi,g=1){if(u!==Oi&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:g};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends ci{constructor(t,e=hi,n=Os,s,r,a=en,o=en,l,c=Oi){let u={width:t,height:t,depth:1},g=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xr=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],g=[],h=0,x=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kn(c,3)),this.setAttribute("normal",new kn(u,3)),this.setAttribute("uv",new kn(g,2));function _(y,p,f,S,I,L,P,N,m,d,w){let E=L/m,C=P/d,F=L/2,O=P/2,U=N/2,V=m+1,$=d+1,Q=0,at=0,Z=new et;for(let j=0;j<$;j++){let ot=j*C-O;for(let J=0;J<V;J++){let ft=J*E-F;Z[y]=ft*S,Z[p]=ot*I,Z[f]=U,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[p]=0,Z[f]=N>0?1:-1,u.push(Z.x,Z.y,Z.z),g.push(J/m),g.push(1-j/d),Q+=1}}for(let j=0;j<d;j++)for(let ot=0;ot<m;ot++){let J=h+ot+V*j,ft=h+ot+V*(j+1),st=h+(ot+1)+V*(j+1),pt=h+(ot+1)+V*j;l.push(J,ft,pt),l.push(ft,st,pt),at+=6}o.addGroup(x,at,w),x+=at,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var na=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,g=t/o,h=e/l,x=[],_=[],y=[],p=[];for(let f=0;f<u;f++){let S=f*h-a;for(let I=0;I<c;I++){let L=I*g-r;_.push(L,-S,0),y.push(0,0,1),p.push(I/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let I=S+c*f,L=S+c*(f+1),P=S+1+c*(f+1),N=S+1+c*f;x.push(I,L,N),x.push(L,P,N)}this.setIndex(x),this.setAttribute("position",new kn(_,3)),this.setAttribute("normal",new kn(y,3)),this.setAttribute("uv",new kn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xu(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var of={clone:ks,merge:En},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new et().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vi=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ro=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:r=t,o=2*e-n;break;case Pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=t,l=2*n-e;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,g=this._offsetNext,h=this._weightPrev,x=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,f=-h*p+2*h*y-h*_,S=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*_+1,I=(-1-x)*p+(1.5+x)*y+.5*_,L=x*p-x*y;for(let P=0;P!==o;++P)r[P]=f*a[u+P]+S*a[c+P]+I*a[l+P]+L*a[g+P];return r}},Io=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),g=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*g+a[l+h]*u;return r}},Lo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},No=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let _=(n-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let h=o*2,x=t-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],f=x*h+_*2,S=g[f],I=g[f+1],L=t*h+_*2,P=u[L],N=u[L+1],m=Vp(n,e,S,P,s);r[_]=lf(m,y,I,N,p)}return r}};function lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=lf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new No(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&xp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,h=g-n,x=g+n;for(let _=0;_!==n;++_){let y=e[g+_];if(y!==e[h+_]||y!==e[x+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,h=a*n;for(let x=0;x!==n;++x)e[h+x]=e[g+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=xo;var ms=class extends Yn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Gr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="color";var Uo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="number";var Fo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)yi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ia=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Yn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Gr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="vector";var Bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return c.push(u,g),this},this.removeHandler=function(u){let g=c.indexOf(u);return g!==-1&&c.splice(g,2),this},this.getHandler=function(u){for(let g=0,h=c.length;g<h;g+=2){let x=c[g],_=c[g+1];if(x.global&&(x.lastIndex=0),x.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new Bo,zo=class{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=new et,ro=new yi,xi=new et,sa=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(so,ro,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new et,yu=new Ae,Mu=new Ae,Nn=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,yu,Mu),e.subVectors(Mu,yu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ko=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Gi=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var hr=-90,ur=1,vr=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new Nn(hr,ur,t,e);r.layers=this.layers,this.add(r);let a=new Nn(hr,ur,t,e);a.layers=this.layers,this.add(a);let o=new Nn(hr,ur,t,e);o.layers=this.layers,this.add(o);let l=new Nn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new Nn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,g=t.getRenderTarget(),h=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(g,h,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Vo=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",Gp=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Hp="[^"+sh.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Xp=/(WCOD+)?/.source.replace("WCOD",Hp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Kp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),Zp=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Ic;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var uh=class uh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uh.prototype.isMatrix2=!0;var Lc=uh;function ah(i,t,e,n){let s=$p(n);switch(e){case Jc:return i*t;case fi:return i*t/s.components*s.byteLength;case Jo:return i*t/s.components*s.byteLength;case di:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case Qc:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case jo:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:case ol:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case fa:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wl:case Al:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case un:case Yc:return{byteLength:1,components:1};case vs:case Kc:case ui:return{byteLength:2,components:1};case Zo:case $o:return{byteLength:2,components:4};case hi:case Ko:case Kn:return{byteLength:4,components:1};case Zc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function If(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qp(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,g=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,c){let u=l.array,g=l.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,u);else{g.sort((x,_)=>x.start-_.start);let h=0;for(let x=1;x<g.length;x++){let _=g[h],y=g[x];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++h,g[h]=y)}g.length=h+1;for(let x=0,_=g.length;x<_;x++){let y=g[x];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,$m=`uniform sampler2D dfgLUT;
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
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
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform float backgroundBlurriness;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:jp,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:fm,bumpmap_pars_fragment:dm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:vm,color_pars_fragment:_m,color_pars_vertex:ym,color_vertex:Mm,common:Sm,defaultnormal_vertex:bm,displacementmap_pars_vertex:wm,displacementmap_vertex:Am,emissivemap_fragment:Tm,emissivemap_pars_fragment:Em,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Wm,envmap_vertex:Dm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:zm,lightmap_pars_fragment:km,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Hm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:Km,lights_physical_fragment:Zm,lights_physical_pars_fragment:$m,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:jm,lightprobes_pars_fragment:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:f0,morphnormal_vertex:d0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:v0,normal_pars_vertex:_0,normal_vertex:y0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:A0,opaque_fragment:T0,packing:E0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:P0,dithering_pars_fragment:I0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:z0,skinning_vertex:k0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:H0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:K0,uv_pars_vertex:Z0,uv_vertex:$0,worldpos_vertex:J0,background_vert:Q0,background_frag:j0,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distance_vert:ag,distance_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:dg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:vg,meshnormal_frag:_g,meshphong_vert:yg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:bg,meshtoon_vert:wg,meshtoon_frag:Ag,points_vert:Tg,points_frag:Eg,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Pg,sprite_frag:Ig},Vt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ai={basic:{uniforms:En([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:En([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:En([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:En([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:En([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Re(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:En([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:En([Vt.points,Vt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:En([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:En([Vt.common,Vt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:En([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:En([Vt.sprite,Vt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:En([Vt.common,Vt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:En([Vt.lights,Vt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ai.physical={uniforms:En([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Il={r:0,b:0,g:0},Lg=new Ne,Lf=new le;Lf.set(-1,0,0,0,1,0,0,0,1);function Ng(i,t,e,n,s,r){let a=new Re(0),o=s===!0?0:1,l,c,u=null,g=0,h=null;function x(S){let I=S.isScene===!0?S.background:null;if(I&&I.isTexture){let L=S.backgroundBlurriness>0;I=t.get(I,L)}return I}function _(S){let I=!1,L=x(S);L===null?p(a,o):L&&L.isColor&&(p(L,1),I=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,I){let L=x(I);L&&L.isCubeTexture?(c===void 0&&(c=new _n(new xr(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:ks(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,N,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=L,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(I.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=we.getTransfer(L.colorSpace)!==Le,(u!==L||g!==L.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,g=L.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new _n(new na(2,2),new Si({name:"BackgroundMaterial",uniforms:ks(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=we.getTransfer(L.colorSpace)!==Le,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||g!==L.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=L,g=L.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,I){S.getRGB(Il,ih(i)),e.buffers.color.setClear(Il.r,Il.g,Il.b,I,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,I=1){a.set(S),o=I,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:_,addToRenderList:y,dispose:f}}function Dg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(C,F,O,U,V){let $=!1,Q=g(C,U,O,F);r!==Q&&(r=Q,c(r.object)),$=x(C,U,O,V),$&&_(C,U,O,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,L(C,F,O,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function g(C,F,O,U){let V=U.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let Q=C.isInstancedMesh===!0?C.id:0,at=$[Q];at===void 0&&(at={},$[Q]=at);let Z=at[O.id];Z===void 0&&(Z={},at[O.id]=Z);let j=Z[V];return j===void 0&&(j=h(l()),Z[V]=j),j}function h(C){let F=[],O=[],U=[];for(let V=0;V<e;V++)F[V]=0,O[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:U,object:C,attributes:{},index:null}}function x(C,F,O,U){let V=r.attributes,$=F.attributes,Q=0,at=O.getAttributes();for(let Z in at)if(at[Z].location>=0){let ot=V[Z],J=$[Z];if(J===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),ot===void 0||ot.attribute!==J||J&&ot.data!==J.data)return!0;Q++}return r.attributesNum!==Q||r.index!==U}function _(C,F,O,U){let V={},$=F.attributes,Q=0,at=O.getAttributes();for(let Z in at)if(at[Z].location>=0){let ot=$[Z];ot===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor));let J={};J.attribute=ot,ot&&ot.data&&(J.data=ot.data),V[Z]=J,Q++}r.attributes=V,r.attributesNum=Q,r.index=U}function y(){let C=r.newAttributes;for(let F=0,O=C.length;F<O;F++)C[F]=0}function p(C){f(C,0)}function f(C,F){let O=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;O[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),V[C]!==F&&(i.vertexAttribDivisor(C,F),V[C]=F)}function S(){let C=r.newAttributes,F=r.enabledAttributes;for(let O=0,U=F.length;O<U;O++)F[O]!==C[O]&&(i.disableVertexAttribArray(O),F[O]=0)}function I(C,F,O,U,V,$,Q){Q===!0?i.vertexAttribIPointer(C,F,O,V,$):i.vertexAttribPointer(C,F,O,U,V,$)}function L(C,F,O,U){y();let V=U.attributes,$=O.getAttributes(),Q=F.defaultAttributeValues;for(let at in $){let Z=$[at];if(Z.location>=0){let j=V[at];if(j===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ot=j.normalized,J=j.itemSize,ft=t.get(j);if(ft===void 0)continue;let st=ft.buffer,pt=ft.type,Pt=ft.bytesPerElement,Lt=pt===i.INT||pt===i.UNSIGNED_INT||j.gpuType===Ko;if(j.isInterleavedBufferAttribute){let ut=j.data,Ht=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ie=j.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Wt=0;Wt<Z.locationSize;Wt++)f(Z.location+Wt,ut.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Wt=0;Wt<Z.locationSize;Wt++)p(Z.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Wt=0;Wt<Z.locationSize;Wt++)I(Z.location+Wt,J/Z.locationSize,pt,ot,Ht*Pt,(ie+J/Z.locationSize*Wt)*Pt,Lt)}else{if(j.isInstancedBufferAttribute){for(let ut=0;ut<Z.locationSize;ut++)f(Z.location+ut,j.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<Z.locationSize;ut++)p(Z.location+ut);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ut=0;ut<Z.locationSize;ut++)I(Z.location+ut,J/Z.locationSize,pt,ot,J*Pt,J/Z.locationSize*ut*Pt,Lt)}}else if(Q!==void 0){let ot=Q[at];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(Z.location,ot);break;case 3:i.vertexAttrib3fv(Z.location,ot);break;case 4:i.vertexAttrib4fv(Z.location,ot);break;default:i.vertexAttrib1fv(Z.location,ot)}}}}S()}function P(){w();for(let C in n){let F=n[C];for(let O in F){let U=F[O];for(let V in U){let $=U[V];for(let Q in $)u($[Q].object),delete $[Q];delete U[V]}}delete n[C]}}function N(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let O in F){let U=F[O];for(let V in U){let $=U[V];for(let Q in $)u($[Q].object),delete $[Q];delete U[V]}}delete n[C.id]}function m(C){for(let F in n){let O=n[F];for(let U in O){let V=O[U];if(V[C.id]===void 0)continue;let $=V[C.id];for(let Q in $)u($[Q].object),delete $[Q];delete V[C.id]}}}function d(C){for(let F in n){let O=n[F],U=C.isInstancedMesh===!0?C.id:0,V=O[U];if(V!==void 0){for(let $ in V){let Q=V[$];for(let at in Q)u(Q[at].object),delete Q[at];delete V[$]}delete O[U],Object.keys(O).length===0&&delete n[F]}}}function w(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:N,releaseStatesOfObject:d,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function Ug(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let x=0;x<u;x++)h+=c[x];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Un&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let d=m===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==un&&m!==Kn&&!d&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:L,maxSamples:P,samples:N}}function Og(i){let t=this,e=null,n=0,s=!1,r=!1,a=new li,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){let x=g.length!==0||h||n!==0||s;return s=h,n=g.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){e=u(g,h,0)},this.setState=function(g,h,x){let _=g.clippingPlanes,y=g.clipIntersection,p=g.clipShadows,f=i.get(g);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{let S=r?0:n,I=S*4,L=f.clippingState||null;l.value=L,L=u(_,h,I,x);for(let P=0;P!==I;++P)L[P]=e[P];f.clippingState=L,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(g,h,x,_){let y=g!==null?g.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let f=x+y*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let I=0,L=x;I!==y;++I,L+=4)a.copy(g[I]).applyMatrix4(S,o),a.normal.toArray(p,L),p[L+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var xa=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xr(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Us});r.uniforms.tEquirect.value=e;let a=new _n(s,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=$e),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hf=256,Bg=3,zg=20,Nf=256,Df=16,kg=3,Vg=new et,Gg=new Re,Nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vr(1,10,null),this._boxMesh=new _n(new xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Gg));let p=new vr(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=g,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=_,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hf,nf(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===Mr?this._setSize(t.image.length===0?hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uf(t,!1,!1),n=Math.log2(t)-Bg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Wg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Df);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-kg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function uf(i,t,e){return new xa(i,{minFilter:jn,generateMipmaps:t,type:ui,colorSpace:Ns,depthBuffer:e})}function va(i,t,e){return new Si({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Dn,blending:Us,depthTest:!1,depthWrite:!1})}function Hg(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function Wg(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Df}},`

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
	`)}function Xg(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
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
	`)}function ff(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===Xo||x===qo)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new xa(_.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,_=x===Xo||x===qo,y=x===Os||x===Mr;if(_||y){let p=e.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new Nl(i)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let S=h.image;return _&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Nl(i)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,x){return x===Xo?h.mapping=Os:x===qo&&(h.mapping=Mr),h}function l(h){let x=0,_=6;for(let y=0;y<_;y++)h[y]!==void 0&&x++;return x===_}function c(h){let x=h.target;x.removeEventListener("dispose",c);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function u(h){let x=h.target;x.removeEventListener("dispose",u);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vr("WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(_){let y=_.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function g(_){let y=_.index,p=_.attributes.position,f=0;if(p===void 0)return;let S=y!==null?y.array.length:p.array.length/3-1,I=p.count>=65535?$r:Zr,L=new I(Math.ceil(S/3)*6,1),P=L.array;if(y!==null){let m=y.array;f=y.version;for(let d=0,w=0;d<S;d+=3){let E=m[d+0],C=m[d+1],F=m[d+2];P[w++]=E,P[w++]=C,P[w++]=C,P[w++]=F,P[w++]=F,P[w++]=E}}else{f=p.version;for(let m=0,d=0;m<S;m+=3){let w=m+0,E=m+1,C=m+2;P[d++]=w,P[d++]=E,P[d++]=E,P[d++]=C,P[d++]=C,P[d++]=w}}L.version=f;let N=r.get(_);N&&t.remove(N),r.set(_,L)}function h(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&g(_)}else g(_);return r.get(_)}function x(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:x}}function Zg(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,h){i.drawElements(n,h,r,g*a),e.update(h,n,1)}function c(g,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,g*a,x),e.update(h,n,x))}function u(g,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,g,0,x);let y=0;for(let p=0;p<x;p++)y+=h[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jg(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==g){let w=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let x=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;x===!0&&(I=1),_===!0&&(I=2),y===!0&&(I=3);let L=o.attributes.position.count*I,P=1;L>t.maxTextureSize&&(P=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let N=new Float32Array(L*P*4*g),m=new Yr(N,L,P,g);m.type=Kn,m.needsUpdate=!0;let d=I*4;for(let E=0;E<g;E++){let C=p[E],F=f[E],O=S[E],U=L*P*4*E;for(let V=0;V<C.count;V++){let $=V*d;x===!0&&(s.fromBufferAttribute(C,V),N[U+$+0]=s.x,N[U+$+1]=s.y,N[U+$+2]=s.z,N[U+$+3]=0),_===!0&&(s.fromBufferAttribute(F,V),N[U+$+4]=s.x,N[U+$+5]=s.y,N[U+$+6]=s.z,N[U+$+7]=0),y===!0&&(s.fromBufferAttribute(O,V),N[U+$+8]=s.x,N[U+$+9]=s.y,N[U+$+10]=s.z,N[U+$+11]=O.itemSize===4?s.w:1)}}h={count:g,texture:m,size:new Ae(L,P)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let y=0;y<c.length;y++)x+=c[y];let _=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Qg(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,g=c.geometry,h=t.get(c,g);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var jg={[zc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function tx(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new sn;u.setAttribute("position",new kn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kn([0,2,0,0,2,0],2));let g=new Vi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new _n(u,g),x=new ko(-1,1,1,-1,0,1),_=null,y=null,p=!1,f,S=null,I=[],L=!1;this.setSize=function(P,N){a.setSize(P,N),o!==null&&o.setSize(P,N),l!==null&&l.setSize(P,N);for(let m=0;m<I.length;m++){let d=I[m];d.setSize&&d.setSize(P,N)}},this.setEffects=function(P){I=P,L=I.length>0&&I[0].isRenderPass===!0;let N=a.width,m=a.height;I.length>0&&o===null&&(o=new Sn(N,m,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(N,m,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let d=s===!0&&I.some(w=>w.needsDepthTexture===!0);d!==(a.depthTexture!==null)&&(d===!0&&c===null&&(c=new ci(N,m),r===!0&&(c.format=Hi,c.type=Bs)),a.dispose(),a.depthTexture=d?c:null,a.resolveDepthBuffer=d,a.storeMultisampledDepthBuffer=d);for(let w=0;w<I.length;w++){let E=I[w];E.setSize&&E.setSize(N,m),d&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(P,N){if(p||P.toneMapping===bi&&I.length===0)return!1;if(S=N,N!==null){let m=N.width,d=N.height;(a.width!==m||a.height!==d)&&this.setSize(m,d)}return L===!1&&P.setRenderTarget(a),f=P.toneMapping,P.toneMapping=bi,!0},this.hasRenderPass=function(){return L},this.end=function(P,N){P.toneMapping=f,p=!0;let m=a,d=o;for(let w=0;w<I.length;w++){let E=I[w];E.enabled!==!1&&(E.render(P,d,m,N),E.needsSwap!==!1&&(m=d,d=d===o?l:o))}if(_!==P.outputColorSpace||y!==P.toneMapping){_=P.outputColorSpace,y=P.toneMapping,g.defines={},we.getTransfer(_)===Le&&(g.defines.SRGB_TRANSFER="");let w=jg[y];w&&(g.defines[w]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=m.texture,P.setRenderTarget(S),P.render(h,x),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),g.dispose()}}var Uf=new Tn,Ff=new ci(1,1),Of=new ta(1),Bf=new Yr,zf=new Mo,kf=new jr,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),xn(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),xn(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),xn(e,n)}}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(Ff):r=Uf,e.setTexture2D(t||r,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(Of):r=kf,e.setTextureCube(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function yx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}function Mx(i,t){i.uniform1fv(this.addr,t)}function Sx(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function bx(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function wx(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ax(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tx(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ex(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rx(i,t){i.uniform1iv(this.addr,t)}function Cx(i,t){i.uniform2iv(this.addr,t)}function Px(i,t){i.uniform3iv(this.addr,t)}function Ix(i,t){i.uniform4iv(this.addr,t)}function Lx(i,t){i.uniform1uiv(this.addr,t)}function Nx(i,t){i.uniform2uiv(this.addr,t)}function Dx(i,t){i.uniform3uiv(this.addr,t)}function Ux(i,t){i.uniform4uiv(this.addr,t)}function Fx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fl(Ff):a=Uf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ox(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zf,r[a])}function Bx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fl(Of):a=kf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function zx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function kx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return wx;case 35674:return Ax;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Nx;case 36295:return Dx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function _f(i,t){i.seq.push(t),i.map[t.id]=t}function Vx(i,t,e){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),a=fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_f(e,c===void 0?new ph(o,i,t):new mh(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new gh(o),_f(e,g)),e=g}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,Hx=0;function Wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Mf=new le;function Xx(i){we._getMatrix(Mf,we.workingColorSpace,i);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(t),o)}else return r}function qx(i,t){let e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[zc]:"Linear",[kc]:"Reinhard",[Vc]:"Cineon",[Gc]:"ACESFilmic",[Wc]:"AgX",[Xc]:"Neutral",[Hc]:"Custom"};function Kx(i,t){let e=Yx[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new et;function Zx(){we.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ga(i){return i!==""}function bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(jx,tv)}function tv(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xh(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(ev,nv)}function nv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var iv={[ra]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function sv(i){return iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[Mr]:"ENVMAP_MODE_REFRACTION"};function av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function lv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ov[i.combine]||"ENVMAP_BLENDING_NONE"}function cv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=av(e),g=lv(e),h=$x(e),x=Jx(r),_=s.createProgram(),y,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ga).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(y=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?pe.tonemapping_pars_fragment:"",e.toneMapping!==bi?Kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=xh(a),a=bf(a,e),a=wf(a,e),o=xh(o),o=bf(o,e),o=wf(o,e),a=Af(a),o=Af(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===_s?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_s?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=f+y+a,I=f+p+o,L=yf(s,s.VERTEX_SHADER,S),P=yf(s,s.FRAGMENT_SHADER,I);s.attachShader(_,L),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function N(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(L)||"",O=s.getShaderInfoLog(P)||"",U=C.trim(),V=F.trim(),$=O.trim(),Q=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,P);else{let Z=Sf(s,L,"vertex"),j=Sf(s,P,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+Z+`
`+j)}else U!==""?ne("WebGLProgram: Program Info Log:",U):(V===""||$==="")&&(at=!1);at&&(E.diagnostics={runnable:Q,programLog:U,vertexShader:{log:V,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(L),s.deleteShader(P),m=new br(s,_),d=Qx(s,_)}let m;this.getUniforms=function(){return m===void 0&&N(this),m};let d;this.getAttributes=function(){return d===void 0&&N(this),d};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Gx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=P,this}var hv=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(i){return i===di||i===fa||i===da}function fv(i,t,e,n,s,r){let a=new Kr,o=new vh,l=new Set,c=[],u=new Map,g=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,d,w,E,C,F){let O=E.fog,U=C.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Q=t.get(m.envMap||V,$),at=h[m.type],Z=n.precision;m.precision!==null&&(Z=n.getMaxPrecision(m.precision),Z!==m.precision&&ne("WebGLProgram.getParameters:",m.precision,"not supported, using",Z,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ot=j!==void 0?j.length:0,J=0;U.morphAttributes.position!==void 0&&(J=1),U.morphAttributes.normal!==void 0&&(J=2),U.morphAttributes.color!==void 0&&(J=3);let ft,st,pt,Pt;if(at){let Bt=Ai[at];ft=Bt.vertexShader,st=Bt.fragmentShader}else{ft=m.vertexShader,st=m.fragmentShader;let Bt=o.getVertexShaderStage(m),Ce=o.getFragmentShaderStage(m);o.update(m,Bt,Ce),pt=Bt.id,Pt=Ce.id}let Lt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ht=C.isInstancedMesh===!0,ie=C.isBatchedMesh===!0,Wt=!!m.map,me=!!m.matcap,De=!!Q,xe=De&&Q.isPMREMTexture===!0,fn=!!m.aoMap,nn=!!m.lightMap,yn=!!m.bumpMap&&m.wireframe===!1,He=!!m.normalMap,Vn=!!m.displacementMap,rn=!!m.emissiveMap,te=!!m.metalnessMap,an=!!m.roughnessMap,Cn=m.anisotropy>0,X=m.clearcoat>0,Fn=m.diffuseRoughness>0,Ve=m.dispersion>0,Ue=m.retroreflectivity>0,Ot=m.iridescence>0,Ge=m.sheen>0,Jt=m.transmission>0,se=Cn&&!!m.anisotropyMap,B=X&&!!m.clearcoatMap,A=X&&!!m.clearcoatNormalMap,nt=X&&!!m.clearcoatRoughnessMap,St=Fn&&!!m.diffuseRoughnessMap,xt=Ot&&!!m.iridescenceMap,Et=Ot&&!!m.iridescenceThicknessMap,Ut=Ge&&!!m.sheenColorMap,dt=Ge&&!!m.sheenRoughnessMap,mt=!!m.specularMap,Nt=!!m.specularColorMap,H=!!m.specularIntensityMap,gt=Jt&&!!m.transmissionMap,ct=Jt&&!!m.thicknessMap,Rt=!!m.gradientMap,At=!!m.alphaMap,It=m.alphaTest>0,Zt=!!m.alphaHash,he=!!m.extensions,bt=bi;m.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(bt=i.toneMapping);let jt=xe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,ce={shaderID:at,shaderType:m.type,shaderName:m.name,vertexShader:ft,fragmentShader:st,defines:m.defines,customVertexShaderID:pt,customFragmentShaderID:Pt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Z,batching:ie,batchingColor:ie&&C._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&C.instanceColor!==null,instancingMorph:Ht&&C.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Wt,matcap:me,envMap:De,envMapMode:De&&Q.mapping,envMapPMREM:xe,envMapMaxLod:xe?jt.length-1:null,envMapSize:xe?jt[0].width:null,aoMap:fn,lightMap:nn,bumpMap:yn,normalMap:He,displacementMap:Vn,emissiveMap:rn,normalMapObjectSpace:He&&m.normalMapType===Xu,normalMapTangentSpace:He&&m.normalMapType===jc,packedNormalMap:He&&m.normalMapType===jc&&uv(m.normalMap.format),metalnessMap:te,roughnessMap:an,anisotropy:Cn,anisotropyMap:se,clearcoat:X,clearcoatMap:B,clearcoatNormalMap:A,clearcoatRoughnessMap:nt,diffuseRoughness:Fn,diffuseRoughnessMap:St,dispersion:Ve,retroreflection:Ue,iridescence:Ot,iridescenceMap:xt,iridescenceThicknessMap:Et,sheen:Ge,sheenColorMap:Ut,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:Nt,specularIntensityMap:H,transmission:Jt,transmissionMap:gt,thicknessMap:ct,gradientMap:Rt,opaque:m.transparent===!1&&m.blending===yr&&m.alphaToCoverage===!1,alphaMap:At,alphaTest:It,alphaHash:Zt,combine:m.combine,mapUv:Wt&&x(m.map.channel),aoMapUv:fn&&x(m.aoMap.channel),lightMapUv:nn&&x(m.lightMap.channel),bumpMapUv:yn&&x(m.bumpMap.channel),normalMapUv:He&&x(m.normalMap.channel),displacementMapUv:Vn&&x(m.displacementMap.channel),emissiveMapUv:rn&&x(m.emissiveMap.channel),metalnessMapUv:te&&x(m.metalnessMap.channel),roughnessMapUv:an&&x(m.roughnessMap.channel),anisotropyMapUv:se&&x(m.anisotropyMap.channel),clearcoatMapUv:B&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(m.sheenRoughnessMap.channel),specularMapUv:mt&&x(m.specularMap.channel),specularColorMapUv:Nt&&x(m.specularColorMap.channel),specularIntensityMapUv:H&&x(m.specularIntensityMap.channel),transmissionMapUv:gt&&x(m.transmissionMap.channel),thicknessMapUv:ct&&x(m.thicknessMap.channel),alphaMapUv:At&&x(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(He||Cn),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Wt||At),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&He===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ut,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:J,numSunLights:d.sun.length,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numSunLightShadows:d.sunShadowMap.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numLightProbeGrids:F.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Wt&&m.map.isVideoTexture===!0&&we.getTransfer(m.map.colorSpace)===Le,decodeVideoTextureEmissive:rn&&m.emissiveMap.isVideoTexture===!0&&we.getTransfer(m.emissiveMap.colorSpace)===Le,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mn,flipSided:m.side===Dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:he&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&m.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function y(m){let d=[];if(m.shaderID?d.push(m.shaderID):(d.push(m.customVertexShaderID),d.push(m.customFragmentShaderID)),m.defines!==void 0)for(let w in m.defines)d.push(w),d.push(m.defines[w]);return m.isRawShaderMaterial===!1&&(p(d,m),f(d,m),d.push(i.outputColorSpace)),d.push(m.customProgramCacheKey),d.join()}function p(m,d){m.push(d.precision),m.push(d.outputColorSpace),m.push(d.envMapMode),m.push(d.envMapPMREM),m.push(d.envMapMaxLod),m.push(d.envMapSize),m.push(d.mapUv),m.push(d.alphaMapUv),m.push(d.lightMapUv),m.push(d.aoMapUv),m.push(d.bumpMapUv),m.push(d.normalMapUv),m.push(d.displacementMapUv),m.push(d.emissiveMapUv),m.push(d.metalnessMapUv),m.push(d.roughnessMapUv),m.push(d.anisotropyMapUv),m.push(d.clearcoatMapUv),m.push(d.clearcoatNormalMapUv),m.push(d.clearcoatRoughnessMapUv),m.push(d.diffuseRoughnessMapUv),m.push(d.iridescenceMapUv),m.push(d.iridescenceThicknessMapUv),m.push(d.sheenColorMapUv),m.push(d.sheenRoughnessMapUv),m.push(d.specularMapUv),m.push(d.specularColorMapUv),m.push(d.specularIntensityMapUv),m.push(d.transmissionMapUv),m.push(d.thicknessMapUv),m.push(d.combine),m.push(d.fogExp2),m.push(d.sizeAttenuation),m.push(d.morphTargetsCount),m.push(d.numSunLights),m.push(d.numDirLights),m.push(d.numPointLights),m.push(d.numSpotLights),m.push(d.numSpotLightMaps),m.push(d.numHemiLights),m.push(d.numRectAreaLights),m.push(d.numSunLightShadows),m.push(d.numDirLightShadows),m.push(d.numPointLightShadows),m.push(d.numSpotLightShadows),m.push(d.numSpotLightShadowsWithMaps),m.push(d.numLightProbes),m.push(d.numLightProbeGrids),m.push(d.shadowMapType),m.push(d.toneMapping),m.push(d.numClippingPlanes),m.push(d.numClipIntersection),m.push(d.depthPacking)}function f(m,d){a.disableAll(),d.instancing&&a.enable(0),d.instancingColor&&a.enable(1),d.instancingMorph&&a.enable(2),d.matcap&&a.enable(3),d.envMap&&a.enable(4),d.normalMapObjectSpace&&a.enable(5),d.normalMapTangentSpace&&a.enable(6),d.clearcoat&&a.enable(7),d.iridescence&&a.enable(8),d.alphaTest&&a.enable(9),d.vertexColors&&a.enable(10),d.vertexAlphas&&a.enable(11),d.vertexUv1s&&a.enable(12),d.vertexUv2s&&a.enable(13),d.vertexUv3s&&a.enable(14),d.vertexTangents&&a.enable(15),d.anisotropy&&a.enable(16),d.alphaHash&&a.enable(17),d.batching&&a.enable(18),d.dispersion&&a.enable(19),d.retroreflection&&a.enable(24),d.diffuseRoughness&&a.enable(25),d.batchingColor&&a.enable(20),d.gradientMap&&a.enable(21),d.packedNormalMap&&a.enable(22),d.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),d.fog&&a.enable(0),d.useFog&&a.enable(1),d.flatShading&&a.enable(2),d.logarithmicDepthBuffer&&a.enable(3),d.reversedDepthBuffer&&a.enable(4),d.skinning&&a.enable(5),d.morphTargets&&a.enable(6),d.morphNormals&&a.enable(7),d.morphColors&&a.enable(8),d.premultipliedAlpha&&a.enable(9),d.shadowMapEnabled&&a.enable(10),d.doubleSided&&a.enable(11),d.flipSided&&a.enable(12),d.useDepthPacking&&a.enable(13),d.dithering&&a.enable(14),d.transmission&&a.enable(15),d.sheen&&a.enable(16),d.opaque&&a.enable(17),d.pointsUvs&&a.enable(18),d.decodeVideoTexture&&a.enable(19),d.decodeVideoTextureEmissive&&a.enable(20),d.alphaToCoverage&&a.enable(21),d.numLightProbeGrids>0&&a.enable(22),d.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let d=h[m.type],w;if(d){let E=Ai[d];w=of.clone(E.uniforms)}else w=m.uniforms;return w}function I(m,d){let w=u.get(d);return w!==void 0?++w.usedTimes:(w=new cv(i,d,m,s),c.push(w),u.set(d,w)),w}function L(m){if(--m.usedTimes===0){let d=c.indexOf(m);c[d]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function P(m){o.remove(m)}function N(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:I,releaseProgram:L,releaseShaderCache:P,programs:c,dispose:N}}function dv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,_,y,p,f){let S=i[t];return S===void 0?(S={id:h.id,object:h,geometry:x,material:_,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:f},i[t]=S):(S.id=h.id,S.object=h,S.geometry=x,S.material=_,S.materialVariant=a(h),S.groupOrder=y,S.renderOrder=h.renderOrder,S.z=p,S.group=f),t++,S}function l(h,x,_,y,p,f,S){S.reversedDepth===!0&&(p=-p);let I=o(h,x,_,y,p,f);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function c(h,x,_,y,p,f){let S=o(h,x,_,y,p,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function u(h,x){e.length>1&&e.sort(h||pv),n.length>1&&n.sort(x||Ef),s.length>1&&s.sort(x||Ef)}function g(){for(let h=t,x=i.length;h<x;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:u}}function mv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rf,i.set(n,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new Re};break;case"SpotLight":e={position:new et,direction:new et,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new Re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":e={color:new Re,position:new et,halfWidth:new et,halfHeight:new et};break}return i[t.id]=e,e}}}function xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yv(i){let t=new gv,e=xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new et);let s=new et,r=new Ne,a=new Ne;function o(c){let u=0,g=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let x=0,_=0,y=0,p=0,f=0,S=0,I=0,L=0,P=0,N=0,m=0,d=0,w=0,E=0;c.sort(_v);for(let F=0,O=c.length;F<O;F++){let U=c[F],V=U.color,$=U.intensity,Q=U.distance,at=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===di?at=U.shadow.map.texture:at=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=V.r*$,g+=V.g*$,h+=V.b*$;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(U.sh.coefficients[Z],$);E++}else if(U.isSunLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,ot=e.get(U);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=ot,n.sunShadowMap[_]=at;let J=j.getViewportCount();for(let ft=0;ft<J;ft++)n.sunShadowMatrix[y+ft]=j.getMatrix(ft),n.sunShadowCascade[y+ft]=j._cascadeData[ft];y+=J,_++}n.sun[x]=Z,x++}else if(U.isDirectionalLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,ot=e.get(U);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,n.directionalShadow[p]=ot,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=U.shadow.matrix,P++}n.directional[p]=Z,p++}else if(U.isSpotLight){let Z=t.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(V).multiplyScalar($),Z.distance=Q,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,n.spot[S]=Z;let j=U.shadow;if(U.map&&(n.spotLightMap[d]=U.map,d++,j.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[S]=j.matrix,U.castShadow){let ot=e.get(U);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,n.spotShadow[S]=ot,n.spotShadowMap[S]=at,m++}S++}else if(U.isRectAreaLight){let Z=t.get(U);Z.color.copy(V).multiplyScalar($),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),n.rectArea[I]=Z,I++}else if(U.isPointLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let j=U.shadow,ot=e.get(U);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,ot.shadowCameraNear=j.camera.near,ot.shadowCameraFar=j.camera.far,n.pointShadow[f]=ot,n.pointShadowMap[f]=at,n.pointShadowMatrix[f]=U.shadow.matrix,N++}n.point[f]=Z,f++}else if(U.isHemisphereLight){let Z=t.get(U);Z.skyColor.copy(U.color).multiplyScalar($),Z.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[L]=Z,L++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=h;let C=n.hash;(C.sunLength!==x||C.directionalLength!==p||C.pointLength!==f||C.spotLength!==S||C.rectAreaLength!==I||C.hemiLength!==L||C.numSunShadows!==_||C.numDirectionalShadows!==P||C.numPointShadows!==N||C.numSpotShadows!==m||C.numSpotMaps!==d||C.numLightProbes!==E)&&(n.sun.length=x,n.directional.length=p,n.spot.length=S,n.rectArea.length=I,n.point.length=f,n.hemi.length=L,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+d-w,n.spotLightMap.length=d,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.sunLength=x,C.directionalLength=p,C.pointLength=f,C.spotLength=S,C.rectAreaLength=I,C.hemiLength=L,C.numSunShadows=_,C.numDirectionalShadows=P,C.numPointShadows=N,C.numSpotShadows=m,C.numSpotMaps=d,C.numLightProbes=E,n.version=vv++)}function l(c,u){let g=0,h=0,x=0,_=0,y=0,p=0,f=u.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let L=c[S];if(L.isSunLight){let P=n.sun[g];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(f),g++}else if(L.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),h++}else if(L.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),_++}else if(L.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(f),a.identity(),r.copy(L.matrixWorld),r.premultiply(f),a.extractRotation(r),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(L.isPointLight){let P=n.point[x];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(f),x++}else if(L.isHemisphereLight){let P=n.hemi[p];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function Cf(i){let t=new yv(i),e=[],n=[],s=[];function r(g){u.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,h)=>g.priority-h.priority||g.id-h.id)}function c(g){t.setupView(e,g)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cf(i),t.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,wv=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],Av=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Pf=new Ne,ma=new et,dh=new et;function Tv(i,t,e){let n=new Ds,s=new Ae,r=new Ae,a=new ve,o=new Ro,l=new Co,c={},u=e.maxTextureSize,g={[xs]:Dn,[Dn]:xs,[mn]:mn},h=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Sv,fragmentShader:bv}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let _=new sn;_.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _n(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let f=this.type;this.render=function(N,m,d){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||N.length===0)return;this.type===wu&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let w=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Us),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=f!==this.type;O&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=N.length;U<V;U++){let $=N[U],Q=$.shadow;if(Q===void 0){ne("WebGLShadowMap:",$,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let at=Q.getFrameExtents();s.multiply(at),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,Q.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=Z,Q.map===null||O===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===_r){if($.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Sn(s.x,s.y,{format:di,type:ui,minFilter:$e,magFilter:$e,generateMipmaps:!1}),Q.map.texture.name=$.name+".shadowMap",Q.map.depthTexture=new ci(s.x,s.y,Kn),Q.map.depthTexture.name=$.name+".shadowMapDepth",Q.map.depthTexture.format=Oi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=en,Q.map.depthTexture.magFilter=en}else $.isPointLight?(Q.map=new xa(s.x),Q.map.depthTexture=new ta(s.x,hi)):(Q.map=new Sn(s.x,s.y),Q.map.depthTexture=new ci(s.x,s.y,hi)),Q.map.depthTexture.name=$.name+".shadowMap",Q.map.depthTexture.format=Oi,this.type===ra?(Q.map.depthTexture.compareFunction=Z?th:pa,Q.map.depthTexture.minFilter=$e,Q.map.depthTexture.magFilter=$e):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=en,Q.map.depthTexture.magFilter=en);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let j=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();$.isPointLight!==!0&&Q.updateMatrices($,d);let ot=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:d.layers;for(let J=0;J<j;J++){let ft=Q.getCamera(J);if($.isPointLight){let st=Q.camera,pt=Q.matrix,Pt=$.distance||st.far;Pt!==st.far&&(st.far=Pt,st.updateProjectionMatrix()),ma.setFromMatrixPosition($.matrixWorld),st.position.copy(ma),dh.copy(st.position),dh.add(wv[J]),st.up.copy(Av[J]),st.lookAt(dh),st.updateMatrixWorld(),pt.makeTranslation(-ma.x,-ma.y,-ma.z),Pf.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Pf,st.coordinateSystem,st.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,J),i.clear();else{J===0&&(i.setRenderTarget(Q.map),i.clear());let st=Q.getViewport(J);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),F.viewport(a)}n=Q.getFrustum(J),L(m,d,ft,$,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===_r&&S(Q,d),Q.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(w,E,C)};function S(N,m){let d=t.update(y);h.defines.VSM_SAMPLES!==N.blurSamples&&(h.defines.VSM_SAMPLES=N.blurSamples,x.defines.VSM_SAMPLES=N.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),N.mapPass===null?N.mapPass=new Sn(s.x,s.y,{format:di,type:ui}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),h.uniforms.shadow_pass.value=N.map.depthTexture,h.uniforms.resolution.value.set(N.map.width,N.map.height),h.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(m,null,d,h,y,null),x.uniforms.shadow_pass.value=N.mapPass.texture,x.uniforms.resolution.value.set(N.map.width,N.map.height),x.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(m,null,d,x,y,null)}function I(N,m,d,w){let E=null,C=d.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(C!==void 0)E=C;else if(E=d.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=E.uuid,O=m.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let V=U[O];V===void 0&&(V=E.clone(),U[O]=V,m.addEventListener("dispose",P)),E=V}if(E.visible=m.visible,E.wireframe=m.wireframe,w===_r?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:g[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,d.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=d}return E}function L(N,m,d,w,E,C){if(N.visible===!1)return;if(N.layers.test(E)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&C===_r)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,N.matrixWorld);let U=t.update(N),V=N.material;if(Array.isArray(V)){let $=U.groups;for(let Q=0,at=$.length;Q<at;Q++){let Z=$[Q],j=V[Z.materialIndex];if(j&&j.visible){let ot=I(N,j,w,C);N.onBeforeShadow(i,N,m,d,U,ot,Z),i.renderBufferDirect(d,null,U,ot,N,Z),N.onAfterShadow(i,N,m,d,U,ot,Z)}}}else if(V.visible){let $=I(N,V,w,C);N.onBeforeShadow(i,N,m,d,U,$,null),i.renderBufferDirect(d,null,U,$,N,null),N.onAfterShadow(i,N,m,d,U,$,null)}}let O=N.children;for(let U=0,V=O.length;U<V;U++)L(O[U],m,d,w,E,C)}function P(N){N.target.removeEventListener("dispose",P);for(let d in c){let w=c[d],E=N.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function Ev(i,t){function e(){let H=!1,gt=new ve,ct=null,Rt=new ve(0,0,0,0);return{setMask:function(At){ct!==At&&!H&&(i.colorMask(At,At,At,At),ct=At)},setLocked:function(At){H=At},setClear:function(At,It,Zt,he,bt){bt===!0&&(At*=he,It*=he,Zt*=he),gt.set(At,It,Zt,he),Rt.equals(gt)===!1&&(i.clearColor(At,It,Zt,he),Rt.copy(gt))},reset:function(){H=!1,ct=null,Rt.set(-1,0,0,0)}}}function n(){let H=!1,gt=!1,ct=null,Rt=null,At=null;return{setReversed:function(It){if(gt!==It){let Zt=t.get("EXT_clip_control");It?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),gt=It;let he=At;At=null,this.setClear(he)}},getReversed:function(){return gt},setTest:function(It){It?ut(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(It){ct!==It&&!H&&(i.depthMask(It),ct=It)},setFunc:function(It){if(gt&&(It=ef[It]),Rt!==It){switch(It){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=It}},setLocked:function(It){H=It},setClear:function(It){At!==It&&(At=It,gt&&(It=1-It),i.clearDepth(It))},reset:function(){H=!1,ct=null,Rt=null,At=null,gt=!1}}}function s(){let H=!1,gt=null,ct=null,Rt=null,At=null,It=null,Zt=null,he=null,bt=null;return{setTest:function(jt){H||(jt?ut(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(jt){gt!==jt&&!H&&(i.stencilMask(jt),gt=jt)},setFunc:function(jt,ce,Bt){(ct!==jt||Rt!==ce||At!==Bt)&&(i.stencilFunc(jt,ce,Bt),ct=jt,Rt=ce,At=Bt)},setOp:function(jt,ce,Bt){(It!==jt||Zt!==ce||he!==Bt)&&(i.stencilOp(jt,ce,Bt),It=jt,Zt=ce,he=Bt)},setLocked:function(jt){H=jt},setClear:function(jt){bt!==jt&&(i.clearStencil(jt),bt=jt)},reset:function(){H=!1,gt=null,ct=null,Rt=null,At=null,It=null,Zt=null,he=null,bt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},g={},h={},x=new WeakMap,_=[],y=null,p=!1,f=null,S=null,I=null,L=null,P=null,N=null,m=null,d=new Re(0,0,0),w=0,E=!1,C=null,F=null,O=null,U=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,at=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Q=at>=1):Z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Q=at>=2);let j=null,ot={},J=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),st=new ve().fromArray(J),pt=new ve().fromArray(ft);function Pt(H,gt,ct,Rt){let At=new Uint8Array(4),It=i.createTexture();i.bindTexture(H,It),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ct;Zt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(gt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return It}let Lt={};Lt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(dr),yn(!1),He(Nc),ut(i.CULL_FACE),fn(Us);function ut(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Ht(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ie(H,gt){return h[H]!==gt?(i.bindFramebuffer(H,gt),h[H]=gt,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=gt),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Wt(H,gt){let ct=_,Rt=!1;if(H){ct=x.get(gt),ct===void 0&&(ct=[],x.set(gt,ct));let At=H.textures;if(ct.length!==At.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Zt=At.length;It<Zt;It++)ct[It]=i.COLOR_ATTACHMENT0+It;ct.length=At.length,Rt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(ct)}function me(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let De={[Fs]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};De[Eu]=i.MIN,De[Ru]=i.MAX;let xe={[Cu]:i.ZERO,[Wo]:i.ONE,[Pu]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[Uu]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[zu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function fn(H,gt,ct,Rt,At,It,Zt,he,bt,jt){if(H===Us){p===!0&&(Ht(i.BLEND),p=!1);return}if(p===!1&&(ut(i.BLEND),p=!0),H!==Ho){if(H!==f||jt!==E){if((S!==Fs||P!==Fs)&&(i.blendEquation(i.FUNC_ADD),S=Fs,P=Fs),jt)switch(H){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",H);break}else switch(H){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",H);break}I=null,L=null,N=null,m=null,d.set(0,0,0),w=0,f=H,E=jt}return}At=At||gt,It=It||ct,Zt=Zt||Rt,(gt!==S||At!==P)&&(i.blendEquationSeparate(De[gt],De[At]),S=gt,P=At),(ct!==I||Rt!==L||It!==N||Zt!==m)&&(i.blendFuncSeparate(xe[ct],xe[Rt],xe[It],xe[Zt]),I=ct,L=Rt,N=It,m=Zt),(he.equals(d)===!1||bt!==w)&&(i.blendColor(he.r,he.g,he.b,bt),d.copy(he),w=bt),f=H,E=!1}function nn(H,gt){H.side===mn?Ht(i.CULL_FACE):ut(i.CULL_FACE);let ct=H.side===Dn;gt&&(ct=!ct),yn(ct),H.blending===yr&&H.transparent===!1?fn(Us):fn(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Rt=H.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),rn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function yn(H){C!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),C=H)}function He(H){H!==Su?(ut(i.CULL_FACE),H!==F&&(H===Nc?i.cullFace(i.BACK):H===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),F=H}function Vn(H){H!==O&&(Q&&i.lineWidth(H),O=H)}function rn(H,gt,ct){H?(ut(i.POLYGON_OFFSET_FILL),(U!==gt||V!==ct)&&(U=gt,V=ct,a.getReversed()&&(gt=-gt,ct=-ct),i.polygonOffset(gt,ct))):Ht(i.POLYGON_OFFSET_FILL)}function te(H){H?ut(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function an(H){H===void 0&&(H=i.TEXTURE0+$-1),j!==H&&(i.activeTexture(H),j=H)}function Cn(H,gt,ct){ct===void 0&&(j===null?ct=i.TEXTURE0+$-1:ct=j);let Rt=ot[ct];Rt===void 0&&(Rt={type:void 0,texture:void 0},ot[ct]=Rt),(Rt.type!==H||Rt.texture!==gt)&&(j!==ct&&(i.activeTexture(ct),j=ct),i.bindTexture(H,gt||Lt[H]),Rt.type=H,Rt.texture=gt)}function X(){let H=ot[j];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Fn(){try{i.compressedTexImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function se(){try{i.texStorage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function B(){try{i.texStorage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function A(){try{i.texImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function nt(){try{i.texImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function St(H){return g[H]!==void 0?g[H]:i.getParameter(H)}function xt(H,gt){g[H]!==gt&&(i.pixelStorei(H,gt),g[H]=gt)}function Et(H){st.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),st.copy(H))}function Ut(H){pt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),pt.copy(H))}function dt(H,gt){let ct=c.get(gt);ct===void 0&&(ct=new WeakMap,c.set(gt,ct));let Rt=ct.get(H);Rt===void 0&&(Rt=i.getUniformBlockIndex(gt,H.name),i.uniformBlockBinding(gt,Rt,Rt),ct.set(H,Rt))}function mt(H,gt,ct){let At=c.get(gt).get(H);l[At]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ct),l[At]=ct)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},j=null,ot={},h={},l={},x=new WeakMap,_=[],y=null,p=!1,f=null,S=null,I=null,L=null,P=null,N=null,m=null,d=new Re(0,0,0),w=0,E=!1,C=null,F=null,O=null,U=null,V=null,st.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ht,bindFramebuffer:ie,drawBuffers:Wt,useProgram:me,setBlending:fn,setMaterial:nn,setFlipSided:yn,setCullFace:He,setLineWidth:Vn,setPolygonOffset:rn,setScissorTest:te,activeTexture:an,bindTexture:Cn,unbindTexture:X,compressedTexImage2D:Fn,compressedTexImage3D:Ve,texImage2D:A,texImage3D:nt,pixelStorei:xt,getParameter:St,updateUBOMapping:dt,uniformBlockBinding:mt,texStorage2D:se,texStorage3D:B,texSubImage2D:Ue,texSubImage3D:Ot,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Jt,scissor:Et,viewport:Ut,reset:Nt}}function Rv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,g=new Set,h,x=new WeakMap,_=new Set,y=new FinalizationRegistry(B=>_.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(B,A){return p?new OffscreenCanvas(B,A):Xr("canvas")}function S(B,A,nt){let St=1,xt=se(B);if((xt.width>nt||xt.height>nt)&&(St=nt/Math.max(xt.width,xt.height)),St<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Et=Math.floor(St*xt.width),Ut=Math.floor(St*xt.height);h===void 0&&(h=f(Et,Ut));let dt=A?f(Et,Ut):h;return dt.width=Et,dt.height=Ut,dt.getContext("2d").drawImage(B,0,0,Et,Ut),ne("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Et+"x"+Ut+")."),dt}else return"data"in B&&ne("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function I(B){return B.generateMipmaps}function L(B){i.generateMipmap(B)}function P(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(B,A,nt,St,xt,Et=!1){if(B!==null){if(i[B]!==void 0)return i[B];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ut;St&&(Ut=t.get("EXT_texture_norm16"),Ut||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=A;if(A===i.RED&&(nt===i.FLOAT&&(dt=i.R32F),nt===i.HALF_FLOAT&&(dt=i.R16F),nt===i.UNSIGNED_BYTE&&(dt=i.R8),nt===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.R16_EXT),nt===i.SHORT&&Ut&&(dt=Ut.R16_SNORM_EXT)),A===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(dt=i.R8UI),nt===i.UNSIGNED_SHORT&&(dt=i.R16UI),nt===i.UNSIGNED_INT&&(dt=i.R32UI),nt===i.BYTE&&(dt=i.R8I),nt===i.SHORT&&(dt=i.R16I),nt===i.INT&&(dt=i.R32I)),A===i.RG&&(nt===i.FLOAT&&(dt=i.RG32F),nt===i.HALF_FLOAT&&(dt=i.RG16F),nt===i.UNSIGNED_BYTE&&(dt=i.RG8),nt===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.RG16_EXT),nt===i.SHORT&&Ut&&(dt=Ut.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(dt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(dt=i.RG16UI),nt===i.UNSIGNED_INT&&(dt=i.RG32UI),nt===i.BYTE&&(dt=i.RG8I),nt===i.SHORT&&(dt=i.RG16I),nt===i.INT&&(dt=i.RG32I)),A===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),nt===i.UNSIGNED_INT&&(dt=i.RGB32UI),nt===i.BYTE&&(dt=i.RGB8I),nt===i.SHORT&&(dt=i.RGB16I),nt===i.INT&&(dt=i.RGB32I)),A===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(dt=i.RGBA32UI),nt===i.BYTE&&(dt=i.RGBA8I),nt===i.SHORT&&(dt=i.RGBA16I),nt===i.INT&&(dt=i.RGBA32I)),A===i.RGB&&(nt===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.RGB16_EXT),nt===i.SHORT&&Ut&&(dt=Ut.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),A===i.RGBA){let mt=Et?Hr:we.getTransfer(xt);nt===i.FLOAT&&(dt=i.RGBA32F),nt===i.HALF_FLOAT&&(dt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(dt=mt===Le?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.RGBA16_EXT),nt===i.SHORT&&Ut&&(dt=Ut.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function m(B,A){let nt;return B?A===null||A===hi||A===Bs?nt=i.DEPTH24_STENCIL8:A===Kn?nt=i.DEPTH32F_STENCIL8:A===vs&&(nt=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hi||A===Bs?nt=i.DEPTH_COMPONENT24:A===Kn?nt=i.DEPTH_COMPONENT32F:A===vs&&(nt=i.DEPTH_COMPONENT16),nt}function d(B,A){return I(B)===!0||B.isFramebufferTexture&&B.minFilter!==en&&B.minFilter!==$e?Math.log2(Math.max(A.width,A.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?A.mipmaps.length:1}function w(B){let A=new WeakRef(B);n.get(B).__ref=A,_.add(A),y.register(B,A,A)}function E(B){let A=n.get(B).__ref;A!==void 0&&(_.delete(A),y.unregister(A))}function C(B){O(B.target)}function F(B){U(B.target)}function O(B){B.removeEventListener("dispose",C),E(B),$(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&g.delete(B)}function U(B){B.removeEventListener("dispose",F),E(B),at(B)}function V(){for(let B of _){let A=B.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):O(A))}_.clear(),g.clear()}function $(B){let A=n.get(B);if(A.__webglInit===void 0)return;let nt=B.source,St=x.get(nt);if(St){let xt=St[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&Q(B),Object.keys(St).length===0&&x.delete(nt)}n.remove(B)}function Q(B){let A=n.get(B);i.deleteTexture(A.__webglTexture);let nt=B.source,St=x.get(nt);delete St[A.__cacheKey],a.memory.textures--}function at(B){let A=n.get(B);A.__depthDisposeCallback&&A.__depthDisposeCallback();let nt=B.depthTexture;if(nt&&nt.renderTarget===B&&O(nt),B.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(A.__webglFramebuffer[xt]))for(let Et=0;Et<A.__webglFramebuffer[xt].length;Et++)i.deleteFramebuffer(A.__webglFramebuffer[xt][Et]);else i.deleteFramebuffer(A.__webglFramebuffer[xt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[xt])}else{if(Array.isArray(A.__webglFramebuffer))for(let xt=0;xt<A.__webglFramebuffer.length;xt++)i.deleteFramebuffer(A.__webglFramebuffer[xt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let xt=0;xt<A.__webglColorRenderbuffer.length;xt++)A.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[xt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let St=B.textures;for(let xt=0,Et=St.length;xt<Et;xt++){let Ut=n.get(St[xt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(St[xt])}n.remove(B)}let Z=0;function j(){Z=0}function ot(){return Z}function J(B){Z=B}function ft(){let B=Z;return B>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,B}function st(B){let A=[];return A.push(B.wrapS),A.push(B.wrapT),A.push(B.wrapR||0),A.push(B.magFilter),A.push(B.minFilter),A.push(B.anisotropy),A.push(B.internalFormat),A.push(B.format),A.push(B.type),A.push(B.generateMipmaps),A.push(B.mipmapsAutoUpdate),A.push(B.premultiplyAlpha),A.push(B.flipY),A.push(B.unpackAlignment),A.push(B.colorSpace),A.join()}function pt(B,A){let nt=n.get(B);if(B.isVideoTexture&&Ge(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&nt.__version!==B.version){let St=B.image;if(St===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{nn(nt,B,A);return}}else B.isExternalTexture&&(nt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+A)}function Pt(B,A){let nt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){nn(nt,B,A);return}else B.isExternalTexture&&(nt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+A)}function Lt(B,A){let nt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){nn(nt,B,A);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+A)}function ut(B,A){let nt=n.get(B);if(B.version>0&&nt.__version!==B.version){yn(nt,B,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+A)}let Ht={[Ls]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},ie={[en]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Wt={[Yu]:i.NEVER,[eh]:i.ALWAYS,[Ku]:i.LESS,[pa]:i.LEQUAL,[Zu]:i.EQUAL,[th]:i.GEQUAL,[$u]:i.GREATER,[Ju]:i.NOTEQUAL};function me(B,A){if(A.type===Kn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===$e||A.magFilter===Yo||A.magFilter===oa||A.magFilter===jn||A.minFilter===$e||A.minFilter===Yo||A.minFilter===oa||A.minFilter===jn)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Ht[A.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Ht[A.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Ht[A.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ie[A.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Wt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==oa&&A.minFilter!==jn||A.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function De(B,A){let nt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,A.addEventListener("dispose",C),w(A));let St=A.source,xt=x.get(St);xt===void 0&&(xt={},x.set(St,xt));let Et=st(A);if(Et!==B.__cacheKey){xt[Et]===void 0&&(xt[Et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),xt[Et].usedTimes++;let Ut=xt[B.__cacheKey];Ut!==void 0&&(xt[B.__cacheKey].usedTimes--,Ut.usedTimes===0&&Q(A)),B.__cacheKey=Et,B.__webglTexture=xt[Et].texture}return nt}function xe(B,A,nt){return Math.floor(Math.floor(B/nt)/A)}function fn(B,A,nt,St){let Et=B.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,nt,St,A.data);else{Et.sort((H,gt)=>H.start-gt.start);let Ut=0;for(let H=1;H<Et.length;H++){let gt=Et[Ut],ct=Et[H],Rt=gt.start+gt.count,At=xe(ct.start,A.width,4),It=xe(gt.start,A.width,4);ct.start<=Rt+1&&At===It&&xe(ct.start+ct.count-1,A.width,4)===At?gt.count=Math.max(gt.count,ct.start+ct.count-gt.start):(++Ut,Et[Ut]=ct)}Et.length=Ut+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let H=0,gt=Et.length;H<gt;H++){let ct=Et[H],Rt=Math.floor(ct.start/4),At=Math.ceil(ct.count/4),It=Rt%A.width,Zt=Math.floor(Rt/A.width),he=At,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,It,Zt,he,bt,nt,St,A.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function nn(B,A,nt){let St=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(St=i.TEXTURE_3D);let xt=De(B,A),Et=A.source;e.bindTexture(St,B.__webglTexture,i.TEXTURE0+nt);let Ut=n.get(Et);if(Et.version!==Ut.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let bt=we.getPrimaries(we.workingColorSpace),jt=A.colorSpace===Zn?null:we.getPrimaries(A.colorSpace),ce=A.colorSpace===Zn||bt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let mt=S(A.image,!1,s.maxTextureSize);mt=Jt(A,mt);let Nt=r.convert(A.format,A.colorSpace),H=r.convert(A.type),gt=N(A.internalFormat,Nt,H,A.normalized,A.colorSpace,A.isVideoTexture);me(St,A);let ct,Rt=A.mipmaps,At=A.isVideoTexture!==!0,It=Ut.__version===void 0||xt===!0,Zt=Et.dataReady,he=d(A,mt);if(A.isDepthTexture)gt=m(A.format===Hi,A.type),It&&(At?e.texStorage2D(i.TEXTURE_2D,1,gt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,Nt,H,null));else if(A.isDataTexture)if(Rt.length>0){At&&It&&e.texStorage2D(i.TEXTURE_2D,he,gt,Rt[0].width,Rt[0].height);for(let bt=0,jt=Rt.length;bt<jt;bt++)ct=Rt[bt],At?Zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ct.width,ct.height,Nt,H,ct.data):e.texImage2D(i.TEXTURE_2D,bt,gt,ct.width,ct.height,0,Nt,H,ct.data);A.generateMipmaps=!1}else At?(It&&e.texStorage2D(i.TEXTURE_2D,he,gt,mt.width,mt.height),Zt&&fn(A,mt,Nt,H)):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,Nt,H,mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){At&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,gt,Rt[0].width,Rt[0].height,mt.depth);for(let bt=0,jt=Rt.length;bt<jt;bt++)if(ct=Rt[bt],A.format!==Un)if(Nt!==null)if(At){if(Zt)if(A.layerUpdates.size>0){let ce=ah(ct.width,ct.height,A.format,A.type);for(let Bt of A.layerUpdates){let Ce=ct.data.subarray(Bt*ce/ct.data.BYTES_PER_ELEMENT,(Bt+1)*ce/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Bt,ct.width,ct.height,1,Nt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ct.width,ct.height,mt.depth,Nt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,gt,ct.width,ct.height,mt.depth,0,ct.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ct.width,ct.height,mt.depth,Nt,H,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,gt,ct.width,ct.height,mt.depth,0,Nt,H,ct.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{At&&It&&e.texStorage2D(i.TEXTURE_2D,he,gt,Rt[0].width,Rt[0].height);for(let bt=0,jt=Rt.length;bt<jt;bt++)ct=Rt[bt],A.format!==Un?Nt!==null?At?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,ct.width,ct.height,Nt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,gt,ct.width,ct.height,0,ct.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ct.width,ct.height,Nt,H,ct.data):e.texImage2D(i.TEXTURE_2D,bt,gt,ct.width,ct.height,0,Nt,H,ct.data)}else if(A.isDataArrayTexture)if(At){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,gt,mt.width,mt.height,mt.depth),Zt)if(A.layerUpdates.size>0){let bt=ah(mt.width,mt.height,A.format,A.type);for(let jt of A.layerUpdates){let ce=mt.data.subarray(jt*bt/mt.data.BYTES_PER_ELEMENT,(jt+1)*bt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,mt.width,mt.height,1,Nt,H,ce)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Nt,H,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,mt.width,mt.height,mt.depth,0,Nt,H,mt.data);else if(A.isData3DTexture)At?(It&&e.texStorage3D(i.TEXTURE_3D,he,gt,mt.width,mt.height,mt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Nt,H,mt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,mt.width,mt.height,mt.depth,0,Nt,H,mt.data);else if(A.isFramebufferTexture){if(It)if(At)e.texStorage2D(i.TEXTURE_2D,he,gt,mt.width,mt.height);else{let bt=mt.width,jt=mt.height;for(let ce=0;ce<he;ce++)e.texImage2D(i.TEXTURE_2D,ce,gt,bt,jt,0,Nt,H,null),bt>>=1,jt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let bt=i.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),mt.parentNode!==bt){bt.appendChild(mt),g.add(A),bt.onpaint=jt=>{let ce=jt.changedElements;for(let Bt of g)ce.includes(Bt.image)&&(Bt.needsUpdate=!0)},bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let ce=i.RGBA,Bt=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,Bt,Ce,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(At&&It){let bt=se(Rt[0]);e.texStorage2D(i.TEXTURE_2D,he,gt,bt.width,bt.height)}for(let bt=0,jt=Rt.length;bt<jt;bt++)ct=Rt[bt],At?Zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Nt,H,ct):e.texImage2D(i.TEXTURE_2D,bt,gt,Nt,H,ct);A.generateMipmaps=!1}else if(At){if(It){let bt=se(mt);e.texStorage2D(i.TEXTURE_2D,he,gt,bt.width,bt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,H,mt)}else e.texImage2D(i.TEXTURE_2D,0,gt,Nt,H,mt);I(A)&&A.mipmapsAutoUpdate===!0&&L(St),Ut.__version=Et.version,A.onUpdate&&A.onUpdate(A)}B.__version=A.version}function yn(B,A,nt){if(A.image.length!==6)return;let St=De(B,A),xt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+nt);let Et=n.get(xt);if(xt.version!==Et.__version||St===!0){e.activeTexture(i.TEXTURE0+nt);let Ut=we.getPrimaries(we.workingColorSpace),dt=A.colorSpace===Zn?null:we.getPrimaries(A.colorSpace),mt=A.colorSpace===Zn||Ut===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,gt=[];for(let Bt=0;Bt<6;Bt++)!Nt&&!H?gt[Bt]=S(A.image[Bt],!0,s.maxCubemapSize):gt[Bt]=H?A.image[Bt].image:A.image[Bt],gt[Bt]=Jt(A,gt[Bt]);let ct=gt[0],Rt=r.convert(A.format,A.colorSpace),At=r.convert(A.type),It=N(A.internalFormat,Rt,At,A.normalized,A.colorSpace),Zt=A.isVideoTexture!==!0,he=Et.__version===void 0||St===!0,bt=xt.dataReady,jt=d(A,ct);me(i.TEXTURE_CUBE_MAP,A);let ce;if(A.isDepthTexture){if(It=m(A.format===Hi,A.type),he)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,ct.width,ct.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,ct.width,ct.height,0,Rt,At,null)}else if(Nt){Zt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,It,ct.width,ct.height);for(let Bt=0;Bt<6;Bt++){ce=gt[Bt].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){let je=ce[Ce];A.format!==Un?Rt!==null?Zt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,0,0,je.width,je.height,Rt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,It,je.width,je.height,0,je.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,0,0,je.width,je.height,Rt,At,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce,It,je.width,je.height,0,Rt,At,je.data)}}}else{if(ce=A.mipmaps,Zt&&he){ce.length>0&&jt++;let Bt=se(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,It,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(H){Zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,gt[Bt].width,gt[Bt].height,Rt,At,gt[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,gt[Bt].width,gt[Bt].height,0,Rt,At,gt[Bt].data);for(let Ce=0;Ce<ce.length;Ce++){let Pn=ce[Ce].image[Bt].image;Zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,0,0,Pn.width,Pn.height,Rt,At,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,It,Pn.width,Pn.height,0,Rt,At,Pn.data)}}else{Zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Rt,At,gt[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,Rt,At,gt[Bt]);for(let Ce=0;Ce<ce.length;Ce++){let je=ce[Ce];Zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,0,0,Rt,At,je.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ce+1,It,Rt,At,je.image[Bt])}}}I(A)&&A.mipmapsAutoUpdate===!0&&L(i.TEXTURE_CUBE_MAP),Et.__version=xt.version,A.onUpdate&&A.onUpdate(A)}B.__version=A.version}function He(B,A,nt,St,xt,Et){let Ut=r.convert(nt.format,nt.colorSpace),dt=r.convert(nt.type),mt=N(nt.internalFormat,Ut,dt,nt.normalized,nt.colorSpace),Nt=n.get(A),H=n.get(nt);if(H.__renderTarget=A,!Nt.__hasExternalTextures){let gt=Math.max(1,A.width>>Et),ct=Math.max(1,A.height>>Et);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Et,mt,gt,ct,A.depth,0,Ut,dt,null):e.texImage2D(xt,Et,mt,gt,ct,0,Ut,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Ot(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,xt,H.__webglTexture,0,Ue(A)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,xt,H.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(B,A,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,B),A.depthBuffer){let St=A.depthTexture,xt=St&&St.isDepthTexture?St.type:null,Et=m(A.stencilBuffer,xt),Ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(A),Et,A.width,A.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(A),Et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Et,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,B)}else{let St=A.textures;for(let xt=0;xt<St.length;xt++){let Et=St[xt],Ut=r.convert(Et.format,Et.colorSpace),dt=r.convert(Et.type),mt=N(Et.internalFormat,Ut,dt,Et.normalized,Et.colorSpace);Ot(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(A),mt,A.width,A.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(A),mt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,mt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rn(B,A,nt){let St=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(A.depthTexture);xt.__renderTarget=A;let Et=St?A.depthTexture.image[0]:A.depthTexture.image;(!xt.__webglTexture||Et.width!==A.width||Et.height!==A.height)&&(Et.width=A.width,Et.height=A.height,A.depthTexture.needsUpdate=!0),St?ut(A.depthTexture,0):pt(A.depthTexture,0);let Ut=xt.__webglTexture,dt=Ue(A),mt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Nt=A.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)Ot(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,mt,Ut,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,mt,Ut,0);else if(A.depthTexture.format===Hi)Ot(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,mt,Ut,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,mt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(B){let A=n.get(B),nt=B.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==B.depthTexture){let St=B.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),St){let xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,St.removeEventListener("dispose",xt)};St.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=St}if(B.depthTexture&&!A.__autoAllocateDepthBuffer)if(nt)for(let St=0;St<6;St++)rn(A.__webglFramebuffer[St],B,St);else B.texture.mipmaps.length>0?rn(A.__webglFramebuffer[0],B,0):rn(A.__webglFramebuffer,B,0);else if(nt){A.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[St]),A.__webglDepthbuffer[St]===void 0)A.__webglDepthbuffer[St]=i.createRenderbuffer(),Vn(A.__webglDepthbuffer[St],B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=A.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Et)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Vn(A.__webglDepthbuffer,B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(B,A,nt){let St=n.get(B);A!==void 0&&He(St.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&te(B)}function Cn(B){let A=B.texture,nt=n.get(B),St=n.get(A);B.addEventListener("dispose",F),w(B);let xt=B.textures,Et=B.isWebGLCubeRenderTarget===!0,Ut=xt.length>1;if(Ut||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=A.version,a.memory.textures++),Et){nt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0){nt.__webglFramebuffer[dt]=[];for(let mt=0;mt<A.mipmaps.length;mt++)nt.__webglFramebuffer[dt][mt]=i.createFramebuffer()}else nt.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)nt.__webglFramebuffer[dt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let dt=0,mt=xt.length;dt<mt;dt++){let Nt=n.get(xt[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Ot(B)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let dt=0;dt<xt.length;dt++){let mt=xt[dt];nt.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[dt]);let Nt=r.convert(mt.format,mt.colorSpace),H=r.convert(mt.type),gt=N(mt.internalFormat,Nt,H,mt.normalized,mt.colorSpace,B.isXRRenderTarget===!0),ct=Ue(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,gt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),Vn(nt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),me(i.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)He(nt.__webglFramebuffer[dt][mt],B,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else He(nt.__webglFramebuffer[dt],B,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);I(A)?L(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let dt=0,mt=xt.length;dt<mt;dt++){let Nt=xt[dt],H=n.get(Nt),gt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(gt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,H.__webglTexture),me(gt,Nt),He(nt.__webglFramebuffer,B,Nt,i.COLOR_ATTACHMENT0+dt,gt,0),I(Nt)&&L(gt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(dt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,St.__webglTexture),me(dt,A),A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)He(nt.__webglFramebuffer[mt],B,A,i.COLOR_ATTACHMENT0,dt,mt);else He(nt.__webglFramebuffer,B,A,i.COLOR_ATTACHMENT0,dt,0);I(A)?L(dt):A.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&te(B)}function X(B){let A=B.textures;for(let nt=0,St=A.length;nt<St;nt++){let xt=A[nt];if(I(xt)&&xt.mipmapsAutoUpdate===!0){let Et=P(B),Ut=n.get(xt).__webglTexture;e.bindTexture(Et,Ut),L(Et),e.unbindTexture()}}}let Fn=[];function Ve(B){if(B.samples>0){if(Ot(B)===!1){let A=B.textures,nt=B.width,St=B.height,xt=i.COLOR_BUFFER_BIT,Et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(B),dt=A.length>1;if(dt)for(let Nt=0;Nt<A.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Nt]);let H=n.get(A[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,nt,St,0,0,nt,St,xt,i.NEAREST),l===!0&&(Fn.length=0,Fn.push(i.COLOR_ATTACHMENT0+Nt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Fn.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Nt=0;Nt<A.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Nt]);let H=n.get(A[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let A=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ue(B){return Math.min(s.maxSamples,B.samples)}function Ot(B){let A=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ge(B){let A=a.render.frame;u.get(B)!==A&&(u.set(B,A),B.update())}function Jt(B,A){let nt=B.colorSpace,St=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||nt!==Ns&&nt!==Zn&&(we.getTransfer(nt)===Le?(St!==Un||xt!==un)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",nt)),A}function se(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=j,this.getTextureUnits=ot,this.setTextureUnits=J,this.setTexture2D=pt,this.setTexture2DArray=Pt,this.setTexture3D=Lt,this.setTextureCube=ut,this.rebindTextures=an,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Ot,this.dispose=V}function Cv(i,t){function e(n,s=Zn){let r,a=we.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===Un)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===fi)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===di)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===fa||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Al||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Rl||n===da||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,g=null,h=null,x=null,_=null,y=typeof XRWebGLBinding<"u",p=new yh,f={},S=e.getContextAttributes(),I=null,L=null,P=[],N=[],m=new Ae,d=null,w=null,E=new Nn;E.viewport=new ve;let C=new Nn;C.viewport=new ve;let F=[E,C],O=new Vo,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let pt=P[st];return pt===void 0&&(pt=new gr,P[st]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(st){let pt=P[st];return pt===void 0&&(pt=new gr,P[st]=pt),pt.getGripSpace()},this.getHand=function(st){let pt=P[st];return pt===void 0&&(pt=new gr,P[st]=pt),pt.getHandSpace()};function $(st){let pt=N.indexOf(st.inputSource);if(pt===-1)return;let Pt=P[pt];Pt!==void 0&&(Pt.update(st.inputSource,st.frame,c||a),Pt.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",at);for(let st=0;st<P.length;st++){let pt=N[st];pt!==null&&(N[st]=null,P[st].disconnect(pt))}U=null,V=null,p.reset();for(let st in f)delete f[st];if(t.setRenderTarget(I),x=null,h=null,g=null,s=null,L=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(d),t.setSize(m.width,m.height,!1),w!==null){let st=w.camera;st.fov=w.fov,st.zoom=w.zoom,st.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",at),S.xrCompatible!==!0&&await e.makeXRCompatible(),d=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Lt=null,ut=null;S.depth&&(ut=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=S.stencil?Hi:Oi,Lt=S.stencil?Bs:hi);let Ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};g=this.getBinding(),h=g.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),L=new Sn(h.textureWidth,h.textureHeight,{format:Un,type:un,depthTexture:new ci(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),L=new Sn(x.framebufferWidth,x.framebufferHeight,{format:Un,type:un,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(st){for(let pt=0;pt<st.removed.length;pt++){let Pt=st.removed[pt],Lt=N.indexOf(Pt);Lt>=0&&(N[Lt]=null,P[Lt].disconnect(Pt))}for(let pt=0;pt<st.added.length;pt++){let Pt=st.added[pt],Lt=N.indexOf(Pt);if(Lt===-1){for(let Ht=0;Ht<P.length;Ht++)if(Ht>=N.length){N.push(Pt),Lt=Ht;break}else if(N[Ht]===null){N[Ht]=Pt,Lt=Ht;break}if(Lt===-1)break}let ut=P[Lt];ut&&ut.connect(Pt)}}function Z(st,pt){pt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(pt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let pt=st.near,Pt=st.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),O.near=C.near=E.near=pt,O.far=C.far=E.far=Pt,(U!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,V=O.far),O.layers.mask=st.layers.mask|6,E.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let Lt=st.parent,ut=O.cameras;Z(O,Lt);for(let Ht=0;Ht<ut.length;Ht++)Z(ut[Ht],Lt);O.projectionMatrix.copy(E.projectionMatrix),O.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&st.isPerspectiveCamera&&(w={camera:st,fov:st.fov,zoom:st.zoom}),j(st,O,Lt)};function j(st,pt,Pt){Pt===null?st.matrix.copy(pt.matrixWorld):(st.matrix.copy(Pt.matrixWorld),st.matrix.invert(),st.matrix.multiply(pt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(pt.projectionMatrix),st.projectionMatrixInverse.copy(pt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=vo*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(st){l=st,h!==null&&(h.fixedFoveation=st),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=st)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(st){return f[st]};let ot=null;function J(st,pt){if(u=pt.getViewerPose(c||a),_=pt,u!==null){let Pt=u.views;x!==null&&(t.setRenderTargetFramebuffer(L,x.framebuffer),t.setRenderTarget(L));let Lt=!1;Pt.length!==O.cameras.length&&(O.cameras.length=0,Lt=!0);for(let Wt=0;Wt<Pt.length;Wt++){let me=Pt[Wt],De=null;if(x!==null)De=x.getViewport(me);else{let fn=g.getViewSubImage(h,me);De=fn.viewport,Wt===0&&(t.setRenderTargetTextures(L,fn.colorTexture,fn.depthStencilTexture),t.setRenderTarget(L))}let xe=F[Wt];xe===void 0&&(xe=new Nn,xe.layers.enable(Wt),xe.viewport=new ve,F[Wt]=xe),xe.matrix.fromArray(me.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(me.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(De.x,De.y,De.width,De.height),Wt===0&&(O.matrix.copy(xe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Lt===!0&&O.cameras.push(xe)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=n.getBinding();let Wt=g.getDepthInformation(Pt[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),g=n.getBinding();for(let Wt=0;Wt<Pt.length;Wt++){let me=Pt[Wt].camera;if(me){let De=f[me];De||(De=new ea,f[me]=De);let xe=g.getCameraImage(me);De.sourceTexture=xe}}}}for(let Pt=0;Pt<P.length;Pt++){let Lt=N[Pt],ut=P[Pt];Lt!==null&&ut!==void 0&&ut.update(Lt,pt,c||a)}ot&&ot(st,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),_=null}let ft=new If;ft.setAnimationLoop(J),this.setAnimationLoop=function(st){ot=st},this.dispose=function(){}}},Lv=new Ne,Vf=new le;Vf.set(-1,0,0,0,1,0,0,0,1);function Nv(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ih(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,I,L){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),g(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&x(p,f,L)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,S,I):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Dn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Dn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=t.get(f),I=S.envMap,L=S.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(L)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vf),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,S,I){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=I*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function g(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function x(p,f,S){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let S=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dv(i,t,e,n){let s={},r={};function a(S,I){let L=I.program;n.uniformBlockBinding(S,L,s[S.id])}function o(S,I){let L=s[S.id];L===void 0&&(_(S),L=l(S),s[S.id]=L,S.addEventListener("dispose",p));let P=I.program;n.updateUBOMapping(S,P);let N=t.render.frame;r[S.id]!==N&&(c(S),r[S.id]=N)}function l(S){let I=i.createBuffer(),L=S.__size,P=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],L=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let N=0,m=L.length;N<m;N++){let d=L[N];if(Array.isArray(d))for(let w=0,E=d.length;w<E;w++)u(d[w],N,w,P);else u(d,N,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,I,L,P){if(h(S,I,L,P)===!0){let N=S.__offset,m=S.value;if(Array.isArray(m)){let d=0;for(let w=0;w<m.length;w++){let E=m[w],C=y(E,!0);g(E,S.__data,d),d+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,S.__data)}}function g(S,I,L){typeof S=="number"||typeof S=="boolean"?I[L]=S:S.isMatrix3?(I[L]=S.elements[0],I[L+1]=S.elements[1],I[L+2]=S.elements[2],I[L+3]=0,I[L+4]=S.elements[3],I[L+5]=S.elements[4],I[L+6]=S.elements[5],I[L+7]=0,I[L+8]=S.elements[6],I[L+9]=S.elements[7],I[L+10]=S.elements[8],I[L+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-L),L):S.toArray(I,L)}function h(S,I,L,P){let N=S.value,m=I+"_"+L;if(Array.isArray(N)){P[m]===void 0&&(P[m]=[]);let d=P[m],w=!1;for(let E=0;E<N.length;E++)x(N[E],d,E)===!0&&(w=!0);return w}return x(N,P,m)}function x(S,I,L){if(I[L]===void 0)return typeof S=="number"||typeof S=="boolean"?I[L]=S:ArrayBuffer.isView(S)?I[L]=S.slice():I[L]=S.clone(),!0;{let P=I[L];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return I[L]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function _(S){let I=S.uniforms,L=0,P=16;for(let m=0,d=I.length;m<d;m++){let w=Array.isArray(I[m])?I[m]:[I[m]];for(let E=0,C=w.length;E<C;E++){let F=w[E],O=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(I[m])||Array.isArray(F.value),V=L;for(let Q=0,at=O.length;Q<at;Q++){let Z=O[Q],j=y(Z,U),ot=L%P,J=ot%j.boundary,ft=ot+J;L+=J,ft!==0&&P-ft<j.storage&&(L+=P-ft),Q===0&&(V=L),L+=j.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((L-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let N=L%P;return N>0&&(L+=P-N),S.__size=L,S.__cache={},this}function y(S,I){let L={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(L.boundary=4,L.storage=4):S.isVector2?(L.boundary=8,L.storage=8):S.isVector3||S.isColor?(L.boundary=16,L.storage=12):S.isVector4?(L.boundary=16,L.storage=16):S.isMatrix3?(L.boundary=16,L.storage=48):S.isMatrix4?(L.boundary=16,L.storage=64):S.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(L.boundary=16,L.storage=S.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function p(S){let I=S.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Fv(){return wi===null&&(wi=new ki(Uv,16,16,di,ui),wi.name="DFG_LUT",wi.minFilter=$e,wi.magFilter=$e,wi.wrapS=vi,wi.wrapT=vi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Dl=class{constructor(t={}){let{canvas:e=Qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:x=un}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=x,p=new Set([jo,Qo,Jo]),f=new Set([un,hi,vs,Bs,Zo,$o]),S=new Uint32Array(4),I=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]},P=null,N=null,m=[],d=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,F=null,O=null,U=null,V=null;this._outputColorSpace=Xn;let $=0,Q=0,at=null,Z=-1,j=null,ot=new ve,J=new ve,ft=null,st=new Re(0),pt=0,Pt=e.width,Lt=e.height,ut=1,Ht=null,ie=null,Wt=new ve(0,0,Pt,Lt),me=new ve(0,0,Pt,Lt),De=!1,xe=new Ds,fn=new bo,nn=!1,yn=!1,He=new Ne,Vn=new et,rn=new ve,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function Cn(){return at===null?ut:1}let X=n;function Fn(R,q){return e.getContext(R,q)}let Ve,Ue,Ot,Ge,Jt,se,B,A,nt,St,xt,Et,Ut,dt,mt,Nt,H,gt,ct,Rt,At,It,Zt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),X===null){let q="webgl2";if(X=Fn(q,R),X===null)throw Fn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(R){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),oe("WebGLRenderer: "+R.message),R}function he(){Ve=new Yg(X),Ve.init(),At=new Cv(X,Ve),Ue=new Fg(X,Ve,t,At),Ot=new Ev(X,Ve),Ue.reversedDepthBuffer&&h&&Ot.buffers.depth.setReversed(!0),O=X.createFramebuffer(),U=X.createFramebuffer(),V=X.createFramebuffer(),Ge=new $g(X),Jt=new dv,se=new Rv(X,Ve,Ot,Jt,Ue,At,Ge),B=new qg(E),A=new Qp(X),It=new Dg(X,A),nt=new Kg(X,A,Ge,It),St=new Qg(X,nt,A,It,Ge),gt=new Jg(X,Ue,se),mt=new Og(Jt),xt=new fv(E,B,Ve,Ue,It,mt),Et=new Nv(E,Jt),Ut=new mv,dt=new Mv(Ve),H=new Ng(E,B,Ot,St,_,l),Nt=new Tv(E,St,Ue),Zt=new Dv(X,Ge,Ue,Ot),ct=new Ug(X,Ve,Ge),Rt=new Zg(X,Ve,Ge),Ge.programs=xt.programs,E.capabilities=Ue,E.extensions=Ve,E.properties=Jt,E.renderLists=Ut,E.shadowMap=Nt,E.state=Ot,E.info=Ge}y!==un&&(w=new tx(y,e.width,e.height,o,s,r));let bt=new Mh(E,X);this.xr=bt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=Ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(R){R!==void 0&&(ut=R,this.setSize(Pt,Lt,!1))},this.getSize=function(R){return R.set(Pt,Lt)},this.setSize=function(R,q,lt=!0){if(bt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=R,Lt=q,e.width=Math.floor(R*ut),e.height=Math.floor(q*ut),lt===!0&&(e.style.width=R+"px",e.style.height=q+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(Pt*ut,Lt*ut).floor()},this.setDrawingBufferSize=function(R,q,lt){Pt=R,Lt=q,ut=lt,e.width=Math.floor(R*lt),e.height=Math.floor(q*lt),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(y===un){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ot)},this.getViewport=function(R){return R.copy(Wt)},this.setViewport=function(R,q,lt,tt){R.isVector4?Wt.set(R.x,R.y,R.z,R.w):Wt.set(R,q,lt,tt),Ot.viewport(ot.copy(Wt).multiplyScalar(Cn()).round())},this.getScissor=function(R){return R.copy(me)},this.setScissor=function(R,q,lt,tt){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,q,lt,tt),Ot.scissor(J.copy(me).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(R){Ot.setScissorTest(De=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){ie=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,lt=!0){let tt=0;if(R){let rt=!1;if(at!==null){let Ft=at.texture.format;rt=p.has(Ft)}if(rt){let Ft=at.texture.type,Yt=f.has(Ft),Dt=H.getClearColor(),zt=H.getClearAlpha(),$t=Dt.r,re=Dt.g,ge=Dt.b;Yt?(S[0]=$t,S[1]=re,S[2]=ge,S[3]=zt,X.clearBufferuiv(X.COLOR,0,S)):(I[0]=$t,I[1]=re,I[2]=ge,I[3]=zt,X.clearBufferiv(X.COLOR,0,I))}else tt|=X.COLOR_BUFFER_BIT}q&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),H.dispose(),Ut.dispose(),dt.dispose(),se.dispose(),Jt.dispose(),B.dispose(),St.dispose(),nt.dispose(),It.dispose(),Zt.dispose(),xt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",On),bt.removeEventListener("sessionend",Tr),bn.stop()};function jt(R){R.preventDefault(),qr("WebGLRenderer: Context Lost."),C=!0}function ce(){qr("WebGLRenderer: Context Restored."),C=!1;let R=Ge.autoReset,q=Nt.enabled,lt=Nt.autoUpdate,tt=Nt.needsUpdate,rt=Nt.type;he(),Ge.autoReset=R,Nt.enabled=q,Nt.autoUpdate=lt,Nt.needsUpdate=tt,Nt.type=rt}function Bt(R){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ce(R){let q=R.target;q.removeEventListener("dispose",Ce),je(q)}function je(R){Pn(R),Jt.remove(R)}function Pn(R){let q=Jt.get(R).programs;q!==void 0&&(q.forEach(function(lt){xt.releaseProgram(lt)}),R.isShaderMaterial&&xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,lt,tt,rt,Ft){q===null&&(q=te);let Yt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Dt=Xl(R,q,lt,tt,rt);Ot.setMaterial(tt,Yt);let zt=lt.index,$t=1;if(tt.wireframe===!0){if(zt=nt.getWireframeAttribute(lt),zt===void 0)return;$t=2}let re=lt.drawRange,ge=lt.attributes.position,Xt=re.start*$t,fe=(re.start+re.count)*$t;Ft!==null&&(Xt=Math.max(Xt,Ft.start*$t),fe=Math.min(fe,(Ft.start+Ft.count)*$t)),zt!==null?(Xt=Math.max(Xt,0),fe=Math.min(fe,zt.count)):ge!=null&&(Xt=Math.max(Xt,0),fe=Math.min(fe,ge.count));let Me=fe-Xt;if(Me<0||Me===1/0)return;It.setup(rt,tt,Dt,lt,zt);let Fe,Ie=ct;if(zt!==null&&(Fe=A.get(zt),Ie=Rt,Ie.setIndex(Fe)),rt.isMesh)tt.wireframe===!0?(Ot.setLineWidth(tt.wireframeLinewidth*Cn()),Ie.setMode(X.LINES)):Ie.setMode(X.TRIANGLES);else if(rt.isLine){let on=tt.linewidth;on===void 0&&(on=1),Ot.setLineWidth(on*Cn()),rt.isLineSegments?Ie.setMode(X.LINES):rt.isLineLoop?Ie.setMode(X.LINE_LOOP):Ie.setMode(X.LINE_STRIP)}else rt.isPoints?Ie.setMode(X.POINTS):rt.isSprite&&Ie.setMode(X.TRIANGLES);if(rt.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Ie.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let on=rt._multiDrawStarts,kt=rt._multiDrawCounts,dn=rt._multiDrawCount,Se=zt?A.get(zt).bytesPerElement:1,Ei=Jt.get(tt).currentProgram.getUniforms();for(let de=0;de<dn;de++)Ei.setValue(X,"_gl_DrawID",de),Ie.render(on[de]/Se,kt[de])}else if(rt.isInstancedMesh)Ie.renderInstances(Xt,Me,rt.count);else if(lt.isInstancedBufferGeometry){let on=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,kt=Math.min(lt.instanceCount,on);Ie.renderInstances(Xt,Me,kt)}else Ie.render(Xt,Me)};function Ki(R,q,lt,tt){F!==null&&R.isNodeMaterial&&F.setObject(tt,R),nn===!0&&mt.setState(R,lt,!1),R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,ue(R,q,tt),R.side=xs,R.needsUpdate=!0,ue(R,q,tt),R.side=mn):ue(R,q,tt)}this.compile=function(R,q,lt=null){lt===null&&(lt=R),F!==null&&F.renderStart(R,q,lt),N=dt.get(lt),N.init(q),d.push(N),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),R!==lt&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),N.setupLights(),F!==null&&F.updateLights(N.state.lightsArray),yn=this.localClippingEnabled,nn=mt.init(this.clippingPlanes,yn),nn===!0&&mt.setGlobalState(this.clippingPlanes,q),F!==null&&Nt.render(N.state.shadowsArray,lt,q);let tt=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ft=rt.material;if(Ft)if(Array.isArray(Ft))for(let Yt=0;Yt<Ft.length;Yt++){let Dt=Ft[Yt];Ki(Dt,lt,q,rt),tt.add(Dt)}else Ki(Ft,lt,q,rt),tt.add(Ft)}),N=d.pop(),F!==null&&F.renderEnd(),tt},this.compileAsync=function(R,q,lt=null){let tt=this.compile(R,q,lt);return new Promise(rt=>{function Ft(){if(tt.forEach(function(Yt){let zt=Jt.get(Yt).currentProgram;(zt===void 0||zt.isReady())&&tt.delete(Yt)}),tt.size===0){rt(R);return}setTimeout(Ft,10)}Ve.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ni=null;function Ar(R){ni&&ni(R)}function On(){bn.stop()}function Tr(){bn.start()}let bn=new If;bn.setAnimationLoop(Ar),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(R){ni=R,bt.setAnimationLoop(R),R===null?bn.stop():bn.start()},bt.addEventListener("sessionstart",On),bt.addEventListener("sessionend",Tr),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(R,q);let lt=bt.enabled===!0&&bt.isPresenting===!0,tt=w!==null&&(at===null||lt)&&w.begin(E,at);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(q),q=bt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,q,at),N=dt.get(R,d.length),N.init(q),N.state.textureUnits=se.getTextureUnits(),d.push(N),He.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?fn.setFromArrayCamera(q):xe.setFromProjectionMatrix(He,Jn,q.reversedDepth),yn=this.localClippingEnabled,nn=mt.init(this.clippingPlanes,yn),P=Ut.get(R,m.length),P.init(),m.push(P),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Yt=E.xr.getDepthSensingMesh();Yt!==null&&Er(Yt,q,-1/0,E.sortObjects)}Er(R,q,0,E.sortObjects),P.finish(),F!==null&&F.updateLights(N.state.lightsArray),E.sortObjects===!0&&P.sort(Ht,ie),an=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,an&&H.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),nn===!0&&mt.beginShadows();let rt=N.state.shadowsArray;if(Nt.render(rt,R,q),nn===!0&&mt.endShadows(),(tt&&w.hasRenderPass())===!1){let Yt=P.opaque,Dt=P.transmissive;if(N.setupLights(),q.isArrayCamera){let zt=q.cameras;if(Dt.length>0)for(let $t=0,re=zt.length;$t<re;$t++){let ge=zt[$t];Zi(Yt,Dt,R,ge)}an&&H.render(R);for(let $t=0,re=zt.length;$t<re;$t++){let ge=zt[$t];In(P,R,ge,ge.viewport)}}else Dt.length>0&&Zi(Yt,Dt,R,q),an&&H.render(R),In(P,R,q)}at!==null&&Q===0&&(se.updateMultisampleRenderTarget(at),se.updateRenderTargetMipmap(at)),tt&&w.end(E),R.isScene===!0&&R.onAfterRender(E,R,q),It.resetDefaultState(),Z=-1,j=null,d.pop(),d.length>0?(N=d[d.length-1],se.setTextureUnits(N.state.textureUnits),nn===!0&&mt.setGlobalState(E.clippingPlanes,N.state.camera)):N=null,m.pop(),m.length>0?P=m[m.length-1]:P=null,F!==null&&F.renderEnd()};function Er(R,q,lt,tt){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)N.pushLight(R),R.castShadow&&N.pushShadow(R);else if(R.isSprite){let Yt=q.isArrayCamera?fn:xe;if(!R.frustumCulled||R.intersectsFrustum(Yt)){tt&&rn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(He);let Dt=St.update(R),zt=R.material;zt.visible&&P.push(R,Dt,zt,lt,rn.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let Yt=q.isArrayCamera?fn:xe;if(!R.frustumCulled||R.intersectsFrustum(Yt)){let Dt=St.update(R),zt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),rn.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),rn.copy(Dt.boundingSphere.center)),rn.applyMatrix4(R.matrixWorld).applyMatrix4(He)),Array.isArray(zt)){let $t=Dt.groups;for(let re=0,ge=$t.length;re<ge;re++){let Xt=$t[re],fe=zt[Xt.materialIndex];fe&&fe.visible&&P.push(R,Dt,fe,lt,rn.z,Xt,q)}}else zt.visible&&P.push(R,Dt,zt,lt,rn.z,null,q)}}}let Ft=R.children;for(let Yt=0,Dt=Ft.length;Yt<Dt;Yt++)Er(Ft[Yt],q,lt,tt)}function In(R,q,lt,tt){let{opaque:rt,transmissive:Ft,transparent:Yt}=R;N.setupLightsView(lt),nn===!0&&mt.setGlobalState(E.clippingPlanes,lt),tt&&Ot.viewport(ot.copy(tt)),rt.length>0&&Bn(rt,q,lt),Ft.length>0&&Bn(Ft,q,lt),Yt.length>0&&Bn(Yt,q,lt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Zi(R,q,lt,tt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[tt.id]===void 0){let Xt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[tt.id]=new Sn(1,1,{generateMipmaps:!0,type:Xt?ui:un,minFilter:jn,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Ft=N.state.transmissionRenderTarget[tt.id],Yt=tt.viewport||ot;Ft.setSize(Yt.z*E.transmissionResolutionScale,Yt.w*E.transmissionResolutionScale);let Dt=E.getRenderTarget(),zt=E.getActiveCubeFace(),$t=E.getActiveMipmapLevel();E.setRenderTarget(Ft),E.getClearColor(st),pt=E.getClearAlpha(),pt<1&&E.setClearColor(16777215,.5),E.clear(),an&&H.render(lt);let re=E.toneMapping;E.toneMapping=bi;let ge=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),N.setupLightsView(tt),nn===!0&&mt.setGlobalState(E.clippingPlanes,tt),Bn(R,lt,tt),se.updateMultisampleRenderTarget(Ft),se.updateRenderTargetMipmap(Ft),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let fe=0,Me=q.length;fe<Me;fe++){let Fe=q[fe],{object:Ie,geometry:on,material:kt,group:dn}=Fe;if(kt.side===mn&&Ie.layers.test(tt.layers)){let Se=kt.side;kt.side=Dn,kt.needsUpdate=!0,Rr(Ie,lt,tt,on,kt,dn),kt.side=Se,kt.needsUpdate=!0,Xt=!0}}Xt===!0&&(se.updateMultisampleRenderTarget(Ft),se.updateRenderTargetMipmap(Ft))}E.setRenderTarget(Dt,zt,$t),E.setClearColor(st,pt),ge!==void 0&&(tt.viewport=ge),E.toneMapping=re}function Bn(R,q,lt){let tt=q.isScene===!0?q.overrideMaterial:null;for(let rt=0,Ft=R.length;rt<Ft;rt++){let Yt=R[rt],{object:Dt,geometry:zt,group:$t}=Yt,re=Yt.material;re.allowOverride===!0&&tt!==null&&(re=tt),Dt.layers.test(lt.layers)&&Rr(Dt,q,lt,zt,re,$t)}}function Rr(R,q,lt,tt,rt,Ft){F!==null&&rt.isNodeMaterial&&F.setObject(R,rt),R.onBeforeRender(E,q,lt,tt,rt,Ft),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(E,q,lt,tt,R,Ft),rt.transparent===!0&&rt.side===mn&&rt.forceSinglePass===!1?(rt.side=Dn,rt.needsUpdate=!0,E.renderBufferDirect(lt,q,tt,rt,R,Ft),rt.side=xs,rt.needsUpdate=!0,E.renderBufferDirect(lt,q,tt,rt,R,Ft),rt.side=mn):E.renderBufferDirect(lt,q,tt,rt,R,Ft),R.onAfterRender(E,q,lt,tt,rt,Ft)}function Cr(R){let q=0;for(let lt of R)lt.texture!==null&&q++;return q}function ue(R,q,lt){q.isScene!==!0&&(q=te);let tt=Jt.get(R),rt=N.state.lights,Ft=N.state.shadowsArray,Yt=rt.state.version,Dt=xt.getParameters(R,rt.state,Ft,q,lt,N.state.lightProbeGridArray),zt=xt.getProgramCacheKey(Dt),$t=tt.programs;tt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let re=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;tt.envMap=B.get(R.envMap||tt.environment,re),tt.envMapRotation=tt.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",Ce),$t=new Map,tt.programs=$t,tt.programVariants=new Map);let ge=$t.get(zt);if(ge!==void 0){if(tt.currentProgram===ge&&tt.lightsStateVersion===Yt)return bs(R,Dt),ge}else Dt.uniforms=xt.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,lt,Dt),R.onBeforeCompile(Dt,E),ge=xt.acquireProgram(Dt,zt),$t.set(zt,ge),tt.uniforms=Dt.uniforms;let Xt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=mt.uniform),bs(R,Dt),tt.needsLights=ba(R),tt.lightsStateVersion=Yt,tt.needsLights&&(Xt.ambientLightColor.value=rt.state.ambient,Xt.lightProbe.value=rt.state.probe,Xt.sunLights.value=rt.state.sun,Xt.sunLightShadows.value=rt.state.sunShadow,Xt.directionalLights.value=rt.state.directional,Xt.directionalLightShadows.value=rt.state.directionalShadow,Xt.spotLights.value=rt.state.spot,Xt.spotLightShadows.value=rt.state.spotShadow,Xt.rectAreaLights.value=rt.state.rectArea,Xt.ltc_1.value=rt.state.rectAreaLTC1,Xt.ltc_2.value=rt.state.rectAreaLTC2,Xt.pointLights.value=rt.state.point,Xt.pointLightShadows.value=rt.state.pointShadow,Xt.hemisphereLights.value=rt.state.hemi,Xt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Xt.sunShadowCascade.value=rt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=rt.state.spotLightMatrix,Xt.spotLightMap.value=rt.state.spotLightMap,Xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),tt.numLightProbeGrids=Cr(N.state.lightProbeGridArray),tt.currentProgram=ge,tt.uniformsList=null,ge}function pi(R,q,lt,tt,rt){let Ft=Jt.get(R),Yt=Ft.currentProgram.id+","+tt+","+rt,Dt=Ft.programVariants.get(Yt);return Dt===void 0?(Dt=ue(R,q,lt),Ft.programVariants.set(Yt,Dt)):(Ft.currentProgram=Dt,Ft.uniformsList=null,Ft.outputColorSpace=tt,Ft.toneMapping=rt),Dt}function Pr(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function bs(R,q){let lt=Jt.get(R);lt.outputColorSpace=q.outputColorSpace,lt.batching=q.batching,lt.batchingColor=q.batchingColor,lt.instancing=q.instancing,lt.instancingColor=q.instancingColor,lt.instancingMorph=q.instancingMorph,lt.skinning=q.skinning,lt.morphTargets=q.morphTargets,lt.morphNormals=q.morphNormals,lt.morphColors=q.morphColors,lt.morphTargetsCount=q.morphTargetsCount,lt.numClippingPlanes=q.numClippingPlanes,lt.numIntersection=q.numClipIntersection,lt.vertexAlphas=q.vertexAlphas,lt.vertexTangents=q.vertexTangents,lt.toneMapping=q.toneMapping}function Xl(R,q,lt,tt,rt){q.isScene!==!0&&(q=te),se.resetTextureUnits();let Ft=q.fog,Yt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Dt=at===null?E.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:we.workingColorSpace,zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,$t=B.get(tt.envMap||Yt,zt),re=tt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ge=!!lt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!lt.morphAttributes.position,fe=!!lt.morphAttributes.normal,Me=!!lt.morphAttributes.color,Fe=bi;tt.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Fe=E.toneMapping);let Ie=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,on=Ie!==void 0?Ie.length:0,kt=Jt.get(tt),dn=N.state.lights;if(nn===!0&&(yn===!0||R!==j)){let qe=R===j&&tt.id===Z;mt.setState(tt,R,qe)}let Se=!1,Ei=!1;tt.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==dn.state.version||rt.isBatchedMesh&&kt.batching===!1||!rt.isBatchedMesh&&kt.batching===!0||rt.isBatchedMesh&&kt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&kt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&kt.instancing===!1||!rt.isInstancedMesh&&kt.instancing===!0||rt.isSkinnedMesh&&kt.skinning===!1||!rt.isSkinnedMesh&&kt.skinning===!0||rt.isInstancedMesh&&kt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&kt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&kt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&kt.instancingMorph===!1&&rt.morphTexture!==null||kt.envMap!==$t||tt.fog===!0&&kt.fog!==Ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==mt.numPlanes||kt.numIntersection!==mt.numIntersection)||kt.vertexAlphas!==re||kt.vertexTangents!==ge||kt.morphTargets!==Xt||kt.morphNormals!==fe||kt.morphColors!==Me||kt.morphTargetsCount!==on||kt.numLightProbeGrids!==Cr(N.state.lightProbeGridArray)?Se=!0:(kt.outputColorSpace!==Dt||kt.toneMapping!==Fe)&&(Ei=!0):(Se=!0,kt.__version=tt.version);let de=kt.currentProgram;(Se===!0||Ei===!0)&&(de=Ei===!0?pi(tt,q,rt,Dt,Fe):ue(tt,q,rt),F&&tt.isNodeMaterial&&F.onUpdateProgram(tt,de,kt));let Ri=!1,Mn=!1,mi=!1,Te=de.getUniforms(),ln=kt.uniforms;if(Ot.useProgram(de.program)&&(Ri=!0,Mn=!0,mi=!0),tt.id!==Z&&(Z=tt.id,Mn=!0),Ri||j!==R){Ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(X,"projectionMatrix",R.projectionMatrix),Te.setValue(X,"viewMatrix",R.matrixWorldInverse);let cn=Te.map.cameraPosition;cn!==void 0&&cn.setValue(X,Vn.setFromMatrixPosition(R.matrixWorld)),Ue.logarithmicDepthBuffer&&Te.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Te.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,Mn=!0,mi=!0)}if(kt.needsLights&&(dn.state.sunShadowMap.length>0&&Te.setValue(X,"sunShadowMap",dn.state.sunShadowMap,se),dn.state.directionalShadowMap.length>0&&Te.setValue(X,"directionalShadowMap",dn.state.directionalShadowMap,se),dn.state.spotShadowMap.length>0&&Te.setValue(X,"spotShadowMap",dn.state.spotShadowMap,se),dn.state.pointShadowMap.length>0&&Te.setValue(X,"pointShadowMap",dn.state.pointShadowMap,se)),rt.isSkinnedMesh){Te.setOptional(X,rt,"bindMatrix"),Te.setOptional(X,rt,"bindMatrixInverse");let qe=rt.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Te.setValue(X,"boneTexture",qe.boneTexture,se))}rt.isBatchedMesh&&(Te.setOptional(X,rt,"batchingTexture"),Te.setValue(X,"batchingTexture",rt._matricesTexture,se),Te.setOptional(X,rt,"batchingIdTexture"),Te.setValue(X,"batchingIdTexture",rt._indirectTexture,se),Te.setOptional(X,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Te.setValue(X,"batchingColorTexture",rt._colorsTexture,se));let Xe=lt.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&gt.update(rt,lt,de),(Mn||kt.receiveShadow!==rt.receiveShadow)&&(kt.receiveShadow=rt.receiveShadow,Te.setValue(X,"receiveShadow",rt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(ln.envMapIntensity.value=q.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Fv()),Mn){if(Te.setValue(X,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&$i(ln,mi),Ft&&tt.fog===!0&&Et.refreshFogUniforms(ln,Ft),Et.refreshMaterialUniforms(ln,tt,ut,Lt,N.state.transmissionRenderTarget[R.id]),kt.needsLights&&kt.numLightProbeGrids>0){let qe=L,cn=0;for(let Gn of N.state.lightProbeGridArray)Gn.texture!==null&&(qe.textures[cn]=Gn.texture,qe.min[cn]=Gn.boundingBox.min,qe.max[cn]=Gn.boundingBox.max,qe.resolution[cn]=Gn.resolution,cn++);for(let Gn in qe)qe[Gn].length=cn;ln.probesSH.value=qe.textures,ln.probesMin.value=qe.min,ln.probesMax.value=qe.max,ln.probesResolution.value=qe.resolution}br.upload(X,Pr(kt),ln,se)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(br.upload(X,Pr(kt),ln,se),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Te.setValue(X,"center",rt.center),Te.setValue(X,"modelViewMatrix",rt.modelViewMatrix),Te.setValue(X,"normalMatrix",rt.normalMatrix),Te.setValue(X,"modelMatrix",rt.matrixWorld),tt.uniformsGroups!==void 0){let qe=tt.uniformsGroups;for(let cn=0,Gn=qe.length;cn<Gn;cn++){let wa=qe[cn];Zt.update(wa,de),Zt.bind(wa,de)}}return de}function $i(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function ba(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(R,q,lt){let tt=Jt.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Jt.get(R.texture).__webglTexture=q,Jt.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:lt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let lt=Jt.get(R);lt.__webglFramebuffer=q,lt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,lt=0){at=R,$=q,Q=lt;let tt=null,rt=!1,Ft=!1;if(R){let Dt=Jt.get(R);if(Dt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(X.FRAMEBUFFER,Dt.__webglFramebuffer),ot.copy(R.viewport),J.copy(R.scissor),ft=R.scissorTest,Ot.viewport(ot),Ot.scissor(J),Ot.setScissorTest(ft),Z=-1;return}else if(Dt.__webglFramebuffer===void 0)se.setupRenderTarget(R);else if(Dt.__hasExternalTextures)se.rebindTextures(R,Jt.get(R.texture).__webglTexture,Jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let re=R.depthTexture;if(Dt.__boundDepthTexture!==re){if(re!==null&&Jt.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(R)}}let zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ft=!0);let $t=Jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[q])?tt=$t[q][lt]:tt=$t[q],rt=!0):R.samples>0&&se.useMultisampledRTT(R)===!1?tt=Jt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?tt=$t[lt]:tt=$t,ot.copy(R.viewport),J.copy(R.scissor),ft=R.scissorTest}else ot.copy(Wt).multiplyScalar(ut).floor(),J.copy(me).multiplyScalar(ut).floor(),ft=De;if(lt!==0&&(tt=O),Ot.bindFramebuffer(X.FRAMEBUFFER,tt)&&Ot.drawBuffers(R,tt),Ot.viewport(ot),Ot.scissor(J),Ot.setScissorTest(ft),rt){let Dt=Jt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Dt.__webglTexture,lt)}else if(Ft){let Dt=q;for(let zt=0;zt<R.textures.length;zt++){let $t=Jt.get(R.textures[zt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+zt,$t.__webglTexture,lt,Dt)}}else if(R!==null&&lt!==0){let Dt=Jt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Dt.__webglTexture,lt)}Z=-1};function Ji(R){let q=Jt.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=Ue.textureFormatReadable(R.format),q.__typeReadable=Ue.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,lt,tt,rt,Ft,Yt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt],Array.isArray(zt)&&(zt=zt[0])),zt){Ot.bindFramebuffer(X.FRAMEBUFFER,zt);try{let $t=R.textures[Dt],re=$t.format,ge=$t.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);let Xt=Ji($t);if(Xt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-tt&&lt>=0&&lt<=R.height-rt&&X.readPixels(q,lt,tt,rt,At.convert(re),At.convert(ge),Ft)}finally{let $t=at!==null?Jt.get(at).__webglFramebuffer:null;Ot.bindFramebuffer(X.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,q,lt,tt,rt,Ft,Yt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt],Array.isArray(zt)&&(zt=zt[0])),zt)if(q>=0&&q<=R.width-tt&&lt>=0&&lt<=R.height-rt){Ot.bindFramebuffer(X.FRAMEBUFFER,zt);let $t=R.textures[Dt],re=$t.format,ge=$t.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);let Xt=Ji($t);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,fe),X.bufferData(X.PIXEL_PACK_BUFFER,Ft.byteLength,X.STREAM_READ),X.readPixels(q,lt,tt,rt,At.convert(re),At.convert(ge),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Me=at!==null?Jt.get(at).__webglFramebuffer:null;Ot.bindFramebuffer(X.FRAMEBUFFER,Me);let Fe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await tf(X,Fe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,fe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ft),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(fe),X.deleteSync(Fe),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,lt=0){let tt=Math.pow(2,-lt),rt=Math.floor(R.image.width*tt),Ft=Math.floor(R.image.height*tt),Yt=q!==null?q.x:0,Dt=q!==null?q.y:0;se.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,lt,0,0,Yt,Dt,rt,Ft),Ot.unbindTexture()},this.copyTextureToTexture=function(R,q,lt=null,tt=null,rt=0,Ft=0){let Yt,Dt,zt,$t,re,ge,Xt,fe,Me,Fe=R.isCompressedTexture?R.mipmaps[Ft]:R.image;if(lt!==null)Yt=lt.max.x-lt.min.x,Dt=lt.max.y-lt.min.y,zt=lt.isBox3?lt.max.z-lt.min.z:1,$t=lt.min.x,re=lt.min.y,ge=lt.isBox3?lt.min.z:0;else{let Te=Math.pow(2,-rt);Yt=Math.floor(Fe.width*Te),Dt=Math.floor(Fe.height*Te),R.isDataArrayTexture?zt=Fe.depth:R.isData3DTexture?zt=Math.floor(Fe.depth*Te):zt=1,$t=0,re=0,ge=0}tt!==null?(Xt=tt.x,fe=tt.y,Me=tt.z):(Xt=0,fe=0,Me=0);let Ie=At.convert(q.format),on=At.convert(q.type),kt;q.isData3DTexture?(se.setTexture3D(q,0),kt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),kt=X.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),kt=X.TEXTURE_2D),Ot.activeTexture(X.TEXTURE0),Ot.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Ot.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ot.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let dn=Ot.getParameter(X.UNPACK_ROW_LENGTH),Se=Ot.getParameter(X.UNPACK_IMAGE_HEIGHT),Ei=Ot.getParameter(X.UNPACK_SKIP_PIXELS),de=Ot.getParameter(X.UNPACK_SKIP_ROWS),Ri=Ot.getParameter(X.UNPACK_SKIP_IMAGES);Ot.pixelStorei(X.UNPACK_ROW_LENGTH,Fe.width),Ot.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Fe.height),Ot.pixelStorei(X.UNPACK_SKIP_PIXELS,$t),Ot.pixelStorei(X.UNPACK_SKIP_ROWS,re),Ot.pixelStorei(X.UNPACK_SKIP_IMAGES,ge);let Mn=R.isDataArrayTexture||R.isData3DTexture,mi=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Te=Jt.get(R),ln=Jt.get(q),Xe=Jt.get(Te.__renderTarget),qe=Jt.get(ln.__renderTarget);Ot.bindFramebuffer(X.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Ot.bindFramebuffer(X.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let cn=0;cn<zt;cn++)Mn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,rt,ge+cn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Jt.get(q).__webglTexture,Ft,Me+cn)),X.blitFramebuffer($t,re,$t+Yt,re+Dt,Xt,fe,Xt+Yt,fe+Dt,X.DEPTH_BUFFER_BIT,X.NEAREST);Ot.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||Jt.has(R)){let Te=Jt.get(R),ln=Jt.get(q);Ot.bindFramebuffer(X.READ_FRAMEBUFFER,U),Ot.bindFramebuffer(X.DRAW_FRAMEBUFFER,V);for(let Xe=0;Xe<zt;Xe++)Mn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Te.__webglTexture,rt,ge+Xe):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Te.__webglTexture,rt),mi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ln.__webglTexture,Ft,Me+Xe):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ln.__webglTexture,Ft),rt!==0?X.blitFramebuffer($t,re,$t+Yt,re+Dt,Xt,fe,Xt+Yt,fe+Dt,X.COLOR_BUFFER_BIT,X.NEAREST):mi?X.copyTexSubImage3D(kt,Ft,Xt,fe,Me+Xe,$t,re,Yt,Dt):X.copyTexSubImage2D(kt,Ft,Xt,fe,$t,re,Yt,Dt);Ot.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else mi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(kt,Ft,Xt,fe,Me,Yt,Dt,zt,Ie,on,Fe.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(kt,Ft,Xt,fe,Me,Yt,Dt,zt,Ie,Fe.data):X.texSubImage3D(kt,Ft,Xt,fe,Me,Yt,Dt,zt,Ie,on,Fe):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ft,Xt,fe,Yt,Dt,Ie,on,Fe.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ft,Xt,fe,Fe.width,Fe.height,Ie,Fe.data):X.texSubImage2D(X.TEXTURE_2D,Ft,Xt,fe,Yt,Dt,Ie,on,Fe);Ot.pixelStorei(X.UNPACK_ROW_LENGTH,dn),Ot.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Se),Ot.pixelStorei(X.UNPACK_SKIP_PIXELS,Ei),Ot.pixelStorei(X.UNPACK_SKIP_ROWS,de),Ot.pixelStorei(X.UNPACK_SKIP_IMAGES,Ri),Ft===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(kt),Ot.unbindTexture()},this.initRenderTarget=function(R){Jt.get(R).__webglFramebuffer===void 0&&se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?se.setTextureCube(R,0):R.isData3DTexture?se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?se.setTexture2DArray(R,0):se.setTexture2D(R,0),Ot.unbindTexture()},this.resetState=function(){$=0,Q=0,at=null,Ot.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Qe=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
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
vec3 out3(vec3 c){c=max(c,0.)*.60;float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.05),0.);c=c*(1.72*c+.075)/(c*(1.52*c+.50)+.095);return pow(clamp(c,0.,1.),vec3(.4545));}
vec3 haze(vec3 c,vec3 p){float d=length(p-uEye),f=smoothstep(uFog.x,uFog.y,d);return mix(c,uHaze,f*f*.96);}
/* the realm of the player in the game by the clock: s = distance to its border, above zero inside (realm.js). Outside, mist lies on the land; the border is a bright line with a glow */
uniform sampler2D uRealT;uniform float uReal,uRealK,uRealG;
float realm(vec2 p){vec2 u=vec2((p.x+190.)/390.,(205.-p.y)/377.);if(min(u.x,u.y)<0.||max(u.x,u.y)>1.)return -14.;vec2 r=texture(uRealT,u).rg;r=(r-.5)*28.;return uRealK>=1.?r.y:max(r.x-uRealK*18.*uRealG,r.y-(1.-uRealK)*18.);}
vec3 veil(vec3 c,vec2 p,float k){if(uReal<=0.)return c;float s=realm(p),m=smoothstep(.6,-3.4,s)*uReal*k;if(m<=0.)return c;
 float n=.5+.26*sin(p.x*.17+uT*.06+1.7*sin(p.y*.13))+.24*sin(p.y*.21-uT*.05+1.9*sin(p.x*.09+uT*.03));return mix(c,mix(mix(vec3(dot(c,vec3(.3,.55,.15))),c,.35)*.70,mix(uHaze*.55,uHaze*.96,n),.26+.36*n),m);}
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
`,Ol=`#define TOWNS
${Qe}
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
 vP=p+vec3(sw.xy,iP.z+lf.x);vN=n;
#ifdef FLOATS
 vP.z+=.035*sin(uT*1.3+iP.x*.9+iP.y*.6);
#endif
 vec3 c0=texelFetch(uPal,ivec2(int(aC+.5),0),0).rgb,a=iA.rgb*iA.rgb,b=iB.rgb*iB.rgb;int k=int(aK+.5);
 vC=k==9||k==11||k==12||k==19?a:k==10||k==7&&iB.r+iB.g+iB.b<2.9?b:c0;if(leaf>.5)vC*=.82+.42*iA.w;if(metal>0)vC=a;
 vK=aK;vS=mix(.30,1.,aS*aS);vU=aU*.5;vL=uLight[tb];vH=iA.w;
 gl_Position=uVP*vec4(vP,1.);if(g<.002)gl_Position=vec4(2.,2.,2.,1.);
}`,Gf=`${Qe}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH,vG,vM;out vec4 o;
float bar(float x,float w,float px){return smoothstep(w+px,w-px,abs(x));}
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP),C=vC,E=vec3(0.);float gl=0.,ao=vS;int k=int(vK+.5);
 if(vM>2.5){o=vec4(out3(haze(C,vP)),1.);return;}                              /* the dark line around a figure */
 if(vM>.5){                                                                 /* metal: it shows the sky, the ground and the sun */
  vec3 R=reflect(-V,N),env=mix(uGndC*1.2,uSkyC*1.5,smoothstep(-.45,.60,R.z))+uSunC*(.70*pow(max(dot(R,uSun),0.),4.)+2.2*pow(max(dot(R,uSun),0.),46.));float w=pow(1.-max(dot(N,V),0.),4.);
  vec3 c=mix(C,vec3(1.),w*.45)*env*mix(.55,1.,ao)+C*uSunC*max(dot(N,uSun),0.)*.62+C*vec3(1.,.80,.50)*uMix*(.30+.35*max(-N.y,0.));c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);return;}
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
  float on=step(r,.20+.32*vL)*vL,r2=fract(r*7.3);vec3 warm=mix(vec3(1.,.46,.13),vec3(1.,.74,.40),r2);if(k==4||k==3||k==12)warm=mix(warm,vec3(.70,.84,1.),r2>.62?.75:.12);
  E=warm*m*mix(.34*vL,on*(.50+1.05*fract(r*13.7)),fine)*uMix*1.35;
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
}`,Hf=`${Qe}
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
}`,Wf=`${Qe}
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC;out float vL,vG;
void main(){
 vec4 q=vec4(uL.xyz+position*uL.w,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,Sh=`${Qe}
in vec3 vP,vN,vC;in float vL,vG;out vec4 o;
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP);float sh=shade(vP,N)*cloudy(vP),g=vG*vG;
 vec3 L=mix(uGndC,uSkyC,N.z*.5+.5)*1.12+uSunC*(.16+.84*max(dot(N,uSun),0.)*mix(.35,1.,sh))+vec3(1.,.66,.36)*uMix*(.16+.45*vL)*(.6+.4*N.z);
 float r=pow(1.-max(dot(N,V),0.),3.);vec3 c=vC*L+uSkyC*r*.20*(1.-uMix*.5)+uSunC*pow(max(dot(normalize(uSun+V),N),0.),mix(10.,140.,g))*(.03+.40*g)*sh;
 c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);
}`,Xf=Sh,bh="precision highp float;out vec4 o;void main(){o=vec4(1.);}",_a=`${Qe}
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
 gl_Position=uVP*vec4(vP,1.);}`,wh=`${Qe}
in vec3 vP,vN;in float vS;out vec4 o;uniform sampler2D uMask,uBase,uTile,uCrown,uCoast,uSelT,uAreaT;uniform vec4 uBox;uniform float uSel,uFar,uLev[13],uPaint;uniform int uHov;
#if !defined(WALL)&&!defined(QUIET)
flat in vec4 vTn;
#endif
/* what grows on a strip of land */
vec3 crop(float h){return h<.24?vec3(.120,.262,.066):h<.44?vec3(.198,.315,.088):h<.62?vec3(.076,.192,.050):h<.77?vec3(.560,.415,.150):h<.83?vec3(.640,.490,.085):h<.93?vec3(.310,.190,.095):vec3(.440,.400,.190);}
/* the land between two hedges is cut into strips. t: which piece of land, how far its hedge is; w0: how wide the strips are */
vec3 strips(vec2 q,vec4 t,float w0,float px){
 float id=floor(t.r*97.),a=id*1.71,w=w0*(.65+.85*fract(id*.373));vec2 d=vec2(cos(a),sin(a));float s=dot(q,d)/w,n=floor(s),f=fract(s),h=fract(sin(n*12.9898+id*7.233)*43758.5453),k=smoothstep(.75,.25,px/w);
 vec3 c=mix(mix(crop(fract(h+.31)),crop(h),.5),crop(h),k);float e=min(f,1.-f)*w,l=max(.018,px*.55);c=mix(c,vec3(.115,.235,.050),smoothstep(l*1.7,l*.5,e)*.62*k);
 return c*(1.+.11*sin(dot(q,vec2(-d.y,d.x)*.0+d)*26.)*smoothstep(.075,.02,px));}
void main(){
 vec2 uv=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);uv.y=1.-uv.y;vec3 N=normalize(vN);float px=length(fwidth(vP.xy)),ao=clamp(vS,0.,1.2),dim=1.;vec3 C;vec2 g0=vP.xy;
#ifdef WALL
 float z=vP.z;C=mix(vec3(.50,.36,.20),vec3(.74,.60,.38),hash(floor(vec2(vP.x+vP.y,z*13.)*vec2(2.,1.)))*.35+.3);C=mix(C,vec3(.24,.36,.10),smoothstep(.52,.60,z)*.85);C*=mix(.45,1.,smoothstep(-.1,.45,z));
 #ifdef QUIET
 C=mix(vec3(dot(C,vec3(.33))),vec3(.42,.43,.40),.75);
 #endif
#else
 #ifdef QUIET
 vec4 t=texture(uTile,vP.xy/47.),B=texture(uTile,vP.yx/290.+.3);vec4 cr=texture(uCrown,vP.xy/21.);float w=smoothstep(.50,.56,B.b+(t.b-.5)*.42+(cr.r-.5)*.10);C=mix(vec3(.245,.275,.180)*(.88+.24*t.b),vec3(.105,.160,.098)*(.55+.70*cr.r),w*.9);N=normalize(N+vec3((B.b-.5)*1.2+(cr.g-.5)*.9*w,(t.b-.5)*.35+(cr.b-.5)*.9*w,0.));C*=mix(1.,.42,uMix);
 #else
 float fr=smoothstep(.17,.28,px);                                          /* from afar everything is drawn with a coarser grain */
 float ml=log2(max(px*2.6,1.)),tree=textureLod(uMask,vec2(uv.x,uv.y*.5),ml).r,crops=0.,land=texture(uCoast,uv).r;vec3 b=texture(uBase,uv).rgb;b*=b;
 /* the crowns of the trees: always some points wide, so that woods look like woods from every distance */
 float lv=clamp(log2(px/.05),0.,2.3),l0=floor(lv),lk=smoothstep(.35,.75,lv-l0),cs=exp2(l0);vec2 gX=dFdx(g0),gY=dFdy(g0);
 /* two sets of fields, a fine one for near and a coarse one for afar; only what is seen is read. The number of a piece of land is never mixed with that of its neighbour */
 vec4 t=vec4(.5),T=t;if(fr<1.){t=textureGrad(uTile,g0/60.,gX/60.,gY/60.);t.r=texelFetch(uTile,ivec2(fract(g0/60.)*1024.),0).r;}if(fr>0.){T=textureGrad(uTile,g0/118.+.21,gX/118.,gY/118.);T.r=texelFetch(uTile,ivec2(fract(g0/118.+.21)*1024.),0).r;}
 float tb=mix(t.b,T.b,fr),nz=textureLod(uTile,g0.yx/9.7+.37,log2(max(px*63.,1.))).b-.5,big=textureLod(uTile,g0/310.+.5,log2(max(px*2.,1.))).b-.5;
 /* meadow and heath, and the lakes and the sand of the real land cover */
 float lake=smoothstep(.02,.10,b.b-b.r),sand=smoothstep(.0,.10,b.r-b.g*.86);vec3 mead=mix(vec3(.155,.265,.070),vec3(.262,.268,.105),clamp(.5+big*2.2+nz*.7,0.,1.));mead*=.90+.35*nz+.12*(tb-.5);C=mix(mix(mead,b*vec3(.80,.92,.95),lake),vec3(.80,.68,.42),sand*.8);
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
 float green=max(wood,hedge);vec3 wc=mix(vec3(.030,.098,.026),vec3(.120,.250,.040),clamp(cr.a*.85+big*.8+nz*.3,0.,1.))*(.42+.85*cr.r);C=mix(C,wc,green);
 N=normalize(vec3(N.xy*(1.+1.9*fr),N.z)+vec3(nz,tb-.5,0.)*.16*smoothstep(.5,.1,px));N=normalize(mix(N,vec3((cr.gb*2.-1.)*1.15+N.xy*.6,.85),green*.92));ao*=1.-.10*green;
 /* the beach */
 float bw=.62+.52*(land<.95?textureLod(uTile,g0/71.,log2(max(px*9.,1.))).b-.5:0.),be=smoothstep(bw+.10,bw-.06,land+nz*.05)*(1.-lake);C=mix(C,mix(vec3(.82,.70,.45),vec3(.62,.50,.30),smoothstep(bw-.10,.50,land)*.8)*(.93+.25*nz),be*(1.-.8*wood));
 #endif
#endif
 float sh=min(shade(vP,N),dim)*cloudy(vP);vec3 c=C*lit(N,ao*mix(1.,dim,.45),sh);
#ifndef QUIET
 if(uSel>0.){float s=texture(uSelT,uv).r,e=fwidth(s),in2=smoothstep(.5-e,.5+e,s);c=mix(mix(vec3(dot(c,vec3(.3,.55,.15))),c,.55)*.66,c*1.06,mix(1.-uSel,1.,in2));c=mix(c,vec3(1.,.95,.85)*mix(1.,.55,uMix),smoothstep(.10+e,.05,abs(s-.5))*uSel*.75);}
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
}`,qf=`${Qe}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(vP,1.);}`,Yf=`${Qe}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave;uniform vec4 uBoxS;uniform vec4 uFrame;
void main(){
 vec2 uv=(vP.xy-uBoxS.xy)/(uBoxS.zw-uBoxS.xy);uv.y=1.-uv.y;vec2 cu=clamp(uv,.002,.998);float k=texture(uSea,vec2(cu.x,cu.y*.5)).r,d=texture(uSea,vec2(cu.x,cu.y*.5+.5)).r;d=d*d*12.;float px=length(fwidth(vP.xy));
 vec3 V=uEye-vP;float D=length(V);V/=D;vec2 q=vP.xy;
 vec2 qr=vec2(q.x*.80-q.y*.60,q.x*.60+q.y*.80),big=vec2(textureLod(uTile,qr/190.,3.5).b,textureLod(uTile,q/210.+.37,3.5).b)-.5,qw=q+big*17.,qv=qr-big.yx*17.;      /* the pattern of the waves is bent a little, so that it never repeats; calm water and gusts */
 float gust=mix(.30,1.20,smoothstep(-.10,.10,big.y));vec3 w1=gust*.62*(texture(uWave,qw/11.+vec2(uT*.010,uT*.004)).rgb+texture(uWave,qv/17.3-vec2(uT*.007,uT*.005)).rgb-1.),w2=vec3(0.),w3=.62*(texture(uWave,qr/37.-vec2(uT*.0021,uT*.0033)).rgb+texture(uWave,q/61.7).rgb-1.);
 float calm=smoothstep(.46,.10,px);if(calm>0.)w2=gust*(textureGrad(uWave,qw.yx/4.1-vec2(uT*.017,-uT*.012),dFdx(q.yx)/4.1,dFdy(q.yx)/4.1).rgb-.5);float mid=smoothstep(1.5,.25,px),ed2=smoothstep(.02,.10,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));d=mix(12.,d,ed2);k=mix(.9,k,ed2);vec3 N=normalize(vec3((w1.xy*.55*mix(.07,1.,mid)+w2.xy*.45*calm+w3.xy*mix(.12,.22,mid))*.50,1.));
 vec3 c0=vec3(.150,.400,.420),c1=vec3(.040,.190,.270),c2=vec3(.016,.090,.165);vec3 C=k<.42?mix(c0,c1,k/.42):mix(c1,c2,(k-.42)/.58);float nn=texture(uTile,qr/173.).b-.5;C*=.94+(.5*w3.z+.16*w1.z)*mix(.35,1.,mid)+.35*nn;
 float sh=shade(vec3(vP.xy,.02),vec3(0.,0.,1.))*cloudy(vP);vec3 L=lit(vec3(0.,0.,1.),1.,sh);
 vec3 R=reflect(-V,N);R.z=abs(R.z);float F=.025+.975*pow(1.-max(dot(N,V),0.),5.);vec3 sky=mix(uHaze*1.0,uSkyC*1.05,smoothstep(0.,.75,R.z));
 vec3 c=C*L+sky*F*.9+uSunC*pow(max(dot(R,uSun),0.),mix(26.,80.,calm))*sh*mix(.010,.14+.8*max(w2.z,0.),calm)*mix(.30,.62,smoothstep(.09,.03,px));
 if(d<2.6){float n=textureLod(uTile,q/23.+vec2(uT*.002,0.),log2(max(px*27.,1.))).b,wv=fract(d*.55-uT*.055+n*.55);float foam=smoothstep(.30,.0,abs(wv-.5))*smoothstep(2.6,.5,d)*smoothstep(.0,.25,d)*(.35+.65*smoothstep(.40,.62,textureLod(uTile,q.yx/6.3,log2(max(px*95.,1.))).b))+smoothstep(.55,.10,d+(n-.5)*.35)*.55;
 c=mix(c,vec3(.93,.97,.96)*L*.80,clamp(foam,0.,1.)*.62*(1.-.35*uMix));}
 vec2 fr=max(uFrame.xy-q,q-uFrame.zw);float e=max(fr.x,fr.y),w=max(.42,px*.9);c=mix(c,vec3(1.)*mix(.95,.35,uMix),smoothstep(w,w*.6,abs(e))*.85);
 c=rim(veil(c,q,smoothstep(8.,.6,d)),q,px);
 o=vec4(out3(haze(c,vP)),1.);
}`,Kf=`#define TOWNS
${Qe}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.28,.9,uFar)/gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,Zf=`${Qe}
in vec2 vU;in vec3 vP;flat in vec4 vA;flat in float vL;out vec4 o;uniform sampler2D uTile,uCrown,uHigh;uniform vec4 uBox;uniform float uFar;
/* vU: 0 = middle of the block, 1 = middle of the street */
void main(){float px=length(fwidth(vU)),age=vA.x*255.,zone=vA.y*255.,seed=vA.z,fr=smoothstep(.035,.13,px);vec2 q=abs(vU);float m=max(q.x,q.y),e=mix(.815,.875,uFar),old=step(age,.5),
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
 C=mix(C,mix(vec3(.030,.098,.026),vec3(.120,.250,.040),clamp(cr.a*.9+(t2.b-.5)*.5,0.,1.))*(.42+.85*cr.r),leaf);N=normalize(mix(N,vec3((cr.gb*2.-1.)*1.15,.85),leaf*.92));
 float alpha=age<.5?smoothstep(1.,.55,m+(t.b-.5)*.7)*.85:1.;if(uFar>0.){vec2 u=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);alpha*=mix(1.,smoothstep(.45,.75,texture(uHigh,vec2(u.x,1.-u.y)).r),smoothstep(.1,.45,uFar));}
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=C*lit(N,.86,sh);
 vec2 l1=vec2(.93)-q;float lamp=exp(-dot(l1,l1)*16.)+.8*exp(-dot(vec2(.93-q.x,q.y),vec2(.93-q.x,q.y))*22.)+.8*exp(-dot(vec2(q.x,.93-q.y),vec2(q.x,.93-q.y))*22.);c+=C*vec3(1.,.66,.32)*lamp*uMix*vL*2.1;c=veil(c,vP.xy,1.);
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,$f=`${Qe}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,Jf=`${Qe}
in vec3 vP;in vec2 vU;flat in vec4 vA;flat in int vT;out vec4 o;uniform vec4 uTown[13];uniform vec3 uSwell[13];uniform float uFar;
void main(){float px=fwidth(vU.y),a=abs(vU.y);vec3 C;float al=1.;
 if(vT>=0){vec4 T=uTown[vT];vec3 W=uSwell[vT];if(length(vP.xy-T.xy-W.xy*uFar)<(T.z-1.5)*.94*(1.+W.z*uFar))discard;}
 if(vA.x>.5){C=vec3(.36,.32,.28);float sl=step(.45,fract(vU.x*3.4))*smoothstep(.30,.08,px);C=mix(C,vec3(.17,.12,.085),sl*step(a,.72)*.9);float r=smoothstep(.10+px,.10-px*.2,abs(a-.42));C=mix(C,vec3(.72,.74,.76),r*.95);al=smoothstep(1.,.86,a);}
 else{C=vA.y<1.5?vec3(.50,.42,.29):vec3(.165,.175,.19);if(vA.y>1.5){C=mix(C,vec3(.75),smoothstep(.07+px,.07-px,a)*step(.5,fract(vU.x*1.3))*.8);C=mix(C,vec3(.62),smoothstep(.06+px,.06-px,abs(a-.86))*.7);}al=smoothstep(1.,.88,a);}
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,Qf=`${Qe}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,jf=`${Qe}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,td=`${Qe}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,ed=`${Qe}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,nd=`#define TOWNS
${Qe}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,id=`${Qe}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,sd=`${Qe}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+.04);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*(iS.w<0.?.10:.45*max(1.,r))/gl_Position.w;}`,rd=`${Qe}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,ad=`#define TOWNS
${Qe}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out float vL;void main(){vU=position.xy;vL=uLight[int(iS.w+.5)]*uMix*(1.+.9*uFar);vec3 sw=swell(iS.xy,int(iS.w+.5));vec2 lf=lift(iS.xy,sw.xy,int(iS.w+.5));vL*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*2.6*(1.+.8*uFar);gl_Position=uVP*vec4(p,1.);if(vL<.01)gl_Position=vec4(2.,2.,2.,1.);}`,od="precision highp float;in vec2 vU;flat in float vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vec3(1.,.60,.26)*d*d*vL*.23,0.);}",ld=`${Qe}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,Ah="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",cd=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,hd=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,ud="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",fd="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",dd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",pd=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;var Ov=i=>{let t=Math.imul(i^i>>>15,2246822519);return t=Math.imul(t^t>>>13,3266489917),((t^t>>>16)>>>0)/4294967296},_t=(i,t)=>Ov(Math.imul(i+1,73856093)^Math.imul(t+7,19349663)),Bv=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],Rn=i=>i.map(Bv),wt=[1,1,1],ya=[Rn(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),Rn(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),Rn(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),Rn(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),Rn(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),Rn(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),Rn(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],Th=[Rn(["#b5543c"]),Rn(["#b5543c","#b9543a","#5c6670","#a94c37"]),Rn(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),Rn(["#ad5039","#5c6670","#a94c37","#b9543a"]),Rn(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),Rn(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),Rn(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],gd=Rn(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),Eh=Rn(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),zv={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},kv=[0,.8,.62,.28,.36,.26,.5],xd=[.28,.42,.56,.7,.86,.95,1];var Bl=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]],ys=(i,t)=>Math.max(2,Math.min(i.b.length,Math.round(i.b.length*(.62*xd[t.age]+.38*Math.min(1,Math.sqrt(t.grown)))))),Ma={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function Rh(i,t,e){let n=[],s=[],r=[],a=[],o=i.towns,l=(c,u,g,h,x,_=1,y=0,p=wt,f=wt,S=13,I=0)=>n.push({key:c,m:u,x:g,y:h,z:x,s:_,a:y,A:p,B:f,t:S,seed:I});return o.forEach((c,u)=>{let g=t.areas[u],h=Math.cos(c.a/1e3),x=Math.sin(c.a/1e3),_=ys(c,g),y=c.b.length,p=g.age,f=u*997,S=(d,w,E)=>[d[0]/100+w*h-E*x,d[1]/100+w*x+E*h,d[2]/100];for(let d=0;d<_;d++){let w=c.b[d],E=w[3],C=w[5]+f,F=w[4]===15,O=0;for(;O<p&&d>=xd[O]*y;)O++;let U=Math.min(O,p);for(let J=U+1;J<=p;J++)(_t(C,J)<kv[J]*(E===1&&J<6&&J>3?.45:1)||E===4&&J>U)&&(U=J);let V=`p${u}.${d}`;for(let J=0;J<4;J++)if(w[4]>>J&1){let[ft,st,pt]=S(w,0,0);s.push({key:V+J,x:ft,y:st,z:pt,s:1.525,a:c.a/1e3+[0,1,2,3][J]*Math.PI/2,age:p,zone:E===5&&!g.rail?2:E,seed:_t(C,40),t:u})}((d&1)===0||y<8)&&a.push([w[0]/100,w[1]/100,w[2]/100+.8,u]);let $=J=>ya[U][Math.floor(_t(C,60+J)*ya[U].length)],Q=J=>Th[U][Math.floor(_t(C,80+J)*Th[U].length)];if(E===0){let[J,ft,st]=S(w,.05,.72);l(V+"c",p>1&&y>14?"church2":"church",J,ft,st,.92,c.a/1e3,wt,wt,u);let[pt,Pt,Lt]=S(w,0,-.55);p<4?l(V+"m","market",pt,Pt,Lt,1.05,c.a/1e3,wt,wt,u):l(V+"m","statue",pt,Pt,Lt,1.1,0,wt,wt,u);for(let ut=0;ut<(e?3:6);ut++){let[Ht,ie,Wt]=S(w,-1.05+ut*.42,-1.08);l(V+"t"+ut,"tree1",Ht,ie,Wt,.62,0,wt,wt,u,_t(C,ut))}if(t.t>4)for(let ut=0,Ht=Math.abs(h)>.707;ut<5;ut++){let[ie,Wt,me]=Ht?S(w,.98,-.98+ut*.16):S(w,-.98+ut*.16,-.98);l(V+"y"+ut,ut%2?"bikeb":"bike",ie,Wt,me,.56,c.a/1e3+(Ht?0:-Math.PI/2)+(_t(C,ut+91)-.5)*.3,gd[Math.floor(_t(C,ut+92)*gd.length)],wt,u,_t(C,ut))}continue}if(g.ride>3&&E<4&&F&&d%3===1){let[J,ft,st]=S(w,1.17,d%2?.58:-.58);l(V+"ch","charger",J,ft,st,1.15,c.a/1e3,wt,wt,u)}if(E===5&&g.rail){let[J,ft,st]=S(w,0,.25);l(V+"s","station",J,ft,st,1,c.a/1e3,wt,wt,u);let[pt,Pt,Lt]=S(w,-.75,-.75);l(V+"h",p<2?"house1":p<4?"row3":"funkis",pt,Pt,Lt,.95,c.a/1e3,$(1),Q(1),u,_t(C,3));let[ut,Ht,ie]=S(w,.75,-.72);l(V+"h2",p<2?"house2":p<5?"row2":"office",ut,Ht,ie,.95,c.a/1e3,$(2),Q(2),u,_t(C,4));continue}let at=E===5?2:E,Z=zv[at][U].split(" "),j=Z[Math.floor(_t(C,U*7+1)*Z.length)],ot=Math.floor(_t(C,5)*4)*Math.PI/2;if(d===2&&p>1&&at===1&&F&&y>9){let[J,ft,st]=S(w,0,.5);l(V+"th","townhall",J,ft,st,1.25,c.a/1e3,wt,wt,u,_t(C,2));for(let pt=0;pt<4;pt++){let[Pt,Lt,ut]=S(w,-.9+pt*.6,-.75);l(V+"t"+pt,"tree2",Pt,Lt,ut,.7,0,wt,wt,u,_t(C,pt))}continue}if(j[0]==="+"&&F){let J=j.slice(1),[ft,st,pt]=S(w,0,0),Pt=["factory","hall","hallpv"].includes(J),Lt=c.a/1e3+(Pt?_t(C,9)<.5?0:Math.PI:ot);if(Pt){let[ut,Ht]=S(w,0,.42);l(V+"b",J,ut,Ht,pt,.98,Lt,$(0),Q(0),u,_t(C,3));let[ie,Wt]=S(w,-.7,-.95);l(V+"b2",p<3?"workshop":p<6?"tanks":"battery",ie,Wt,pt,p<3?.8:.62,c.a/1e3,$(1),Q(1),u,_t(C,4))}else l(V+"b",J,ft,st,pt,J==="farm"?1:.98,Lt,$(0),Q(0),u,_t(C,3));if(J==="block")for(let ut=0;ut<(e?1:3);ut++){let Ht=_t(C,ut+50)*6.3,[ie,Wt,me]=S(w,(.12+.2*ut)*Math.cos(Ht),(.12+.2*ut)*Math.sin(Ht));l(V+"t"+ut,ut===1?"tree2":"tree1",ie,Wt,me,.62+.3*_t(C,ut+53),0,wt,wt,u,_t(C,ut+56))}if(Ma[J]&&g.stack>0&&r.push({i:u,m:J,x:ft,y:st,z:pt,a:Lt,s:.98,p:g.stack*Ma[J],d:g.stackd,w:[ft,st]}),J==="farm")for(let ut=0;ut<2;ut++){let[Ht,ie,Wt]=S(w,-1.1+2.2*ut,-1.05+_t(C,ut)*.5);l(V+"t"+ut,"tree1",Ht,ie,Wt,1,0,wt,wt,u,_t(C,ut+20))}continue}if(j[0]==="="&&F){for(let J=0;J<2;J++){let[ft,st,pt]=S(w,0,J?.66:-.6);l(V+"b"+J,j.slice(1),ft,st,pt,.98,c.a/1e3,$(J),Q(J),u,_t(C,J+3))}for(let J=0;J<4;J++){let[ft,st,pt]=S(w,-1+J*.66,.05);l(V+"t"+J,"tree1",ft,st,pt,.85,0,wt,wt,u,_t(C,J))}continue}for(let J=0;J<4;J++){if(!(w[4]>>J&1))continue;let ft=Z[Math.floor(_t(C,J*11+U*3+2)*Z.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(ft)&&(ft=at===4?U<3?"workshop":"silo":Z.find(ie=>!/^[+=.]/.test(ie))||"house1");let st=U===0?.22:.05,[pt,Pt,Lt]=S(w,Bl[J][0]+(_t(C,J+30)-.5)*st,Bl[J][1]+(_t(C,J+34)-.5)*st),ut=U===0?(_t(C,J+50)-.5)*1.1:0,Ht=c.a/1e3+(J<2?0:Math.PI)+ut;if(ft==="."){for(let ie=0;ie<(e?1:3);ie++)l(V+J+"g"+ie,_t(C,ie+J*5)<.5?"tree1":"tree2",pt+(_t(C,ie+J*9+90)-.5)*.9,Pt+(_t(C,ie+J*9+95)-.5)*.9,Lt,.85+.4*_t(C,ie+70),0,wt,wt,u,_t(C,ie+71));continue}if(l(V+J,ft,pt,Pt,Lt,U===0?1.04:.98,Ht,$(J),Q(J),u,_t(C,J+13)),Ma[ft]&&g.stack>0&&r.push({i:u,m:ft,x:pt,y:Pt,z:Lt,a:Ht,s:.98,p:g.stack*Ma[ft],d:g.stackd}),J===0&&g.hearth>0&&U<5&&(d&1)===0&&r.push({i:u,x:pt+.15*h,y:Pt+.15*x,z:Lt+[.82,.95,1.45,1.3,1.3][U],r:.055,p:g.hearth,d:g.hearthd}),!e&&(p===0||p>4||J===1&&at>1)){let[ie,Wt,me]=S(w,Bl[J][0]*1.86,Bl[J][1]*1.86);l(V+J+"t",p===0?"tree2":"tree1",ie,Wt,me,.62+.3*_t(C,J+44),0,wt,wt,u,_t(C,J+45))}}}if(p>1){let d=c.b[Math.min(y-1,Math.round(y*.55))];if(d[3]<4&&_>y*.55){let[w,E,C]=S(d,1.36,1.36);l(`w${u}`,"watertower",w,E,C,1.05,0,wt,wt,u)}}if(p>3&&y>12){let[d,w,E]=S(c.b[Math.min(_,y)-1],-1.3,1.3);l(`tv${u}`,"mast",d,w,E,1.2,.4,wt,wt,u)}let I=(d,w,E=1,C=wt,F=wt)=>d.forEach((O,U)=>l(`${w}${u}.${U}`,w,O[0]/100,O[1]/100,.64,E,O[2]/1e3,C,F,u,_t(f,U)));p>0&&(I(c.quay,"quay",1.02),I(c.ware.slice(0,p>4?1:3),"ware",.95,ya[1][3]),p<4?I(c.crane,"crane1",1.05):(I(c.crane.slice(0,y>14?3:2),"crane2",.85),I(c.store.slice(0,1),"boxes",.95)),p>2&&I(c.store.slice(-1),p<6?"oiltanks":"tanks",.72)),I(c.jetty,"jetty",1),c.moor.forEach((d,w)=>{let E=t.t,C=w===2&&E>3?"ferry":E<3?"sailship":E<10?"steamship":_t(f+t.t*3,w)<t.green?"greenship":"cargo",F=c.front;l(`moor${u}.${w}`,C,d[0]/100+F[0]*(C==="cargo"||C==="greenship"?.12:0),d[1]/100+F[1]*(C==="cargo"||C==="greenship"?.12:0),0,1,d[2]/1e3+(_t(f,w+4)<.5?0:Math.PI),wt,wt,u,.5)}),c.s.H.forEach((d,w)=>{let E=d[0]/100,C=d[1]/100,F=d[2]/100,O=d[3]/1e3;l(`f${u}.${w}`,"farm",E,C,F,.95,O,ya[0][w%3],p>1&&_t(f,w+77)<.18+p*.12?Th[1][w%3?0:1]:wt,u,_t(f,w+90)),p>3&&l(`fs${u}.${w}`,"silo",E+1.35,C+.3,F,.6,O,wt,wt,u);for(let U=0;U<(e?2:4);U++)l(`ft${u}.${w}.${U}`,"tree1",E-1.3+_t(f+w,U)*.4,C-.9+U*.55,F,1.15,0,wt,wt,u,_t(f+w,U+9))});let L=(d,w)=>{let E=d[w];return E&&[E[0]/100,E[1]/100,(E[2]??0)/100,(E[3]??0)/1e3]},P=(d,w,E,C,F,O=0,U=0)=>{let V=L(E,C);if(V)return l(`${d}${u}.${C}`,w,V[0],V[1],V[2],F,V[3],ya[1][3],wt,u,_t(f,C)),O>0&&r.push({i:u,m:w,x:V[0],y:V[1],z:V[2],a:V[3],s:F,p:O,d:U}),V},N=g.k,m=c.s;for(let[d,w]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let E=N[d];if(!E)continue;let[C,F,O]=E;for(let U=0;U<C;U++)P(d,O?"power1":d,m.S,w+4*U,O?F*1.05:F,(g.burn[d]||0)*Ma[d],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[d])}for(let[d,w,E]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let C=N[d];if(C)for(let F=0;F<Math.min(C[0],E?2:1);F++)P(d,d,m.X,w+F*E,C[1])}for(let[d,w]of[["nuclear",m.N],["abroad",m.C],["solheat",m.T],["geo",m.G],["soec",m.Y],["char",m.K]]){let E=N[d];if(!(!E||!w))for(let C=0;C<Math.min(E[0],w.length);C++)P(d,d,w,C,E[1])}for(let d=0;d<(N.wet||0);d++)P("wet","wet",m.L,d,1);g.net&&P("net",g.net==="hp"?"heatpumps":g.net==="wood"?"woodst":g.net==="gas"?"gasst":"power1",m.X,m.X.length-1,g.net==="hp"?1:.62,g.net==="hp"?0:.35,g.net==="coal"?.6:.15);for(let d=0;d<(N.windmill||0);d++){let w=P("mill","mill",m.M,d,1);w&&l(`mills${u}.${d}`,"sails",w[0]+Math.sin(w[3])*.36,w[1]-Math.cos(w[3])*.36,w[2]+1.62,1,w[3],wt,wt,u,_t(f,d+5))}for(let d=0;d<(N.watermill||0);d++){let w=P("wm","watermill",m.R,d,1.05);w&&l(`wmw${u}.${d}`,"wheel",w[0]-.63*Math.cos(w[3]),w[1]-.63*Math.sin(w[3]),w[2]+.21,1.05,w[3],wt,wt,u,_t(f,d+5))}for(let d=0;d<(N.turbine||0);d++)P("hy","hydro",m.R,m.R.length-1-d,1.05);for(let d=0;d<(N.biogas||0);d++)P("bio","biogas",m.B,d,1);for(let d=0;d<(N.sun||0);d++)P("pv","solar",m.P,d,1.05);(N.wind||[]).forEach((d,w)=>{let E=L(m.W,w);if(!E)return;let C=t.yaw+E[3]*.25,F=d<0?"tower0":"tower",O=i.hub[F],U=Math.abs(d);l(`wt${u}.${w}`,F,E[0],E[1],E[2],U,C,wt,wt,u,_t(f,w)),l(`wb${u}.${w}`,d<0?"vanes":"blades",E[0]-O[1]*-Math.sin(C)*U,E[1]+O[1]*Math.cos(C)*U,E[2]+O[2]*U,U,C,wt,wt,u,_t(f,w+300))}),(N.sea||[]).forEach((d,w)=>{let E=m.O[w];if(!E)return;let C=t.yaw+(_t(f,w)-.5)*.12,F=i.hub.towersea,O=E[0]/100,U=E[1]/100;l(`ot${u}.${w}`,"towersea",O,U,0,d,C,wt,wt,13,_t(f,w)),l(`ob${u}.${w}`,"blades",O+F[1]*Math.sin(C)*-d,U+F[1]*Math.cos(C)*d,F[2]*d,d*1.06,C,wt,wt,13,_t(f,w+300))});for(let d=0;d<(N.forest||0);d++){let w=L(m.F,d);if(!w)continue;let E=e?9:19;for(let C=0;C<E;C++){let F=1.75*Math.sqrt((C+.5)/E),O=C*2.4+d;l(`wo${u}.${d}.${C}`,_t(f+d,C)<.45?"pine":"tree1",w[0]+F*Math.cos(O),w[1]+F*Math.sin(O),w[2],1.05+.5*_t(f+d,C+40),0,wt,wt,u,_t(f+d,C+60))}}}),t.store&&t.store.forEach((c,u)=>c&&l(`ccs${u}`,"platform",i.ccs[u][0],i.ccs[u][1],0,1.25,.3,wt,wt,13)),{out:n,plots:s,smoke:r,glow:a}}function vd(i,t){let e=[],n=[],s=[],r=[],a=[],o=[],l=[],c=t["m.P"].length/3,u=t["m.I"].length,g=d=>Math.round(d/8*32767),h=(d,w,E,C,F)=>{let O=c+e.length/3;for(let[U,V]of d.entries())e.push(g(V[0]),g(V[1]),g(V[2])),n.push(w[0]*127,w[1]*127),s.push(E),r.push(C),a.push(F[U]),o.push(0,0);l.push(O,O+1,O+2,O,O+2,O+3)},x=(d,w,E,C,F,O,U,V=0,$=0,Q=150)=>{let at=d+$,Z=w-$,j=E+$,ot=C-$,J=[Q,Q,245,245];h([[d,E,F],[w,E,F],[Z,j,O],[at,j,O]],[0,-1],U,V,J),h([[w,E,F],[w,C,F],[Z,ot,O],[Z,j,O]],[1,0],U,V,J),h([[w,C,F],[d,C,F],[at,ot,O],[Z,ot,O]],[0,1],U,V,J),h([[d,C,F],[d,E,F],[at,j,O],[at,ot,O]],[-1,0],U,V,J),h([[at,j,O],[Z,j,O],[Z,ot,O],[at,ot,O]],[0,0],U,V,[255,255,255,255])},_=([d,w,E])=>{let C=Math.abs(d)+Math.abs(w)+Math.abs(E);return d/=C,w/=C,E>=0?[d,w]:[(1-Math.abs(w))*(d<0?-1:1),(1-Math.abs(d))*(w<0?-1:1)]},y=0,p=(d,w)=>{let E=y=u+l.length;w(),i.models[d]={i:[E,u+l.length-E],f:[40,20]}},f=d=>{let w=i.pal.indexOf(d);return w<0?i.pal.push(d)-1:w},S=(d,w,E=0,C=235)=>{let F=d[0],O=d[1],U=d[3],V=[O[0]-F[0],O[1]-F[1],O[2]-F[2]],$=[U[0]-F[0],U[1]-F[1],U[2]-F[2]];h(d,_([V[1]*$[2]-V[2]*$[1],V[2]*$[0]-V[0]*$[2],V[0]*$[1]-V[1]*$[0]]),w,E,[C,C,C,C])},I=(d,{x:w=0,y:E=0,z:C=0,f:F=1,n:O=12,k:U=0,sx:V=1,sy:$=1,col:Q}={})=>{let at=d.map((Z,j)=>{let ot=d[Math.max(0,j-1)],J=d[Math.min(d.length-1,j+1)],ft=J[1]-ot[1],st=ot[0]-J[0],pt=Math.hypot(ft,st)||1;return[ft/pt,st/pt]});for(let Z=0;Z<d.length-1;Z++)for(let j=0;j<O;j++){let ot=[j/O*6.28319,(j+1)/O*6.28319],J=(Lt,ut)=>[w+F*V*d[ut][0]*Math.cos(Lt),E+F*$*d[ut][0]*Math.sin(Lt),C+F*d[ut][1]],ft=(Lt,ut)=>_([at[ut][0]*Math.cos(Lt)/V,at[ut][0]*Math.sin(Lt)/$,at[ut][1]+1e-4]),st=Q?Q(Z,(ot[0]+ot[1])/2):d[Z][2],pt=c+e.length/3,Pt=[[ot[0],Z],[ot[1],Z],[ot[1],Z+1],[ot[0],Z+1]];for(let[Lt,ut]of Pt){e.push(...J(Lt,ut).map(g));let Ht=ft(Lt,ut);n.push(Ht[0]*127,Ht[1]*127),s.push(st),r.push(Array.isArray(U)?U[Z]:U),a.push(C+F*d[ut][1]<.03?170:245),o.push(0,0)}l.push(pt,pt+1,pt+2,pt,pt+2,pt+3)}},L=(d,w,E,C,F,O,{n:U=10,k:V=0,cap:$=O}={})=>{let Q=(j,ot,J)=>{let ft=[0,0,0];return ft[d]=J,ft[(d+1)%3]=ot*Math.cos(j),ft[(d+2)%3]=ot*Math.sin(j),[w[0]+ft[0],w[1]+ft[1],w[2]+ft[2]]},at=j=>{let ot=[0,0,0];return ot[(d+1)%3]=Math.cos(j),ot[(d+2)%3]=Math.sin(j),_(ot)},Z=j=>{let ot=[0,0,0];return ot[d]=j,_(ot)};for(let j=0;j<U;j++){let ot=j/U*6.28319,J=(j+1)/U*6.28319,ft=c+e.length/3;for(let[st,pt,Pt]of[[ot,E,0],[J,E,0],[J,C,F],[ot,C,F]]){let Lt=at(st);e.push(...Q(st,pt,Pt).map(g)),n.push(Lt[0]*127,Lt[1]*127),s.push(O),r.push(V),a.push(225),o.push(0,0)}l.push(ft,ft+1,ft+2,ft,ft+2,ft+3)}for(let[j,ot,J]of[[E,0,-1],[C,F,1]]){if($<0||j<1e-4)continue;let ft=c+e.length/3,st=Z(J);for(let pt=0;pt<U;pt++)e.push(...Q(pt/U*6.28319,j,ot).map(g)),n.push(st[0]*127,st[1]*127),s.push($),r.push(0),a.push(235),o.push(0,0);for(let pt=1;pt<U-1;pt++)J>0?l.push(ft,ft+pt,ft+pt+1):l.push(ft,ft+pt+1,ft+pt)}},P=(d,w,E,C,F=5,O=E,U=0)=>{let V=[w[0]-d[0],w[1]-d[1],w[2]-d[2]],$=Math.hypot(...V)||1;V.forEach((J,ft)=>V[ft]=J/$);let Q=Math.abs(V[2])<.9?[0,0,1]:[1,0,0],at=(J,ft)=>[J[1]*ft[2]-J[2]*ft[1],J[2]*ft[0]-J[0]*ft[2],J[0]*ft[1]-J[1]*ft[0]],Z=at(Q,V),j=Math.hypot(...Z);Z.forEach((J,ft)=>Z[ft]=J/j);let ot=at(V,Z);for(let J=0;J<F;J++){let ft=c+e.length/3;for(let[st,pt,Pt]of[[J/F,d,E],[(J+1)/F,d,E],[(J+1)/F,w,O],[J/F,w,O]]){let Lt=Math.cos(st*6.28319),ut=Math.sin(st*6.28319),Ht=[0,1,2].map(Wt=>Z[Wt]*Lt+ot[Wt]*ut);e.push(...Ht.map((Wt,me)=>g(pt[me]+Wt*Pt)));let ie=_(Ht);n.push(ie[0]*127,ie[1]*127),s.push(C),r.push(U),a.push(235),o.push(0,0)}l.push(ft,ft+1,ft+2,ft,ft+2,ft+3)}},N=d=>{let w=Math.cos(d),E=Math.sin(d),C=l[y-u]-c,F=1e9;for(let O=C;O<e.length/3;O++){let U=e[3*O],V=e[3*O+2];e[3*O]=Math.round(U*w-V*E),e[3*O+2]=Math.round(U*E+V*w),F=Math.min(F,e[3*O+2]);let $=n[2*O]/127,Q=n[2*O+1]/127,at=1-Math.abs($)-Math.abs(Q);at<0&&([$,Q]=[(1-Math.abs(Q))*($<0?-1:1),(1-Math.abs($))*(Q<0?-1:1)]);let Z=_([$*w-at*E,Q,$*E+at*w]);n[2*O]=Z[0]*127,n[2*O+1]=Z[1]*127}for(let O=C;O<e.length/3;O++)e[3*O+2]-=F};function m(){let d=(w,E,C)=>{let F=new E(t[w].length+C.length);F.set(t[w]),F.set(C,t[w].length),t[w]=F};d("m.P",Int16Array,e),d("m.N",Int8Array,n),d("m.C",Uint8Array,s),d("m.K",Uint8Array,r),d("m.S",Uint8Array,a),d("m.U",Int8Array,o),d("m.I",Uint16Array,l)}return{P:e,N:n,C:s,K:r,S:a,U:o,I:l,v0:c,q:g,oct:_,quad:h,box:x,face:S,round:I,tube:L,rod:P,make:p,lean:N,hue:f,done:m}}var Wi=0,Vs=1,zl=2,Sa=3,_d=4,Ms=5,kl=6,Ch=7;var yd=6.2;function Md(i,{mesh:t,own:e,small:n}){let s=i.n,r=i.points,a=new Uint8Array(r.length),o=i.bones.map(S=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[S]||[0,0,0]);a.set(r);for(let S=0;S<s;S++){let I=S*16,L=r[I+14]/255,P=[0,0,0,0,0],N=[0,0,0,0,0],m=0;for(let[w,E]of[[r[I+12],L],[r[I+13],1-L]]){let[C,,F]=o[w];P[C]+=E,N[C]+=F*E,w>0&&w<9&&(m+=E)}let d=0;for(let w=1;w<5;w++)P[w]>(d?P[d]:0)&&(d=w);a[I+12]=d,a[I+13]=255*(d>2?Math.abs(P[3]-P[4]):P[d]),a[I+14]=255*N[d],a[I+15]=255*m}let l=new Mi(new Uint16Array(a.buffer),8),c=new Mi(a,16),u=new Qn(l,3,0,!0),g=new Mi(new Int8Array(a.buffer),16),h=new Qn(g,2,6,!0),x=new Qn(c,4,8,!0),_=new Qn(c,4,12,!1),y=new ve(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),p={},f=n?90:150;for(let[S,I,L]of i.chunks){let P=new Gi,N=i.joints[S],m=F=>{let O=new ds(new Float32Array(f*4),4);return O.setUsage(Sr),P.setAttribute(F,O),O},d=(F,O)=>[(N[F+"R"][1]+N[F+"L"][1])/2,(N[F+"R"][2]+N[F+"L"][2])/2],w=0,E=1e9;for(let F=I;F<I+L;F++)w=Math.max(w,i.idx[F]),E=Math.min(E,i.idx[F]);P.setIndex(new ye(new Uint16Array(i.idx.subarray(I,I+L)),1)),P.setAttribute("position",u),P.setAttribute("aO",h),P.setAttribute("aC",x),P.setAttribute("aB",_);let C={c:0,g:P,P:m("iP"),R:m("iR"),A:m("iA")};C.m=t(P,e(Hf,Sh,{uL:{value:y},uJ:{value:new ve(...d("S"),...d("E"))},uK:{value:new ve(...d("H"),...d("K"))}}),1),P.instanceCount=0,C.m.visible=!1,p[S]=C}return{has:S=>!!p[S],kinds:Object.keys(p),clear(){for(let S in p)p[S].c=0},add(S,I,L,P,N,m,d=0,w=0,E=[.6,.6,.6],C=13){let F=p[S];if(!F||F.c>=f)return;let O=4*F.c++;F.P.array.set([I,L,P,N/yd],O),F.R.array.set([Math.cos(m),Math.sin(m),w%6283.1853,d],O),F.A.array.set([E[0],E[1],E[2],C],O)},flush(){for(let S in p){let I=p[S];if(I.g.instanceCount=I.c,I.m.visible=I.c>0,I.c)for(let L of[I.P,I.R,I.A])L.clearUpdateRanges(),L.addUpdateRange(0,I.c*4),L.needsUpdate=!0}}}}function Sd(i,{mesh:t,own:e,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let u=new sn,g=s.points,h=new Mi(new Uint16Array(g.buffer,g.byteOffset,g.length/2),8),x=new Mi(g,16),_=new Mi(new Int8Array(g.buffer,g.byteOffset,g.length),16);return u.setAttribute("position",new Qn(h,3,0,!0)),u.setAttribute("aO",new Qn(_,2,6,!0)),u.setAttribute("aC",new Qn(x,4,8,!0)),u.setAttribute("aB",new Qn(x,4,12,!1)),u.setIndex(new ye(s.idx,1)),u})()),a=new Float32Array(252),o={uL:{value:new ve(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:a},uAt:{value:new ve},uTo:{value:new ve}},l=e(Wf,Xf,o),c=[0,1,2,3,4].map(()=>{let u=t(r,l,1);return u.visible=!1,u});return{P:i,show(u,g,h,x,_,y,p){i.matrices(p).forEach((S,I)=>a.set(S,I*12)),o.uAt.value.set(u,g,h,x/yd),o.uTo.value.set(Math.cos(_),Math.sin(_),y,0);let f=i.parts();c.forEach((S,I)=>{S.visible=!!f[I],f[I]&&(S.range=f[I])})},ready(){c.forEach(u=>u.onBeforeRender=()=>{r.setDrawRange(u.range[0],u.range[1])})},hide(){c.forEach(u=>u.visible=!1)},gone(){c.forEach(u=>n.remove(u)),l.dispose()}}}var bd=(i,t,e)=>i<t?t:i>e?e:i;function wd({box:i,quad:t,make:e}){e("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),e("ring",()=>{for(let a=0;a<28;a++){let o=a/28*6.28319,l=(a+1)/28*6.28319,c=Math.cos,u=Math.sin;t([[.8*c(o),.8*u(o),0],[1*c(o),1*u(o),0],[1*c(l),1*u(l),0],[.8*c(l),.8*u(l),0]],[0,0],29,0,[255,255,255,255])}}),e("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,a=.71,o=.3,l=.12;for(let[c,u,g,h]of[[0,o,0,(a-l)/2],[0,o,(a+l)/2,a],[o+l,r,0,(a-l)/2],[o+l,r,(a+l)/2,a]])i(n+c,n+u,-.012,.012,s+g,s+h,27,0,0,235);i(n+o,n+o+l,-.014,.014,s,s+a,0,0,0,240),i(n,n+r,-.013,.013,s+(a-l)/2,s+(a+l)/2,0,0,0,240)})}function Lh(i,t,e){let n=i.models[e];if(n.size)return n.size;let[s,r]=n.i,a=t["m.I"],o=t["m.P"],l=0,c=0;for(let u=s;u<s+r;u++){let g=a[u]*3;l=Math.max(l,o[g+2]),c=Math.max(c,Math.abs(o[g]),Math.abs(o[g+1]))}return n.size=[l/32767*8,c/32767*8]}var Vl=3.05,Ad=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function Vv(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=h=>{let x=h[0]/100-r,_=h[1]/100-a;return[Math.round((x*n+_*s)/Vl),Math.round((-x*s+_*n)/Vl)]},l=new Map,c=(h,x)=>h*4096+x,u=(h,x,_)=>{let y=c(h,x),p=l.get(y);if(!p){let f=(h-.5)*Vl,S=(x-.5)*Vl;l.set(y,p={x:r+f*n-S*s,y:a+f*s+S*n,z:_,to:new Set})}return p},g=[];for(let h=0;h<t;h++){let x=i.b[h],[_,y]=o(x),p=x[2]/100,f=[u(_,y,p),u(_+1,y,p),u(_+1,y+1,p),u(_,y+1,p)];for(let S=0;S<4;S++){let I=f[(S+1)%4];e([f[S].x,f[S].y],[I.x,I.y])&&(f[S].to.add(I),I.to.add(f[S]))}g.push({z:x[3],q:f})}return{B:g,all:[...l.values()].filter(h=>h.to.size)}}function Gv(i,t){if(i===t)return[i];let e=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let a=n[r];if(a===t)break;for(let o of a.to)e.has(o)||(e.set(o,a),n.push(o))}if(!e.has(t))return null;let s=[];for(let r=t;r;r=e.get(r))s.push(r);return s.reverse()}var Ph=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],Ih=i=>i<5?0:i<10?1:i<14?2:3,Nh=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function Td(i,t,e,n,s=0,r=()=>!0,a=()=>!0){let o=ys(i,t),l=Vv(i,o,a),c=l.B.filter(f=>f.z>0&&f.z<4||f.z===5),u=l.B.filter(f=>f.z===4||f.z===0||f.z===1),g=[],h=Ad[t.age<2?0:t.age<4?1:2],x=[...i.s.H.slice(0,t.age<3?7:3),...t.k.coal||t.k.gasst||t.k.woodst||t.k.oilst||t.k.nuclear?i.s.S.slice(0,1):[]].map(f=>[f[0]/100,f[1]/100,f[2]/100]),_=Math.round((n?46:80)*bd(.35+o/22,.4,1.5));if(!c.length||!u.length)return g;for(let f=0;f<_;f++){let S=c[Math.floor(_t(e*97+f,11)*c.length)],I=S.q[Math.floor(_t(e*97+f,12)*4)],L=_t(e*97+f,13)<(t.age<2?.42:t.age<4?.18:.07)&&x.length,P=null,N=null;if(L){N=x[Math.floor(_t(e*97+f,14)*x.length)];let O=1e9;for(let U of l.all){let V=Math.hypot(U.x-N[0],U.y-N[1]);V<O&&(O=V,P=U)}if(!P||!a([P.x,P.y],N))continue}else P=u[Math.floor(_t(e*97+f,15)*u.length)].q[Math.floor(_t(e*97+f,16)*4)];let m=Gv(I,P);if(!m||m.length+(N?1:0)<2)continue;let d=(_t(e*97+f,17)<.5?-1:1)*(.3+.08*_t(e*97+f,37)),w=m.map((O,U)=>{let V=m[Math.min(m.length-1,U+1)],$=m[Math.max(0,U-1)],Q=Math.hypot(V.x-$.x,V.y-$.y)||1;return[O.x-(V.y-$.y)/Q*d,O.y+(V.x-$.x)/Q*d,O.z]});N&&w.push([N[0]+(_t(f,18)-.5)*1.2,N[1]+(_t(f,19)-.5)*1.2,N[2]]);let E=[0];for(let O=1;O<w.length;O++)E.push(E[O-1]+Math.hypot(w[O][0]-w[O-1][0],w[O][1]-w[O-1][1]));let C=E[E.length-1],F=L&&s<5?"farmer":Ph[Ih(s)][Math.floor(_t(f,20)*6)];g.push({m:F,p:w,L:E,len:C,v:.46+.24*_t(f,21),rest:3+7*_t(f,22),s:0,phase:_t(e*97+f,23)*(2*C/.6+16),c:h[Math.floor(_t(f,24)*h.length)],k:(/girl|boy/.test(F)?.68:.95)+.12*_t(f,25)})}let y=Math.cos(i.a/1e3),p=Math.sin(i.a/1e3);if(l.all.length)for(let f=0;f<(n?7:12);f++){let S=l.all[Math.floor(_t(e*53+f,31)*l.all.length)],I=_t(e*53+f,32)<.5?-1:1,L=_t(e*53+f,38)<.5?-1:1,P=_t(e*53+f,39)<.5,N=E=>{let C=P?L*E:I*.345,F=P?I*.345:L*E;return[S.x+C*y-F*p,S.y+C*p+F*y]},m=N(.62),d=N(1.1);if(!r(...m)||!r(...d))continue;let w=Math.atan2(d[1]-m[1],d[0]-m[0]);for(let E of[1,-1]){let C=E>0?m:d;g.push({m:Ph[Ih(s)][Math.floor(_t(f*2+(E>0?1:0),33)*5)],at:[C[0],C[1],S.z+.05,w+(E>0?0:Math.PI)],phase:9*_t(f*2+(E>0?1:0),34),c:h[Math.floor(_t(f*2+(E>0?1:0),35)*h.length)],k:.95+.12*_t(f,36)})}}return g}var Dh=(i,t,e=0)=>{let n=Ph[Ih(i)][Math.floor(_t(t,40)*6)],s=Ad[e<2?0:e<4?1:2];return{m:n,c:s[Math.floor(_t(t,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*_t(t,42),phase:9*_t(t,43)}};function Uh(i,t){if(i.at)return[...i.at,1,0,Math.sin(t*.37+i.phase*3)>.72?Ms:Wi];let e=i.len/i.v,n=2*e+2*i.rest,s=(t+i.phase)%n,r,a=!1;if(s<i.rest)return null;if(s-=i.rest,s<e)r=s*i.v;else{if(s-=e,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,a=!0}let o=i.L,l=0;for(;l<o.length-2&&o[l+1]<r;)l++;let c=i.p[l],u=i.p[l+1],g=o[l+1]-o[l]||1,h=bd((r-o[l])/g,0,1);return[c[0]+(u[0]-c[0])*h,c[1]+(u[1]-c[1])*h,c[2]+(u[2]-c[2])*h+.05,Math.atan2(u[1]-c[1],u[0]-c[0])+(a?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),a?i.len-r:r,Vs]}var Xi=3.05,ti=.145,ei=.37,Ti=Xi-2*ei,Fh=(i,t,e)=>i<t?t:i>e?e:i,Hv={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function Ed({make:i,box:t,round:e,tube:n,rod:s,hue:r}){let x=r("#2b2d31"),_=r("#f3ead6"),y=r("#c79a5b"),p=r("#5fd08a"),f=(P,N,m,d,w,E=11)=>{n(1,[P,N-w,m],d,d,2*w,x,{n:12});let C=N<0?-1:1;n(1,[P,N+C*w-(C<0?.003:0),m],d*.58,d*.58,.003,E,{n:8})},S=(P,N,m,d)=>{let E=(C,F,O)=>[P+F*Math.cos(C),N+O,m+F*Math.sin(C)];for(let C=0;C<14;C++){let F=C/14*6.28319,O=(C+1)/14*6.28319;s(E(F,d,0),E(O,d,0),.016,x,4)}for(let C=0;C<3;C++){let F=C*1.0472+.3;s(E(F,d,0),E(F+3.14159,d,0),.005,11,3)}s([P,N-.022,m],[P,N+.022,m],.018,11,5)},I=(P,N)=>{s([P,-.105,N],[P,.105,N],.011,11,4);for(let m of[-1,1])s([P-.002,m*.105,N],[P-.045,m*.115,N-.004],.014,x,4)},L=P=>()=>{let N=(m,d,w=.014)=>s(m,d,w,0,5,w,9);S(-.225,0,.15,.15),S(.235,0,.15,.15),N([-.225,.014,.15],[-.03,.014,.14]),N([-.03,0,.14],[-.092,0,.345]),N([-.03,0,.14],[.15,0,.33]),N([-.085,0,.32],[.148,0,.345]),N([-.225,0,.15],[-.088,0,.33],.01),N([.143,0,.405],[.235,0,.15],.015),s([.143,0,.4],[.128,0,.455],.011,11,4),I(.122,.458),t(-.15,-.03,-.034,.034,.345,.372,46,0,.008),t(-.33,-.13,-.03,.03,.312,.322,34),n(1,[-.03,-.028,.14],.036,.036,.056,34,{n:8}),P&&(t(.205,.335,-.07,.07,.325,.425,y,0,-.012),t(.211,.329,-.064,.064,.4255,.4265,46))};i("bike",L(!1)),i("bikeb",L(!0)),i("boxbike",()=>{let P=(N,m,d=.014)=>s(N,m,d,0,5,d,9);S(-.3,0,.15,.15);for(let N of[-1,1])S(.3,N*.205,.13,.13);P([-.3,.014,.15],[-.11,.014,.14]),P([-.11,0,.14],[-.165,0,.345]),P([-.11,0,.14],[.08,0,.23]),P([-.3,0,.15],[-.16,0,.33],.01),s([.08,0,.23],[.045,0,.44],.013,11,4),I(.04,.446),t(-.225,-.105,-.034,.034,.345,.372,46,0,.008),n(1,[-.11,-.028,.14],.036,.036,.056,34,{n:8}),t(.095,.505,-.165,.165,.105,.3,0,9,-.018),t(.112,.488,-.15,.15,.3005,.3015,46),s([.3,-.185,.13],[.3,.185,.13],.012,34,4)}),i("oldcar",()=>{t(-.1,.096,-.032,.032,.024,.036,34),t(-.104,.026,-.039,.039,.034,.07,0,9,.002),t(.026,.09,-.024,.024,.034,.064,0,9,.004),t(.089,.094,-.021,.021,.03,.062,11,0,.002),t(-.094,.02,-.036,.036,.07,.098,32,0,.003);for(let P of[-.094,-.038,.016])for(let N of[-1,1])t(P,P+.006,N<0?-.0385:.034,N<0?-.034:.0385,.07,.098,0,9);t(-.101,.028,-.04,.04,.098,.107,46,0,.006);for(let P of[-1,1]){let N=P<0?-.054:.034,m=P<0?-.034:.054;for(let d of[.06,-.066])t(d-.034,d+.034,N,m,.046,.055,0,9,.004),f(d,P*.045,.025,.025,.006,_);t(-.04,.034,N,m,.026,.031,34),n(0,[.078,P*.031,.06],.0085,.01,.014,11,{n:8,cap:47})}n(0,[-.112,0,.056],.021,.021,.008,x,{n:12}),n(0,[-.114,0,.056],.012,.012,.003,_,{n:8})}),i("bus",()=>{t(-.205,.205,-.052,.052,.026,.072,0,9,.002),t(-.202,.202,-.05,.05,.072,.108,32);for(let P of[-.202,-.137,-.072,-.007,.058,.123,.194])t(P,P+.008,-.0515,.0515,.072,.108,_);t(-.205,.205,-.052,.052,.106,.123,_,0,.007),t(-.206,.206,-.0528,.0528,.068,.0725,_),t(.2045,.2065,-.03,.03,.109,.118,47,0,.001);for(let P of[-1,1]){t(.2045,.207,P*.036-.008,P*.036+.008,.036,.046,47),t(-.207,-.2045,P*.036-.008,P*.036+.008,.036,.046,27);for(let N of[.128,-.118])f(N,P*.046,.026,.026,.008)}}),i("puff",()=>{let P=[];for(let N=0;N<=6;N++){let m=(N/6-.5)*3.14159;P.push([Math.cos(m),Math.sin(m),0])}e(P,{n:8,k:9})}),i("charger",()=>{t(-.03,.03,-.022,.022,0,.3,_,0,.003),t(.0295,.032,-.014,.014,.205,.265,p),t(-.034,.034,-.026,.026,.3,.314,34),s([.028,0,.15],[.07,.012,.055],.008,34,4),s([.07,.012,.055],[.03,.03,.12],.008,34,4)})}function Rd(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=new Map,l=[],c=(u,g,h)=>{let x=u*4096+g,_=o.get(x);if(!_){let y=(u-.5)*Xi,p=(g-.5)*Xi;o.set(x,_={x:r+y*n-p*s,y:a+y*s+p*n,z:h,out:[],by:null})}return _};for(let u=0;u<t;u++){let g=i.b[u];if(g[4]!==15)continue;let h=g[0]/100-r,x=g[1]/100-a,_=Math.round((h*n+x*s)/Xi),y=Math.round((-h*s+x*n)/Xi),p=g[2]/100,f=[c(_,y+1,p),c(_+1,y+1,p),c(_+1,y,p),c(_,y,p)],S=f.map((I,L)=>{let P=f[(L+1)%4],N=[(P.x-I.x)/Xi,(P.y-I.y)/Xi];return{A:I,B:P,d:N,r:[N[1],-N[0]],z:p,on:[]}});if(S.every(I=>[.1,.5,.9].every(L=>e(I.A.x+I.d[0]*L*Xi+I.r[0]*.2,I.A.y+I.d[1]*L*Xi+I.r[1]*.2))))for(let I of S)I.A.out.push(I),l.push(I)}return l}function Wv(i,t){let e=i.d[0]*t.d[0]+i.d[1]*t.d[1],n=i.r[0]*t.d[0]+i.r[1]*t.d[1];return e>.5?[2*ei,2*ei]:e<-.5?[3.14159*ti,4*ti]:n>0?[1.5708*(ei-ti),1.657*(ei-ti)]:[1.5708*(ei+ti),1.657*(ei+ti)]}function Xv(i,t){let e=i.a,n=i.to;if(t<=Ti){let P=ei+t;return[e.A.x+e.d[0]*P+e.r[0]*ti,e.A.y+e.d[1]*P+e.r[1]*ti,Math.atan2(e.d[1],e.d[0])]}let[s,r]=i.bend,a=Fh((t-Ti)/s,0,1),o=e.B,l=o.x-e.d[0]*ei+e.r[0]*ti,c=o.y-e.d[1]*ei+e.r[1]*ti,u=o.x+n.d[0]*ei+n.r[0]*ti,g=o.y+n.d[1]*ei+n.r[1]*ti,h=a*a,x=h*a,_=2*x-3*h+1,y=x-2*h+a,p=3*h-2*x,f=x-h,S=6*h-6*a,I=3*h-4*a+1,L=3*h-2*a;return[_*l+y*r*e.d[0]+p*u+f*r*n.d[0],_*c+y*r*e.d[1]+p*g+f*r*n.d[1],Math.atan2(S*(c-g)+I*r*e.d[1]+L*r*n.d[1],S*(l-u)+I*r*e.d[0]+L*r*n.d[0])]}var Gs=i=>i.map(t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255)),Ss={old:Gs(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:Gs(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:Gs(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:Gs(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:Gs(["#e3a52f"]),newbus:Gs(["#4fb889"]),box:Gs(["#d8543f","#3d7fb5","#e9b949"])};function Cd(i,t,e,n,s){let r=[];if(i.length<4)return r;let a=n>1,o=a?e<8?.24:e<11?.34:.46:e<4?.2:.34,l=Math.min(s?34:52,Math.max(2,Math.round(i.length*o)));for(let c=0;c<l;c++){let u=_t(t*61+c,71),g=_t(t*61+c,72),h="cart";if(a){let S=e<11?.34:e<16?.24:.36,I=.11,L=e<8?0:.07,P=e<9?.12:0;h=u<S?e>=14&&u<S*.34?"boxbike":g<.5?"bike":"bikeb":u<S+I?"lorry":u<S+I+L?"bus":u<S+I+L+P?"cart":e<11?"oldcar":"car"}else e>=4&&u<(e<5?.3:.62)&&(h=g<.6?"bike":"bikeb");let x=n===5||n===4&&h==="car",_=h==="oldcar"?Ss.old:h==="car"?x?Ss.clean:Ss.petrol:h.startsWith("bike")?Ss.bike:h==="boxbike"?Ss.box:h==="bus"?n===5?Ss.newbus:Ss.bus:Ss.petrol,y=i[Math.floor((c+.15+.7*_t(t*61+c,73))/l*i.length)%i.length],p=Hv[h];if(y.on.some(S=>S.k!==void 0))continue;let f={id:t*61+c,k:h,a:y,s:.3+1.2*g,f:p[2]*(.94+.12*_t(t*61+c,74)),now:0,way:9*g,turns:0,big:0,len:p[1],size:p[0],c:_[Math.floor(_t(t*61+c,75)*_.length)],smoke:a&&!x&&/car|lorry|bus/.test(h),wait:0,hold:0,free:0};Pd(f),y.on.push(f),r.push(f)}for(let c of i)c.on.length=0;return r}function Pd(i){let t=i.a.B.out,e=t.filter(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>-.5),n=e.length?e:t,s=n.find(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>.5),r=_t(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(_t(i.id*7+i.turns,82)*n.length)],i.bend=Wv(i.a,i.to)}function Id(i,t,e,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,a=s.bend[0],o=s.a.B,l=9;for(let g of s.a.on)g!==s&&g.s>s.s&&(l=Math.min(l,g.s-g.len/2-r));if(s.s>Ti-1.6)for(let g of s.to.on)g!==s&&(l=Math.min(l,Ti+a+g.s-g.len/2-r));if(o.out.length>1&&s.s<Ti&&r>Ti-.55&&o.by!==s&&(!o.by||s.hold>4.5?(o.by=s,s.at=o,s.hold=0):(s.hold+=t,l=Math.min(l,Ti-.06-r))),s.at&&s.at!==o&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=t,s.free<0&&s.p){let g=Math.cos(s.p[2]),h=Math.sin(s.p[2]),x=9;for(let _ of e){let y=_[1]-s.p[0],p=_[2]-s.p[1],f=y*g+p*h;f>s.len*.35&&f<s.len/2+.55&&Math.abs(p*g-y*h)<.19&&(x=Math.min(x,f-s.len/2-.14))}x<9?(l=Math.min(l,x),s.wait+=t,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-t)}let c=n&&n(s)?0:s.f*(s.s>Ti?.8:1)*Fh((l-.1)/.45,0,1);s.now+=Fh(c-s.now,-5*t,1.5*t),s.now<0&&(s.now=0);let u=s.now*t;s.s+=u,s.way+=u,s.big=Math.min(1,s.big+t*1.5),s.s>=Ti+a&&(s.s-=Ti+a,s.a=s.to,Pd(s))}for(let s of i)s.a.on.length=0,s.p=Xv(s,s.s),s.z=s.a.z}function Ld({make:i,box:t,round:e,tube:n,rod:s,face:r,lean:a,hue:o}){let f=o("#e7b13c"),S=(m,d,w,E,C,F=34,O=11)=>{n(1,[m,d-C,w],E,E,2*C,F,{n:12});let U=d<0?-1:1;n(1,[m,d+U*C-(U<0?.003:0),w],E*.55,E*.55,.003,O,{n:8})};i("cart",()=>{t(-.205,.035,-.05,.05,.062,.074,20);for(let m of[-1,1])t(-.207,.037,m<0?-.055:.048,m<0?-.048:.055,.07,.104,3,0,.001);t(-.21,-.203,-.052,.052,.07,.104,3);for(let m of[-1,1])S(-.12,m*.064,.044,.044,.006,19,21),t(.035,.165,m<0?-.031:.027,m<0?-.027:.031,.07,.076,19);t(-.198,-.128,-.04,0,.074,.122,7,0,.006),t(-.19,-.12,.002,.04,.074,.112,8,0,.006),t(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let m of[.098,.106,.166,.174])t(m-.006,m+.006,m%.016<.008?-.024:.012,m%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),t(.194,.234,-.01,.01,.146,.166,46,0,.002),t(.194,.199,-.009,-.004,.166,.176,34),t(.194,.199,.004,.009,.166,.176,34),t(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{t(-.2,.196,-.038,.038,.03,.046,34),t(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let m of[-1,1])r((d=>m<0?d:d.reverse())([[.094,m*.0515,.086],[.14,m*.0515,.086],[.138,m*.0495,.116],[.096,m*.0495,.116]]),32,0,255);t(.15,.198,-.046,.046,.044,.09,0,9,.004),t(.197,.202,-.04,.04,.046,.056,11);for(let m of[-1,1])t(.197,.201,m*.03-.007,m*.03+.007,.062,.076,47);t(-.202,.078,-.056,.056,.044,.056,20);for(let m of[-1,1])t(-.202,.078,m<0?-.058:.052,m<0?-.052:.058,.056,.084,3);t(-.206,-.2,-.058,.058,.05,.084,3),t(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[m,d]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,m,d],.0135,.0135,.168,31,{n:8,cap:34});for(let m of[.15,-.07,-.146])for(let d of[-1,1])S(m,d*.05,.03,.03,.009)});let I=()=>{t(-.11,.11,-.046,.046,.02,.056,0,9,.004),t(-.076,.046,-.041,.041,.056,.088,32,0,.012),t(-.062,.032,-.03,.03,.0865,.092,0,9,.002),t(-.112,-.108,-.04,.04,.026,.036,11),t(.108,.112,-.04,.04,.026,.036,11);for(let m of[-1,1]){t(.107,.111,m*.032-.007,m*.032+.007,.04,.05,47),t(-.111,-.107,m*.032-.007,m*.032+.007,.04,.05,27);for(let d of[.066,-.066])S(d,m*.042,.021,.021,.007)}};i("car",I),i("carup",()=>{I(),a(.62)});let L=(m,d,w,E)=>[[m,d,E],[m,w,E],[m,w,E]];i("plinth",()=>{e([...L(.52,0,.06,53),...L(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,f],[.4,.27,f],[.4,.31,f],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{e([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{e([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let m=.36,d=.17+m,w=[];for(let F=0;F<=10;F++){let O=(F/10-.5)*3.14159;w.push([Math.cos(O)*m,Math.sin(O)*m,30])}e(w,{z:d,n:18});let E=26,C=.42;for(let[F,O,U]of[[.47,.54,1]])for(let V=0;V<E;V++){let $=(Z,j,ot)=>{let J=j*Math.cos(Z),ft=j*Math.sin(Z);return[J*Math.cos(C)-ot*Math.sin(C),ft,d+J*Math.sin(C)+ot*Math.cos(C)]},Q=V/E*6.28319,at=(V+1)/E*6.28319;for(let Z of[.02,-.02])r((j=>Z>0?j:j.reverse())([$(Q,F,Z),$(Q,O,Z),$(at,O,Z),$(at,F,Z)]),f);r([$(Q,O,-.02),$(at,O,-.02),$(at,O,.02),$(Q,O,.02)],f),r([$(at,F,-.02),$(Q,F,-.02),$(Q,F,.02),$(at,F,.02)],f)}}),i("flag",()=>{e([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),e([[0,1.3,f],[.065,1.345,f],[0,1.4,f]],{n:9});let m=7,d=.032,w=[.66,1.27],E=at=>.085*Math.sin(at*5.4)*at,C=at=>at>.68?(at-.68)/.32*.21:0,F=(w[0]+w[1])/2,O=(at,Z,j)=>[.03+at*.82,E(at)+j,Z-.05*at*at],U=()=>w[1],V=()=>w[0],$=at=>F+C(at),Q=at=>F-C(at);for(let at=0;at<m;at++){let Z=at/m,j=(at+1)/m;for(let[ot,J]of[[V,Q],[$,U]]){for(let ft of[d,-d])r([O(Z,ot(Z),ft),O(j,ot(j),ft),O(j,J(j),ft),O(Z,J(Z),ft)],27);for(let ft of[ot,J])(ft===V||ft===U||C(j)>0)&&r([O(Z,ft(Z),-d),O(j,ft(j),-d),O(j,ft(j),d),O(Z,ft(Z),d)],27);at===m-1&&r([O(j,ot(j),-d),O(j,J(j),-d),O(j,J(j),d),O(j,ot(j),d)],27)}}}),i("wingwheel",()=>{for(let F=0;F<20;F++){let O=F/20*6.28319,U=(F+1)/20*6.28319,V=($,Q,at)=>[Q*Math.cos($),at,.52+Q*Math.sin($)];r([V(O,.4,.055),V(U,.4,.055),V(U,.4,-.055),V(O,.4,-.055)],f),r([V(U,.31,.055),V(O,.31,.055),V(O,.31,-.055),V(U,.31,-.055)],f);for(let $ of[1,-1])r([V(O,.31,$*.055),V(U,.31,$*.055),V(U,.4,$*.055),V(O,.4,$*.055)],f)}n(1,[0,-.09,.52],.095,.095,.18,f,{n:12});for(let F=0;F<8;F++){let O=F/8*6.28319+.39;s([.08*Math.cos(O),0,.52+.08*Math.sin(O)],[.32*Math.cos(O),0,.52+.32*Math.sin(O)],.026,f,5)}s([0,0,0],[0,0,.14],.1,f,10,.07);for(let F of[-1,1])for(let[O,U,V]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let $=F*.1,Q=.1*(F>0?1:-1)*0;r([[$,.07,.52+.1-O*.07],[$,.07,.52-.02-O*.07],[F*U*.86,.02,.52+V-.1],[F*U,.02,.52+V+.05]],f)}}),i("stork",()=>{e([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let m of[-1,1])s([.01,m*.035,.92],[0,m*.035,1.15],.014,27,5);e(Array.from({length:7},(m,d)=>{let w=(d/6-.5)*3.14159;return[Math.cos(w)*.105,Math.sin(w)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),e(Array.from({length:6},(m,d)=>{let w=(d/5-.5)*3.14159;return[Math.cos(w)*.052,Math.sin(w)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let P=(m,d,w)=>{for(let E of[-d,d])for(let C=1;C<m.length-1;C+=2)r([m[0],m[C],m[C+1],m[Math.min(C+2,m.length-1)]].map(([F,O])=>[F,E,O]),w);m.forEach(([E,C],F)=>{let[O,U]=m[(F+1)%m.length];r([[E,-d,C],[O,-d,U],[O,d,U],[E,d,C]],w)})},N=(m=.2,d=.1)=>e([[m,0,f],[m,d*.6,f],[m*.45,d,f],[0,d,f]],{n:12});i("sunface",()=>{N(),s([0,0,.08],[0,0,.4],.05,f,8),n(1,[0,-.075,.66],.27,.27,.15,f,{n:18});for(let d=0;d<12;d++){let w=d/12*6.28319+.262,E=(C,F)=>[C*Math.cos(w)-F*Math.sin(w),.66+C*Math.sin(w)+F*Math.cos(w)];P([E(.31,-.075),E(.31,.075),E(d%2?.5:.58,0)],.05,f)}}),i("bolt",()=>{N(.24),P([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,f),P([[-.1,.78],[.29,.78],[-.12,.07]],.085,f)}),i("arrow",()=>{e([[.4,0,f],[.4,.09,f],[.31,.12,f],[.27,.04,34],[0,.04,34]],{n:20}),P([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,f),P([[-.33,.62],[.33,.62],[0,.1]],.1,f)}),i("rotor",()=>{N(),s([0,0,.06],[0,0,.84],.055,f,8,.036),n(1,[0,-.12,.84],.075,.075,.17,f,{n:10});for(let m=0;m<3;m++){let d=1.5708+m*2.0944,w=(E,C)=>[E*Math.cos(d)-C*Math.sin(d),.84+E*Math.sin(d)+C*Math.cos(d)];P([w(.05,-.035),w(.18,-.085),w(.56,-.012),w(.56,.012),w(.05,.045)],.03,f)}}),i("keep",()=>{e([...L(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let m=0;m<8;m++){let d=m/8*6.28319;s([.29*Math.cos(d),.29*Math.sin(d),.99],[.29*Math.cos(d),.29*Math.sin(d),1.13],.062,1,4)}for(let m=0;m<8;m++){let d=m/8*6.28319;t(.29*Math.cos(d)-.04,.29*Math.cos(d)+.04,.29*Math.sin(d)-.04,.29*Math.sin(d)+.04,1.12,1.132,1)}}),i("wood",()=>{let m=(d,w,E)=>{n(2,[d,w,0],.035*E,.03*E,.2*E,19,{n:6});for(let[C,F,O]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])e([[0,F*E,39],[C*E,F*E,39],[C*E,F*E,39],[0,O*E,39]],{x:d,y:w,n:9})};m(0,.02,1.25),m(.27,-.12,.86),m(-.25,-.1,.95)})}var Nd={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};function Oh(i,t){let n=Math.max(400,387),s=new Float32Array(n),r=new Int32Array(n),a=new Float32Array(n+1),o=new Float32Array(400*387),l=t&&new Int32Array(400*387),c=(h,x,_)=>{let y=0;r[0]=0,a[0]=-1e9,a[1]=1e9;for(let p=0;p<h;p++)s[p]=x(p);for(let p=1;p<h;p++){let f;for(;;){let S=r[y];if(f=(s[p]+p*p-(s[S]+S*S))/(2*p-2*S),f<=a[y]&&y>0)y--;else break}f<=a[y]?(r[y]=p,a[y+1]=1e9):(y++,r[y]=p,a[y]=f,a[y+1]=1e9)}y=0;for(let p=0;p<h;p++){for(;a[y+1]<p;)y++;let f=r[y];_(p,(p-f)*(p-f)+s[f],f)}},u=new Float32Array(400*387),g=t&&new Int32Array(400*387);for(let h=0;h<400;h++)c(387,x=>i[x*400+h]?0:1e7,(x,_,y)=>{u[x*400+h]=_,g&&(g[x*400+h]=y*400+h)});for(let h=0;h<387;h++)c(400,x=>u[h*400+x],(x,_,y)=>{o[h*400+x]=Math.sqrt(_),l&&(l[h*400+x]=g[h*400+y])});return t?[o,l]:o}function Dd(i,t,e,n,s){let r=new Uint8Array(154800),a=new Uint8Array(400*387);for(let c=0;c<387;c++)for(let u=0;u<400;u++)a[c*400+u]=r[c*400+u]=i[Math.min(e-1,Math.round((c+.5)/387*e-.5))*t+Math.min(t-1,Math.round((u+.5)/400*t-.5))];let o=new Uint8Array(400*387),l=450/32767;for(let c=0;c<s.length;c+=3){let u=[0,1,2].map(_=>(n[s[c+_]*3]*l- -190)/.975),g=[0,1,2].map(_=>(205-n[s[c+_]*3+1]*l)/377*387),h=Math.max(0,Math.floor(Math.min(...g))),x=Math.min(386,Math.ceil(Math.max(...g)));for(let _=h;_<=x;_++){let y=[];for(let p=0,f=2;p<3;f=p++)g[p]>_+.5!=g[f]>_+.5&&y.push(u[p]+(u[f]-u[p])*(_+.5-g[p])/(g[f]-g[p]));if(y.length>1)for(let p=Math.max(0,Math.floor(Math.min(...y)));p<=Math.min(399,Math.ceil(Math.max(...y)));p++)o[_*400+p]=1}}{let[c,u]=Oh(a.map(x=>x?1:0),!0);for(let x=0;x<r.length;x++)!r[x]&&!o[x]&&c[x]*.975<9&&(r[x]=a[u[x]]);let g=new Uint8Array(400*387),h=[];for(let x=0;x<400;x++)h.push(x,386*400+x);for(let x=0;x<387;x++)h.push(x*400,x*400+400-1);for(let x of h)g[x]=1;for(;h.length;){let x=h.pop(),_=x%400;for(let y of[_?x-1:-1,_<399?x+1:-1,x-400,x+400])y>=0&&y<400*387&&!g[y]&&!r[y]&&(g[y]=1,h.push(y))}for(let x=0;x<r.length;x++)!r[x]&&!g[x]&&!o[x]&&(r[x]=a[u[x]])}return function(u){let g=new Uint8Array(154800),h=new Uint8Array(400*387);for(let f=0;f<g.length;f++)g[f]=r[f]&&u[r[f]-1]?1:0,h[f]=1-g[f];let x=Oh(h),_=Oh(g),y=new Float32Array(400*387),p=new Float32Array(400*387);for(let f=0;f<y.length;f++)y[f]=(g[f]?x[f]-.5:.5-_[f])*.975;for(let f=0;f<2;f++){for(let S=0;S<387;S++)for(let I=0;I<400;I++){let L=S*400+I;p[L]=(y[I?L-1:L]+2*y[L]+y[I<399?L+1:L])/4}for(let S=0;S<387;S++)for(let I=0;I<400;I++){let L=S*400+I;y[L]=(p[S?L-400:L]+2*p[L]+p[S<386?L+400:L])/4}}return Uint8Array.from(y,f=>Math.max(0,Math.min(255,127.5+f/14*127.5)))}}function Bh(i,t){let e=i.ways.map(o=>({a:o.a,b:o.b,L:[t(o.p,1)]})),n=new Map,s=i.towns.map(o=>[o.c[0],o.c[1],o.c[2]]),r=i.towns[12].moor[0],a=i.frame;e.push({a:11,b:12,sea:!0,L:[t([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),t([[a[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let o of e)o.len=o.L.reduce((l,c)=>l+c.len,0);return(o,l)=>{let c=o*16+l;if(n.has(c))return n.get(c);let u=s.map(()=>1e9),g=[],h=new Set([o]);for(u[o]=0;h.size;){let y=-1;for(let p of h)(y<0||u[p]<u[y])&&(y=p);if(h.delete(y),y===l)break;for(let p of e){let f=p.a===y?p.b:p.b===y?p.a:-1;if(f<0)continue;let S=u[y]+p.len;S<u[f]&&(u[f]=S,g[f]=[p,y],h.add(f))}}let x=[];for(let y=l;y!==o&&g[y];y=g[y][1]){let p=g[y][0],f=p.b===g[y][1],S=p.L.map(I=>({p:I,back:f,sea:!!p.sea}));x.unshift(...f?S.reverse():S)}let _={L:x,len:x.reduce((y,p)=>y+p.p.len,0)};return n.set(c,_),_}}var Od=i=>new URL("../../"+i,import.meta.url).href,ae=(i,t,e)=>i+(t-i)*e,Ze=(i,t,e)=>i<t?t:i>e?e:i,qi=(i,t,e)=>{let n=Ze((e-i)/(t-i),0,1);return n*n*(3-2*n)};async function qv(){let i=await fetch(Od("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let c=l.len,u=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let h=new Uint8Array(t,r,c),x=new Uint8Array(t,r+c,c),_=new Uint8Array(t,r+2*c,c),y=new Uint16Array(c);r+=3*c;let p=0;for(let f=0;f<c;f++){let S=h[f]|x[f]<<8|_[f]<<16;p+=S>>>1^-(S&1),y[f]=p}s[l.n]=y;continue}let g=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(c*l.c);for(let h=0;h<l.c;h++){let x=0,_=h,y=new Uint8Array(t,r,c),p=u===2?new Uint8Array(t,r+c,c):null;r+=c*u;for(let f=0;f<c;f++,_+=l.c){let S=p?y[f]|p[f]<<8:y[f];x+=S>>>1^-(S&1),g[_]=x}}s[l.n]=g}return{H:n,A:s}}async function zh(i){for(let t of["avif","webp"])try{let e=new Image;return e.decoding="async",e.src=Od(`img/game/world/${i}.${t}`),await e.decode(),e}catch{}throw new Error("picture "+i)}var Yv=i=>{let t=e=>Math.pow(parseInt(i.slice(e,e+2),16)/255,2.2);return[t(1),t(3),t(5)]},Yi={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},Gl={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},Hl=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],Wl=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function JM(i,t={}){let e=!!t.small,[{H:n,A:s},r,a,o]=await Promise.all([qv(),zh("mask"),zh("base"),zh("sea")]);{let v=vd(n,s);wd(v),Ld(v),Ed(v),v.done()}let l=new Dl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=Ns,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let c=l.getContext(),u={...n.map,hub:{}};for(let v in n.models)n.models[v].hub&&(u.hub[v]=n.models[v].hub);u.ccs=[[-118,96],[-150,30],[-96,150]];let g=v=>new et(...v),h={uT:{value:0},uMix:{value:t.night?1:0},uPx:{value:1},uSun:{value:g(Yi.sun).normalize()},uSunC:{value:g(Yi.sunC)},uSkyC:{value:g(Yi.sky)},uGndC:{value:g(Yi.gnd)},uHaze:{value:g(Yi.haze)},uEye:{value:new et},uFog:{value:new Ae(300,900)},uShF:{value:new Ne},uShN:{value:new Ne},uShP:{value:new ve(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:Wl.map(()=>new ve)},uVP:{value:new Ne},uLight:{value:new Float32Array(14)},uRight:{value:new et},uUp:{value:new et},uWind:{value:new Ae(.94,-.34)},uScale:{value:new et(450,450,8)},uBox:{value:new ve(-190,-172,200,205)},uBoxS:{value:new ve(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uTown:{value:u.towns.map(v=>new ve(v.c[0]/100,v.c[1]/100,4,0))},uSwell:{value:Hl.map(g)},uNear:{value:1},uFrame:{value:new ve(...u.frame.map(v=>v/100))},uWay:{value:Array.from({length:15},()=>new ve)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uRealK:{value:1}},x=(v,b,T,M)=>{let D=new Tn(v);return D.format=b,D.flipY=!1,D.colorSpace=Zn,D.minFilter=T?jn:$e,D.magFilter=$e,D.generateMipmaps=!!T,D.anisotropy=e?1:2,D.needsUpdate=!0,D};h.uMask={value:x(r,fi,!0)},h.uBase={value:x(a,Un,!0)},h.uSea={value:x(o,fi,!1)};let _=new Float32Array(512);n.pal.forEach((v,b)=>_.set([...Yv(v),1],b*4));let y=new ki(_,128,1,Un,Kn);y.needsUpdate=!0,h.uPal={value:y};let p=new zi(new et,1e5),f=new Bi,S=new Bi,I=(v,b,T={})=>new Vi({glslVersion:_s,uniforms:h,vertexShader:v,fragmentShader:b,...T}),L={transparent:!0,depthWrite:!1,blending:Ho,blendSrc:Wo,blendDst:aa},P=(v,b,T=0,M=_n,D=f)=>{v.boundingSphere=p;let k=new M(v,b);return k.frustumCulled=!1,k.renderOrder=T,k.matrixAutoUpdate=!1,D.add(k),k},N=(v,b)=>{let T=new Sn(b,b,{format:Un,type:un,minFilter:jn,magFilter:$e,wrapS:Ls,wrapT:Ls,generateMipmaps:!0,depthBuffer:!1});T.texture.anisotropy=e?1:2,T.texture.colorSpace=Zn;let M=new sn;M.setAttribute("position",new ye(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let D=new Bi;return P(M,I(Ah,v,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,_n,D),l.setRenderTarget(T),l.render(D,d),l.setRenderTarget(null),T.texture},m=(v,b,T)=>I(v,b,{side:mn,uniforms:{...h,...T}}),d=new Nn(27,1,1,4e3);d.up.set(0,0,1),h.uTile={value:N(cd,1024)},h.uWave={value:N(pd,512)},h.uCrown={value:N(hd,512)},h.uCoast={value:null},h.uHigh={value:null};let w=512,E=Math.round(512*377/390),C=new Uint8Array(w*E),F=new ki(C,w,E,fi,un);F.minFilter=F.magFilter=$e,F.unpackAlignment=1,F.needsUpdate=!0,h.uSelT={value:F};let O=1024,U=990,V=new Uint8Array(O*U),$=new ki(V,O,U,fi,un);$.minFilter=$.magFilter=en,$.unpackAlignment=1,h.uAreaT={value:$};let Q=!1,at=new Uint8Array(400*387*2),Z=new ki(at,400,387,di,un);Z.minFilter=Z.magFilter=$e,Z.unpackAlignment=1,Z.needsUpdate=!0,h.uRealT={value:Z},h.uRealG={value:0};function j(){Q||(Q=!0,u.areas.forEach((v,b)=>{for(let T of v)for(let M=0;M<U;M++){let D=205-(M+.5)/U*377,k=[];for(let z=0,K=T.length/2,Y=K-1;z<K;Y=z++){let G=T[2*Y+1]/10,W=T[2*z+1]/10;G>D!=W>D&&k.push((T[2*Y]+(T[2*z]-T[2*Y])*(D-G)/(W-G))/10)}k.sort((z,K)=>z-K);for(let z=0;z+1<k.length;z+=2)for(let K=Math.max(0,Math.ceil((k[z]+190)/390*O-.5));K<=Math.min(O-1,Math.floor((k[z+1]+190)/390*O-.5));K++)V[M*O+K]=b+1}}),$.needsUpdate=!0)}let ot=(v,b)=>new ye(v,b,!0),J=(v,b)=>new ye(v,b,!0),ft=(v,b,T)=>new Vi({glslVersion:_s,uniforms:{...h,uVP:st,...T},vertexShader:b,fragmentShader:bh,defines:v,side:mn,colorWrite:!1}),st={value:new Ne},pt=new Bi;for(let[v,b]of[["dk",0],["nb",1]]){let T=new sn;T.setIndex(new ye(s[v+".I"],1)),T.setAttribute("position",ot(s[v+".P"],3)),T.setAttribute("aN",J(s[v+".N"],2)),T.setAttribute("aS",ot(s[v+".S"],1));let M=b?{QUIET:1}:{};P(T,I(_a,wh,{defines:M}),1),P(T,I(ud,fd,{depthTest:!1,depthWrite:!1,side:mn}),0,_n,pt),b||P(T,ft({},_a),0,_n,S);let D=s[v+".E"],k=s[v+".P"],z=D.length/2,K=new Float32Array(z*12),Y=new Float32Array(z*12),G=new Uint32Array(z*6),W=[450/32767,450/32767,8/32767];for(let ht=0;ht<z;ht++){let Ct=D[2*ht]*3,yt=D[2*ht+1]*3,Mt=k[Ct]*W[0],Tt=k[Ct+1]*W[1],Gt=k[Ct+2]*W[2],qt=k[yt]*W[0],Qt=k[yt+1]*W[1],_e=k[yt+2]*W[2],Oe=Math.hypot(qt-Mt,Qt-Tt)||1,be=(Qt-Tt)/Oe,tn=(Mt-qt)/Oe;K.set([Mt,Tt,Gt,qt,Qt,_e,qt,Qt,-.3,Mt,Tt,-.3],ht*12);for(let Be=0;Be<4;Be++)Y.set([be,tn,.12],ht*12+Be*3);G.set([ht*4,ht*4+2,ht*4+1,ht*4,ht*4+3,ht*4+2],ht*6)}let it=new sn;it.setIndex(new ye(G,1)),it.setAttribute("position",new ye(K,3)),it.setAttribute("aW",new ye(Y,3));let vt={...h,uScale:{value:new et(1,1,1)}};P(it,new Vi({glslVersion:_s,uniforms:vt,vertexShader:_a.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:wh,defines:{...M,WALL:1},side:mn}),1),b||P(it,new Vi({glslVersion:_s,uniforms:{...vt,uVP:st},vertexShader:_a.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:bh,defines:{WALL:1},side:mn,colorWrite:!1}),0,_n,S)}let Pt=null,Lt=null,ut=(v,b)=>{let D=h.uBox.value;Lt||(Lt=new Uint8Array(1024*990*4),l.setRenderTarget(Pt),c.readPixels(0,0,1024,990,c.RGBA,c.UNSIGNED_BYTE,Lt),l.setRenderTarget(null));let k=Math.floor((v-D.x)/(D.z-D.x)*1024),z=Math.floor((D.w-b)/(D.w-D.y)*990);return k>=0&&z>=0&&k<1024&&z<990&&Lt[4*(z*1024+k)]>127},Ht=(v,b)=>{let T=Math.ceil(Math.hypot(b[0]-v[0],b[1]-v[1])/.3);for(let M=0;M<=T;M++)if(!ut(v[0]+(b[0]-v[0])*M/T,v[1]+(b[1]-v[1])*M/T))return!1;return!0};{let v=K=>{let Y=new Sn(1024,990,{format:K,type:un,minFilter:$e,magFilter:$e,depthBuffer:!1});return Y.texture.colorSpace=Zn,Y},b=v(di),T=v(fi),M=v(fi),D=new sn;D.setAttribute("position",new ye(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let k={uIn:{value:null},uStep:{value:new Ae}},z=new Bi;P(D,I(Ah,dd,{depthTest:!1,depthWrite:!1,uniforms:k}),0,_n,z),l.setClearColor(0,1),l.setRenderTarget(b),l.clear(),l.render(pt,d);for(let[K,Y,G,W]of[[b,M,1/1024,0],[M,T,0,1/990]])k.uIn.value=K.texture,k.uStep.value.set(G,W),l.setRenderTarget(Y),l.render(z,d);l.setRenderTarget(null),l.setClearColor(10470614,1),h.uCoast.value=T.texture,h.uHigh.value=b.texture,Pt=b,M.dispose()}{let v=new sn,b=2600;v.setAttribute("position",new ye(new Float32Array([-b,-b,0,b,-b,0,b,b,0,-b,b,0]),3)),v.setIndex([0,1,2,0,2,3]),P(v,I(qf,Yf),2)}let ie=ot(s["m.P"],3),Wt=J(s["m.N"],2),me=new ye(s["m.C"],1),De=new ye(s["m.K"],1),xe=ot(s["m.S"],1),fn=new ye(s["m.U"],2),nn=s["m.I"],yn={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},He=new Set(["sailship","steamship","cargo","greenship","ferry","fishing"]),Vn={},rn=v=>{let b=yn[v]?v:He.has(v)?"float":"solid";return Vn[b]||(Vn[b]=[b==="solid"?{}:b==="float"?{FLOATS:1}:{ROTOR:yn[v],...v==="wheel"?{WHEEL:1}:{}}].map(T=>[I(Ol,Gf,{defines:T,side:mn}),ft(T,Ol)])[0])},te={};function an(v,b,T){let M=n.models[v],D=new Gi;D.setIndex(new ye(nn.subarray(M.i[0],M.i[0]+M.i[1]),1)),D.setAttribute("position",ie),D.setAttribute("aN",Wt),D.setAttribute("aC",me),D.setAttribute("aK",De),D.setAttribute("aS",xe),D.setAttribute("aU",fn);let k=(G,W,it,vt)=>{let ht=new ds(W,it,vt);return ht.setUsage(Sr),D.setAttribute(G,ht),ht},z={n:v,cap:b,g:D,P:k("iP",new Float32Array(b*4),4),R:k("iR",new Float32Array(b*4),4),A:k("iA",new Uint8Array(b*4),4,!0),B:k("iB",new Uint8Array(b*4),4,!0),c:0},[K,Y]=v==="cloud"?[I(Ol,ld,L),null]:rn(v);return z.m=P(D,K,v==="cloud"?9:0),Y&&!He.has(v)&&!T&&(z.d=P(D,Y,0,_n,S)),D.instanceCount=0,te[v]=z}let Cn=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char"]),X=(v,b,T,M,D,k,z,K,Y,G,W,it)=>{Cn.has(v.n)&&(W+=32);let vt=v.c++;v.P.array.set([b,T,M,D],vt*4),v.R.array.set([Math.cos(k),Math.sin(k),z,K],vt*4),v.A.array.set([Y[0]*255,Y[1]*255,Y[2]*255,it*255],vt*4),v.B.array.set([G[0]*255,G[1]*255,G[2]*255,W],vt*4)},Fn=["position","aN","aC","aK","aS","aU"],Ve=v=>{f.remove(v.m),v.d&&S.remove(v.d),v.g.setIndex(null);for(let b of Fn)v.g.deleteAttribute(b);v.g.dispose()},Ue=v=>{v.g.instanceCount=v.c;for(let b of["P","R","A","B"])v[b].needsUpdate=!0;v.m.visible=v.c>0,v.d&&(v.d.visible=v.c>0)},Ot=()=>{let v=new Gi;return v.setAttribute("position",new ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),v.setIndex([0,1,2,0,2,3]),v},Ge=(v,b,T,M,D)=>{let k=new ds(D?new Uint8Array(T*M):new Float32Array(T*M),M,!!D);return k.setUsage(Sr),v.setAttribute(b,k),k},Jt=new Gi;Jt.setAttribute("position",new ye(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),Jt.setIndex([0,1,2,0,2,3]);let se=1400,B=Ge(Jt,"iP",se,4),A=Ge(Jt,"iR",se,4),nt=Ge(Jt,"iA",se,4,!0);P(Jt,I(Kf,Zf,{...L}),3);{let v=[],b=[],T=[];u.ways.forEach((D,k)=>{let z=(W,it)=>{let vt=u.towns[it].c,ht=Math.ceil(Math.hypot(vt[0]-W[0],vt[1]-W[1])/60);return Array.from({length:ht},(Ct,yt)=>[ae(W[0],vt[0],(yt+1)/ht),ae(W[1],vt[1],(yt+1)/ht),W[2],0])},K=D.p.length,Y=z(D.p[0],D.a).reverse(),G=[...Y,...D.p,...z(D.p[K-1],D.b)];for(let[W,it,vt]of[[0,.3,0],[.78,.27,1]]){let ht=vt?G:D.p,Ct=Tt=>vt?Tt<=Y.length?16*(D.a+1):Tt>=Y.length+K-1?16*(D.b+1):0:0,yt=-1,Mt=0;for(let Tt=0;Tt<ht.length;Tt++){let Gt=ht[Math.max(0,Tt-1)],qt=ht[Math.min(ht.length-1,Tt+1)],Qt=ht[Tt],_e=qt[0]-Gt[0],Oe=qt[1]-Gt[1],be=Math.hypot(_e,Oe)||1;_e/=be,Oe/=be,Tt&&(Mt+=Math.hypot(Qt[0]-ht[Tt-1][0],Qt[1]-ht[Tt-1][1])/100);let tn=Qt[0]/100-Oe*W,Be=Qt[1]/100+_e*W,ke=Qt[2]/100+(Qt[3]?.1:.045),Je=v.length/3,gi=Qt[3]?3:0;v.push(tn+Oe*it,Be-_e*it,ke,tn-Oe*it,Be+_e*it,ke),b.push(Mt,-1,k+Ct(Tt),vt,Mt,1,k+Ct(Tt),vt),yt>=0&&!(Qt[3]&&ht[Tt-1][3]&&!1)&&T.push(yt,Je,Je+1,yt,Je+1,yt+1),yt=Je}}});let M=new sn;M.setAttribute("position",new ye(new Float32Array(v),3)),M.setAttribute("aW",new ye(new Float32Array(b),4)),M.setIndex(T),P(M,I($f,Jf,{...L,side:mn}),4)}let St=[];{let v=[],b=[],T=[],M=[],D=[];u.cables.forEach((K,Y)=>{let G=0;for(let[W,...it]of K.s){let vt=W===1,ht=it.map(yt=>[yt[0]/100,yt[1]/100,yt[2]/100]),Ct=(yt,Mt,Tt,Gt,qt,Qt)=>{let _e=Mt[0]-yt[0],Oe=Mt[1]-yt[1],be=Math.hypot(_e,Oe)||1,tn=vt?.22:.34,Be=Oe/be*tn,ke=-_e/be*tn,Je=T.length/3;T.push(yt[0]+Be,yt[1]+ke,Tt,yt[0]-Be,yt[1]-ke,Tt,Mt[0]+Be,Mt[1]+ke,Gt,Mt[0]-Be,Mt[1]-ke,Gt),M.push(G,-1,Y,qt,G,1,Y,qt,G+be,-1,Y,Qt,G+be,1,Y,Qt),D.push(Je,Je+2,Je+3,Je,Je+3,Je+1),G+=be};if(vt){ht.forEach((yt,Mt)=>{let Tt=ht[Math.max(0,Mt-1)],Gt=ht[Math.min(ht.length-1,Mt+1)];St.push([Y,yt[0],yt[1],yt[2],Math.atan2(Gt[1]-Tt[1],Gt[0]-Tt[0])+Math.PI/2])});for(let yt=1;yt<ht.length;yt++){let Mt=ht[yt-1],Tt=ht[yt],Gt=Tt[0]-Mt[0],qt=Tt[1]-Mt[1],Qt=Math.hypot(Gt,qt)||1,_e=6;for(let Oe of[-.34,.34]){let be=-qt/Qt*Oe,tn=Gt/Qt*Oe;for(let Be=0;Be<_e;Be++){let ke=Be/_e,Je=(Be+1)/_e,gi=Qs=>ae(Mt[2],Tt[2],Qs)+.93-4*.3*Qs*(1-Qs);v.push(Mt[0]+Gt*ke+be,Mt[1]+qt*ke+tn,gi(ke),Mt[0]+Gt*Je+be,Mt[1]+qt*Je+tn,gi(Je)),b.push(Y,Y)}}for(let Oe=0;Oe<4;Oe++){let be=Oe/4,tn=(Oe+1)/4,Be=gi=>ae(Mt[2],Tt[2],gi)+1-4*.3*gi*(1-gi),ke=[Mt[0]+Gt*be,Mt[1]+qt*be],Je=[Mt[0]+Gt*tn,Mt[1]+qt*tn];Ct(ke,Je,Be(be),Be(tn),1,1)}}}else{let yt=ht[0],Mt=ht[1],Tt=Math.max(1,Math.round(Math.hypot(Mt[0]-yt[0],Mt[1]-yt[1])/4)),Gt=W===2||K.e&&K.s.indexOf(K.s.find(qt=>qt[1]===it[0]))>0;for(let qt=0;qt<Tt;qt++){let Qt=qt/Tt,_e=(qt+1)/Tt;Ct([ae(yt[0],Mt[0],Qt),ae(yt[1],Mt[1],Qt)],[ae(yt[0],Mt[0],_e),ae(yt[1],Mt[1],_e)],.06,.06,Gt?1-Qt:1,Gt?1-_e:1)}}}});let k=new sn;k.setAttribute("position",new ye(new Float32Array(v),3)),k.setAttribute("aL",new ye(new Float32Array(b),1)),P(k,I(Qf,jf,L),5,Qr);let z=new sn;z.setAttribute("position",new ye(new Float32Array(T),3)),z.setAttribute("aF",new ye(new Float32Array(M),4)),z.setIndex(D),P(z,I(td,ed,{...L,side:mn}),6)}let xt=Ot(),Et=e?1300:3600,Ut=Ge(xt,"iS",Et,4),dt=Ge(xt,"iQ",Et,4);P(xt,I(nd,id,L),8),xt.instanceCount=0;let mt=Ot(),Nt=320,H=Ge(mt,"iS",Nt,4);P(mt,I(sd,rd,L),4.5),mt.instanceCount=0;let gt=0,ct=(v,b,T,M)=>{gt<Nt&&H.array.set([v,b,T,M],4*gt++)},Rt=Ot(),At=260,It=Ge(Rt,"iS",At,4);P(Rt,I(ad,od,{...L,depthTest:!1}),7),Rt.instanceCount=0;let Zt=u.trees,he=Zt.length/4;for(let[v,b]of["tree1","tree2","pine"].entries()){let T=[];for(let M=0;M<he;M++)Zt[4*M+3]===v&&(!e||M%2===0)&&T.push(M);an(("woods"+v in te,b),T.length+1500),te["w"+v]={m:b,L:T}}let bt=an("cloud",Wl.length);Wl.forEach((v,b)=>X(bt,v[0],v[1],e?17:18,v[2]/4,_t(b,3)*.5-.25,-9,0,wt,wt,13,_t(b,1))),Ue(bt);let jt=v=>{let b=new Sn(v,v,{format:fi,type:un,minFilter:en,magFilter:en,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return b.depthTexture=new ci(v,v,vs),b.depthTexture.compareFunction=pa,b.depthTexture.minFilter=b.depthTexture.magFilter=$e,b},ce=e?2048:4096,Bt=2048,Ce=jt(ce),je=jt(Bt);h.uMapF.value=Ce.depthTexture,h.uMapN.value=je.depthTexture;let Pn=new et,Ki=new et,ni=new et;function Ar(v,b,T,M,D,k){ni.copy(h.uSun.value),Pn.crossVectors(new et(0,0,1),ni).normalize(),Ki.crossVectors(ni,Pn);let z=new et(b,T,1),K=M*(M>100?.86:.8),Y=new Ne().set(Pn.x/M,Pn.y/M,Pn.z/M,-z.dot(Pn)/M,Ki.x/K,Ki.y/K,Ki.z/K,-z.dot(Ki)/K,-ni.x/D,-ni.y/D,-ni.z/D,z.dot(ni)/D,0,0,0,1);st.value.copy(Y),k.copy(new Ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Y)),l.setRenderTarget(v),l.clear(),l.render(S,d),l.setRenderTarget(null)}let On=null,Tr=-9,bn=2;Ar(je,0,0,40,60,h.uShN.value);function Er(v){(bn>1||v)&&(Ar(Ce,-17,18,212,330,h.uShF.value),h.uShP.value.w=424/ce*1.4,Tr=h.uT.value);let b=Kt.d<190?{x:Kt.x,y:Kt.y,h:Ze(Kt.d*.44,13,62)}:null;b?(v||bn||!On||Math.hypot(b.x-On.x,b.y-On.y)>On.h*.16||Math.abs(b.h/On.h-1)>.22)&&(On=b,Ar(je,On.x,On.y,On.h,60,h.uShN.value),h.uShP.value.set(1/Bt,On.h*2/Bt*1.6,.0011,h.uShP.value.w)):(h.uShP.value.y=0,On=null),bn=0}let In=new Map,Zi=new Map,Bn=[],Rr=[],Cr=[],ue=null,pi=[],Pr=new Set,bs=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/;function Xl(v,b=0,T=!1,M=null){let D=h.uT.value,k=Rh(u,v,e),z=new Set,K=G=>{if(!b)return-9;let W=_t(G.length*31+G.charCodeAt(G.length-1)*7+G.charCodeAt(1)*13+G.charCodeAt(G.length>>1)*17,5),it=v.pace&&bs.exec(G);return D+.1+(it&&it[1]!=="ccs"?v.pace[+it[2]]*(.15+.85*W):W)*b};for(let G of k.out){z.add(G.key);let W=In.get(G.key);if(W&&W.m===G.m&&Math.hypot(W.x-G.x,W.y-G.y)<.02){W.s=G.s,W.a=G.a,W.A=G.A,W.B=G.B,!T&&W.t1<0&&(W.t0=K(G.key),b||(W.t1=0));continue}if(T&&bs.test(G.key)&&!Pr.has(G.key)){W&&(W.t1=.001,Bn.push(W)),In.set(G.key,{...G,t0:1e9,t1:-(b?D+2:2)});continue}let it=K(G.key);W&&(W.t1=b?it:.001,Bn.push(W)),In.set(G.key,{...G,t0:it,t1:0})}if(T||(Pr=new Set(z)),M){for(let G of Rh(u,M,e).out)if(bs.test(G.key)&&!z.has(G.key)){z.add(G.key);let W=In.get(G.key);if(W&&W.t1<0){W.x=G.x,W.y=G.y,W.z=G.z,W.s=G.s;continue}W&&(W.t1=.001,Bn.push(W)),In.set(G.key,{...G,t0:1e9,t1:-(b?D+2:2)})}}for(let[G,W]of In)z.has(G)||(b&&(W.t1<0&&(W.t0=-9),W.t1=W.t1<0||T?D+.02:K(G),Bn.push(W)),In.delete(G));fe=T||b||M?Ei():[],Bn=b?Bn.filter(G=>G.t1>D-1):[];let Y=new Set;for(let G of k.plots){Y.add(G.key);let W=Zi.get(G.key);W?Object.assign(W,G):Zi.set(G.key,{...G,t0:b?K(G.key)*1-.1:-9})}for(let G of Zi.keys())Y.has(G)||Zi.delete(G);ue=v,Rr=k.smoke,Cr=k.glow,v.areas.forEach((G,W)=>{h.uLight.value[W]=G.light;let it=u.towns[W],vt=Math.max(2,Math.round(it.b.length*[.28,.42,.56,.7,.86,.95,1][G.age])),ht=0;for(let Ct=0;Ct<Math.min(vt,it.b.length);Ct++)ht=Math.max(ht,Math.hypot(it.b[Ct][0]-it.c[0],it.b[Ct][1]-it.c[1])/100);h.uTown.value[W].z=ht+1.5,h.uTown.value[W].w=Ze((G.age-1)/3,0,.8)}),h.uLight.value[13]=.7,u.ways.forEach((G,W)=>{let it=v.areas[G.a],vt=v.areas[G.b];h.uWay.value[W].set(it.rail&&vt.rail?1:0,it.cars&&vt.cars?2:1,0,1)});for(let G=0;G<32;G++)h.uLink.value[G]=v.links[G]?1:0,h.uFlow.value[G]=v.flows[G]||0;ba(),rt(),bn=2,Pe()}let $i=0;function ba(){let v={};for(let M of In.values())(v[M.m]=v[M.m]||[]).push(M);for(let M of Bn)(v[M.m]=v[M.m]||[]).push(M);St.forEach(([M,D,k,z,K])=>{ue.links[M]&&(v[ue.t<8?"pole":"pylon"]=v[ue.t<8?"pole":"pylon"]||[]).push({x:D,y:k,z,s:ue.t<8?1.5:1,a:K,t0:-9,t1:0,A:wt,B:wt,t:13,seed:.5})}),["w0","w1","w2"].forEach(M=>{let{m:D,L:k}=te[M];v[D]=v[D]||[]});for(let M in v){let D=te[M],k=v[M],z=M==="tree1"?te.w0.L:M==="tree2"?te.w1.L:M==="pine"?te.w2.L:null,K=k.length+(z?z.length:0);if((!D||D.cap<K)&&(D&&D.g&&Ve(D),D=an(M,Math.ceil(K*1.5)+8)),D.c=0,z)for(let Y of z)X(D,Zt[4*Y]/100,Zt[4*Y+1]/100,Zt[4*Y+2]/100-.03,1.25+.75*_t(Y,2),0,-9,0,wt,wt,13,_t(Y,3));for(let Y of k)X(D,Y.x,Y.y,Y.z,Y.s,Y.a,Y.t0,Y.t1,Y.A,Y.B,Y.t,Y.seed),$i=Math.max($i,Y.t0<1e8?Y.t0+1.2:-Y.t1,Y.t1+.6);Ue(D)}for(let M in te){let D=te[M];D.g&&!v[M]&&M!=="cloud"&&!D.dyn&&(D.c=0,Ue(D))}let b=0;for(let M of Zi.values()){if(b>=se)break;B.array.set([M.x-M.s*0,M.y,M.z,M.s],b*4),A.array.set([Math.cos(M.a),Math.sin(M.a),M.t0,0],b*4),nt.array.set([M.age,M.zone,M.seed*255,M.t],b*4),b++}Jt.instanceCount=b,B.needsUpdate=A.needsUpdate=nt.needsUpdate=!0,b=0;let T=e?8:12;for(let M of Rr){let D=M.m?n.models[M.m].smoke||(M.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,M.r]];for(let k of D){let z=Math.cos(M.a||0),K=Math.sin(M.a||0),Y=M.s||1,G=M.x+(k[0]*z-k[1]*K)*Y,W=M.y+(k[0]*K+k[1]*z)*Y,it=M.z+k[2]*Y,vt=_t(b,9);for(let ht=0;ht<T&&b<Et;ht++)Ut.array.set([G,W,it,k[3]*Y*1.7],b*4),dt.array.set([Math.min(1,M.p),M.d||0,ht/T,(M.i??13)+Math.min(.999,vt)],b*4),b++}}xt.instanceCount=b,Ut.needsUpdate=dt.needsUpdate=!0,b=0;for(let M of Cr){if(b>=At)break;It.array.set(M,b*4),b++}Rt.instanceCount=b,It.needsUpdate=!0}let Ji=(v,b)=>{let T=[0];for(let M=1;M<v.length;M++)T.push(T[M-1]+Math.hypot(v[M][0]-v[M-1][0],v[M][1]-v[M-1][1])/100);return{Q:v,L:T,len:T[T.length-1],z:b}},R=u.lanes.map(v=>Ji(v)),q=u.port.map(v=>Ji(v.p)),lt=u.ways.map(v=>Ji(v.p,1)),tt=(v,b,T=0)=>{let M=v.L;b=Ze(b,0,v.len-.001);let D=0,k=M.length-1;for(;k-D>1;){let vt=D+k>>1;M[vt]<=b?D=vt:k=vt}let z=v.Q[D],K=v.Q[D+1],Y=(b-M[D])/(M[D+1]-M[D]||1),G=K[0]-z[0],W=K[1]-z[1],it=Math.hypot(G,W)||1;return[(z[0]+G*Y)/100-W/it*T,(z[1]+W*Y)/100+G/it*T,v.z?ae(z[2],K[2],Y)/100+.05:0,Math.atan2(W,G),z[3]]};function rt(){pi=[];let v=ue.t,b=M=>v<3?"sailship":v<10?"steamship":_t(M*7+v,3)<ue.green?"greenship":"cargo";R.forEach((M,D)=>{let k=Math.max(1,Math.round(M.len/(v<3?95:v<10?75:58)));for(let z=0;z<k;z++)pi.push({m:b(D*31+z),p:M,s:M.len*(z+_t(D,z))/k,v:(_t(D,z+50)<.5?1:-1)*(v<3?.9:1.35),k:1.15,o:.9,sea:1})}),q.forEach((M,D)=>{pi.push({m:D%3===1&&v>3?"ferry":v<3?"sailship":v<10?"steamship":"ferry",p:M,s:M.len*_t(D,8),v:1.1,k:.95,back:1,sea:1,o:.4}),D%2===0&&pi.push({m:v<8?"sailship":"fishing",p:M,s:M.len*_t(D,18),v:.7,k:v<8?.75:1.05,back:1,sea:1,o:-1})}),lt.forEach((M,D)=>{let k=u.ways[D],z=ue.areas[k.a],K=ue.areas[k.b];if(z.rail&&K.rail){let W=z.rail===1||K.rail===1,it=M.len>60?2:1;for(let vt=0;vt<it;vt++)pi.push({m:W?"loco":"etrain",p:M,s:M.len*(vt+_t(D,4))/it,v:(vt?-1:1)*(W?2.1:3.4),k:1.35,back:1,train:W?4:2,rail:1})}let Y=z.cars&&K.cars,G=Math.round(M.len/(Y?7.5:17)*(e?.6:1));for(let W=0;W<G;W++){let it=_t(D,W+30)<.5?1:-1;pi.push({m:Y?_t(D,W)<.25?"lorry":"car":"cart",p:M,s:M.len*_t(D,W+7),v:it*(Y?2.2+_t(D,W+9):.42),k:Y?1.7:1.9,back:1,o:.78+(it>0?-.12:.12),c:Eh[Math.floor(_t(D,W+2)*8)],road:1})}});let T={};for(let M of pi)T[M.m]=(T[M.m]||0)+(M.train&&M.m!=="etrain"?1:M.train||1),M.m==="loco"&&(T.wagon=(T.wagon||0)+M.train-1);for(let M in T)if(!te["$"+M]||te["$"+M].cap<T[M]){let D=te[M],k=te["$"+M];k&&Ve(k);let z=an(M,T[M]+24,!0);z.dyn=!0,te["$"+M]=z,D?te[M]=D:delete te[M]}}let Ft=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]];function Yt(v){gt=0,Me&&Me.clear();for(let T in te)te[T].dyn&&(te[T].c=0);let b=Kt.d<150;for(let T of pi){T.s+=T.v*v;let M=T.p.len;if(T.back?(T.s>M&&(T.s=M,T.v=-Math.abs(T.v)),T.s<0&&(T.s=0,T.v=Math.abs(T.v))):T.s=(T.s+M)%M,T.road&&!b)continue;let D=te["$"+T.m];if(!D)continue;let k=T.v<0?-1:1,z=T.sea&&!T.back?Ze(Math.min(T.s,M-T.s)/6,0,1):1,K=tt(T.p,T.s,(T.o||0)*(T.road?1:k));if(!(K[4]&&T.road)){if(T.sea){let Y=tt(T.p,T.s+k*1.2,(T.o||0)*k);T.yaw=Dt(T.yaw??Math.atan2(Y[1]-K[1],Y[0]-K[0]),Math.atan2(Y[1]-K[1],Y[0]-K[0]),v*1.2),X(D,K[0],K[1],0,T.k*z,T.yaw,-9,0,wt,wt,13,_t(D.c,1));continue}if(X(D,K[0],K[1],K[2],T.road?T.k*ae(1.5,1,qi(34,110,Kt.d)):T.k,K[3]+(k<0?Math.PI:0),-9,0,T.c||wt,wt,13,.5),T.train){let Y=te["$"+(T.m==="loco"?"wagon":"etrain")],G=T.m==="loco"?.6:1.2;for(let W=1;W<T.train;W++){let it=tt(T.p,T.s-k*W*G*T.k,0);Y&&X(Y,it[0],it[1],it[2],T.k,it[3]+(k<0?Math.PI:0)+(T.m==="etrain"?Math.PI:0),-9,0,T.m==="loco"?Ft[W%4]:wt,wt,13,.5)}}}}Bd(v),qd(),Yd(),Zd(v),Vd(v),Me&&Me.flush();for(let T in te)te[T].dyn&&Ue(te[T]);mt.instanceCount=gt,H.needsUpdate=!0}let Dt=(v,b,T)=>{let M=(b-v+Math.PI*3)%(Math.PI*2)-Math.PI;return v+M*Math.min(1,T)},zt=[],$t="",re=[],ge="",Xt=1,fe=[],Me=null,Fe=!1,Ie=new Float32Array(13).fill(-9),on=()=>{Fe||!t.figure||(Fe=!0,t.figure("folk").then(v=>{Me=Md(v,{mesh:P,own:m,small:e}),Pe()}).catch(()=>{}))},kt=(v,b)=>{let T="$"+v;if(te[T])return te[T];let M=te[v],D=an(v,b,!0);return D.dyn=!0,te[T]=D,M?te[v]=M:delete te[v],D},dn=()=>Ze(.6*Kt.d/40,.6,1.15);function Se(v,b,T,M,D,k,z,K=1){if(!Me)return;let Y=Nh(ue?ue.t:0),G=Math.cos(D),W=Math.sin(D),it=.46*M;for(let vt=0;vt<3;vt++){let ht=vt?-.3*M:.18*M,Ct=vt?vt===1?-it:it:0,yt=v+ht*G-Ct*W,Mt=b+ht*W+Ct*G;Me.add(Y[vt],yt,Mt,T,M*(vt===1?.96:1),D+(k===Wi?(vt-1)*.18:0),k,z+vt*1.9),K&&ct(yt,Mt,T,.24*M)}}function Ei(){let v=[],b={};for(let[T,M]of In){if(!(M.t1<0)||M.m==="blades"||M.m==="vanes"||M.m==="sails"||M.m==="wheel")continue;let D=bs.exec(T);if(!D||D[1]==="wo"&&!T.endsWith(".0")||D[1]==="ccs"||D[1][0]==="o"&&D[1]!=="oilst")continue;let k=D[1]+D[2];(b[k]=(b[k]||0)+1)>2||v.push({x:M.x,y:M.y,z:M.z,a:+D[2],k:T,tree:D[1]==="wo"||D[1]==="wet",n:v.length})}return v}let de=null,Ri=-1,Mn=[],mi=(v,b,T)=>{if(!de||de.w!==v||!T)return T;if(b<de.t1){let M=de.q;return[M[0],M[1],M[2],Math.atan2(d.position.y-M[1],d.position.x-M[0]),1,0,b<de.t0+1.5?Ms:Wi]}return v.phase!==void 0&&!v.stay&&(v.phase-=de.t1-de.t0),de=null,v.stay?T:Uh(v,b)||T};function Te(v,b){let T=null,M=1;if(Kt.d>70)return T;for(let D of Mn){let[,k,z,K,Y]=D,[G,W]=Ts.project(k,z,K+Y*.5),it=Y/2/(2*Math.tan(d.fov*Math.PI/360)/Ye*Math.hypot(d.position.x-k,d.position.y-z,d.position.z-K)),vt=Math.max(Math.abs(v-G)/Math.max(15,it*.7),Math.abs(b-W)/Math.max(20,it*1.15));vt<M&&(M=vt,T=D)}return T}function ln(v){let b=h.uT.value,[T,M,D,k]=v;return de&&de.w!==T&&!de.w.stay&&de.w.phase!==void 0&&(de.w.phase-=Math.min(b,de.t1)-de.t0),de={w:T,q:[M,D,k],h:v[4],t0:b,t1:b+7},Pe(),{a:Ri,m:T.m,ride:T.ride}}let Xe=null;function qe(v,b=1){if(!(v>=0)){Xe&&!Xe.t1&&(Xe.t1=h.uT.value),Pe();return}if(!ue||Xe&&Xe.i===v&&!Xe.t1)return;let T=Nr(v,0),M=u.towns[v],D=M.b.slice(0,ys(M,ue.areas[v])),k=Math.cos(M.a/1e3),z=Math.sin(M.a/1e3),K=Ra(v).slice(0,4),Y=[],G=[],W=[],it=e?18:26,vt=(ht,Ct,yt,Mt)=>ht.every(Tt=>Math.hypot(Tt[0]-Ct,Tt[1]-yt)>Mt);for(let ht=0,Ct=-3;Ct<=4.4;Ct+=.38)for(let yt=-4.4;yt<=4.4;yt+=.38,ht++){let Mt=T[0]+yt+.2*(_t(ht,51)-.5),Tt=T[1]+Ct+.2*(_t(ht,52)-.5),Gt=Math.hypot(Mt-T[0],Tt-T[1]);if(Gt<1.05||Gt>4.6||!ut(Mt,Tt))continue;let qt=Gt+(Ct<0?-1.1*Ct:0),Qt=!0;for(let _e of D){let Oe=Mt-_e[0]/100,be=Tt-_e[1]/100;if(Math.max(Math.abs(Oe*k+be*z),Math.abs(be*k-Oe*z))<1.24){Qt=!1;break}Math.abs(Oe)<1.5&&be>0&&be<3.6&&(qt+=(3.6-be)*.7)}Qt&&vt(K,Mt,Tt,.55)&&Y.push([Mt,Tt,qt])}if(Y.sort((ht,Ct)=>ht[2]-Ct[2]),b!==2)for(let[ht,Ct]of Y){if(W.length>4)break;Math.hypot(ht-T[0],Ct-T[1])>1.5&&Ct>T[1]-.4&&vt(W,ht,Ct,1.35)&&W.push([ht,Ct,Ws(ht,Ct)])}for(let[ht,Ct]of Y){if(G.length>=it)break;if(!vt(G,ht,Ct,.5)||!vt(W,ht,Ct,.36))continue;let yt=G.length,Mt=Math.atan2(Ct-T[1],ht-T[0]);G.push(Object.assign([ht,Ct],Dh(ue.t,yt+37*v,ue.areas[v].age),{stay:!0,x:ht,y:Ct,z:Ws(ht,Ct)+.03,a:Mt+Math.PI,far:[ht+1.9*Math.cos(Mt),Ct+1.9*Math.sin(Mt)],act:b===2?Wi:[Sa,Ms,Wi,Sa,Ms][yt%5],late:.9*_t(yt,53)}))}Xe={i:v,P:G,F:W,t0:h.uT.value},Pe()}function cn(v,b,T){if(!Xe)return;let M=Xe,D=M.t1?Ze((v-M.t1)/1.8,0,1):0;if(D>=1){Xe=null;return}if(M.i!==T)return;for(let z of M.P){let K=Ze((v-M.t0-z.late)/1.7,0,1);if(K<=0)continue;let Y=ze?1:D?1-D:K,G=Y<1&&Y>0,W=[ae(z.far[0],z.x,Y),ae(z.far[1],z.y,Y),z.z,z.a+(D?Math.PI:0),1,0,G?Vs:z.act];W=mi(z,v,W);let it=b*1.06*z.k*Ze(Y*4,.2,1);Mn.push([z,W[0],W[1],W[2],it]),Me.add(z.m,W[0],W[1],W[2],it,W[3],W[6],W[6]===Vs?v*7+z.phase:W[6]===Sa?v*6+z.phase:v*4.4+z.phase,z.c,T),ct(W[0],W[1],W[2],.24*it)}let k=b*1.12;M.F.forEach((z,K)=>{let Y=(ze?1:Ze((v-M.t0-.12*K)/.5,0,1))*(1-D);Y>0&&X(kt("dannebrog",10),z[0],z[1],z[2]-(1-Y)*2.8*k,k,.22*Math.sin(v*1.7+K*1.3)+.1*Math.sin(v*4.1+K),-9,0,wt,wt,13,.5)})}let Gn=v=>{let b="st$"+v;if(te[b])return te[b];let T=te[v],M=an(v,v==="puff"?140:60,!0);return M.dyn=!0,te[b]=M,T?te[v]=T:delete te[v],M};function wa(v,b,T,M){let D=Xe&&Xe.i===M&&!Xe.t1;if(Xt=ze?D?0:1:Xt+((D?0:1)-Xt)*(1-Math.exp(-v*2.6)),!re.length)return;Id(re,v,Mn.filter(z=>z[5]===Vs),z=>!!de&&de.w===z.who&&b<de.t1);let k=(1-qi(78,116,Kt.d))*Xt;if(!(k<.02))for(let z of re){let[K,Y,G]=z.p,W=z.z+.045,it=Math.cos(G),vt=Math.sin(G),ht=k*(ze?1:z.big),Ct=z.who||(z.who=Object.assign(Dh(ue.t,z.id,ue.areas[M].age),{stay:!0,ride:z.k==="bikeb"?"bike":z.k})),yt=T*Ct.k*ht;if(z.k.includes("bike")){let Tt=z.k==="boxbike",Gt=Tt?.165:.09;yt=T*(.95+.1*(Ct.phase/9))*ht,X(Gn(z.k),K,Y,W,yt,G,-9,0,z.c,wt,M,.5),Me.add(Ct.m,K-it*Gt*yt,Y-vt*Gt*yt,W,yt,G,Ch,z.way*3.1/yt,Ct.c,M),ct(K,Y,W-.02,-.27*yt),Mn.push([Ct,K,Y,W+.1,yt,Ch]),Tt&&Me.add(z.id%2?"girl0":"boy3",K+it*.27*yt,Y+vt*.27*yt,W+.13*yt,yt*.6,G,kl,0,z.c,M);continue}let Mt=z.size*ht;X(Gn(z.k),K,Y,W,Mt,G,-9,0,z.c,wt,M,.5);for(let Tt of z.len>.8?[-.27,.27]:[0])ct(K+it*Tt*z.len,Y+vt*Tt*z.len,W-.02,-(z.len>.8?.3:.32)*ht);if(z.k==="cart"&&(Me.add(Ct.m,K-it*.062*Mt,Y-vt*.062*Mt,W+.093*Mt,yt*.96,G,kl,0,Ct.c,M),Mn.push([Ct,K-it*.062*Mt,Y-vt*.062*Mt,W+.06*Mt,yt,kl])),z.smoke&&Kt.d<72)for(let Tt=0;Tt<4;Tt++){let Gt=((ze?.2:b*.8)+Tt/4+z.id*.37)%1,qt=z.len*.5+.015+Gt*(.06+.2*z.now),Qt=(z.k==="lorry"||z.k==="bus"?.4:.56)+.26*Gt;X(Gn("puff"),K-it*qt+.02*Math.sin(Gt*9+z.id),Y-vt*qt+.02*Math.cos(Gt*8+z.id),W+.05+.17*Gt,(.024+.04*Gt)*Math.min(1,(1-Gt)*2.4)*ht,0,-9,0,[Qt,Qt*.985,Qt*.96],wt,M,.5)}}}function Bd(v){if(Mn.length=0,Ri=-1,Kt.d>150||(on(),!Me))return;let b=h.uT.value,T=-1,M=1e9;u.towns.forEach((G,W)=>{let it=Math.hypot(Kt.x-G.c[0]/100,Kt.y-G.c[1]/100)/(G.R/100);it<M&&(M=it,T=W)});let D=ue.areas[T],k=M<2.2?[T,D.age,ue.t,ys(u.towns[T],D),D.k.coal?1:0].join():"";k!==$t&&($t=k,zt=k?Td(u.towns[T],D,T,e,ue.t,ut,Ht):[]);{let G=k?ys(u.towns[T],D):0,W=k?[T,G,ue.t,D.ride||0].join():"";W!==ge&&(ge=W,re=W?Cd(Rd(u.towns[T],G,ut),T,ue.t,D.ride||0,e):[])}let z=dn();if(zt.length){let G=b<Ie[T];Ri=T;for(let W of zt){let it=mi(W,b,Uh(W,b));if(!it)continue;let vt=z*W.k*Ze(it[4],.2,1);Mn.push([W,it[0],it[1],it[2],vt,it[6]]),Me.add(W.m,it[0],it[1],it[2],vt,it[3],G?Sa:it[6],G?b*7+W.phase:it[6]===Vs?it[5]*9.6/z:b*(it[6]===Ms?5:4)+W.phase,W.c,T),ct(it[0],it[1],it[2],.24*vt)}}Ri=T,wa(v,b,z,T),cn(b,z,T);let K=Lr&&Lr.filter(G=>G.site&&G.state==="work"),Y=0;for(let G of fe){if(Y>8)break;let W=In.get(G.k);if(!W||W.t0<b||K&&!K.some(ht=>G.k.startsWith(ht.site))||Math.hypot(G.x-Kt.x,G.y-Kt.y)>Kt.d*.5)continue;Y++;let it=_t(G.n,3)*6.28;G.tree||X(kt("crane",24),G.x+1.25*Math.cos(it),G.y+1.25*Math.sin(it),G.z,1.15,b*.22+it,-9,0,wt,wt,13,.5);let vt=Nh(ue.t);for(let ht=0;ht<5;ht++){let Ct=it+.9+ht*1.13+.1*Math.sin(b*.3+ht*2.1),yt=1.05+.28*_t(G.n*7+ht,4),Mt=G.x+yt*Math.cos(Ct),Tt=G.y+yt*Math.sin(Ct);Me.add(vt[(G.n+ht)%3],Mt,Tt,G.z+.02,z*1.05,Ct+Math.PI+.25*(_t(ht,G.n)-.5),G.tree||ht%3===2?_d:zl,b*(4.6+_t(ht,5))+ht*2.2),ct(Mt,Tt,G.z+.02,.25*z)}}}let zd={flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},pn=null;function kd(v,b){if(v==="crew")return on(),pn={P:[],crew:!0,big:1.18,w:1,x:Kt.x,y:Kt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},Pe(),!0;let T=(v==="wind"?b>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:zd[v]||[[v]]).map(([z,K=0,Y=0,G=0,W=1])=>({m:z,x:K,y:Y,z:G,s:W}));if(T.some(z=>!n.models[z.m]))return pn=null,!1;let M=0,D=0;for(let z of T){let[K,Y]=Lh(n,s,z.m);M=Math.max(M,z.z+K*z.s),D=Math.max(D,Math.hypot(z.x,z.y)+Y*z.s)}let k=new Map;for(let z of T)k.set(z.m,(k.get(z.m)||0)+1);for(let[z,K]of k)if(!te["h$"+z]){let Y=te[z],G=an(z,K+4,!0);G.dyn=!0,te["h$"+z]=G,Y?te[z]=Y:delete te[z]}return pn={P:T,big:Math.max(M,D*1.25),w:M>D*3?1.45:1,x:Kt.x,y:Kt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},Pe(),!0}function Vd(v){let b=pn;if(!b)return;let T=h.uT.value,M=ze?1:1-Math.exp(-v*26);b.k+=((b.on?1:0)-b.k)*(ze?1:1-Math.exp(-v*15)),b.on&&(b.x=ae(b.x,b.gx,M),b.y=ae(b.y,b.gy,M));let D=.48*Math.hypot(d.position.x-b.x,d.position.y-b.y,d.position.z)/Ye,k=b.yaw+(ze?0:.22*Math.sin(T*1.4)),z=(e?64:78)*b.w*D/b.big*Math.max(.001,b.k),K=b.x,Y=b.y,G=.7+z*b.big*(ze?.12:.12+.03*Math.sin(T*5)),W=D*(e?17:21)*b.k;if(b.to){b.p=Math.min(1,(b.p||0)+(ze?1:v*3.2));let ht=b.p*b.p*(3-2*b.p);if(K=ae(K,b.to.x,ht),Y=ae(Y,b.to.y,ht),G=ae(G,b.to.z,b.p*b.p),z=ae(z,b.to.s,ht),W*=1-ht,b.p>=1){pn=null;return}}else if(!b.on&&b.k<.02&&b.end){pn=null;return}let it=Math.cos(k),vt=Math.sin(k);for(let ht of b.P){let Ct=te["h$"+ht.m];Ct&&Ct.c<Ct.cap&&X(Ct,K+(ht.x*it-ht.y*vt)*z,Y+(ht.x*vt+ht.y*it)*z,G+ht.z*z,z*ht.s,k,-9,0,wt,wt,13,.5)}b.crew&&Se(K,Y,G,z*1.05,k,Ms,T*5,0),W>.05&&X(kt("ring",2),K,Y,.95,W,0,-9,0,wt,wt,13,.5),ct(K,Y,.7,z*b.big*.34)}let ql=null,Aa=0,Ir="",Yl=["",null],Ta=null,Lr=null,kh=v=>Array.from(v,b=>b?1:0).join("");function Vh(v){let b=kh(v);return Yl[0]!==b&&(j(),ql=ql||Dd(V,O,U,s["nb.P"],s["nb.I"]),Yl=[b,ql(v)]),Yl[1]}function Gd(v,b){if(!v){Aa=0,Ir="",b&&(h.uReal.value=0),Pe();return}let T=kh(v);if(T===Ir)return;let M=Vh(v),D=!Ir||b;h.uRealG.value=[...Ir].some((k,z)=>k==="1"&&T[z]==="0")?1:0,Ir=T;for(let k=0;k<M.length;k++)at[2*k]=D?M[k]:at[2*k+1],at[2*k+1]=M[k];Z.needsUpdate=!0,h.uRealK.value=D?1:0,Aa=1,b&&(h.uReal.value=1),Pe()}let Hs=v=>{let b=u.towns[v].c,T=Hl[v],M=h.uFar.value;return[b[0]/100+T[0]*M,b[1]/100+T[1]*M,1+T[2]*M]},Gh={},Qi=v=>Gh[v]=Gh[v]||Lh(n,s,v),Kl=[],Hh=v=>{if(Kl[v]!==void 0)return Kl[v];let b=u.towns[v],T=h.uTown.value[v].z-1.5,M=-1.2,D=-1;for(let k of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let z of[1]){let K=0;for(let[Y,G]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])Ur(b.c[0]/100+(T*Y+G)*Math.cos(k),b.c[1]/100+(T*Y+G)*Math.sin(k))===v&&(K+=z);K>D&&(D=K,M=k)}return Kl[v]=M},Wh=new Map,Ws=(v,b)=>{let T=Math.round(v*2)*2048+Math.round(b*2),M=Wh.get(T);if(M===void 0){let D=s["dk.P"],k=v*32767/450,z=b*32767/450,K=1e18,Y=0;for(let G=0;G<D.length;G+=3){let W=(D[G]-k)**2+(D[G+1]-z)**2;W<K&&(K=W,Y=G)}M=K<(3*32767/450)**2?D[Y+2]*8/32767:0,Wh.set(T,M)}return M},Zl=[],$l={},Hd=[[1,.74,.24],[.72,.79,.9]],Wd=[.24,.15,.07],Xd=v=>{if($l[v]!==void 0)return $l[v];let b=u.towns[v],T=h.uTown.value[v].z-1.5,M=Hh(v),D=-2.5,k=-1;for(let z of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(z-M),Math.cos(z-M)))<.75)continue;let K=0;for(let[Y,G]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])Ur(b.c[0]/100+Hl[v][0]+(T*Y+G)*Math.cos(z),b.c[1]/100+Hl[v][1]+(T*Y+G)*Math.sin(z))===v&&K++;K>k&&(k=K,D=z)}return $l[v]=D};function qd(){if(!Zl.length)return;let v=h.uT.value,b={},T=2*Math.tan(d.fov*Math.PI/360)/Ye,M=d.matrixWorld.elements,D=(e?1:1.4)*Ze(h.uFar.value*1.6-.4,0,1);for(let k of Zl){let z=Nd[k.k];if(!z)continue;let K=b[k.a]=(b[k.a]??-1)+1,Y=Xd(k.a),G=Hs(k.a),W=(h.uTown.value[k.a].z-1.5)*G[2],it=Math.hypot(d.position.x-G[0],d.position.y-G[1],d.position.z),vt=Math.max(1.05,(e?31:47)*T*it/1.76),ht=W*1.06+.9*vt+.7*(1-h.uFar.value),Ct=G[0]+ht*Math.cos(Y)-K*1.45*vt*Math.sin(Y),yt=G[1]+ht*Math.sin(Y)+K*1.45*vt*Math.cos(Y),Mt=0,Tt=0;for(let[be,tn=0,Be=0,ke=0]of z){let Je=Qi(be);Mt=Math.max(Mt,ke+Je[0]),Tt=Math.max(Tt,Math.hypot(tn,Be)+Je[1])}let Gt=Ws(Ct,yt),qt=Math.min(1.45/Mt,.86/Tt),Qt=ae(.55,.16,h.uFar.value)+(ze?0:.3*Math.sin(v*.55+k.a)),_e=Math.cos(Qt),Oe=Math.sin(Qt);ct(Ct,yt,Gt,.78*vt),X(kt("plinth",16),Ct,yt,Gt,vt,0,-9,0,wt,wt,13,.5);for(let[be,tn=0,Be=0,ke=0]of z){let Je=Ct+(tn*_e-Be*Oe)*qt*vt,gi=yt+(tn*Oe+Be*_e)*qt*vt,Qs=Gt+(.31+ke*qt)*vt,Zh=qt*vt/(Cn.has(be)?1+h.uFar.value:1);if(X(kt(be,60),Je,gi,Qs,Zh,Qt,-9,0,Hd[k.first?0:1],wt,77,.5),D>0)for(let fp of[-1,1])for(let dp of[-1,1]){let pp=D*T*it,mp=.22*vt,ic=sc=>pp*(fp*M[sc]+dp*M[4+sc])-mp*M[8+sc];X(kt(be,60),Je+ic(0),gi+ic(1),Qs+ic(2),Zh,Qt,-9,0,Wd,wt,205,.5)}}}}function Yd(){if(!Lr)return;on();let v=h.uT.value,b={},T=2*Math.tan(d.fov*Math.PI/360)/Ye;for(let M of Lr){if(M.state==="go"&&M.a!==M.b){let Mt=(Ta=Ta||Bh(u,Ji))(M.a,M.b),Tt=Ze(M.f,0,1)*Mt.len,Gt=Mt.L[Mt.L.length-1];for(let ke of Mt.L){if(Tt<=ke.p.len){Gt=ke;break}Tt-=ke.p.len}let qt=tt(Gt.p,Gt.back?Gt.p.len-Tt:Tt,0),Qt=Gt.sea||qt[4],_e=Qt?ue.t<3?"sailship":"steamship":M.kind===2?"lorry":M.kind===1?"loco":"cart",Oe=T*Math.hypot(d.position.x-qt[0],d.position.y-qt[1],d.position.z),be=Math.max(Qt?1:M.kind===1?1.35:1.8,(Qt?e?26:32:M.kind===1?e?17:22:e?25:32)*Oe/(2*Qi(_e)[1]));Qt||ct(qt[0],qt[1],qt[2],Qi(_e)[1]*be*.95);let tn=M.yaw=Dt(M.yaw??qt[3]+(Gt.back?Math.PI:0),qt[3]+(Gt.back?Math.PI:0),.14);X(kt(_e,40),qt[0],qt[1],Qt?0:qt[2],be,tn,-9,0,_e==="lorry"?Eh[6]:wt,wt,13,.5);let Be=[qt[0],qt[1],(Qt?.55:.8)*Qi(_e)[0]*be+(Qt?0:qt[2])];if(_e==="loco"){let ke=tt(Gt.p,(Gt.back?Gt.p.len-Tt:Tt)-(Gt.back?-1:1)*.66*be,0);X(kt("wagon",80),ke[0],ke[1],ke[2],be,tn,-9,0,Ft[M.id%2],wt,13,.5),Be=[ke[0],ke[1],ke[2]+.8*Qi("wagon")[0]*be]}Se(Be[0],Be[1],Be[2],(e?16:20)*Oe,-1.45,Wi,v*4+M.id,0);continue}if(M.state==="work"&&M.site&&Kt.d<150&&fe.some(Mt=>Mt.k.startsWith(M.site)))continue;if(M.state==="work"&&!M.site&&Kt.d<150){let Mt=Ra(M.a),Tt=b[M.a+"w"]=(b[M.a+"w"]??0)+1,Gt=Mt[Math.min(Mt.length-1,Tt+1)];Se(Gt[0],Gt[1],Gt[2],dn()*1.05,2.2,zl,v*4.8+M.id*2);continue}let D=u.towns[M.a],k=b[M.a]=(b[M.a]??-1)+1,z=Hh(M.a)+Math.ceil(k/2)*.62*(k%2?-1:1),K=h.uTown.value[M.a],Y=Hs(M.a),G=(K.z-1.5)*Y[2]+.6+k*.4,W=Y[0]+G*Math.cos(z),it=Y[1]+G*Math.sin(z),vt=Ws(W,it),ht=T*Math.hypot(d.position.x-W,d.position.y-it,d.position.z);if(M.state==="work"){let Mt=Qi("crane")[0],Tt=Math.max(1.3,(e?32:42)*ht/Mt);ct(W,it,vt,.34*Tt),X(kt("crane",40),W,it,vt,Tt,v*.45+M.id*2,-9,0,wt,wt,13,.5)}let Ct=Math.max(dn(),(M.state==="work"?e?27:34:e?22:28)*ht),yt=M.state==="work"?.8*Ct:0;Se(W+yt,it-yt*.4,vt,Ct,-1.45+(M.state==="work"?.9:0),M.state==="work"?zl:Wi,v*(M.state==="work"?4.8:4)+M.id*2)}}let Ea={};function Ra(v){let b=ue&&ue.areas[v],T=u.towns[v],M=b?ys(T,b):4,D=M+"";if(Ea[v]&&Ea[v].key===D)return Ea[v].l;let k=T.c,z=T.b.slice(0,M).map(it=>[it[0]/100,it[1]/100]),K=[],Y=k[0]/100,G=k[1]/100;for(let it=-7;it<=5;it+=.45)for(let vt=-7;vt<=7;vt+=.45){let ht=Y+vt,Ct=G+it,yt=ut(ht,Ct)&&ut(ht-.5,Ct)&&ut(ht+.5,Ct)&&ut(ht,Ct-.4),Mt=Math.hypot(vt,it*1.15);if(yt){for(let[Tt,Gt]of z){let qt=Math.abs(ht-Tt),Qt=Ct-Gt;if(Math.max(qt,Math.abs(Qt))<1.62){yt=!1;break}qt<1.7&&Qt>0&&Qt<4.6&&(Mt+=(4.6-Qt)*1.1)}yt&&K.push([Mt,ht,Ct])}}K.sort((it,vt)=>it[0]-vt[0]);let W=[];for(let[,it,vt]of K)if(W.every(ht=>Math.hypot(ht[0]-it,ht[1]-vt)>1.15)&&W.push([it,vt,Ws(it,vt)+.03]),W.length>5)break;return W.length||W.push([Y,G,k[2]/100]),Ea[v]={key:D,l:W},W}let Nr=(v,b)=>{let T=Ra(v);return T[Math.min(T.length-1,b)]},Xs=new Map,Ca=[],Kd=(v,b,T)=>{let M=(Ta=Ta||Bh(u,Ji))(v,b),D=Ze(T,0,1)*M.len,k=M.L[M.L.length-1];for(let K of M.L){if(D<=K.p.len){k=K;break}D-=K.p.len}let z=tt(k.p,k.back?k.p.len-D:D,0);return{q:z,yaw:z[3]+(k.back?Math.PI:0),wet:k.sea||z[4]}};function Zd(v){if(!Ca.length)return;let b=h.uT.value,T=2*Math.tan(d.fov*Math.PI/360)/Ye,M=h.uFar.value;for(let D of Ca){let k=Xs.get(D.id);(!k||k.P!==D.P)&&(k&&k.gone(),k=Sd(D.P,{mesh:P,own:m,scene:f}),k.ready(),Xs.set(D.id,k));let z=(e?58:80)*(D.big||1),K,Y,G,W,it,vt=!1,ht=!1,Ct=(yt,Mt,Tt)=>Math.max(1.22,z*ae(1,1.15,M)*T*Math.hypot(d.position.x-yt,d.position.y-Mt,d.position.z-Tt));if(D.b!==void 0&&D.b!==D.a){let yt=Kd(D.a,D.b,D.f);[K,Y,G]=yt.q,vt=!!yt.wet,W=yt.yaw,ht=!0,it=Ct(K,Y,G);let Mt=Nr(D.a,D.k||0),Tt=Nr(D.b,D.k||0),Gt=Ze(D.f*14,0,1),qt=Ze((1-D.f)*14,0,1);if(Gt<1&&(K=ae(Mt[0],K,Gt),Y=ae(Mt[1],Y,Gt),G=ae(Mt[2],G,Gt)),qt<1&&(K=ae(Tt[0],K,qt),Y=ae(Tt[1],Y,qt),G=ae(Tt[2],G,qt)),vt){let Qt=ue.t<3?"sailship":ue.t<10?"steamship":"ferry",_e=Math.max(1.2,it*.95/Qi(Qt)[0]);X(kt(Qt,40),K,Y,0,_e,W,-9,0,wt,wt,13,.5),G=.42*Qi(Qt)[0]*_e}}else{let yt=Nr(D.a,D.k||0),Mt=[-2.15,-2.75,-1.55,2.7][D.k||0],Tt=Hs(D.a),Gt=(h.uTown.value[D.a].z-1.5)*Tt[2];it=Ct(yt[0],yt[1],yt[2]);let qt=Tt[0]+(Gt+.35*it)*Math.cos(Mt),Qt=Tt[1]+(Gt+.35*it)*Math.sin(Mt);K=ae(yt[0],qt,M),Y=ae(yt[1],Qt,M),G=ae(yt[2],Ws(qt,Qt),M),W=Math.atan2(d.position.y-Y,d.position.x-K)+(D.turn||0)}if(k.yaw=k.yaw===void 0||ze?W:Dt(k.yaw,W,v*(ht?4:6)),D.P.walk=ht&&!vt?7.5:0,D.P.run(v,ze),D.light&&D.light(D.a),k.at=[K,Y,G,it],k.show(K,Y,G,it,k.yaw,D.a,ze),vt||ct(K,Y,G,.3*it),D.ring){let yt=.42*it;X(kt("ring",6),K,Y,G+.03,yt*(1+.05*Math.sin(b*3)),0,-9,0,wt,wt,13,.5)}}}function $d(v){Ca=v||[];let b=new Set(Ca.map(T=>T.id));for(let[T,M]of Xs)b.has(T)||(M.gone(),Xs.delete(T));Pe()}function Xh(v,b){let T=null,M=1;for(let[D,k]of Xs){if(!k.at)continue;let[z,K,Y,G]=k.at,[W,it]=Ts.project(z,K,Y+G*.5),vt=G/2/(2*Math.tan(d.fov*Math.PI/360)/Ye*Math.hypot(d.position.x-z,d.position.y-K,d.position.z-Y)),ht=Math.max(Math.abs(v-W)/Math.max(18,vt*.62),Math.abs(b-it)/Math.max(24,vt*1.1));ht<M&&(M=ht,T=D)}return T}let Dr=-1,qs=0,Jl=0;function Jd(v){let b=new Float32Array(w*E),T=[-190,-172,200,205];for(let D of u.areas[v])for(let k=0;k<E;k++){let z=T[3]-(k+.5)/E*377,K=[];for(let Y=0,G=D.length/2,W=G-1;Y<G;W=Y++){let it=D[2*W+1]/10,vt=D[2*Y+1]/10;it>z!=vt>z&&K.push((D[2*W]+(D[2*Y]-D[2*W])*(z-it)/(vt-it))/10)}K.sort((Y,G)=>Y-G);for(let Y=0;Y+1<K.length;Y+=2){let G=(K[Y]+190)/390*w,W=(K[Y+1]+190)/390*w;for(let it=Math.max(0,Math.floor(G));it<=Math.min(w-1,Math.floor(W));it++)b[k*w+it]=Math.max(b[k*w+it],Math.min(it+1,W)-Math.max(it,G))}}let M=new Float32Array(w*E);for(let D=0;D<2;D++){for(let k=0;k<E;k++)for(let z=0;z<w;z++){let K=k*w+z;M[K]=(b[k*w+Math.max(0,z-1)]+b[K]*2+b[k*w+Math.min(w-1,z+1)])/4}for(let k=0;k<E;k++)for(let z=0;z<w;z++){let K=k*w+z;b[K]=(M[Math.max(0,k-1)*w+z]+M[K]*2+M[Math.min(E-1,k+1)*w+z])/4}}for(let D=0;D<b.length;D++)C[D]=b[D]*255;F.needsUpdate=!0}let Ur=(v,b)=>{v*=10,b*=10;for(let T=0;T<13;T++)for(let M of u.areas[T]){let D=!1;for(let k=0,z=M.length/2,K=z-1;k<z;K=k++)M[2*k+1]>b!=M[2*K+1]>b&&v<(M[2*K]-M[2*k])*(b-M[2*k+1])/(M[2*K+1]-M[2*k+1])+M[2*k]&&(D=!D);if(D)return T}return-1};function Qd(v,b,T,M=9){let D=Ur(v,b);if(D>=0&&(!T||T[D]))return D;let k=-1,z=M*10;v*=10,b*=10;for(let K=0;K<13;K++)if(!(T&&!T[K])){for(let Y of u.areas[K])for(let G=0;G<Y.length;G+=4){let W=Math.hypot(Y[G]-v,Y[G+1]-b);W<z&&(z=W,k=K)}for(let Y of u.towns[K].s.O){let G=Math.hypot(Y[0]/10-v,Y[1]/10-b)*.8;G<z&&(z=G,k=K)}}return k>=0?k:D}let zn=2,Ye=2,We={l:0,r:0,t:0,b:0},Ys=[0,0],jd=[...u.areas.flatMap(v=>v.flatMap(b=>{let T=[];for(let M=0;M<b.length;M+=16)T.push([b[M]/10,b[M+1]/10]);return T})),[h.uFrame.value.x,h.uFrame.value.y],[h.uFrame.value.x,h.uFrame.value.w],[h.uFrame.value.z,h.uFrame.value.y],[h.uFrame.value.z,h.uFrame.value.w]],qh="",Ql=null;function jl(){let v=[zn,Ye,We.l,We.r,We.t,We.b].join();if(v===qh)return{...Ql};let b=Math.max(120,zn-We.l-We.r)*.965,T=Math.max(120,Ye-We.t-We.b)*.955,M=53,D=Ye/(2*Math.tan(d.fov*Math.PI/360)),k=Math.sin(M*Math.PI/180),z=Math.cos(M*Math.PI/180),K=-13,Y=14,G=700;for(let W=0;W<14;W++){let it=9,vt=-9,ht=9,Ct=-9;for(let[yt,Mt]of jd){let Tt=G+z*(Mt-Y),Gt=(yt-K)/Tt,qt=k*(Mt-Y)/Tt;it=Math.min(it,Gt),vt=Math.max(vt,Gt),ht=Math.min(ht,qt),Ct=Math.max(Ct,qt)}K+=(it+vt)/2*G,Y+=(ht+Ct)/2*G/k,G*=Math.max((vt-it)*D/b,(Ct-ht)*D/T)}return qh=v,Ql={x:K,y:Y,d:G,az:0,el:M},{...Ql}}let Kt={x:-13,y:14,d:800,az:0,el:53},ee={...Kt},tp=null,Ks=v=>v<45?ae(26,33,qi(22,45,v)):ae(33,53,qi(45,330,v));function ep(v){let b=v.flatMap(W=>u.areas[W].flatMap(it=>{let vt=[];for(let ht=0;ht<it.length;ht+=16)vt.push([it[ht]/10,it[ht+1]/10]);return vt})),T=Math.max(120,zn-We.l-We.r)*.94,M=Math.max(120,Ye-We.t-We.b)*.9,D=Ye/(2*Math.tan(d.fov*Math.PI/360)),k=0,z=0,K=300,Y=50;for(let[W,it]of b)k+=W/b.length,z+=it/b.length;for(let W=0;W<14;W++){Y=Ks(K);let it=Math.sin(Y*Math.PI/180),vt=Math.cos(Y*Math.PI/180),ht=9,Ct=-9,yt=9,Mt=-9;for(let[Tt,Gt]of b){let qt=Math.max(20,K+vt*(Gt-z)),Qt=(Tt-k)/qt,_e=it*(Gt-z)/qt;ht=Math.min(ht,Qt),Ct=Math.max(Ct,Qt),yt=Math.min(yt,_e),Mt=Math.max(Mt,_e)}k+=(ht+Ct)/2*K,z+=(yt+Mt)/2*K/it,K*=Math.max((Ct-ht)*D/T,(Mt-yt)*D/M)}let G=jl();return K>G.d*.96?G:{x:k,y:z,d:Math.max(60,K),az:0,el:Y}}let Pa=0,ws=0,ji=!1,Yh=v=>{ji=!1,Object.assign(ee,jl()),v&&Object.assign(Kt,ee),Dr=-1,qs=0,Pe()};function np(v,b=1,T=!1,M){ji=!1;let D=u.towns[v],k=Math.max(120,zn-We.l-We.r),z=Math.max(120,Ye-We.t-We.b),K=Math.tan(d.fov*Math.PI/360),Y=Math.max(D.R/100,7)+4,G=Math.max(2.15*Y*Ye/(2*K)/k,2*Y*.62*Ye/(2*K)/z)*b;Object.assign(ee,{x:D.c[0]/100,y:D.c[1]/100,d:G,az:0,el:Ks(G)-3},M),T&&Object.assign(Kt,ee),Pe()}function Ia(){let v=jl();ee.d=Ze(ee.d,16,v.d*1.12);let b=1-Ze(ee.d/v.d,0,1);ee.x=Ze(ee.x,ae(v.x,-185,b**.6),ae(v.x,185,b**.6)),ee.y=Ze(ee.y,ae(v.y,-165,b**.6),ae(v.y,195,b**.6))}function ip(){let v=Kt.az*Math.PI/180,b=Kt.el*Math.PI/180,T=Kt.x-Math.sin(v)*Math.cos(b)*Kt.d,M=Kt.y-Math.cos(v)*Math.cos(b)*Kt.d,D=Math.sin(b)*Kt.d+1;d.position.set(T,M,D),d.up.set(0,0,1),d.lookAt(Kt.x,Kt.y,1),d.near=Math.max(.5,Kt.d*.06),d.far=Kt.d*9+500,h.uNear.value=d.near,d.aspect=zn/Ye,d.setViewOffset(zn,Ye,Ys[0],Ys[1],zn,Ye),d.updateProjectionMatrix(),d.updateMatrixWorld(),d.matrixWorldInverse.copy(d.matrixWorld).invert(),h.uVP.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),h.uEye.value.copy(d.position),h.uFog.value.set(Kt.d*1.25+20,Kt.d*4.2+260);let k=d.matrixWorld.elements;h.uRight.value.set(k[0],k[1],k[2]),h.uUp.value.set(k[4],k[5],k[6])}let La=new et;function ts(v,b,T=.62){La.set(v/zn*2-1,1-b/Ye*2,.5).unproject(d).sub(d.position);let M=(T-d.position.z)/La.z;return M>0?[d.position.x+La.x*M,d.position.y+La.y*M]:null}let ii=new Map,es=0,sp=null,As=!1,Na=v=>{let b=i.getBoundingClientRect();return[v.clientX-b.left,v.clientY-b.top]},rp=v=>{As&&(i.setPointerCapture?.(v.pointerId),ii.set(v.pointerId,Na(v)),es=0,sp=null,tp=null,ws=0,i.classList.add("drag"))},ap=v=>{let b=Na(v);if(!ii.has(v.pointerId)){if(v.pointerType==="mouse"&&t.onHover){let M=ts(...b);t.onHover(M?Ur(...M):-1,...b)}return}let T=ii.get(v.pointerId);if(ii.size===1){let M=b[0]-T[0],D=b[1]-T[1];if(es+=Math.abs(M)+Math.abs(D),es<5&&v.pointerType!=="mouse")return;if(v.buttons&2||v.shiftKey)ee.az=Ze(ee.az+M*.25,-70,70),ee.el=Ze(ee.el+D*.18,22,74),Kt.az=ee.az,Kt.el=ee.el;else{let k=ts(...T),z=ts(...b);k&&z&&(ee.x+=k[0]-z[0],ee.y+=k[1]-z[1],Ia(),Kt.x=ee.x,Kt.y=ee.y)}ii.set(v.pointerId,b)}else if(ii.size===2){let M=[...ii].find(([it])=>it!==v.pointerId)[1],D=Math.hypot(b[0]-M[0],b[1]-M[1]),k=Math.hypot(T[0]-M[0],T[1]-M[1])||1,z=Math.atan2(b[1]-M[1],b[0]-M[0]),K=Math.atan2(T[1]-M[1],T[0]-M[0]);es+=9;let Y=[(b[0]+M[0])/2,(b[1]+M[1])/2],G=ts(...Y);tc(k/D,G,!0);let W=(z-K)*180/Math.PI;W>180&&(W-=360),W<-180&&(W+=360),ee.az=Ze(ee.az+W*.8,-70,70),Kt.az=ee.az,ii.set(v.pointerId,b)}es>=5&&(ji=!0),Pe()};function tc(v,b,T){let M=ee.d;ee.d*=v,Ia();let D=1-ee.d/M;b&&D>0&&(ee.x+=(b[0]-ee.x)*D,ee.y+=(b[1]-ee.y)*D),Ia(),Math.abs(ee.az)<71&&(ee.el=Ks(ee.d)),T&&Object.assign(Kt,ee),ji=!0,Pe()}let op=v=>{if(!ii.has(v.pointerId))return;let b=Na(v);if(ii.delete(v.pointerId),i.classList.remove("drag"),es<6&&As&&t.onHero){let T=Xh(...b);if(T){t.onHero(T);return}}if(es<6&&As&&t.onFolk){let T=Te(...b);if(T){t.onFolk(ln(T));return}}if(es<6&&As&&t.onPick){let T=ts(...b);if(T){let M=-1,D=1e9;u.towns.forEach((k,z)=>{let K=Hs(z),Y=Math.hypot(T[0]-K[0],T[1]-K[1]-1)/(k.R/100);Y<D&&(D=Y,M=z)}),t.onPick(D<1.15?M:Ur(...T),...b)}}},lp=v=>{As&&(v.preventDefault(),tc(Math.exp(Ze(v.deltaY,-120,120)*(v.ctrlKey?.006:.0016)),ts(...Na(v))))};i.addEventListener("pointerdown",rp),i.addEventListener("pointermove",ap),i.addEventListener("pointerup",op),i.addEventListener("pointercancel",v=>{ii.delete(v.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>t.onHover&&t.onHover(-1)),i.addEventListener("wheel",lp,{passive:!1}),i.addEventListener("contextmenu",v=>As&&v.preventDefault());let si=1,Da=0,ns=0,Zs=0,ec=0,Ua=!0,ze=!!t.still,is=t.night?1:0,$s=is,Js=null,Fa=!1,Oa=(v,b,T,M)=>M.set(ae(v[0],b[0],T),ae(v[1],b[1],T),ae(v[2],b[2],T));function cp(){let v=is;if(Js){let b=(h.uT.value-Js.t)/Js.d;if(b>=1)Js=null;else{let T=qi(.18,.42,b)*(1-qi(.66,.92,b));v=is<.5?T*.92:1-T}}if(h.uMix.value=v,Oa(Yi.sunC,Gl.sunC,qi(0,.8,v),h.uSunC.value),Oa(Yi.sky,Gl.sky,v,h.uSkyC.value),Oa(Yi.gnd,Gl.gnd,v,h.uGndC.value),Oa(Yi.haze,Gl.haze,v,h.uHaze.value),v>.02&&v<.98){let b=Math.sin(v*Math.PI);h.uSunC.value.multiply(new et(1+.1*b,1-.18*b,1-.42*b)),h.uHaze.value.multiply(new et(1+.3*b,1-.02*b,1-.18*b))}}function Kh(v){ws&&(Pa+=(ws-Pa)*(1-Math.exp(-v*2.2)),Math.abs(Math.log(ee.d/Kt.d))<.012&&Math.hypot(ee.x-Kt.x,ee.y-Kt.y)<Kt.d*.01&&(ws=0)),h.uT.value+=v;let b=h.uT.value,T=1-Math.exp(-v*(ws?Pa:4.2));ze&&(Object.assign(Kt,ee),is=$s);let M=ws?.42*Math.hypot(ee.x-Kt.x,ee.y-Kt.y):0;Kt.d*=Math.exp(Math.log((ee.d+M)/Kt.d)*T),Kt.x=ae(Kt.x,ee.x,T),Kt.y=ae(Kt.y,ee.y,T),Kt.az=ae(Kt.az,ee.az,T),Kt.el=ae(Kt.el,M>1?Ks(ee.d+M):ee.el,T);{let D=ze?1:T,k=(We.r-We.l)/2,z=(We.b-We.t)/2;Ys=[ae(Ys[0],k,D),ae(Ys[1],z,D)]}if(is=Math.abs($s-is)<.004?$s:ae(is,$s,1-Math.exp(-v*3)),h.uSel.value=ae(h.uSel.value,qs,ze?1:1-Math.exp(-v*7)),h.uPaint.value=ae(h.uPaint.value,Jl,ze?1:1-Math.exp(-v*11)),h.uPaint.value<.004&&!Jl&&(h.uPaint.value=0),h.uReal.value=ae(h.uReal.value,Aa,ze?1:1-Math.exp(-v*2.4)),h.uReal.value<.004&&!Aa&&(h.uReal.value=0),h.uRealK.value=ze?1:Math.min(1,h.uRealK.value+v/1.7),cp(),Wl.forEach((D,k)=>{let z=(D[0]+b*.42*(1+.2*k%3)+230)%470-230;bt.P.array[k*4]=z,h.uCloud.value[k].set(z,D[1],D[2]*1.05,h.uCl.value*(1-h.uMix.value*.6))}),bt.P.needsUpdate=!0,h.uFar.value=.95*qi(150,460,Kt.d),h.uCl.value=qi(170,420,Kt.d)*(ue&&ue.clouds===0?0:.93),bt.m.visible=h.uCl.value>.01,ue&&Yt(ze?0:v),ip(),b<$i&&!ze)!bn&&(b*30|0)%4===0&&(bn=1),b-Tr>.35&&(bn=2);else if($i&&b>=$i){$i=0,bn=2;let D=Bn.length;Bn=[],D&&ba()}Er(),l.render(f,d),t.onFrame&&t.onFrame(Ts)}function Ci(v){if(Da=0,Fa||!Ua)return;let b=ns?Math.min(.05,(v-ns)/1e3):.016;if(ns&&!ze){let T=v-ns;if(T>27?Zs++:T<20&&ec++,Zs+ec>=50){let M=Math.min(devicePixelRatio||1,2);Zs>24&&si>.8?(si=Math.max(.8,si*.84),l.setPixelRatio(si),l.setSize(zn,Ye,!1)):Zs>24&&T>90&&(Ci.bad=(Ci.bad||0)+1)>1?(ze=!0,Js=null,t.onSlow&&t.onSlow()):Zs<3&&si<M&&!Ci.max&&(si=Math.min(M,si*1.12),l.setPixelRatio(si),l.setSize(zn,Ye,!1),Ci.n=(Ci.n||0)+1,Ci.n>4&&(Ci.max=1)),Zs=ec=0}}ns=v,Kh(ze?0:b),ze||(Da=requestAnimationFrame(Ci))}function Pe(){!Da&&Ua&&!Fa&&!hp&&(Da=requestAnimationFrame(Ci))}let hp=!!t.manual,nc=()=>{let v=i.getBoundingClientRect();zn=Math.max(2,Math.round(v.width)),Ye=Math.max(2,Math.round(v.height)),l.setPixelRatio(si),l.setSize(zn,Ye,!1),Pe()};si=t.ratio||Math.min(devicePixelRatio||1,e?1.75:1.5),nc(),new ResizeObserver(()=>{nc(),Ia()}).observe(i),document.addEventListener("visibilitychange",()=>{Ua=!document.hidden,ns=0,Ua&&Pe()}),i.addEventListener("webglcontextlost",v=>{v.preventDefault(),Fa=!0,t.onLost&&t.onLost()});let Pi=new et,up=()=>ue?ue.t>9?8:ue.t>4?5:0:0,Ts={map:u,set:Xl,home:Yh,visit:np,zoom:tc,cur:Kt,goal:ee,info:()=>l.info.render,get strayed(){return ji},get ratio(){return si},size:nc,pad(v,b){We={...We,...v},b&&(Ys=[(We.r-We.l)/2,(We.b-We.t)/2]),Pe()},free(v){As=v,i.style.touchAction=v?"none":""},still(v){ze=v,ns=0,Pe()},stop(v){Fa=v,ns=0,v||Pe()},night(v,b){$s=v?1:0,b&&(is=$s),Pe()},swing(v){Js=v&&!ze?{t:h.uT.value,d:v}:null},select(v){v>=0?(v!==Dr&&Jd(v),qs=1):qs=0,Dr=v,Pe()},clouds(v){h.uCl.value=v},paint(v){v&&(j(),h.uLev.value.set(v),h.uHov.value=-1),Jl=v?1:0,Pe()},hover(v){h.uHov.value=v,Pe()},at(v,b,T,M){let D=ts(v,b);return D?{a:Qd(D[0],D[1],T,M),x:D[0],y:D[1]}:{a:-1}},hold:kd,holdAt(v,b){if(!pn)return;let T=ts(v,b);pn.on=!!T,T&&(pn.gx=T[0],pn.gy=T[1],pn.new&&(pn.x=T[0],pn.y=T[1],pn.new=!1)),Pe()},letGo(v,b){if(!pn)return;if(pn.end=!0,v===void 0||v<0){pn.on=!1,Pe();return}let T=null;if(b){for(let[D,k]of In)if(D.startsWith(b)&&k.t1<0&&(T=k,!pn.first))break}let M=Hs(v);pn.to=T?{x:T.x,y:T.y,z:T.z,s:T.s}:{x:M[0],y:M[1],z:1,s:.4},Pe()},heroes:$d,heroAt(v){let b=Xs.get(v);if(!b||!b.at)return null;let[T,M,D,k]=b.at,z=Ts.project(T,M,D),K=Ts.project(T,M,D+k);return[K[0],K[1],z[1]-K[1],T,M,D,k]},hit:Xh,street(v,b=!1,T=0,M){ji=!1,T=T||Ze(28*Ye/844,17,31);let D=Nr(v,0);Object.assign(ee,{x:D[0],y:D[1]+1.4,d:T,az:0,el:Ks(T)+up()},M),b&&Object.assign(Kt,ee),Dr=-1,qs=0,Pe()},spots:Ra,glide(v){Pa=0,ws=v},look(v,b,T,M){ji=!1,Object.assign(ee,{x:v,y:b,d:T,az:0,el:Ks(T)},M),Pe()},find(v){let b=null;for(let[T,M]of In)if(T.startsWith(v)&&M.m!=="blades"&&M.m!=="vanes"&&M.m!=="sails"&&M.m!=="wheel"&&(!b||M.t1<0)&&(b=M,M.t1<0))break;return b&&[b.x,b.y,b.z]},realm:Gd,prepare:v=>{Vh(v)},crews(v){Lr=v,v||Pe()},marks(v){Zl=v||[],Pe()},frame(v,b){ji=!1,Object.assign(ee,ep(v)),b&&Object.assign(Kt,ee),Dr=-1,qs=0,Pe()},folkAt(){if(!de||h.uT.value>de.t1)return null;let v=de.q;return Ts.project(v[0],v[1],v[2]+de.h*1.12)},get near(){return Mn},askFolk:ln,feast:qe,cheer(v,b=5){Ie[v]=h.uT.value+b,Pe()},get folk(){return zt.length},get crowd(){return Me},get works(){return fe.length},town(v,b){let T=Hs(v),M=ue?ue.areas[v].age:0;return b?Pi.set(T[0],T[1]-3.4-h.uFar.value*(h.uTown.value[v].z-1.5)*.9,.4):Pi.set(T[0],T[1]+2.2+h.uFar.value*(h.uTown.value[v].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][M]*(1+h.uFar.value)),Pi.project(d),[(Pi.x*.5+.5)*zn,(.5-Pi.y*.5)*Ye,Pi.z<1]},project(v,b,T){return Pi.set(v,b,T).project(d),[(Pi.x*.5+.5)*zn,(.5-Pi.y*.5)*Ye]},step(v,b=1){for(let T=0;T<b;T++)Kh(v)},get puffs(){return xt.instanceCount},smS:Ut,smQ:dt,renderer:l,U:h};return Yh(!0),Ts}export{JM as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
