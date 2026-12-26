var Iu=0,kc=1,Lu=2;var ha=1,Nu=2,br=3,ys=0,Fn=1,gn=2,Bs=0,wr=1,Gc=2,Vc=3,Hc=4,Yo=5;var zs=100,Du=101,Uu=102,Fu=103,Ou=104,Bu=200,Ko=201,zu=202,ku=203,Wc=204,ua=205,Gu=206,Vu=207,Hu=208,Wu=209,Xu=210,qu=211,Yu=212,Ku=213,$u=214,fo=0,po=1,mo=2,xr=3,go=4,xo=5,vo=6,_o=7,Xc=0,Zu=1,Ju=2,Ri=0,qc=1,Yc=2,Kc=3,$c=4,Zc=5,Jc=6,Qc=7;var jc=300,ks=301,Ar=302,$o=303,Zo=304,Us=1e3,bi=1001,yo=1002,sn=1003,Qu=1004;var fa=1005;var Qe=1006,Jo=1007;var ii=1008;var un=1009,th=1010,eh=1011,Ms=1012,Qo=1013,gi=1014,Jn=1015,xi=1016,jo=1017,tl=1018,Gs=1020,nh=35902,ih=35899,sh=1021,rh=1022,On=1023,ki=1026,qi=1027,vi=1028,el=1029,_i=1030,nl=1031;var il=1033,da=33776,pa=33777,ma=33778,ga=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,fl=37489,xa=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,vl=37812,_l=37813,yl=37814,Ml=37815,Sl=37816,bl=37817,wl=37818,Al=37819,Tl=37820,El=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Ll=36284,va=36285,Nl=36286;var Yr=2300,Mo=2301,ho=2302,Dc=2303,Uc=2400,Fc=2401,Oc=2402;var ju=3200;var ah=0,tf=1,Qn="",Kn="srgb",Fs="srgb-linear",Kr="linear",Ne="srgb";var uo=7680;var ef=519,nf=512,sf=513,rf=514,_a=515,af=516,of=517,oh=518,lh=519,ch=35044,Tr=35048;var Ss="300 es",ei=2e3,$r=2001;function Np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Zr("canvas");return i.style.display="block",i}var ru={},vr=null;function Jr(...i){let t="THREE."+i.shift();vr?vr("log",t,...i):console.log(t,...i)}function cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=cf(i);let t="THREE."+i.shift();if(vr)vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=cf(i);let t="THREE."+i.shift();if(vr)vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qr(...i){let t=i.join(" ");t in ru||(ru[t]=!0,ne(...i))}function hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uf={[fo]:fo,[mo]:vo,[go]:go,[xr]:xo,[po]:po,[vo]:mo,[_o]:_o,[xo]:xr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,So=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Up(i,t){return(i%t+t)%t}function dc(i,t,e){return(1-e)*i+e*t}function ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pf(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ph=class ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ph.prototype.isVector2=!0;var Ae=ph,Ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],g=n[s+3],h=r[a+0],x=r[a+1],y=r[a+2],_=r[a+3];if(g!==_||l!==h||c!==x||u!==y){let m=l*h+c*x+u*y+g*_;m<0&&(h=-h,x=-x,y=-y,_=-_,m=-m);let f=1-o;if(m<.9995){let M=Math.acos(m),L=Math.sin(M);f=Math.sin(f*M)/L,o=Math.sin(o*M)/L,l=l*f+h*o,c=c*f+x*o,u=u*f+y*o,g=g*f+_*o}else{l=l*f+h*o,c=c*f+x*o,u=u*f+y*o,g=g*f+_*o;let M=1/Math.sqrt(l*l+c*c+u*u+g*g);l*=M,c*=M,u*=M,g*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],g=r[a],h=r[a+1],x=r[a+2],y=r[a+3];return t[e]=o*y+u*g+l*x-c*h,t[e+1]=l*y+u*h+c*g-o*x,t[e+2]=c*y+u*x+o*h-l*g,t[e+3]=u*y-o*g-l*h-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),g=o(r/2),h=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=h*u*g+c*x*y,this._y=c*x*g-h*u*y,this._z=c*u*y+h*x*g,this._w=c*u*g-h*x*y;break;case"YXZ":this._x=h*u*g+c*x*y,this._y=c*x*g-h*u*y,this._z=c*u*y-h*x*g,this._w=c*u*g+h*x*y;break;case"ZXY":this._x=h*u*g-c*x*y,this._y=c*x*g+h*u*y,this._z=c*u*y+h*x*g,this._w=c*u*g-h*x*y;break;case"ZYX":this._x=h*u*g-c*x*y,this._y=c*x*g+h*u*y,this._z=c*u*y-h*x*g,this._w=c*u*g+h*x*y;break;case"YZX":this._x=h*u*g+c*x*y,this._y=c*x*g+h*u*y,this._z=c*u*y-h*x*g,this._w=c*u*g-h*x*y;break;case"XZY":this._x=h*u*g-c*x*y,this._y=c*x*g-h*u*y,this._z=c*u*y+h*x*g,this._w=c*u*g+h*x*y;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],g=e[10],h=n+o+g;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mh=class mh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*u,this.y=n+l*u+o*c-r*g,this.z=s+l*g+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mh.prototype.isVector3=!0;var it=mh,pc=new it,au=new Ai,gh=class gh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],g=n[7],h=n[2],x=n[5],y=n[8],_=s[0],m=s[3],f=s[6],M=s[1],L=s[4],C=s[7],P=s[2],I=s[5],d=s[8];return r[0]=a*_+o*M+l*P,r[3]=a*m+o*L+l*I,r[6]=a*f+o*C+l*d,r[1]=c*_+u*M+g*P,r[4]=c*m+u*L+g*I,r[7]=c*f+u*C+g*d,r[2]=h*_+x*M+y*P,r[5]=h*m+x*L+y*I,r[8]=h*f+x*C+y*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],g=u*a-o*c,h=o*l-u*r,x=c*r-a*l,y=e*g+n*h+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=g*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=x*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(t,e)),this}rotate(t){return qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gh.prototype.isMatrix3=!0;var le=gh,mc=new le,ou=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),i}var we=Fp();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=Zr("canvas")),ir.width=t.width,ir.height=t.height;let s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gc(s[a].image)):r.push(gc(s[a]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Bp=0,xc=new it,Rn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Qe,a=ii,o=On,l=un,c=i.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Vs(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=jc;Rn.DEFAULT_ANISOTROPY=1;var xh=class xh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],g=l[8],h=l[1],x=l[5],y=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(g-_)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(g+_)<.1&&Math.abs(y+m)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,C=(x+1)/2,P=(f+1)/2,I=(u+h)/4,d=(g+_)/4,p=(y+m)/4;return L>C&&L>P?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=I/n,r=d/n):C>P?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=I/s,r=p/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=d/r,s=p/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-y)*(m-y)+(g-_)*(g-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-y)/M,this.y=(g-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;var xe=xh,wo=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qo=class qo{constructor(t,e,n,s,r,a,o,l,c,u,g,h,x,y,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,g,h,x,y,_,m)}set(t,e,n,s,r,a,o,l,c,u,g,h,x,y,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=g,f[14]=h,f[3]=x,f[7]=y,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let h=a*u,x=a*g,y=o*u,_=o*g;e[0]=l*u,e[4]=-l*g,e[8]=c,e[1]=x+y*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=y+x*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,x=l*g,y=c*u,_=c*g;e[0]=h+_*o,e[4]=y*o-x,e[8]=a*c,e[1]=a*g,e[5]=a*u,e[9]=-o,e[2]=x*o-y,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,x=l*g,y=c*u,_=c*g;e[0]=h-_*o,e[4]=-a*g,e[8]=y+x*o,e[1]=x+y*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,x=a*g,y=o*u,_=o*g;e[0]=l*u,e[4]=y*c-x,e[8]=h*c+_,e[1]=l*g,e[5]=_*c+h,e[9]=x*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,x=a*c,y=o*l,_=o*c;e[0]=l*u,e[4]=_-h*g,e[8]=y*g+x,e[1]=g,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=x*g+y,e[10]=h-_*g}else if(t.order==="XZY"){let h=a*l,x=a*c,y=o*l,_=o*c;e[0]=l*u,e[4]=-g,e[8]=c*u,e[1]=h*g+_,e[5]=a*u,e[9]=x*g-y,e[2]=y*g-x,e[6]=o*u,e[10]=_*g+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,kp)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),os.crossVectors(n,qn),os.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),os.crossVectors(n,qn)),os.normalize(),Va.crossVectors(qn,os),s[0]=os.x,s[4]=Va.x,s[8]=qn.x,s[1]=os.y,s[5]=Va.y,s[9]=qn.y,s[2]=os.z,s[6]=Va.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],g=n[5],h=n[9],x=n[13],y=n[2],_=n[6],m=n[10],f=n[14],M=n[3],L=n[7],C=n[11],P=n[15],I=s[0],d=s[4],p=s[8],R=s[12],w=s[1],O=s[5],D=s[9],N=s[13],U=s[2],W=s[6],$=s[10],J=s[14],rt=s[3],Z=s[7],j=s[11],H=s[15];return r[0]=a*I+o*w+l*U+c*rt,r[4]=a*d+o*O+l*W+c*Z,r[8]=a*p+o*D+l*$+c*j,r[12]=a*R+o*N+l*J+c*H,r[1]=u*I+g*w+h*U+x*rt,r[5]=u*d+g*O+h*W+x*Z,r[9]=u*p+g*D+h*$+x*j,r[13]=u*R+g*N+h*J+x*H,r[2]=y*I+_*w+m*U+f*rt,r[6]=y*d+_*O+m*W+f*Z,r[10]=y*p+_*D+m*$+f*j,r[14]=y*R+_*N+m*J+f*H,r[3]=M*I+L*w+C*U+P*rt,r[7]=M*d+L*O+C*W+P*Z,r[11]=M*p+L*D+C*$+P*j,r[15]=M*R+L*N+C*J+P*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],g=t[6],h=t[10],x=t[14],y=t[3],_=t[7],m=t[11],f=t[15],M=l*x-c*h,L=o*x-c*g,C=o*h-l*g,P=a*x-c*u,I=a*h-l*u,d=a*g-o*u;return e*(_*M-m*L+f*C)-n*(y*M-m*P+f*I)+s*(y*L-_*P+f*d)-r*(y*C-_*I+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],g=t[9],h=t[10],x=t[11],y=t[12],_=t[13],m=t[14],f=t[15],M=e*o-n*a,L=e*l-s*a,C=e*c-r*a,P=n*l-s*o,I=n*c-r*o,d=s*c-r*l,p=u*_-g*y,R=u*m-h*y,w=u*f-x*y,O=g*m-h*_,D=g*f-x*_,N=h*f-x*m,U=M*N-L*D+C*O+P*w-I*R+d*p;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return t[0]=(o*N-l*D+c*O)*W,t[1]=(s*D-n*N-r*O)*W,t[2]=(_*d-m*I+f*P)*W,t[3]=(h*I-g*d-x*P)*W,t[4]=(l*w-a*N-c*R)*W,t[5]=(e*N-s*w+r*R)*W,t[6]=(m*C-y*d-f*L)*W,t[7]=(u*d-h*C+x*L)*W,t[8]=(a*D-o*w+c*p)*W,t[9]=(n*w-e*D-r*p)*W,t[10]=(y*I-_*C+f*M)*W,t[11]=(g*C-u*I-x*M)*W,t[12]=(o*R-a*O-l*p)*W,t[13]=(e*O-n*R+s*p)*W,t[14]=(_*L-y*P-m*M)*W,t[15]=(u*P-g*L+h*M)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,g=o+o,h=r*c,x=r*u,y=r*g,_=a*u,m=a*g,f=o*g,M=l*c,L=l*u,C=l*g,P=n.x,I=n.y,d=n.z;return s[0]=(1-(_+f))*P,s[1]=(x+C)*P,s[2]=(y-L)*P,s[3]=0,s[4]=(x-C)*I,s[5]=(1-(h+f))*I,s[6]=(m+M)*I,s[7]=0,s[8]=(y+L)*d,s[9]=(m-M)*d,s[10]=(1-(h+_))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,u=1/o,g=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=g,ui.elements[9]*=g,ui.elements[10]*=g,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2*r/(e-t),g=2*r/(n-s),h=(e+t)/(e-t),x=(n+s)/(n-s),y,_;if(l)y=r/(a-r),_=a*r/(a-r);else if(o===ei)y=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===$r)y=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=g,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2/(e-t),g=2/(n-s),h=-(e+t)/(e-t),x=-(n+s)/(n-s),y,_;if(l)y=1/(a-r),_=a/(a-r);else if(o===ei)y=-2/(a-r),_=-(a+r)/(a-r);else if(o===$r)y=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=g,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qo.prototype.isMatrix4=!0;var De=qo,sr=new it,ui=new De,zp=new it(0,0,0),kp=new it(1,1,1),os=new it,Va=new it,qn=new it,cu=new De,hu=new Ai,ds=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],g=s[2],h=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,uu=new it,rr=new Ai,Di=new De,Ha=new it,Gr=new it,Vp=new it,Hp=new Ai,fu=new it(1,0,0),du=new it(0,1,0),pu=new it(0,0,1),mu={type:"added"},Wp={type:"removed"},ar={type:"childadded",child:null},vc={type:"childremoved",child:null},$n=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new ds,n=new Ai,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new le}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Gr,Ha,this.up):Di.lookAt(Ha,Gr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Di),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),ar.child=t,this.dispatchEvent(ar),ar.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),g=a(t.shapes),h=a(t.skeletons),x=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),h.length>0&&(n.skeletons=h),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$n.DEFAULT_UP=new it(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ds=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],h=u.position.distanceTo(g.position),x=.02,y=.005;c.inputState.pinching&&h>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ds;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Up(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_c(a,r,t+1/3),this.g=_c(a,r,t),this.b=_c(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Kn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kn){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kn){return we.workingToColorSpace(En.copy(this),t),Math.round(Ee(En.r*255,0,255))*65536+Math.round(Ee(En.g*255,0,255))*256+Math.round(Ee(En.b*255,0,255))}getHexString(t=Kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=u<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Kn){we.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(Wa);let n=dc(ls.h,Wa.h,e),s=dc(ls.s,Wa.s,e),r=dc(ls.l,Wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Re;Re.NAMES=mf;var Gi=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new it,Ui=new it,yc=new it,Fi=new it,or=new it,lr=new it,gu=new it,Mc=new it,Sc=new it,bc=new it,wc=new xe,Ac=new xe,Tc=new xe,fs=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Ui.subVectors(n,e),yc.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Ui),l=fi.dot(yc),c=Ui.dot(Ui),u=Ui.dot(yc),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let h=1/g,x=(c*l-o*u)*h,y=(a*u-o*l)*h;return r.set(1-x-y,y,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return wc.setScalar(0),Ac.setScalar(0),Tc.setScalar(0),wc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Ui.subVectors(t,e),fi.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),fi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),lr.subVectors(r,n),Mc.subVectors(t,n);let l=or.dot(Mc),c=lr.dot(Mc);if(l<=0&&c<=0)return e.copy(n);Sc.subVectors(t,s);let u=or.dot(Sc),g=lr.dot(Sc);if(u>=0&&g<=u)return e.copy(s);let h=l*g-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(or,a);bc.subVectors(t,r);let x=or.dot(bc),y=lr.dot(bc);if(y>=0&&x<=y)return e.copy(r);let _=x*c-l*y;if(_<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(lr,o);let m=u*y-x*g;if(m<=0&&g-u>=0&&x-y>=0)return gu.subVectors(r,s),o=(g-u)/(g-u+(x-y)),e.copy(s).addScaledVector(gu,o);let f=1/(m+_+h);return a=_*f,o=h*f,e.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ps=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),qa.subVectors(this.max,Vr),cr.subVectors(t.a,Vr),hr.subVectors(t.b,Vr),ur.subVectors(t.c,Vr),cs.subVectors(hr,cr),hs.subVectors(ur,hr),Ps.subVectors(cr,ur);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ps.z,Ps.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ps.z,0,-Ps.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ps.y,Ps.x,0];return!Ec(e,cr,hr,ur,qa)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,cr,hr,ur,qa))?!1:(Ya.crossVectors(cs,hs),e=[Ya.x,Ya.y,Ya.z],Ec(e,cr,hr,ur,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new it,new it,new it,new it,new it,new it,new it,new it],di=new it,Xa=new ps,cr=new it,hr=new it,ur=new it,cs=new it,hs=new it,Ps=new it,Vr=new it,qa=new it,Ya=new it,Is=new it;function Ec(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var hn=new it,Ka=new Ae,qp=0,Me=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var ta=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Hn=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=new ps,Hr=new it,Rc=new it,Vi=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Rc)),this.expandByPoint(Hr.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,ti=new De,Cc=new $n,fr=new it,Yn=new ps,Wr=new ps,yn=new it,an=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Hn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Yn.min,Wr.min),Yn.expandByPoint(yn),yn.addVectors(Yn.max,Wr.max),Yn.expandByPoint(yn)):(Yn.expandByPoint(Wr.min),Yn.expandByPoint(Wr.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(t,c),yn.add(fr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new it,l[R]=new it;let u=new it,g=new it,h=new it,x=new Ae,y=new Ae,_=new Ae,m=new it,f=new it;function M(R,w,O){c[R]=c[w]=c[O]=1,u.fromBufferAttribute(n,R),g.fromBufferAttribute(n,w),h.fromBufferAttribute(n,O),x.fromBufferAttribute(r,R),y.fromBufferAttribute(r,w),_.fromBufferAttribute(r,O),g.sub(u),h.sub(u),y.sub(x),_.sub(x);let D=1/(y.x*_.y-_.x*y.y);isFinite(D)&&(m.copy(g).multiplyScalar(_.y).addScaledVector(h,-y.y).multiplyScalar(D),f.copy(h).multiplyScalar(y.x).addScaledVector(g,-_.x).multiplyScalar(D),o[R].add(m),o[w].add(m),o[O].add(m),l[R].add(f),l[w].add(f),l[O].add(f))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let R=0,w=L.length;R<w;++R){let O=L[R],D=O.start,N=O.count;for(let U=D,W=D+N;U<W;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let C=new it,P=new it,I=new it,d=new it;function p(R){I.fromBufferAttribute(s,R),d.copy(I);let w=o[R];C.copy(w),C.sub(I.multiplyScalar(I.dot(w))).normalize(),P.crossVectors(d,w);let D=P.dot(l[R])<0?-1:1;a.setXYZW(R,C.x,C.y,C.z,D)}for(let R=0,w=n.count;R<w;++R)c[R]&&p(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,x=n.count;h<x;h++)n.setXYZ(h,0,0,0);let s=new it,r=new it,a=new it,o=new it,l=new it,c=new it,u=new it,g=new it;if(t)for(let h=0,x=t.count;h<x;h+=3){let y=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,x=e.count;h<x;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,g=o.normalized,h=new c.constructor(l.length*u),x=0,y=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?x=l[_]*o.data.stride+o.offset:x=l[_]*u;for(let f=0;f<u;f++)h[y++]=c[x++]}return new Me(h,u,g)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,g=c.length;u<g;u++){let h=c[u],x=t(h,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let g=0,h=c.length;g<h;g++){let x=c[g];u.push(x.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],g=r[c];for(let h=0,x=g.length;h<x;h++)u.push(g[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new it,ni=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Dl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.data.array)}},Pc=new it,$p=new it,Zp=new le,pi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pc.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jp=0,ms=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=wr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=ua,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new it,Ic=new it,$a=new it,Za=new it,na=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Ic);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Za.dot(this.direction),l=-Za.dot($a),c=Za.lengthSq(),u=Math.abs(1-a*a),g,h,x,y;if(u>0)if(g=a*l-o,h=a*o-l,y=r*u,g>=0)if(h>=-y)if(h<=y){let _=1/u;g*=_,h*=_,x=g*(g+a*h+2*o)+h*(a*g+h+2*l)+c}else h=r,g=Math.max(0,-(a*h+o)),x=-g*g+h*(h+2*l)+c;else h=-r,g=Math.max(0,-(a*h+o)),x=-g*g+h*(h+2*l)+c;else h<=-y?(g=Math.max(0,-(-a*r+o)),h=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+h*(h+2*l)+c):h<=y?(g=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(g=Math.max(0,-(a*r+o)),h=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+h*(h+2*l)+c);else h=a>0?-r:r,g=Math.max(0,-(a*h+o)),x=-g*g+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Ic).addScaledVector($a,h),x}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-h.z)*g,l=(t.max.z-h.z)*g):(o=(t.max.z-h.z)*g,l=(t.min.z-h.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,g=t.x-a.x,h=t.y-a.y,x=t.z-a.z,y=e.x-a.x,_=e.y-a.y,m=e.z-a.z,f=n.x-a.x,M=n.y-a.y,L=n.z-a.z,C=Math.abs(l),P=Math.abs(c),I=Math.abs(u),d,p,R,w,O,D,N,U,W,$,J,rt;if(C>=P&&C>=I?(R=l,D=g,W=y,rt=f,l>=0?(d=c,p=u,w=h,O=x,N=_,U=m,$=M,J=L):(d=u,p=c,w=x,O=h,N=m,U=_,$=L,J=M)):P>=I?(R=c,D=h,W=_,rt=M,c>=0?(d=u,p=l,w=x,O=g,N=m,U=y,$=L,J=f):(d=l,p=u,w=g,O=x,N=y,U=m,$=f,J=L)):(R=u,D=x,W=m,rt=L,u>=0?(d=l,p=c,w=g,O=h,N=y,U=_,$=f,J=M):(d=c,p=l,w=h,O=g,N=_,U=y,$=M,J=f)),R===0)return null;let Z=d/R,j=p/R,H=1/R,ht=w-Z*D,mt=O-j*D,et=N-Z*W,vt=U-j*W,Rt=$-Z*rt,yt=J-j*rt,_t=Rt*vt-yt*et,kt=ht*yt-mt*Rt,ve=et*mt-vt*ht;if(s){if(_t<0||kt<0||ve<0)return null}else if((_t<0||kt<0||ve<0)&&(_t>0||kt>0||ve>0))return null;let Zt=_t+kt+ve;if(Zt===0)return null;let Ce=H*(_t*D+kt*W+ve*rt);return(Zt>0?Ce<0:Ce>0)?null:this.at(Ce/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vu=new De,Ls=new na,Ja=new Vi,_u=new it,Qa=new it,ja=new it,to=new it,Lc=new it,eo=new it,yu=new it,no=new it,Mn=class extends $n{constructor(t=new an,e=new To){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],g=r[l];u!==0&&(Lc.fromBufferAttribute(g,t),a?eo.addScaledVector(Lc,u):eo.addScaledVector(Lc.sub(e),u))}e.add(eo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Ja.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ja,_u)===null||Ls.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(vu.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(vu),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=h.length;y<_;y++){let m=h[y],f=a[m.materialIndex],M=Math.max(m.start,x.start),L=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let C=M,P=L;C<P;C+=3){let I=o.getX(C),d=o.getX(C+1),p=o.getX(C+2);s=io(this,f,t,n,c,u,g,I,d,p),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),_=Math.min(o.count,x.start+x.count);for(let m=y,f=_;m<f;m+=3){let M=o.getX(m),L=o.getX(m+1),C=o.getX(m+2);s=io(this,a,t,n,c,u,g,M,L,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,_=h.length;y<_;y++){let m=h[y],f=a[m.materialIndex],M=Math.max(m.start,x.start),L=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let C=M,P=L;C<P;C+=3){let I=C,d=C+1,p=C+2;s=io(this,f,t,n,c,u,g,I,d,p),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),_=Math.min(l.count,x.start+x.count);for(let m=y,f=_;m<f;m+=3){let M=m,L=m+1,C=m+2;s=io(this,a,t,n,c,u,g,M,L,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qp(i,t,e,n,s,r,a,o){let l;if(t.side===Fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ys,o),l===null)return null;no.copy(o),no.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(no);return c<e.near||c>e.far?null:{distance:c,point:no.clone(),object:i}}function io(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Qa),i.getVertexPosition(l,ja),i.getVertexPosition(c,to);let u=Qp(i,t,e,n,Qa,ja,to,yu);if(u){let g=new it;fs.getBarycoord(yu,Qa,ja,to,g),s&&(u.uv=fs.getInterpolatedAttribute(s,o,l,c,g,new Ae)),r&&(u.uv1=fs.getInterpolatedAttribute(r,o,l,c,g,new Ae)),a&&(u.normal=fs.getInterpolatedAttribute(a,o,l,c,g,new it),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new it,materialIndex:0};fs.getNormal(Qa,ja,to,h.normal),u.face=h,u.barycoord=g}return u}var Hi=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,u=sn,g,h){super(null,a,o,l,c,u,s,r,g,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ns=new Vi,jp=new Ae(.5,.5),so=new it,Os=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],g=r[5],h=r[6],x=r[7],y=r[8],_=r[9],m=r[10],f=r[11],M=r[12],L=r[13],C=r[14],P=r[15];if(s[0].setComponents(c-a,x-u,f-y,P-M).normalize(),s[1].setComponents(c+a,x+u,f+y,P+M).normalize(),s[2].setComponents(c+o,x+g,f+_,P+L).normalize(),s[3].setComponents(c-o,x-g,f-_,P-L).normalize(),n)s[4].setComponents(l,h,m,C).normalize(),s[5].setComponents(c-l,x-h,f-m,P-C).normalize();else if(s[4].setComponents(c-l,x-h,f-m,P-C).normalize(),e===ei)s[5].setComponents(c+l,x+h,f+m,P+C).normalize();else if(e===$r)s[5].setComponents(l,h,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=jp.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mu=new De,Eo=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(Mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Os),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ro=class extends ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Co=new it,Po=new it,Su=new De,Xr=new na,ro=new Vi,Nc=new it,bu=new it,Io=class extends $n{constructor(t=new an,e=new Ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Co.fromBufferAttribute(e,s-1),Po.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Co.distanceTo(Po);t.setAttribute("lineDistance",new Hn(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;Su.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(Su);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let x=Math.max(0,a.start),y=Math.min(u.count,a.start+a.count);for(let _=x,m=y-1;_<m;_+=c){let f=u.getX(_),M=u.getX(_+1),L=ao(this,t,Xr,l,f,M,_);L&&e.push(L)}if(this.isLineLoop){let _=u.getX(y-1),m=u.getX(x),f=ao(this,t,Xr,l,_,m,y-1);f&&e.push(f)}}else{let x=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let _=x,m=y-1;_<m;_+=c){let f=ao(this,t,Xr,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){let _=ao(this,t,Xr,l,y-1,x,y-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Co.fromBufferAttribute(o,s),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Co,Po,Nc,bu)>n)return;Nc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nc);if(!(c<t.near||c>t.far))return{distance:c,point:bu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wu=new it,Au=new it,ia=class extends Io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wu.fromBufferAttribute(e,s),Au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wu.distanceTo(Au);t.setAttribute("lineDistance",new Hn(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sa=class extends Rn{constructor(t=[],e=ks,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var mi=class extends Rn{constructor(t,e,n=gi,s,r,a,o=sn,l=sn,c,u=ki,g=1){if(u!==ki&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:g};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends mi{constructor(t,e=gi,n=ks,s,r,a=sn,o=sn,l,c=ki){let u={width:t,height:t,depth:1},g=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mr=class i extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],g=[],h=0,x=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Hn(c,3)),this.setAttribute("normal",new Hn(u,3)),this.setAttribute("uv",new Hn(g,2));function y(_,m,f,M,L,C,P,I,d,p,R){let w=C/d,O=P/p,D=C/2,N=P/2,U=I/2,W=d+1,$=p+1,J=0,rt=0,Z=new it;for(let j=0;j<$;j++){let H=j*O-N;for(let ht=0;ht<W;ht++){let mt=ht*w-D;Z[_]=mt*M,Z[m]=H*L,Z[f]=U,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[f]=I>0?1:-1,u.push(Z.x,Z.y,Z.z),g.push(ht/d),g.push(1-j/p),J+=1}}for(let j=0;j<p;j++)for(let H=0;H<d;H++){let ht=h+H+W*j,mt=h+H+W*(j+1),et=h+(H+1)+W*(j+1),vt=h+(H+1)+W*j;l.push(ht,mt,vt),l.push(mt,et,vt),rt+=6}o.addGroup(x,rt,R),x+=rt,h+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oa=class i extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,g=t/o,h=e/l,x=[],y=[],_=[],m=[];for(let f=0;f<u;f++){let M=f*h-a;for(let L=0;L<c;L++){let C=L*g-r;y.push(C,-M,0),_.push(0,0,1),m.push(L/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let L=M+c*f,C=M+c*(f+1),P=M+1+c*(f+1),I=M+1+c*f;x.push(L,C,I),x.push(C,P,I)}this.setIndex(x),this.setAttribute("position",new Hn(y,3)),this.setAttribute("normal",new Hn(_,3)),this.setAttribute("uv",new Hn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tu(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var gf={clone:Hs,merge:Cn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new it().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wi=class extends Ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lo=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,o=2*e-n;break;case Oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*n-e;break;case Oc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,g=this._offsetNext,h=this._weightPrev,x=this._weightNext,y=(n-e)/(s-e),_=y*y,m=_*y,f=-h*m+2*h*_-h*y,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*y+1,L=(-1-x)*m+(1.5+x)*_+.5*y,C=x*m-x*_;for(let P=0;P!==o;++P)r[P]=f*a[u+P]+M*a[c+P]+L*a[l+P]+C*a[g+P];return r}},Uo=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),g=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*g+a[l+h]*u;return r}},Fo=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let y=(n-e)/(s-e),_=1-y;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*y;return r}let h=o*2,x=t-1;for(let y=0;y!==o;++y){let _=a[c+y],m=a[l+y],f=x*h+y*2,M=g[f],L=g[f+1],C=t*h+y*2,P=u[C],I=u[C+1],d=sm(n,e,M,P,s);r[y]=xf(d,_,L,I,m)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function im(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function sm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=im(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:dr(t.settings.inTangents,Array),outTangents:dr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,h=g-n,x=g+n;for(let y=0;y!==n;++y){let _=e[g+y];if(_!==e[h+y]||_!==e[x+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,h=a*n;for(let x=0;x!==n;++x)e[h+x]=e[g+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Mo;var vs=class extends Zn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Yr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="color";var zo=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="number";var ko=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Zn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Yr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return c.push(u,g),this},this.removeHandler=function(u){let g=c.indexOf(u);return g!==-1&&c.splice(g,2),this},this.getHandler=function(u){for(let g=0,h=c.length;g<h;g+=2){let x=c[g],y=c[g+1];if(x.global&&(x.lastIndex=0),x.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new Vo,Ho=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=new it,co=new Ai,Si=new it,ca=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(lo,co,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new it,Cu=new Ae,Pu=new Ae,Un=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Pu),e.subVectors(Pu,Cu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wo=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xi=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var pr=-90,mr=1,Sr=class extends $n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new Un(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new Un(pr,mr,t,e);a.layers=this.layers,this.add(a);let o=new Un(pr,mr,t,e);o.layers=this.layers,this.add(o);let l=new Un(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new Un(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,g=t.getRenderTarget(),h=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(g,h,x),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Xo=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",rm=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",am="[^"+uh.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",fh),lm=/(WCOD+)?/.source.replace("WCOD",am),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),um=new RegExp("^"+om+lm+cm+hm+"$"),fm=["material","materials","bones","map"],Bc=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Bc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g1=new Float32Array(1);var vh=class vh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};vh.prototype.isMatrix2=!0;var zc=vh;function dh(i,t,e,n){let s=dm(n);switch(e){case sh:return i*t;case vi:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case sl:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case xa:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case un:case th:return{byteLength:1,components:1};case Ms:case eh:case xi:return{byteLength:2,components:1};case jo:case tl:return{byteLength:2,components:4};case gi:case Qo:case Jn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mm(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,g=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,c){let u=l.array,g=l.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,u);else{g.sort((x,y)=>x.start-y.start);let h=0;for(let x=1;x<g.length;x++){let y=g[h],_=g[x];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++h,g[h]=_)}g.length=h+1;for(let x=0,y=g.length;x<y;x++){let _=g[x];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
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
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:_m,alphatest_fragment:ym,alphatest_pars_fragment:Mm,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:wm,batching_vertex:Am,begin_vertex:Tm,beginnormal_vertex:Em,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:Bm,common:zm,defaultnormal_vertex:km,displacementmap_pars_vertex:Gm,displacementmap_vertex:Vm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:Km,envmap_pars_fragment:$m,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:o0,envmap_vertex:Jm,fog_vertex:Qm,fog_pars_vertex:jm,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:S0,map_pars_fragment:b0,map_particle_fragment:w0,map_particle_pars_fragment:A0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:E0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:N0,normal_fragment_maps:D0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:K0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:Q0,shadowmap_vertex:j0,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:ag,tonemapping_fragment:og,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:_g,cube_frag:yg,depth_vert:Mg,depth_frag:Sg,distance_vert:bg,distance_frag:wg,equirect_vert:Ag,equirect_frag:Tg,linedashed_vert:Eg,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Ng,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:Og,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:kg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Hg,points_frag:Wg,shadow_vert:Xg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:Kg},Gt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Pi={basic:{uniforms:Cn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Cn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Cn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Cn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Cn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Re(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Cn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Cn([Gt.points,Gt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Cn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Cn([Gt.common,Gt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Cn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Cn([Gt.sprite,Gt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Cn([Gt.common,Gt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Cn([Gt.lights,Gt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Pi.physical={uniforms:Cn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Ul={r:0,b:0,g:0},$g=new De,Gf=new le;Gf.set(-1,0,0,0,1,0,0,0,1);function Zg(i,t,e,n,s,r){let a=new Re(0),o=s===!0?0:1,l,c,u=null,g=0,h=null;function x(M){let L=M.isScene===!0?M.background:null;if(L&&L.isTexture){let C=M.backgroundBlurriness>0;L=t.get(L,C)}return L}function y(M){let L=!1,C=x(M);C===null?m(a,o):C&&C.isColor&&(m(C,1),L=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,L){let C=x(L);C&&C.isCubeTexture?(c===void 0&&(c=new Mn(new Mr(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Hs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,I,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=C,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(L.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gf),c.material.toneMapped=we.getTransfer(C.colorSpace)!==Ne,(u!==C||g!==C.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,g=C.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Mn(new oa(2,2),new Ei({name:"BackgroundMaterial",uniforms:Hs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=we.getTransfer(C.colorSpace)!==Ne,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||g!==C.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,g=C.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,L){M.getRGB(Ul,hh(i)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,L,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,L=1){a.set(M),o=L,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:y,addToRenderList:_,dispose:f}}function Jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(O,D,N,U,W){let $=!1,J=g(O,U,N,D);r!==J&&(r=J,c(r.object)),$=x(O,U,N,W),$&&y(O,U,N,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,C(O,D,N,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function g(O,D,N,U){let W=U.wireframe===!0,$=n[D.id];$===void 0&&($={},n[D.id]=$);let J=O.isInstancedMesh===!0?O.id:0,rt=$[J];rt===void 0&&(rt={},$[J]=rt);let Z=rt[N.id];Z===void 0&&(Z={},rt[N.id]=Z);let j=Z[W];return j===void 0&&(j=h(l()),Z[W]=j),j}function h(O){let D=[],N=[],U=[];for(let W=0;W<e;W++)D[W]=0,N[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:U,object:O,attributes:{},index:null}}function x(O,D,N,U){let W=r.attributes,$=D.attributes,J=0,rt=N.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let H=W[Z],ht=$[Z];if(ht===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(ht=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(ht=O.instanceColor)),H===void 0||H.attribute!==ht||ht&&H.data!==ht.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function y(O,D,N,U){let W={},$=D.attributes,J=0,rt=N.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let H=$[Z];H===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(H=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(H=O.instanceColor));let ht={};ht.attribute=H,H&&H.data&&(ht.data=H.data),W[Z]=ht,J++}r.attributes=W,r.attributesNum=J,r.index=U}function _(){let O=r.newAttributes;for(let D=0,N=O.length;D<N;D++)O[D]=0}function m(O){f(O,0)}function f(O,D){let N=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;N[O]=1,U[O]===0&&(i.enableVertexAttribArray(O),U[O]=1),W[O]!==D&&(i.vertexAttribDivisor(O,D),W[O]=D)}function M(){let O=r.newAttributes,D=r.enabledAttributes;for(let N=0,U=D.length;N<U;N++)D[N]!==O[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function L(O,D,N,U,W,$,J){J===!0?i.vertexAttribIPointer(O,D,N,W,$):i.vertexAttribPointer(O,D,N,U,W,$)}function C(O,D,N,U){_();let W=U.attributes,$=N.getAttributes(),J=D.defaultAttributeValues;for(let rt in $){let Z=$[rt];if(Z.location>=0){let j=W[rt];if(j===void 0&&(rt==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),rt==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),j!==void 0){let H=j.normalized,ht=j.itemSize,mt=t.get(j);if(mt===void 0)continue;let et=mt.buffer,vt=mt.type,Rt=mt.bytesPerElement,yt=vt===i.INT||vt===i.UNSIGNED_INT||j.gpuType===Qo;if(j.isInterleavedBufferAttribute){let _t=j.data,kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ve=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Zt=0;Zt<Z.locationSize;Zt++)f(Z.location+Zt,_t.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Zt=0;Zt<Z.locationSize;Zt++)m(Z.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Zt=0;Zt<Z.locationSize;Zt++)L(Z.location+Zt,ht/Z.locationSize,vt,H,kt*Rt,(ve+ht/Z.locationSize*Zt)*Rt,yt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<Z.locationSize;_t++)f(Z.location+_t,j.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<Z.locationSize;_t++)m(Z.location+_t);i.bindBuffer(i.ARRAY_BUFFER,et);for(let _t=0;_t<Z.locationSize;_t++)L(Z.location+_t,ht/Z.locationSize,vt,H,ht*Rt,ht/Z.locationSize*_t*Rt,yt)}}else if(J!==void 0){let H=J[rt];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(Z.location,H);break;case 3:i.vertexAttrib3fv(Z.location,H);break;case 4:i.vertexAttrib4fv(Z.location,H);break;default:i.vertexAttrib1fv(Z.location,H)}}}}M()}function P(){R();for(let O in n){let D=n[O];for(let N in D){let U=D[N];for(let W in U){let $=U[W];for(let J in $)u($[J].object),delete $[J];delete U[W]}}delete n[O]}}function I(O){if(n[O.id]===void 0)return;let D=n[O.id];for(let N in D){let U=D[N];for(let W in U){let $=U[W];for(let J in $)u($[J].object),delete $[J];delete U[W]}}delete n[O.id]}function d(O){for(let D in n){let N=n[D];for(let U in N){let W=N[U];if(W[O.id]===void 0)continue;let $=W[O.id];for(let J in $)u($[J].object),delete $[J];delete W[O.id]}}}function p(O){for(let D in n){let N=n[D],U=O.isInstancedMesh===!0?O.id:0,W=N[U];if(W!==void 0){for(let $ in W){let J=W[$];for(let rt in J)u(J[rt].object),delete J[rt];delete W[$]}delete N[U],Object.keys(N).length===0&&delete n[D]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfObject:p,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Qg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let x=0;x<u;x++)h+=c[x];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==On&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let p=d===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==un&&d!==Jn&&!p&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:L,maxFragmentUniforms:C,maxSamples:P,samples:I}}function tx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pi,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){let x=g.length!==0||h||n!==0||s;return s=h,n=g.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){e=u(g,h,0)},this.setState=function(g,h,x){let y=g.clippingPlanes,_=g.clipIntersection,m=g.clipShadows,f=i.get(g);if(!s||y===null||y.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,L=M*4,C=f.clippingState||null;l.value=C,C=u(y,h,L,x);for(let P=0;P!==L;++P)C[P]=e[P];f.clippingState=C,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(g,h,x,y){let _=g!==null?g.length:0,m=null;if(_!==0){if(m=l.value,y!==!0||m===null){let f=x+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let L=0,C=x;L!==_;++L,C+=4)a.copy(g[L]).applyMatrix4(M,o),a.normal.toArray(m,C),m[C+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Sa=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mr(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Bs});r.uniforms.tEquirect.value=e;let a=new Mn(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=Qe),new Sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_f=256,ex=3,nx=20,Vf=256,Hf=16,ix=3,sx=new it,rx=new Re,Ol=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Mn(new Mr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(rx));let m=new Sr(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=g,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=y,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_f,ff(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===Ar?this._setSize(t.image.length===0?_f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yf(t,!1,!1),n=Math.log2(t)-ex;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ks||t.mapping===Ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function yf(i,t,e){return new Sa(i,{minFilter:ii,generateMipmaps:t,type:xi,colorSpace:Fs,depthBuffer:e})}function ba(i,t,e){return new Ei({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Fn,blending:Bs,depthTest:!1,depthWrite:!1})}function ax(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function ox(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function lx(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function Mf(){return ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(){return ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===$o||x===Zo)if(t.has(h)){let y=t.get(h).texture;return o(y,h.mapping)}else{let y=h.image;if(y&&y.height>0){let _=new Sa(y.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,y=x===$o||x===Zo,_=x===ks||x===Ar;if(y||_){let m=e.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new Ol(i)),m=y?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return y&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Ol(i)),m=y?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,x){return x===$o?h.mapping=ks:x===Zo&&(h.mapping=Ar),h}function l(h){let x=0,y=6;for(let _=0;_<y;_++)h[_]!==void 0&&x++;return x===y}function c(h){let x=h.target;x.removeEventListener("dispose",c);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function u(h){let x=h.target;x.removeEventListener("dispose",u);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function hx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qr("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let m in y.attributes)t.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let _=r.get(y);_&&(t.remove(_),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(y){let _=y.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function g(y){let _=y.index,m=y.attributes.position,f=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,L=m.count>=65535?ea:ta,C=new L(Math.ceil(M/3)*6,1),P=C.array;if(_!==null){let d=_.array;f=_.version;for(let p=0,R=0;p<M;p+=3){let w=d[p+0],O=d[p+1],D=d[p+2];P[R++]=w,P[R++]=O,P[R++]=O,P[R++]=D,P[R++]=D,P[R++]=w}}else{f=m.version;for(let d=0,p=0;d<M;d+=3){let R=d+0,w=d+1,O=d+2;P[p++]=R,P[p++]=w,P[p++]=w,P[p++]=O,P[p++]=O,P[p++]=R}}C.version=f;let I=r.get(y);I&&t.remove(I),r.set(y,C)}function h(y){let _=r.get(y);if(_){let m=y.index;m!==null&&_.version<m.version&&g(y)}else g(y);return r.get(y)}function x(){for(let y in s){let _=s[y].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:x}}function fx(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,h){i.drawElements(n,h,r,g*a),e.update(h,n,1)}function c(g,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,g*a,x),e.update(h,n,x))}function u(g,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,g,0,x);let _=0;for(let m=0;m<x;m++)_+=h[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function px(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==g){let R=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],L=0;x===!0&&(L=1),y===!0&&(L=2),_===!0&&(L=3);let C=o.attributes.position.count*L,P=1;C>t.maxTextureSize&&(P=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let I=new Float32Array(C*P*4*g),d=new Qr(I,C,P,g);d.type=Jn,d.needsUpdate=!0;let p=L*4;for(let w=0;w<g;w++){let O=m[w],D=f[w],N=M[w],U=C*P*4*w;for(let W=0;W<O.count;W++){let $=W*p;x===!0&&(s.fromBufferAttribute(O,W),I[U+$+0]=s.x,I[U+$+1]=s.y,I[U+$+2]=s.z,I[U+$+3]=0),y===!0&&(s.fromBufferAttribute(D,W),I[U+$+4]=s.x,I[U+$+5]=s.y,I[U+$+6]=s.z,I[U+$+7]=0),_===!0&&(s.fromBufferAttribute(N,W),I[U+$+8]=s.x,I[U+$+9]=s.y,I[U+$+10]=s.z,I[U+$+11]=N.itemSize===4?s.w:1)}}h={count:g,texture:d,size:new Ae(C,P)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function mx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,g=c.geometry,h=t.get(c,g);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var gx={[qc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function xx(i,t,e,n,s,r){let a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new an;u.setAttribute("position",new Hn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Hn([0,2,0,0,2,0],2));let g=new Wi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Mn(u,g),x=new Wo(-1,1,1,-1,0,1),y=null,_=null,m=!1,f,M=null,L=[],C=!1;this.setSize=function(P,I){a.setSize(P,I),o!==null&&o.setSize(P,I),l!==null&&l.setSize(P,I);for(let d=0;d<L.length;d++){let p=L[d];p.setSize&&p.setSize(P,I)}},this.setEffects=function(P){L=P,C=L.length>0&&L[0].isRenderPass===!0;let I=a.width,d=a.height;L.length>0&&o===null&&(o=new bn(I,d,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new bn(I,d,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let p=s===!0&&L.some(R=>R.needsDepthTexture===!0);p!==(a.depthTexture!==null)&&(p===!0&&c===null&&(c=new mi(I,d),r===!0&&(c.format=qi,c.type=Gs)),a.dispose(),a.depthTexture=p?c:null,a.resolveDepthBuffer=p,a.storeMultisampledDepthBuffer=p);for(let R=0;R<L.length;R++){let w=L[R];w.setSize&&w.setSize(I,d),p&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(P,I){if(m||P.toneMapping===Ri&&L.length===0)return!1;if(M=I,I!==null){let d=I.width,p=I.height;(a.width!==d||a.height!==p)&&this.setSize(d,p)}return C===!1&&P.setRenderTarget(a),f=P.toneMapping,P.toneMapping=Ri,!0},this.hasRenderPass=function(){return C},this.end=function(P,I){P.toneMapping=f,m=!0;let d=a,p=o;for(let R=0;R<L.length;R++){let w=L[R];w.enabled!==!1&&(w.render(P,p,d,I),w.needsSwap!==!1&&(d=p,p=p===o?l:o))}if(y!==P.outputColorSpace||_!==P.toneMapping){y=P.outputColorSpace,_=P.toneMapping,g.defines={},we.getTransfer(y)===Ne&&(g.defines.SRGB_TRANSFER="");let R=gx[_];R&&(g.defines[R]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=d.texture,P.setRenderTarget(M),P.render(h,x),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),g.dispose()}}var Wf=new Rn,Xf=new mi(1,1),qf=new ra(1),Yf=new Qr,Kf=new Ao,$f=new sa,bf=[],wf=[],Af=new Float32Array(16),Tf=new Float32Array(9),Ef=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),vn(e,n)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Tf.set(n),i.uniformMatrix3fv(this.addr,!1,Tf),vn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),vn(e,n)}}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function Cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function kl(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(Xf):r=Wf,e.setTexture2D(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kf,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(qf):r=$f,e.setTextureCube(t||r,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function Ox(i){switch(i){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Ax;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Bx(i,t){i.uniform1fv(this.addr,t)}function zx(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function kx(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function Gx(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function Vx(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wx(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xx(i,t){i.uniform1iv(this.addr,t)}function qx(i,t){i.uniform2iv(this.addr,t)}function Yx(i,t){i.uniform3iv(this.addr,t)}function Kx(i,t){i.uniform4iv(this.addr,t)}function $x(i,t){i.uniform1uiv(this.addr,t)}function Zx(i,t){i.uniform2uiv(this.addr,t)}function Jx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function jx(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl(Xf):a=Wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kf,r[a])}function ev(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kl(qf):a=$f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yf,r[a])}function iv(i){switch(i){case 5126:return Bx;case 35664:return zx;case 35665:return kx;case 35666:return Gx;case 35674:return Vx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Kx;case 5125:return $x;case 36294:return Zx;case 36295:return Jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),a=_h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rf(e,c===void 0?new Mh(o,i,t):new Sh(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new bh(o),Rf(e,g)),e=g}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rv=37297,av=0;function ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pf=new le;function lv(i){we._getMatrix(Pf,we.workingColorSpace,i);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(t),o)}else return r}function cv(i,t){let e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[qc]:"Linear",[Yc]:"Reinhard",[Kc]:"Cineon",[$c]:"ACESFilmic",[Jc]:"AgX",[Qc]:"Neutral",[Zc]:"Custom"};function uv(i,t){let e=hv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new it;function fv(){we.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ma(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(gv,xv)}function xv(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(vv,_v)}function _v(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var yv={[ha]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return yv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[Ar]:"ENVMAP_MODE_REFRACTION"};function bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Tv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=bv(e),g=Av(e),h=dv(e),x=pv(r),y=s.createProgram(),_,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ma).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(_=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?me.tonemapping_pars_fragment:"",e.toneMapping!==Ri?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=wh(a),a=Lf(a,e),a=Nf(a,e),o=wh(o),o=Lf(o,e),o=Nf(o,e),a=Df(a),o=Df(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Ss?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ss?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=f+_+a,L=f+m+o,C=Cf(s,s.VERTEX_SHADER,M),P=Cf(s,s.FRAGMENT_SHADER,L);s.attachShader(y,C),s.attachShader(y,P),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(w){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",D=s.getShaderInfoLog(C)||"",N=s.getShaderInfoLog(P)||"",U=O.trim(),W=D.trim(),$=N.trim(),J=!0,rt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,P);else{let Z=If(s,C,"vertex"),j=If(s,P,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+Z+`
`+j)}else U!==""?ne("WebGLProgram: Program Info Log:",U):(W===""||$==="")&&(rt=!1);rt&&(w.diagnostics={runnable:J,programLog:U,vertexShader:{log:W,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(C),s.deleteShader(P),d=new Er(s,y),p=mv(s,y)}let d;this.getUniforms=function(){return d===void 0&&I(this),d};let p;this.getAttributes=function(){return p===void 0&&I(this),p};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(y,rv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=P,this}var Ev=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Th(t),e.set(t,n)),n}},Th=class{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}};function Rv(i){return i===_i||i===xa||i===va}function Cv(i,t,e,n,s,r){let a=new jr,o=new Ah,l=new Set,c=[],u=new Map,g=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function y(d,p,R,w,O,D){let N=w.fog,U=O.geometry,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,J=t.get(d.envMap||W,$),rt=h[d.type],Z=n.precision;d.precision!==null&&(Z=n.getMaxPrecision(d.precision),Z!==d.precision&&ne("WebGLProgram.getParameters:",d.precision,"not supported, using",Z,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=j!==void 0?j.length:0,ht=0;U.morphAttributes.position!==void 0&&(ht=1),U.morphAttributes.normal!==void 0&&(ht=2),U.morphAttributes.color!==void 0&&(ht=3);let mt,et,vt,Rt;if(rt){let Bt=Pi[rt];mt=Bt.vertexShader,et=Bt.fragmentShader}else{mt=d.vertexShader,et=d.fragmentShader;let Bt=o.getVertexShaderStage(d),Pe=o.getFragmentShaderStage(d);o.update(d,Bt,Pe),vt=Bt.id,Rt=Pe.id}let yt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),kt=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,Zt=!!d.map,Ce=!!d.matcap,Ue=!!J,ge=Ue&&J.isPMREMTexture===!0,fn=!!d.aoMap,rn=!!d.lightMap,Sn=!!d.bumpMap&&d.wireframe===!1,Ye=!!d.normalMap,Wn=!!d.displacementMap,on=!!d.emissiveMap,te=!!d.metalnessMap,ln=!!d.roughnessMap,In=d.anisotropy>0,q=d.clearcoat>0,Bn=d.diffuseRoughness>0,He=d.dispersion>0,Fe=d.retroreflectivity>0,Ot=d.iridescence>0,We=d.sheen>0,Jt=d.transmission>0,ie=In&&!!d.anisotropyMap,B=q&&!!d.clearcoatMap,T=q&&!!d.clearcoatNormalMap,st=q&&!!d.clearcoatRoughnessMap,bt=Bn&&!!d.diffuseRoughnessMap,gt=Ot&&!!d.iridescenceMap,Ct=Ot&&!!d.iridescenceThicknessMap,Dt=We&&!!d.sheenColorMap,ut=We&&!!d.sheenRoughnessMap,ft=!!d.specularMap,Nt=!!d.specularColorMap,V=!!d.specularIntensityMap,pt=Jt&&!!d.transmissionMap,lt=Jt&&!!d.thicknessMap,Pt=!!d.gradientMap,Tt=!!d.alphaMap,Lt=d.alphaTest>0,$t=!!d.alphaHash,ue=!!d.extensions,wt=Ri;d.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(wt=i.toneMapping);let jt=ge?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,ce={shaderID:rt,shaderType:d.type,shaderName:d.name,vertexShader:mt,fragmentShader:et,defines:d.defines,customVertexShaderID:vt,customFragmentShaderID:Rt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Z,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:kt,instancingColor:kt&&O.instanceColor!==null,instancingMorph:kt&&O.morphTexture!==null,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Zt,matcap:Ce,envMap:Ue,envMapMode:Ue&&J.mapping,envMapPMREM:ge,envMapMaxLod:ge?jt.length-1:null,envMapSize:ge?jt[0].width:null,aoMap:fn,lightMap:rn,bumpMap:Sn,normalMap:Ye,displacementMap:Wn,emissiveMap:on,normalMapObjectSpace:Ye&&d.normalMapType===tf,normalMapTangentSpace:Ye&&d.normalMapType===ah,packedNormalMap:Ye&&d.normalMapType===ah&&Rv(d.normalMap.format),metalnessMap:te,roughnessMap:ln,anisotropy:In,anisotropyMap:ie,clearcoat:q,clearcoatMap:B,clearcoatNormalMap:T,clearcoatRoughnessMap:st,diffuseRoughness:Bn,diffuseRoughnessMap:bt,dispersion:He,retroreflection:Fe,iridescence:Ot,iridescenceMap:gt,iridescenceThicknessMap:Ct,sheen:We,sheenColorMap:Dt,sheenRoughnessMap:ut,specularMap:ft,specularColorMap:Nt,specularIntensityMap:V,transmission:Jt,transmissionMap:pt,thicknessMap:lt,gradientMap:Pt,opaque:d.transparent===!1&&d.blending===wr&&d.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Lt,alphaHash:$t,combine:d.combine,mapUv:Zt&&x(d.map.channel),aoMapUv:fn&&x(d.aoMap.channel),lightMapUv:rn&&x(d.lightMap.channel),bumpMapUv:Sn&&x(d.bumpMap.channel),normalMapUv:Ye&&x(d.normalMap.channel),displacementMapUv:Wn&&x(d.displacementMap.channel),emissiveMapUv:on&&x(d.emissiveMap.channel),metalnessMapUv:te&&x(d.metalnessMap.channel),roughnessMapUv:ln&&x(d.roughnessMap.channel),anisotropyMapUv:ie&&x(d.anisotropyMap.channel),clearcoatMapUv:B&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(d.sheenRoughnessMap.channel),specularMapUv:ft&&x(d.specularMap.channel),specularColorMapUv:Nt&&x(d.specularColorMap.channel),specularIntensityMapUv:V&&x(d.specularIntensityMap.channel),transmissionMapUv:pt&&x(d.transmissionMap.channel),thicknessMapUv:lt&&x(d.thicknessMap.channel),alphaMapUv:Tt&&x(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ye||In),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(Zt||Tt),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&Ye===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ht,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:D.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Zt&&d.map.isVideoTexture===!0&&we.getTransfer(d.map.colorSpace)===Ne,decodeVideoTextureEmissive:on&&d.emissiveMap.isVideoTexture===!0&&we.getTransfer(d.emissiveMap.colorSpace)===Ne,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===gn,flipSided:d.side===Fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ue&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&d.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function _(d){let p=[];if(d.shaderID?p.push(d.shaderID):(p.push(d.customVertexShaderID),p.push(d.customFragmentShaderID)),d.defines!==void 0)for(let R in d.defines)p.push(R),p.push(d.defines[R]);return d.isRawShaderMaterial===!1&&(m(p,d),f(p,d),p.push(i.outputColorSpace)),p.push(d.customProgramCacheKey),p.join()}function m(d,p){d.push(p.precision),d.push(p.outputColorSpace),d.push(p.envMapMode),d.push(p.envMapPMREM),d.push(p.envMapMaxLod),d.push(p.envMapSize),d.push(p.mapUv),d.push(p.alphaMapUv),d.push(p.lightMapUv),d.push(p.aoMapUv),d.push(p.bumpMapUv),d.push(p.normalMapUv),d.push(p.displacementMapUv),d.push(p.emissiveMapUv),d.push(p.metalnessMapUv),d.push(p.roughnessMapUv),d.push(p.anisotropyMapUv),d.push(p.clearcoatMapUv),d.push(p.clearcoatNormalMapUv),d.push(p.clearcoatRoughnessMapUv),d.push(p.diffuseRoughnessMapUv),d.push(p.iridescenceMapUv),d.push(p.iridescenceThicknessMapUv),d.push(p.sheenColorMapUv),d.push(p.sheenRoughnessMapUv),d.push(p.specularMapUv),d.push(p.specularColorMapUv),d.push(p.specularIntensityMapUv),d.push(p.transmissionMapUv),d.push(p.thicknessMapUv),d.push(p.combine),d.push(p.fogExp2),d.push(p.sizeAttenuation),d.push(p.morphTargetsCount),d.push(p.numSunLights),d.push(p.numDirLights),d.push(p.numPointLights),d.push(p.numSpotLights),d.push(p.numSpotLightMaps),d.push(p.numHemiLights),d.push(p.numRectAreaLights),d.push(p.numSunLightShadows),d.push(p.numDirLightShadows),d.push(p.numPointLightShadows),d.push(p.numSpotLightShadows),d.push(p.numSpotLightShadowsWithMaps),d.push(p.numLightProbes),d.push(p.numLightProbeGrids),d.push(p.shadowMapType),d.push(p.toneMapping),d.push(p.numClippingPlanes),d.push(p.numClipIntersection),d.push(p.depthPacking)}function f(d,p){a.disableAll(),p.instancing&&a.enable(0),p.instancingColor&&a.enable(1),p.instancingMorph&&a.enable(2),p.matcap&&a.enable(3),p.envMap&&a.enable(4),p.normalMapObjectSpace&&a.enable(5),p.normalMapTangentSpace&&a.enable(6),p.clearcoat&&a.enable(7),p.iridescence&&a.enable(8),p.alphaTest&&a.enable(9),p.vertexColors&&a.enable(10),p.vertexAlphas&&a.enable(11),p.vertexUv1s&&a.enable(12),p.vertexUv2s&&a.enable(13),p.vertexUv3s&&a.enable(14),p.vertexTangents&&a.enable(15),p.anisotropy&&a.enable(16),p.alphaHash&&a.enable(17),p.batching&&a.enable(18),p.dispersion&&a.enable(19),p.retroreflection&&a.enable(24),p.diffuseRoughness&&a.enable(25),p.batchingColor&&a.enable(20),p.gradientMap&&a.enable(21),p.packedNormalMap&&a.enable(22),p.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),p.numLightProbeGrids>0&&a.enable(22),p.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function M(d){let p=h[d.type],R;if(p){let w=Pi[p];R=gf.clone(w.uniforms)}else R=d.uniforms;return R}function L(d,p){let R=u.get(p);return R!==void 0?++R.usedTimes:(R=new Tv(i,p,d,s),c.push(R),u.set(p,R)),R}function C(d){if(--d.usedTimes===0){let p=c.indexOf(d);c[p]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function P(d){o.remove(d)}function I(){o.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:M,acquireProgram:L,releaseProgram:C,releaseShaderCache:P,programs:c,dispose:I}}function Pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Of(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,y,_,m,f){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:x,material:y,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:f},i[t]=M):(M.id=h.id,M.object=h,M.geometry=x,M.material=y,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=f),t++,M}function l(h,x,y,_,m,f,M){M.reversedDepth===!0&&(m=-m);let L=o(h,x,y,_,m,f);y.transmission>0?n.push(L):y.transparent===!0?s.push(L):e.push(L)}function c(h,x,y,_,m,f){let M=o(h,x,y,_,m,f);y.transmission>0?n.unshift(M):y.transparent===!0?s.unshift(M):e.unshift(M)}function u(h,x){e.length>1&&e.sort(h||Iv),n.length>1&&n.sort(x||Ff),s.length>1&&s.sort(x||Ff)}function g(){for(let h=t,x=i.length;h<x;h++){let y=i[h];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:u}}function Lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Of,i.set(n,[a])):s>=r.length?(a=new Of,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new Re};break;case"SpotLight":e={position:new it,direction:new it,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":e={color:new Re,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uv=0;function Fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ov(i){let t=new Nv,e=Dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new it);let s=new it,r=new De,a=new De;function o(c){let u=0,g=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let x=0,y=0,_=0,m=0,f=0,M=0,L=0,C=0,P=0,I=0,d=0,p=0,R=0,w=0;c.sort(Fv);for(let D=0,N=c.length;D<N;D++){let U=c[D],W=U.color,$=U.intensity,J=U.distance,rt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===_i?rt=U.shadow.map.texture:rt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=W.r*$,g+=W.g*$,h+=W.b*$;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(U.sh.coefficients[Z],$);w++}else if(U.isSunLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[y]=H,n.sunShadowMap[y]=rt;let ht=j.getViewportCount();for(let mt=0;mt<ht;mt++)n.sunShadowMatrix[_+mt]=j.getMatrix(mt),n.sunShadowCascade[_+mt]=j._cascadeData[mt];_+=ht,y++}n.sun[x]=Z,x++}else if(U.isDirectionalLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=U.shadow.matrix,P++}n.directional[m]=Z,m++}else if(U.isSpotLight){let Z=t.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(W).multiplyScalar($),Z.distance=J,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,n.spot[M]=Z;let j=U.shadow;if(U.map&&(n.spotLightMap[p]=U.map,p++,j.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[M]=j.matrix,U.castShadow){let H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[M]=H,n.spotShadowMap[M]=rt,d++}M++}else if(U.isRectAreaLight){let Z=t.get(U);Z.color.copy(W).multiplyScalar($),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),n.rectArea[L]=Z,L++}else if(U.isPointLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let j=U.shadow,H=e.get(U);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[f]=H,n.pointShadowMap[f]=rt,n.pointShadowMatrix[f]=U.shadow.matrix,I++}n.point[f]=Z,f++}else if(U.isHemisphereLight){let Z=t.get(U);Z.skyColor.copy(U.color).multiplyScalar($),Z.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[C]=Z,C++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=h;let O=n.hash;(O.sunLength!==x||O.directionalLength!==m||O.pointLength!==f||O.spotLength!==M||O.rectAreaLength!==L||O.hemiLength!==C||O.numSunShadows!==y||O.numDirectionalShadows!==P||O.numPointShadows!==I||O.numSpotShadows!==d||O.numSpotMaps!==p||O.numLightProbes!==w)&&(n.sun.length=x,n.directional.length=m,n.spot.length=M,n.rectArea.length=L,n.point.length=f,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+p-R,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,O.sunLength=x,O.directionalLength=m,O.pointLength=f,O.spotLength=M,O.rectAreaLength=L,O.hemiLength=C,O.numSunShadows=y,O.numDirectionalShadows=P,O.numPointShadows=I,O.numSpotShadows=d,O.numSpotMaps=p,O.numLightProbes=w,n.version=Uv++)}function l(c,u){let g=0,h=0,x=0,y=0,_=0,m=0,f=u.matrixWorldInverse;for(let M=0,L=c.length;M<L;M++){let C=c[M];if(C.isSunLight){let P=n.sun[g];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(f),g++}else if(C.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),h++}else if(C.isSpotLight){let P=n.spot[y];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),y++}else if(C.isRectAreaLight){let P=n.rectArea[_];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(f),a.identity(),r.copy(C.matrixWorld),r.premultiply(f),a.extractRotation(r),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){let P=n.point[x];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(f),x++}else if(C.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Bf(i){let t=new Ov(i),e=[],n=[],s=[];function r(g){u.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,h)=>g.priority-h.priority||g.id-h.id)}function c(g){t.setupView(e,g)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bf(i),t.set(s,[o])):r>=a.length?(o=new Bf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Gv=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],Vv=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],zf=new De,ya=new it,yh=new it;function Hv(i,t,e){let n=new Os,s=new Ae,r=new Ae,a=new xe,o=new Lo,l=new No,c={},u=e.maxTextureSize,g={[ys]:Fn,[Fn]:ys,[gn]:gn},h=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let y=new an;y.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Mn(y,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let f=this.type;this.render=function(I,d,p){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;this.type===Nu&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=f!==this.type;N&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=I.length;U<W;U++){let $=I[U],J=$.shadow;if(J===void 0){ne("WebGLShadowMap:",$,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Z,J.map===null||N===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===br){if($.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new bn(s.x,s.y,{format:_i,type:xi,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),J.map.texture.name=$.name+".shadowMap",J.map.depthTexture=new mi(s.x,s.y,Jn),J.map.depthTexture.name=$.name+".shadowMapDepth",J.map.depthTexture.format=ki,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=sn,J.map.depthTexture.magFilter=sn}else $.isPointLight?(J.map=new Sa(s.x),J.map.depthTexture=new ra(s.x,gi)):(J.map=new bn(s.x,s.y),J.map.depthTexture=new mi(s.x,s.y,gi)),J.map.depthTexture.name=$.name+".shadowMap",J.map.depthTexture.format=ki,this.type===ha?(J.map.depthTexture.compareFunction=Z?oh:_a,J.map.depthTexture.minFilter=Qe,J.map.depthTexture.magFilter=Qe):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=sn,J.map.depthTexture.magFilter=sn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let j=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();$.isPointLight!==!0&&J.updateMatrices($,p);let H=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:p.layers;for(let ht=0;ht<j;ht++){let mt=J.getCamera(ht);if($.isPointLight){let et=J.camera,vt=J.matrix,Rt=$.distance||et.far;Rt!==et.far&&(et.far=Rt,et.updateProjectionMatrix()),ya.setFromMatrixPosition($.matrixWorld),et.position.copy(ya),yh.copy(et.position),yh.add(Gv[ht]),et.up.copy(Vv[ht]),et.lookAt(yh),et.updateMatrixWorld(),vt.makeTranslation(-ya.x,-ya.y,-ya.z),zf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),J._frustum.setFromProjectionMatrix(zf,et.coordinateSystem,et.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(J.map),i.clear());let et=J.getViewport(ht);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),D.viewport(a)}n=J.getFrustum(ht),C(d,p,mt,$,H,this.type)}J.isPointLightShadow!==!0&&this.type===br&&M(J,p),J.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(R,w,O)};function M(I,d){let p=t.update(_);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null?I.mapPass=new bn(s.x,s.y,{format:_i,type:xi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(d,null,p,h,_,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(d,null,p,x,_,null)}function L(I,d,p,R){let w=null,O=p.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)w=O;else if(w=p.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let D=w.uuid,N=d.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let W=U[N];W===void 0&&(W=w.clone(),U[N]=W,d.addEventListener("dispose",P)),w=W}if(w.visible=d.visible,w.wireframe=d.wireframe,R===br?w.side=d.shadowSide!==null?d.shadowSide:d.side:w.side=d.shadowSide!==null?d.shadowSide:g[d.side],w.alphaMap=d.alphaMap,w.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,w.map=d.map,w.clipShadows=d.clipShadows,w.clippingPlanes=d.clippingPlanes,w.clipIntersection=d.clipIntersection,w.displacementMap=d.displacementMap,w.displacementScale=d.displacementScale,w.displacementBias=d.displacementBias,w.wireframeLinewidth=d.wireframeLinewidth,w.linewidth=d.linewidth,p.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=p}return w}function C(I,d,p,R,w,O){if(I.visible===!1)return;if(I.layers.test(w)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&O===br)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,I.matrixWorld);let U=t.update(I),W=I.material;if(Array.isArray(W)){let $=U.groups;for(let J=0,rt=$.length;J<rt;J++){let Z=$[J],j=W[Z.materialIndex];if(j&&j.visible){let H=L(I,j,R,O);I.onBeforeShadow(i,I,d,p,U,H,Z),i.renderBufferDirect(p,null,U,H,I,Z),I.onAfterShadow(i,I,d,p,U,H,Z)}}}else if(W.visible){let $=L(I,W,R,O);I.onBeforeShadow(i,I,d,p,U,$,null),i.renderBufferDirect(p,null,U,$,I,null),I.onAfterShadow(i,I,d,p,U,$,null)}}let N=I.children;for(let U=0,W=N.length;U<W;U++)C(N[U],d,p,R,w,O)}function P(I){I.target.removeEventListener("dispose",P);for(let p in c){let R=c[p],w=I.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function Wv(i,t){function e(){let V=!1,pt=new xe,lt=null,Pt=new xe(0,0,0,0);return{setMask:function(Tt){lt!==Tt&&!V&&(i.colorMask(Tt,Tt,Tt,Tt),lt=Tt)},setLocked:function(Tt){V=Tt},setClear:function(Tt,Lt,$t,ue,wt){wt===!0&&(Tt*=ue,Lt*=ue,$t*=ue),pt.set(Tt,Lt,$t,ue),Pt.equals(pt)===!1&&(i.clearColor(Tt,Lt,$t,ue),Pt.copy(pt))},reset:function(){V=!1,lt=null,Pt.set(-1,0,0,0)}}}function n(){let V=!1,pt=!1,lt=null,Pt=null,Tt=null;return{setReversed:function(Lt){if(pt!==Lt){let $t=t.get("EXT_clip_control");Lt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),pt=Lt;let ue=Tt;Tt=null,this.setClear(ue)}},getReversed:function(){return pt},setTest:function(Lt){Lt?_t(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Lt){lt!==Lt&&!V&&(i.depthMask(Lt),lt=Lt)},setFunc:function(Lt){if(pt&&(Lt=uf[Lt]),Pt!==Lt){switch(Lt){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Lt}},setLocked:function(Lt){V=Lt},setClear:function(Lt){Tt!==Lt&&(Tt=Lt,pt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){V=!1,lt=null,Pt=null,Tt=null,pt=!1}}}function s(){let V=!1,pt=null,lt=null,Pt=null,Tt=null,Lt=null,$t=null,ue=null,wt=null;return{setTest:function(jt){V||(jt?_t(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(jt){pt!==jt&&!V&&(i.stencilMask(jt),pt=jt)},setFunc:function(jt,ce,Bt){(lt!==jt||Pt!==ce||Tt!==Bt)&&(i.stencilFunc(jt,ce,Bt),lt=jt,Pt=ce,Tt=Bt)},setOp:function(jt,ce,Bt){(Lt!==jt||$t!==ce||ue!==Bt)&&(i.stencilOp(jt,ce,Bt),Lt=jt,$t=ce,ue=Bt)},setLocked:function(jt){V=jt},setClear:function(jt){wt!==jt&&(i.clearStencil(jt),wt=jt)},reset:function(){V=!1,pt=null,lt=null,Pt=null,Tt=null,Lt=null,$t=null,ue=null,wt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},g={},h={},x=new WeakMap,y=[],_=null,m=!1,f=null,M=null,L=null,C=null,P=null,I=null,d=null,p=new Re(0,0,0),R=0,w=!1,O=null,D=null,N=null,U=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),J=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),J=rt>=2);let j=null,H={},ht=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),et=new xe().fromArray(ht),vt=new xe().fromArray(mt);function Rt(V,pt,lt,Pt){let Tt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(V,Lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<lt;$t++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(pt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Lt}let yt={};yt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(xr),Sn(!1),Ye(kc),_t(i.CULL_FACE),fn(Bs);function _t(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function kt(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ve(V,pt){return h[V]!==pt?(i.bindFramebuffer(V,pt),h[V]=pt,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pt),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Zt(V,pt){let lt=y,Pt=!1;if(V){lt=x.get(pt),lt===void 0&&(lt=[],x.set(pt,lt));let Tt=V.textures;if(lt.length!==Tt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,$t=Tt.length;Lt<$t;Lt++)lt[Lt]=i.COLOR_ATTACHMENT0+Lt;lt.length=Tt.length,Pt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(lt)}function Ce(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let Ue={[zs]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};Ue[Fu]=i.MIN,Ue[Ou]=i.MAX;let ge={[Bu]:i.ZERO,[Ko]:i.ONE,[zu]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Vu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function fn(V,pt,lt,Pt,Tt,Lt,$t,ue,wt,jt){if(V===Bs){m===!0&&(kt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),V!==Yo){if(V!==f||jt!==w){if((M!==zs||P!==zs)&&(i.blendEquation(i.FUNC_ADD),M=zs,P=zs),jt)switch(V){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",V);break}else switch(V){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",V);break}L=null,C=null,I=null,d=null,p.set(0,0,0),R=0,f=V,w=jt}return}Tt=Tt||pt,Lt=Lt||lt,$t=$t||Pt,(pt!==M||Tt!==P)&&(i.blendEquationSeparate(Ue[pt],Ue[Tt]),M=pt,P=Tt),(lt!==L||Pt!==C||Lt!==I||$t!==d)&&(i.blendFuncSeparate(ge[lt],ge[Pt],ge[Lt],ge[$t]),L=lt,C=Pt,I=Lt,d=$t),(ue.equals(p)===!1||wt!==R)&&(i.blendColor(ue.r,ue.g,ue.b,wt),p.copy(ue),R=wt),f=V,w=!1}function rn(V,pt){V.side===gn?kt(i.CULL_FACE):_t(i.CULL_FACE);let lt=V.side===Fn;pt&&(lt=!lt),Sn(lt),V.blending===wr&&V.transparent===!1?fn(Bs):fn(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Pt=V.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),on(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Sn(V){O!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),O=V)}function Ye(V){V!==Iu?(_t(i.CULL_FACE),V!==D&&(V===kc?i.cullFace(i.BACK):V===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),D=V}function Wn(V){V!==N&&(J&&i.lineWidth(V),N=V)}function on(V,pt,lt){V?(_t(i.POLYGON_OFFSET_FILL),(U!==pt||W!==lt)&&(U=pt,W=lt,a.getReversed()&&(pt=-pt,lt=-lt),i.polygonOffset(pt,lt))):kt(i.POLYGON_OFFSET_FILL)}function te(V){V?_t(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function ln(V){V===void 0&&(V=i.TEXTURE0+$-1),j!==V&&(i.activeTexture(V),j=V)}function In(V,pt,lt){lt===void 0&&(j===null?lt=i.TEXTURE0+$-1:lt=j);let Pt=H[lt];Pt===void 0&&(Pt={type:void 0,texture:void 0},H[lt]=Pt),(Pt.type!==V||Pt.texture!==pt)&&(j!==lt&&(i.activeTexture(lt),j=lt),i.bindTexture(V,pt||yt[V]),Pt.type=V,Pt.texture=pt)}function q(){let V=H[j];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Bn(){try{i.compressedTexImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function He(){try{i.compressedTexImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function ie(){try{i.texStorage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function B(){try{i.texStorage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function T(){try{i.texImage2D(...arguments)}catch(V){oe("WebGLState:",V)}}function st(){try{i.texImage3D(...arguments)}catch(V){oe("WebGLState:",V)}}function bt(V){return g[V]!==void 0?g[V]:i.getParameter(V)}function gt(V,pt){g[V]!==pt&&(i.pixelStorei(V,pt),g[V]=pt)}function Ct(V){et.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),et.copy(V))}function Dt(V){vt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),vt.copy(V))}function ut(V,pt){let lt=c.get(pt);lt===void 0&&(lt=new WeakMap,c.set(pt,lt));let Pt=lt.get(V);Pt===void 0&&(Pt=i.getUniformBlockIndex(pt,V.name),i.uniformBlockBinding(pt,Pt,Pt),lt.set(V,Pt))}function ft(V,pt,lt){let Tt=c.get(pt).get(V);l[Tt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,lt),l[Tt]=lt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},j=null,H={},h={},l={},x=new WeakMap,y=[],_=null,m=!1,f=null,M=null,L=null,C=null,P=null,I=null,d=null,p=new Re(0,0,0),R=0,w=!1,O=null,D=null,N=null,U=null,W=null,et.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:kt,bindFramebuffer:ve,drawBuffers:Zt,useProgram:Ce,setBlending:fn,setMaterial:rn,setFlipSided:Sn,setCullFace:Ye,setLineWidth:Wn,setPolygonOffset:on,setScissorTest:te,activeTexture:ln,bindTexture:In,unbindTexture:q,compressedTexImage2D:Bn,compressedTexImage3D:He,texImage2D:T,texImage3D:st,pixelStorei:gt,getParameter:bt,updateUBOMapping:ut,uniformBlockBinding:ft,texStorage2D:ie,texStorage3D:B,texSubImage2D:Fe,texSubImage3D:Ot,compressedTexSubImage2D:We,compressedTexSubImage3D:Jt,scissor:Ct,viewport:Dt,reset:Nt}}function Xv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,g=new Set,h,x=new WeakMap,y=new Set,_=new FinalizationRegistry(B=>y.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(B,T){return m?new OffscreenCanvas(B,T):Zr("canvas")}function M(B,T,st){let bt=1,gt=ie(B);if((gt.width>st||gt.height>st)&&(bt=st/Math.max(gt.width,gt.height)),bt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Ct=Math.floor(bt*gt.width),Dt=Math.floor(bt*gt.height);h===void 0&&(h=f(Ct,Dt));let ut=T?f(Ct,Dt):h;return ut.width=Ct,ut.height=Dt,ut.getContext("2d").drawImage(B,0,0,Ct,Dt),ne("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Ct+"x"+Dt+")."),ut}else return"data"in B&&ne("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),B;return B}function L(B){return B.generateMipmaps}function C(B){i.generateMipmap(B)}function P(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(B,T,st,bt,gt,Ct=!1){if(B!==null){if(i[B]!==void 0)return i[B];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Dt;bt&&(Dt=t.get("EXT_texture_norm16"),Dt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=T;if(T===i.RED&&(st===i.FLOAT&&(ut=i.R32F),st===i.HALF_FLOAT&&(ut=i.R16F),st===i.UNSIGNED_BYTE&&(ut=i.R8),st===i.UNSIGNED_SHORT&&Dt&&(ut=Dt.R16_EXT),st===i.SHORT&&Dt&&(ut=Dt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(ut=i.R8UI),st===i.UNSIGNED_SHORT&&(ut=i.R16UI),st===i.UNSIGNED_INT&&(ut=i.R32UI),st===i.BYTE&&(ut=i.R8I),st===i.SHORT&&(ut=i.R16I),st===i.INT&&(ut=i.R32I)),T===i.RG&&(st===i.FLOAT&&(ut=i.RG32F),st===i.HALF_FLOAT&&(ut=i.RG16F),st===i.UNSIGNED_BYTE&&(ut=i.RG8),st===i.UNSIGNED_SHORT&&Dt&&(ut=Dt.RG16_EXT),st===i.SHORT&&Dt&&(ut=Dt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(ut=i.RG8UI),st===i.UNSIGNED_SHORT&&(ut=i.RG16UI),st===i.UNSIGNED_INT&&(ut=i.RG32UI),st===i.BYTE&&(ut=i.RG8I),st===i.SHORT&&(ut=i.RG16I),st===i.INT&&(ut=i.RG32I)),T===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),st===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),st===i.UNSIGNED_INT&&(ut=i.RGB32UI),st===i.BYTE&&(ut=i.RGB8I),st===i.SHORT&&(ut=i.RGB16I),st===i.INT&&(ut=i.RGB32I)),T===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),st===i.UNSIGNED_INT&&(ut=i.RGBA32UI),st===i.BYTE&&(ut=i.RGBA8I),st===i.SHORT&&(ut=i.RGBA16I),st===i.INT&&(ut=i.RGBA32I)),T===i.RGB&&(st===i.UNSIGNED_SHORT&&Dt&&(ut=Dt.RGB16_EXT),st===i.SHORT&&Dt&&(ut=Dt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),T===i.RGBA){let ft=Ct?Kr:we.getTransfer(gt);st===i.FLOAT&&(ut=i.RGBA32F),st===i.HALF_FLOAT&&(ut=i.RGBA16F),st===i.UNSIGNED_BYTE&&(ut=ft===Ne?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Dt&&(ut=Dt.RGBA16_EXT),st===i.SHORT&&Dt&&(ut=Dt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function d(B,T){let st;return B?T===null||T===gi||T===Gs?st=i.DEPTH24_STENCIL8:T===Jn?st=i.DEPTH32F_STENCIL8:T===Ms&&(st=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gi||T===Gs?st=i.DEPTH_COMPONENT24:T===Jn?st=i.DEPTH_COMPONENT32F:T===Ms&&(st=i.DEPTH_COMPONENT16),st}function p(B,T){return L(B)===!0||B.isFramebufferTexture&&B.minFilter!==sn&&B.minFilter!==Qe?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function R(B){let T=new WeakRef(B);n.get(B).__ref=T,y.add(T),_.register(B,T,T)}function w(B){let T=n.get(B).__ref;T!==void 0&&(y.delete(T),_.unregister(T))}function O(B){N(B.target)}function D(B){U(B.target)}function N(B){B.removeEventListener("dispose",O),w(B),$(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&g.delete(B)}function U(B){B.removeEventListener("dispose",D),w(B),rt(B)}function W(){for(let B of y){let T=B.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):N(T))}y.clear(),g.clear()}function $(B){let T=n.get(B);if(T.__webglInit===void 0)return;let st=B.source,bt=x.get(st);if(bt){let gt=bt[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&J(B),Object.keys(bt).length===0&&x.delete(st)}n.remove(B)}function J(B){let T=n.get(B);i.deleteTexture(T.__webglTexture);let st=B.source,bt=x.get(st);delete bt[T.__cacheKey],a.memory.textures--}function rt(B){let T=n.get(B);T.__depthDisposeCallback&&T.__depthDisposeCallback();let st=B.depthTexture;if(st&&st.renderTarget===B&&N(st),B.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Ct=0;Ct<T.__webglFramebuffer[gt].length;Ct++)i.deleteFramebuffer(T.__webglFramebuffer[gt][Ct]);else i.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[gt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let bt=B.textures;for(let gt=0,Ct=bt.length;gt<Ct;gt++){let Dt=n.get(bt[gt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(bt[gt])}n.remove(B)}let Z=0;function j(){Z=0}function H(){return Z}function ht(B){Z=B}function mt(){let B=Z;return B>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,B}function et(B){let T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.mipmapsAutoUpdate),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function vt(B,T){let st=n.get(B);if(B.isVideoTexture&&We(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&st.__version!==B.version){let bt=B.image;if(bt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(st,B,T);return}}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+T)}function Rt(B,T){let st=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){rn(st,B,T);return}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+T)}function yt(B,T){let st=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){rn(st,B,T);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+T)}function _t(B,T){let st=n.get(B);if(B.version>0&&st.__version!==B.version){Sn(st,B,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+T)}let kt={[Us]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},ve={[sn]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Zt={[nf]:i.NEVER,[lh]:i.ALWAYS,[sf]:i.LESS,[_a]:i.LEQUAL,[rf]:i.EQUAL,[oh]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function Ce(B,T){if(T.type===Jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Qe||T.magFilter===Jo||T.magFilter===fa||T.magFilter===ii||T.minFilter===Qe||T.minFilter===Jo||T.minFilter===fa||T.minFilter===ii)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,kt[T.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,kt[T.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,kt[T.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ve[T.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==fa&&T.minFilter!==ii||T.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ue(B,T){let st=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",O),R(T));let bt=T.source,gt=x.get(bt);gt===void 0&&(gt={},x.set(bt,gt));let Ct=et(T);if(Ct!==B.__cacheKey){gt[Ct]===void 0&&(gt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),gt[Ct].usedTimes++;let Dt=gt[B.__cacheKey];Dt!==void 0&&(gt[B.__cacheKey].usedTimes--,Dt.usedTimes===0&&J(T)),B.__cacheKey=Ct,B.__webglTexture=gt[Ct].texture}return st}function ge(B,T,st){return Math.floor(Math.floor(B/st)/T)}function fn(B,T,st,bt){let Ct=B.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,st,bt,T.data);else{Ct.sort((V,pt)=>V.start-pt.start);let Dt=0;for(let V=1;V<Ct.length;V++){let pt=Ct[Dt],lt=Ct[V],Pt=pt.start+pt.count,Tt=ge(lt.start,T.width,4),Lt=ge(pt.start,T.width,4);lt.start<=Pt+1&&Tt===Lt&&ge(lt.start+lt.count-1,T.width,4)===Tt?pt.count=Math.max(pt.count,lt.start+lt.count-pt.start):(++Dt,Ct[Dt]=lt)}Ct.length=Dt+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let V=0,pt=Ct.length;V<pt;V++){let lt=Ct[V],Pt=Math.floor(lt.start/4),Tt=Math.ceil(lt.count/4),Lt=Pt%T.width,$t=Math.floor(Pt/T.width),ue=Tt,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,Lt,$t,ue,wt,st,bt,T.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function rn(B,T,st){let bt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=i.TEXTURE_3D);let gt=Ue(B,T),Ct=T.source;e.bindTexture(bt,B.__webglTexture,i.TEXTURE0+st);let Dt=n.get(Ct);if(Ct.version!==Dt.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let wt=we.getPrimaries(we.workingColorSpace),jt=T.colorSpace===Qn?null:we.getPrimaries(T.colorSpace),ce=T.colorSpace===Qn||wt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ft=M(T.image,!1,s.maxTextureSize);ft=Jt(T,ft);let Nt=r.convert(T.format,T.colorSpace),V=r.convert(T.type),pt=I(T.internalFormat,Nt,V,T.normalized,T.colorSpace,T.isVideoTexture);Ce(bt,T);let lt,Pt=T.mipmaps,Tt=T.isVideoTexture!==!0,Lt=Dt.__version===void 0||gt===!0,$t=Ct.dataReady,ue=p(T,ft);if(T.isDepthTexture)pt=d(T.format===qi,T.type),Lt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,pt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,pt,ft.width,ft.height,0,Nt,V,null));else if(T.isDataTexture)if(Pt.length>0){Tt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ue,pt,Pt[0].width,Pt[0].height);for(let wt=0,jt=Pt.length;wt<jt;wt++)lt=Pt[wt],Tt?$t&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,lt.width,lt.height,Nt,V,lt.data):e.texImage2D(i.TEXTURE_2D,wt,pt,lt.width,lt.height,0,Nt,V,lt.data);T.generateMipmaps=!1}else Tt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ue,pt,ft.width,ft.height),$t&&fn(T,ft,Nt,V)):e.texImage2D(i.TEXTURE_2D,0,pt,ft.width,ft.height,0,Nt,V,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Tt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,pt,Pt[0].width,Pt[0].height,ft.depth);for(let wt=0,jt=Pt.length;wt<jt;wt++)if(lt=Pt[wt],T.format!==On)if(Nt!==null)if(Tt){if($t)if(T.layerUpdates.size>0){let ce=dh(lt.width,lt.height,T.format,T.type);for(let Bt of T.layerUpdates){let Pe=lt.data.subarray(Bt*ce/lt.data.BYTES_PER_ELEMENT,(Bt+1)*ce/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Bt,lt.width,lt.height,1,Nt,Pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,lt.width,lt.height,ft.depth,Nt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,pt,lt.width,lt.height,ft.depth,0,lt.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,lt.width,lt.height,ft.depth,Nt,V,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,pt,lt.width,lt.height,ft.depth,0,Nt,V,lt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Tt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ue,pt,Pt[0].width,Pt[0].height);for(let wt=0,jt=Pt.length;wt<jt;wt++)lt=Pt[wt],T.format!==On?Nt!==null?Tt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,lt.width,lt.height,Nt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,pt,lt.width,lt.height,0,lt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?$t&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,lt.width,lt.height,Nt,V,lt.data):e.texImage2D(i.TEXTURE_2D,wt,pt,lt.width,lt.height,0,Nt,V,lt.data)}else if(T.isDataArrayTexture)if(Tt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,pt,ft.width,ft.height,ft.depth),$t)if(T.layerUpdates.size>0){let wt=dh(ft.width,ft.height,T.format,T.type);for(let jt of T.layerUpdates){let ce=ft.data.subarray(jt*wt/ft.data.BYTES_PER_ELEMENT,(jt+1)*wt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,ft.width,ft.height,1,Nt,V,ce)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Nt,V,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,ft.width,ft.height,ft.depth,0,Nt,V,ft.data);else if(T.isData3DTexture)Tt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ue,pt,ft.width,ft.height,ft.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Nt,V,ft.data)):e.texImage3D(i.TEXTURE_3D,0,pt,ft.width,ft.height,ft.depth,0,Nt,V,ft.data);else if(T.isFramebufferTexture){if(Lt)if(Tt)e.texStorage2D(i.TEXTURE_2D,ue,pt,ft.width,ft.height);else{let wt=ft.width,jt=ft.height;for(let ce=0;ce<ue;ce++)e.texImage2D(i.TEXTURE_2D,ce,pt,wt,jt,0,Nt,V,null),wt>>=1,jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let wt=i.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),ft.parentNode!==wt){wt.appendChild(ft),g.add(T),wt.onpaint=jt=>{let ce=jt.changedElements;for(let Bt of g)ce.includes(Bt.image)&&(Bt.needsUpdate=!0)},wt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{let ce=i.RGBA,Bt=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,Bt,Pe,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Tt&&Lt){let wt=ie(Pt[0]);e.texStorage2D(i.TEXTURE_2D,ue,pt,wt.width,wt.height)}for(let wt=0,jt=Pt.length;wt<jt;wt++)lt=Pt[wt],Tt?$t&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Nt,V,lt):e.texImage2D(i.TEXTURE_2D,wt,pt,Nt,V,lt);T.generateMipmaps=!1}else if(Tt){if(Lt){let wt=ie(ft);e.texStorage2D(i.TEXTURE_2D,ue,pt,wt.width,wt.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,V,ft)}else e.texImage2D(i.TEXTURE_2D,0,pt,Nt,V,ft);L(T)&&T.mipmapsAutoUpdate===!0&&C(bt),Dt.__version=Ct.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function Sn(B,T,st){if(T.image.length!==6)return;let bt=Ue(B,T),gt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+st);let Ct=n.get(gt);if(gt.version!==Ct.__version||bt===!0){e.activeTexture(i.TEXTURE0+st);let Dt=we.getPrimaries(we.workingColorSpace),ut=T.colorSpace===Qn?null:we.getPrimaries(T.colorSpace),ft=T.colorSpace===Qn||Dt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,V=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Bt=0;Bt<6;Bt++)!Nt&&!V?pt[Bt]=M(T.image[Bt],!0,s.maxCubemapSize):pt[Bt]=V?T.image[Bt].image:T.image[Bt],pt[Bt]=Jt(T,pt[Bt]);let lt=pt[0],Pt=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),Lt=I(T.internalFormat,Pt,Tt,T.normalized,T.colorSpace),$t=T.isVideoTexture!==!0,ue=Ct.__version===void 0||bt===!0,wt=gt.dataReady,jt=p(T,lt);Ce(i.TEXTURE_CUBE_MAP,T);let ce;if(T.isDepthTexture){if(Lt=d(T.format===qi,T.type),ue)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,lt.width,lt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,lt.width,lt.height,0,Pt,Tt,null)}else if(Nt){$t&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Lt,lt.width,lt.height);for(let Bt=0;Bt<6;Bt++){ce=pt[Bt].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let en=ce[Pe];T.format!==On?Pt!==null?$t?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,0,0,en.width,en.height,Pt,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,Lt,en.width,en.height,0,en.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,0,0,en.width,en.height,Pt,Tt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe,Lt,en.width,en.height,0,Pt,Tt,en.data)}}}else{if(ce=T.mipmaps,$t&&ue){ce.length>0&&jt++;let Bt=ie(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Lt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(V){$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,pt[Bt].width,pt[Bt].height,Pt,Tt,pt[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,pt[Bt].width,pt[Bt].height,0,Pt,Tt,pt[Bt].data);for(let Pe=0;Pe<ce.length;Pe++){let Ln=ce[Pe].image[Bt].image;$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,0,0,Ln.width,Ln.height,Pt,Tt,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,Lt,Ln.width,Ln.height,0,Pt,Tt,Ln.data)}}else{$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Pt,Tt,pt[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,Pt,Tt,pt[Bt]);for(let Pe=0;Pe<ce.length;Pe++){let en=ce[Pe];$t?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,0,0,Pt,Tt,en.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Pe+1,Lt,Pt,Tt,en.image[Bt])}}}L(T)&&T.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Ct.__version=gt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function Ye(B,T,st,bt,gt,Ct){let Dt=r.convert(st.format,st.colorSpace),ut=r.convert(st.type),ft=I(st.internalFormat,Dt,ut,st.normalized,st.colorSpace),Nt=n.get(T),V=n.get(st);if(V.__renderTarget=T,!Nt.__hasExternalTextures){let pt=Math.max(1,T.width>>Ct),lt=Math.max(1,T.height>>Ct);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Ct,ft,pt,lt,T.depth,0,Dt,ut,null):e.texImage2D(gt,Ct,ft,pt,lt,0,Dt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,gt,V.__webglTexture,0,Fe(T)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,gt,V.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(B,T,st){if(i.bindRenderbuffer(i.RENDERBUFFER,B),T.depthBuffer){let bt=T.depthTexture,gt=bt&&bt.isDepthTexture?bt.type:null,Ct=d(T.stencilBuffer,gt),Dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),Ct,T.width,T.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),Ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,B)}else{let bt=T.textures;for(let gt=0;gt<bt.length;gt++){let Ct=bt[gt],Dt=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),ft=I(Ct.internalFormat,Dt,ut,Ct.normalized,Ct.colorSpace);Ot(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),ft,T.width,T.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(B,T,st){let bt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(T.depthTexture);gt.__renderTarget=T;let Ct=bt?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Ct.width!==T.width||Ct.height!==T.height)&&(Ct.width=T.width,Ct.height=T.height,T.depthTexture.needsUpdate=!0),bt?_t(T.depthTexture,0):vt(T.depthTexture,0);let Dt=gt.__webglTexture,ut=Fe(T),ft=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Nt=T.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ki)Ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,ft,Dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,ft,Dt,0);else if(T.depthTexture.format===qi)Ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,ft,Dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,ft,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(B){let T=n.get(B),st=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){let bt=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",gt)};bt.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=bt}if(B.depthTexture&&!T.__autoAllocateDepthBuffer)if(st)for(let bt=0;bt<6;bt++)on(T.__webglFramebuffer[bt],B,bt);else B.texture.mipmaps.length>0?on(T.__webglFramebuffer[0],B,0):on(T.__webglFramebuffer,B,0);else if(st){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=i.createRenderbuffer(),Wn(T.__webglDepthbuffer[bt],B,!1);else{let gt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ct)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Wn(T.__webglDepthbuffer,B,!1);else{let gt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(B,T,st){let bt=n.get(B);T!==void 0&&Ye(bt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&te(B)}function In(B){let T=B.texture,st=n.get(B),bt=n.get(T);B.addEventListener("dispose",D),R(B);let gt=B.textures,Ct=B.isWebGLCubeRenderTarget===!0,Dt=gt.length>1;if(Dt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=T.version,a.memory.textures++),Ct){st.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0){st.__webglFramebuffer[ut]=[];for(let ft=0;ft<T.mipmaps.length;ft++)st.__webglFramebuffer[ut][ft]=i.createFramebuffer()}else st.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(T.mipmaps.length>0){st.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)st.__webglFramebuffer[ut]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ut=0,ft=gt.length;ut<ft;ut++){let Nt=n.get(gt[ut]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Ot(B)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ut=0;ut<gt.length;ut++){let ft=gt[ut];st.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[ut]);let Nt=r.convert(ft.format,ft.colorSpace),V=r.convert(ft.type),pt=I(ft.internalFormat,Nt,V,ft.normalized,ft.colorSpace,B.isXRRenderTarget===!0),lt=Fe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,pt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,st.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Wn(st.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)Ye(st.__webglFramebuffer[ut][ft],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft);else Ye(st.__webglFramebuffer[ut],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);L(T)?C(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let ut=0,ft=gt.length;ut<ft;ut++){let Nt=gt[ut],V=n.get(Nt),pt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(pt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,V.__webglTexture),Ce(pt,Nt),Ye(st.__webglFramebuffer,B,Nt,i.COLOR_ATTACHMENT0+ut,pt,0),L(Nt)&&C(pt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ut=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,bt.__webglTexture),Ce(ut,T),T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)Ye(st.__webglFramebuffer[ft],B,T,i.COLOR_ATTACHMENT0,ut,ft);else Ye(st.__webglFramebuffer,B,T,i.COLOR_ATTACHMENT0,ut,0);L(T)?C(ut):T.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&te(B)}function q(B){let T=B.textures;for(let st=0,bt=T.length;st<bt;st++){let gt=T[st];if(L(gt)&&gt.mipmapsAutoUpdate===!0){let Ct=P(B),Dt=n.get(gt).__webglTexture;e.bindTexture(Ct,Dt),C(Ct),e.unbindTexture()}}}let Bn=[];function He(B){if(B.samples>0){if(Ot(B)===!1){let T=B.textures,st=B.width,bt=B.height,gt=i.COLOR_BUFFER_BIT,Ct=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(B),ut=T.length>1;if(ut)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let V=n.get(T[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,st,bt,0,0,st,bt,gt,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+Nt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Bn.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let V=n.get(T[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let T=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Fe(B){return Math.min(s.maxSamples,B.samples)}function Ot(B){let T=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(B){let T=a.render.frame;u.get(B)!==T&&(u.set(B,T),B.update())}function Jt(B,T){let st=B.colorSpace,bt=B.format,gt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||st!==Fs&&st!==Qn&&(we.getTransfer(st)===Ne?(bt!==On||gt!==un)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",st)),T}function ie(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=j,this.getTextureUnits=H,this.setTextureUnits=ht,this.setTexture2D=vt,this.setTexture2DArray=Rt,this.setTexture3D=yt,this.setTextureCube=_t,this.rebindTextures=ln,this.setupRenderTarget=In,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=Ot,this.dispose=W}function qv(i,t){function e(n,s=Qn){let r,a=we.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===On)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===vi)return i.RED;if(n===el)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===xa||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Al||n===Tl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Ll||n===va||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ei({vertexShader:Yv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mn(new oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,g=null,h=null,x=null,y=null,_=typeof XRWebGLBinding<"u",m=new Eh,f={},M=e.getContextAttributes(),L=null,C=null,P=[],I=[],d=new Ae,p=null,R=null,w=new Un;w.viewport=new xe;let O=new Un;O.viewport=new xe;let D=[w,O],N=new Xo,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let vt=P[et];return vt===void 0&&(vt=new yr,P[et]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(et){let vt=P[et];return vt===void 0&&(vt=new yr,P[et]=vt),vt.getGripSpace()},this.getHand=function(et){let vt=P[et];return vt===void 0&&(vt=new yr,P[et]=vt),vt.getHandSpace()};function $(et){let vt=I.indexOf(et.inputSource);if(vt===-1)return;let Rt=P[vt];Rt!==void 0&&(Rt.update(et.inputSource,et.frame,c||a),Rt.dispatchEvent({type:et.type,data:et.inputSource}))}function J(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let et=0;et<P.length;et++){let vt=I[et];vt!==null&&(I[et]=null,P[et].disconnect(vt))}U=null,W=null,m.reset();for(let et in f)delete f[et];if(t.setRenderTarget(L),x=null,h=null,g=null,s=null,C=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(d.width,d.height,!1),R!==null){let et=R.camera;et.fov=R.fov,et.zoom=R.zoom,et.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),M.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,yt=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?qi:ki,yt=M.stencil?Gs:gi);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};g=this.getBinding(),h=g.createProjectionLayer(kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),C=new bn(h.textureWidth,h.textureHeight,{format:On,type:un,depthTexture:new mi(h.textureWidth,h.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new bn(x.framebufferWidth,x.framebufferHeight,{format:On,type:un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(et){for(let vt=0;vt<et.removed.length;vt++){let Rt=et.removed[vt],yt=I.indexOf(Rt);yt>=0&&(I[yt]=null,P[yt].disconnect(Rt))}for(let vt=0;vt<et.added.length;vt++){let Rt=et.added[vt],yt=I.indexOf(Rt);if(yt===-1){for(let kt=0;kt<P.length;kt++)if(kt>=I.length){I.push(Rt),yt=kt;break}else if(I[kt]===null){I[kt]=Rt,yt=kt;break}if(yt===-1)break}let _t=P[yt];_t&&_t.connect(Rt)}}function Z(et,vt){vt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(vt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let vt=et.near,Rt=et.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),N.near=O.near=w.near=vt,N.far=O.far=w.far=Rt,(U!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,W=N.far),N.layers.mask=et.layers.mask|6,w.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;let yt=et.parent,_t=N.cameras;Z(N,yt);for(let kt=0;kt<_t.length;kt++)Z(_t[kt],yt);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&et.isPerspectiveCamera&&(R={camera:et,fov:et.fov,zoom:et.zoom}),j(et,N,yt)};function j(et,vt,Rt){Rt===null?et.matrix.copy(vt.matrixWorld):(et.matrix.copy(Rt.matrixWorld),et.matrix.invert(),et.matrix.multiply(vt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(vt.projectionMatrix),et.projectionMatrixInverse.copy(vt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=So*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(et){return f[et]};let H=null;function ht(et,vt){if(u=vt.getViewerPose(c||a),y=vt,u!==null){let Rt=u.views;x!==null&&(t.setRenderTargetFramebuffer(C,x.framebuffer),t.setRenderTarget(C));let yt=!1;Rt.length!==N.cameras.length&&(N.cameras.length=0,yt=!0);for(let Zt=0;Zt<Rt.length;Zt++){let Ce=Rt[Zt],Ue=null;if(x!==null)Ue=x.getViewport(Ce);else{let fn=g.getViewSubImage(h,Ce);Ue=fn.viewport,Zt===0&&(t.setRenderTargetTextures(C,fn.colorTexture,fn.depthStencilTexture),t.setRenderTarget(C))}let ge=D[Zt];ge===void 0&&(ge=new Un,ge.layers.enable(Zt),ge.viewport=new xe,D[Zt]=ge),ge.matrix.fromArray(Ce.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ce.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Zt===0&&(N.matrix.copy(ge.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),yt===!0&&N.cameras.push(ge)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let Zt=g.getDepthInformation(Rt[0]);Zt&&Zt.isValid&&Zt.texture&&m.init(Zt,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),g=n.getBinding();for(let Zt=0;Zt<Rt.length;Zt++){let Ce=Rt[Zt].camera;if(Ce){let Ue=f[Ce];Ue||(Ue=new aa,f[Ce]=Ue);let ge=g.getCameraImage(Ce);Ue.sourceTexture=ge}}}}for(let Rt=0;Rt<P.length;Rt++){let yt=I[Rt],_t=P[Rt];yt!==null&&_t!==void 0&&_t.update(yt,vt,c||a)}H&&H(et,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),y=null}let mt=new kf;mt.setAnimationLoop(ht),this.setAnimationLoop=function(et){H=et},this.dispose=function(){}}},$v=new De,Zf=new le;Zf.set(-1,0,0,0,1,0,0,0,1);function Zv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,hh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,L,C){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),g(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&x(m,f,C)):f.isMeshMatcapMaterial?(r(m,f),y(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,L):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Fn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Fn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),L=M.envMap,C=M.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(C)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,L){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=L*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function g(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function x(m,f,M){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jv(i,t,e,n){let s={},r={};function a(M,L){let C=L.program;n.uniformBlockBinding(M,C,s[M.id])}function o(M,L){let C=s[M.id];C===void 0&&(y(M),C=l(M),s[M.id]=C,M.addEventListener("dispose",m));let P=L.program;n.updateUBOMapping(M,P);let I=t.render.frame;r[M.id]!==I&&(c(M),r[M.id]=I)}function l(M){let L=i.createBuffer(),C=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,C,P),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(M){let L=s[M.id],C=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let I=0,d=C.length;I<d;I++){let p=C[I];if(Array.isArray(p))for(let R=0,w=p.length;R<w;R++)u(p[R],I,R,P);else u(p,I,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,L,C,P){if(h(M,L,C,P)===!0){let I=M.__offset,d=M.value;if(Array.isArray(d)){let p=0;for(let R=0;R<d.length;R++){let w=d[R],O=_(w,!0);g(w,M.__data,p),p+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,M.__data)}}function g(M,L,C){typeof M=="number"||typeof M=="boolean"?L[C]=M:M.isMatrix3?(L[C]=M.elements[0],L[C+1]=M.elements[1],L[C+2]=M.elements[2],L[C+3]=0,L[C+4]=M.elements[3],L[C+5]=M.elements[4],L[C+6]=M.elements[5],L[C+7]=0,L[C+8]=M.elements[6],L[C+9]=M.elements[7],L[C+10]=M.elements[8],L[C+11]=0):ArrayBuffer.isView(M)?L.set(M.subarray(0,L.length-C),C):M.toArray(L,C)}function h(M,L,C,P){let I=M.value,d=L+"_"+C;if(Array.isArray(I)){P[d]===void 0&&(P[d]=[]);let p=P[d],R=!1;for(let w=0;w<I.length;w++)x(I[w],p,w)===!0&&(R=!0);return R}return x(I,P,d)}function x(M,L,C){if(L[C]===void 0)return typeof M=="number"||typeof M=="boolean"?L[C]=M:ArrayBuffer.isView(M)?L[C]=M.slice():L[C]=M.clone(),!0;{let P=L[C];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return L[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function y(M){let L=M.uniforms,C=0,P=16;for(let d=0,p=L.length;d<p;d++){let R=Array.isArray(L[d])?L[d]:[L[d]];for(let w=0,O=R.length;w<O;w++){let D=R[w],N=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(L[d])||Array.isArray(D.value),W=C;for(let J=0,rt=N.length;J<rt;J++){let Z=N[J],j=_(Z,U),H=C%P,ht=H%j.boundary,mt=H+ht;C+=ht,mt!==0&&P-mt<j.storage&&(C+=P-mt),J===0&&(W=C),C+=j.storage}let $=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new $((C-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let I=C%P;return I>0&&(C+=P-I),M.__size=C,M.__cache={},this}function _(M,L){let C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=16,C.storage=48):M.isMatrix4?(C.boundary=16,C.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),L===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(M){let L=M.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function jv(){return Ci===null&&(Ci=new Hi(Qv,16,16,_i,xi),Ci.name="DFG_LUT",Ci.minFilter=Qe,Ci.magFilter=Qe,Ci.wrapS=bi,Ci.wrapT=bi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Bl=class{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:x=un}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let _=x,m=new Set([il,nl,el]),f=new Set([un,gi,Ms,Gs,jo,tl]),M=new Uint32Array(4),L=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},P=null,I=null,d=[],p=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,O=!1,D=null,N=null,U=null,W=null;this._outputColorSpace=Kn;let $=0,J=0,rt=null,Z=-1,j=null,H=new xe,ht=new xe,mt=null,et=new Re(0),vt=0,Rt=e.width,yt=e.height,_t=1,kt=null,ve=null,Zt=new xe(0,0,Rt,yt),Ce=new xe(0,0,Rt,yt),Ue=!1,ge=new Os,fn=new Eo,rn=!1,Sn=!1,Ye=new De,Wn=new it,on=new xe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function In(){return rt===null?_t:1}let q=n;function Bn(E,Y){return e.getContext(E,Y)}let He,Fe,Ot,We,Jt,ie,B,T,st,bt,gt,Ct,Dt,ut,ft,Nt,V,pt,lt,Pt,Tt,Lt,$t;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),q===null){let Y="webgl2";if(q=Bn(Y,E),q===null)throw Bn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(E){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),oe("WebGLRenderer: "+E.message),E}function ue(){He=new hx(q),He.init(),Tt=new qv(q,He),Fe=new jg(q,He,t,Tt),Ot=new Wv(q,He),Fe.reversedDepthBuffer&&h&&Ot.buffers.depth.setReversed(!0),N=q.createFramebuffer(),U=q.createFramebuffer(),W=q.createFramebuffer(),We=new dx(q),Jt=new Pv,ie=new Xv(q,He,Ot,Jt,Fe,Tt,We),B=new cx(w),T=new mm(q),Lt=new Jg(q,T),st=new ux(q,T,We,Lt),bt=new mx(q,st,T,Lt,We),pt=new px(q,Fe,ie),ft=new tx(Jt),gt=new Cv(w,B,He,Fe,Lt,ft),Ct=new Zv(w,Jt),Dt=new Lv,ut=new Bv(He),V=new Zg(w,B,Ot,bt,y,l),Nt=new Hv(w,bt,Fe),$t=new Jv(q,We,Fe,Ot),lt=new Qg(q,He,We),Pt=new fx(q,He,We),We.programs=gt.programs,w.capabilities=Fe,w.extensions=He,w.properties=Jt,w.renderLists=Dt,w.shadowMap=Nt,w.state=Ot,w.info=We}_!==un&&(R=new xx(_,e.width,e.height,o,s,r));let wt=new Rh(w,q);this.xr=wt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let E=He.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=He.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E!==void 0&&(_t=E,this.setSize(Rt,yt,!1))},this.getSize=function(E){return E.set(Rt,yt)},this.setSize=function(E,Y,ot=!0){if(wt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=E,yt=Y,e.width=Math.floor(E*_t),e.height=Math.floor(Y*_t),ot===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(Rt*_t,yt*_t).floor()},this.setDrawingBufferSize=function(E,Y,ot){Rt=E,yt=Y,_t=ot,e.width=Math.floor(E*ot),e.height=Math.floor(Y*ot),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(_===un){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(Zt)},this.setViewport=function(E,Y,ot,tt){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,Y,ot,tt),Ot.viewport(H.copy(Zt).multiplyScalar(In()).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,Y,ot,tt){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,Y,ot,tt),Ot.scissor(ht.copy(Ce).multiplyScalar(In()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){Ot.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,ot=!0){let tt=0;if(E){let at=!1;if(rt!==null){let Ut=rt.texture.format;at=m.has(Ut)}if(at){let Ut=rt.texture.type,Ht=f.has(Ut),Ft=V.getClearColor(),zt=V.getClearAlpha(),Kt=Ft.r,ae=Ft.g,de=Ft.b;Ht?(M[0]=Kt,M[1]=ae,M[2]=de,M[3]=zt,q.clearBufferuiv(q.COLOR,0,M)):(L[0]=Kt,L[1]=ae,L[2]=de,L[3]=zt,q.clearBufferiv(q.COLOR,0,L))}else tt|=q.COLOR_BUFFER_BIT}Y&&(tt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&q.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),V.dispose(),Dt.dispose(),ut.dispose(),ie.dispose(),Jt.dispose(),B.dispose(),bt.dispose(),st.dispose(),Lt.dispose(),$t.dispose(),gt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",zn),wt.removeEventListener("sessionend",Ir),wn.stop()};function jt(E){E.preventDefault(),Jr("WebGLRenderer: Context Lost."),O=!0}function ce(){Jr("WebGLRenderer: Context Restored."),O=!1;let E=We.autoReset,Y=Nt.enabled,ot=Nt.autoUpdate,tt=Nt.needsUpdate,at=Nt.type;ue(),We.autoReset=E,Nt.enabled=Y,Nt.autoUpdate=ot,Nt.needsUpdate=tt,Nt.type=at}function Bt(E){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Pe(E){let Y=E.target;Y.removeEventListener("dispose",Pe),en(Y)}function en(E){Ln(E),Jt.remove(E)}function Ln(E){let Y=Jt.get(E).programs;Y!==void 0&&(Y.forEach(function(ot){gt.releaseProgram(ot)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,ot,tt,at,Ut){Y===null&&(Y=te);let Ht=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ft=Ql(E,Y,ot,tt,at);Ot.setMaterial(tt,Ht);let zt=ot.index,Kt=1;if(tt.wireframe===!0){if(zt=st.getWireframeAttribute(ot),zt===void 0)return;Kt=2}let ae=ot.drawRange,de=ot.attributes.position,qt=ae.start*Kt,pe=(ae.start+ae.count)*Kt;Ut!==null&&(qt=Math.max(qt,Ut.start*Kt),pe=Math.min(pe,(Ut.start+Ut.count)*Kt)),zt!==null?(qt=Math.max(qt,0),pe=Math.min(pe,zt.count)):de!=null&&(qt=Math.max(qt,0),pe=Math.min(pe,de.count));let $e=pe-qt;if($e<0||$e===1/0)return;Lt.setup(at,tt,Ft,ot,zt);let fe,Le=lt;if(zt!==null&&(fe=T.get(zt),Le=Pt,Le.setIndex(fe)),at.isMesh)tt.wireframe===!0?(Ot.setLineWidth(tt.wireframeLinewidth*In()),Le.setMode(q.LINES)):Le.setMode(q.TRIANGLES);else if(at.isLine){let dn=tt.linewidth;dn===void 0&&(dn=1),Ot.setLineWidth(dn*In()),at.isLineSegments?Le.setMode(q.LINES):at.isLineLoop?Le.setMode(q.LINE_LOOP):Le.setMode(q.LINE_STRIP)}else at.isPoints?Le.setMode(q.POINTS):at.isSprite&&Le.setMode(q.TRIANGLES);if(at.isBatchedMesh)if(He.get("WEBGL_multi_draw"))Le.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let dn=at._multiDrawStarts,Wt=at._multiDrawCounts,Xe=at._multiDrawCount,Te=zt?T.get(zt).bytesPerElement:1,jn=Jt.get(tt).currentProgram.getUniforms();for(let _n=0;_n<Xe;_n++)jn.setValue(q,"_gl_DrawID",_n),Le.render(dn[_n]/Te,Wt[_n])}else if(at.isInstancedMesh)Le.renderInstances(qt,$e,at.count);else if(ot.isInstancedBufferGeometry){let dn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Wt=Math.min(ot.instanceCount,dn);Le.renderInstances(qt,$e,Wt)}else Le.render(qt,$e)};function Ji(E,Y,ot,tt){D!==null&&E.isNodeMaterial&&D.setObject(tt,E),rn===!0&&ft.setState(E,ot,!1),E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=Fn,E.needsUpdate=!0,he(E,Y,tt),E.side=ys,E.needsUpdate=!0,he(E,Y,tt),E.side=gn):he(E,Y,tt)}this.compile=function(E,Y,ot=null){ot===null&&(ot=E),D!==null&&D.renderStart(E,Y,ot),I=ut.get(ot),I.init(Y),p.push(I),ot.traverseVisible(function(at){at.isLight&&at.layers.test(Y.layers)&&(I.pushLight(at),at.castShadow&&I.pushShadow(at))}),E!==ot&&E.traverseVisible(function(at){at.isLight&&at.layers.test(Y.layers)&&(I.pushLight(at),at.castShadow&&I.pushShadow(at))}),I.setupLights(),D!==null&&D.updateLights(I.state.lightsArray),Sn=this.localClippingEnabled,rn=ft.init(this.clippingPlanes,Sn),rn===!0&&ft.setGlobalState(this.clippingPlanes,Y),D!==null&&Nt.render(I.state.shadowsArray,ot,Y);let tt=new Set;return E.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ut=at.material;if(Ut)if(Array.isArray(Ut))for(let Ht=0;Ht<Ut.length;Ht++){let Ft=Ut[Ht];Ji(Ft,ot,Y,at),tt.add(Ft)}else Ji(Ut,ot,Y,at),tt.add(Ut)}),I=p.pop(),D!==null&&D.renderEnd(),tt},this.compileAsync=function(E,Y,ot=null){let tt=this.compile(E,Y,ot);return new Promise(at=>{function Ut(){if(tt.forEach(function(Ht){let zt=Jt.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&tt.delete(Ht)}),tt.size===0){at(E);return}setTimeout(Ut,10)}He.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let oi=null;function Pr(E){oi&&oi(E)}function zn(){wn.stop()}function Ir(){wn.start()}let wn=new kf;wn.setAnimationLoop(Pr),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(E){oi=E,wt.setAnimationLoop(E),E===null?wn.stop():wn.start()},wt.addEventListener("sessionstart",zn),wt.addEventListener("sessionend",Ir),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;D!==null&&D.renderStart(E,Y);let ot=wt.enabled===!0&&wt.isPresenting===!0,tt=R!==null&&(rt===null||ot)&&R.begin(w,rt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(Y),Y=wt.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,Y,rt),I=ut.get(E,p.length),I.init(Y),I.state.textureUnits=ie.getTextureUnits(),p.push(I),Ye.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?fn.setFromArrayCamera(Y):ge.setFromProjectionMatrix(Ye,ei,Y.reversedDepth),Sn=this.localClippingEnabled,rn=ft.init(this.clippingPlanes,Sn),P=Dt.get(E,d.length),P.init(),d.push(P),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Ht=w.xr.getDepthSensingMesh();Ht!==null&&Lr(Ht,Y,-1/0,w.sortObjects)}Lr(E,Y,0,w.sortObjects),P.finish(),D!==null&&D.updateLights(I.state.lightsArray),w.sortObjects===!0&&P.sort(kt,ve),ln=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,ln&&V.addToRenderList(P,E),this.info.autoReset===!0&&this.info.reset(),rn===!0&&ft.beginShadows();let at=I.state.shadowsArray;if(Nt.render(at,E,Y),rn===!0&&ft.endShadows(),(tt&&R.hasRenderPass())===!1){let Ht=P.opaque,Ft=P.transmissive;if(I.setupLights(),Y.isArrayCamera){let zt=Y.cameras;if(Ft.length>0)for(let Kt=0,ae=zt.length;Kt<ae;Kt++){let de=zt[Kt];Qi(Ht,Ft,E,de)}ln&&V.render(E);for(let Kt=0,ae=zt.length;Kt<ae;Kt++){let de=zt[Kt];Nn(P,E,de,de.viewport)}}else Ft.length>0&&Qi(Ht,Ft,E,Y),ln&&V.render(E),Nn(P,E,Y)}rt!==null&&J===0&&(ie.updateMultisampleRenderTarget(rt),ie.updateRenderTargetMipmap(rt)),tt&&R.end(w),E.isScene===!0&&E.onAfterRender(w,E,Y),Lt.resetDefaultState(),Z=-1,j=null,p.pop(),p.length>0?(I=p[p.length-1],ie.setTextureUnits(I.state.textureUnits),rn===!0&&ft.setGlobalState(w.clippingPlanes,I.state.camera)):I=null,d.pop(),d.length>0?P=d[d.length-1]:P=null,D!==null&&D.renderEnd()};function Lr(E,Y,ot,tt){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)ot=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)I.pushLight(E),E.castShadow&&I.pushShadow(E);else if(E.isSprite){let Ht=Y.isArrayCamera?fn:ge;if(!E.frustumCulled||E.intersectsFrustum(Ht)){tt&&on.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let Ft=bt.update(E),zt=E.material;zt.visible&&P.push(E,Ft,zt,ot,on.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let Ht=Y.isArrayCamera?fn:ge;if(!E.frustumCulled||E.intersectsFrustum(Ht)){let Ft=bt.update(E),zt=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),on.copy(E.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),on.copy(Ft.boundingSphere.center)),on.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(zt)){let Kt=Ft.groups;for(let ae=0,de=Kt.length;ae<de;ae++){let qt=Kt[ae],pe=zt[qt.materialIndex];pe&&pe.visible&&P.push(E,Ft,pe,ot,on.z,qt,Y)}}else zt.visible&&P.push(E,Ft,zt,ot,on.z,null,Y)}}}let Ut=E.children;for(let Ht=0,Ft=Ut.length;Ht<Ft;Ht++)Lr(Ut[Ht],Y,ot,tt)}function Nn(E,Y,ot,tt){let{opaque:at,transmissive:Ut,transparent:Ht}=E;I.setupLightsView(ot),rn===!0&&ft.setGlobalState(w.clippingPlanes,ot),tt&&Ot.viewport(H.copy(tt)),at.length>0&&kn(at,Y,ot),Ut.length>0&&kn(Ut,Y,ot),Ht.length>0&&kn(Ht,Y,ot),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Qi(E,Y,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[tt.id]===void 0){let qt=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[tt.id]=new bn(1,1,{generateMipmaps:!0,type:qt?xi:un,minFilter:ii,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Ut=I.state.transmissionRenderTarget[tt.id],Ht=tt.viewport||H;Ut.setSize(Ht.z*w.transmissionResolutionScale,Ht.w*w.transmissionResolutionScale);let Ft=w.getRenderTarget(),zt=w.getActiveCubeFace(),Kt=w.getActiveMipmapLevel();w.setRenderTarget(Ut),w.getClearColor(et),vt=w.getClearAlpha(),vt<1&&w.setClearColor(16777215,.5),w.clear(),ln&&V.render(ot);let ae=w.toneMapping;w.toneMapping=Ri;let de=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),I.setupLightsView(tt),rn===!0&&ft.setGlobalState(w.clippingPlanes,tt),kn(E,ot,tt),ie.updateMultisampleRenderTarget(Ut),ie.updateRenderTargetMipmap(Ut),He.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let pe=0,$e=Y.length;pe<$e;pe++){let fe=Y[pe],{object:Le,geometry:dn,material:Wt,group:Xe}=fe;if(Wt.side===gn&&Le.layers.test(tt.layers)){let Te=Wt.side;Wt.side=Fn,Wt.needsUpdate=!0,Nr(Le,ot,tt,dn,Wt,Xe),Wt.side=Te,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(ie.updateMultisampleRenderTarget(Ut),ie.updateRenderTargetMipmap(Ut))}w.setRenderTarget(Ft,zt,Kt),w.setClearColor(et,vt),de!==void 0&&(tt.viewport=de),w.toneMapping=ae}function kn(E,Y,ot){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let at=0,Ut=E.length;at<Ut;at++){let Ht=E[at],{object:Ft,geometry:zt,group:Kt}=Ht,ae=Ht.material;ae.allowOverride===!0&&tt!==null&&(ae=tt),Ft.layers.test(ot.layers)&&Nr(Ft,Y,ot,zt,ae,Kt)}}function Nr(E,Y,ot,tt,at,Ut){D!==null&&at.isNodeMaterial&&D.setObject(E,at),E.onBeforeRender(w,Y,ot,tt,at,Ut),E.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),at.onBeforeRender(w,Y,ot,tt,E,Ut),at.transparent===!0&&at.side===gn&&at.forceSinglePass===!1?(at.side=Fn,at.needsUpdate=!0,w.renderBufferDirect(ot,Y,tt,at,E,Ut),at.side=ys,at.needsUpdate=!0,w.renderBufferDirect(ot,Y,tt,at,E,Ut),at.side=gn):w.renderBufferDirect(ot,Y,tt,at,E,Ut),E.onAfterRender(w,Y,ot,tt,at,Ut)}function Dr(E){let Y=0;for(let ot of E)ot.texture!==null&&Y++;return Y}function he(E,Y,ot){Y.isScene!==!0&&(Y=te);let tt=Jt.get(E),at=I.state.lights,Ut=I.state.shadowsArray,Ht=at.state.version,Ft=gt.getParameters(E,at.state,Ut,Y,ot,I.state.lightProbeGridArray),zt=gt.getProgramCacheKey(Ft),Kt=tt.programs;tt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,tt.fog=Y.fog;let ae=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;tt.envMap=B.get(E.envMap||tt.environment,ae),tt.envMapRotation=tt.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",Pe),Kt=new Map,tt.programs=Kt,tt.programVariants=new Map);let de=Kt.get(zt);if(de!==void 0){if(tt.currentProgram===de&&tt.lightsStateVersion===Ht)return Ts(E,Ft),de}else Ft.uniforms=gt.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,ot,Ft),E.onBeforeCompile(Ft,w),de=gt.acquireProgram(Ft,zt),Kt.set(zt,de),tt.uniforms=Ft.uniforms;let qt=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=ft.uniform),Ts(E,Ft),tt.needsLights=Ra(E),tt.lightsStateVersion=Ht,tt.needsLights&&(qt.ambientLightColor.value=at.state.ambient,qt.lightProbe.value=at.state.probe,qt.sunLights.value=at.state.sun,qt.sunLightShadows.value=at.state.sunShadow,qt.directionalLights.value=at.state.directional,qt.directionalLightShadows.value=at.state.directionalShadow,qt.spotLights.value=at.state.spot,qt.spotLightShadows.value=at.state.spotShadow,qt.rectAreaLights.value=at.state.rectArea,qt.ltc_1.value=at.state.rectAreaLTC1,qt.ltc_2.value=at.state.rectAreaLTC2,qt.pointLights.value=at.state.point,qt.pointLightShadows.value=at.state.pointShadow,qt.hemisphereLights.value=at.state.hemi,qt.sunShadowMatrix.value=at.state.sunShadowMatrix,qt.sunShadowCascade.value=at.state.sunShadowCascade,qt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,qt.spotLightMatrix.value=at.state.spotLightMatrix,qt.spotLightMap.value=at.state.spotLightMap,qt.pointShadowMatrix.value=at.state.pointShadowMatrix),tt.numLightProbeGrids=Dr(I.state.lightProbeGridArray),tt.currentProgram=de,tt.uniformsList=null,de}function yi(E,Y,ot,tt,at){let Ut=Jt.get(E),Ht=Ut.currentProgram.id+","+tt+","+at,Ft=Ut.programVariants.get(Ht);return Ft===void 0?(Ft=he(E,Y,ot),Ut.programVariants.set(Ht,Ft)):(Ut.currentProgram=Ft,Ut.uniformsList=null,Ut.outputColorSpace=tt,Ut.toneMapping=at),Ft}function Ur(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Ts(E,Y){let ot=Jt.get(E);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function Ql(E,Y,ot,tt,at){Y.isScene!==!0&&(Y=te),ie.resetTextureUnits();let Ut=Y.fog,Ht=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Y.environment:null,Ft=rt===null?w.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:we.workingColorSpace,zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Kt=B.get(tt.envMap||Ht,zt),ae=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,de=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),qt=!!ot.morphAttributes.position,pe=!!ot.morphAttributes.normal,$e=!!ot.morphAttributes.color,fe=Ri;tt.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(fe=w.toneMapping);let Le=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,dn=Le!==void 0?Le.length:0,Wt=Jt.get(tt),Xe=I.state.lights;if(rn===!0&&(Sn===!0||E!==j)){let _e=E===j&&tt.id===Z;ft.setState(tt,E,_e)}let Te=!1,jn=!1;tt.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Xe.state.version||at.isBatchedMesh&&Wt.batching===!1||!at.isBatchedMesh&&Wt.batching===!0||at.isBatchedMesh&&Wt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Wt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Wt.instancing===!1||!at.isInstancedMesh&&Wt.instancing===!0||at.isSkinnedMesh&&Wt.skinning===!1||!at.isSkinnedMesh&&Wt.skinning===!0||at.isInstancedMesh&&Wt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Wt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Wt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Wt.instancingMorph===!1&&at.morphTexture!==null||Wt.envMap!==Kt||tt.fog===!0&&Wt.fog!==Ut||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ft.numPlanes||Wt.numIntersection!==ft.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==de||Wt.morphTargets!==qt||Wt.morphNormals!==pe||Wt.morphColors!==$e||Wt.morphTargetsCount!==dn||Wt.numLightProbeGrids!==Dr(I.state.lightProbeGridArray)?Te=!0:(Wt.outputColorSpace!==Ft||Wt.toneMapping!==fe)&&(jn=!0):(Te=!0,Wt.__version=tt.version);let _n=Wt.currentProgram;(Te===!0||jn===!0)&&(_n=jn===!0?yi(tt,Y,at,Ft,fe):he(tt,Y,at),D&&tt.isNodeMaterial&&D.onUpdateProgram(tt,_n,Wt));let ze=!1,Xn=!1,An=!1,Se=_n.getUniforms(),pn=Wt.uniforms;if(Ot.useProgram(_n.program)&&(ze=!0,Xn=!0,An=!0),tt.id!==Z&&(Z=tt.id,Xn=!0),ze||j!==E){Ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(q,"projectionMatrix",E.projectionMatrix),Se.setValue(q,"viewMatrix",E.matrixWorldInverse);let cn=Se.map.cameraPosition;cn!==void 0&&cn.setValue(q,Wn.setFromMatrixPosition(E.matrixWorld)),Fe.logarithmicDepthBuffer&&Se.setValue(q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Se.setValue(q,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,Xn=!0,An=!0)}if(Wt.needsLights&&(Xe.state.sunShadowMap.length>0&&Se.setValue(q,"sunShadowMap",Xe.state.sunShadowMap,ie),Xe.state.directionalShadowMap.length>0&&Se.setValue(q,"directionalShadowMap",Xe.state.directionalShadowMap,ie),Xe.state.spotShadowMap.length>0&&Se.setValue(q,"spotShadowMap",Xe.state.spotShadowMap,ie),Xe.state.pointShadowMap.length>0&&Se.setValue(q,"pointShadowMap",Xe.state.pointShadowMap,ie)),at.isSkinnedMesh){Se.setOptional(q,at,"bindMatrix"),Se.setOptional(q,at,"bindMatrixInverse");let _e=at.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),Se.setValue(q,"boneTexture",_e.boneTexture,ie))}at.isBatchedMesh&&(Se.setOptional(q,at,"batchingTexture"),Se.setValue(q,"batchingTexture",at._matricesTexture,ie),Se.setOptional(q,at,"batchingIdTexture"),Se.setValue(q,"batchingIdTexture",at._indirectTexture,ie),Se.setOptional(q,at,"batchingColorTexture"),at._colorsTexture!==null&&Se.setValue(q,"batchingColorTexture",at._colorsTexture,ie));let Gn=ot.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&pt.update(at,ot,_n),(Xn||Wt.receiveShadow!==at.receiveShadow)&&(Wt.receiveShadow=at.receiveShadow,Se.setValue(q,"receiveShadow",at.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Y.environment!==null&&(pn.envMapIntensity.value=Y.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=jv()),Xn){if(Se.setValue(q,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&ji(pn,An),Ut&&tt.fog===!0&&Ct.refreshFogUniforms(pn,Ut),Ct.refreshMaterialUniforms(pn,tt,_t,yt,I.state.transmissionRenderTarget[E.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let _e=C,cn=0;for(let li of I.state.lightProbeGridArray)li.texture!==null&&(_e.textures[cn]=li.texture,_e.min[cn]=li.boundingBox.min,_e.max[cn]=li.boundingBox.max,_e.resolution[cn]=li.resolution,cn++);for(let li in _e)_e[li].length=cn;pn.probesSH.value=_e.textures,pn.probesMin.value=_e.min,pn.probesMax.value=_e.max,pn.probesResolution.value=_e.resolution}Er.upload(q,Ur(Wt),pn,ie)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Er.upload(q,Ur(Wt),pn,ie),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Se.setValue(q,"center",at.center),Se.setValue(q,"modelViewMatrix",at.modelViewMatrix),Se.setValue(q,"normalMatrix",at.normalMatrix),Se.setValue(q,"modelMatrix",at.matrixWorld),tt.uniformsGroups!==void 0){let _e=tt.uniformsGroups;for(let cn=0,li=_e.length;cn<li;cn++){let qs=_e[cn];$t.update(qs,_n),$t.bind(qs,_n)}}return _n}function ji(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Ra(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(E,Y,ot){let tt=Jt.get(E);tt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Jt.get(E.texture).__webglTexture=Y,Jt.get(E.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let ot=Jt.get(E);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,ot=0){rt=E,$=Y,J=ot;let tt=null,at=!1,Ut=!1;if(E){let Ft=Jt.get(E);if(Ft.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(q.FRAMEBUFFER,Ft.__webglFramebuffer),H.copy(E.viewport),ht.copy(E.scissor),mt=E.scissorTest,Ot.viewport(H),Ot.scissor(ht),Ot.setScissorTest(mt),Z=-1;return}else if(Ft.__webglFramebuffer===void 0)ie.setupRenderTarget(E);else if(Ft.__hasExternalTextures)ie.rebindTextures(E,Jt.get(E.texture).__webglTexture,Jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ae=E.depthTexture;if(Ft.__boundDepthTexture!==ae){if(ae!==null&&Jt.has(ae)&&(E.width!==ae.image.width||E.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ut=!0);let Kt=Jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Kt[Y])?tt=Kt[Y][ot]:tt=Kt[Y],at=!0):E.samples>0&&ie.useMultisampledRTT(E)===!1?tt=Jt.get(E).__webglMultisampledFramebuffer:Array.isArray(Kt)?tt=Kt[ot]:tt=Kt,H.copy(E.viewport),ht.copy(E.scissor),mt=E.scissorTest}else H.copy(Zt).multiplyScalar(_t).floor(),ht.copy(Ce).multiplyScalar(_t).floor(),mt=Ue;if(ot!==0&&(tt=N),Ot.bindFramebuffer(q.FRAMEBUFFER,tt)&&Ot.drawBuffers(E,tt),Ot.viewport(H),Ot.scissor(ht),Ot.setScissorTest(mt),at){let Ft=Jt.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ft.__webglTexture,ot)}else if(Ut){let Ft=Y;for(let zt=0;zt<E.textures.length;zt++){let Kt=Jt.get(E.textures[zt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+zt,Kt.__webglTexture,ot,Ft)}}else if(E!==null&&ot!==0){let Ft=Jt.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ft.__webglTexture,ot)}Z=-1};function ts(E){let Y=Jt.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=Fe.textureFormatReadable(E.format),Y.__typeReadable=Fe.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,ot,tt,at,Ut,Ht,Ft=0){if(!(E&&E.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt){Ot.bindFramebuffer(q.FRAMEBUFFER,zt);try{let Kt=E.textures[Ft],ae=Kt.format,de=Kt.type;E.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ft);let qt=ts(Kt);if(qt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-tt&&ot>=0&&ot<=E.height-at&&q.readPixels(Y,ot,tt,at,Tt.convert(ae),Tt.convert(de),Ut)}finally{let Kt=rt!==null?Jt.get(rt).__webglFramebuffer:null;Ot.bindFramebuffer(q.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,Y,ot,tt,at,Ut,Ht,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt)if(Y>=0&&Y<=E.width-tt&&ot>=0&&ot<=E.height-at){Ot.bindFramebuffer(q.FRAMEBUFFER,zt);let Kt=E.textures[Ft],ae=Kt.format,de=Kt.type;E.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ft);let qt=ts(Kt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,pe),q.bufferData(q.PIXEL_PACK_BUFFER,Ut.byteLength,q.STREAM_READ),q.readPixels(Y,ot,tt,at,Tt.convert(ae),Tt.convert(de),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let $e=rt!==null?Jt.get(rt).__webglFramebuffer:null;Ot.bindFramebuffer(q.FRAMEBUFFER,$e);let fe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await hf(q,fe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,pe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ut),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(pe),q.deleteSync(fe),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,ot=0){let tt=Math.pow(2,-ot),at=Math.floor(E.image.width*tt),Ut=Math.floor(E.image.height*tt),Ht=Y!==null?Y.x:0,Ft=Y!==null?Y.y:0;ie.setTexture2D(E,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Ht,Ft,at,Ut),Ot.unbindTexture()},this.copyTextureToTexture=function(E,Y,ot=null,tt=null,at=0,Ut=0){let Ht,Ft,zt,Kt,ae,de,qt,pe,$e,fe=E.isCompressedTexture?E.mipmaps[Ut]:E.image;if(ot!==null)Ht=ot.max.x-ot.min.x,Ft=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,Kt=ot.min.x,ae=ot.min.y,de=ot.isBox3?ot.min.z:0;else{let Se=Math.pow(2,-at);Ht=Math.floor(fe.width*Se),Ft=Math.floor(fe.height*Se),E.isDataArrayTexture?zt=fe.depth:E.isData3DTexture?zt=Math.floor(fe.depth*Se):zt=1,Kt=0,ae=0,de=0}tt!==null?(qt=tt.x,pe=tt.y,$e=tt.z):(qt=0,pe=0,$e=0);let Le=Tt.convert(Y.format),dn=Tt.convert(Y.type),Wt;Y.isData3DTexture?(ie.setTexture3D(Y,0),Wt=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ie.setTexture2DArray(Y,0),Wt=q.TEXTURE_2D_ARRAY):(ie.setTexture2D(Y,0),Wt=q.TEXTURE_2D),Ot.activeTexture(q.TEXTURE0),Ot.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ot.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ot.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let Xe=Ot.getParameter(q.UNPACK_ROW_LENGTH),Te=Ot.getParameter(q.UNPACK_IMAGE_HEIGHT),jn=Ot.getParameter(q.UNPACK_SKIP_PIXELS),_n=Ot.getParameter(q.UNPACK_SKIP_ROWS),ze=Ot.getParameter(q.UNPACK_SKIP_IMAGES);Ot.pixelStorei(q.UNPACK_ROW_LENGTH,fe.width),Ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,fe.height),Ot.pixelStorei(q.UNPACK_SKIP_PIXELS,Kt),Ot.pixelStorei(q.UNPACK_SKIP_ROWS,ae),Ot.pixelStorei(q.UNPACK_SKIP_IMAGES,de);let Xn=E.isDataArrayTexture||E.isData3DTexture,An=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Se=Jt.get(E),pn=Jt.get(Y),Gn=Jt.get(Se.__renderTarget),_e=Jt.get(pn.__renderTarget);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let cn=0;cn<zt;cn++)Xn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(E).__webglTexture,at,de+cn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(Y).__webglTexture,Ut,$e+cn)),q.blitFramebuffer(Kt,ae,Kt+Ht,ae+Ft,qt,pe,qt+Ht,pe+Ft,q.DEPTH_BUFFER_BIT,q.NEAREST);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(at!==0||E.isRenderTargetTexture||Jt.has(E)){let Se=Jt.get(E),pn=Jt.get(Y);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,U),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,W);for(let Gn=0;Gn<zt;Gn++)Xn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,at,de+Gn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Se.__webglTexture,at),An?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pn.__webglTexture,Ut,$e+Gn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,pn.__webglTexture,Ut),at!==0?q.blitFramebuffer(Kt,ae,Kt+Ht,ae+Ft,qt,pe,qt+Ht,pe+Ft,q.COLOR_BUFFER_BIT,q.NEAREST):An?q.copyTexSubImage3D(Wt,Ut,qt,pe,$e+Gn,Kt,ae,Ht,Ft):q.copyTexSubImage2D(Wt,Ut,qt,pe,Kt,ae,Ht,Ft);Ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else An?E.isDataTexture||E.isData3DTexture?q.texSubImage3D(Wt,Ut,qt,pe,$e,Ht,Ft,zt,Le,dn,fe.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Wt,Ut,qt,pe,$e,Ht,Ft,zt,Le,fe.data):q.texSubImage3D(Wt,Ut,qt,pe,$e,Ht,Ft,zt,Le,dn,fe):E.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ut,qt,pe,Ht,Ft,Le,dn,fe.data):E.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ut,qt,pe,fe.width,fe.height,Le,fe.data):q.texSubImage2D(q.TEXTURE_2D,Ut,qt,pe,Ht,Ft,Le,dn,fe);Ot.pixelStorei(q.UNPACK_ROW_LENGTH,Xe),Ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Te),Ot.pixelStorei(q.UNPACK_SKIP_PIXELS,jn),Ot.pixelStorei(q.UNPACK_SKIP_ROWS,_n),Ot.pixelStorei(q.UNPACK_SKIP_IMAGES,ze),Ut===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Wt),Ot.unbindTexture()},this.initRenderTarget=function(E){Jt.get(E).__webglFramebuffer===void 0&&ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ie.setTextureCube(E,0):E.isData3DTexture?ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ie.setTexture2DArray(E,0):ie.setTexture2D(E,0),Ot.unbindTexture()},this.resetState=function(){$=0,J=0,rt=null,Ot.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var tn=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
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
`,Gl=`#define TOWNS
${tn}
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
}`,Jf=`${tn}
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
}`,Qf=`${tn}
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
}`,jf=`${tn}
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC;out float vL,vG;
void main(){
 vec4 q=vec4(uL.xyz+position*uL.w,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,Ch=`${tn}
in vec3 vP,vN,vC;in float vL,vG;out vec4 o;
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP);float sh=shade(vP,N)*cloudy(vP),g=vG*vG;
 vec3 L=mix(uGndC,uSkyC,N.z*.5+.5)*1.12+uSunC*(.16+.84*max(dot(N,uSun),0.)*mix(.35,1.,sh))+vec3(1.,.66,.36)*uMix*(.16+.45*vL)*(.6+.4*N.z);
 float r=pow(1.-max(dot(N,V),0.),3.);vec3 c=vC*L+uSkyC*r*.20*(1.-uMix*.5)+uSunC*pow(max(dot(normalize(uSun+V),N),0.),mix(10.,140.,g))*(.03+.40*g)*sh;
 c=veil(c,vP.xy,1.);o=vec4(out3(haze(c,vP)),1.);
}`,td=Ch,Ph="precision highp float;out vec4 o;void main(){o=vec4(1.);}",wa=`${tn}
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
 gl_Position=uVP*vec4(vP,1.);}`,Ih=`${tn}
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
}`,ed=`${tn}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(vP,1.);}`,nd=`${tn}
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
}`,id=`#define TOWNS
${tn}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.28,.9,uFar)/gl_Position.w;if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,sd=`${tn}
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
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,rd=`${tn}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.25,1.1,uFar)/gl_Position.w;if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,ad=`${tn}
in vec3 vP;in vec2 vU;flat in vec4 vA;flat in int vT;out vec4 o;uniform vec4 uTown[13];uniform vec3 uSwell[13];uniform float uFar;
void main(){float px=fwidth(vU.y),a=abs(vU.y);vec3 C;float al=1.;
 if(vT>=0){vec4 T=uTown[vT];vec3 W=uSwell[vT];if(length(vP.xy-T.xy-W.xy*uFar)<(T.z-1.5)*.94*(1.+W.z*uFar))discard;}
 if(vA.x>.5){C=vec3(.36,.32,.28);float sl=step(.45,fract(vU.x*3.4))*smoothstep(.30,.08,px);C=mix(C,vec3(.17,.12,.085),sl*step(a,.72)*.9);float r=smoothstep(.10+px,.10-px*.2,abs(a-.42));C=mix(C,vec3(.72,.74,.76),r*.95);al=smoothstep(1.,.86,a);}
 else{C=vA.y<1.5?vec3(.50,.42,.29):vec3(.165,.175,.19);if(vA.y>1.5){C=mix(C,vec3(.75),smoothstep(.07+px,.07-px,a)*step(.5,fract(vU.x*1.3))*.8);C=mix(C,vec3(.62),smoothstep(.06+px,.06-px,abs(a-.86))*.7);}al=smoothstep(1.,.88,a);}
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=veil(C*lit(vec3(0.,0.,1.),.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,od=`${tn}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,ld=`${tn}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,cd=`${tn}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,hd=`${tn}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,ud=`#define TOWNS
${tn}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,fd=`${tn}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,dd=`${tn}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+.04);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*(iS.w<0.?.10:.45*max(1.,r))/gl_Position.w;}`,pd=`${tn}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,md=`#define TOWNS
${tn}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out float vL;void main(){vU=position.xy;vL=uLight[int(iS.w+.5)]*uMix*(1.+.9*uFar);vec3 sw=swell(iS.xy,int(iS.w+.5));vec2 lf=lift(iS.xy,sw.xy,int(iS.w+.5));vL*=lf.y;vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*2.6*(1.+.8*uFar);gl_Position=uVP*vec4(p,1.);if(vL<.01)gl_Position=vec4(2.,2.,2.,1.);}`,gd="precision highp float;in vec2 vU;flat in float vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vec3(1.,.60,.26)*d*d*vL*.23,0.);}",xd=`${tn}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,Lh="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",vd=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,_d=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,yd="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",Md="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",Sd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",bd=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;var si=[1,1,1],t1=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],Ad=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],Td=[[.71,.33,.24],[.36,.4,.44]];function Ed({make:i,box:t,round:e,tube:n,rod:s,quad:r,face:a}){let y=()=>{t(-.52,.52,0,1.04,-.72,.03,53,0,0,95),r([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],0,9,[250,250,250,250])};i("kai",()=>{y(),t(-.52,.52,-.016,.085,-.06,.052,8),t(-.52,.52,.092,.108,.034,.0375,28,0,0,235);for(let _ of[.17,.68])t(-.52,.52,_-.028,_+.028,.034,.0365,10,0,0,230),t(-.52,.52,_-.009,_+.009,.036,.046,11,0,0,235);for(let _ of[-.36,-.02,.32])n(1,[_,-.062,-.15],.082,.082,.046,34,{n:9}),n(1,[_,-.066,-.15],.036,.036,.004,53,{n:7});for(let _ of[-.26,.26])s([_,.035,.05],[_,.035,.105],.026,34,7),s([_,.035,.105],[_,.035,.122],.038,34,7,.034);t(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),i("apron",()=>{y(),t(-.004,.004,0,1.04,.034,.0352,9,0,0,225),t(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),i("coalheap",()=>{for(let[_,m,f,M]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])e([[f,0,34],[f*.86,M*.24,34],[f*.55,M*.62,34],[f*.24,M*.92,34],[0,M,34]],{x:_,y:m,n:7,sy:.92});t(-.6,.6,.33,.365,0,.13,19);for(let _ of[-.6,.565])t(_,_+.035,-.3,.365,0,.13,19)}),i("goods",()=>{for(let[_,m,f,M]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])t(_-M/2,_+M/2,m-M/2,m+M/2,f,f+M,20+(f?1:0),0,.004);for(let[_,m]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])e([[.058,0,19],[.07,.075,20],[.07,.085,34],[.058,.16,19],[0,.16,20]],{x:_,y:m,n:9});for(let[_,m,f]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])e([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:_,y:m,z:f,n:8,sx:1.15,sy:.8})}),i("greentanks",()=>{for(let[_,m,f]of[[-.36,.1,.3],[.32,.14,.26]])e([[f*1.12,0,8],[f*1.12,.04,8],[f,.04,45],[f,.3,45],[f,.3,31],[f,.37,31],[f,.37,45],[f*.86,.47,45],[f*.5,.55,45],[0,.58,45]],{x:_,y:m,n:18}),s([_,m,.57],[_,m,.64],.014,11,5);for(let _ of[-.24,-.3]){n(0,[-.55,_,.07],.02,.02,1.1,_<-.27?11:31,{n:7});for(let m of[-.4,0,.4])t(m-.012,m+.012,_-.012,_+.012,0,.06,10)}s([-.36,-.2,.07],[-.36,-.24,.07],.02,31,6),s([.32,-.13,.07],[.32,-.24,.07],.02,31,6)}),i("windparts",()=>{for(let[_,m]of[[-.24,.14],[-.09,.14],[.06,.14]])s([-.8,_,m],[-.62,_,m],.034,0,8,.04),s([-.62,_,m],[.2,_,m+.012],.04,0,8,.026),s([.2,_,m+.012],[.82,_,m+.03],.026,0,8,.004);for(let _ of[-.66,.1])t(_-.02,_+.02,-.3,.12,0,.105,28);for(let _ of[-.44,.3]){n(0,[_-.3,.3,.115],.115,.11,.6,45,{n:14,cap:10});for(let m of[-.2,.2])t(_+m-.02,_+m+.02,.2,.4,0,.03,28)}}),i("motorship",()=>{let _=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],m=[.1,.17,.215,.225,.225,.18,.095,.006],f=M=>.155+.075*Math.max(0,(M-.35)/.77)**2+.03*Math.max(0,(-M-.6)/.5)**2;for(let M=0;M<_.length-1;M++){let[L,C]=[_[M],_[M+1]],[P,I]=[m[M],m[M+1]],d=f(L),p=f(C);for(let[R,w,O,D,N]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let U=w===1,W=U?d:w,$=U?p:w,J=Z=>Z*O,rt=Z=>Z*D;a([[L,-J(P),R],[C,-J(I),R],[C,-rt(I),$],[L,-rt(P),W]],N),a([[C,J(I),R],[L,J(P),R],[L,rt(P),W],[C,rt(I),$]],N)}a([[L,-P,d-.022],[C,-I,p-.022],[C,I,p-.022],[L,P,d-.022]],20)}a([[_[0],m[0]*.86,-.15],[_[0],-m[0]*.86,-.15],[_[0],-m[0],f(_[0])],[_[0],m[0],f(_[0])]],26),t(-.24,.2,-.185,.185,.13,.25,0),t(-.2,.16,-.165,.165,.25,.35,0),t(0,.15,-.2,.2,.35,.43,0),t(.151,.154,-.17,.17,.375,.41,10);for(let M of[-.187,.187])t(-.2,.16,M-.001,M+.001,.175,.2,10);e([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[M,L]of[[-.62,1],[.52,-1]]){for(let C of[-.17,.17])t(M+C-.115,M+C+.115,-.105,.105,.12,.175,19),t(M+C-.1,M+C+.1,-.09,.09,.175,.188,2);s([M,0,.12],[M,0,.72],.016,7,6,.01),s([M,-.09,.6],[M,.09,.6],.008,7,5);for(let C of[-.3,.3])for(let P of[-.05,.05])s([M+Math.sign(C)*.02,P*.6,.24],[M+C,P*1.5,.52],.008,7,5,.006)}for(let M of[-.17,.17])e([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:M,z:.355,n:8,sx:1.9,sy:.8})}),i("floodlight",()=>{s([0,0,0],[0,0,1.02],.018,10,6,.012),t(-.13,.13,-.022,.022,1,1.035,10);for(let _ of[-.1,0,.1])t(_-.032,_+.032,-.045,-.018,.985,1.045,47,13)})}var Aa=(i,t,e)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+t*n-e*s,i.p[1]/100+t*s+e*n]},Vl=i=>i.L*1.04/2,Rd=.58,Cr=i=>i.L>5,Nh=i=>Cr(i)?[i.w*Vl(i)/2,-i.w*Vl(i)/2]:[0],Cd=i=>Aa(i,Nh(i)[0],-Rd),Hl=(i,t,e=0)=>i<3?"sailship":i<7||i<10&&t<.45?"steamship":i<12?"motorship":t<e?"greenship":"cargo";function Pd(i,t,e,n,s,r,a){let o=i.kai;if(!o)return;let l=e.t,c=o.a/1e3,u=o.p[2]/100,g=Vl(o),h=D=>r(n*997,D),x=Nh(o),y=0,_=(D,N,U,W=1,$=0,J=si,rt=si,Z=.034)=>{let[j,H]=Aa(o,N,U);s(`kai${n}.${D}${y++}`,D,j,H,u+Z,W,c+$,J,rt,n,h(y))};if(o.j){let[D,N]=o.j;_("jetty",D/100,N/100+.8,1,0,si,si,-.02);for(let U of[-1,1])if(U<0||!a){let[W,$]=Aa(o,D/100+U*.36,N/100+.55+.3*(U>0));s(`kai${n}.b${U}`,l<8?"sailship":"fishing",W,$,0,l<8?.42:.8,c+Math.PI/2*(U>0?1:-1),si,si,n,.5)}}if(x.length>1){let[D,N]=Aa(o,x[1],-Rd);s(`moor${n}`,Hl(l,h(3*l),e.green),D,N,0,1,c+(h(4)<.5?0:Math.PI),si,si,n,.5)}if(t.age<1){o.s.forEach((D,N)=>{let U=Math.max(1.6,D/100+.22),W=Math.ceil(U/1.6);for(let $=0;$<W;$++)_("jetty",x[N],-.12+.8+(W>1?(U-1.6)*$/(W-1):0),1,0,si,si,-.02);_("goods",x[N]+.55,D/100+.55,.8)});return}let m=t1[l<5?0:l<11?1:2],f=l>11&&t.age>2;for(let D=0;D<o.L;D++)for(let N=0;N<o.D;N++)_(N?"apron":"kai",-g+(D+.5)*1.04,N*1.04,1,0,m,si,0);if(o.g){let[D,N,U,W]=o.g,$=Math.hypot(U-D,W-N)/100,J=Math.max(1,Math.ceil(($+.1)/.5)),rt=Math.atan2(W-N,U-D)-Math.PI/2;for(let Z=0;Z<J;Z++){let j=(Z+0)/J;s(`kai${n}.g${Z}`,"apron",(D+(U-D)*j)/100,(N+(W-N)*j)/100,u-.004,.52,rt,[.45,.46,.48],si,n,.5)}}for(let D of f?o.L>6?[-g*.62,0,g*.62]:Cr(o)?[-g/2,g/2]:[0]:Cr(o)?[-g*.62,0,g*.62]:[-g*.45,g*.45])_(f?"crane2":"crane1",D,.425,f?.85:1.05);let M=t.k.coal||t.hearthd>.6||t.stackd>.7||t.net==="coal",L=l>6&&(t.ride>1&&t.ride<5||t.k.oilst||t.stackd===.55),C=t.k.sea&&t.k.sea.length&&l>12,P=e.green>0||t.k.efuel||t.k.ammonia,I=[P&&"greentanks",L&&(l<12?"oiltanks":"tanks"),L&&l>11&&o.D>2&&Cr(o)&&"tanks"].filter(D=>D),d=o.D>2,p=d?1.36:1.48,R=Math.max(2,Math.floor((2*g+.1)/1.25)),w=[...Array(R)].map((D,N)=>-g+(N+.5)*2*g/R),O=[];for(M&&O.push("coalheap"),C&&o.L>3&&O.push("windparts"),M&&!f&&R>4&&O.push("coalheap");O.length<R;)O.push(f?"boxes":"goods");if(d||(O[R-1]="ware",R>2&&I.length&&(O[R-2]=I[0])),w.forEach((D,N)=>{let U=O[(N*2+(N*2>=R&&R%2===0?1:0))%R];U==="ware"?_(U,D,p,.92,0,Ad[1],Td[0]):_(U,D,p,U.endsWith("tanks")?.72:U==="boxes"?.96:U==="windparts"?.72:.94,U==="boxes"&&h(N)<.5?Math.PI:0)}),d){let D=Math.max(2,Math.floor(2*g/1.42));for(let N=0;N<D;N++){let U=-g+(N+.5)*2*g/D,W=D-1-N<D-1?I[D-1-N]:0;W?_(W,U,2.52,.76):_("ware",U,2.5,.96,0,Ad[(N+n)%3],Td[N%2])}}if(l>4)for(let D of Cr(o)?[-g+.12,0,g-.12]:[-g+.12,g-.12])_("floodlight",D,.9);_(t.ride>1?"lorry":"cart",w[0]+.62,d?1.94:.98,t.ride>1?2.2:2.4,Math.PI*(h(8)<.5))}function Id(i,t,e,n,s,r){let a=i.kai;if(!a)return[];let o=Vl(a),l=Nh(a),c=[],u=a.p[2]/100+(t.age<1?0:.04),g=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],h=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]];return(t.age<1?l.map((y,_)=>[y+.05,(a.s[_]??100)/100+.28]):(Cr(a)?[[o*.33,.29],[-o*.31,.93],[o*.92,.95],[-o*.9,.3],[-o*.28,.27],[o*.3,1.97]]:[[o*.22,.28],[-o*.86,.3],[o*.84,.94],[-o*.16,.96]]).slice(0,r?4:6)).forEach(([y,_],m)=>{if(t.age>0&&a.D<3&&_>1.9)return;let[f,M]=Aa(a,y,_);c.push({m:g[m%3],at:[f,M,u,a.a/1e3+(m%2?.6:-Math.PI/2)+s(e*71+m,3)],phase:9*s(e*71+m,4),c:h[(e+m)%4],k:.97+.1*s(m,5)})}),c}var e1=i=>{let t=Math.imul(i^i>>>15,2246822519);return t=Math.imul(t^t>>>13,3266489917),((t^t>>>16)>>>0)/4294967296},xt=(i,t)=>e1(Math.imul(i+1,73856093)^Math.imul(t+7,19349663)),n1=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],Pn=i=>i.map(n1),At=[1,1,1],Wl=[Pn(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),Pn(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),Pn(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),Pn(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),Pn(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),Pn(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),Pn(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],Dh=[Pn(["#b5543c"]),Pn(["#b5543c","#b9543a","#5c6670","#a94c37"]),Pn(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),Pn(["#ad5039","#5c6670","#a94c37","#b9543a"]),Pn(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),Pn(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),Pn(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],Ld=Pn(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),Uh=Pn(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),i1={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},s1=[0,.8,.62,.28,.36,.26,.5],Nd=[.28,.42,.56,.7,.86,.95,1];var Xl=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]],bs=(i,t)=>Math.max(2,Math.min(i.b.length,Math.round(i.b.length*(.62*Nd[t.age]+.38*Math.min(1,Math.sqrt(t.grown)))))),Ta={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8};function Fh(i,t,e){let n=[],s=[],r=[],a=[],o=i.towns,l=(c,u,g,h,x,y=1,_=0,m=At,f=At,M=13,L=0)=>n.push({key:c,m:u,x:g,y:h,z:x,s:y,a:_,A:m,B:f,t:M,seed:L});return o.forEach((c,u)=>{let g=t.areas[u],h=Math.cos(c.a/1e3),x=Math.sin(c.a/1e3),y=bs(c,g),_=c.b.length,m=g.age,f=u*997,M=(d,p,R)=>[d[0]/100+p*h-R*x,d[1]/100+p*x+R*h,d[2]/100];for(let d=0;d<y;d++){let p=c.b[d],R=p[3],w=p[5]+f,O=p[4]===15,D=0;for(;D<m&&d>=Nd[D]*_;)D++;let N=Math.min(D,m);for(let H=N+1;H<=m;H++)(xt(w,H)<s1[H]*(R===1&&H<6&&H>3?.45:1)||R===4&&H>N)&&(N=H);let U=`p${u}.${d}`;for(let H=0;H<4;H++)if(p[4]>>H&1){let[ht,mt,et]=M(p,0,0);s.push({key:U+H,x:ht,y:mt,z:et,s:1.525,a:c.a/1e3+[0,1,2,3][H]*Math.PI/2,age:m,zone:R===5&&!g.rail?2:R,seed:xt(w,40),t:u})}((d&1)===0||_<8)&&a.push([p[0]/100,p[1]/100,p[2]/100+.8,u]);let W=H=>Wl[N][Math.floor(xt(w,60+H)*Wl[N].length)],$=H=>Dh[N][Math.floor(xt(w,80+H)*Dh[N].length)];if(R===0){let[H,ht,mt]=M(p,.05,.72);l(U+"c",m>1&&_>14?"church2":"church",H,ht,mt,.92,c.a/1e3,At,At,u);let[et,vt,Rt]=M(p,0,-.55);m<4?l(U+"m","market",et,vt,Rt,1.05,c.a/1e3,At,At,u):l(U+"m","statue",et,vt,Rt,1.1,0,At,At,u);for(let yt=0;yt<(e?3:6);yt++){let[_t,kt,ve]=M(p,-1.05+yt*.42,-1.08);l(U+"t"+yt,"tree1",_t,kt,ve,.62,0,At,At,u,xt(w,yt))}if(t.t>4)for(let yt=0,_t=Math.abs(h)>.707;yt<5;yt++){let[kt,ve,Zt]=_t?M(p,.98,-.98+yt*.16):M(p,-.98+yt*.16,-.98);l(U+"y"+yt,yt%2?"bikeb":"bike",kt,ve,Zt,.56,c.a/1e3+(_t?0:-Math.PI/2)+(xt(w,yt+91)-.5)*.3,Ld[Math.floor(xt(w,yt+92)*Ld.length)],At,u,xt(w,yt))}continue}if(g.ride>3&&R<4&&O&&d%3===1){let[H,ht,mt]=M(p,1.17,d%2?.58:-.58);l(U+"ch","charger",H,ht,mt,1.15,c.a/1e3,At,At,u)}if(R===5&&g.rail){let[H,ht,mt]=M(p,0,.25);l(U+"s","station",H,ht,mt,1,c.a/1e3,At,At,u);let[et,vt,Rt]=M(p,-.75,-.75);l(U+"h",m<2?"house1":m<4?"row3":"funkis",et,vt,Rt,.95,c.a/1e3,W(1),$(1),u,xt(w,3));let[yt,_t,kt]=M(p,.75,-.72);l(U+"h2",m<2?"house2":m<5?"row2":"office",yt,_t,kt,.95,c.a/1e3,W(2),$(2),u,xt(w,4));continue}let J=R===5?2:R,rt=i1[J][N].split(" "),Z=rt[Math.floor(xt(w,N*7+1)*rt.length)],j=Math.floor(xt(w,5)*4)*Math.PI/2;if(d===2&&m>1&&J===1&&O&&_>9){let[H,ht,mt]=M(p,0,.5);l(U+"th","townhall",H,ht,mt,1.25,c.a/1e3,At,At,u,xt(w,2));for(let et=0;et<4;et++){let[vt,Rt,yt]=M(p,-.9+et*.6,-.75);l(U+"t"+et,"tree2",vt,Rt,yt,.7,0,At,At,u,xt(w,et))}continue}if(Z[0]==="+"&&O){let H=Z.slice(1),[ht,mt,et]=M(p,0,0),vt=["factory","hall","hallpv"].includes(H),Rt=c.a/1e3+(vt?xt(w,9)<.5?0:Math.PI:j);if(vt){let[yt,_t]=M(p,0,.42);l(U+"b",H,yt,_t,et,.98,Rt,W(0),$(0),u,xt(w,3));let[kt,ve]=M(p,-.7,-.95);l(U+"b2",m<3?"workshop":m<6?"tanks":"battery",kt,ve,et,m<3?.8:.62,c.a/1e3,W(1),$(1),u,xt(w,4))}else l(U+"b",H,ht,mt,et,H==="farm"?1:.98,Rt,W(0),$(0),u,xt(w,3));if(H==="block")for(let yt=0;yt<(e?1:3);yt++){let _t=xt(w,yt+50)*6.3,[kt,ve,Zt]=M(p,(.12+.2*yt)*Math.cos(_t),(.12+.2*yt)*Math.sin(_t));l(U+"t"+yt,yt===1?"tree2":"tree1",kt,ve,Zt,.62+.3*xt(w,yt+53),0,At,At,u,xt(w,yt+56))}if(Ta[H]&&g.stack>0&&r.push({i:u,m:H,x:ht,y:mt,z:et,a:Rt,s:.98,p:g.stack*Ta[H],d:g.stackd,w:[ht,mt]}),H==="farm")for(let yt=0;yt<2;yt++){let[_t,kt,ve]=M(p,-1.1+2.2*yt,-1.05+xt(w,yt)*.5);l(U+"t"+yt,"tree1",_t,kt,ve,1,0,At,At,u,xt(w,yt+20))}continue}if(Z[0]==="="&&O){for(let H=0;H<2;H++){let[ht,mt,et]=M(p,0,H?.66:-.6);l(U+"b"+H,Z.slice(1),ht,mt,et,.98,c.a/1e3,W(H),$(H),u,xt(w,H+3))}for(let H=0;H<4;H++){let[ht,mt,et]=M(p,-1+H*.66,.05);l(U+"t"+H,"tree1",ht,mt,et,.85,0,At,At,u,xt(w,H))}continue}for(let H=0;H<4;H++){if(!(p[4]>>H&1))continue;let ht=rt[Math.floor(xt(w,H*11+N*3+2)*rt.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(ht)&&(ht=J===4?N<3?"workshop":"silo":rt.find(kt=>!/^[+=.]/.test(kt))||"house1");let mt=N===0?.22:.05,[et,vt,Rt]=M(p,Xl[H][0]+(xt(w,H+30)-.5)*mt,Xl[H][1]+(xt(w,H+34)-.5)*mt),yt=N===0?(xt(w,H+50)-.5)*1.1:0,_t=c.a/1e3+(H<2?0:Math.PI)+yt;if(ht==="."){for(let kt=0;kt<(e?1:3);kt++)l(U+H+"g"+kt,xt(w,kt+H*5)<.5?"tree1":"tree2",et+(xt(w,kt+H*9+90)-.5)*.9,vt+(xt(w,kt+H*9+95)-.5)*.9,Rt,.85+.4*xt(w,kt+70),0,At,At,u,xt(w,kt+71));continue}if(l(U+H,ht,et,vt,Rt,N===0?1.04:.98,_t,W(H),$(H),u,xt(w,H+13)),Ta[ht]&&g.stack>0&&r.push({i:u,m:ht,x:et,y:vt,z:Rt,a:_t,s:.98,p:g.stack*Ta[ht],d:g.stackd}),H===0&&g.hearth>0&&N<5&&(d&1)===0&&r.push({i:u,x:et+.15*h,y:vt+.15*x,z:Rt+[.82,.95,1.45,1.3,1.3][N],r:.055,p:g.hearth,d:g.hearthd}),!e&&(m===0||m>4||H===1&&J>1)){let[kt,ve,Zt]=M(p,Xl[H][0]*1.86,Xl[H][1]*1.86);l(U+H+"t",m===0?"tree2":"tree1",kt,ve,Zt,.62+.3*xt(w,H+44),0,At,At,u,xt(w,H+45))}}}if(m>1){let d=c.b[Math.min(_-1,Math.round(_*.55))];if(d[3]<4&&y>_*.55){let[p,R,w]=M(d,1.36,1.36);l(`w${u}`,"watertower",p,R,w,1.05,0,At,At,u)}}if(m>3&&_>12){let[d,p,R]=M(c.b[Math.min(y,_)-1],-1.3,1.3);l(`tv${u}`,"mast",d,p,R,1.2,.4,At,At,u)}Pd(c,g,t,u,l,xt,e),c.s.H.forEach((d,p)=>{let R=d[0]/100,w=d[1]/100,O=d[2]/100,D=d[3]/1e3;l(`f${u}.${p}`,"farm",R,w,O,.95,D,Wl[0][p%3],m>1&&xt(f,p+77)<.18+m*.12?Dh[1][p%3?0:1]:At,u,xt(f,p+90)),m>3&&l(`fs${u}.${p}`,"silo",R+1.35,w+.3,O,.6,D,At,At,u);for(let N=0;N<(e?2:4);N++)l(`ft${u}.${p}.${N}`,"tree1",R-1.3+xt(f+p,N)*.4,w-.9+N*.55,O,1.15,0,At,At,u,xt(f+p,N+9))});let L=(d,p)=>{let R=d[p];return R&&[R[0]/100,R[1]/100,(R[2]??0)/100,(R[3]??0)/1e3]},C=(d,p,R,w,O,D=0,N=0)=>{let U=L(R,w);if(U)return l(`${d}${u}.${w}`,p,U[0],U[1],U[2],O,U[3],Wl[1][3],At,u,xt(f,w)),D>0&&r.push({i:u,m:p,x:U[0],y:U[1],z:U[2],a:U[3],s:O,p:D,d:N}),U},P=g.k,I=c.s;for(let[d,p]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let R=P[d];if(!R)continue;let[w,O,D]=R;for(let N=0;N<w;N++)C(d,D?"power1":d,I.S,p+4*N,D?O*1.05:O,(g.burn[d]||0)*Ta[d],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[d])}for(let[d,p,R]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let w=P[d];if(w)for(let O=0;O<Math.min(w[0],R?2:1);O++)C(d,d,I.X,p+O*R,w[1])}for(let[d,p]of[["nuclear",I.N],["abroad",I.C],["solheat",I.T],["geo",I.G],["soec",I.Y],["char",I.K]]){let R=P[d];if(!(!R||!p))for(let w=0;w<Math.min(R[0],p.length);w++)C(d,d,p,w,R[1])}for(let d=0;d<(P.wet||0);d++)C("wet","wet",I.L,d,1);g.net&&C("net",g.net==="hp"?"heatpumps":g.net==="wood"?"woodst":g.net==="gas"?"gasst":"power1",I.X,I.X.length-1,g.net==="hp"?1:.62,g.net==="hp"?0:.35,g.net==="coal"?.6:.15);for(let d=0;d<(P.windmill||0);d++){let p=C("mill","mill",I.M,d,1);p&&l(`mills${u}.${d}`,"sails",p[0]+Math.sin(p[3])*.36,p[1]-Math.cos(p[3])*.36,p[2]+1.62,1,p[3],At,At,u,xt(f,d+5))}for(let d=0;d<(P.watermill||0);d++){let p=C("wm","watermill",I.R,d,1.05);p&&l(`wmw${u}.${d}`,"wheel",p[0]-.63*Math.cos(p[3]),p[1]-.63*Math.sin(p[3]),p[2]+.21,1.05,p[3],At,At,u,xt(f,d+5))}for(let d=0;d<(P.turbine||0);d++)C("hy","hydro",I.R,I.R.length-1-d,1.05);for(let d=0;d<(P.biogas||0);d++)C("bio","biogas",I.B,d,1);for(let d=0;d<(P.sun||0);d++)C("pv","solar",I.P,d,1.05);(P.wind||[]).forEach((d,p)=>{let R=L(I.W,p);if(!R)return;let w=t.yaw+R[3]*.25,O=d<0?"tower0":"tower",D=i.hub[O],N=Math.abs(d);l(`wt${u}.${p}`,O,R[0],R[1],R[2],N,w,At,At,u,xt(f,p)),l(`wb${u}.${p}`,d<0?"vanes":"blades",R[0]-D[1]*-Math.sin(w)*N,R[1]+D[1]*Math.cos(w)*N,R[2]+D[2]*N,N,w,At,At,u,xt(f,p+300))}),(P.sea||[]).forEach((d,p)=>{let R=I.O[p];if(!R)return;let w=t.yaw+(xt(f,p)-.5)*.12,O=i.hub.towersea,D=R[0]/100,N=R[1]/100;l(`ot${u}.${p}`,"towersea",D,N,0,d,w,At,At,13,xt(f,p)),l(`ob${u}.${p}`,"blades",D+O[1]*Math.sin(w)*-d,N+O[1]*Math.cos(w)*d,O[2]*d,d*1.06,w,At,At,13,xt(f,p+300))});for(let d=0;d<(P.forest||0);d++){let p=L(I.F,d);if(!p)continue;let R=e?9:19;for(let w=0;w<R;w++){let O=1.75*Math.sqrt((w+.5)/R),D=w*2.4+d;l(`wo${u}.${d}.${w}`,xt(f+d,w)<.45?"pine":"tree1",p[0]+O*Math.cos(D),p[1]+O*Math.sin(D),p[2],1.05+.5*xt(f+d,w+40),0,At,At,u,xt(f+d,w+60))}}}),t.store&&t.store.forEach((c,u)=>c&&l(`ccs${u}`,"platform",i.ccs[u][0],i.ccs[u][1],0,1.25,.3,At,At,13)),{out:n,plots:s,smoke:r,glow:a}}function Dd(i,t){let e=[],n=[],s=[],r=[],a=[],o=[],l=[],c=t["m.P"].length/3,u=t["m.I"].length,g=p=>Math.round(p/8*32767),h=(p,R,w,O,D)=>{let N=c+e.length/3;for(let[U,W]of p.entries())e.push(g(W[0]),g(W[1]),g(W[2])),n.push(R[0]*127,R[1]*127),s.push(w),r.push(O),a.push(D[U]),o.push(0,0);l.push(N,N+1,N+2,N,N+2,N+3)},x=(p,R,w,O,D,N,U,W=0,$=0,J=150)=>{let rt=p+$,Z=R-$,j=w+$,H=O-$,ht=[J,J,245,245];h([[p,w,D],[R,w,D],[Z,j,N],[rt,j,N]],[0,-1],U,W,ht),h([[R,w,D],[R,O,D],[Z,H,N],[Z,j,N]],[1,0],U,W,ht),h([[R,O,D],[p,O,D],[rt,H,N],[Z,H,N]],[0,1],U,W,ht),h([[p,O,D],[p,w,D],[rt,j,N],[rt,H,N]],[-1,0],U,W,ht),h([[rt,j,N],[Z,j,N],[Z,H,N],[rt,H,N]],[0,0],U,W,[255,255,255,255])},y=([p,R,w])=>{let O=Math.abs(p)+Math.abs(R)+Math.abs(w);return p/=O,R/=O,w>=0?[p,R]:[(1-Math.abs(R))*(p<0?-1:1),(1-Math.abs(p))*(R<0?-1:1)]},_=0,m=(p,R)=>{let w=_=u+l.length;R(),i.models[p]={i:[w,u+l.length-w],f:[40,20]}},f=p=>{let R=i.pal.indexOf(p);return R<0?i.pal.push(p)-1:R},M=(p,R,w=0,O=235)=>{let D=p[0],N=p[1],U=p[3],W=[N[0]-D[0],N[1]-D[1],N[2]-D[2]],$=[U[0]-D[0],U[1]-D[1],U[2]-D[2]];h(p,y([W[1]*$[2]-W[2]*$[1],W[2]*$[0]-W[0]*$[2],W[0]*$[1]-W[1]*$[0]]),R,w,[O,O,O,O])},L=(p,{x:R=0,y:w=0,z:O=0,f:D=1,n:N=12,k:U=0,sx:W=1,sy:$=1,col:J}={})=>{let rt=p.map((Z,j)=>{let H=p[Math.max(0,j-1)],ht=p[Math.min(p.length-1,j+1)],mt=ht[1]-H[1],et=H[0]-ht[0],vt=Math.hypot(mt,et)||1;return[mt/vt,et/vt]});for(let Z=0;Z<p.length-1;Z++)for(let j=0;j<N;j++){let H=[j/N*6.28319,(j+1)/N*6.28319],ht=(yt,_t)=>[R+D*W*p[_t][0]*Math.cos(yt),w+D*$*p[_t][0]*Math.sin(yt),O+D*p[_t][1]],mt=(yt,_t)=>y([rt[_t][0]*Math.cos(yt)/W,rt[_t][0]*Math.sin(yt)/$,rt[_t][1]+1e-4]),et=J?J(Z,(H[0]+H[1])/2):p[Z][2],vt=c+e.length/3,Rt=[[H[0],Z],[H[1],Z],[H[1],Z+1],[H[0],Z+1]];for(let[yt,_t]of Rt){e.push(...ht(yt,_t).map(g));let kt=mt(yt,_t);n.push(kt[0]*127,kt[1]*127),s.push(et),r.push(Array.isArray(U)?U[Z]:U),a.push(O+D*p[_t][1]<.03?170:245),o.push(0,0)}l.push(vt,vt+1,vt+2,vt,vt+2,vt+3)}},C=(p,R,w,O,D,N,{n:U=10,k:W=0,cap:$=N}={})=>{let J=(j,H,ht)=>{let mt=[0,0,0];return mt[p]=ht,mt[(p+1)%3]=H*Math.cos(j),mt[(p+2)%3]=H*Math.sin(j),[R[0]+mt[0],R[1]+mt[1],R[2]+mt[2]]},rt=j=>{let H=[0,0,0];return H[(p+1)%3]=Math.cos(j),H[(p+2)%3]=Math.sin(j),y(H)},Z=j=>{let H=[0,0,0];return H[p]=j,y(H)};for(let j=0;j<U;j++){let H=j/U*6.28319,ht=(j+1)/U*6.28319,mt=c+e.length/3;for(let[et,vt,Rt]of[[H,w,0],[ht,w,0],[ht,O,D],[H,O,D]]){let yt=rt(et);e.push(...J(et,vt,Rt).map(g)),n.push(yt[0]*127,yt[1]*127),s.push(N),r.push(W),a.push(225),o.push(0,0)}l.push(mt,mt+1,mt+2,mt,mt+2,mt+3)}for(let[j,H,ht]of[[w,0,-1],[O,D,1]]){if($<0||j<1e-4)continue;let mt=c+e.length/3,et=Z(ht);for(let vt=0;vt<U;vt++)e.push(...J(vt/U*6.28319,j,H).map(g)),n.push(et[0]*127,et[1]*127),s.push($),r.push(0),a.push(235),o.push(0,0);for(let vt=1;vt<U-1;vt++)ht>0?l.push(mt,mt+vt,mt+vt+1):l.push(mt,mt+vt+1,mt+vt)}},P=(p,R,w,O,D=5,N=w,U=0)=>{let W=[R[0]-p[0],R[1]-p[1],R[2]-p[2]],$=Math.hypot(...W)||1;W.forEach((ht,mt)=>W[mt]=ht/$);let J=Math.abs(W[2])<.9?[0,0,1]:[1,0,0],rt=(ht,mt)=>[ht[1]*mt[2]-ht[2]*mt[1],ht[2]*mt[0]-ht[0]*mt[2],ht[0]*mt[1]-ht[1]*mt[0]],Z=rt(J,W),j=Math.hypot(...Z);Z.forEach((ht,mt)=>Z[mt]=ht/j);let H=rt(W,Z);for(let ht=0;ht<D;ht++){let mt=c+e.length/3;for(let[et,vt,Rt]of[[ht/D,p,w],[(ht+1)/D,p,w],[(ht+1)/D,R,N],[ht/D,R,N]]){let yt=Math.cos(et*6.28319),_t=Math.sin(et*6.28319),kt=[0,1,2].map(Zt=>Z[Zt]*yt+H[Zt]*_t);e.push(...kt.map((Zt,Ce)=>g(vt[Ce]+Zt*Rt)));let ve=y(kt);n.push(ve[0]*127,ve[1]*127),s.push(O),r.push(U),a.push(235),o.push(0,0)}l.push(mt,mt+1,mt+2,mt,mt+2,mt+3)}},I=p=>{let R=Math.cos(p),w=Math.sin(p),O=l[_-u]-c,D=1e9;for(let N=O;N<e.length/3;N++){let U=e[3*N],W=e[3*N+2];e[3*N]=Math.round(U*R-W*w),e[3*N+2]=Math.round(U*w+W*R),D=Math.min(D,e[3*N+2]);let $=n[2*N]/127,J=n[2*N+1]/127,rt=1-Math.abs($)-Math.abs(J);rt<0&&([$,J]=[(1-Math.abs(J))*($<0?-1:1),(1-Math.abs($))*(J<0?-1:1)]);let Z=y([$*R-rt*w,J,$*w+rt*R]);n[2*N]=Z[0]*127,n[2*N+1]=Z[1]*127}for(let N=O;N<e.length/3;N++)e[3*N+2]-=D};function d(){let p=(R,w,O)=>{let D=new w(t[R].length+O.length);D.set(t[R]),D.set(O,t[R].length),t[R]=D};p("m.P",Int16Array,e),p("m.N",Int8Array,n),p("m.C",Uint8Array,s),p("m.K",Uint8Array,r),p("m.S",Uint8Array,a),p("m.U",Int8Array,o),p("m.I",Uint16Array,l)}return{P:e,N:n,C:s,K:r,S:a,U:o,I:l,v0:c,q:g,oct:y,quad:h,box:x,face:M,round:L,tube:C,rod:P,make:m,lean:I,hue:f,done:d}}var Yi=0,Ws=1,ql=2,Ea=3,Ud=4,ws=5,Yl=6,Oh=7;var Fd=6.2;function Od(i,{mesh:t,own:e,small:n}){let s=i.n,r=i.points,a=new Uint8Array(r.length),o=i.bones.map(M=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[M]||[0,0,0]);a.set(r);for(let M=0;M<s;M++){let L=M*16,C=r[L+14]/255,P=[0,0,0,0,0],I=[0,0,0,0,0],d=0;for(let[R,w]of[[r[L+12],C],[r[L+13],1-C]]){let[O,,D]=o[R];P[O]+=w,I[O]+=D*w,R>0&&R<9&&(d+=w)}let p=0;for(let R=1;R<5;R++)P[R]>(p?P[p]:0)&&(p=R);a[L+12]=p,a[L+13]=255*(p>2?Math.abs(P[3]-P[4]):P[p]),a[L+14]=255*I[p],a[L+15]=255*d}let l=new Ti(new Uint16Array(a.buffer),8),c=new Ti(a,16),u=new ni(l,3,0,!0),g=new Ti(new Int8Array(a.buffer),16),h=new ni(g,2,6,!0),x=new ni(c,4,8,!0),y=new ni(c,4,12,!1),_=new xe(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),m={},f=n?90:150;for(let[M,L,C]of i.chunks){let P=new Xi,I=i.joints[M],d=D=>{let N=new gs(new Float32Array(f*4),4);return N.setUsage(Tr),P.setAttribute(D,N),N},p=(D,N)=>[(I[D+"R"][1]+I[D+"L"][1])/2,(I[D+"R"][2]+I[D+"L"][2])/2],R=0,w=1e9;for(let D=L;D<L+C;D++)R=Math.max(R,i.idx[D]),w=Math.min(w,i.idx[D]);P.setIndex(new Me(new Uint16Array(i.idx.subarray(L,L+C)),1)),P.setAttribute("position",u),P.setAttribute("aO",h),P.setAttribute("aC",x),P.setAttribute("aB",y);let O={c:0,g:P,P:d("iP"),R:d("iR"),A:d("iA")};O.m=t(P,e(Qf,Ch,{uL:{value:_},uJ:{value:new xe(...p("S"),...p("E"))},uK:{value:new xe(...p("H"),...p("K"))}}),1),P.instanceCount=0,O.m.visible=!1,m[M]=O}return{has:M=>!!m[M],kinds:Object.keys(m),clear(){for(let M in m)m[M].c=0},add(M,L,C,P,I,d,p=0,R=0,w=[.6,.6,.6],O=13){let D=m[M];if(!D||D.c>=f)return;let N=4*D.c++;D.P.array.set([L,C,P,I/Fd],N),D.R.array.set([Math.cos(d),Math.sin(d),R%6283.1853,p],N),D.A.array.set([w[0],w[1],w[2],O],N)},flush(){for(let M in m){let L=m[M];if(L.g.instanceCount=L.c,L.m.visible=L.c>0,L.c)for(let C of[L.P,L.R,L.A])C.clearUpdateRanges(),C.addUpdateRange(0,L.c*4),C.needsUpdate=!0}}}}function Bd(i,{mesh:t,own:e,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let u=new an,g=s.points,h=new Ti(new Uint16Array(g.buffer,g.byteOffset,g.length/2),8),x=new Ti(g,16),y=new Ti(new Int8Array(g.buffer,g.byteOffset,g.length),16);return u.setAttribute("position",new ni(h,3,0,!0)),u.setAttribute("aO",new ni(y,2,6,!0)),u.setAttribute("aC",new ni(x,4,8,!0)),u.setAttribute("aB",new ni(x,4,12,!1)),u.setIndex(new Me(s.idx,1)),u})()),a=new Float32Array(252),o={uL:{value:new xe(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:a},uAt:{value:new xe},uTo:{value:new xe}},l=e(jf,td,o),c=[0,1,2,3,4].map(()=>{let u=t(r,l,1);return u.visible=!1,u});return{P:i,show(u,g,h,x,y,_,m){i.matrices(m).forEach((M,L)=>a.set(M,L*12)),o.uAt.value.set(u,g,h,x/Fd),o.uTo.value.set(Math.cos(y),Math.sin(y),_,0);let f=i.parts();c.forEach((M,L)=>{M.visible=!!f[L],f[L]&&(M.range=f[L])})},ready(){c.forEach(u=>u.onBeforeRender=()=>{r.setDrawRange(u.range[0],u.range[1])})},hide(){c.forEach(u=>u.visible=!1)},gone(){c.forEach(u=>n.remove(u)),l.dispose()}}}var zd=(i,t,e)=>i<t?t:i>e?e:i;function kd({box:i,quad:t,make:e}){e("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),e("ring",()=>{for(let a=0;a<28;a++){let o=a/28*6.28319,l=(a+1)/28*6.28319,c=Math.cos,u=Math.sin;t([[.8*c(o),.8*u(o),0],[1*c(o),1*u(o),0],[1*c(l),1*u(l),0],[.8*c(l),.8*u(l),0]],[0,0],29,0,[255,255,255,255])}}),e("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let n=.03,s=1.86,r=.94,a=.71,o=.3,l=.12;for(let[c,u,g,h]of[[0,o,0,(a-l)/2],[0,o,(a+l)/2,a],[o+l,r,0,(a-l)/2],[o+l,r,(a+l)/2,a]])i(n+c,n+u,-.012,.012,s+g,s+h,27,0,0,235);i(n+o,n+o+l,-.014,.014,s,s+a,0,0,0,240),i(n,n+r,-.013,.013,s+(a-l)/2,s+(a+l)/2,0,0,0,240)})}function kh(i,t,e){let n=i.models[e];if(n.size)return n.size;let[s,r]=n.i,a=t["m.I"],o=t["m.P"],l=0,c=0;for(let u=s;u<s+r;u++){let g=a[u]*3;l=Math.max(l,o[g+2]),c=Math.max(c,Math.abs(o[g]),Math.abs(o[g+1]))}return n.size=[l/32767*8,c/32767*8]}var Kl=3.05,Gd=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function r1(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=h=>{let x=h[0]/100-r,y=h[1]/100-a;return[Math.round((x*n+y*s)/Kl),Math.round((-x*s+y*n)/Kl)]},l=new Map,c=(h,x)=>h*4096+x,u=(h,x,y)=>{let _=c(h,x),m=l.get(_);if(!m){let f=(h-.5)*Kl,M=(x-.5)*Kl;l.set(_,m={x:r+f*n-M*s,y:a+f*s+M*n,z:y,to:new Set})}return m},g=[];for(let h=0;h<t;h++){let x=i.b[h],[y,_]=o(x),m=x[2]/100,f=[u(y,_,m),u(y+1,_,m),u(y+1,_+1,m),u(y,_+1,m)];for(let M=0;M<4;M++){let L=f[(M+1)%4];e([f[M].x,f[M].y],[L.x,L.y])&&(f[M].to.add(L),L.to.add(f[M]))}g.push({z:x[3],q:f})}return{B:g,all:[...l.values()].filter(h=>h.to.size)}}function a1(i,t){if(i===t)return[i];let e=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let a=n[r];if(a===t)break;for(let o of a.to)e.has(o)||(e.set(o,a),n.push(o))}if(!e.has(t))return null;let s=[];for(let r=t;r;r=e.get(r))s.push(r);return s.reverse()}var Bh=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],zh=i=>i<5?0:i<10?1:i<14?2:3,Gh=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function Vd(i,t,e,n,s=0,r=()=>!0,a=()=>!0){let o=bs(i,t),l=r1(i,o,a),c=l.B.filter(f=>f.z>0&&f.z<4||f.z===5),u=l.B.filter(f=>f.z===4||f.z===0||f.z===1),g=[],h=Gd[t.age<2?0:t.age<4?1:2],x=[...i.s.H.slice(0,t.age<3?7:3),...t.k.coal||t.k.gasst||t.k.woodst||t.k.oilst||t.k.nuclear?i.s.S.slice(0,1):[]].map(f=>[f[0]/100,f[1]/100,f[2]/100]),y=Math.round((n?46:80)*zd(.35+o/22,.4,1.5));if(!c.length||!u.length)return g;for(let f=0;f<y;f++){let M=c[Math.floor(xt(e*97+f,11)*c.length)],L=M.q[Math.floor(xt(e*97+f,12)*4)],C=xt(e*97+f,13)<(t.age<2?.42:t.age<4?.18:.07)&&x.length,P=null,I=null;if(C){I=x[Math.floor(xt(e*97+f,14)*x.length)];let N=1e9;for(let U of l.all){let W=Math.hypot(U.x-I[0],U.y-I[1]);W<N&&(N=W,P=U)}if(!P||!a([P.x,P.y],I))continue}else P=u[Math.floor(xt(e*97+f,15)*u.length)].q[Math.floor(xt(e*97+f,16)*4)];let d=a1(L,P);if(!d||d.length+(I?1:0)<2)continue;let p=(xt(e*97+f,17)<.5?-1:1)*(.3+.08*xt(e*97+f,37)),R=d.map((N,U)=>{let W=d[Math.min(d.length-1,U+1)],$=d[Math.max(0,U-1)],J=Math.hypot(W.x-$.x,W.y-$.y)||1;return[N.x-(W.y-$.y)/J*p,N.y+(W.x-$.x)/J*p,N.z]});I&&R.push([I[0]+(xt(f,18)-.5)*1.2,I[1]+(xt(f,19)-.5)*1.2,I[2]]);let w=[0];for(let N=1;N<R.length;N++)w.push(w[N-1]+Math.hypot(R[N][0]-R[N-1][0],R[N][1]-R[N-1][1]));let O=w[w.length-1],D=C&&s<5?"farmer":Bh[zh(s)][Math.floor(xt(f,20)*6)];g.push({m:D,p:R,L:w,len:O,v:.46+.24*xt(f,21),rest:3+7*xt(f,22),s:0,phase:xt(e*97+f,23)*(2*O/.6+16),c:h[Math.floor(xt(f,24)*h.length)],k:(/girl|boy/.test(D)?.68:.95)+.12*xt(f,25)})}let _=Math.cos(i.a/1e3),m=Math.sin(i.a/1e3);if(l.all.length)for(let f=0;f<(n?7:12);f++){let M=l.all[Math.floor(xt(e*53+f,31)*l.all.length)],L=xt(e*53+f,32)<.5?-1:1,C=xt(e*53+f,38)<.5?-1:1,P=xt(e*53+f,39)<.5,I=w=>{let O=P?C*w:L*.345,D=P?L*.345:C*w;return[M.x+O*_-D*m,M.y+O*m+D*_]},d=I(.62),p=I(1.1);if(!r(...d)||!r(...p))continue;let R=Math.atan2(p[1]-d[1],p[0]-d[0]);for(let w of[1,-1]){let O=w>0?d:p;g.push({m:Bh[zh(s)][Math.floor(xt(f*2+(w>0?1:0),33)*5)],at:[O[0],O[1],M.z+.05,R+(w>0?0:Math.PI)],phase:9*xt(f*2+(w>0?1:0),34),c:h[Math.floor(xt(f*2+(w>0?1:0),35)*h.length)],k:.95+.12*xt(f,36)})}}return g}var Vh=(i,t,e=0)=>{let n=Bh[zh(i)][Math.floor(xt(t,40)*6)],s=Gd[e<2?0:e<4?1:2];return{m:n,c:s[Math.floor(xt(t,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*xt(t,42),phase:9*xt(t,43)}};function Hh(i,t){if(i.at)return[...i.at,1,0,Math.sin(t*.37+i.phase*3)>.72?ws:Yi];let e=i.len/i.v,n=2*e+2*i.rest,s=(t+i.phase)%n,r,a=!1;if(s<i.rest)return null;if(s-=i.rest,s<e)r=s*i.v;else{if(s-=e,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,a=!0}let o=i.L,l=0;for(;l<o.length-2&&o[l+1]<r;)l++;let c=i.p[l],u=i.p[l+1],g=o[l+1]-o[l]||1,h=zd((r-o[l])/g,0,1);return[c[0]+(u[0]-c[0])*h,c[1]+(u[1]-c[1])*h,c[2]+(u[2]-c[2])*h+.05,Math.atan2(u[1]-c[1],u[0]-c[0])+(a?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),a?i.len-r:r,Ws]}var Ki=3.05,ri=.145,ai=.37,Ii=Ki-2*ai,Wh=(i,t,e)=>i<t?t:i>e?e:i,o1={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function Hd({make:i,box:t,round:e,tube:n,rod:s,hue:r}){let x=r("#2b2d31"),y=r("#f3ead6"),_=r("#c79a5b"),m=r("#5fd08a"),f=(P,I,d,p,R,w=11)=>{n(1,[P,I-R,d],p,p,2*R,x,{n:12});let O=I<0?-1:1;n(1,[P,I+O*R-(O<0?.003:0),d],p*.58,p*.58,.003,w,{n:8})},M=(P,I,d,p)=>{let w=(O,D,N)=>[P+D*Math.cos(O),I+N,d+D*Math.sin(O)];for(let O=0;O<14;O++){let D=O/14*6.28319,N=(O+1)/14*6.28319;s(w(D,p,0),w(N,p,0),.016,x,4)}for(let O=0;O<3;O++){let D=O*1.0472+.3;s(w(D,p,0),w(D+3.14159,p,0),.005,11,3)}s([P,I-.022,d],[P,I+.022,d],.018,11,5)},L=(P,I)=>{s([P,-.105,I],[P,.105,I],.011,11,4);for(let d of[-1,1])s([P-.002,d*.105,I],[P-.045,d*.115,I-.004],.014,x,4)},C=P=>()=>{let I=(d,p,R=.014)=>s(d,p,R,0,5,R,9);M(-.225,0,.15,.15),M(.235,0,.15,.15),I([-.225,.014,.15],[-.03,.014,.14]),I([-.03,0,.14],[-.092,0,.345]),I([-.03,0,.14],[.15,0,.33]),I([-.085,0,.32],[.148,0,.345]),I([-.225,0,.15],[-.088,0,.33],.01),I([.143,0,.405],[.235,0,.15],.015),s([.143,0,.4],[.128,0,.455],.011,11,4),L(.122,.458),t(-.15,-.03,-.034,.034,.345,.372,46,0,.008),t(-.33,-.13,-.03,.03,.312,.322,34),n(1,[-.03,-.028,.14],.036,.036,.056,34,{n:8}),P&&(t(.205,.335,-.07,.07,.325,.425,_,0,-.012),t(.211,.329,-.064,.064,.4255,.4265,46))};i("bike",C(!1)),i("bikeb",C(!0)),i("boxbike",()=>{let P=(I,d,p=.014)=>s(I,d,p,0,5,p,9);M(-.3,0,.15,.15);for(let I of[-1,1])M(.3,I*.205,.13,.13);P([-.3,.014,.15],[-.11,.014,.14]),P([-.11,0,.14],[-.165,0,.345]),P([-.11,0,.14],[.08,0,.23]),P([-.3,0,.15],[-.16,0,.33],.01),s([.08,0,.23],[.045,0,.44],.013,11,4),L(.04,.446),t(-.225,-.105,-.034,.034,.345,.372,46,0,.008),n(1,[-.11,-.028,.14],.036,.036,.056,34,{n:8}),t(.095,.505,-.165,.165,.105,.3,0,9,-.018),t(.112,.488,-.15,.15,.3005,.3015,46),s([.3,-.185,.13],[.3,.185,.13],.012,34,4)}),i("oldcar",()=>{t(-.1,.096,-.032,.032,.024,.036,34),t(-.104,.026,-.039,.039,.034,.07,0,9,.002),t(.026,.09,-.024,.024,.034,.064,0,9,.004),t(.089,.094,-.021,.021,.03,.062,11,0,.002),t(-.094,.02,-.036,.036,.07,.098,32,0,.003);for(let P of[-.094,-.038,.016])for(let I of[-1,1])t(P,P+.006,I<0?-.0385:.034,I<0?-.034:.0385,.07,.098,0,9);t(-.101,.028,-.04,.04,.098,.107,46,0,.006);for(let P of[-1,1]){let I=P<0?-.054:.034,d=P<0?-.034:.054;for(let p of[.06,-.066])t(p-.034,p+.034,I,d,.046,.055,0,9,.004),f(p,P*.045,.025,.025,.006,y);t(-.04,.034,I,d,.026,.031,34),n(0,[.078,P*.031,.06],.0085,.01,.014,11,{n:8,cap:47})}n(0,[-.112,0,.056],.021,.021,.008,x,{n:12}),n(0,[-.114,0,.056],.012,.012,.003,y,{n:8})}),i("bus",()=>{t(-.205,.205,-.052,.052,.026,.072,0,9,.002),t(-.202,.202,-.05,.05,.072,.108,32);for(let P of[-.202,-.137,-.072,-.007,.058,.123,.194])t(P,P+.008,-.0515,.0515,.072,.108,y);t(-.205,.205,-.052,.052,.106,.123,y,0,.007),t(-.206,.206,-.0528,.0528,.068,.0725,y),t(.2045,.2065,-.03,.03,.109,.118,47,0,.001);for(let P of[-1,1]){t(.2045,.207,P*.036-.008,P*.036+.008,.036,.046,47),t(-.207,-.2045,P*.036-.008,P*.036+.008,.036,.046,27);for(let I of[.128,-.118])f(I,P*.046,.026,.026,.008)}}),i("puff",()=>{let P=[];for(let I=0;I<=6;I++){let d=(I/6-.5)*3.14159;P.push([Math.cos(d),Math.sin(d),0])}e(P,{n:8,k:9})}),i("charger",()=>{t(-.03,.03,-.022,.022,0,.3,y,0,.003),t(.0295,.032,-.014,.014,.205,.265,m),t(-.034,.034,-.026,.026,.3,.314,34),s([.028,0,.15],[.07,.012,.055],.008,34,4),s([.07,.012,.055],[.03,.03,.12],.008,34,4)})}function Wd(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,a=i.b[0][1]/100,o=new Map,l=[],c=(u,g,h)=>{let x=u*4096+g,y=o.get(x);if(!y){let _=(u-.5)*Ki,m=(g-.5)*Ki;o.set(x,y={x:r+_*n-m*s,y:a+_*s+m*n,z:h,out:[],by:null})}return y};for(let u=0;u<t;u++){let g=i.b[u];if(g[4]!==15)continue;let h=g[0]/100-r,x=g[1]/100-a,y=Math.round((h*n+x*s)/Ki),_=Math.round((-h*s+x*n)/Ki),m=g[2]/100,f=[c(y,_+1,m),c(y+1,_+1,m),c(y+1,_,m),c(y,_,m)],M=f.map((L,C)=>{let P=f[(C+1)%4],I=[(P.x-L.x)/Ki,(P.y-L.y)/Ki];return{A:L,B:P,d:I,r:[I[1],-I[0]],z:m,on:[]}});if(M.every(L=>[.1,.5,.9].every(C=>e(L.A.x+L.d[0]*C*Ki+L.r[0]*.2,L.A.y+L.d[1]*C*Ki+L.r[1]*.2))))for(let L of M)L.A.out.push(L),l.push(L)}return l}function l1(i,t){let e=i.d[0]*t.d[0]+i.d[1]*t.d[1],n=i.r[0]*t.d[0]+i.r[1]*t.d[1];return e>.5?[2*ai,2*ai]:e<-.5?[3.14159*ri,4*ri]:n>0?[1.5708*(ai-ri),1.657*(ai-ri)]:[1.5708*(ai+ri),1.657*(ai+ri)]}function c1(i,t){let e=i.a,n=i.to;if(t<=Ii){let P=ai+t;return[e.A.x+e.d[0]*P+e.r[0]*ri,e.A.y+e.d[1]*P+e.r[1]*ri,Math.atan2(e.d[1],e.d[0])]}let[s,r]=i.bend,a=Wh((t-Ii)/s,0,1),o=e.B,l=o.x-e.d[0]*ai+e.r[0]*ri,c=o.y-e.d[1]*ai+e.r[1]*ri,u=o.x+n.d[0]*ai+n.r[0]*ri,g=o.y+n.d[1]*ai+n.r[1]*ri,h=a*a,x=h*a,y=2*x-3*h+1,_=x-2*h+a,m=3*h-2*x,f=x-h,M=6*h-6*a,L=3*h-4*a+1,C=3*h-2*a;return[y*l+_*r*e.d[0]+m*u+f*r*n.d[0],y*c+_*r*e.d[1]+m*g+f*r*n.d[1],Math.atan2(M*(c-g)+L*r*e.d[1]+C*r*n.d[1],M*(l-u)+L*r*e.d[0]+C*r*n.d[0])]}var Xs=i=>i.map(t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255)),As={old:Xs(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:Xs(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:Xs(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:Xs(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:Xs(["#e3a52f"]),newbus:Xs(["#4fb889"]),box:Xs(["#d8543f","#3d7fb5","#e9b949"])};function Xd(i,t,e,n,s){let r=[];if(i.length<4)return r;let a=n>1,o=a?e<8?.24:e<11?.34:.46:e<4?.2:.34,l=Math.min(s?34:52,Math.max(2,Math.round(i.length*o)));for(let c=0;c<l;c++){let u=xt(t*61+c,71),g=xt(t*61+c,72),h="cart";if(a){let M=e<11?.34:e<16?.24:.36,L=.11,C=e<8?0:.07,P=e<9?.12:0;h=u<M?e>=14&&u<M*.34?"boxbike":g<.5?"bike":"bikeb":u<M+L?"lorry":u<M+L+C?"bus":u<M+L+C+P?"cart":e<11?"oldcar":"car"}else e>=4&&u<(e<5?.3:.62)&&(h=g<.6?"bike":"bikeb");let x=n===5||n===4&&h==="car",y=h==="oldcar"?As.old:h==="car"?x?As.clean:As.petrol:h.startsWith("bike")?As.bike:h==="boxbike"?As.box:h==="bus"?n===5?As.newbus:As.bus:As.petrol,_=i[Math.floor((c+.15+.7*xt(t*61+c,73))/l*i.length)%i.length],m=o1[h];if(_.on.some(M=>M.k!==void 0))continue;let f={id:t*61+c,k:h,a:_,s:.3+1.2*g,f:m[2]*(.94+.12*xt(t*61+c,74)),now:0,way:9*g,turns:0,big:0,len:m[1],size:m[0],c:y[Math.floor(xt(t*61+c,75)*y.length)],smoke:a&&!x&&/car|lorry|bus/.test(h),wait:0,hold:0,free:0};qd(f),_.on.push(f),r.push(f)}for(let c of i)c.on.length=0;return r}function qd(i){let t=i.a.B.out,e=t.filter(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>-.5),n=e.length?e:t,s=n.find(a=>a.d[0]*i.a.d[0]+a.d[1]*i.a.d[1]>.5),r=xt(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(xt(i.id*7+i.turns,82)*n.length)],i.bend=l1(i.a,i.to)}function Yd(i,t,e,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,a=s.bend[0],o=s.a.B,l=9;for(let g of s.a.on)g!==s&&g.s>s.s&&(l=Math.min(l,g.s-g.len/2-r));if(s.s>Ii-1.6)for(let g of s.to.on)g!==s&&(l=Math.min(l,Ii+a+g.s-g.len/2-r));if(o.out.length>1&&s.s<Ii&&r>Ii-.55&&o.by!==s&&(!o.by||s.hold>4.5?(o.by=s,s.at=o,s.hold=0):(s.hold+=t,l=Math.min(l,Ii-.06-r))),s.at&&s.at!==o&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=t,s.free<0&&s.p){let g=Math.cos(s.p[2]),h=Math.sin(s.p[2]),x=9;for(let y of e){let _=y[1]-s.p[0],m=y[2]-s.p[1],f=_*g+m*h;f>s.len*.35&&f<s.len/2+.55&&Math.abs(m*g-_*h)<.19&&(x=Math.min(x,f-s.len/2-.14))}x<9?(l=Math.min(l,x),s.wait+=t,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-t)}let c=n&&n(s)?0:s.f*(s.s>Ii?.8:1)*Wh((l-.1)/.45,0,1);s.now+=Wh(c-s.now,-5*t,1.5*t),s.now<0&&(s.now=0);let u=s.now*t;s.s+=u,s.way+=u,s.big=Math.min(1,s.big+t*1.5),s.s>=Ii+a&&(s.s-=Ii+a,s.a=s.to,qd(s))}for(let s of i)s.a.on.length=0,s.p=c1(s,s.s),s.z=s.a.z}function Kd({make:i,box:t,round:e,tube:n,rod:s,face:r,lean:a,hue:o}){let f=o("#e7b13c"),M=(d,p,R,w,O,D=34,N=11)=>{n(1,[d,p-O,R],w,w,2*O,D,{n:12});let U=p<0?-1:1;n(1,[d,p+U*O-(U<0?.003:0),R],w*.55,w*.55,.003,N,{n:8})};i("cart",()=>{t(-.205,.035,-.05,.05,.062,.074,20);for(let d of[-1,1])t(-.207,.037,d<0?-.055:.048,d<0?-.048:.055,.07,.104,3,0,.001);t(-.21,-.203,-.052,.052,.07,.104,3);for(let d of[-1,1])M(-.12,d*.064,.044,.044,.006,19,21),t(.035,.165,d<0?-.031:.027,d<0?-.027:.031,.07,.076,19);t(-.198,-.128,-.04,0,.074,.122,7,0,.006),t(-.19,-.12,.002,.04,.074,.112,8,0,.006),t(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let d of[.098,.106,.166,.174])t(d-.006,d+.006,d%.016<.008?-.024:.012,d%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),t(.194,.234,-.01,.01,.146,.166,46,0,.002),t(.194,.199,-.009,-.004,.166,.176,34),t(.194,.199,.004,.009,.166,.176,34),t(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{t(-.2,.196,-.038,.038,.03,.046,34),t(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,0,255);for(let d of[-1,1])r((p=>d<0?p:p.reverse())([[.094,d*.0515,.086],[.14,d*.0515,.086],[.138,d*.0495,.116],[.096,d*.0495,.116]]),32,0,255);t(.15,.198,-.046,.046,.044,.09,0,9,.004),t(.197,.202,-.04,.04,.046,.056,11);for(let d of[-1,1])t(.197,.201,d*.03-.007,d*.03+.007,.062,.076,47);t(-.202,.078,-.056,.056,.044,.056,20);for(let d of[-1,1])t(-.202,.078,d<0?-.058:.052,d<0?-.052:.058,.056,.084,3);t(-.206,-.2,-.058,.058,.05,.084,3),t(-.19,-.108,-.044,.044,.056,.112,21,0,.002);for(let[d,p]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,d,p],.0135,.0135,.168,31,{n:8,cap:34});for(let d of[.15,-.07,-.146])for(let p of[-1,1])M(d,p*.05,.03,.03,.009)});let L=()=>{t(-.11,.11,-.046,.046,.02,.056,0,9,.004),t(-.076,.046,-.041,.041,.056,.088,32,0,.012),t(-.062,.032,-.03,.03,.0865,.092,0,9,.002),t(-.112,-.108,-.04,.04,.026,.036,11),t(.108,.112,-.04,.04,.026,.036,11);for(let d of[-1,1]){t(.107,.111,d*.032-.007,d*.032+.007,.04,.05,47),t(-.111,-.107,d*.032-.007,d*.032+.007,.04,.05,27);for(let p of[.066,-.066])M(p,d*.042,.021,.021,.007)}};i("car",L),i("carup",()=>{L(),a(.62)});let C=(d,p,R,w)=>[[d,p,w],[d,R,w],[d,R,w]];i("plinth",()=>{e([...C(.52,0,.06,53),...C(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,f],[.4,.27,f],[.4,.31,f],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{e([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{e([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let d=.36,p=.17+d,R=[];for(let D=0;D<=10;D++){let N=(D/10-.5)*3.14159;R.push([Math.cos(N)*d,Math.sin(N)*d,30])}e(R,{z:p,n:18});let w=26,O=.42;for(let[D,N,U]of[[.47,.54,1]])for(let W=0;W<w;W++){let $=(Z,j,H)=>{let ht=j*Math.cos(Z),mt=j*Math.sin(Z);return[ht*Math.cos(O)-H*Math.sin(O),mt,p+ht*Math.sin(O)+H*Math.cos(O)]},J=W/w*6.28319,rt=(W+1)/w*6.28319;for(let Z of[.02,-.02])r((j=>Z>0?j:j.reverse())([$(J,D,Z),$(J,N,Z),$(rt,N,Z),$(rt,D,Z)]),f);r([$(J,N,-.02),$(rt,N,-.02),$(rt,N,.02),$(J,N,.02)],f),r([$(rt,D,-.02),$(J,D,-.02),$(J,D,.02),$(rt,D,.02)],f)}}),i("flag",()=>{e([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),e([[0,1.3,f],[.065,1.345,f],[0,1.4,f]],{n:9});let d=7,p=.032,R=[.66,1.27],w=rt=>.085*Math.sin(rt*5.4)*rt,O=rt=>rt>.68?(rt-.68)/.32*.21:0,D=(R[0]+R[1])/2,N=(rt,Z,j)=>[.03+rt*.82,w(rt)+j,Z-.05*rt*rt],U=()=>R[1],W=()=>R[0],$=rt=>D+O(rt),J=rt=>D-O(rt);for(let rt=0;rt<d;rt++){let Z=rt/d,j=(rt+1)/d;for(let[H,ht]of[[W,J],[$,U]]){for(let mt of[p,-p])r([N(Z,H(Z),mt),N(j,H(j),mt),N(j,ht(j),mt),N(Z,ht(Z),mt)],27);for(let mt of[H,ht])(mt===W||mt===U||O(j)>0)&&r([N(Z,mt(Z),-p),N(j,mt(j),-p),N(j,mt(j),p),N(Z,mt(Z),p)],27);rt===d-1&&r([N(j,H(j),-p),N(j,ht(j),-p),N(j,ht(j),p),N(j,H(j),p)],27)}}}),i("wingwheel",()=>{for(let D=0;D<20;D++){let N=D/20*6.28319,U=(D+1)/20*6.28319,W=($,J,rt)=>[J*Math.cos($),rt,.52+J*Math.sin($)];r([W(N,.4,.055),W(U,.4,.055),W(U,.4,-.055),W(N,.4,-.055)],f),r([W(U,.31,.055),W(N,.31,.055),W(N,.31,-.055),W(U,.31,-.055)],f);for(let $ of[1,-1])r([W(N,.31,$*.055),W(U,.31,$*.055),W(U,.4,$*.055),W(N,.4,$*.055)],f)}n(1,[0,-.09,.52],.095,.095,.18,f,{n:12});for(let D=0;D<8;D++){let N=D/8*6.28319+.39;s([.08*Math.cos(N),0,.52+.08*Math.sin(N)],[.32*Math.cos(N),0,.52+.32*Math.sin(N)],.026,f,5)}s([0,0,0],[0,0,.14],.1,f,10,.07);for(let D of[-1,1])for(let[N,U,W]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let $=D*.1,J=.1*(D>0?1:-1)*0;r([[$,.07,.52+.1-N*.07],[$,.07,.52-.02-N*.07],[D*U*.86,.02,.52+W-.1],[D*U,.02,.52+W+.05]],f)}}),i("stork",()=>{e([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let d of[-1,1])s([.01,d*.035,.92],[0,d*.035,1.15],.014,27,5);e(Array.from({length:7},(d,p)=>{let R=(p/6-.5)*3.14159;return[Math.cos(R)*.105,Math.sin(R)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),e(Array.from({length:6},(d,p)=>{let R=(p/5-.5)*3.14159;return[Math.cos(R)*.052,Math.sin(R)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let P=(d,p,R)=>{for(let w of[-p,p])for(let O=1;O<d.length-1;O+=2)r([d[0],d[O],d[O+1],d[Math.min(O+2,d.length-1)]].map(([D,N])=>[D,w,N]),R);d.forEach(([w,O],D)=>{let[N,U]=d[(D+1)%d.length];r([[w,-p,O],[N,-p,U],[N,p,U],[w,p,O]],R)})},I=(d=.2,p=.1)=>e([[d,0,f],[d,p*.6,f],[d*.45,p,f],[0,p,f]],{n:12});i("sunface",()=>{I(),s([0,0,.08],[0,0,.4],.05,f,8),n(1,[0,-.075,.66],.27,.27,.15,f,{n:18});for(let p=0;p<12;p++){let R=p/12*6.28319+.262,w=(O,D)=>[O*Math.cos(R)-D*Math.sin(R),.66+O*Math.sin(R)+D*Math.cos(R)];P([w(.31,-.075),w(.31,.075),w(p%2?.5:.58,0)],.05,f)}}),i("bolt",()=>{I(.24),P([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,f),P([[-.1,.78],[.29,.78],[-.12,.07]],.085,f)}),i("arrow",()=>{e([[.4,0,f],[.4,.09,f],[.31,.12,f],[.27,.04,34],[0,.04,34]],{n:20}),P([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,f),P([[-.33,.62],[.33,.62],[0,.1]],.1,f)}),i("rotor",()=>{I(),s([0,0,.06],[0,0,.84],.055,f,8,.036),n(1,[0,-.12,.84],.075,.075,.17,f,{n:10});for(let d=0;d<3;d++){let p=1.5708+d*2.0944,R=(w,O)=>[w*Math.cos(p)-O*Math.sin(p),.84+w*Math.sin(p)+O*Math.cos(p)];P([R(.05,-.035),R(.18,-.085),R(.56,-.012),R(.56,.012),R(.05,.045)],.03,f)}}),i("keep",()=>{e([...C(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let d=0;d<8;d++){let p=d/8*6.28319;s([.29*Math.cos(p),.29*Math.sin(p),.99],[.29*Math.cos(p),.29*Math.sin(p),1.13],.062,1,4)}for(let d=0;d<8;d++){let p=d/8*6.28319;t(.29*Math.cos(p)-.04,.29*Math.cos(p)+.04,.29*Math.sin(p)-.04,.29*Math.sin(p)+.04,1.12,1.132,1)}}),i("wood",()=>{let d=(p,R,w)=>{n(2,[p,R,0],.035*w,.03*w,.2*w,19,{n:6});for(let[O,D,N]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])e([[0,D*w,39],[O*w,D*w,39],[O*w,D*w,39],[0,N*w,39]],{x:p,y:R,n:9})};d(0,.02,1.25),d(.27,-.12,.86),d(-.25,-.1,.95)})}var $d={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]]};var se=400,Ve=387,Jd=-190,h1=200,u1=-172,Zd=205,Xh=(h1-Jd)/se,f1=14,d1=9;function qh(i,t){let n=Math.max(se,Ve),s=new Float32Array(n),r=new Int32Array(n),a=new Float32Array(n+1),o=new Float32Array(se*Ve),l=t&&new Int32Array(se*Ve),c=(h,x,y)=>{let _=0;r[0]=0,a[0]=-1e9,a[1]=1e9;for(let m=0;m<h;m++)s[m]=x(m);for(let m=1;m<h;m++){let f;for(;;){let M=r[_];if(f=(s[m]+m*m-(s[M]+M*M))/(2*m-2*M),f<=a[_]&&_>0)_--;else break}f<=a[_]?(r[_]=m,a[_+1]=1e9):(_++,r[_]=m,a[_]=f,a[_+1]=1e9)}_=0;for(let m=0;m<h;m++){for(;a[_+1]<m;)_++;let f=r[_];y(m,(m-f)*(m-f)+s[f],f)}},u=new Float32Array(se*Ve),g=t&&new Int32Array(se*Ve);for(let h=0;h<se;h++)c(Ve,x=>i[x*se+h]?0:1e7,(x,y,_)=>{u[x*se+h]=y,g&&(g[x*se+h]=_*se+h)});for(let h=0;h<Ve;h++)c(se,x=>u[h*se+x],(x,y,_)=>{o[h*se+x]=Math.sqrt(y),l&&(l[h*se+x]=g[h*se+_])});return t?[o,l]:o}function Qd(i,t,e,n,s){let r=new Uint8Array(se*Ve),a=new Uint8Array(se*Ve);for(let c=0;c<Ve;c++)for(let u=0;u<se;u++)a[c*se+u]=r[c*se+u]=i[Math.min(e-1,Math.round((c+.5)/Ve*e-.5))*t+Math.min(t-1,Math.round((u+.5)/se*t-.5))];let o=new Uint8Array(se*Ve),l=450/32767;for(let c=0;c<s.length;c+=3){let u=[0,1,2].map(y=>(n[s[c+y]*3]*l-Jd)/Xh),g=[0,1,2].map(y=>(Zd-n[s[c+y]*3+1]*l)/(Zd-u1)*Ve),h=Math.max(0,Math.floor(Math.min(...g))),x=Math.min(Ve-1,Math.ceil(Math.max(...g)));for(let y=h;y<=x;y++){let _=[];for(let m=0,f=2;m<3;f=m++)g[m]>y+.5!=g[f]>y+.5&&_.push(u[m]+(u[f]-u[m])*(y+.5-g[m])/(g[f]-g[m]));if(_.length>1)for(let m=Math.max(0,Math.floor(Math.min(..._)));m<=Math.min(se-1,Math.ceil(Math.max(..._)));m++)o[y*se+m]=1}}{let[c,u]=qh(a.map(x=>x?1:0),!0);for(let x=0;x<r.length;x++)!r[x]&&!o[x]&&c[x]*Xh<d1&&(r[x]=a[u[x]]);let g=new Uint8Array(se*Ve),h=[];for(let x=0;x<se;x++)h.push(x,(Ve-1)*se+x);for(let x=0;x<Ve;x++)h.push(x*se,x*se+se-1);for(let x of h)g[x]=1;for(;h.length;){let x=h.pop(),y=x%se;for(let _ of[y?x-1:-1,y<se-1?x+1:-1,x-se,x+se])_>=0&&_<se*Ve&&!g[_]&&!r[_]&&(g[_]=1,h.push(_))}for(let x=0;x<r.length;x++)!r[x]&&!g[x]&&!o[x]&&(r[x]=a[u[x]])}return function(u){let g=new Uint8Array(se*Ve),h=new Uint8Array(se*Ve);for(let f=0;f<g.length;f++)g[f]=r[f]&&u[r[f]-1]?1:0,h[f]=1-g[f];let x=qh(h),y=qh(g),_=new Float32Array(se*Ve),m=new Float32Array(se*Ve);for(let f=0;f<_.length;f++)_[f]=(g[f]?x[f]-.5:.5-y[f])*Xh;for(let f=0;f<2;f++){for(let M=0;M<Ve;M++)for(let L=0;L<se;L++){let C=M*se+L;m[C]=(_[L?C-1:C]+2*_[C]+_[L<se-1?C+1:C])/4}for(let M=0;M<Ve;M++)for(let L=0;L<se;L++){let C=M*se+L;_[C]=(m[M?C-se:C]+2*m[C]+m[M<Ve-1?C+se:C])/4}}return Uint8Array.from(_,f=>Math.max(0,Math.min(255,127.5+f/f1*127.5)))}}function Yh(i,t){let e=i.ways.map(o=>({a:o.a,b:o.b,L:[t(o.p,1)]})),n=new Map,s=i.towns.map(o=>[o.c[0],o.c[1],o.c[2]]),r=Cd(i.towns[12].kai).map(o=>o*100),a=i.frame;e.push({a:11,b:12,sea:!0,L:[t([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),t([[a[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let o of e)o.len=o.L.reduce((l,c)=>l+c.len,0);return(o,l)=>{let c=o*16+l;if(n.has(c))return n.get(c);let u=s.map(()=>1e9),g=[],h=new Set([o]);for(u[o]=0;h.size;){let _=-1;for(let m of h)(_<0||u[m]<u[_])&&(_=m);if(h.delete(_),_===l)break;for(let m of e){let f=m.a===_?m.b:m.b===_?m.a:-1;if(f<0)continue;let M=u[_]+m.len;M<u[f]&&(u[f]=M,g[f]=[m,_],h.add(f))}}let x=[];for(let _=l;_!==o&&g[_];_=g[_][1]){let m=g[_][0],f=m.b===g[_][1],M=m.L.map(L=>({p:L,back:f,sea:!!m.sea}));x.unshift(...f?M.reverse():M)}let y={L:x,len:x.reduce((_,m)=>_+m.p.len,0)};return n.set(c,y),y}}var jd=i=>new URL("../../"+i,import.meta.url).href,re=(i,t,e)=>i+(t-i)*e,qe=(i,t,e)=>i<t?t:i>e?e:i,$i=(i,t,e)=>{let n=qe((e-i)/(t-i),0,1);return n*n*(3-2*n)};async function p1(){let i=await fetch(jd("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,a=performance.now(),o=async()=>{performance.now()-a>9&&(await new Promise(l=>setTimeout(l)),a=performance.now())};for(let l of n.arrays){await o();let c=l.len,u=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let h=new Uint8Array(t,r,c),x=new Uint8Array(t,r+c,c),y=new Uint8Array(t,r+2*c,c),_=new Uint16Array(c);r+=3*c;let m=0;for(let f=0;f<c;f++){let M=h[f]|x[f]<<8|y[f]<<16;m+=M>>>1^-(M&1),_[f]=m}s[l.n]=_;continue}let g=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(c*l.c);for(let h=0;h<l.c;h++){let x=0,y=h,_=new Uint8Array(t,r,c),m=u===2?new Uint8Array(t,r+c,c):null;r+=c*u;for(let f=0;f<c;f++,y+=l.c){let M=m?_[f]|m[f]<<8:_[f];x+=M>>>1^-(M&1),g[y]=x}}s[l.n]=g}return{H:n,A:s}}async function Kh(i){for(let t of["avif","webp"])try{let e=new Image;return e.decoding="async",e.src=jd(`img/game/world/${i}.${t}`),await e.decode(),e}catch{}throw new Error("picture "+i)}var m1=i=>{let t=e=>Math.pow(parseInt(i.slice(e,e+2),16)/255,2.2);return[t(1),t(3),t(5)]},Zi={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},$l={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},Zl=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],Jl=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function bS(i,t={}){let e=!!t.small,[{H:n,A:s},r,a,o]=await Promise.all([p1(),Kh("mask"),Kh("base"),Kh("sea")]);{let v=Dd(n,s);kd(v),Kd(v),Hd(v),Ed(v),v.done()}let l=new Bl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=Fs,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let c=l.getContext(),u={...n.map,hub:{}};for(let v in n.models)n.models[v].hub&&(u.hub[v]=n.models[v].hub);u.ccs=[[-118,96],[-150,30],[-96,150]];let g=v=>new it(...v),h={uT:{value:0},uMix:{value:t.night?1:0},uPx:{value:1},uSun:{value:g(Zi.sun).normalize()},uSunC:{value:g(Zi.sunC)},uSkyC:{value:g(Zi.sky)},uGndC:{value:g(Zi.gnd)},uHaze:{value:g(Zi.haze)},uEye:{value:new it},uFog:{value:new Ae(300,900)},uShF:{value:new De},uShN:{value:new De},uShP:{value:new xe(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:Jl.map(()=>new xe)},uVP:{value:new De},uLight:{value:new Float32Array(14)},uRight:{value:new it},uUp:{value:new it},uWind:{value:new Ae(.94,-.34)},uScale:{value:new it(450,450,8)},uBox:{value:new xe(-190,-172,200,205)},uBoxS:{value:new xe(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uTown:{value:u.towns.map(v=>new xe(v.c[0]/100,v.c[1]/100,4,0))},uSwell:{value:Zl.map(g)},uNear:{value:1},uFrame:{value:new xe(...u.frame.map(v=>v/100))},uWay:{value:Array.from({length:15},()=>new xe)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uRealK:{value:1}},x=(v,b,A,S)=>{let F=new Rn(v);return F.format=b,F.flipY=!1,F.colorSpace=Qn,F.minFilter=A?ii:Qe,F.magFilter=Qe,F.generateMipmaps=!!A,F.anisotropy=e?1:2,F.needsUpdate=!0,F};h.uMask={value:x(r,vi,!0)},h.uBase={value:x(a,On,!0)},h.uSea={value:x(o,vi,!1)};let y=new Float32Array(512);n.pal.forEach((v,b)=>y.set([...m1(v),1],b*4));let _=new Hi(y,128,1,On,Jn);_.needsUpdate=!0,h.uPal={value:_};let m=new Vi(new it,1e5),f=new Gi,M=new Gi,L=(v,b,A={})=>new Wi({glslVersion:Ss,uniforms:h,vertexShader:v,fragmentShader:b,...A}),C={transparent:!0,depthWrite:!1,blending:Yo,blendSrc:Ko,blendDst:ua},P=(v,b,A=0,S=Mn,F=f)=>{v.boundingSphere=m;let k=new S(v,b);return k.frustumCulled=!1,k.renderOrder=A,k.matrixAutoUpdate=!1,F.add(k),k},I=(v,b)=>{let A=new bn(b,b,{format:On,type:un,minFilter:ii,magFilter:Qe,wrapS:Us,wrapT:Us,generateMipmaps:!0,depthBuffer:!1});A.texture.anisotropy=e?1:2,A.texture.colorSpace=Qn;let S=new an;S.setAttribute("position",new Me(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let F=new Gi;return P(S,L(Lh,v,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,Mn,F),l.setRenderTarget(A),l.render(F,p),l.setRenderTarget(null),A.texture},d=(v,b,A)=>L(v,b,{side:gn,uniforms:{...h,...A}}),p=new Un(27,1,1,4e3);p.up.set(0,0,1),h.uTile={value:I(vd,1024)},h.uWave={value:I(bd,512)},h.uCrown={value:I(_d,512)},h.uCoast={value:null},h.uHigh={value:null};let R=512,w=Math.round(512*377/390),O=new Uint8Array(R*w),D=new Hi(O,R,w,vi,un);D.minFilter=D.magFilter=Qe,D.unpackAlignment=1,D.needsUpdate=!0,h.uSelT={value:D};let N=1024,U=990,W=new Uint8Array(N*U),$=new Hi(W,N,U,vi,un);$.minFilter=$.magFilter=sn,$.unpackAlignment=1,h.uAreaT={value:$};let J=!1,rt=new Uint8Array(se*Ve*2),Z=new Hi(rt,se,Ve,_i,un);Z.minFilter=Z.magFilter=Qe,Z.unpackAlignment=1,Z.needsUpdate=!0,h.uRealT={value:Z},h.uRealG={value:0};function j(){J||(J=!0,u.areas.forEach((v,b)=>{for(let A of v)for(let S=0;S<U;S++){let F=205-(S+.5)/U*377,k=[];for(let z=0,Q=A.length/2,K=Q-1;z<Q;K=z++){let G=A[2*K+1]/10,X=A[2*z+1]/10;G>F!=X>F&&k.push((A[2*K]+(A[2*z]-A[2*K])*(F-G)/(X-G))/10)}k.sort((z,Q)=>z-Q);for(let z=0;z+1<k.length;z+=2)for(let Q=Math.max(0,Math.ceil((k[z]+190)/390*N-.5));Q<=Math.min(N-1,Math.floor((k[z+1]+190)/390*N-.5));Q++)W[S*N+Q]=b+1}}),$.needsUpdate=!0)}let H=(v,b)=>new Me(v,b,!0),ht=(v,b)=>new Me(v,b,!0),mt=(v,b,A)=>new Wi({glslVersion:Ss,uniforms:{...h,uVP:et,...A},vertexShader:b,fragmentShader:Ph,defines:v,side:gn,colorWrite:!1}),et={value:new De},vt=new Gi;for(let[v,b]of[["dk",0],["nb",1]]){let A=new an;A.setIndex(new Me(s[v+".I"],1)),A.setAttribute("position",H(s[v+".P"],3)),A.setAttribute("aN",ht(s[v+".N"],2)),A.setAttribute("aS",H(s[v+".S"],1));let S=b?{QUIET:1}:{};P(A,L(wa,Ih,{defines:S}),1),P(A,L(yd,Md,{depthTest:!1,depthWrite:!1,side:gn}),0,Mn,vt),b||P(A,mt({},wa),0,Mn,M);let F=s[v+".E"],k=s[v+".P"],z=F.length/2,Q=new Float32Array(z*12),K=new Float32Array(z*12),G=new Uint32Array(z*6),X=[450/32767,450/32767,8/32767];for(let ct=0;ct<z;ct++){let It=F[2*ct]*3,Mt=F[2*ct+1]*3,St=k[It]*X[0],Et=k[It+1]*X[1],Vt=k[It+2]*X[2],Xt=k[Mt]*X[0],Qt=k[Mt+1]*X[1],ye=k[Mt+2]*X[2],Oe=Math.hypot(Xt-St,Qt-Et)||1,be=(Qt-Et)/Oe,nn=(St-Xt)/Oe;Q.set([St,Et,Vt,Xt,Qt,ye,Xt,Qt,-.3,St,Et,-.3],ct*12);for(let Be=0;Be<4;Be++)K.set([be,nn,.12],ct*12+Be*3);G.set([ct*4,ct*4+2,ct*4+1,ct*4,ct*4+3,ct*4+2],ct*6)}let nt=new an;nt.setIndex(new Me(G,1)),nt.setAttribute("position",new Me(Q,3)),nt.setAttribute("aW",new Me(K,3));let dt={...h,uScale:{value:new it(1,1,1)}};P(nt,new Wi({glslVersion:Ss,uniforms:dt,vertexShader:wa.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Ih,defines:{...S,WALL:1},side:gn}),1),b||P(nt,new Wi({glslVersion:Ss,uniforms:{...dt,uVP:et},vertexShader:wa.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:Ph,defines:{WALL:1},side:gn,colorWrite:!1}),0,Mn,M)}let Rt=null,yt=null,_t=(v,b)=>{let F=h.uBox.value;yt||(yt=new Uint8Array(1024*990*4),l.setRenderTarget(Rt),c.readPixels(0,0,1024,990,c.RGBA,c.UNSIGNED_BYTE,yt),l.setRenderTarget(null));let k=Math.floor((v-F.x)/(F.z-F.x)*1024),z=Math.floor((F.w-b)/(F.w-F.y)*990);return k>=0&&z>=0&&k<1024&&z<990&&yt[4*(z*1024+k)]>127},kt=(v,b)=>{let A=Math.ceil(Math.hypot(b[0]-v[0],b[1]-v[1])/.3);for(let S=0;S<=A;S++)if(!_t(v[0]+(b[0]-v[0])*S/A,v[1]+(b[1]-v[1])*S/A))return!1;return!0};{let v=Q=>{let K=new bn(1024,990,{format:Q,type:un,minFilter:Qe,magFilter:Qe,depthBuffer:!1});return K.texture.colorSpace=Qn,K},b=v(_i),A=v(vi),S=v(vi),F=new an;F.setAttribute("position",new Me(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let k={uIn:{value:null},uStep:{value:new Ae}},z=new Gi;P(F,L(Lh,Sd,{depthTest:!1,depthWrite:!1,uniforms:k}),0,Mn,z),l.setClearColor(0,1),l.setRenderTarget(b),l.clear(),l.render(vt,p);for(let[Q,K,G,X]of[[b,S,1/1024,0],[S,A,0,1/990]])k.uIn.value=Q.texture,k.uStep.value.set(G,X),l.setRenderTarget(K),l.render(z,p);l.setRenderTarget(null),l.setClearColor(10470614,1),h.uCoast.value=A.texture,h.uHigh.value=b.texture,Rt=b,S.dispose()}{let v=new an,b=2600;v.setAttribute("position",new Me(new Float32Array([-b,-b,0,b,-b,0,b,b,0,-b,b,0]),3)),v.setIndex([0,1,2,0,2,3]),P(v,L(ed,nd),2)}let ve=H(s["m.P"],3),Zt=ht(s["m.N"],2),Ce=new Me(s["m.C"],1),Ue=new Me(s["m.K"],1),ge=H(s["m.S"],1),fn=new Me(s["m.U"],2),rn=s["m.I"],Sn={sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},Ye=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),Wn={},on=v=>{let b=Sn[v]?v:Ye.has(v)?"float":"solid";return Wn[b]||(Wn[b]=[b==="solid"?{}:b==="float"?{FLOATS:1}:{ROTOR:Sn[v],...v==="wheel"?{WHEEL:1}:{}}].map(A=>[L(Gl,Jf,{defines:A,side:gn}),mt(A,Gl)])[0])},te={};function ln(v,b,A){let S=n.models[v],F=new Xi;F.setIndex(new Me(rn.subarray(S.i[0],S.i[0]+S.i[1]),1)),F.setAttribute("position",ve),F.setAttribute("aN",Zt),F.setAttribute("aC",Ce),F.setAttribute("aK",Ue),F.setAttribute("aS",ge),F.setAttribute("aU",fn);let k=(G,X,nt,dt)=>{let ct=new gs(X,nt,dt);return ct.setUsage(Tr),F.setAttribute(G,ct),ct},z={n:v,cap:b,g:F,P:k("iP",new Float32Array(b*4),4),R:k("iR",new Float32Array(b*4),4),A:k("iA",new Uint8Array(b*4),4,!0),B:k("iB",new Uint8Array(b*4),4,!0),c:0},[Q,K]=v==="cloud"?[L(Gl,xd,C),null]:on(v);return z.m=P(F,Q,v==="cloud"?9:0),K&&!Ye.has(v)&&!A&&(z.d=P(F,K,0,Mn,M)),F.instanceCount=0,te[v]=z}let In=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char"]),q=(v,b,A,S,F,k,z,Q,K,G,X,nt)=>{In.has(v.n)&&(X+=32);let dt=v.c++;v.P.array.set([b,A,S,F],dt*4),v.R.array.set([Math.cos(k),Math.sin(k),z,Q],dt*4),v.A.array.set([K[0]*255,K[1]*255,K[2]*255,nt*255],dt*4),v.B.array.set([G[0]*255,G[1]*255,G[2]*255,X],dt*4)},Bn=["position","aN","aC","aK","aS","aU"],He=v=>{f.remove(v.m),v.d&&M.remove(v.d),v.g.setIndex(null);for(let b of Bn)v.g.deleteAttribute(b);v.g.dispose()},Fe=v=>{v.g.instanceCount=v.c;for(let b of["P","R","A","B"])v[b].needsUpdate=!0;v.m.visible=v.c>0,v.d&&(v.d.visible=v.c>0)},Ot=()=>{let v=new Xi;return v.setAttribute("position",new Me(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),v.setIndex([0,1,2,0,2,3]),v},We=(v,b,A,S,F)=>{let k=new gs(F?new Uint8Array(A*S):new Float32Array(A*S),S,!!F);return k.setUsage(Tr),v.setAttribute(b,k),k},Jt=new Xi;Jt.setAttribute("position",new Me(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),Jt.setIndex([0,1,2,0,2,3]);let ie=1400,B=We(Jt,"iP",ie,4),T=We(Jt,"iR",ie,4),st=We(Jt,"iA",ie,4,!0);P(Jt,L(id,sd,{...C}),3);{let v=[],b=[],A=[];u.ways.forEach((F,k)=>{let z=(X,nt)=>{let dt=u.towns[nt].c,ct=Math.ceil(Math.hypot(dt[0]-X[0],dt[1]-X[1])/60);return Array.from({length:ct},(It,Mt)=>[re(X[0],dt[0],(Mt+1)/ct),re(X[1],dt[1],(Mt+1)/ct),X[2],0])},Q=F.p.length,K=z(F.p[0],F.a).reverse(),G=[...K,...F.p,...z(F.p[Q-1],F.b)];for(let[X,nt,dt]of[[0,.3,0],[.78,.27,1]]){let ct=dt?G:F.p,It=Et=>dt?Et<=K.length?16*(F.a+1):Et>=K.length+Q-1?16*(F.b+1):0:0,Mt=-1,St=0;for(let Et=0;Et<ct.length;Et++){let Vt=ct[Math.max(0,Et-1)],Xt=ct[Math.min(ct.length-1,Et+1)],Qt=ct[Et],ye=Xt[0]-Vt[0],Oe=Xt[1]-Vt[1],be=Math.hypot(ye,Oe)||1;ye/=be,Oe/=be,Et&&(St+=Math.hypot(Qt[0]-ct[Et-1][0],Qt[1]-ct[Et-1][1])/100);let nn=Qt[0]/100-Oe*X,Be=Qt[1]/100+ye*X,Ge=Qt[2]/100+(Qt[3]?.1:.045),je=v.length/3,Mi=Qt[3]?3:0;v.push(nn+Oe*nt,Be-ye*nt,Ge,nn-Oe*nt,Be+ye*nt,Ge),b.push(St,-1,k+It(Et),dt,St,1,k+It(Et),dt),Mt>=0&&!(Qt[3]&&ct[Et-1][3]&&!1)&&A.push(Mt,je,je+1,Mt,je+1,Mt+1),Mt=je}}});let S=new an;S.setAttribute("position",new Me(new Float32Array(v),3)),S.setAttribute("aW",new Me(new Float32Array(b),4)),S.setIndex(A),P(S,L(rd,ad,{...C,side:gn}),4)}let bt=[];{let v=[],b=[],A=[],S=[],F=[];u.cables.forEach((Q,K)=>{let G=0;for(let[X,...nt]of Q.s){let dt=X===1,ct=nt.map(Mt=>[Mt[0]/100,Mt[1]/100,Mt[2]/100]),It=(Mt,St,Et,Vt,Xt,Qt)=>{let ye=St[0]-Mt[0],Oe=St[1]-Mt[1],be=Math.hypot(ye,Oe)||1,nn=dt?.22:.34,Be=Oe/be*nn,Ge=-ye/be*nn,je=A.length/3;A.push(Mt[0]+Be,Mt[1]+Ge,Et,Mt[0]-Be,Mt[1]-Ge,Et,St[0]+Be,St[1]+Ge,Vt,St[0]-Be,St[1]-Ge,Vt),S.push(G,-1,K,Xt,G,1,K,Xt,G+be,-1,K,Qt,G+be,1,K,Qt),F.push(je,je+2,je+3,je,je+3,je+1),G+=be};if(dt){ct.forEach((Mt,St)=>{let Et=ct[Math.max(0,St-1)],Vt=ct[Math.min(ct.length-1,St+1)];bt.push([K,Mt[0],Mt[1],Mt[2],Math.atan2(Vt[1]-Et[1],Vt[0]-Et[0])+Math.PI/2])});for(let Mt=1;Mt<ct.length;Mt++){let St=ct[Mt-1],Et=ct[Mt],Vt=Et[0]-St[0],Xt=Et[1]-St[1],Qt=Math.hypot(Vt,Xt)||1,ye=6;for(let Oe of[-.34,.34]){let be=-Xt/Qt*Oe,nn=Vt/Qt*Oe;for(let Be=0;Be<ye;Be++){let Ge=Be/ye,je=(Be+1)/ye,Mi=nr=>re(St[2],Et[2],nr)+.93-4*.3*nr*(1-nr);v.push(St[0]+Vt*Ge+be,St[1]+Xt*Ge+nn,Mi(Ge),St[0]+Vt*je+be,St[1]+Xt*je+nn,Mi(je)),b.push(K,K)}}for(let Oe=0;Oe<4;Oe++){let be=Oe/4,nn=(Oe+1)/4,Be=Mi=>re(St[2],Et[2],Mi)+1-4*.3*Mi*(1-Mi),Ge=[St[0]+Vt*be,St[1]+Xt*be],je=[St[0]+Vt*nn,St[1]+Xt*nn];It(Ge,je,Be(be),Be(nn),1,1)}}}else{let Mt=ct[0],St=ct[1],Et=Math.max(1,Math.round(Math.hypot(St[0]-Mt[0],St[1]-Mt[1])/4)),Vt=X===2||Q.e&&Q.s.indexOf(Q.s.find(Xt=>Xt[1]===nt[0]))>0;for(let Xt=0;Xt<Et;Xt++){let Qt=Xt/Et,ye=(Xt+1)/Et;It([re(Mt[0],St[0],Qt),re(Mt[1],St[1],Qt)],[re(Mt[0],St[0],ye),re(Mt[1],St[1],ye)],.06,.06,Vt?1-Qt:1,Vt?1-ye:1)}}}});let k=new an;k.setAttribute("position",new Me(new Float32Array(v),3)),k.setAttribute("aL",new Me(new Float32Array(b),1)),P(k,L(od,ld,C),5,ia);let z=new an;z.setAttribute("position",new Me(new Float32Array(A),3)),z.setAttribute("aF",new Me(new Float32Array(S),4)),z.setIndex(F),P(z,L(cd,hd,{...C,side:gn}),6)}let gt=Ot(),Ct=e?1300:3600,Dt=We(gt,"iS",Ct,4),ut=We(gt,"iQ",Ct,4);P(gt,L(ud,fd,C),8),gt.instanceCount=0;let ft=Ot(),Nt=320,V=We(ft,"iS",Nt,4);P(ft,L(dd,pd,C),4.5),ft.instanceCount=0;let pt=0,lt=(v,b,A,S)=>{pt<Nt&&V.array.set([v,b,A,S],4*pt++)},Pt=Ot(),Tt=260,Lt=We(Pt,"iS",Tt,4);P(Pt,L(md,gd,{...C,depthTest:!1}),7),Pt.instanceCount=0;let $t=u.trees,ue=$t.length/4;for(let[v,b]of["tree1","tree2","pine"].entries()){let A=[];for(let S=0;S<ue;S++)$t[4*S+3]===v&&(!e||S%2===0)&&A.push(S);ln(("woods"+v in te,b),A.length+1500),te["w"+v]={m:b,L:A}}let wt=ln("cloud",Jl.length);Jl.forEach((v,b)=>q(wt,v[0],v[1],e?17:18,v[2]/4,xt(b,3)*.5-.25,-9,0,At,At,13,xt(b,1))),Fe(wt);let jt=v=>{let b=new bn(v,v,{format:vi,type:un,minFilter:sn,magFilter:sn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return b.depthTexture=new mi(v,v,Ms),b.depthTexture.compareFunction=_a,b.depthTexture.minFilter=b.depthTexture.magFilter=Qe,b},ce=e?2048:4096,Bt=2048,Pe=jt(ce),en=jt(Bt);h.uMapF.value=Pe.depthTexture,h.uMapN.value=en.depthTexture;let Ln=new it,Ji=new it,oi=new it;function Pr(v,b,A,S,F,k){oi.copy(h.uSun.value),Ln.crossVectors(new it(0,0,1),oi).normalize(),Ji.crossVectors(oi,Ln);let z=new it(b,A,1),Q=S*(S>100?.86:.8),K=new De().set(Ln.x/S,Ln.y/S,Ln.z/S,-z.dot(Ln)/S,Ji.x/Q,Ji.y/Q,Ji.z/Q,-z.dot(Ji)/Q,-oi.x/F,-oi.y/F,-oi.z/F,z.dot(oi)/F,0,0,0,1);et.value.copy(K),k.copy(new De().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(K)),l.setRenderTarget(v),l.clear(),l.render(M,p),l.setRenderTarget(null)}let zn=null,Ir=-9,wn=2;Pr(en,0,0,40,60,h.uShN.value);function Lr(v){(wn>1||v)&&(Pr(Pe,-17,18,212,330,h.uShF.value),h.uShP.value.w=424/ce*1.4,Ir=h.uT.value);let b=Yt.d<190?{x:Yt.x,y:Yt.y,h:qe(Yt.d*.44,13,62)}:null;b?(v||wn||!zn||Math.hypot(b.x-zn.x,b.y-zn.y)>zn.h*.16||Math.abs(b.h/zn.h-1)>.22)&&(zn=b,Pr(en,zn.x,zn.y,zn.h,60,h.uShN.value),h.uShP.value.set(1/Bt,zn.h*2/Bt*1.6,.0011,h.uShP.value.w)):(h.uShP.value.y=0,zn=null),wn=0}let Nn=new Map,Qi=new Map,kn=[],Nr=[],Dr=[],he=null,yi=[],Ur=new Set,Ts=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/;function Ql(v,b=0,A=!1,S=null){let F=h.uT.value,k=Fh(u,v,e),z=new Set,Q=G=>{if(!b)return-9;let X=xt(G.length*31+G.charCodeAt(G.length-1)*7+G.charCodeAt(1)*13+G.charCodeAt(G.length>>1)*17,5),nt=v.pace&&Ts.exec(G);return F+.1+(nt&&nt[1]!=="ccs"?v.pace[+nt[2]]*(.15+.85*X):X)*b};for(let G of k.out){z.add(G.key);let X=Nn.get(G.key);if(X&&X.m===G.m&&Math.hypot(X.x-G.x,X.y-G.y)<.02){X.s=G.s,X.a=G.a,X.A=G.A,X.B=G.B,!A&&X.t1<0&&(X.t0=Q(G.key),b||(X.t1=0));continue}if(A&&Ts.test(G.key)&&!Ur.has(G.key)){X&&(X.t1=.001,kn.push(X)),Nn.set(G.key,{...G,t0:1e9,t1:-(b?F+2:2)});continue}let nt=Q(G.key);X&&(X.t1=b?nt:.001,kn.push(X)),Nn.set(G.key,{...G,t0:nt,t1:0})}if(A||(Ur=new Set(z)),S){for(let G of Fh(u,S,e).out)if(Ts.test(G.key)&&!z.has(G.key)){z.add(G.key);let X=Nn.get(G.key);if(X&&X.t1<0){X.x=G.x,X.y=G.y,X.z=G.z,X.s=G.s;continue}X&&(X.t1=.001,kn.push(X)),Nn.set(G.key,{...G,t0:1e9,t1:-(b?F+2:2)})}}for(let[G,X]of Nn)z.has(G)||(b&&(X.t1<0&&(X.t0=-9),X.t1=X.t1<0||A?F+.02:Q(G),kn.push(X)),Nn.delete(G));$e=A||b||S?_n():[],kn=b?kn.filter(G=>G.t1>F-1):[];let K=new Set;for(let G of k.plots){K.add(G.key);let X=Qi.get(G.key);X?Object.assign(X,G):Qi.set(G.key,{...G,t0:b?Q(G.key)*1-.1:-9})}for(let G of Qi.keys())K.has(G)||Qi.delete(G);he=v,Nr=k.smoke,Dr=k.glow,v.areas.forEach((G,X)=>{h.uLight.value[X]=G.light;let nt=u.towns[X],dt=Math.max(2,Math.round(nt.b.length*[.28,.42,.56,.7,.86,.95,1][G.age])),ct=0;for(let It=0;It<Math.min(dt,nt.b.length);It++)ct=Math.max(ct,Math.hypot(nt.b[It][0]-nt.c[0],nt.b[It][1]-nt.c[1])/100);h.uTown.value[X].z=ct+1.5,h.uTown.value[X].w=qe((G.age-1)/3,0,.8)}),h.uLight.value[13]=.7,u.ways.forEach((G,X)=>{let nt=v.areas[G.a],dt=v.areas[G.b];h.uWay.value[X].set(nt.rail&&dt.rail?1:0,nt.cars&&dt.cars?2:1,0,1)});for(let G=0;G<32;G++)h.uLink.value[G]=v.links[G]?1:0,h.uFlow.value[G]=v.flows[G]||0;Ra(),at(),wn=2,Ie()}let ji=0;function Ra(){let v={};for(let S of Nn.values())(v[S.m]=v[S.m]||[]).push(S);for(let S of kn)(v[S.m]=v[S.m]||[]).push(S);bt.forEach(([S,F,k,z,Q])=>{he.links[S]&&(v[he.t<8?"pole":"pylon"]=v[he.t<8?"pole":"pylon"]||[]).push({x:F,y:k,z,s:he.t<8?1.5:1,a:Q,t0:-9,t1:0,A:At,B:At,t:13,seed:.5})}),["w0","w1","w2"].forEach(S=>{let{m:F,L:k}=te[S];v[F]=v[F]||[]});for(let S in v){let F=te[S],k=v[S],z=S==="tree1"?te.w0.L:S==="tree2"?te.w1.L:S==="pine"?te.w2.L:null,Q=k.length+(z?z.length:0);if((!F||F.cap<Q)&&(F&&F.g&&He(F),F=ln(S,Math.ceil(Q*1.5)+8)),F.c=0,z)for(let K of z)q(F,$t[4*K]/100,$t[4*K+1]/100,$t[4*K+2]/100-.03,1.25+.75*xt(K,2),0,-9,0,At,At,13,xt(K,3));for(let K of k)q(F,K.x,K.y,K.z,K.s,K.a,K.t0,K.t1,K.A,K.B,K.t,K.seed),ji=Math.max(ji,K.t0<1e8?K.t0+1.2:-K.t1,K.t1+.6);Fe(F)}for(let S in te){let F=te[S];F.g&&!v[S]&&S!=="cloud"&&!F.dyn&&(F.c=0,Fe(F))}let b=0;for(let S of Qi.values()){if(b>=ie)break;B.array.set([S.x-S.s*0,S.y,S.z,S.s],b*4),T.array.set([Math.cos(S.a),Math.sin(S.a),S.t0,0],b*4),st.array.set([S.age,S.zone,S.seed*255,S.t],b*4),b++}Jt.instanceCount=b,B.needsUpdate=T.needsUpdate=st.needsUpdate=!0,b=0;let A=e?8:12;for(let S of Nr){let F=S.m?n.models[S.m].smoke||(S.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,S.r]];for(let k of F){let z=Math.cos(S.a||0),Q=Math.sin(S.a||0),K=S.s||1,G=S.x+(k[0]*z-k[1]*Q)*K,X=S.y+(k[0]*Q+k[1]*z)*K,nt=S.z+k[2]*K,dt=xt(b,9);for(let ct=0;ct<A&&b<Ct;ct++)Dt.array.set([G,X,nt,k[3]*K*1.7],b*4),ut.array.set([Math.min(1,S.p),S.d||0,ct/A,(S.i??13)+Math.min(.999,dt)],b*4),b++}}gt.instanceCount=b,Dt.needsUpdate=ut.needsUpdate=!0,b=0;for(let S of Dr){if(b>=Tt)break;Lt.array.set(S,b*4),b++}Pt.instanceCount=b,Lt.needsUpdate=!0}let ts=(v,b)=>{let A=[0];for(let S=1;S<v.length;S++)A.push(A[S-1]+Math.hypot(v[S][0]-v[S-1][0],v[S][1]-v[S-1][1])/100);return{Q:v,L:A,len:A[A.length-1],z:b}},E=u.lanes.map(v=>ts(v)),Y=u.port.map(v=>ts(v.p)),ot=u.ways.map(v=>ts(v.p,1)),tt=(v,b,A=0)=>{let S=v.L;b=qe(b,0,v.len-.001);let F=0,k=S.length-1;for(;k-F>1;){let dt=F+k>>1;S[dt]<=b?F=dt:k=dt}let z=v.Q[F],Q=v.Q[F+1],K=(b-S[F])/(S[F+1]-S[F]||1),G=Q[0]-z[0],X=Q[1]-z[1],nt=Math.hypot(G,X)||1;return[(z[0]+G*K)/100-X/nt*A,(z[1]+X*K)/100+G/nt*A,v.z?re(z[2],Q[2],K)/100+.05:0,Math.atan2(X,G),z[3]]};function at(){yi=[];let v=he.t,b=S=>Hl(v,xt(S*7+v,3),he.green);E.forEach((S,F)=>{let k=Math.max(1,Math.round(S.len/(v<3?95:v<10?75:58)));for(let z=0;z<k;z++)yi.push({m:b(F*31+z),p:S,s:S.len*(z+xt(F,z))/k,v:(xt(F,z+50)<.5?1:-1)*(v<3?.9:1.35),k:1.15,o:.9,sea:1})}),Y.forEach((S,F)=>{let k=u.towns[u.port[F].t].kai;yi.push({m:v>3&&(F%3===1||v>11&&(F%3===0||k.L<6))?"ferry":Hl(v,xt(F*7+v,5),he.green),p:S,s:S.len*xt(F,8)*xt(F,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:k.a/1e3}),F%2===0&&yi.push({m:v<8?"sailship":"fishing",p:S,s:S.len*xt(F,18),v:.7,k:v<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),ot.forEach((S,F)=>{let k=u.ways[F],z=he.areas[k.a],Q=he.areas[k.b];if(z.rail&&Q.rail){let X=z.rail===1||Q.rail===1,nt=S.len>60?2:1;for(let dt=0;dt<nt;dt++)yi.push({m:X?"loco":"etrain",p:S,s:S.len*(dt+xt(F,4))/nt,v:(dt?-1:1)*(X?2.1:3.4),k:1.35,back:1,train:X?4:2,rail:1})}let K=z.cars&&Q.cars,G=Math.round(S.len/(K?7.5:17)*(e?.6:1));for(let X=0;X<G;X++){let nt=xt(F,X+30)<.5?1:-1;yi.push({m:K?xt(F,X)<.25?"lorry":"car":"cart",p:S,s:S.len*xt(F,X+7),v:nt*(K?2.2+xt(F,X+9):.42),k:K?1.7:1.9,back:1,o:.78+(nt>0?-.12:.12),c:Uh[Math.floor(xt(F,X+2)*8)],road:1})}});let A={};for(let S of yi)A[S.m]=(A[S.m]||0)+(S.train&&S.m!=="etrain"?1:S.train||1),S.m==="loco"&&(A.wagon=(A.wagon||0)+S.train-1);for(let S in A)if(!te["$"+S]||te["$"+S].cap<A[S]){let F=te[S],k=te["$"+S];k&&He(k);let z=ln(S,A[S]+24,!0);z.dyn=!0,te["$"+S]=z,F?te[S]=F:delete te[S]}}let Ut=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],Ht=v=>(v.o||0)*(v.quay?qe((v.s-2)/6,0,1):1);function Ft(v){pt=0,fe&&fe.clear();for(let A in te)te[A].dyn&&(te[A].c=0);let b=Yt.d<150;for(let A of yi){let S=A.p.len,F=A.s0||0;if(A.rest>0?A.rest-=v:A.s+=A.v*v*(A.quay?qe(.16+A.s/5,0,1):1),A.back?(A.s>S&&(A.s=S,A.v=-Math.abs(A.v)),A.s<F&&(A.s=F,A.v=Math.abs(A.v),A.quay&&(A.rest=9+7*xt(A.p.Q.length,1)))):A.s=(A.s+S)%S,A.road&&!b)continue;let k=te["$"+A.m];if(!k)continue;let z=A.v<0?-1:1,Q=A.sea&&!A.back?qe(Math.min(A.s,S-A.s)/6,0,1):1,K=tt(A.p,A.s,Ht(A)*(A.road?1:z));if(!(K[4]&&A.road)){if(A.sea){let G=A.quay&&z>0&&A.s<4.2?-1:1,X=G*z,nt=tt(A.p,A.s+X*1.2>0?A.s+X*1.2:A.s+1.2,Ht(A)*z),dt=A.s+X*1.2>0?Math.atan2(nt[1]-K[1],nt[0]-K[0]):Math.atan2(K[1]-nt[1],K[0]-nt[0]);A.quay&&A.s<1.4&&A.yaw!==void 0&&(dt=Math.cos(A.yaw-A.lie)<0?A.lie+Math.PI:A.lie),A.yaw=zt(A.yaw??dt,dt,v*1.2),q(k,K[0],K[1],0,A.k*Q,A.yaw,-9,0,At,At,13,xt(k.c,1));continue}if(q(k,K[0],K[1],K[2],A.road?A.k*re(1.5,1,$i(34,110,Yt.d)):A.k,K[3]+(z<0?Math.PI:0),-9,0,A.c||At,At,13,.5),A.train){let G=te["$"+(A.m==="loco"?"wagon":"etrain")],X=A.m==="loco"?.6:1.2;for(let nt=1;nt<A.train;nt++){let dt=tt(A.p,A.s-z*nt*X*A.k,0);G&&q(G,dt[0],dt[1],dt[2],A.k,dt[3]+(z<0?Math.PI:0)+(A.m==="etrain"?Math.PI:0),-9,0,A.m==="loco"?Ut[nt%4]:At,At,13,.5)}}}}ep(v),cp(),hp(),fp(v),sp(v),fe&&fe.flush();for(let A in te)te[A].dyn&&Fe(te[A]);ft.instanceCount=pt,V.needsUpdate=!0}let zt=(v,b,A)=>{let S=(b-v+Math.PI*3)%(Math.PI*2)-Math.PI;return v+S*Math.min(1,A)},Kt=[],ae="",de=[],qt="",pe=1,$e=[],fe=null,Le=!1,dn=new Float32Array(13).fill(-9),Wt=()=>{Le||!t.figure||(Le=!0,t.figure("folk").then(v=>{fe=Od(v,{mesh:P,own:d,small:e}),Ie()}).catch(()=>{}))},Xe=(v,b)=>{let A="$"+v;if(te[A])return te[A];let S=te[v],F=ln(v,b,!0);return F.dyn=!0,te[A]=F,S?te[v]=S:delete te[v],F},Te=()=>qe(.6*Yt.d/40,.6,1.15);function jn(v,b,A,S,F,k,z,Q=1){if(!fe)return;let K=Gh(he?he.t:0),G=Math.cos(F),X=Math.sin(F),nt=.46*S;for(let dt=0;dt<3;dt++){let ct=dt?-.3*S:.18*S,It=dt?dt===1?-nt:nt:0,Mt=v+ct*G-It*X,St=b+ct*X+It*G;fe.add(K[dt],Mt,St,A,S*(dt===1?.96:1),F+(k===Yi?(dt-1)*.18:0),k,z+dt*1.9),Q&&lt(Mt,St,A,.24*S)}}function _n(){let v=[],b={};for(let[A,S]of Nn){if(!(S.t1<0)||S.m==="blades"||S.m==="vanes"||S.m==="sails"||S.m==="wheel")continue;let F=Ts.exec(A);if(!F||F[1]==="wo"&&!A.endsWith(".0")||F[1]==="ccs"||F[1][0]==="o"&&F[1]!=="oilst")continue;let k=F[1]+F[2];(b[k]=(b[k]||0)+1)>2||v.push({x:S.x,y:S.y,z:S.z,a:+F[2],k:A,tree:F[1]==="wo"||F[1]==="wet",n:v.length})}return v}let ze=null,Xn=-1,An=[],Se=(v,b,A)=>{if(!ze||ze.w!==v||!A)return A;if(b<ze.t1){let S=ze.q;return[S[0],S[1],S[2],Math.atan2(p.position.y-S[1],p.position.x-S[0]),1,0,b<ze.t0+1.5?ws:Yi]}return v.phase!==void 0&&!v.stay&&(v.phase-=ze.t1-ze.t0),ze=null,v.stay?A:Hh(v,b)||A};function pn(v,b){let A=null,S=1;if(Yt.d>70)return A;for(let F of An){let[,k,z,Q,K]=F,[G,X]=Cs.project(k,z,Q+K*.5),nt=K/2/(2*Math.tan(p.fov*Math.PI/360)/Ze*Math.hypot(p.position.x-k,p.position.y-z,p.position.z-Q)),dt=Math.max(Math.abs(v-G)/Math.max(15,nt*.7),Math.abs(b-X)/Math.max(20,nt*1.15));dt<S&&(S=dt,A=F)}return A}function Gn(v){let b=h.uT.value,[A,S,F,k]=v;return ze&&ze.w!==A&&!ze.w.stay&&ze.w.phase!==void 0&&(ze.w.phase-=Math.min(b,ze.t1)-ze.t0),ze={w:A,q:[S,F,k],h:v[4],t0:b,t1:b+7},Ie(),{a:Xn,m:A.m,ride:A.ride}}let _e=null;function cn(v,b=1){if(!(v>=0)){_e&&!_e.t1&&(_e.t1=h.uT.value),Ie();return}if(!he||_e&&_e.i===v&&!_e.t1)return;let A=Br(v,0),S=u.towns[v],F=S.b.slice(0,bs(S,he.areas[v])),k=Math.cos(S.a/1e3),z=Math.sin(S.a/1e3),Q=La(v).slice(0,4),K=[],G=[],X=[],nt=e?18:26,dt=(ct,It,Mt,St)=>ct.every(Et=>Math.hypot(Et[0]-It,Et[1]-Mt)>St);for(let ct=0,It=-3;It<=4.4;It+=.38)for(let Mt=-4.4;Mt<=4.4;Mt+=.38,ct++){let St=A[0]+Mt+.2*(xt(ct,51)-.5),Et=A[1]+It+.2*(xt(ct,52)-.5),Vt=Math.hypot(St-A[0],Et-A[1]);if(Vt<1.05||Vt>4.6||!_t(St,Et))continue;let Xt=Vt+(It<0?-1.1*It:0),Qt=!0;for(let ye of F){let Oe=St-ye[0]/100,be=Et-ye[1]/100;if(Math.max(Math.abs(Oe*k+be*z),Math.abs(be*k-Oe*z))<1.24){Qt=!1;break}Math.abs(Oe)<1.5&&be>0&&be<3.6&&(Xt+=(3.6-be)*.7)}Qt&&dt(Q,St,Et,.55)&&K.push([St,Et,Xt])}if(K.sort((ct,It)=>ct[2]-It[2]),b!==2)for(let[ct,It]of K){if(X.length>4)break;Math.hypot(ct-A[0],It-A[1])>1.5&&It>A[1]-.4&&dt(X,ct,It,1.35)&&X.push([ct,It,Ks(ct,It)])}for(let[ct,It]of K){if(G.length>=nt)break;if(!dt(G,ct,It,.5)||!dt(X,ct,It,.36))continue;let Mt=G.length,St=Math.atan2(It-A[1],ct-A[0]);G.push(Object.assign([ct,It],Vh(he.t,Mt+37*v,he.areas[v].age),{stay:!0,x:ct,y:It,z:Ks(ct,It)+.03,a:St+Math.PI,far:[ct+1.9*Math.cos(St),It+1.9*Math.sin(St)],act:b===2?Yi:[Ea,ws,Yi,Ea,ws][Mt%5],late:.9*xt(Mt,53)}))}_e={i:v,P:G,F:X,t0:h.uT.value},Ie()}function li(v,b,A){if(!_e)return;let S=_e,F=S.t1?qe((v-S.t1)/1.8,0,1):0;if(F>=1){_e=null;return}if(S.i!==A)return;for(let z of S.P){let Q=qe((v-S.t0-z.late)/1.7,0,1);if(Q<=0)continue;let K=ke?1:F?1-F:Q,G=K<1&&K>0,X=[re(z.far[0],z.x,K),re(z.far[1],z.y,K),z.z,z.a+(F?Math.PI:0),1,0,G?Ws:z.act];X=Se(z,v,X);let nt=b*1.06*z.k*qe(K*4,.2,1);An.push([z,X[0],X[1],X[2],nt]),fe.add(z.m,X[0],X[1],X[2],nt,X[3],X[6],X[6]===Ws?v*7+z.phase:X[6]===Ea?v*6+z.phase:v*4.4+z.phase,z.c,A),lt(X[0],X[1],X[2],.24*nt)}let k=b*1.12;S.F.forEach((z,Q)=>{let K=(ke?1:qe((v-S.t0-.12*Q)/.5,0,1))*(1-F);K>0&&q(Xe("dannebrog",10),z[0],z[1],z[2]-(1-K)*2.8*k,k,.22*Math.sin(v*1.7+Q*1.3)+.1*Math.sin(v*4.1+Q),-9,0,At,At,13,.5)})}let qs=v=>{let b="st$"+v;if(te[b])return te[b];let A=te[v],S=ln(v,v==="puff"?140:60,!0);return S.dyn=!0,te[b]=S,A?te[v]=A:delete te[v],S};function tp(v,b,A,S){let F=_e&&_e.i===S&&!_e.t1;if(pe=ke?F?0:1:pe+((F?0:1)-pe)*(1-Math.exp(-v*2.6)),!de.length)return;Yd(de,v,An.filter(z=>z[5]===Ws),z=>!!ze&&ze.w===z.who&&b<ze.t1);let k=(1-$i(78,116,Yt.d))*pe;if(!(k<.02))for(let z of de){let[Q,K,G]=z.p,X=z.z+.045,nt=Math.cos(G),dt=Math.sin(G),ct=k*(ke?1:z.big),It=z.who||(z.who=Object.assign(Vh(he.t,z.id,he.areas[S].age),{stay:!0,ride:z.k==="bikeb"?"bike":z.k})),Mt=A*It.k*ct;if(z.k.includes("bike")){let Et=z.k==="boxbike",Vt=Et?.165:.09;Mt=A*(.95+.1*(It.phase/9))*ct,q(qs(z.k),Q,K,X,Mt,G,-9,0,z.c,At,S,.5),fe.add(It.m,Q-nt*Vt*Mt,K-dt*Vt*Mt,X,Mt,G,Oh,z.way*3.1/Mt,It.c,S),lt(Q,K,X-.02,-.27*Mt),An.push([It,Q,K,X+.1,Mt,Oh]),Et&&fe.add(z.id%2?"girl0":"boy3",Q+nt*.27*Mt,K+dt*.27*Mt,X+.13*Mt,Mt*.6,G,Yl,0,z.c,S);continue}let St=z.size*ct;q(qs(z.k),Q,K,X,St,G,-9,0,z.c,At,S,.5);for(let Et of z.len>.8?[-.27,.27]:[0])lt(Q+nt*Et*z.len,K+dt*Et*z.len,X-.02,-(z.len>.8?.3:.32)*ct);if(z.k==="cart"&&(fe.add(It.m,Q-nt*.062*St,K-dt*.062*St,X+.093*St,Mt*.96,G,Yl,0,It.c,S),An.push([It,Q-nt*.062*St,K-dt*.062*St,X+.06*St,Mt,Yl])),z.smoke&&Yt.d<72)for(let Et=0;Et<4;Et++){let Vt=((ke?.2:b*.8)+Et/4+z.id*.37)%1,Xt=z.len*.5+.015+Vt*(.06+.2*z.now),Qt=(z.k==="lorry"||z.k==="bus"?.4:.56)+.26*Vt;q(qs("puff"),Q-nt*Xt+.02*Math.sin(Vt*9+z.id),K-dt*Xt+.02*Math.cos(Vt*8+z.id),X+.05+.17*Vt,(.024+.04*Vt)*Math.min(1,(1-Vt)*2.4)*ct,0,-9,0,[Qt,Qt*.985,Qt*.96],At,S,.5)}}}function ep(v){if(An.length=0,Xn=-1,Yt.d>150||(Wt(),!fe))return;let b=h.uT.value,A=-1,S=1e9;u.towns.forEach((G,X)=>{let nt=Math.hypot(Yt.x-G.c[0]/100,Yt.y-G.c[1]/100)/(G.R/100);nt<S&&(S=nt,A=X)});let F=he.areas[A],k=S<2.2?[A,F.age,he.t,bs(u.towns[A],F),F.k.coal?1:0].join():"";k!==ae&&(ae=k,Kt=k?[...Vd(u.towns[A],F,A,e,he.t,_t,kt),...Id(u.towns[A],F,A,he.t,xt,e)]:[]);{let G=k?bs(u.towns[A],F):0,X=k?[A,G,he.t,F.ride||0].join():"";X!==qt&&(qt=X,de=X?Xd(Wd(u.towns[A],G,_t),A,he.t,F.ride||0,e):[])}let z=Te();if(Kt.length){let G=b<dn[A];Xn=A;for(let X of Kt){let nt=Se(X,b,Hh(X,b));if(!nt)continue;let dt=z*X.k*qe(nt[4],.2,1);An.push([X,nt[0],nt[1],nt[2],dt,nt[6]]),fe.add(X.m,nt[0],nt[1],nt[2],dt,nt[3],G?Ea:nt[6],G?b*7+X.phase:nt[6]===Ws?nt[5]*9.6/z:b*(nt[6]===ws?5:4)+X.phase,X.c,A),lt(nt[0],nt[1],nt[2],.24*dt)}}Xn=A,tp(v,b,z,A),li(b,z,A);let Q=Or&&Or.filter(G=>G.site&&G.state==="work"),K=0;for(let G of $e){if(K>8)break;let X=Nn.get(G.k);if(!X||X.t0<b||Q&&!Q.some(ct=>G.k.startsWith(ct.site))||Math.hypot(G.x-Yt.x,G.y-Yt.y)>Yt.d*.5)continue;K++;let nt=xt(G.n,3)*6.28;G.tree||q(Xe("crane",24),G.x+1.25*Math.cos(nt),G.y+1.25*Math.sin(nt),G.z,1.15,b*.22+nt,-9,0,At,At,13,.5);let dt=Gh(he.t);for(let ct=0;ct<5;ct++){let It=nt+.9+ct*1.13+.1*Math.sin(b*.3+ct*2.1),Mt=1.05+.28*xt(G.n*7+ct,4),St=G.x+Mt*Math.cos(It),Et=G.y+Mt*Math.sin(It);fe.add(dt[(G.n+ct)%3],St,Et,G.z+.02,z*1.05,It+Math.PI+.25*(xt(ct,G.n)-.5),G.tree||ct%3===2?Ud:ql,b*(4.6+xt(ct,5))+ct*2.2),lt(St,Et,G.z+.02,.25*z)}}}let np={flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},mn=null;function ip(v,b){if(v==="crew")return Wt(),mn={P:[],crew:!0,big:1.18,w:1,x:Yt.x,y:Yt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},Ie(),!0;let A=(v==="wind"?b>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:np[v]||[[v]]).map(([z,Q=0,K=0,G=0,X=1])=>({m:z,x:Q,y:K,z:G,s:X}));if(A.some(z=>!n.models[z.m]))return mn=null,!1;let S=0,F=0;for(let z of A){let[Q,K]=kh(n,s,z.m);S=Math.max(S,z.z+Q*z.s),F=Math.max(F,Math.hypot(z.x,z.y)+K*z.s)}let k=new Map;for(let z of A)k.set(z.m,(k.get(z.m)||0)+1);for(let[z,Q]of k)if(!te["h$"+z]){let K=te[z],G=ln(z,Q+4,!0);G.dyn=!0,te["h$"+z]=G,K?te[z]=K:delete te[z]}return mn={P:A,big:Math.max(S,F*1.25),w:S>F*3?1.45:1,x:Yt.x,y:Yt.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},Ie(),!0}function sp(v){let b=mn;if(!b)return;let A=h.uT.value,S=ke?1:1-Math.exp(-v*26);b.k+=((b.on?1:0)-b.k)*(ke?1:1-Math.exp(-v*15)),b.on&&(b.x=re(b.x,b.gx,S),b.y=re(b.y,b.gy,S));let F=.48*Math.hypot(p.position.x-b.x,p.position.y-b.y,p.position.z)/Ze,k=b.yaw+(ke?0:.22*Math.sin(A*1.4)),z=(e?64:78)*b.w*F/b.big*Math.max(.001,b.k),Q=b.x,K=b.y,G=.7+z*b.big*(ke?.12:.12+.03*Math.sin(A*5)),X=F*(e?17:21)*b.k;if(b.to){b.p=Math.min(1,(b.p||0)+(ke?1:v*3.2));let ct=b.p*b.p*(3-2*b.p);if(Q=re(Q,b.to.x,ct),K=re(K,b.to.y,ct),G=re(G,b.to.z,b.p*b.p),z=re(z,b.to.s,ct),X*=1-ct,b.p>=1){mn=null;return}}else if(!b.on&&b.k<.02&&b.end){mn=null;return}let nt=Math.cos(k),dt=Math.sin(k);for(let ct of b.P){let It=te["h$"+ct.m];It&&It.c<It.cap&&q(It,Q+(ct.x*nt-ct.y*dt)*z,K+(ct.x*dt+ct.y*nt)*z,G+ct.z*z,z*ct.s,k,-9,0,At,At,13,.5)}b.crew&&jn(Q,K,G,z*1.05,k,ws,A*5,0),X>.05&&q(Xe("ring",2),Q,K,.95,X,0,-9,0,At,At,13,.5),lt(Q,K,.7,z*b.big*.34)}let jl=null,Ca=0,Fr="",tc=["",null],Pa=null,Or=null,$h=v=>Array.from(v,b=>b?1:0).join("");function Zh(v){let b=$h(v);return tc[0]!==b&&(j(),jl=jl||Qd(W,N,U,s["nb.P"],s["nb.I"]),tc=[b,jl(v)]),tc[1]}function rp(v,b){if(!v){Ca=0,Fr="",b&&(h.uReal.value=0),Ie();return}let A=$h(v);if(A===Fr)return;let S=Zh(v),F=!Fr||b;h.uRealG.value=[...Fr].some((k,z)=>k==="1"&&A[z]==="0")?1:0,Fr=A;for(let k=0;k<S.length;k++)rt[2*k]=F?S[k]:rt[2*k+1],rt[2*k+1]=S[k];Z.needsUpdate=!0,h.uRealK.value=F?1:0,Ca=1,b&&(h.uReal.value=1),Ie()}let Ys=v=>{let b=u.towns[v].c,A=Zl[v],S=h.uFar.value;return[b[0]/100+A[0]*S,b[1]/100+A[1]*S,1+A[2]*S]},Jh={},es=v=>Jh[v]=Jh[v]||kh(n,s,v),ec=[],Qh=v=>{if(ec[v]!==void 0)return ec[v];let b=u.towns[v],A=h.uTown.value[v].z-1.5,S=-1.2,F=-1;for(let k of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let z of[1]){let Q=0;for(let[K,G]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])kr(b.c[0]/100+(A*K+G)*Math.cos(k),b.c[1]/100+(A*K+G)*Math.sin(k))===v&&(Q+=z);Q>F&&(F=Q,S=k)}return ec[v]=S},jh=new Map,Ks=(v,b)=>{let A=Math.round(v*2)*2048+Math.round(b*2),S=jh.get(A);if(S===void 0){let F=s["dk.P"],k=v*32767/450,z=b*32767/450,Q=1e18,K=0;for(let G=0;G<F.length;G+=3){let X=(F[G]-k)**2+(F[G+1]-z)**2;X<Q&&(Q=X,K=G)}S=Q<(3*32767/450)**2?F[K+2]*8/32767:0,jh.set(A,S)}return S},nc=[],ic={},ap=[[1,.74,.24],[.72,.79,.9]],op=[.24,.15,.07],lp=v=>{if(ic[v]!==void 0)return ic[v];let b=u.towns[v],A=h.uTown.value[v].z-1.5,S=Qh(v),F=-2.5,k=-1;for(let z of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(z-S),Math.cos(z-S)))<.75)continue;let Q=0;for(let[K,G]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])kr(b.c[0]/100+Zl[v][0]+(A*K+G)*Math.cos(z),b.c[1]/100+Zl[v][1]+(A*K+G)*Math.sin(z))===v&&Q++;Q>k&&(k=Q,F=z)}return ic[v]=F};function cp(){if(!nc.length)return;let v=h.uT.value,b={},A=2*Math.tan(p.fov*Math.PI/360)/Ze,S=p.matrixWorld.elements,F=(e?1:1.4)*qe(h.uFar.value*1.6-.4,0,1);for(let k of nc){let z=$d[k.k];if(!z)continue;let Q=b[k.a]=(b[k.a]??-1)+1,K=lp(k.a),G=Ys(k.a),X=(h.uTown.value[k.a].z-1.5)*G[2],nt=Math.hypot(p.position.x-G[0],p.position.y-G[1],p.position.z),dt=Math.max(1.05,(e?31:47)*A*nt/1.76),ct=X*1.06+.9*dt+.7*(1-h.uFar.value),It=G[0]+ct*Math.cos(K)-Q*1.45*dt*Math.sin(K),Mt=G[1]+ct*Math.sin(K)+Q*1.45*dt*Math.cos(K),St=0,Et=0;for(let[be,nn=0,Be=0,Ge=0]of z){let je=es(be);St=Math.max(St,Ge+je[0]),Et=Math.max(Et,Math.hypot(nn,Be)+je[1])}let Vt=Ks(It,Mt),Xt=Math.min(1.45/St,.86/Et),Qt=re(.55,.16,h.uFar.value)+(ke?0:.3*Math.sin(v*.55+k.a)),ye=Math.cos(Qt),Oe=Math.sin(Qt);lt(It,Mt,Vt,.78*dt),q(Xe("plinth",16),It,Mt,Vt,dt,0,-9,0,At,At,13,.5);for(let[be,nn=0,Be=0,Ge=0]of z){let je=It+(nn*ye-Be*Oe)*Xt*dt,Mi=Mt+(nn*Oe+Be*ye)*Xt*dt,nr=Vt+(.31+Ge*Xt)*dt,su=Xt*dt/(In.has(be)?1+h.uFar.value:1);if(q(Xe(be,60),je,Mi,nr,su,Qt,-9,0,ap[k.first?0:1],At,77,.5),F>0)for(let Cp of[-1,1])for(let Pp of[-1,1]){let Ip=F*A*nt,Lp=.22*dt,hc=uc=>Ip*(Cp*S[uc]+Pp*S[4+uc])-Lp*S[8+uc];q(Xe(be,60),je+hc(0),Mi+hc(1),nr+hc(2),su,Qt,-9,0,op,At,205,.5)}}}}function hp(){if(!Or)return;Wt();let v=h.uT.value,b={},A=2*Math.tan(p.fov*Math.PI/360)/Ze;for(let S of Or){if(S.state==="go"&&S.a!==S.b){let St=(Pa=Pa||Yh(u,ts))(S.a,S.b),Et=qe(S.f,0,1)*St.len,Vt=St.L[St.L.length-1];for(let Ge of St.L){if(Et<=Ge.p.len){Vt=Ge;break}Et-=Ge.p.len}let Xt=tt(Vt.p,Vt.back?Vt.p.len-Et:Et,0),Qt=Vt.sea||Xt[4],ye=Qt?he.t<3?"sailship":"steamship":S.kind===2?"lorry":S.kind===1?"loco":"cart",Oe=A*Math.hypot(p.position.x-Xt[0],p.position.y-Xt[1],p.position.z),be=Math.max(Qt?1:S.kind===1?1.35:1.8,(Qt?e?26:32:S.kind===1?e?17:22:e?25:32)*Oe/(2*es(ye)[1]));Qt||lt(Xt[0],Xt[1],Xt[2],es(ye)[1]*be*.95);let nn=S.yaw=zt(S.yaw??Xt[3]+(Vt.back?Math.PI:0),Xt[3]+(Vt.back?Math.PI:0),.14);q(Xe(ye,40),Xt[0],Xt[1],Qt?0:Xt[2],be,nn,-9,0,ye==="lorry"?Uh[6]:At,At,13,.5);let Be=[Xt[0],Xt[1],(Qt?.55:.8)*es(ye)[0]*be+(Qt?0:Xt[2])];if(ye==="loco"){let Ge=tt(Vt.p,(Vt.back?Vt.p.len-Et:Et)-(Vt.back?-1:1)*.66*be,0);q(Xe("wagon",80),Ge[0],Ge[1],Ge[2],be,nn,-9,0,Ut[S.id%2],At,13,.5),Be=[Ge[0],Ge[1],Ge[2]+.8*es("wagon")[0]*be]}jn(Be[0],Be[1],Be[2],(e?16:20)*Oe,-1.45,Yi,v*4+S.id,0);continue}if(S.state==="work"&&S.site&&Yt.d<150&&$e.some(St=>St.k.startsWith(S.site)))continue;if(S.state==="work"&&!S.site&&Yt.d<150){let St=La(S.a),Et=b[S.a+"w"]=(b[S.a+"w"]??0)+1,Vt=St[Math.min(St.length-1,Et+1)];jn(Vt[0],Vt[1],Vt[2],Te()*1.05,2.2,ql,v*4.8+S.id*2);continue}let F=u.towns[S.a],k=b[S.a]=(b[S.a]??-1)+1,z=Qh(S.a)+Math.ceil(k/2)*.62*(k%2?-1:1),Q=h.uTown.value[S.a],K=Ys(S.a),G=(Q.z-1.5)*K[2]+.6+k*.4,X=K[0]+G*Math.cos(z),nt=K[1]+G*Math.sin(z),dt=Ks(X,nt),ct=A*Math.hypot(p.position.x-X,p.position.y-nt,p.position.z);if(S.state==="work"){let St=es("crane")[0],Et=Math.max(1.3,(e?32:42)*ct/St);lt(X,nt,dt,.34*Et),q(Xe("crane",40),X,nt,dt,Et,v*.45+S.id*2,-9,0,At,At,13,.5)}let It=Math.max(Te(),(S.state==="work"?e?27:34:e?22:28)*ct),Mt=S.state==="work"?.8*It:0;jn(X+Mt,nt-Mt*.4,dt,It,-1.45+(S.state==="work"?.9:0),S.state==="work"?ql:Yi,v*(S.state==="work"?4.8:4)+S.id*2)}}let Ia={};function La(v){let b=he&&he.areas[v],A=u.towns[v],S=b?bs(A,b):4,F=S+"";if(Ia[v]&&Ia[v].key===F)return Ia[v].l;let k=A.c,z=A.b.slice(0,S).map(nt=>[nt[0]/100,nt[1]/100]),Q=[],K=k[0]/100,G=k[1]/100;for(let nt=-7;nt<=5;nt+=.45)for(let dt=-7;dt<=7;dt+=.45){let ct=K+dt,It=G+nt,Mt=_t(ct,It)&&_t(ct-.5,It)&&_t(ct+.5,It)&&_t(ct,It-.4),St=Math.hypot(dt,nt*1.15);if(Mt){for(let[Et,Vt]of z){let Xt=Math.abs(ct-Et),Qt=It-Vt;if(Math.max(Xt,Math.abs(Qt))<1.62){Mt=!1;break}Xt<1.7&&Qt>0&&Qt<4.6&&(St+=(4.6-Qt)*1.1)}Mt&&Q.push([St,ct,It])}}Q.sort((nt,dt)=>nt[0]-dt[0]);let X=[];for(let[,nt,dt]of Q)if(X.every(ct=>Math.hypot(ct[0]-nt,ct[1]-dt)>1.15)&&X.push([nt,dt,Ks(nt,dt)+.03]),X.length>5)break;return X.length||X.push([K,G,k[2]/100]),Ia[v]={key:F,l:X},X}let Br=(v,b)=>{let A=La(v);return A[Math.min(A.length-1,b)]},$s=new Map,Na=[],up=(v,b,A)=>{let S=(Pa=Pa||Yh(u,ts))(v,b),F=qe(A,0,1)*S.len,k=S.L[S.L.length-1];for(let Q of S.L){if(F<=Q.p.len){k=Q;break}F-=Q.p.len}let z=tt(k.p,k.back?k.p.len-F:F,0);return{q:z,yaw:z[3]+(k.back?Math.PI:0),wet:k.sea||z[4]}};function fp(v){if(!Na.length)return;let b=h.uT.value,A=2*Math.tan(p.fov*Math.PI/360)/Ze,S=h.uFar.value;for(let F of Na){let k=$s.get(F.id);(!k||k.P!==F.P)&&(k&&k.gone(),k=Bd(F.P,{mesh:P,own:d,scene:f}),k.ready(),$s.set(F.id,k));let z=(e?58:80)*(F.big||1),Q,K,G,X,nt,dt=!1,ct=!1,It=(Mt,St,Et)=>Math.max(1.22,z*re(1,1.15,S)*A*Math.hypot(p.position.x-Mt,p.position.y-St,p.position.z-Et));if(F.b!==void 0&&F.b!==F.a){let Mt=up(F.a,F.b,F.f);[Q,K,G]=Mt.q,dt=!!Mt.wet,X=Mt.yaw,ct=!0,nt=It(Q,K,G);let St=Br(F.a,F.k||0),Et=Br(F.b,F.k||0),Vt=qe(F.f*14,0,1),Xt=qe((1-F.f)*14,0,1);if(Vt<1&&(Q=re(St[0],Q,Vt),K=re(St[1],K,Vt),G=re(St[2],G,Vt)),Xt<1&&(Q=re(Et[0],Q,Xt),K=re(Et[1],K,Xt),G=re(Et[2],G,Xt)),dt){let Qt=he.t<3?"sailship":he.t<10?"steamship":"ferry",ye=Math.max(1.2,nt*.95/es(Qt)[0]);q(Xe(Qt,40),Q,K,0,ye,X,-9,0,At,At,13,.5),G=.42*es(Qt)[0]*ye}}else{let Mt=Br(F.a,F.k||0),St=[-2.15,-2.75,-1.55,2.7][F.k||0],Et=Ys(F.a),Vt=(h.uTown.value[F.a].z-1.5)*Et[2];nt=It(Mt[0],Mt[1],Mt[2]);let Xt=Et[0]+(Vt+.35*nt)*Math.cos(St),Qt=Et[1]+(Vt+.35*nt)*Math.sin(St);Q=re(Mt[0],Xt,S),K=re(Mt[1],Qt,S),G=re(Mt[2],Ks(Xt,Qt),S),X=Math.atan2(p.position.y-K,p.position.x-Q)+(F.turn||0)}if(k.yaw=k.yaw===void 0||ke?X:zt(k.yaw,X,v*(ct?4:6)),F.P.walk=ct&&!dt?7.5:0,F.P.run(v,ke),F.light&&F.light(F.a),k.at=[Q,K,G,nt],k.show(Q,K,G,nt,k.yaw,F.a,ke),dt||lt(Q,K,G,.3*nt),F.ring){let Mt=.42*nt;q(Xe("ring",6),Q,K,G+.03,Mt*(1+.05*Math.sin(b*3)),0,-9,0,At,At,13,.5)}}}function dp(v){Na=v||[];let b=new Set(Na.map(A=>A.id));for(let[A,S]of $s)b.has(A)||(S.gone(),$s.delete(A));Ie()}function tu(v,b){let A=null,S=1;for(let[F,k]of $s){if(!k.at)continue;let[z,Q,K,G]=k.at,[X,nt]=Cs.project(z,Q,K+G*.5),dt=G/2/(2*Math.tan(p.fov*Math.PI/360)/Ze*Math.hypot(p.position.x-z,p.position.y-Q,p.position.z-K)),ct=Math.max(Math.abs(v-X)/Math.max(18,dt*.62),Math.abs(b-nt)/Math.max(24,dt*1.1));ct<S&&(S=ct,A=F)}return A}let zr=-1,Zs=0,sc=0;function pp(v){let b=new Float32Array(R*w),A=[-190,-172,200,205];for(let F of u.areas[v])for(let k=0;k<w;k++){let z=A[3]-(k+.5)/w*377,Q=[];for(let K=0,G=F.length/2,X=G-1;K<G;X=K++){let nt=F[2*X+1]/10,dt=F[2*K+1]/10;nt>z!=dt>z&&Q.push((F[2*X]+(F[2*K]-F[2*X])*(z-nt)/(dt-nt))/10)}Q.sort((K,G)=>K-G);for(let K=0;K+1<Q.length;K+=2){let G=(Q[K]+190)/390*R,X=(Q[K+1]+190)/390*R;for(let nt=Math.max(0,Math.floor(G));nt<=Math.min(R-1,Math.floor(X));nt++)b[k*R+nt]=Math.max(b[k*R+nt],Math.min(nt+1,X)-Math.max(nt,G))}}let S=new Float32Array(R*w);for(let F=0;F<2;F++){for(let k=0;k<w;k++)for(let z=0;z<R;z++){let Q=k*R+z;S[Q]=(b[k*R+Math.max(0,z-1)]+b[Q]*2+b[k*R+Math.min(R-1,z+1)])/4}for(let k=0;k<w;k++)for(let z=0;z<R;z++){let Q=k*R+z;b[Q]=(S[Math.max(0,k-1)*R+z]+S[Q]*2+S[Math.min(w-1,k+1)*R+z])/4}}for(let F=0;F<b.length;F++)O[F]=b[F]*255;D.needsUpdate=!0}let kr=(v,b)=>{v*=10,b*=10;for(let A=0;A<13;A++)for(let S of u.areas[A]){let F=!1;for(let k=0,z=S.length/2,Q=z-1;k<z;Q=k++)S[2*k+1]>b!=S[2*Q+1]>b&&v<(S[2*Q]-S[2*k])*(b-S[2*k+1])/(S[2*Q+1]-S[2*k+1])+S[2*k]&&(F=!F);if(F)return A}return-1};function mp(v,b,A,S=9){let F=kr(v,b);if(F>=0&&(!A||A[F]))return F;let k=-1,z=S*10;v*=10,b*=10;for(let Q=0;Q<13;Q++)if(!(A&&!A[Q])){for(let K of u.areas[Q])for(let G=0;G<K.length;G+=4){let X=Math.hypot(K[G]-v,K[G+1]-b);X<z&&(z=X,k=Q)}for(let K of u.towns[Q].s.O){let G=Math.hypot(K[0]/10-v,K[1]/10-b)*.8;G<z&&(z=G,k=Q)}}return k>=0?k:F}let Vn=2,Ze=2,Ke={l:0,r:0,t:0,b:0},Js=[0,0],gp=[...u.areas.flatMap(v=>v.flatMap(b=>{let A=[];for(let S=0;S<b.length;S+=16)A.push([b[S]/10,b[S+1]/10]);return A})),[h.uFrame.value.x,h.uFrame.value.y],[h.uFrame.value.x,h.uFrame.value.w],[h.uFrame.value.z,h.uFrame.value.y],[h.uFrame.value.z,h.uFrame.value.w]],eu="",rc=null;function ac(){let v=[Vn,Ze,Ke.l,Ke.r,Ke.t,Ke.b].join();if(v===eu)return{...rc};let b=Math.max(120,Vn-Ke.l-Ke.r)*.965,A=Math.max(120,Ze-Ke.t-Ke.b)*.955,S=53,F=Ze/(2*Math.tan(p.fov*Math.PI/360)),k=Math.sin(S*Math.PI/180),z=Math.cos(S*Math.PI/180),Q=-13,K=14,G=700;for(let X=0;X<14;X++){let nt=9,dt=-9,ct=9,It=-9;for(let[Mt,St]of gp){let Et=G+z*(St-K),Vt=(Mt-Q)/Et,Xt=k*(St-K)/Et;nt=Math.min(nt,Vt),dt=Math.max(dt,Vt),ct=Math.min(ct,Xt),It=Math.max(It,Xt)}Q+=(nt+dt)/2*G,K+=(ct+It)/2*G/k,G*=Math.max((dt-nt)*F/b,(It-ct)*F/A)}return eu=v,rc={x:Q,y:K,d:G,az:0,el:S},{...rc}}let Yt={x:-13,y:14,d:800,az:0,el:53},ee={...Yt},xp=null,Qs=v=>v<45?re(26,33,$i(22,45,v)):re(33,53,$i(45,330,v));function vp(v){let b=v.flatMap(X=>u.areas[X].flatMap(nt=>{let dt=[];for(let ct=0;ct<nt.length;ct+=16)dt.push([nt[ct]/10,nt[ct+1]/10]);return dt})),A=Math.max(120,Vn-Ke.l-Ke.r)*.94,S=Math.max(120,Ze-Ke.t-Ke.b)*.9,F=Ze/(2*Math.tan(p.fov*Math.PI/360)),k=0,z=0,Q=300,K=50;for(let[X,nt]of b)k+=X/b.length,z+=nt/b.length;for(let X=0;X<14;X++){K=Qs(Q);let nt=Math.sin(K*Math.PI/180),dt=Math.cos(K*Math.PI/180),ct=9,It=-9,Mt=9,St=-9;for(let[Et,Vt]of b){let Xt=Math.max(20,Q+dt*(Vt-z)),Qt=(Et-k)/Xt,ye=nt*(Vt-z)/Xt;ct=Math.min(ct,Qt),It=Math.max(It,Qt),Mt=Math.min(Mt,ye),St=Math.max(St,ye)}k+=(ct+It)/2*Q,z+=(Mt+St)/2*Q/nt,Q*=Math.max((It-ct)*F/A,(St-Mt)*F/S)}let G=ac();return Q>G.d*.96?G:{x:k,y:z,d:Math.max(60,Q),az:0,el:K}}let Da=0,Es=0,ns=!1,nu=v=>{ns=!1,Object.assign(ee,ac()),v&&Object.assign(Yt,ee),zr=-1,Zs=0,Ie()};function _p(v,b=1,A=!1,S){ns=!1;let F=u.towns[v],k=Math.max(120,Vn-Ke.l-Ke.r),z=Math.max(120,Ze-Ke.t-Ke.b),Q=Math.tan(p.fov*Math.PI/360),K=Math.max(F.R/100,7)+4,G=Math.max(2.15*K*Ze/(2*Q)/k,2*K*.62*Ze/(2*Q)/z)*b;Object.assign(ee,{x:F.c[0]/100,y:F.c[1]/100,d:G,az:0,el:Qs(G)-3},S),A&&Object.assign(Yt,ee),Ie()}function Ua(){let v=ac();ee.d=qe(ee.d,16,v.d*1.12);let b=1-qe(ee.d/v.d,0,1);ee.x=qe(ee.x,re(v.x,-185,b**.6),re(v.x,185,b**.6)),ee.y=qe(ee.y,re(v.y,-165,b**.6),re(v.y,195,b**.6))}function yp(){let v=Yt.az*Math.PI/180,b=Yt.el*Math.PI/180,A=Yt.x-Math.sin(v)*Math.cos(b)*Yt.d,S=Yt.y-Math.cos(v)*Math.cos(b)*Yt.d,F=Math.sin(b)*Yt.d+1;p.position.set(A,S,F),p.up.set(0,0,1),p.lookAt(Yt.x,Yt.y,1),p.near=Math.max(.5,Yt.d*.06),p.far=Yt.d*9+500,h.uNear.value=p.near,p.aspect=Vn/Ze,p.setViewOffset(Vn,Ze,Js[0],Js[1],Vn,Ze),p.updateProjectionMatrix(),p.updateMatrixWorld(),p.matrixWorldInverse.copy(p.matrixWorld).invert(),h.uVP.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),h.uEye.value.copy(p.position),h.uFog.value.set(Yt.d*1.25+20,Yt.d*4.2+260);let k=p.matrixWorld.elements;h.uRight.value.set(k[0],k[1],k[2]),h.uUp.value.set(k[4],k[5],k[6])}let Fa=new it;function is(v,b,A=.62){Fa.set(v/Vn*2-1,1-b/Ze*2,.5).unproject(p).sub(p.position);let S=(A-p.position.z)/Fa.z;return S>0?[p.position.x+Fa.x*S,p.position.y+Fa.y*S]:null}let ci=new Map,ss=0,Mp=null,Rs=!1,Oa=v=>{let b=i.getBoundingClientRect();return[v.clientX-b.left,v.clientY-b.top]},Sp=v=>{Rs&&(i.setPointerCapture?.(v.pointerId),ci.set(v.pointerId,Oa(v)),ss=0,Mp=null,xp=null,Es=0,i.classList.add("drag"))},bp=v=>{let b=Oa(v);if(!ci.has(v.pointerId)){if(v.pointerType==="mouse"&&t.onHover){let S=is(...b);t.onHover(S?kr(...S):-1,...b)}return}let A=ci.get(v.pointerId);if(ci.size===1){let S=b[0]-A[0],F=b[1]-A[1];if(ss+=Math.abs(S)+Math.abs(F),ss<5&&v.pointerType!=="mouse")return;if(v.buttons&2||v.shiftKey)ee.az=qe(ee.az+S*.25,-70,70),ee.el=qe(ee.el+F*.18,22,74),Yt.az=ee.az,Yt.el=ee.el;else{let k=is(...A),z=is(...b);k&&z&&(ee.x+=k[0]-z[0],ee.y+=k[1]-z[1],Ua(),Yt.x=ee.x,Yt.y=ee.y)}ci.set(v.pointerId,b)}else if(ci.size===2){let S=[...ci].find(([nt])=>nt!==v.pointerId)[1],F=Math.hypot(b[0]-S[0],b[1]-S[1]),k=Math.hypot(A[0]-S[0],A[1]-S[1])||1,z=Math.atan2(b[1]-S[1],b[0]-S[0]),Q=Math.atan2(A[1]-S[1],A[0]-S[0]);ss+=9;let K=[(b[0]+S[0])/2,(b[1]+S[1])/2],G=is(...K);oc(k/F,G,!0);let X=(z-Q)*180/Math.PI;X>180&&(X-=360),X<-180&&(X+=360),ee.az=qe(ee.az+X*.8,-70,70),Yt.az=ee.az,ci.set(v.pointerId,b)}ss>=5&&(ns=!0),Ie()};function oc(v,b,A){let S=ee.d;ee.d*=v,Ua();let F=1-ee.d/S;b&&F>0&&(ee.x+=(b[0]-ee.x)*F,ee.y+=(b[1]-ee.y)*F),Ua(),Math.abs(ee.az)<71&&(ee.el=Qs(ee.d)),A&&Object.assign(Yt,ee),ns=!0,Ie()}let wp=v=>{if(!ci.has(v.pointerId))return;let b=Oa(v);if(ci.delete(v.pointerId),i.classList.remove("drag"),ss<6&&Rs&&t.onHero){let A=tu(...b);if(A){t.onHero(A);return}}if(ss<6&&Rs&&t.onFolk){let A=pn(...b);if(A){t.onFolk(Gn(A));return}}if(ss<6&&Rs&&t.onPick){let A=is(...b);if(A){let S=-1,F=1e9;u.towns.forEach((k,z)=>{let Q=Ys(z),K=Math.hypot(A[0]-Q[0],A[1]-Q[1]-1)/(k.R/100);K<F&&(F=K,S=z)}),t.onPick(F<1.15?S:kr(...A),...b)}}},Ap=v=>{Rs&&(v.preventDefault(),oc(Math.exp(qe(v.deltaY,-120,120)*(v.ctrlKey?.006:.0016)),is(...Oa(v))))};i.addEventListener("pointerdown",Sp),i.addEventListener("pointermove",bp),i.addEventListener("pointerup",wp),i.addEventListener("pointercancel",v=>{ci.delete(v.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>t.onHover&&t.onHover(-1)),i.addEventListener("wheel",Ap,{passive:!1}),i.addEventListener("contextmenu",v=>Rs&&v.preventDefault());let hi=1,Ba=0,rs=0,js=0,lc=0,za=!0,ke=!!t.still,as=t.night?1:0,tr=as,er=null,ka=!1,Ga=(v,b,A,S)=>S.set(re(v[0],b[0],A),re(v[1],b[1],A),re(v[2],b[2],A));function Tp(){let v=as;if(er){let b=(h.uT.value-er.t)/er.d;if(b>=1)er=null;else{let A=$i(.18,.42,b)*(1-$i(.66,.92,b));v=as<.5?A*.92:1-A}}if(h.uMix.value=v,Ga(Zi.sunC,$l.sunC,$i(0,.8,v),h.uSunC.value),Ga(Zi.sky,$l.sky,v,h.uSkyC.value),Ga(Zi.gnd,$l.gnd,v,h.uGndC.value),Ga(Zi.haze,$l.haze,v,h.uHaze.value),v>.02&&v<.98){let b=Math.sin(v*Math.PI);h.uSunC.value.multiply(new it(1+.1*b,1-.18*b,1-.42*b)),h.uHaze.value.multiply(new it(1+.3*b,1-.02*b,1-.18*b))}}function iu(v){Es&&(Da+=(Es-Da)*(1-Math.exp(-v*2.2)),Math.abs(Math.log(ee.d/Yt.d))<.012&&Math.hypot(ee.x-Yt.x,ee.y-Yt.y)<Yt.d*.01&&(Es=0)),h.uT.value+=v;let b=h.uT.value,A=1-Math.exp(-v*(Es?Da:4.2));ke&&(Object.assign(Yt,ee),as=tr);let S=Es?.42*Math.hypot(ee.x-Yt.x,ee.y-Yt.y):0;Yt.d*=Math.exp(Math.log((ee.d+S)/Yt.d)*A),Yt.x=re(Yt.x,ee.x,A),Yt.y=re(Yt.y,ee.y,A),Yt.az=re(Yt.az,ee.az,A),Yt.el=re(Yt.el,S>1?Qs(ee.d+S):ee.el,A);{let F=ke?1:A,k=(Ke.r-Ke.l)/2,z=(Ke.b-Ke.t)/2;Js=[re(Js[0],k,F),re(Js[1],z,F)]}if(as=Math.abs(tr-as)<.004?tr:re(as,tr,1-Math.exp(-v*3)),h.uSel.value=re(h.uSel.value,Zs,ke?1:1-Math.exp(-v*7)),h.uPaint.value=re(h.uPaint.value,sc,ke?1:1-Math.exp(-v*11)),h.uPaint.value<.004&&!sc&&(h.uPaint.value=0),h.uReal.value=re(h.uReal.value,Ca,ke?1:1-Math.exp(-v*2.4)),h.uReal.value<.004&&!Ca&&(h.uReal.value=0),h.uRealK.value=ke?1:Math.min(1,h.uRealK.value+v/1.7),Tp(),Jl.forEach((F,k)=>{let z=(F[0]+b*.42*(1+.2*k%3)+230)%470-230;wt.P.array[k*4]=z,h.uCloud.value[k].set(z,F[1],F[2]*1.05,h.uCl.value*(1-h.uMix.value*.6))}),wt.P.needsUpdate=!0,h.uFar.value=.95*$i(150,460,Yt.d),h.uCl.value=$i(170,420,Yt.d)*(he&&he.clouds===0?0:.93),wt.m.visible=h.uCl.value>.01,he&&Ft(ke?0:v),yp(),b<ji&&!ke)!wn&&(b*30|0)%4===0&&(wn=1),b-Ir>.35&&(wn=2);else if(ji&&b>=ji){ji=0,wn=2;let F=kn.length;kn=[],F&&Ra()}Lr(),l.render(f,p),t.onFrame&&t.onFrame(Cs)}function Li(v){if(Ba=0,ka||!za)return;let b=rs?Math.min(.05,(v-rs)/1e3):.016;if(rs&&!ke){let A=v-rs;if(A>27?js++:A<20&&lc++,js+lc>=50){let S=Math.min(devicePixelRatio||1,2);js>24&&hi>.8?(hi=Math.max(.8,hi*.84),l.setPixelRatio(hi),l.setSize(Vn,Ze,!1)):js>24&&A>90&&(Li.bad=(Li.bad||0)+1)>1?(ke=!0,er=null,t.onSlow&&t.onSlow()):js<3&&hi<S&&!Li.max&&(hi=Math.min(S,hi*1.12),l.setPixelRatio(hi),l.setSize(Vn,Ze,!1),Li.n=(Li.n||0)+1,Li.n>4&&(Li.max=1)),js=lc=0}}rs=v,iu(ke?0:b),ke||(Ba=requestAnimationFrame(Li))}function Ie(){!Ba&&za&&!ka&&!Ep&&(Ba=requestAnimationFrame(Li))}let Ep=!!t.manual,cc=()=>{let v=i.getBoundingClientRect();Vn=Math.max(2,Math.round(v.width)),Ze=Math.max(2,Math.round(v.height)),l.setPixelRatio(hi),l.setSize(Vn,Ze,!1),Ie()};hi=t.ratio||Math.min(devicePixelRatio||1,e?1.75:1.5),cc(),new ResizeObserver(()=>{cc(),Ua()}).observe(i),document.addEventListener("visibilitychange",()=>{za=!document.hidden,rs=0,za&&Ie()}),i.addEventListener("webglcontextlost",v=>{v.preventDefault(),ka=!0,t.onLost&&t.onLost()});let Ni=new it,Rp=()=>he?he.t>9?8:he.t>4?5:0:0,Cs={map:u,set:Ql,home:nu,visit:_p,zoom:oc,cur:Yt,goal:ee,info:()=>l.info.render,get strayed(){return ns},get ratio(){return hi},size:cc,pad(v,b){Ke={...Ke,...v},b&&(Js=[(Ke.r-Ke.l)/2,(Ke.b-Ke.t)/2]),Ie()},free(v){Rs=v,i.style.touchAction=v?"none":""},still(v){ke=v,rs=0,Ie()},stop(v){ka=v,rs=0,v||Ie()},night(v,b){tr=v?1:0,b&&(as=tr),Ie()},swing(v){er=v&&!ke?{t:h.uT.value,d:v}:null},select(v){v>=0?(v!==zr&&pp(v),Zs=1):Zs=0,zr=v,Ie()},clouds(v){h.uCl.value=v},paint(v){v&&(j(),h.uLev.value.set(v),h.uHov.value=-1),sc=v?1:0,Ie()},hover(v){h.uHov.value=v,Ie()},at(v,b,A,S){let F=is(v,b);return F?{a:mp(F[0],F[1],A,S),x:F[0],y:F[1]}:{a:-1}},hold:ip,holdAt(v,b){if(!mn)return;let A=is(v,b);mn.on=!!A,A&&(mn.gx=A[0],mn.gy=A[1],mn.new&&(mn.x=A[0],mn.y=A[1],mn.new=!1)),Ie()},letGo(v,b){if(!mn)return;if(mn.end=!0,v===void 0||v<0){mn.on=!1,Ie();return}let A=null;if(b){for(let[F,k]of Nn)if(F.startsWith(b)&&k.t1<0&&(A=k,!mn.first))break}let S=Ys(v);mn.to=A?{x:A.x,y:A.y,z:A.z,s:A.s}:{x:S[0],y:S[1],z:1,s:.4},Ie()},heroes:dp,heroAt(v){let b=$s.get(v);if(!b||!b.at)return null;let[A,S,F,k]=b.at,z=Cs.project(A,S,F),Q=Cs.project(A,S,F+k);return[Q[0],Q[1],z[1]-Q[1],A,S,F,k]},hit:tu,street(v,b=!1,A=0,S){ns=!1,A=A||qe(28*Ze/844,17,31);let F=Br(v,0);Object.assign(ee,{x:F[0],y:F[1]+1.4,d:A,az:0,el:Qs(A)+Rp()},S),b&&Object.assign(Yt,ee),zr=-1,Zs=0,Ie()},spots:La,glide(v){Da=0,Es=v},look(v,b,A,S){ns=!1,Object.assign(ee,{x:v,y:b,d:A,az:0,el:Qs(A)},S),Ie()},find(v){let b=null;for(let[A,S]of Nn)if(A.startsWith(v)&&S.m!=="blades"&&S.m!=="vanes"&&S.m!=="sails"&&S.m!=="wheel"&&(!b||S.t1<0)&&(b=S,S.t1<0))break;return b&&[b.x,b.y,b.z]},realm:rp,prepare:v=>{Zh(v)},crews(v){Or=v,v||Ie()},marks(v){nc=v||[],Ie()},frame(v,b){ns=!1,Object.assign(ee,vp(v)),b&&Object.assign(Yt,ee),zr=-1,Zs=0,Ie()},folkAt(){if(!ze||h.uT.value>ze.t1)return null;let v=ze.q;return Cs.project(v[0],v[1],v[2]+ze.h*1.12)},get near(){return An},askFolk:Gn,feast:cn,cheer(v,b=5){dn[v]=h.uT.value+b,Ie()},get folk(){return Kt.length},get crowd(){return fe},get works(){return $e.length},town(v,b){let A=Ys(v),S=he?he.areas[v].age:0;return b?Ni.set(A[0],A[1]-3.4-h.uFar.value*(h.uTown.value[v].z-1.5)*.9,.4):Ni.set(A[0],A[1]+2.2+h.uFar.value*(h.uTown.value[v].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][S]*(1+h.uFar.value)),Ni.project(p),[(Ni.x*.5+.5)*Vn,(.5-Ni.y*.5)*Ze,Ni.z<1]},project(v,b,A){return Ni.set(v,b,A).project(p),[(Ni.x*.5+.5)*Vn,(.5-Ni.y*.5)*Ze]},step(v,b=1){for(let A=0;A<b;A++)iu(v)},get puffs(){return gt.instanceCount},smS:Dt,smQ:ut,renderer:l,U:h};return nu(!0),Cs}export{bS as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
