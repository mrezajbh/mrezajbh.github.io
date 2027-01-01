var Ld=0,fu=1,Nd=2;var ea=1,Dd=2,eo=3,Fs=0,Xn=1,Sn=2,ar=0,no=1,du=2,pu=3,mu=4,nl=5;var cr=100,Fd=101,Ud=102,Od=103,kd=104,Bd=200,il=201,zd=202,Vd=203,gu=204,na=205,Gd=206,Hd=207,Wd=208,qd=209,Xd=210,Yd=211,Kd=212,$d=213,Zd=214,Sc=0,bc=1,wc=2,$r=3,Tc=4,Ac=5,Ec=6,Cc=7,vu=0,Jd=1,jd=2,Hi=0,xu=1,yu=2,_u=3,Mu=4,Su=5,bu=6,wu=7;var Tu=300,lr=301,io=302,sl=303,rl=304,Es=1e3,Oi=1001,Rc=1002,un=1003,Qd=1004;var ia=1005;var Ye=1006,ol=1007;var gi=1008;var hn=1009,Au=1010,Eu=1011,Us=1012,al=1013,Ei=1014,hi=1015,Ci=1016,cl=1017,ll=1018,hr=1020,Cu=35902,Ru=35899,Pu=1021,Iu=1022,In=1023,ns=1026,ss=1027,Yn=1028,hl=1029,Ri=1030,ul=1031;var fl=1033,sa=33776,ra=33777,oa=33778,aa=33779,dl=35840,pl=35841,ml=35842,gl=35843,vl=36196,xl=37492,yl=37496,_l=37488,Ml=37489,ca=37490,Sl=37491,bl=37808,wl=37809,Tl=37810,Al=37811,El=37812,Cl=37813,Rl=37814,Pl=37815,Il=37816,Ll=37817,Nl=37818,Dl=37819,Fl=37820,Ul=37821,Ol=36492,kl=36494,Bl=36495,zl=36283,Vl=36284,la=36285,Gl=36286;var ko=2300,Pc=2301,_c=2302,ou=2303,au=2400,cu=2401,lu=2402;var t0=3200;var Lu=0,e0=1,ui="",ii="srgb",rr="srgb-linear",Bo="linear",He="srgb";var Mc=7680;var n0=519,i0=512,s0=513,r0=514,ha=515,o0=516,a0=517,Nu=518,Du=519,Fu=35044,so=35048;var vi="300 es",pi=2e3,zo=2001;function sg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c0(){let i=Vo("canvas");return i.style.display="block",i}var od={},Zr=null;function Go(...i){let t="THREE."+i.shift();Zr?Zr("log",t,...i):console.log(t,...i)}function l0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=l0(i);let t="THREE."+i.shift();if(Zr)Zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=l0(i);let t="THREE."+i.shift();if(Zr)Zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oo(...i){let t=i.join(" ");t in od||(od[t]=!0,le(...i))}function h0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var u0={[Sc]:Sc,[wc]:Ec,[Tc]:Tc,[$r]:Ac,[bc]:bc,[Ec]:wc,[Cc]:Cc,[Ac]:$r},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kh=Math.PI/180,Ic=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function og(i,t){return(i%t+t)%t}function Bh(i,t,e){return(1-e)*i+e*t}function f0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(i,t){if(t.constructor===Float32Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function p0(i,t){if(t.constructor===Float32Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zu=class zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var xe=zu,Bi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,c){let l=n[s+0],h=n[s+1],p=n[s+2],y=n[s+3],g=r[o+0],d=r[o+1],x=r[o+2],f=r[o+3];if(y!==f||l!==g||h!==d||p!==x){let u=l*g+h*d+p*x+y*f;u<0&&(g=-g,d=-d,x=-x,f=-f,u=-u);let a=1-c;if(u<.9995){let m=Math.acos(u),_=Math.sin(m);a=Math.sin(a*m)/_,c=Math.sin(c*m)/_,l=l*a+g*c,h=h*a+d*c,p=p*a+x*c,y=y*a+f*c}else{l=l*a+g*c,h=h*a+d*c,p=p*a+x*c,y=y*a+f*c;let m=1/Math.sqrt(l*l+h*h+p*p+y*y);l*=m,h*=m,p*=m,y*=m}}t[e]=l,t[e+1]=h,t[e+2]=p,t[e+3]=y}static multiplyQuaternionsFlat(t,e,n,s,r,o){let c=n[s],l=n[s+1],h=n[s+2],p=n[s+3],y=r[o],g=r[o+1],d=r[o+2],x=r[o+3];return t[e]=c*x+p*y+l*d-h*g,t[e+1]=l*x+p*g+h*y-c*d,t[e+2]=h*x+p*d+c*g-l*y,t[e+3]=p*x-c*y-l*g-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,l=Math.sin,h=c(n/2),p=c(s/2),y=c(r/2),g=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=g*p*y+h*d*x,this._y=h*d*y-g*p*x,this._z=h*p*x+g*d*y,this._w=h*p*y-g*d*x;break;case"YXZ":this._x=g*p*y+h*d*x,this._y=h*d*y-g*p*x,this._z=h*p*x-g*d*y,this._w=h*p*y+g*d*x;break;case"ZXY":this._x=g*p*y-h*d*x,this._y=h*d*y+g*p*x,this._z=h*p*x+g*d*y,this._w=h*p*y-g*d*x;break;case"ZYX":this._x=g*p*y-h*d*x,this._y=h*d*y+g*p*x,this._z=h*p*x-g*d*y,this._w=h*p*y+g*d*x;break;case"YZX":this._x=g*p*y+h*d*x,this._y=h*d*y+g*p*x,this._z=h*p*x-g*d*y,this._w=h*p*y-g*d*x;break;case"XZY":this._x=g*p*y-h*d*x,this._y=h*d*y-g*p*x,this._z=h*p*x+g*d*y,this._w=h*p*y+g*d*x;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],c=e[5],l=e[9],h=e[2],p=e[6],y=e[10],g=n+c+y;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(p-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>c&&n>y){let d=2*Math.sqrt(1+n-c-y);this._w=(p-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(c>y){let d=2*Math.sqrt(1+c-n-y);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+p)/d}else{let d=2*Math.sqrt(1+y-n-c);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=e._x,l=e._y,h=e._z,p=e._w;return this._x=n*p+o*c+s*h-r*l,this._y=s*p+o*l+r*c-n*h,this._z=r*p+o*h+n*l-s*c,this._w=o*p-n*c-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let l=1-e;if(c<.9995){let h=Math.acos(c),p=Math.sin(h);l=Math.sin(l*h)/p,e=Math.sin(e*h)/p,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,c=t.z,l=t.w,h=2*(o*s-c*n),p=2*(c*e-r*s),y=2*(r*n-o*e);return this.x=e+l*h+o*y-c*p,this.y=n+l*p+c*h-r*y,this.z=s+l*y+r*p-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,c=e.y,l=e.z;return this.x=s*l-r*c,this.y=r*o-n*l,this.z=n*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var ot=Vu,zh=new ot,ad=new Bi,Gu=class Gu{constructor(t,e,n,s,r,o,c,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,l,h)}set(t,e,n,s,r,o,c,l,h){let p=this.elements;return p[0]=t,p[1]=s,p[2]=c,p[3]=e,p[4]=r,p[5]=l,p[6]=n,p[7]=o,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[3],l=n[6],h=n[1],p=n[4],y=n[7],g=n[2],d=n[5],x=n[8],f=s[0],u=s[3],a=s[6],m=s[1],_=s[4],S=s[7],T=s[2],E=s[5],v=s[8];return r[0]=o*f+c*m+l*T,r[3]=o*u+c*_+l*E,r[6]=o*a+c*S+l*v,r[1]=h*f+p*m+y*T,r[4]=h*u+p*_+y*E,r[7]=h*a+p*S+y*v,r[2]=g*f+d*m+x*T,r[5]=g*u+d*_+x*E,r[8]=g*a+d*S+x*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],h=t[7],p=t[8];return e*o*p-e*c*h-n*r*p+n*c*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],h=t[7],p=t[8],y=p*o-c*h,g=c*l-p*r,d=h*r-o*l,x=e*y+n*g+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/x;return t[0]=y*f,t[1]=(s*h-p*n)*f,t[2]=(c*n-s*o)*f,t[3]=g*f,t[4]=(p*e-s*l)*f,t[5]=(s*r-c*e)*f,t[6]=d*f,t[7]=(n*l-h*e)*f,t[8]=(o*e-n*r)*f,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,c){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*c)+o+t,-s*h,s*l,-s*(-h*o+l*c)+c+e,0,0,1),this}scale(t,e){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gu.prototype.isMatrix3=!0;var me=Gu,Vh=new me,cd=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===He&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:n,transfer:He,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),i}var Re=ag();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=Vo("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cg=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var lg=0,Hh=new ot,On=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Ye,o=gi,c=In,l=hn,h=i.DEFAULT_ANISOTROPY,p=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ur(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Tu;On.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],p=l[4],y=l[8],g=l[1],d=l[5],x=l[9],f=l[2],u=l[6],a=l[10];if(Math.abs(p-g)<.01&&Math.abs(y-f)<.01&&Math.abs(x-u)<.01){if(Math.abs(p+g)<.1&&Math.abs(y+f)<.1&&Math.abs(x+u)<.1&&Math.abs(h+d+a-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,S=(d+1)/2,T=(a+1)/2,E=(p+g)/4,v=(y+f)/4,A=(x+u)/4;return _>S&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=v/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=A/r),this.set(n,s,r,e),this}let m=Math.sqrt((u-x)*(u-x)+(y-f)*(y-f)+(g-p)*(g-p));return Math.abs(m)<.001&&(m=1),this.x=(u-x)/m,this.y=(y-f)/m,this.z=(g-p)/m,this.w=Math.acos((h+d+a-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var ge=Hu,Nc=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var el=class el{constructor(t,e,n,s,r,o,c,l,h,p,y,g,d,x,f,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,l,h,p,y,g,d,x,f,u)}set(t,e,n,s,r,o,c,l,h,p,y,g,d,x,f,u){let a=this.elements;return a[0]=t,a[4]=e,a[8]=n,a[12]=s,a[1]=r,a[5]=o,a[9]=c,a[13]=l,a[2]=h,a[6]=p,a[10]=y,a[14]=g,a[3]=d,a[7]=x,a[11]=f,a[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),o=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(s),h=Math.sin(s),p=Math.cos(r),y=Math.sin(r);if(t.order==="XYZ"){let g=o*p,d=o*y,x=c*p,f=c*y;e[0]=l*p,e[4]=-l*y,e[8]=h,e[1]=d+x*h,e[5]=g-f*h,e[9]=-c*l,e[2]=f-g*h,e[6]=x+d*h,e[10]=o*l}else if(t.order==="YXZ"){let g=l*p,d=l*y,x=h*p,f=h*y;e[0]=g+f*c,e[4]=x*c-d,e[8]=o*h,e[1]=o*y,e[5]=o*p,e[9]=-c,e[2]=d*c-x,e[6]=f+g*c,e[10]=o*l}else if(t.order==="ZXY"){let g=l*p,d=l*y,x=h*p,f=h*y;e[0]=g-f*c,e[4]=-o*y,e[8]=x+d*c,e[1]=d+x*c,e[5]=o*p,e[9]=f-g*c,e[2]=-o*h,e[6]=c,e[10]=o*l}else if(t.order==="ZYX"){let g=o*p,d=o*y,x=c*p,f=c*y;e[0]=l*p,e[4]=x*h-d,e[8]=g*h+f,e[1]=l*y,e[5]=f*h+g,e[9]=d*h-x,e[2]=-h,e[6]=c*l,e[10]=o*l}else if(t.order==="YZX"){let g=o*l,d=o*h,x=c*l,f=c*h;e[0]=l*p,e[4]=f-g*y,e[8]=x*y+d,e[1]=y,e[5]=o*p,e[9]=-c*p,e[2]=-h*p,e[6]=d*y+x,e[10]=g-f*y}else if(t.order==="XZY"){let g=o*l,d=o*h,x=c*l,f=c*h;e[0]=l*p,e[4]=-y,e[8]=h*p,e[1]=g*y+f,e[5]=o*p,e[9]=d*y-x,e[2]=x*y-d,e[6]=c*p,e[10]=f*y+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ms.crossVectors(n,ei),Ms.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ms.crossVectors(n,ei)),Ms.normalize(),ja.crossVectors(ei,Ms),s[0]=Ms.x,s[4]=ja.x,s[8]=ei.x,s[1]=Ms.y,s[5]=ja.y,s[9]=ei.y,s[2]=Ms.z,s[6]=ja.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[4],l=n[8],h=n[12],p=n[1],y=n[5],g=n[9],d=n[13],x=n[2],f=n[6],u=n[10],a=n[14],m=n[3],_=n[7],S=n[11],T=n[15],E=s[0],v=s[4],A=s[8],R=s[12],b=s[1],L=s[5],P=s[9],C=s[13],M=s[2],I=s[6],O=s[10],V=s[14],X=s[3],Y=s[7],Q=s[11],nt=s[15];return r[0]=o*E+c*b+l*M+h*X,r[4]=o*v+c*L+l*I+h*Y,r[8]=o*A+c*P+l*O+h*Q,r[12]=o*R+c*C+l*V+h*nt,r[1]=p*E+y*b+g*M+d*X,r[5]=p*v+y*L+g*I+d*Y,r[9]=p*A+y*P+g*O+d*Q,r[13]=p*R+y*C+g*V+d*nt,r[2]=x*E+f*b+u*M+a*X,r[6]=x*v+f*L+u*I+a*Y,r[10]=x*A+f*P+u*O+a*Q,r[14]=x*R+f*C+u*V+a*nt,r[3]=m*E+_*b+S*M+T*X,r[7]=m*v+_*L+S*I+T*Y,r[11]=m*A+_*P+S*O+T*Q,r[15]=m*R+_*C+S*V+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],c=t[5],l=t[9],h=t[13],p=t[2],y=t[6],g=t[10],d=t[14],x=t[3],f=t[7],u=t[11],a=t[15],m=l*d-h*g,_=c*d-h*y,S=c*g-l*y,T=o*d-h*p,E=o*g-l*p,v=o*y-c*p;return e*(f*m-u*_+a*S)-n*(x*m-u*T+a*E)+s*(x*_-f*T+a*v)-r*(x*S-f*E+u*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10];return e*(o*p-c*h)-n*(r*p-c*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],l=t[6],h=t[7],p=t[8],y=t[9],g=t[10],d=t[11],x=t[12],f=t[13],u=t[14],a=t[15],m=e*c-n*o,_=e*l-s*o,S=e*h-r*o,T=n*l-s*c,E=n*h-r*c,v=s*h-r*l,A=p*f-y*x,R=p*u-g*x,b=p*a-d*x,L=y*u-g*f,P=y*a-d*f,C=g*a-d*u,M=m*C-_*P+S*L+T*b-E*R+v*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return t[0]=(c*C-l*P+h*L)*I,t[1]=(s*P-n*C-r*L)*I,t[2]=(f*v-u*E+a*T)*I,t[3]=(g*E-y*v-d*T)*I,t[4]=(l*b-o*C-h*R)*I,t[5]=(e*C-s*b+r*R)*I,t[6]=(u*S-x*v-a*_)*I,t[7]=(p*v-g*S+d*_)*I,t[8]=(o*P-c*b+h*A)*I,t[9]=(n*b-e*P-r*A)*I,t[10]=(x*E-f*S+a*m)*I,t[11]=(y*S-p*E-d*m)*I,t[12]=(c*R-o*L-l*A)*I,t[13]=(e*L-n*R+s*A)*I,t[14]=(f*_-x*T-u*m)*I,t[15]=(p*T-y*_+g*m)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,c=t.y,l=t.z,h=r*o,p=r*c;return this.set(h*o+n,h*c-s*l,h*l+s*c,0,h*c+s*l,p*c+n,p*l-s*o,0,h*l-s*c,p*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,c=e._z,l=e._w,h=r+r,p=o+o,y=c+c,g=r*h,d=r*p,x=r*y,f=o*p,u=o*y,a=c*y,m=l*h,_=l*p,S=l*y,T=n.x,E=n.y,v=n.z;return s[0]=(1-(f+a))*T,s[1]=(d+S)*T,s[2]=(x-_)*T,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(g+a))*E,s[6]=(u+m)*E,s[7]=0,s[8]=(x+_)*v,s[9]=(u-m)*v,s[10]=(1-(g+f))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ur.set(s[0],s[1],s[2]).length(),c=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bi.copy(this);let h=1/o,p=1/c,y=1/l;return bi.elements[0]*=h,bi.elements[1]*=h,bi.elements[2]*=h,bi.elements[4]*=p,bi.elements[5]*=p,bi.elements[6]*=p,bi.elements[8]*=y,bi.elements[9]*=y,bi.elements[10]*=y,e.setFromRotationMatrix(bi),n.x=o,n.y=c,n.z=l,this}makePerspective(t,e,n,s,r,o,c=pi,l=!1){let h=this.elements,p=2*r/(e-t),y=2*r/(n-s),g=(e+t)/(e-t),d=(n+s)/(n-s),x,f;if(l)x=r/(o-r),f=o*r/(o-r);else if(c===pi)x=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(c===zo)x=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=y,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=f,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,c=pi,l=!1){let h=this.elements,p=2/(e-t),y=2/(n-s),g=-(e+t)/(e-t),d=-(n+s)/(n-s),x,f;if(l)x=1/(o-r),f=o/(o-r);else if(c===pi)x=-2/(o-r),f=-(o+r)/(o-r);else if(c===zo)x=-1/(o-r),f=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=y,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=x,h[14]=f,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};el.prototype.isMatrix4=!0;var Oe=el,Ur=new ot,bi=new Oe,hg=new ot(0,0,0),ug=new ot(1,1,1),Ms=new ot,ja=new ot,ei=new ot,hd=new Oe,ud=new Bi,Cs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],l=s[1],h=s[5],p=s[9],y=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-y,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-y,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-y,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-p,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fg=0,fd=new ot,Or=new Bi,Zi=new Oe,Qa=new ot,Lo=new ot,dg=new ot,pg=new Bi,dd=new ot(1,0,0),pd=new ot(0,1,0),md=new ot(0,0,1),gd={type:"added"},mg={type:"removed"},kr={type:"childadded",child:null},Wh={type:"childremoved",child:null},si=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new Cs,n=new Bi,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new me}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Lo,Qa,this.up):Zi.lookAt(Qa,Lo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Zi),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),kr.child=t,this.dispatchEvent(kr),kr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,p=l.length;h<p;h++){let y=l[h];r(t.shapes,y)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(r(t.materials,this.material[l]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(t.animations,l))}}if(e){let c=o(t.geometries),l=o(t.materials),h=o(t.textures),p=o(t.images),y=o(t.shapes),g=o(t.skeletons),d=o(t.animations),x=o(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),y.length>0&&(n.shapes=y),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(c){let l=[];for(let h in c){let p=c[h];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new ot(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sr=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,c=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let f of t.hand.values()){let u=e.getJointPose(f,n),a=this._getHandJoint(h,f);u!==null&&(a.matrix.fromArray(u.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,a.jointRadius=u.radius),a.visible=u!==null}let p=h.joints["index-finger-tip"],y=h.joints["thumb-tip"],g=p.position.distanceTo(y.position),d=.02,x=.005;h.inputState.pinching&&g>d+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&g<=d-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},tc={h:0,s:0,l:0};function qh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=og(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qh(o,r,t+1/3),this.g=qh(o,r,t),this.b=qh(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let n=m0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return Re.workingToColorSpace(Un.copy(this),t),Math.round(Le(Un.r*255,0,255))*65536+Math.round(Le(Un.g*255,0,255))*256+Math.round(Le(Un.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(Un.copy(this),e);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),c=Math.min(n,s,r),l,h,p=(c+o)/2;if(c===o)l=0,h=0;else{let y=o-c;switch(h=p<=.5?y/(o+c):y/(2-o-c),o){case n:l=(s-r)/y+(s<r?6:0);break;case s:l=(r-n)/y+2;break;case r:l=(n-s)/y+4;break}l/=6}return t.h=l,t.s=h,t.l=p,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=ii){Re.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,s=Un.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(tc);let n=Bh(Ss.h,tc.h,e),s=Bh(Ss.s,tc.s,e),r=Bh(Ss.l,tc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Pe;Pe.NAMES=m0;var ri=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new ot,Ji=new ot,Xh=new ot,ji=new ot,Br=new ot,zr=new ot,vd=new ot,Yh=new ot,Kh=new ot,$h=new ot,Zh=new ge,Jh=new ge,jh=new ge,As=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),Ji.subVectors(n,e),Xh.subVectors(t,e);let o=wi.dot(wi),c=wi.dot(Ji),l=wi.dot(Xh),h=Ji.dot(Ji),p=Ji.dot(Xh),y=o*h-c*c;if(y===0)return r.set(0,0,0),null;let g=1/y,d=(h*l-c*p)*g,x=(o*p-c*l)*g;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,s,r,o,c,l){return this.getBarycoord(t,e,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(c,ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zh.setScalar(0),Jh.setScalar(0),jh.setScalar(0),Zh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,n),jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),Ji.subVectors(t,e),wi.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),wi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,c;Br.subVectors(s,n),zr.subVectors(r,n),Yh.subVectors(t,n);let l=Br.dot(Yh),h=zr.dot(Yh);if(l<=0&&h<=0)return e.copy(n);Kh.subVectors(t,s);let p=Br.dot(Kh),y=zr.dot(Kh);if(p>=0&&y<=p)return e.copy(s);let g=l*y-p*h;if(g<=0&&l>=0&&p<=0&&l-p>0)return o=l/(l-p),e.copy(n).addScaledVector(Br,o);$h.subVectors(t,r);let d=Br.dot($h),x=zr.dot($h);if(x>=0&&d<=x)return e.copy(r);let f=d*h-l*x;if(f<=0&&h>=0&&x<=0)return c=h/(h-x),e.copy(n).addScaledVector(zr,c);let u=p*x-d*y;if(u<=0&&y-p>=0&&d-x>=0)return vd.subVectors(r,s),c=(y-p)/(y-p+(d-x)),e.copy(s).addScaledVector(vd,c);let a=1/(u+f+g);return o=f*a,c=g*a,e.copy(n).addScaledVector(Br,o).addScaledVector(zr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rs=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(No),nc.subVectors(this.max,No),Vr.subVectors(t.a,No),Gr.subVectors(t.b,No),Hr.subVectors(t.c,No),bs.subVectors(Gr,Vr),ws.subVectors(Hr,Gr),tr.subVectors(Vr,Hr);let e=[0,-bs.z,bs.y,0,-ws.z,ws.y,0,-tr.z,tr.y,bs.z,0,-bs.x,ws.z,0,-ws.x,tr.z,0,-tr.x,-bs.y,bs.x,0,-ws.y,ws.x,0,-tr.y,tr.x,0];return!Qh(e,Vr,Gr,Hr,nc)||(e=[1,0,0,0,1,0,0,0,1],!Qh(e,Vr,Gr,Hr,nc))?!1:(ic.crossVectors(bs,ws),e=[ic.x,ic.y,ic.z],Qh(e,Vr,Gr,Hr,nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ti=new ot,ec=new Rs,Vr=new ot,Gr=new ot,Hr=new ot,bs=new ot,ws=new ot,tr=new ot,No=new ot,nc=new ot,ic=new ot,er=new ot;function Qh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let c=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),h=e.dot(er),p=n.dot(er);if(Math.max(-Math.max(l,h,p),Math.min(l,h,p))>c)return!1}return!0}var vn=new ot,sc=new xe,vg=0,be=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fu,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sc.fromBufferAttribute(this,e),sc.applyMatrix3(t),this.setXY(e,sc.x,sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):d0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):p0(t,this.array)}};var qo=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xo=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jn=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},xg=new Rs,Do=new ot,tu=new ot,is=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(tu)),this.expandByPoint(Do.copy(t.center).sub(tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yg=0,di=new Oe,eu=new si,Wr=new ot,ni=new Rs,Fo=new Rs,Cn=new ot,sn=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sg(t)?Xo:qo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return eu.lookAt(t),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];Fo.setFromBufferAttribute(c),this.morphTargetsRelative?(Cn.addVectors(ni.min,Fo.min),ni.expandByPoint(Cn),Cn.addVectors(ni.max,Fo.max),ni.expandByPoint(Cn)):(ni.expandByPoint(Fo.min),ni.expandByPoint(Fo.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],l=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)Cn.fromBufferAttribute(c,h),l&&(Wr.fromBufferAttribute(t,h),Cn.add(Wr)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],l=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)c[R]=new ot,l[R]=new ot;let p=new ot,y=new ot,g=new ot,d=new xe,x=new xe,f=new xe,u=new ot,a=new ot;function m(R,b,L){h[R]=h[b]=h[L]=1,p.fromBufferAttribute(n,R),y.fromBufferAttribute(n,b),g.fromBufferAttribute(n,L),d.fromBufferAttribute(r,R),x.fromBufferAttribute(r,b),f.fromBufferAttribute(r,L),y.sub(p),g.sub(p),x.sub(d),f.sub(d);let P=1/(x.x*f.y-f.x*x.y);isFinite(P)&&(u.copy(y).multiplyScalar(f.y).addScaledVector(g,-x.y).multiplyScalar(P),a.copy(g).multiplyScalar(x.x).addScaledVector(y,-f.x).multiplyScalar(P),c[R].add(u),c[b].add(u),c[L].add(u),l[R].add(a),l[b].add(a),l[L].add(a))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,b=_.length;R<b;++R){let L=_[R],P=L.start,C=L.count;for(let M=P,I=P+C;M<I;M+=3)m(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let S=new ot,T=new ot,E=new ot,v=new ot;function A(R){E.fromBufferAttribute(s,R),v.copy(E);let b=c[R];S.copy(b),S.sub(E.multiplyScalar(E.dot(b))).normalize(),T.crossVectors(v,b);let P=T.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,P)}for(let R=0,b=n.count;R<b;++R)h[R]&&A(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let s=new ot,r=new ot,o=new ot,c=new ot,l=new ot,h=new ot,p=new ot,y=new ot;if(t)for(let g=0,d=t.count;g<d;g+=3){let x=t.getX(g+0),f=t.getX(g+1),u=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,f),o.fromBufferAttribute(e,u),p.subVectors(o,r),y.subVectors(s,r),p.cross(y),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),h.fromBufferAttribute(n,u),c.add(p),l.add(p),h.add(p),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(u,h.x,h.y,h.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),p.subVectors(o,r),y.subVectors(s,r),p.cross(y),n.setXYZ(g+0,p.x,p.y,p.z),n.setXYZ(g+1,p.x,p.y,p.z),n.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(c,l){let h=c.array,p=c.itemSize,y=c.normalized,g=new h.constructor(l.length*p),d=0,x=0;for(let f=0,u=l.length;f<u;f++){c.isInterleavedBufferAttribute?d=l[f]*c.data.stride+c.offset:d=l[f]*p;for(let a=0;a<p;a++)g[x++]=h[d++]}return new be(g,p,y)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],h=t(l,n);e.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let l=[],h=r[c];for(let p=0,y=h.length;p<y;p++){let g=h[p],d=t(g,n);l.push(d)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],p=[];for(let y=0,g=h.length;y<g;y++){let d=h[y];p.push(d.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(e))}let r=t.morphAttributes;for(let h in r){let p=[],y=r[h];for(let g=0,d=y.length;g<d;g++)p.push(y[g].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,p=o.length;h<p;h++){let y=o[h];this.addGroup(y.start,y.count,y.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ur()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new ot,mi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix4(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyNormalMatrix(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.transformDirection(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):d0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):p0(t,this.data.array)}},nu=new ot,_g=new ot,Mg=new me,Ai=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nu.subVectors(n,e).cross(_g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(nu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sg=0,Ps=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=no,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=na,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let l=r[c];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new ot,iu=new ot,rc=new ot,oc=new ot,Yo=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){iu.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),oc.copy(this.origin).sub(iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rc),c=oc.dot(this.direction),l=-oc.dot(rc),h=oc.lengthSq(),p=Math.abs(1-o*o),y,g,d,x;if(p>0)if(y=o*l-c,g=o*c-l,x=r*p,y>=0)if(g>=-x)if(g<=x){let f=1/p;y*=f,g*=f,d=y*(y+o*g+2*c)+g*(o*y+g+2*l)+h}else g=r,y=Math.max(0,-(o*g+c)),d=-y*y+g*(g+2*l)+h;else g=-r,y=Math.max(0,-(o*g+c)),d=-y*y+g*(g+2*l)+h;else g<=-x?(y=Math.max(0,-(-o*r+c)),g=y>0?-r:Math.min(Math.max(-r,-l),r),d=-y*y+g*(g+2*l)+h):g<=x?(y=0,g=Math.min(Math.max(-r,-l),r),d=g*(g+2*l)+h):(y=Math.max(0,-(o*r+c)),g=y>0?r:Math.min(Math.max(-r,-l),r),d=-y*y+g*(g+2*l)+h);else g=o>0?-r:r,y=Math.max(0,-(o*g+c)),d=-y*y+g*(g+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,y),s&&s.copy(iu).addScaledVector(rc,g),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,l=n+o;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,c,l,h=1/this.direction.x,p=1/this.direction.y,y=1/this.direction.z,g=this.origin;return h>=0?(n=(t.min.x-g.x)*h,s=(t.max.x-g.x)*h):(n=(t.max.x-g.x)*h,s=(t.min.x-g.x)*h),p>=0?(r=(t.min.y-g.y)*p,o=(t.max.y-g.y)*p):(r=(t.max.y-g.y)*p,o=(t.min.y-g.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),y>=0?(c=(t.min.z-g.z)*y,l=(t.max.z-g.z)*y):(c=(t.max.z-g.z)*y,l=(t.min.z-g.z)*y),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,c=this.direction,l=c.x,h=c.y,p=c.z,y=t.x-o.x,g=t.y-o.y,d=t.z-o.z,x=e.x-o.x,f=e.y-o.y,u=e.z-o.z,a=n.x-o.x,m=n.y-o.y,_=n.z-o.z,S=Math.abs(l),T=Math.abs(h),E=Math.abs(p),v,A,R,b,L,P,C,M,I,O,V,X;if(S>=T&&S>=E?(R=l,P=y,I=x,X=a,l>=0?(v=h,A=p,b=g,L=d,C=f,M=u,O=m,V=_):(v=p,A=h,b=d,L=g,C=u,M=f,O=_,V=m)):T>=E?(R=h,P=g,I=f,X=m,h>=0?(v=p,A=l,b=d,L=y,C=u,M=x,O=_,V=a):(v=l,A=p,b=y,L=d,C=x,M=u,O=a,V=_)):(R=p,P=d,I=u,X=_,p>=0?(v=l,A=h,b=y,L=g,C=x,M=f,O=a,V=m):(v=h,A=l,b=g,L=y,C=f,M=x,O=m,V=a)),R===0)return null;let Y=v/R,Q=A/R,nt=1/R,ft=b-Y*P,W=L-Q*P,z=C-Y*I,Z=M-Q*I,lt=O-Y*X,pt=V-Q*X,yt=lt*Z-pt*z,gt=ft*pt-W*lt,Lt=z*W-Z*ft;if(s){if(yt<0||gt<0||Lt<0)return null}else if((yt<0||gt<0||Lt<0)&&(yt>0||gt>0||Lt>0))return null;let Tt=yt+gt+Lt;if(Tt===0)return null;let Xt=nt*(yt*P+gt*I+Lt*X);return(Tt>0?Xt<0:Xt>0)?null:this.at(Xt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fc=class extends Ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yd=new Oe,nr=new Yo,ac=new is,_d=new ot,cc=new ot,lc=new ot,hc=new ot,su=new ot,uc=new ot,Md=new ot,fc=new ot,ln=class extends si{constructor(t=new sn,e=new Fc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){uc.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let p=c[l],y=r[l];p!==0&&(su.fromBufferAttribute(y,t),o?uc.addScaledVector(su,p):uc.addScaledVector(su.sub(e),p))}e.add(uc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(ac.containsPoint(nr.origin)===!1&&(nr.intersectSphere(ac,_d)===null||nr.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(yd.copy(r).invert(),nr.copy(t.ray).applyMatrix4(yd),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,y=r.attributes.normal,g=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,f=g.length;x<f;x++){let u=g[x],a=o[u.materialIndex],m=Math.max(u.start,d.start),_=Math.min(c.count,Math.min(u.start+u.count,d.start+d.count));for(let S=m,T=_;S<T;S+=3){let E=c.getX(S),v=c.getX(S+1),A=c.getX(S+2);s=dc(this,a,t,n,h,p,y,E,v,A),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),f=Math.min(c.count,d.start+d.count);for(let u=x,a=f;u<a;u+=3){let m=c.getX(u),_=c.getX(u+1),S=c.getX(u+2);s=dc(this,o,t,n,h,p,y,m,_,S),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,f=g.length;x<f;x++){let u=g[x],a=o[u.materialIndex],m=Math.max(u.start,d.start),_=Math.min(l.count,Math.min(u.start+u.count,d.start+d.count));for(let S=m,T=_;S<T;S+=3){let E=S,v=S+1,A=S+2;s=dc(this,a,t,n,h,p,y,E,v,A),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),f=Math.min(l.count,d.start+d.count);for(let u=x,a=f;u<a;u+=3){let m=u,_=u+1,S=u+2;s=dc(this,o,t,n,h,p,y,m,_,S),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function bg(i,t,e,n,s,r,o,c){let l;if(t.side===Xn?l=n.intersectTriangle(o,r,s,!0,c):l=n.intersectTriangle(s,r,o,t.side===Fs,c),l===null)return null;fc.copy(c),fc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fc);return h<e.near||h>e.far?null:{distance:h,point:fc.clone(),object:i}}function dc(i,t,e,n,s,r,o,c,l,h){i.getVertexPosition(c,cc),i.getVertexPosition(l,lc),i.getVertexPosition(h,hc);let p=bg(i,t,e,n,cc,lc,hc,Md);if(p){let y=new ot;As.getBarycoord(Md,cc,lc,hc,y),s&&(p.uv=As.getInterpolatedAttribute(s,c,l,h,y,new xe)),r&&(p.uv1=As.getInterpolatedAttribute(r,c,l,h,y,new xe)),o&&(p.normal=As.getInterpolatedAttribute(o,c,l,h,y,new ot),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let g={a:c,b:l,c:h,normal:new ot,materialIndex:0};As.getNormal(cc,lc,hc,g.normal),p.face=g,p.barycoord=y}return p}var oi=class extends On{constructor(t=null,e=1,n=1,s,r,o,c,l,h=un,p=un,y,g){super(null,o,c,l,h,p,s,r,y,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ir=new is,wg=new xe(.5,.5),pc=new ot,or=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],l=r[2],h=r[3],p=r[4],y=r[5],g=r[6],d=r[7],x=r[8],f=r[9],u=r[10],a=r[11],m=r[12],_=r[13],S=r[14],T=r[15];if(s[0].setComponents(h-o,d-p,a-x,T-m).normalize(),s[1].setComponents(h+o,d+p,a+x,T+m).normalize(),s[2].setComponents(h+c,d+y,a+f,T+_).normalize(),s[3].setComponents(h-c,d-y,a-f,T-_).normalize(),n)s[4].setComponents(l,g,u,S).normalize(),s[5].setComponents(h-l,d-g,a-u,T-S).normalize();else if(s[4].setComponents(h-l,d-g,a-u,T-S).normalize(),e===pi)s[5].setComponents(h+l,d+g,a+u,T+S).normalize();else if(e===zo)s[5].setComponents(l,g,u,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=wg.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pc.x=s.normal.x>0?t.max.x:t.min.x,pc.y=s.normal.y>0?t.max.y:t.min.y,pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new Oe,Uc=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new or),n[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new or),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Oc=class extends Ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},kc=new ot,Bc=new ot,bd=new Oe,Uo=new Yo,mc=new is,ru=new ot,wd=new ot,zc=class extends si{constructor(t=new sn,e=new Oc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)kc.fromBufferAttribute(e,s-1),Bc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=kc.distanceTo(Bc);t.setAttribute("lineDistance",new jn(n,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,t.ray.intersectsSphere(mc)===!1)return;bd.copy(s).invert(),Uo.copy(t.ray).applyMatrix4(bd);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=this.isLineSegments?2:1,p=n.index,g=n.attributes.position;if(p!==null){let d=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let f=d,u=x-1;f<u;f+=h){let a=p.getX(f),m=p.getX(f+1),_=gc(this,t,Uo,l,a,m,f);_&&e.push(_)}if(this.isLineLoop){let f=p.getX(x-1),u=p.getX(d),a=gc(this,t,Uo,l,f,u,x-1);a&&e.push(a)}}else{let d=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let f=d,u=x-1;f<u;f+=h){let a=gc(this,t,Uo,l,f,f+1,f);a&&e.push(a)}if(this.isLineLoop){let f=gc(this,t,Uo,l,x-1,d,x-1);f&&e.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function gc(i,t,e,n,s,r,o){let c=i.geometry.attributes.position;if(kc.fromBufferAttribute(c,s),Bc.fromBufferAttribute(c,r),e.distanceSqToSegment(kc,Bc,ru,wd)>n)return;ru.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ru);if(!(h<t.near||h>t.far))return{distance:h,point:wd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Td=new ot,Ad=new ot,Ko=class extends zc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Td.fromBufferAttribute(e,s),Ad.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Td.distanceTo(Ad);t.setAttribute("lineDistance",new jn(n,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends On{constructor(t=[],e=lr,n,s,r,o,c,l,h,p){super(t,e,n,s,r,o,c,l,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ai=class extends On{constructor(t,e,n=Ei,s,r,o,c=un,l=un,h,p=ns,y=1){if(p!==ns&&p!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:y};super(g,s,r,o,c,l,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends ai{constructor(t,e=Ei,n=lr,s,r,o=un,c=un,l,h=ns){let p={width:t,height:t,depth:1},y=[p,p,p,p,p,p];super(t,t,e,n,s,r,o,c,l,h),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qr=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],p=[],y=[],g=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jn(h,3)),this.setAttribute("normal",new jn(p,3)),this.setAttribute("uv",new jn(y,2));function x(f,u,a,m,_,S,T,E,v,A,R){let b=S/v,L=T/A,P=S/2,C=T/2,M=E/2,I=v+1,O=A+1,V=0,X=0,Y=new ot;for(let Q=0;Q<O;Q++){let nt=Q*L-C;for(let ft=0;ft<I;ft++){let W=ft*b-P;Y[f]=W*m,Y[u]=nt*_,Y[a]=M,h.push(Y.x,Y.y,Y.z),Y[f]=0,Y[u]=0,Y[a]=E>0?1:-1,p.push(Y.x,Y.y,Y.z),y.push(ft/v),y.push(1-Q/A),V+=1}}for(let Q=0;Q<A;Q++)for(let nt=0;nt<v;nt++){let ft=g+nt+I*Q,W=g+nt+I*(Q+1),z=g+(nt+1)+I*(Q+1),Z=g+(nt+1)+I*Q;l.push(ft,W,Z),l.push(W,z,Z),X+=6}c.addGroup(d,X,R),d+=X,g+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jo=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(n),l=Math.floor(s),h=c+1,p=l+1,y=t/c,g=e/l,d=[],x=[],f=[],u=[];for(let a=0;a<p;a++){let m=a*g-o;for(let _=0;_<h;_++){let S=_*y-r;x.push(S,-m,0),f.push(0,0,1),u.push(_/c),u.push(1-a/l)}}for(let a=0;a<l;a++)for(let m=0;m<c;m++){let _=m+h*a,S=m+h*(a+1),T=m+1+h*(a+1),E=m+1+h*a;d.push(_,S,E),d.push(S,T,E)}this.setIndex(d),this.setAttribute("position",new jn(x,3)),this.setAttribute("normal",new jn(f,3)),this.setAttribute("uv",new jn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ed(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ed(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var g0={clone:fr,merge:kn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends Ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ci=class extends Vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vc=class extends Ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],l=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case cu:r=t,c=2*e-n;break;case lu:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:o=t,l=2*n-e;break;case lu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,p=this.valueSize;this._weightPrev=h/(e-c),this._weightNext=h/(l-n),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,p=this._offsetPrev,y=this._offsetNext,g=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),f=x*x,u=f*x,a=-g*u+2*g*f-g*x,m=(1+g)*u+(-1.5-2*g)*f+(-.5+g)*x+1,_=(-1-d)*u+(1.5+d)*f+.5*x,S=d*u-d*f;for(let T=0;T!==c;++T)r[T]=a*o[p+T]+m*o[h+T]+_*o[l+T]+S*o[y+T];return r}},Wc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,p=(n-e)/(s-e),y=1-p;for(let g=0;g!==c;++g)r[g]=o[h+g]*y+o[l+g]*p;return r}},qc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xc=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,p=this.inTangents,y=this.outTangents;if(!p||!y){let x=(n-e)/(s-e),f=1-x;for(let u=0;u!==c;++u)r[u]=o[h+u]*f+o[l+u]*x;return r}let g=c*2,d=t-1;for(let x=0;x!==c;++x){let f=o[h+x],u=o[l+x],a=d*g+x*2,m=y[a],_=y[a+1],S=t*g+x*2,T=p[S],E=p[S+1],v=Rg(n,e,m,T,s);r[x]=v0(v,f,_,E,u)}return r}};function v0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let c=v0(r,t,e,n,s)-i;if(Math.abs(c)<1e-10)break;let l=Cg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vc(t.settings)&&(n.settings={inTangents:qr(t.settings.inTangents,Array),outTangents:qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case Pc:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break;case ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Pc;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;vc(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vc(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,c,l,o),t=!1;break}o=l}if(s!==void 0&&rg(s))for(let c=0,l=s.length;c!==l;++c){let h=s[c];if(isNaN(h)){fe("KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=t.length-1,o=1;for(let c=1;c<r;++c){let l=!1,h=t[c],p=t[c+1];if(h!==p&&(c!==1||h!==t[0]))if(s)l=!0;else{let y=c*n,g=y-n,d=y+n;for(let x=0;x!==n;++x){let f=e[y+x];if(f!==e[g+x]||f!==e[d+x]){l=!0;break}}}if(l){if(c!==o){t[o]=t[c];let y=c*n,g=o*n;for(let d=0;d!==n;++d)e[g+d]=e[y+d]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[c+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Pc;var Ns=class extends li{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ko;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Yc.prototype.ValueTypeName="color";var Kc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Kc.prototype.ValueTypeName="number";var $c=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(n-e)/(s-e),h=t*c;for(let p=h+c;h!==p;h+=4)Bi.slerpFlat(r,0,o,h-c,o,h,l);return r}},Qo=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends li{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=ko;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,n){let s=this,r=!1,o=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,c),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,y){return h.push(p,y),this},this.removeHandler=function(p){let y=h.indexOf(p);return y!==-1&&h.splice(y,2),this},this.getHandler=function(p){for(let y=0,g=h.length;y<g;y+=2){let d=h[y],x=h[y+1];if(d.global&&(d.lastIndex=0),d.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},x0=new Jc,jc=class{constructor(t){this.manager=t!==void 0?t:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var xc=new ot,yc=new Bi,Ui=new ot,ta=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xc,yc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xc,yc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new ot,Pd=new xe,Id=new xe,Pn=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ic*2*Math.atan(Math.tan(kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Id),e.subVectors(Id,Pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qc=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,c=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,c-=p*this.view.offsetY,l=c-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Gi=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xr=-90,Yr=1,to=class extends si{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Xr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Xr,Yr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(Xr,Yr,t,e);o.layers=this.layers,this.add(o);let c=new Pn(Xr,Yr,t,e);c.layers=this.layers,this.add(c);let l=new Pn(Xr,Yr,t,e);l.layers=this.layers,this.add(l);let h=new Pn(Xr,Yr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,c,l]=e;for(let h of e)this.remove(h);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,l,h,p]=this.children,y=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let f=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=f,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(y,g,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},tl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ou="\\[\\]\\.:\\/",Pg=new RegExp("["+Ou+"]","g"),ku="[^"+Ou+"]",Ig="[^"+Ou.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",ku),Ng=/(WCOD+)?/.source.replace("WCOD",Ig),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Ug=new RegExp("^"+Lg+Ng+Dg+Fg+"$"),Og=["material","materials","bones","map"],hu=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let l=n(c.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=hu;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l3=new Float32Array(1);var Wu=class Wu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Wu.prototype.isMatrix2=!0;var uu=Wu;function Bu(i,t,e,n){let s=kg(n);switch(e){case Pu:return i*t;case Yn:return i*t/s.components*s.byteLength;case hl:return i*t/s.components*s.byteLength;case Ri:return i*t*2/s.components*s.byteLength;case ul:return i*t*2/s.components*s.byteLength;case Iu:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case vl:case xl:case _l:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:case ca:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ol:case kl:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case la:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(i){switch(i){case hn:case Au:return{byteLength:1,components:1};case Us:case Eu:case Ci:return{byteLength:2,components:1};case cl:case ll:return{byteLength:2,components:4};case Ei:case al:case hi:return{byteLength:4,components:1};case Cu:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function z0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zg(i){let t=new WeakMap;function e(c,l){let h=c.array,p=c.usage,y=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,p),c.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:y}}function n(c,l,h){let p=l.array,y=l.updateRanges;if(i.bindBuffer(h,c),y.length===0)i.bufferSubData(h,0,p);else{y.sort((d,x)=>d.start-x.start);let g=0;for(let d=1;d<y.length;d++){let x=y[g],f=y[d];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++g,y[g]=f)}y.length=g+1;for(let d=0,x=y.length;d<x;d++){let f=y[d];i.bufferSubData(h,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:r,update:o}}var Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,ev=`#ifdef USE_BUMPMAP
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,uv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",vv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,kv=`uniform sampler2D dfgLUT;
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
}`,Bv=`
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform float backgroundBlurriness;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#define LAMBERT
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define MATCAP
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
}`,r2=`#define MATCAP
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
}`,o2=`#define NORMAL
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
}`,a2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,l2=`#define PHONG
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
}`,h2=`#define STANDARD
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
}`,u2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,d2=`#define TOON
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
}`,p2=`uniform float size;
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#include <common>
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
}`,v2=`uniform vec3 color;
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
}`,x2=`uniform float rotation;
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
}`,y2=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Hg,alphamap_pars_fragment:Wg,alphatest_fragment:qg,alphatest_pars_fragment:Xg,aomap_fragment:Yg,aomap_pars_fragment:Kg,batching_pars_vertex:$g,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:tv,bumpmap_pars_fragment:ev,clipping_planes_fragment:nv,clipping_planes_pars_fragment:iv,clipping_planes_pars_vertex:sv,clipping_planes_vertex:rv,color_fragment:ov,color_pars_fragment:av,color_pars_vertex:cv,color_vertex:lv,common:hv,defaultnormal_vertex:uv,displacementmap_pars_vertex:fv,displacementmap_vertex:dv,emissivemap_fragment:pv,emissivemap_pars_fragment:mv,colorspace_fragment:gv,colorspace_pars_fragment:vv,envmap_fragment:xv,envmap_common_pars_fragment:yv,envmap_pars_fragment:_v,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Lv,envmap_vertex:Sv,fog_vertex:bv,fog_pars_vertex:wv,fog_fragment:Tv,fog_pars_fragment:Av,gradientmap_pars_fragment:Ev,lightmap_pars_fragment:Cv,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Pv,lights_pars_begin:Iv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Dv,lights_phong_fragment:Fv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Ov,lights_physical_pars_fragment:kv,lights_fragment_begin:Bv,lights_fragment_maps:zv,lights_fragment_end:Vv,lightprobes_pars_fragment:Gv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:Wv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:Xv,map_fragment:Yv,map_pars_fragment:Kv,map_particle_fragment:$v,map_particle_pars_fragment:Zv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:jv,morphinstance_vertex:Qv,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:vx,dithering_fragment:xx,dithering_pars_fragment:yx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:bx,shadowmap_vertex:wx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Ex,skinning_vertex:Cx,skinnormal_vertex:Rx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Lx,tonemapping_pars_fragment:Nx,transmission_fragment:Dx,transmission_pars_fragment:Fx,uv_pars_fragment:Ux,uv_pars_vertex:Ox,uv_vertex:kx,worldpos_vertex:Bx,background_vert:zx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Hx,cube_vert:Wx,cube_frag:qx,depth_vert:Xx,depth_frag:Yx,distance_vert:Kx,distance_frag:$x,equirect_vert:Zx,equirect_frag:Jx,linedashed_vert:jx,linedashed_frag:Qx,meshbasic_vert:t2,meshbasic_frag:e2,meshlambert_vert:n2,meshlambert_frag:i2,meshmatcap_vert:s2,meshmatcap_frag:r2,meshnormal_vert:o2,meshnormal_frag:a2,meshphong_vert:c2,meshphong_frag:l2,meshphysical_vert:h2,meshphysical_frag:u2,meshtoon_vert:f2,meshtoon_frag:d2,points_vert:p2,points_frag:m2,shadow_vert:g2,shadow_frag:v2,sprite_vert:x2,sprite_frag:y2},qt={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},qi={basic:{uniforms:kn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:kn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:kn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:kn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:kn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:kn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:kn([qt.points,qt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:kn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:kn([qt.common,qt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:kn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:kn([qt.sprite,qt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:kn([qt.common,qt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:kn([qt.lights,qt.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};qi.physical={uniforms:kn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Wl={r:0,b:0,g:0},_2=new Oe,V0=new me;V0.set(-1,0,0,0,1,0,0,0,1);function M2(i,t,e,n,s,r){let o=new Pe(0),c=s===!0?0:1,l,h,p=null,y=0,g=null;function d(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let S=m.backgroundBlurriness>0;_=t.get(_,S)}return _}function x(m){let _=!1,S=d(m);S===null?u(o,c):S&&S.isColor&&(u(S,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(m,_){let S=d(_);S&&S.isCubeTexture?(h===void 0&&(h=new ln(new Qr(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:fr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_2.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(V0),h.material.toneMapped=Re.getTransfer(S.colorSpace)!==He,(p!==S||y!==S.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=S,y=S.version,g=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ln(new jo(2,2),new Vi({name:"BackgroundMaterial",uniforms:fr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Re.getTransfer(S.colorSpace)!==He,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||y!==S.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,p=S,y=S.version,g=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function u(m,_){m.getRGB(Wl,Uu(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,_,r)}function a(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),c=_,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,u(o,c)},render:x,addToRenderList:f,dispose:a}}function S2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function c(L,P,C,M,I){let O=!1,V=y(L,M,C,P);r!==V&&(r=V,h(r.object)),O=d(L,M,C,I),O&&x(L,M,C,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,S(L,P,C,M),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function p(L){return i.deleteVertexArray(L)}function y(L,P,C,M){let I=M.wireframe===!0,O=n[P.id];O===void 0&&(O={},n[P.id]=O);let V=L.isInstancedMesh===!0?L.id:0,X=O[V];X===void 0&&(X={},O[V]=X);let Y=X[C.id];Y===void 0&&(Y={},X[C.id]=Y);let Q=Y[I];return Q===void 0&&(Q=g(l()),Y[I]=Q),Q}function g(L){let P=[],C=[],M=[];for(let I=0;I<e;I++)P[I]=0,C[I]=0,M[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:M,object:L,attributes:{},index:null}}function d(L,P,C,M){let I=r.attributes,O=P.attributes,V=0,X=C.getAttributes();for(let Y in X)if(X[Y].location>=0){let nt=I[Y],ft=O[Y];if(ft===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor)),nt===void 0||nt.attribute!==ft||ft&&nt.data!==ft.data)return!0;V++}return r.attributesNum!==V||r.index!==M}function x(L,P,C,M){let I={},O=P.attributes,V=0,X=C.getAttributes();for(let Y in X)if(X[Y].location>=0){let nt=O[Y];nt===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));let ft={};ft.attribute=nt,nt&&nt.data&&(ft.data=nt.data),I[Y]=ft,V++}r.attributes=I,r.attributesNum=V,r.index=M}function f(){let L=r.newAttributes;for(let P=0,C=L.length;P<C;P++)L[P]=0}function u(L){a(L,0)}function a(L,P){let C=r.newAttributes,M=r.enabledAttributes,I=r.attributeDivisors;C[L]=1,M[L]===0&&(i.enableVertexAttribArray(L),M[L]=1),I[L]!==P&&(i.vertexAttribDivisor(L,P),I[L]=P)}function m(){let L=r.newAttributes,P=r.enabledAttributes;for(let C=0,M=P.length;C<M;C++)P[C]!==L[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function _(L,P,C,M,I,O,V){V===!0?i.vertexAttribIPointer(L,P,C,I,O):i.vertexAttribPointer(L,P,C,M,I,O)}function S(L,P,C,M){f();let I=M.attributes,O=C.getAttributes(),V=P.defaultAttributeValues;for(let X in O){let Y=O[X];if(Y.location>=0){let Q=I[X];if(Q===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let nt=Q.normalized,ft=Q.itemSize,W=t.get(Q);if(W===void 0)continue;let z=W.buffer,Z=W.type,lt=W.bytesPerElement,pt=Z===i.INT||Z===i.UNSIGNED_INT||Q.gpuType===al;if(Q.isInterleavedBufferAttribute){let yt=Q.data,gt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Lt=Q.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Tt=0;Tt<Y.locationSize;Tt++)a(Y.location+Tt,yt.meshPerAttribute);L.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Tt=0;Tt<Y.locationSize;Tt++)u(Y.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Tt=0;Tt<Y.locationSize;Tt++)_(Y.location+Tt,ft/Y.locationSize,Z,nt,gt*lt,(Lt+ft/Y.locationSize*Tt)*lt,pt)}else{if(Q.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)a(Y.location+yt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<Y.locationSize;yt++)u(Y.location+yt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let yt=0;yt<Y.locationSize;yt++)_(Y.location+yt,ft/Y.locationSize,Z,nt,ft*lt,ft/Y.locationSize*yt*lt,pt)}}else if(V!==void 0){let nt=V[X];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(Y.location,nt);break;case 3:i.vertexAttrib3fv(Y.location,nt);break;case 4:i.vertexAttrib4fv(Y.location,nt);break;default:i.vertexAttrib1fv(Y.location,nt)}}}}m()}function T(){R();for(let L in n){let P=n[L];for(let C in P){let M=P[C];for(let I in M){let O=M[I];for(let V in O)p(O[V].object),delete O[V];delete M[I]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let C in P){let M=P[C];for(let I in M){let O=M[I];for(let V in O)p(O[V].object),delete O[V];delete M[I]}}delete n[L.id]}function v(L){for(let P in n){let C=n[P];for(let M in C){let I=C[M];if(I[L.id]===void 0)continue;let O=I[L.id];for(let V in O)p(O[V].object),delete O[V];delete I[L.id]}}}function A(L){for(let P in n){let C=n[P],M=L.isInstancedMesh===!0?L.id:0,I=C[M];if(I!==void 0){for(let O in I){let V=I[O];for(let X in V)p(V[X].object),delete V[X];delete I[O]}delete C[M],Object.keys(C).length===0&&delete n[P]}}}function R(){b(),o=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:f,enableAttribute:u,disableUnusedAttributes:m}}function b2(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function c(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let g=0;for(let d=0;d<p;d++)g+=h[d];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function w2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==In&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(v){let A=v===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==hn&&v!==hi&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",p=l(h);p!==h&&(le("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let y=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&y===!1;e.reversedDepthBuffer===!0&&y===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&y===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),a=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:y,maxTextures:d,maxVertexTextures:x,maxTextureSize:f,maxCubemapSize:u,maxAttributes:a,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:S,maxSamples:T,samples:E}}function T2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ai,c=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(y,g){let d=y.length!==0||g||n!==0||s;return s=g,n=y.length,d},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(y,g){e=p(y,g,0)},this.setState=function(y,g,d){let x=y.clippingPlanes,f=y.clipIntersection,u=y.clipShadows,a=i.get(y);if(!s||x===null||x.length===0||r&&!u)r?p(null):h();else{let m=r?0:n,_=m*4,S=a.clippingState||null;l.value=S,S=p(x,g,_,d);for(let T=0;T!==_;++T)S[T]=e[T];a.clippingState=S,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=m}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(y,g,d,x){let f=y!==null?y.length:0,u=null;if(f!==0){if(u=l.value,x!==!0||u===null){let a=d+f*4,m=g.matrixWorldInverse;c.getNormalMatrix(m),(u===null||u.length<a)&&(u=new Float32Array(a));for(let _=0,S=d;_!==f;++_,S+=4)o.copy(y[_]).applyMatrix4(m,c),o.normal.toArray(u,S),u[S+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,u}}var da=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qr(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:ar});r.uniforms.tEquirect.value=e;let o=new ln(s,r),c=e.minFilter;return e.minFilter===gi&&(e.minFilter=Ye),new to(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},y0=256,A2=3,E2=20,G0=256,H0=16,C2=3,R2=new ot,P2=new Pe,Xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new to(1,10,null),this._boxMesh=new ln(new Qr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:c=R2}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let y=l.autoClear,g=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,f=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(t.background=l.getClearColor(P2));let u=new to(n,s,p);return u.position.copy(c),u.update(l,t),l.autoClear=y,l.autoClearColor=g,l.autoClearDepth=d,l.autoClearStencil=x,t.background=f,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(y0,f0(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===io?this._setSize(t.image.length===0?y0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_0(t,!1,!1),n=Math.log2(t)-A2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===io?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=M0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I2(),this._integrationMaterial=L2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/H0);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-C2)r.roughness.value=c,this._renderCube(t,o,this._integrationMaterial);else{let l=c>0?Math.log2(e)+.5*Math.log2(6/(G0*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=N2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function _0(i,t,e){return new da(i,{minFilter:gi,generateMipmaps:t,type:Ci,colorSpace:rr,depthBuffer:e})}function pa(i,t,e){return new Vi({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Xn,blending:ar,depthTest:!1,depthWrite:!1})}function I2(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function L2(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:H0}},`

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
	`)}function N2(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E2}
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
	`)}function M0(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S0(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function D2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,d=!1){return g==null?null:d?o(g):r(g)}function r(g){if(g&&g.isTexture){let d=g.mapping;if(d===sl||d===rl)if(t.has(g)){let x=t.get(g).texture;return c(x,g.mapping)}else{let x=g.image;if(x&&x.height>0){let f=new da(x.height);return f.fromEquirectangularTexture(i,g),t.set(g,f),g.addEventListener("dispose",h),c(f.texture,g.mapping)}else return null}}return g}function o(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let d=g.mapping,x=d===sl||d===rl,f=d===lr||d===io;if(x||f){let u=e.get(g),a=u!==void 0?u.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==a)return n===null&&(n=new Xl(i)),u=x?n.fromEquirectangular(g,u):n.fromCubemap(g,u),u.texture.pmremVersion=g.pmremVersion,e.set(g,u),u.texture;if(u!==void 0)return u.texture;{let m=g.image;return x&&m&&m.height>0||f&&m&&l(m)?(n===null&&(n=new Xl(i)),u=x?n.fromEquirectangular(g):n.fromCubemap(g),u.texture.pmremVersion=g.pmremVersion,e.set(g,u),g.addEventListener("dispose",p),u.texture):null}}}return g}function c(g,d){return d===sl?g.mapping=lr:d===rl&&(g.mapping=io),g}function l(g){let d=0,x=6;for(let f=0;f<x;f++)g[f]!==void 0&&d++;return d===x}function h(g){let d=g.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function p(g){let d=g.target;d.removeEventListener("dispose",p);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function y(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:y}}function F2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oo("WebGLRenderer: "+n+" extension not supported."),s}}}function U2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function c(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let u in x.attributes)t.remove(x.attributes[u]);x.removeEventListener("dispose",c),delete s[x.id],o.unregister(x);let f=r.get(x);f&&(t.remove(f),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function h(x,f){return s[f.id]!==void 0||(f.addEventListener("dispose",c),s[f.id]=new WeakRef(f),o.register(f,f.id,f),e.memory.geometries++),f}function p(x){let f=x.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER)}function y(x){let f=x.index,u=x.attributes.position,a=0;if(u===void 0)return;let m=f!==null?f.array.length:u.array.length/3-1,_=u.count>=65535?Xo:qo,S=new _(Math.ceil(m/3)*6,1),T=S.array;if(f!==null){let v=f.array;a=f.version;for(let A=0,R=0;A<m;A+=3){let b=v[A+0],L=v[A+1],P=v[A+2];T[R++]=b,T[R++]=L,T[R++]=L,T[R++]=P,T[R++]=P,T[R++]=b}}else{a=u.version;for(let v=0,A=0;v<m;v+=3){let R=v+0,b=v+1,L=v+2;T[A++]=R,T[A++]=b,T[A++]=b,T[A++]=L,T[A++]=L,T[A++]=R}}S.version=a;let E=r.get(x);E&&t.remove(E),r.set(x,S)}function g(x){let f=r.get(x);if(f){let u=x.index;u!==null&&f.version<u.version&&y(x)}else y(x);return r.get(x)}function d(){for(let x in s){let f=s[x].deref();f!==void 0&&l(f)}}return{get:h,update:p,getWireframeAttribute:g,dispose:d}}function O2(i,t,e){let n;function s(y){n=y}let r,o;function c(y){r=y.type,o=y.bytesPerElement}function l(y,g){i.drawElements(n,g,r,y*o),e.update(g,n,1)}function h(y,g,d){d!==0&&(i.drawElementsInstanced(n,g,r,y*o,d),e.update(g,n,d))}function p(y,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,y,0,d);let f=0;for(let u=0;u<d;u++)f+=g[u];e.update(f,n,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=p}function k2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function B2(i,t,e){let n=new WeakMap,s=new ge;function r(o,c,l){let h=o.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,y=p!==void 0?p.length:0,g=n.get(c);if(g===void 0||g.count!==y){let R=function(){v.dispose(),n.delete(c),c.removeEventListener("dispose",R)};g!==void 0&&g.texture.dispose();let d=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,f=c.morphAttributes.color!==void 0,u=c.morphAttributes.position||[],a=c.morphAttributes.normal||[],m=c.morphAttributes.color||[],_=0;d===!0&&(_=1),x===!0&&(_=2),f===!0&&(_=3);let S=c.attributes.position.count*_,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*T*4*y),v=new Ho(E,S,T,y);v.type=hi,v.needsUpdate=!0;let A=_*4;for(let b=0;b<y;b++){let L=u[b],P=a[b],C=m[b],M=S*T*4*b;for(let I=0;I<L.count;I++){let O=I*A;d===!0&&(s.fromBufferAttribute(L,I),E[M+O+0]=s.x,E[M+O+1]=s.y,E[M+O+2]=s.z,E[M+O+3]=0),x===!0&&(s.fromBufferAttribute(P,I),E[M+O+4]=s.x,E[M+O+5]=s.y,E[M+O+6]=s.z,E[M+O+7]=0),f===!0&&(s.fromBufferAttribute(C,I),E[M+O+8]=s.x,E[M+O+9]=s.y,E[M+O+10]=s.z,E[M+O+11]=C.itemSize===4?s.w:1)}}g={count:y,texture:v,size:new xe(S,T)},n.set(c,g),c.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let f=0;f<h.length;f++)d+=h[f];let x=c.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function z2(i,t,e,n,s){let r=new WeakMap;function o(h){let p=s.render.frame,y=h.geometry,g=t.get(h,y);if(r.get(g)!==p&&(t.update(g),r.set(g,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==p&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==p&&(d.update(),r.set(d,p))}return g}function c(){r=new WeakMap}function l(h){let p=h.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:c}}var V2={[xu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function G2(i,t,e,n,s,r){let o=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,h=null,p=new sn;p.setAttribute("position",new jn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new jn([0,2,0,0,2,0],2));let y=new ci({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new ln(p,y),d=new Qc(-1,1,1,-1,0,1),x=null,f=null,u=!1,a,m=null,_=[],S=!1;this.setSize=function(T,E){o.setSize(T,E),c!==null&&c.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<_.length;v++){let A=_[v];A.setSize&&A.setSize(T,E)}},this.setEffects=function(T){_=T,S=_.length>0&&_[0].isRenderPass===!0;let E=o.width,v=o.height;_.length>0&&c===null&&(c=new pn(E,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new pn(E,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&_.some(R=>R.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&h===null&&(h=new ai(E,v),r===!0&&(h.format=ss,h.type=hr)),o.dispose(),o.depthTexture=A?h:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let R=0;R<_.length;R++){let b=_[R];b.setSize&&b.setSize(E,v),A&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(h)}},this.begin=function(T,E){if(u||T.toneMapping===Hi&&_.length===0)return!1;if(m=E,E!==null){let v=E.width,A=E.height;(o.width!==v||o.height!==A)&&this.setSize(v,A)}return S===!1&&T.setRenderTarget(o),a=T.toneMapping,T.toneMapping=Hi,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=a,u=!0;let v=o,A=c;for(let R=0;R<_.length;R++){let b=_[R];b.enabled!==!1&&(b.render(T,A,v,E),b.needsSwap!==!1&&(v=A,A=A===c?l:c))}if(x!==T.outputColorSpace||f!==T.toneMapping){x=T.outputColorSpace,f=T.toneMapping,y.defines={},Re.getTransfer(x)===He&&(y.defines.SRGB_TRANSFER="");let R=V2[f];R&&(y.defines[R]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(g,d),m=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),p.dispose(),y.dispose()}}var W0=new On,q0=new ai(1,1),X0=new Zo(1),Y0=new Ho,K0=new Dc,$0=new $o,b0=[],w0=[],T0=new Float32Array(16),A0=new Float32Array(9),E0=new Float32Array(4);function oo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,i[o].toArray(r,c)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kl(i,t){let e=w0[t];e===void 0&&(e=new Int32Array(t),w0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function Y2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;E0.set(n),i.uniformMatrix2fv(this.addr,!1,E0),wn(e,n)}}function K2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;A0.set(n),i.uniformMatrix3fv(this.addr,!1,A0),wn(e,n)}}function $2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),wn(e,n)}}function Z2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function j2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function Q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=Du,i.needsUpdate=!0),i}function sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(q0):r=W0,e.setTexture2D(t||r,s)}function ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||K0,s)}function oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(X0):r=$0,e.setTextureCube(t||r,s)}function ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Y0,s)}function cy(i){switch(i){case 5126:return H2;case 35664:return W2;case 35665:return q2;case 35666:return X2;case 35674:return Y2;case 35675:return K2;case 35676:return $2;case 5124:case 35670:return Z2;case 35667:case 35671:return J2;case 35668:case 35672:return j2;case 35669:case 35673:return Q2;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}function ly(i,t){i.uniform1fv(this.addr,t)}function hy(i,t){let e=oo(t,this.size,2);i.uniform2fv(this.addr,e)}function uy(i,t){let e=oo(t,this.size,3);i.uniform3fv(this.addr,e)}function fy(i,t){let e=oo(t,this.size,4);i.uniform4fv(this.addr,e)}function dy(i,t){let e=oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function py(i,t){let e=oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function my(i,t){let e=oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gy(i,t){i.uniform1iv(this.addr,t)}function vy(i,t){i.uniform2iv(this.addr,t)}function xy(i,t){i.uniform3iv(this.addr,t)}function yy(i,t){i.uniform4iv(this.addr,t)}function _y(i,t){i.uniform1uiv(this.addr,t)}function My(i,t){i.uniform2uiv(this.addr,t)}function Sy(i,t){i.uniform3uiv(this.addr,t)}function by(i,t){i.uniform4uiv(this.addr,t)}function wy(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$l(q0):o=W0;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||o,r[c])}function Ty(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||K0,r[o])}function Ay(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$l(X0):o=$0;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||o,r[c])}function Ey(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Y0,r[o])}function Cy(i){switch(i){case 5126:return ly;case 35664:return hy;case 35665:return uy;case 35666:return fy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return vy;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return My;case 36295:return Sy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ey}}var Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cy(e.type)}},$u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},qu=/(\w+)(\])?(\[|\.)?/g;function C0(i,t){i.seq.push(t),i.map[t.id]=t}function Ry(i,t,e){let n=i.name,s=n.length;for(qu.lastIndex=0;;){let r=qu.exec(n),o=qu.lastIndex,c=r[1],l=r[2]==="]",h=r[3];if(l&&(c=c|0),h===void 0||h==="["&&o+2===s){C0(e,h===void 0?new Yu(c,i,t):new Ku(c,i,t));break}else{let y=e.map[c];y===void 0&&(y=new $u(c),C0(e,y)),e=y}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=t.getActiveUniform(e,o),l=t.getUniformLocation(e,c.name);Ry(c,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function R0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Py=37297,Iy=0;function Ly(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var P0=new me;function Ny(i){Re._getMatrix(P0,Re.workingColorSpace,i);let t=`mat3( ${P0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function I0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ly(i.getShaderSource(t),c)}else return r}function Dy(i,t){let e=Ny(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fy={[xu]:"Linear",[yu]:"Reinhard",[_u]:"Cineon",[Mu]:"ACESFilmic",[bu]:"AgX",[wu]:"Neutral",[Su]:"Custom"};function Uy(i,t){let e=Fy[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new ot;function Oy(){Re.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function By(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:c}}return e}function fa(i){return i!==""}function L0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function N0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(Vy,Gy)}function Gy(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zu(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(i){return i.replace(Hy,Wy)}function Wy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qy={[ea]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function Xy(i){return qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yy={[io]:"ENVMAP_MODE_REFRACTION"};function Ky(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $y={[vu]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function Zy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$y[i.combine]||"ENVMAP_BLENDING_NONE"}function Jy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,l=Xy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Ky(e),y=Zy(e),g=ky(e),d=By(r),x=s.createProgram(),f,u,a=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),f.length>0&&(f+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),u.length>0&&(u+=`
`)):(f=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),u=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+y:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Dy("linearToOutputTexel",e.outputColorSpace),Oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),o=Zu(o),o=L0(o,e),o=N0(o,e),c=Zu(c),c=L0(c,e),c=N0(c,e),o=D0(o),c=D0(c),e.isRawShaderMaterial!==!0&&(a=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,u=["#define varying in",e.glslVersion===vi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let m=a+f+o,_=a+u+c,S=R0(s,s.VERTEX_SHADER,m),T=R0(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(b){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(T)||"",M=L.trim(),I=P.trim(),O=C.trim(),V=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let Y=I0(s,S,"vertex"),Q=I0(s,T,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+M+`
`+Y+`
`+Q)}else M!==""?le("WebGLProgram: Program Info Log:",M):(I===""||O==="")&&(X=!1);X&&(b.diagnostics={runnable:V,programLog:M,vertexShader:{log:I,prefix:f},fragmentShader:{log:O,prefix:u}})}s.deleteShader(S),s.deleteShader(T),v=new ro(s,x),A=zy(s,x)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Py)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var jy=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ju(t),e.set(t,n)),n}},ju=class{constructor(t){this.id=jy++,this.code=t,this.usedTimes=0}};function Qy(i){return i===Ri||i===ca||i===la}function t_(i,t,e,n,s,r){let o=new Wo,c=new Ju,l=new Set,h=[],p=new Map,y=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,A,R,b,L,P){let C=b.fog,M=L.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||I,O),X=g[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&le("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let Q=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,nt=Q!==void 0?Q.length:0,ft=0;M.morphAttributes.position!==void 0&&(ft=1),M.morphAttributes.normal!==void 0&&(ft=2),M.morphAttributes.color!==void 0&&(ft=3);let W,z,Z,lt;if(X){let Gt=qi[X];W=Gt.vertexShader,z=Gt.fragmentShader}else{W=v.vertexShader,z=v.fragmentShader;let Gt=c.getVertexShaderStage(v),De=c.getFragmentShaderStage(v);c.update(v,Gt,De),Z=Gt.id,lt=De.id}let pt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),gt=L.isInstancedMesh===!0,Lt=L.isBatchedMesh===!0,Tt=!!v.map,Xt=!!v.matcap,ie=!!V,Zt=ie&&V.isPMREMTexture===!0,ye=!!v.aoMap,Ee=!!v.lightMap,Ge=!!v.bumpMap&&v.wireframe===!1,oe=!!v.normalMap,Ke=!!v.displacementMap,on=!!v.emissiveMap,yn=!!v.metalnessMap,Gn=!!v.roughnessMap,Nn=v.anisotropy>0,rt=v.clearcoat>0,Kn=v.diffuseRoughness>0,$e=v.dispersion>0,Ze=v.retroreflectivity>0,Vt=v.iridescence>0,fn=v.sheen>0,ae=v.transmission>0,he=Nn&&!!v.anisotropyMap,q=rt&&!!v.clearcoatMap,U=rt&&!!v.clearcoatNormalMap,ct=rt&&!!v.clearcoatRoughnessMap,Ct=Kn&&!!v.diffuseRoughnessMap,ut=Vt&&!!v.iridescenceMap,It=Vt&&!!v.iridescenceThicknessMap,kt=fn&&!!v.sheenColorMap,mt=fn&&!!v.sheenRoughnessMap,bt=!!v.specularMap,Ot=!!v.specularColorMap,K=!!v.specularIntensityMap,_t=ae&&!!v.transmissionMap,xt=ae&&!!v.thicknessMap,Nt=!!v.gradientMap,Pt=!!v.alphaMap,Ut=v.alphaTest>0,ee=!!v.alphaHash,_e=!!v.extensions,Rt=Hi;v.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let te=Zt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ve={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:z,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Lt,batchingColor:Lt&&L._colorsTexture!==null,instancing:gt,instancingColor:gt&&L.instanceColor!==null,instancingMorph:gt&&L.morphTexture!==null,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Tt,matcap:Xt,envMap:ie,envMapMode:ie&&V.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?te.length-1:null,envMapSize:Zt?te[0].width:null,aoMap:ye,lightMap:Ee,bumpMap:Ge,normalMap:oe,displacementMap:Ke,emissiveMap:on,normalMapObjectSpace:oe&&v.normalMapType===e0,normalMapTangentSpace:oe&&v.normalMapType===Lu,packedNormalMap:oe&&v.normalMapType===Lu&&Qy(v.normalMap.format),metalnessMap:yn,roughnessMap:Gn,anisotropy:Nn,anisotropyMap:he,clearcoat:rt,clearcoatMap:q,clearcoatNormalMap:U,clearcoatRoughnessMap:ct,diffuseRoughness:Kn,diffuseRoughnessMap:Ct,dispersion:$e,retroreflection:Ze,iridescence:Vt,iridescenceMap:ut,iridescenceThicknessMap:It,sheen:fn,sheenColorMap:kt,sheenRoughnessMap:mt,specularMap:bt,specularColorMap:Ot,specularIntensityMap:K,transmission:ae,transmissionMap:_t,thicknessMap:xt,gradientMap:Nt,opaque:v.transparent===!1&&v.blending===no&&v.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Ut,alphaHash:ee,combine:v.combine,mapUv:Tt&&d(v.map.channel),aoMapUv:ye&&d(v.aoMap.channel),lightMapUv:Ee&&d(v.lightMap.channel),bumpMapUv:Ge&&d(v.bumpMap.channel),normalMapUv:oe&&d(v.normalMap.channel),displacementMapUv:Ke&&d(v.displacementMap.channel),emissiveMapUv:on&&d(v.emissiveMap.channel),metalnessMapUv:yn&&d(v.metalnessMap.channel),roughnessMapUv:Gn&&d(v.roughnessMap.channel),anisotropyMapUv:he&&d(v.anisotropyMap.channel),clearcoatMapUv:q&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:U&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:mt&&d(v.sheenRoughnessMap.channel),specularMapUv:bt&&d(v.specularMap.channel),specularColorMapUv:Ot&&d(v.specularColorMap.channel),specularIntensityMapUv:K&&d(v.specularIntensityMap.channel),transmissionMapUv:_t&&d(v.transmissionMap.channel),thicknessMapUv:xt&&d(v.thicknessMap.channel),alphaMapUv:Pt&&d(v.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(oe||Nn),vertexNormals:!!M.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!M.attributes.uv&&(Tt||Pt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||M.attributes.normal===void 0&&oe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ft,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:P.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Tt&&v.map.isVideoTexture===!0&&Re.getTransfer(v.map.colorSpace)===He,decodeVideoTextureEmissive:on&&v.emissiveMap.isVideoTexture===!0&&Re.getTransfer(v.emissiveMap.colorSpace)===He,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===Xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_e&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&v.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function f(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)A.push(R),A.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(u(A,v),a(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function u(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function a(v,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){let A=g[v.type],R;if(A){let b=qi[A];R=g0.clone(b.uniforms)}else R=v.uniforms;return R}function _(v,A){let R=p.get(A);return R!==void 0?++R.usedTimes:(R=new Jy(i,A,v,s),h.push(R),p.set(A,R)),R}function S(v){if(--v.usedTimes===0){let A=h.indexOf(v);h[A]=h[h.length-1],h.pop(),p.delete(v.cacheKey),v.destroy()}}function T(v){c.remove(v)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:m,acquireProgram:_,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:E}}function e_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,l){i.get(o)[c]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function U0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function O0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function c(g,d,x,f,u,a){let m=i[t];return m===void 0?(m={id:g.id,object:g,geometry:d,material:x,materialVariant:o(g),groupOrder:f,renderOrder:g.renderOrder,z:u,group:a},i[t]=m):(m.id=g.id,m.object=g,m.geometry=d,m.material=x,m.materialVariant=o(g),m.groupOrder=f,m.renderOrder=g.renderOrder,m.z=u,m.group=a),t++,m}function l(g,d,x,f,u,a,m){m.reversedDepth===!0&&(u=-u);let _=c(g,d,x,f,u,a);x.transmission>0?n.push(_):x.transparent===!0?s.push(_):e.push(_)}function h(g,d,x,f,u,a){let m=c(g,d,x,f,u,a);x.transmission>0?n.unshift(m):x.transparent===!0?s.unshift(m):e.unshift(m)}function p(g,d){e.length>1&&e.sort(g||n_),n.length>1&&n.sort(d||U0),s.length>1&&s.sort(d||U0)}function y(){for(let g=t,d=i.length;g<d;g++){let x=i[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:y,sort:p}}function i_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new O0,i.set(n,[o])):s>=r.length?(o=new O0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function s_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new Pe};break;case"SpotLight":e={position:new ot,direction:new ot,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o_=0;function a_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c_(i){let t=new s_,e=r_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new ot);let s=new ot,r=new Oe,o=new Oe;function c(h){let p=0,y=0,g=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,x=0,f=0,u=0,a=0,m=0,_=0,S=0,T=0,E=0,v=0,A=0,R=0,b=0;h.sort(a_);for(let P=0,C=h.length;P<C;P++){let M=h[P],I=M.color,O=M.intensity,V=M.distance,X=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===Ri?X=M.shadow.map.texture:X=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)p+=I.r*O,y+=I.g*O,g+=I.b*O;else if(M.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(M.sh.coefficients[Y],O);b++}else if(M.isSunLight){let Y=t.get(M);if(Y.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let Q=M.shadow,nt=e.get(M);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[x]=nt,n.sunShadowMap[x]=X;let ft=Q.getViewportCount();for(let W=0;W<ft;W++)n.sunShadowMatrix[f+W]=Q.getMatrix(W),n.sunShadowCascade[f+W]=Q._cascadeData[W];f+=ft,x++}n.sun[d]=Y,d++}else if(M.isDirectionalLight){let Y=t.get(M);if(Y.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let Q=M.shadow,nt=e.get(M);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,n.directionalShadow[u]=nt,n.directionalShadowMap[u]=X,n.directionalShadowMatrix[u]=M.shadow.matrix,T++}n.directional[u]=Y,u++}else if(M.isSpotLight){let Y=t.get(M);Y.position.setFromMatrixPosition(M.matrixWorld),Y.color.copy(I).multiplyScalar(O),Y.distance=V,Y.coneCos=Math.cos(M.angle),Y.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),Y.decay=M.decay,n.spot[m]=Y;let Q=M.shadow;if(M.map&&(n.spotLightMap[A]=M.map,A++,Q.updateMatrices(M),M.castShadow&&R++),n.spotLightMatrix[m]=Q.matrix,M.castShadow){let nt=e.get(M);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,n.spotShadow[m]=nt,n.spotShadowMap[m]=X,v++}m++}else if(M.isRectAreaLight){let Y=t.get(M);Y.color.copy(I).multiplyScalar(O),Y.halfWidth.set(M.width*.5,0,0),Y.halfHeight.set(0,M.height*.5,0),n.rectArea[_]=Y,_++}else if(M.isPointLight){let Y=t.get(M);if(Y.color.copy(M.color).multiplyScalar(M.intensity),Y.distance=M.distance,Y.decay=M.decay,M.castShadow){let Q=M.shadow,nt=e.get(M);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,nt.shadowCameraNear=Q.camera.near,nt.shadowCameraFar=Q.camera.far,n.pointShadow[a]=nt,n.pointShadowMap[a]=X,n.pointShadowMatrix[a]=M.shadow.matrix,E++}n.point[a]=Y,a++}else if(M.isHemisphereLight){let Y=t.get(M);Y.skyColor.copy(M.color).multiplyScalar(O),Y.groundColor.copy(M.groundColor).multiplyScalar(O),n.hemi[S]=Y,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=y,n.ambient[2]=g;let L=n.hash;(L.sunLength!==d||L.directionalLength!==u||L.pointLength!==a||L.spotLength!==m||L.rectAreaLength!==_||L.hemiLength!==S||L.numSunShadows!==x||L.numDirectionalShadows!==T||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==b)&&(n.sun.length=d,n.directional.length=u,n.spot.length=m,n.rectArea.length=_,n.point.length=a,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=b,L.sunLength=d,L.directionalLength=u,L.pointLength=a,L.spotLength=m,L.rectAreaLength=_,L.hemiLength=S,L.numSunShadows=x,L.numDirectionalShadows=T,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=b,n.version=o_++)}function l(h,p){let y=0,g=0,d=0,x=0,f=0,u=0,a=p.matrixWorldInverse;for(let m=0,_=h.length;m<_;m++){let S=h[m];if(S.isSunLight){let T=n.sun[y];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(a),y++}else if(S.isDirectionalLight){let T=n.directional[g];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(a),g++}else if(S.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(a),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(a),x++}else if(S.isRectAreaLight){let T=n.rectArea[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(a),o.identity(),r.copy(S.matrixWorld),r.premultiply(a),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),f++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(a),d++}else if(S.isHemisphereLight){let T=n.hemi[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(a),u++}}}return{setup:c,setupView:l,state:n}}function k0(i){let t=new c_(i),e=[],n=[],s=[];function r(y){p.camera=y,e.length=0,n.length=0,s.length=0}function o(y){y.isLightProbeGrid?s.push(y):e.push(y)}function c(y){n.push(y)}function l(){t.setup(e),s.sort((y,g)=>y.priority-g.priority||y.id-g.id)}function h(y){t.setupView(e,y)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:c}}function l_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new k0(i),t.set(s,[c])):r>=o.length?(c=new k0(i),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`,f_=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],d_=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],B0=new Oe,ua=new ot,Xu=new ot;function p_(i,t,e){let n=new or,s=new xe,r=new xe,o=new ge,c=new Vc,l=new Gc,h={},p=e.maxTextureSize,y={[Fs]:Xn,[Xn]:Fs,[Sn]:Sn},g=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:h_,fragmentShader:u_}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let x=new sn;x.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new ln(x,g),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let a=this.type;this.render=function(E,v,A){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;this.type===Dd&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let R=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ar),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=a!==this.type;C&&v.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(I=>I.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,I=E.length;M<I;M++){let O=E[M],V=O.shadow;if(V===void 0){le("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===eo){if(O.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pn(s.x,s.y,{format:Ri,type:Ci,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new ai(s.x,s.y,hi),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=ns,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=un,V.map.depthTexture.magFilter=un}else O.isPointLight?(V.map=new da(s.x),V.map.depthTexture=new Zo(s.x,Ei)):(V.map=new pn(s.x,s.y),V.map.depthTexture=new ai(s.x,s.y,Ei)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=ns,this.type===ea?(V.map.depthTexture.compareFunction=Y?Nu:ha,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=un,V.map.depthTexture.magFilter=un);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();O.isPointLight!==!0&&V.updateMatrices(O,A);let nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:A.layers;for(let ft=0;ft<Q;ft++){let W=V.getCamera(ft);if(O.isPointLight){let z=V.camera,Z=V.matrix,lt=O.distance||z.far;lt!==z.far&&(z.far=lt,z.updateProjectionMatrix()),ua.setFromMatrixPosition(O.matrixWorld),z.position.copy(ua),Xu.copy(z.position),Xu.add(f_[ft]),z.up.copy(d_[ft]),z.lookAt(Xu),z.updateMatrixWorld(),Z.makeTranslation(-ua.x,-ua.y,-ua.z),B0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(B0,z.coordinateSystem,z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(V.map),i.clear());let z=V.getViewport(ft);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),P.viewport(o)}n=V.getFrustum(ft),S(v,A,W,O,nt,this.type)}V.isPointLightShadow!==!0&&this.type===eo&&m(V,A),V.needsUpdate=!1}a=this.type,u.needsUpdate=!1,i.setRenderTarget(R,b,L)};function m(E,v){let A=t.update(f);g.defines.VSM_SAMPLES!==E.blurSamples&&(g.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new pn(s.x,s.y,{format:Ri,type:Ci}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),g.uniforms.shadow_pass.value=E.map.depthTexture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,A,g,f,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,A,d,f,null)}function _(E,v,A,R){let b=null,L=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)b=L;else if(b=A.isPointLight===!0?l:c,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=b.uuid,C=v.uuid,M=h[P];M===void 0&&(M={},h[P]=M);let I=M[C];I===void 0&&(I=b.clone(),M[C]=I,v.addEventListener("dispose",T)),b=I}if(b.visible=v.visible,b.wireframe=v.wireframe,R===eo?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:y[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=A}return b}function S(E,v,A,R,b,L){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===eo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let M=t.update(E),I=E.material;if(Array.isArray(I)){let O=M.groups;for(let V=0,X=O.length;V<X;V++){let Y=O[V],Q=I[Y.materialIndex];if(Q&&Q.visible){let nt=_(E,Q,R,L);E.onBeforeShadow(i,E,v,A,M,nt,Y),i.renderBufferDirect(A,null,M,nt,E,Y),E.onAfterShadow(i,E,v,A,M,nt,Y)}}}else if(I.visible){let O=_(E,I,R,L);E.onBeforeShadow(i,E,v,A,M,O,null),i.renderBufferDirect(A,null,M,O,E,null),E.onAfterShadow(i,E,v,A,M,O,null)}}let C=E.children;for(let M=0,I=C.length;M<I;M++)S(C[M],v,A,R,b,L)}function T(E){E.target.removeEventListener("dispose",T);for(let A in h){let R=h[A],b=E.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function m_(i,t){function e(){let K=!1,_t=new ge,xt=null,Nt=new ge(0,0,0,0);return{setMask:function(Pt){xt!==Pt&&!K&&(i.colorMask(Pt,Pt,Pt,Pt),xt=Pt)},setLocked:function(Pt){K=Pt},setClear:function(Pt,Ut,ee,_e,Rt){Rt===!0&&(Pt*=_e,Ut*=_e,ee*=_e),_t.set(Pt,Ut,ee,_e),Nt.equals(_t)===!1&&(i.clearColor(Pt,Ut,ee,_e),Nt.copy(_t))},reset:function(){K=!1,xt=null,Nt.set(-1,0,0,0)}}}function n(){let K=!1,_t=!1,xt=null,Nt=null,Pt=null;return{setReversed:function(Ut){if(_t!==Ut){let ee=t.get("EXT_clip_control");Ut?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),_t=Ut;let _e=Pt;Pt=null,this.setClear(_e)}},getReversed:function(){return _t},setTest:function(Ut){Ut?yt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Ut){xt!==Ut&&!K&&(i.depthMask(Ut),xt=Ut)},setFunc:function(Ut){if(_t&&(Ut=u0[Ut]),Nt!==Ut){switch(Ut){case Sc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=Ut}},setLocked:function(Ut){K=Ut},setClear:function(Ut){Pt!==Ut&&(Pt=Ut,_t&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){K=!1,xt=null,Nt=null,Pt=null,_t=!1}}}function s(){let K=!1,_t=null,xt=null,Nt=null,Pt=null,Ut=null,ee=null,_e=null,Rt=null;return{setTest:function(te){K||(te?yt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(te){_t!==te&&!K&&(i.stencilMask(te),_t=te)},setFunc:function(te,ve,Gt){(xt!==te||Nt!==ve||Pt!==Gt)&&(i.stencilFunc(te,ve,Gt),xt=te,Nt=ve,Pt=Gt)},setOp:function(te,ve,Gt){(Ut!==te||ee!==ve||_e!==Gt)&&(i.stencilOp(te,ve,Gt),Ut=te,ee=ve,_e=Gt)},setLocked:function(te){K=te},setClear:function(te){Rt!==te&&(i.clearStencil(te),Rt=te)},reset:function(){K=!1,_t=null,xt=null,Nt=null,Pt=null,Ut=null,ee=null,_e=null,Rt=null}}}let r=new e,o=new n,c=new s,l={},h=new WeakMap,p={},y={},g={},d=new WeakMap,x=[],f=null,u=!1,a=null,m=null,_=null,S=null,T=null,E=null,v=null,A=new Pe(0,0,0),R=0,b=!1,L=null,P=null,C=null,M=null,I=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=X>=2);let Q=null,nt={},ft=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),z=new ge().fromArray(ft),Z=new ge().fromArray(W);function lt(K,_t,xt,Nt){let Pt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(K,Ut),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<xt;ee++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(_t+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Ut}let pt={};pt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),yt(i.DEPTH_TEST),o.setFunc($r),Ge(!1),oe(fu),yt(i.CULL_FACE),ye(ar);function yt(K){p[K]!==!0&&(i.enable(K),p[K]=!0)}function gt(K){p[K]!==!1&&(i.disable(K),p[K]=!1)}function Lt(K,_t){return g[K]!==_t?(i.bindFramebuffer(K,_t),g[K]=_t,K===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=_t),K===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Tt(K,_t){let xt=x,Nt=!1;if(K){xt=d.get(_t),xt===void 0&&(xt=[],d.set(_t,xt));let Pt=K.textures;if(xt.length!==Pt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ee=Pt.length;Ut<ee;Ut++)xt[Ut]=i.COLOR_ATTACHMENT0+Ut;xt.length=Pt.length,Nt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(xt)}function Xt(K){return f!==K?(i.useProgram(K),f=K,!0):!1}let ie={[cr]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};ie[Od]=i.MIN,ie[kd]=i.MAX;let Zt={[Bd]:i.ZERO,[il]:i.ONE,[zd]:i.SRC_COLOR,[gu]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(K,_t,xt,Nt,Pt,Ut,ee,_e,Rt,te){if(K===ar){u===!0&&(gt(i.BLEND),u=!1);return}if(u===!1&&(yt(i.BLEND),u=!0),K!==nl){if(K!==a||te!==b){if((m!==cr||T!==cr)&&(i.blendEquation(i.FUNC_ADD),m=cr,T=cr),te)switch(K){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",K);break}else switch(K){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",K);break}_=null,S=null,E=null,v=null,A.set(0,0,0),R=0,a=K,b=te}return}Pt=Pt||_t,Ut=Ut||xt,ee=ee||Nt,(_t!==m||Pt!==T)&&(i.blendEquationSeparate(ie[_t],ie[Pt]),m=_t,T=Pt),(xt!==_||Nt!==S||Ut!==E||ee!==v)&&(i.blendFuncSeparate(Zt[xt],Zt[Nt],Zt[Ut],Zt[ee]),_=xt,S=Nt,E=Ut,v=ee),(_e.equals(A)===!1||Rt!==R)&&(i.blendColor(_e.r,_e.g,_e.b,Rt),A.copy(_e),R=Rt),a=K,b=!1}function Ee(K,_t){K.side===Sn?gt(i.CULL_FACE):yt(i.CULL_FACE);let xt=K.side===Xn;_t&&(xt=!xt),Ge(xt),K.blending===no&&K.transparent===!1?ye(ar):ye(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Nt=K.stencilWrite;c.setTest(Nt),Nt&&(c.setMask(K.stencilWriteMask),c.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),c.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),on(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(K){L!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),L=K)}function oe(K){K!==Ld?(yt(i.CULL_FACE),K!==P&&(K===fu?i.cullFace(i.BACK):K===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),P=K}function Ke(K){K!==C&&(V&&i.lineWidth(K),C=K)}function on(K,_t,xt){K?(yt(i.POLYGON_OFFSET_FILL),(M!==_t||I!==xt)&&(M=_t,I=xt,o.getReversed()&&(_t=-_t,xt=-xt),i.polygonOffset(_t,xt))):gt(i.POLYGON_OFFSET_FILL)}function yn(K){K?yt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Gn(K){K===void 0&&(K=i.TEXTURE0+O-1),Q!==K&&(i.activeTexture(K),Q=K)}function Nn(K,_t,xt){xt===void 0&&(Q===null?xt=i.TEXTURE0+O-1:xt=Q);let Nt=nt[xt];Nt===void 0&&(Nt={type:void 0,texture:void 0},nt[xt]=Nt),(Nt.type!==K||Nt.texture!==_t)&&(Q!==xt&&(i.activeTexture(xt),Q=xt),i.bindTexture(K,_t||pt[K]),Nt.type=K,Nt.texture=_t)}function rt(){let K=nt[Q];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Kn(){try{i.compressedTexImage2D(...arguments)}catch(K){fe("WebGLState:",K)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(K){fe("WebGLState:",K)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(K){fe("WebGLState:",K)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(K){fe("WebGLState:",K)}}function fn(){try{i.compressedTexSubImage2D(...arguments)}catch(K){fe("WebGLState:",K)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(K){fe("WebGLState:",K)}}function he(){try{i.texStorage2D(...arguments)}catch(K){fe("WebGLState:",K)}}function q(){try{i.texStorage3D(...arguments)}catch(K){fe("WebGLState:",K)}}function U(){try{i.texImage2D(...arguments)}catch(K){fe("WebGLState:",K)}}function ct(){try{i.texImage3D(...arguments)}catch(K){fe("WebGLState:",K)}}function Ct(K){return y[K]!==void 0?y[K]:i.getParameter(K)}function ut(K,_t){y[K]!==_t&&(i.pixelStorei(K,_t),y[K]=_t)}function It(K){z.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),z.copy(K))}function kt(K){Z.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Z.copy(K))}function mt(K,_t){let xt=h.get(_t);xt===void 0&&(xt=new WeakMap,h.set(_t,xt));let Nt=xt.get(K);Nt===void 0&&(Nt=i.getUniformBlockIndex(_t,K.name),i.uniformBlockBinding(_t,Nt,Nt),xt.set(K,Nt))}function bt(K,_t,xt){let Pt=h.get(_t).get(K);l[Pt]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,xt),l[Pt]=xt)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},y={},Q=null,nt={},g={},l={},d=new WeakMap,x=[],f=null,u=!1,a=null,m=null,_=null,S=null,T=null,E=null,v=null,A=new Pe(0,0,0),R=0,b=!1,L=null,P=null,C=null,M=null,I=null,z.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:yt,disable:gt,bindFramebuffer:Lt,drawBuffers:Tt,useProgram:Xt,setBlending:ye,setMaterial:Ee,setFlipSided:Ge,setCullFace:oe,setLineWidth:Ke,setPolygonOffset:on,setScissorTest:yn,activeTexture:Gn,bindTexture:Nn,unbindTexture:rt,compressedTexImage2D:Kn,compressedTexImage3D:$e,texImage2D:U,texImage3D:ct,pixelStorei:ut,getParameter:Ct,updateUBOMapping:mt,uniformBlockBinding:bt,texStorage2D:he,texStorage3D:q,texSubImage2D:Ze,texSubImage3D:Vt,compressedTexSubImage2D:fn,compressedTexSubImage3D:ae,scissor:It,viewport:kt,reset:Ot}}function g_(i,t,e,n,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xe,p=new WeakMap,y=new Set,g,d=new WeakMap,x=new Set,f=new FinalizationRegistry(q=>x.delete(q)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function a(q,U){return u?new OffscreenCanvas(q,U):Vo("canvas")}function m(q,U,ct){let Ct=1,ut=he(q);if((ut.width>ct||ut.height>ct)&&(Ct=ct/Math.max(ut.width,ut.height)),Ct<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){let It=Math.floor(Ct*ut.width),kt=Math.floor(Ct*ut.height);g===void 0&&(g=a(It,kt));let mt=U?a(It,kt):g;return mt.width=It,mt.height=kt,mt.getContext("2d").drawImage(q,0,0,It,kt),le("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+It+"x"+kt+")."),mt}else return"data"in q&&le("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),q;return q}function _(q){return q.generateMipmaps}function S(q){i.generateMipmap(q)}function T(q){return q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?i.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(q,U,ct,Ct,ut,It=!1){if(q!==null){if(i[q]!==void 0)return i[q];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let kt;Ct&&(kt=t.get("EXT_texture_norm16"),kt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=U;if(U===i.RED&&(ct===i.FLOAT&&(mt=i.R32F),ct===i.HALF_FLOAT&&(mt=i.R16F),ct===i.UNSIGNED_BYTE&&(mt=i.R8),ct===i.UNSIGNED_SHORT&&kt&&(mt=kt.R16_EXT),ct===i.SHORT&&kt&&(mt=kt.R16_SNORM_EXT)),U===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.R8UI),ct===i.UNSIGNED_SHORT&&(mt=i.R16UI),ct===i.UNSIGNED_INT&&(mt=i.R32UI),ct===i.BYTE&&(mt=i.R8I),ct===i.SHORT&&(mt=i.R16I),ct===i.INT&&(mt=i.R32I)),U===i.RG&&(ct===i.FLOAT&&(mt=i.RG32F),ct===i.HALF_FLOAT&&(mt=i.RG16F),ct===i.UNSIGNED_BYTE&&(mt=i.RG8),ct===i.UNSIGNED_SHORT&&kt&&(mt=kt.RG16_EXT),ct===i.SHORT&&kt&&(mt=kt.RG16_SNORM_EXT)),U===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(mt=i.RG16UI),ct===i.UNSIGNED_INT&&(mt=i.RG32UI),ct===i.BYTE&&(mt=i.RG8I),ct===i.SHORT&&(mt=i.RG16I),ct===i.INT&&(mt=i.RG32I)),U===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),ct===i.UNSIGNED_INT&&(mt=i.RGB32UI),ct===i.BYTE&&(mt=i.RGB8I),ct===i.SHORT&&(mt=i.RGB16I),ct===i.INT&&(mt=i.RGB32I)),U===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(mt=i.RGBA32UI),ct===i.BYTE&&(mt=i.RGBA8I),ct===i.SHORT&&(mt=i.RGBA16I),ct===i.INT&&(mt=i.RGBA32I)),U===i.RGB&&(ct===i.UNSIGNED_SHORT&&kt&&(mt=kt.RGB16_EXT),ct===i.SHORT&&kt&&(mt=kt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),U===i.RGBA){let bt=It?Bo:Re.getTransfer(ut);ct===i.FLOAT&&(mt=i.RGBA32F),ct===i.HALF_FLOAT&&(mt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(mt=bt===He?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&kt&&(mt=kt.RGBA16_EXT),ct===i.SHORT&&kt&&(mt=kt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(q,U){let ct;return q?U===null||U===Ei||U===hr?ct=i.DEPTH24_STENCIL8:U===hi?ct=i.DEPTH32F_STENCIL8:U===Us&&(ct=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Ei||U===hr?ct=i.DEPTH_COMPONENT24:U===hi?ct=i.DEPTH_COMPONENT32F:U===Us&&(ct=i.DEPTH_COMPONENT16),ct}function A(q,U){return _(q)===!0||q.isFramebufferTexture&&q.minFilter!==un&&q.minFilter!==Ye?Math.log2(Math.max(U.width,U.height))+1:q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?U.mipmaps.length:1}function R(q){let U=new WeakRef(q);n.get(q).__ref=U,x.add(U),f.register(q,U,U)}function b(q){let U=n.get(q).__ref;U!==void 0&&(x.delete(U),f.unregister(U))}function L(q){C(q.target)}function P(q){M(q.target)}function C(q){q.removeEventListener("dispose",L),b(q),O(q),q.isVideoTexture&&p.delete(q),q.isHTMLTexture&&y.delete(q)}function M(q){q.removeEventListener("dispose",P),b(q),X(q)}function I(){for(let q of x){let U=q.deref();U!==void 0&&(U.isRenderTarget===!0?M(U):C(U))}x.clear(),y.clear()}function O(q){let U=n.get(q);if(U.__webglInit===void 0)return;let ct=q.source,Ct=d.get(ct);if(Ct){let ut=Ct[U.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&V(q),Object.keys(Ct).length===0&&d.delete(ct)}n.remove(q)}function V(q){let U=n.get(q);i.deleteTexture(U.__webglTexture);let ct=q.source,Ct=d.get(ct);delete Ct[U.__cacheKey],o.memory.textures--}function X(q){let U=n.get(q);U.__depthDisposeCallback&&U.__depthDisposeCallback();let ct=q.depthTexture;if(ct&&ct.renderTarget===q&&C(ct),q.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(U.__webglFramebuffer[ut]))for(let It=0;It<U.__webglFramebuffer[ut].length;It++)i.deleteFramebuffer(U.__webglFramebuffer[ut][It]);else i.deleteFramebuffer(U.__webglFramebuffer[ut]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[ut])}else{if(Array.isArray(U.__webglFramebuffer))for(let ut=0;ut<U.__webglFramebuffer.length;ut++)i.deleteFramebuffer(U.__webglFramebuffer[ut]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ut=0;ut<U.__webglColorRenderbuffer.length;ut++)U.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[ut]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let Ct=q.textures;for(let ut=0,It=Ct.length;ut<It;ut++){let kt=n.get(Ct[ut]);kt.__webglTexture&&(i.deleteTexture(kt.__webglTexture),o.memory.textures--),n.remove(Ct[ut])}n.remove(q)}let Y=0;function Q(){Y=0}function nt(){return Y}function ft(q){Y=q}function W(){let q=Y;return q>=s.maxTextures&&le("WebGLTextures: Trying to use "+(q+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,q}function z(q){let U=[];return U.push(q.wrapS),U.push(q.wrapT),U.push(q.wrapR||0),U.push(q.magFilter),U.push(q.minFilter),U.push(q.anisotropy),U.push(q.internalFormat),U.push(q.format),U.push(q.type),U.push(q.generateMipmaps),U.push(q.mipmapsAutoUpdate),U.push(q.premultiplyAlpha),U.push(q.flipY),U.push(q.unpackAlignment),U.push(q.colorSpace),U.join()}function Z(q,U){let ct=n.get(q);if(q.isVideoTexture&&fn(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&ct.__version!==q.version){let Ct=q.image;if(Ct===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(ct,q,U);return}}else q.isExternalTexture&&(ct.__webglTexture=q.sourceTexture?q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+U)}function lt(q,U){let ct=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&ct.__version!==q.version){Ee(ct,q,U);return}else q.isExternalTexture&&(ct.__webglTexture=q.sourceTexture?q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+U)}function pt(q,U){let ct=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&ct.__version!==q.version){Ee(ct,q,U);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+U)}function yt(q,U){let ct=n.get(q);if(q.version>0&&ct.__version!==q.version){Ge(ct,q,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+U)}let gt={[Es]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Rc]:i.MIRRORED_REPEAT},Lt={[un]:i.NEAREST,[Qd]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Tt={[i0]:i.NEVER,[Du]:i.ALWAYS,[s0]:i.LESS,[ha]:i.LEQUAL,[r0]:i.EQUAL,[Nu]:i.GEQUAL,[o0]:i.GREATER,[a0]:i.NOTEQUAL};function Xt(q,U){if(U.type===hi&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===Ye||U.magFilter===ol||U.magFilter===ia||U.magFilter===gi||U.minFilter===Ye||U.minFilter===ol||U.minFilter===ia||U.minFilter===gi)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(q,i.TEXTURE_WRAP_S,gt[U.wrapS]),i.texParameteri(q,i.TEXTURE_WRAP_T,gt[U.wrapT]),(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(q,i.TEXTURE_WRAP_R,gt[U.wrapR]),i.texParameteri(q,i.TEXTURE_MAG_FILTER,Lt[U.magFilter]),i.texParameteri(q,i.TEXTURE_MIN_FILTER,Lt[U.minFilter]),U.compareFunction&&(i.texParameteri(q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(q,i.TEXTURE_COMPARE_FUNC,Tt[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===un||U.minFilter!==ia&&U.minFilter!==gi||U.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(q,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function ie(q,U){let ct=!1;q.__webglInit===void 0&&(q.__webglInit=!0,U.addEventListener("dispose",L),R(U));let Ct=U.source,ut=d.get(Ct);ut===void 0&&(ut={},d.set(Ct,ut));let It=z(U);if(It!==q.__cacheKey){ut[It]===void 0&&(ut[It]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),ut[It].usedTimes++;let kt=ut[q.__cacheKey];kt!==void 0&&(ut[q.__cacheKey].usedTimes--,kt.usedTimes===0&&V(U)),q.__cacheKey=It,q.__webglTexture=ut[It].texture}return ct}function Zt(q,U,ct){return Math.floor(Math.floor(q/ct)/U)}function ye(q,U,ct,Ct){let It=q.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,ct,Ct,U.data);else{It.sort((K,_t)=>K.start-_t.start);let kt=0;for(let K=1;K<It.length;K++){let _t=It[kt],xt=It[K],Nt=_t.start+_t.count,Pt=Zt(xt.start,U.width,4),Ut=Zt(_t.start,U.width,4);xt.start<=Nt+1&&Pt===Ut&&Zt(xt.start+xt.count-1,U.width,4)===Pt?_t.count=Math.max(_t.count,xt.start+xt.count-_t.start):(++kt,It[kt]=xt)}It.length=kt+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let K=0,_t=It.length;K<_t;K++){let xt=It[K],Nt=Math.floor(xt.start/4),Pt=Math.ceil(xt.count/4),Ut=Nt%U.width,ee=Math.floor(Nt/U.width),_e=Pt,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,ee),e.texSubImage2D(i.TEXTURE_2D,0,Ut,ee,_e,Rt,ct,Ct,U.data)}q.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function Ee(q,U,ct){let Ct=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(Ct=i.TEXTURE_3D);let ut=ie(q,U),It=U.source;e.bindTexture(Ct,q.__webglTexture,i.TEXTURE0+ct);let kt=n.get(It);if(It.version!==kt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let Rt=Re.getPrimaries(Re.workingColorSpace),te=U.colorSpace===ui?null:Re.getPrimaries(U.colorSpace),ve=U.colorSpace===ui||Rt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment);let bt=m(U.image,!1,s.maxTextureSize);bt=ae(U,bt);let Ot=r.convert(U.format,U.colorSpace),K=r.convert(U.type),_t=E(U.internalFormat,Ot,K,U.normalized,U.colorSpace,U.isVideoTexture);Xt(Ct,U);let xt,Nt=U.mipmaps,Pt=U.isVideoTexture!==!0,Ut=kt.__version===void 0||ut===!0,ee=It.dataReady,_e=A(U,bt);if(U.isDepthTexture)_t=v(U.format===ss,U.type),Ut&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,_t,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,_t,bt.width,bt.height,0,Ot,K,null));else if(U.isDataTexture)if(Nt.length>0){Pt&&Ut&&e.texStorage2D(i.TEXTURE_2D,_e,_t,Nt[0].width,Nt[0].height);for(let Rt=0,te=Nt.length;Rt<te;Rt++)xt=Nt[Rt],Pt?ee&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,xt.width,xt.height,Ot,K,xt.data):e.texImage2D(i.TEXTURE_2D,Rt,_t,xt.width,xt.height,0,Ot,K,xt.data);U.generateMipmaps=!1}else Pt?(Ut&&e.texStorage2D(i.TEXTURE_2D,_e,_t,bt.width,bt.height),ee&&ye(U,bt,Ot,K)):e.texImage2D(i.TEXTURE_2D,0,_t,bt.width,bt.height,0,Ot,K,bt.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Pt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,_t,Nt[0].width,Nt[0].height,bt.depth);for(let Rt=0,te=Nt.length;Rt<te;Rt++)if(xt=Nt[Rt],U.format!==In)if(Ot!==null)if(Pt){if(ee)if(U.layerUpdates.size>0){let ve=Bu(xt.width,xt.height,U.format,U.type);for(let Gt of U.layerUpdates){let De=xt.data.subarray(Gt*ve/xt.data.BYTES_PER_ELEMENT,(Gt+1)*ve/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,Gt,xt.width,xt.height,1,Ot,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,xt.width,xt.height,bt.depth,Ot,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,_t,xt.width,xt.height,bt.depth,0,xt.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?ee&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,xt.width,xt.height,bt.depth,Ot,K,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,_t,xt.width,xt.height,bt.depth,0,Ot,K,xt.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{Pt&&Ut&&e.texStorage2D(i.TEXTURE_2D,_e,_t,Nt[0].width,Nt[0].height);for(let Rt=0,te=Nt.length;Rt<te;Rt++)xt=Nt[Rt],U.format!==In?Ot!==null?Pt?ee&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,xt.width,xt.height,Ot,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,_t,xt.width,xt.height,0,xt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?ee&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,xt.width,xt.height,Ot,K,xt.data):e.texImage2D(i.TEXTURE_2D,Rt,_t,xt.width,xt.height,0,Ot,K,xt.data)}else if(U.isDataArrayTexture)if(Pt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,_t,bt.width,bt.height,bt.depth),ee)if(U.layerUpdates.size>0){let Rt=Bu(bt.width,bt.height,U.format,U.type);for(let te of U.layerUpdates){let ve=bt.data.subarray(te*Rt/bt.data.BYTES_PER_ELEMENT,(te+1)*Rt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,bt.width,bt.height,1,Ot,K,ve)}U.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Ot,K,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,bt.width,bt.height,bt.depth,0,Ot,K,bt.data);else if(U.isData3DTexture)Pt?(Ut&&e.texStorage3D(i.TEXTURE_3D,_e,_t,bt.width,bt.height,bt.depth),ee&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Ot,K,bt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,bt.width,bt.height,bt.depth,0,Ot,K,bt.data);else if(U.isFramebufferTexture){if(Ut)if(Pt)e.texStorage2D(i.TEXTURE_2D,_e,_t,bt.width,bt.height);else{let Rt=bt.width,te=bt.height;for(let ve=0;ve<_e;ve++)e.texImage2D(i.TEXTURE_2D,ve,_t,Rt,te,0,Ot,K,null),Rt>>=1,te>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in i){let Rt=i.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),bt.parentNode!==Rt){Rt.appendChild(bt),y.add(U),Rt.onpaint=te=>{let ve=te.changedElements;for(let Gt of y)ve.includes(Gt.image)&&(Gt.needsUpdate=!0)},Rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,bt);else{let ve=i.RGBA,Gt=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,Gt,De,bt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Pt&&Ut){let Rt=he(Nt[0]);e.texStorage2D(i.TEXTURE_2D,_e,_t,Rt.width,Rt.height)}for(let Rt=0,te=Nt.length;Rt<te;Rt++)xt=Nt[Rt],Pt?ee&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Ot,K,xt):e.texImage2D(i.TEXTURE_2D,Rt,_t,Ot,K,xt);U.generateMipmaps=!1}else if(Pt){if(Ut){let Rt=he(bt);e.texStorage2D(i.TEXTURE_2D,_e,_t,Rt.width,Rt.height)}ee&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,K,bt)}else e.texImage2D(i.TEXTURE_2D,0,_t,Ot,K,bt);_(U)&&U.mipmapsAutoUpdate===!0&&S(Ct),kt.__version=It.version,U.onUpdate&&U.onUpdate(U)}q.__version=U.version}function Ge(q,U,ct){if(U.image.length!==6)return;let Ct=ie(q,U),ut=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+ct);let It=n.get(ut);if(ut.version!==It.__version||Ct===!0){e.activeTexture(i.TEXTURE0+ct);let kt=Re.getPrimaries(Re.workingColorSpace),mt=U.colorSpace===ui?null:Re.getPrimaries(U.colorSpace),bt=U.colorSpace===ui||kt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Ot=U.isCompressedTexture||U.image[0].isCompressedTexture,K=U.image[0]&&U.image[0].isDataTexture,_t=[];for(let Gt=0;Gt<6;Gt++)!Ot&&!K?_t[Gt]=m(U.image[Gt],!0,s.maxCubemapSize):_t[Gt]=K?U.image[Gt].image:U.image[Gt],_t[Gt]=ae(U,_t[Gt]);let xt=_t[0],Nt=r.convert(U.format,U.colorSpace),Pt=r.convert(U.type),Ut=E(U.internalFormat,Nt,Pt,U.normalized,U.colorSpace),ee=U.isVideoTexture!==!0,_e=It.__version===void 0||Ct===!0,Rt=ut.dataReady,te=A(U,xt);Xt(i.TEXTURE_CUBE_MAP,U);let ve;if(U.isDepthTexture){if(Ut=v(U.format===ss,U.type),_e)if(ee)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,xt.width,xt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,xt.width,xt.height,0,Nt,Pt,null)}else if(Ot){ee&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ut,xt.width,xt.height);for(let Gt=0;Gt<6;Gt++){ve=_t[Gt].mipmaps;for(let De=0;De<ve.length;De++){let an=ve[De];U.format!==In?Nt!==null?ee?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De,0,0,an.width,an.height,Nt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De,Ut,an.width,an.height,0,an.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De,0,0,an.width,an.height,Nt,Pt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De,Ut,an.width,an.height,0,Nt,Pt,an.data)}}}else{if(ve=U.mipmaps,ee&&_e){ve.length>0&&te++;let Gt=he(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ut,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(K){ee?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,_t[Gt].width,_t[Gt].height,Nt,Pt,_t[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,_t[Gt].width,_t[Gt].height,0,Nt,Pt,_t[Gt].data);for(let De=0;De<ve.length;De++){let _i=ve[De].image[Gt].image;ee?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De+1,0,0,_i.width,_i.height,Nt,Pt,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De+1,Ut,_i.width,_i.height,0,Nt,Pt,_i.data)}}else{ee?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Nt,Pt,_t[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,Nt,Pt,_t[Gt]);for(let De=0;De<ve.length;De++){let an=ve[De];ee?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De+1,0,0,Nt,Pt,an.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,De+1,Ut,Nt,Pt,an.image[Gt])}}}_(U)&&U.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),It.__version=ut.version,U.onUpdate&&U.onUpdate(U)}q.__version=U.version}function oe(q,U,ct,Ct,ut,It){let kt=r.convert(ct.format,ct.colorSpace),mt=r.convert(ct.type),bt=E(ct.internalFormat,kt,mt,ct.normalized,ct.colorSpace),Ot=n.get(U),K=n.get(ct);if(K.__renderTarget=U,!Ot.__hasExternalTextures){let _t=Math.max(1,U.width>>It),xt=Math.max(1,U.height>>It);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,It,bt,_t,xt,U.depth,0,kt,mt,null):e.texImage2D(ut,It,bt,_t,xt,0,kt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,q),Vt(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,K.__webglTexture,0,Ze(U)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,K.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(q,U,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,q),U.depthBuffer){let Ct=U.depthTexture,ut=Ct&&Ct.isDepthTexture?Ct.type:null,It=v(U.stencilBuffer,ut),kt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(U),It,U.width,U.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(U),It,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,It,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,q)}else{let Ct=U.textures;for(let ut=0;ut<Ct.length;ut++){let It=Ct[ut],kt=r.convert(It.format,It.colorSpace),mt=r.convert(It.type),bt=E(It.internalFormat,kt,mt,It.normalized,It.colorSpace);Vt(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(U),bt,U.width,U.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(U),bt,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,bt,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(q,U,ct){let Ct=U.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,q),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(U.depthTexture);ut.__renderTarget=U;let It=Ct?U.depthTexture.image[0]:U.depthTexture.image;(!ut.__webglTexture||It.width!==U.width||It.height!==U.height)&&(It.width=U.width,It.height=U.height,U.depthTexture.needsUpdate=!0),Ct?yt(U.depthTexture,0):Z(U.depthTexture,0);let kt=ut.__webglTexture,mt=Ze(U),bt=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Ot=U.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(U.depthTexture.format===ns)Vt(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,bt,kt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,bt,kt,0);else if(U.depthTexture.format===ss)Vt(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,bt,kt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,bt,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(q){let U=n.get(q),ct=q.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==q.depthTexture){let Ct=q.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),Ct){let ut=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,Ct.removeEventListener("dispose",ut)};Ct.addEventListener("dispose",ut),U.__depthDisposeCallback=ut}U.__boundDepthTexture=Ct}if(q.depthTexture&&!U.__autoAllocateDepthBuffer)if(ct)for(let Ct=0;Ct<6;Ct++)on(U.__webglFramebuffer[Ct],q,Ct);else q.texture.mipmaps.length>0?on(U.__webglFramebuffer[0],q,0):on(U.__webglFramebuffer,q,0);else if(ct){U.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[Ct]),U.__webglDepthbuffer[Ct]===void 0)U.__webglDepthbuffer[Ct]=i.createRenderbuffer(),Ke(U.__webglDepthbuffer[Ct],q,!1);else{let ut=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=U.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,It)}}else if(q.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),Ke(U.__webglDepthbuffer,q,!1);else{let ut=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(q,U,ct){let Ct=n.get(q);U!==void 0&&oe(Ct.__webglFramebuffer,q,q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&yn(q)}function Nn(q){let U=q.texture,ct=n.get(q),Ct=n.get(U);q.addEventListener("dispose",P),R(q);let ut=q.textures,It=q.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=U.version,o.memory.textures++),It){ct.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(U.mipmaps.length>0){ct.__webglFramebuffer[mt]=[];for(let bt=0;bt<U.mipmaps.length;bt++)ct.__webglFramebuffer[mt][bt]=i.createFramebuffer()}else ct.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(U.mipmaps.length>0){ct.__webglFramebuffer=[];for(let mt=0;mt<U.mipmaps.length;mt++)ct.__webglFramebuffer[mt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(kt)for(let mt=0,bt=ut.length;mt<bt;mt++){let Ot=n.get(ut[mt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(q.samples>0&&Vt(q)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let mt=0;mt<ut.length;mt++){let bt=ut[mt];ct.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[mt]);let Ot=r.convert(bt.format,bt.colorSpace),K=r.convert(bt.type),_t=E(bt.internalFormat,Ot,K,bt.normalized,bt.colorSpace,q.isXRRenderTarget===!0),xt=Ze(q);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,_t,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),q.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(ct.__webglDepthRenderbuffer,q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,U);for(let mt=0;mt<6;mt++)if(U.mipmaps.length>0)for(let bt=0;bt<U.mipmaps.length;bt++)oe(ct.__webglFramebuffer[mt][bt],q,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else oe(ct.__webglFramebuffer[mt],q,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);_(U)?S(i.TEXTURE_CUBE_MAP):U.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let mt=0,bt=ut.length;mt<bt;mt++){let Ot=ut[mt],K=n.get(Ot),_t=i.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(_t=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,K.__webglTexture),Xt(_t,Ot),oe(ct.__webglFramebuffer,q,Ot,i.COLOR_ATTACHMENT0+mt,_t,0),_(Ot)&&S(_t)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(mt=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Ct.__webglTexture),Xt(mt,U),U.mipmaps.length>0)for(let bt=0;bt<U.mipmaps.length;bt++)oe(ct.__webglFramebuffer[bt],q,U,i.COLOR_ATTACHMENT0,mt,bt);else oe(ct.__webglFramebuffer,q,U,i.COLOR_ATTACHMENT0,mt,0);_(U)?S(mt):U.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}q.depthBuffer&&yn(q)}function rt(q){let U=q.textures;for(let ct=0,Ct=U.length;ct<Ct;ct++){let ut=U[ct];if(_(ut)&&ut.mipmapsAutoUpdate===!0){let It=T(q),kt=n.get(ut).__webglTexture;e.bindTexture(It,kt),S(It),e.unbindTexture()}}}let Kn=[];function $e(q){if(q.samples>0){if(Vt(q)===!1){let U=q.textures,ct=q.width,Ct=q.height,ut=i.COLOR_BUFFER_BIT,It=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(q),mt=U.length>1;if(mt)for(let Ot=0;Ot<U.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),q.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<U.length;Ot++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let K=n.get(U[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,ct,Ct,0,0,ct,Ct,ut,i.NEAREST),l===!0&&(Kn.length=0,Kn.push(i.COLOR_ATTACHMENT0+Ot),q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&Kn.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ot=0;Ot<U.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let K=n.get(U[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&l){let U=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Ze(q){return Math.min(s.maxSamples,q.samples)}function Vt(q){let U=n.get(q);return q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function fn(q){let U=o.render.frame;p.get(q)!==U&&(p.set(q,U),q.update())}function ae(q,U){let ct=q.colorSpace,Ct=q.format,ut=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||ct!==rr&&ct!==ui&&(Re.getTransfer(ct)===He?(Ct!==In||ut!==hn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",ct)),U}function he(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(h.width=q.naturalWidth||q.width,h.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(h.width=q.displayWidth,h.height=q.displayHeight):(h.width=q.width,h.height=q.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=Q,this.getTextureUnits=nt,this.setTextureUnits=ft,this.setTexture2D=Z,this.setTexture2DArray=lt,this.setTexture3D=pt,this.setTextureCube=yt,this.rebindTextures=Gn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Vt,this.dispose=I}function v_(i,t){function e(n,s=ui){let r,o=Re.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Eu)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Iu)return i.RGB;if(n===In)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Yn)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===xl||n===yl||n===_l||n===Ml||n===ca||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===xl)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Fl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===kl||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Vl||n===la||n===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Vi({vertexShader:x_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new jo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,c="local-floor",l=1,h=null,p=null,y=null,g=null,d=null,x=null,f=typeof XRWebGLBinding<"u",u=new Qu,a={},m=e.getContextAttributes(),_=null,S=null,T=[],E=[],v=new xe,A=null,R=null,b=new Pn;b.viewport=new ge;let L=new Pn;L.viewport=new ge;let P=[b,L],C=new tl,M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=T[z];return Z===void 0&&(Z=new jr,T[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=T[z];return Z===void 0&&(Z=new jr,T[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=T[z];return Z===void 0&&(Z=new jr,T[z]=Z),Z.getHandSpace()};function O(z){let Z=E.indexOf(z.inputSource);if(Z===-1)return;let lt=T[Z];lt!==void 0&&(lt.update(z.inputSource,z.frame,h||o),lt.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let z=0;z<T.length;z++){let Z=E[z];Z!==null&&(E[z]=null,T[z].disconnect(Z))}M=null,I=null,u.reset();for(let z in a)delete a[z];if(t.setRenderTarget(_),d=null,g=null,y=null,s=null,S=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){c=z,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(z){h=z},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return y===null&&f&&(y=new XRWebGLBinding(s,e)),y},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,pt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?ss:ns,pt=m.stencil?hr:Ei);let gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};y=this.getBinding(),g=y.createProjectionLayer(gt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),S=new pn(g.textureWidth,g.textureHeight,{format:In,type:hn,depthTexture:new ai(g.textureWidth,g.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new pn(d.framebufferWidth,d.framebufferHeight,{format:In,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(c),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function X(z){for(let Z=0;Z<z.removed.length;Z++){let lt=z.removed[Z],pt=E.indexOf(lt);pt>=0&&(E[pt]=null,T[pt].disconnect(lt))}for(let Z=0;Z<z.added.length;Z++){let lt=z.added[Z],pt=E.indexOf(lt);if(pt===-1){for(let gt=0;gt<T.length;gt++)if(gt>=E.length){E.push(lt),pt=gt;break}else if(E[gt]===null){E[gt]=lt,pt=gt;break}if(pt===-1)break}let yt=T[pt];yt&&yt.connect(lt)}}function Y(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Z=z.near,lt=z.far;u.texture!==null&&(u.depthNear>0&&(Z=u.depthNear),u.depthFar>0&&(lt=u.depthFar)),C.near=L.near=b.near=Z,C.far=L.far=b.far=lt,(M!==C.near||I!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),M=C.near,I=C.far),C.layers.mask=z.layers.mask|6,b.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let pt=z.parent,yt=C.cameras;Y(C,pt);for(let gt=0;gt<yt.length;gt++)Y(yt[gt],pt);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),Q(z,C,pt)};function Q(z,Z,lt){lt===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(lt.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ic*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(g===null&&d===null))return l},this.setFoveation=function(z){l=z,g!==null&&(g.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(C)},this.getCameraTexture=function(z){return a[z]};let nt=null;function ft(z,Z){if(p=Z.getViewerPose(h||o),x=Z,p!==null){let lt=p.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let pt=!1;lt.length!==C.cameras.length&&(C.cameras.length=0,pt=!0);for(let Tt=0;Tt<lt.length;Tt++){let Xt=lt[Tt],ie=null;if(d!==null)ie=d.getViewport(Xt);else{let ye=y.getViewSubImage(g,Xt);ie=ye.viewport,Tt===0&&(t.setRenderTargetTextures(S,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(S))}let Zt=P[Tt];Zt===void 0&&(Zt=new Pn,Zt.layers.enable(Tt),Zt.viewport=new ge,P[Tt]=Zt),Zt.matrix.fromArray(Xt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Xt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ie.x,ie.y,ie.width,ie.height),Tt===0&&(C.matrix.copy(Zt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),pt===!0&&C.cameras.push(Zt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){y=n.getBinding();let Tt=y.getDepthInformation(lt[0]);Tt&&Tt.isValid&&Tt.texture&&u.init(Tt,s.renderState)}if(yt&&yt.includes("camera-access")&&f){t.state.unbindTexture(),y=n.getBinding();for(let Tt=0;Tt<lt.length;Tt++){let Xt=lt[Tt].camera;if(Xt){let ie=a[Xt];ie||(ie=new Jo,a[Xt]=ie);let Zt=y.getCameraImage(Xt);ie.sourceTexture=Zt}}}}for(let lt=0;lt<T.length;lt++){let pt=E[lt],yt=T[lt];pt!==null&&yt!==void 0&&yt.update(pt,Z,h||o)}nt&&nt(z,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let W=new z0;W.setAnimationLoop(ft),this.setAnimationLoop=function(z){nt=z},this.dispose=function(){}}},__=new Oe,Z0=new me;Z0.set(-1,0,0,0,1,0,0,0,1);function M_(i,t){function e(u,a){u.matrixAutoUpdate===!0&&u.updateMatrix(),a.value.copy(u.matrix)}function n(u,a){a.color.getRGB(u.fogColor.value,Uu(i)),a.isFog?(u.fogNear.value=a.near,u.fogFar.value=a.far):a.isFogExp2&&(u.fogDensity.value=a.density)}function s(u,a,m,_,S){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?r(u,a):a.isMeshLambertMaterial?(r(u,a),a.envMap&&(u.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(r(u,a),y(u,a)):a.isMeshPhongMaterial?(r(u,a),p(u,a),a.envMap&&(u.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(r(u,a),g(u,a),a.isMeshPhysicalMaterial&&d(u,a,S)):a.isMeshMatcapMaterial?(r(u,a),x(u,a)):a.isMeshDepthMaterial?r(u,a):a.isMeshDistanceMaterial?(r(u,a),f(u,a)):a.isMeshNormalMaterial?r(u,a):a.isLineBasicMaterial?(o(u,a),a.isLineDashedMaterial&&c(u,a)):a.isPointsMaterial?l(u,a,m,_):a.isSpriteMaterial?h(u,a):a.isShadowMaterial?(u.color.value.copy(a.color),u.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}function r(u,a){u.opacity.value=a.opacity,a.color&&u.diffuse.value.copy(a.color),a.emissive&&u.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(u.map.value=a.map,e(a.map,u.mapTransform)),a.alphaMap&&(u.alphaMap.value=a.alphaMap,e(a.alphaMap,u.alphaMapTransform)),a.bumpMap&&(u.bumpMap.value=a.bumpMap,e(a.bumpMap,u.bumpMapTransform),u.bumpScale.value=a.bumpScale,a.side===Xn&&(u.bumpScale.value*=-1)),a.normalMap&&(u.normalMap.value=a.normalMap,e(a.normalMap,u.normalMapTransform),u.normalScale.value.copy(a.normalScale),a.side===Xn&&u.normalScale.value.negate()),a.displacementMap&&(u.displacementMap.value=a.displacementMap,e(a.displacementMap,u.displacementMapTransform),u.displacementScale.value=a.displacementScale,u.displacementBias.value=a.displacementBias),a.emissiveMap&&(u.emissiveMap.value=a.emissiveMap,e(a.emissiveMap,u.emissiveMapTransform)),a.specularMap&&(u.specularMap.value=a.specularMap,e(a.specularMap,u.specularMapTransform)),a.alphaTest>0&&(u.alphaTest.value=a.alphaTest);let m=t.get(a),_=m.envMap,S=m.envMapRotation;_&&(u.envMap.value=_,u.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Z0),u.reflectivity.value=a.reflectivity,u.ior.value=a.ior,u.refractionRatio.value=a.refractionRatio),a.lightMap&&(u.lightMap.value=a.lightMap,u.lightMapIntensity.value=a.lightMapIntensity,e(a.lightMap,u.lightMapTransform)),a.aoMap&&(u.aoMap.value=a.aoMap,u.aoMapIntensity.value=a.aoMapIntensity,e(a.aoMap,u.aoMapTransform))}function o(u,a){u.diffuse.value.copy(a.color),u.opacity.value=a.opacity,a.map&&(u.map.value=a.map,e(a.map,u.mapTransform))}function c(u,a){u.dashSize.value=a.dashSize,u.totalSize.value=a.dashSize+a.gapSize,u.scale.value=a.scale}function l(u,a,m,_){u.diffuse.value.copy(a.color),u.opacity.value=a.opacity,u.size.value=a.size*m,u.scale.value=_*.5,a.map&&(u.map.value=a.map,e(a.map,u.uvTransform)),a.alphaMap&&(u.alphaMap.value=a.alphaMap,e(a.alphaMap,u.alphaMapTransform)),a.alphaTest>0&&(u.alphaTest.value=a.alphaTest)}function h(u,a){u.diffuse.value.copy(a.color),u.opacity.value=a.opacity,u.rotation.value=a.rotation,a.map&&(u.map.value=a.map,e(a.map,u.mapTransform)),a.alphaMap&&(u.alphaMap.value=a.alphaMap,e(a.alphaMap,u.alphaMapTransform)),a.alphaTest>0&&(u.alphaTest.value=a.alphaTest)}function p(u,a){u.specular.value.copy(a.specular),u.shininess.value=Math.max(a.shininess,1e-4)}function y(u,a){a.gradientMap&&(u.gradientMap.value=a.gradientMap)}function g(u,a){u.metalness.value=a.metalness,a.metalnessMap&&(u.metalnessMap.value=a.metalnessMap,e(a.metalnessMap,u.metalnessMapTransform)),u.roughness.value=a.roughness,a.roughnessMap&&(u.roughnessMap.value=a.roughnessMap,e(a.roughnessMap,u.roughnessMapTransform)),a.envMap&&(u.envMapIntensity.value=a.envMapIntensity)}function d(u,a,m){u.ior.value=a.ior,a.diffuseRoughness>0&&(u.diffuseRoughness.value=a.diffuseRoughness,a.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=a.diffuseRoughnessMap,e(a.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),a.sheen>0&&(u.sheenColor.value.copy(a.sheenColor).multiplyScalar(a.sheen),u.sheenRoughness.value=a.sheenRoughness,a.sheenColorMap&&(u.sheenColorMap.value=a.sheenColorMap,e(a.sheenColorMap,u.sheenColorMapTransform)),a.sheenRoughnessMap&&(u.sheenRoughnessMap.value=a.sheenRoughnessMap,e(a.sheenRoughnessMap,u.sheenRoughnessMapTransform))),a.clearcoat>0&&(u.clearcoat.value=a.clearcoat,u.clearcoatRoughness.value=a.clearcoatRoughness,a.clearcoatMap&&(u.clearcoatMap.value=a.clearcoatMap,e(a.clearcoatMap,u.clearcoatMapTransform)),a.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=a.clearcoatRoughnessMap,e(a.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),a.clearcoatNormalMap&&(u.clearcoatNormalMap.value=a.clearcoatNormalMap,e(a.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(a.clearcoatNormalScale),a.side===Xn&&u.clearcoatNormalScale.value.negate())),a.dispersion>0&&(u.dispersion.value=a.dispersion),a.retroreflectivity>0&&(u.retroreflectivity.value=a.retroreflectivity),a.iridescence>0&&(u.iridescence.value=a.iridescence,u.iridescenceIOR.value=a.iridescenceIOR,u.iridescenceThicknessMinimum.value=a.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=a.iridescenceThicknessMaximum,a.iridescenceMap&&(u.iridescenceMap.value=a.iridescenceMap,e(a.iridescenceMap,u.iridescenceMapTransform)),a.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=a.iridescenceThicknessMap,e(a.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),a.transmission>0&&(u.transmission.value=a.transmission,u.transmissionSamplerMap.value=m.texture,u.transmissionSamplerSize.value.set(m.width,m.height),a.transmissionMap&&(u.transmissionMap.value=a.transmissionMap,e(a.transmissionMap,u.transmissionMapTransform)),u.thickness.value=a.thickness,a.thicknessMap&&(u.thicknessMap.value=a.thicknessMap,e(a.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=a.attenuationDistance,u.attenuationColor.value.copy(a.attenuationColor)),a.anisotropy>0&&(u.anisotropyVector.value.set(a.anisotropy*Math.cos(a.anisotropyRotation),a.anisotropy*Math.sin(a.anisotropyRotation)),a.anisotropyMap&&(u.anisotropyMap.value=a.anisotropyMap,e(a.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=a.specularIntensity,u.specularColor.value.copy(a.specularColor),a.specularColorMap&&(u.specularColorMap.value=a.specularColorMap,e(a.specularColorMap,u.specularColorMapTransform)),a.specularIntensityMap&&(u.specularIntensityMap.value=a.specularIntensityMap,e(a.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,a){a.matcap&&(u.matcap.value=a.matcap)}function f(u,a){let m=t.get(a).light;u.referencePosition.value.setFromMatrixPosition(m.matrixWorld),u.nearDistance.value=m.shadow.camera.near,u.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,t,e,n){let s={},r={};function o(m,_){let S=_.program;n.uniformBlockBinding(m,S,s[m.id])}function c(m,_){let S=s[m.id];S===void 0&&(x(m),S=l(m),s[m.id]=S,m.addEventListener("dispose",u));let T=_.program;n.updateUBOMapping(m,T);let E=t.render.frame;r[m.id]!==E&&(h(m),r[m.id]=E)}function l(m){let _=i.createBuffer(),S=m.__size,T=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function h(m){let _=s[m.id],S=m.uniforms,T=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,v=S.length;E<v;E++){let A=S[E];if(Array.isArray(A))for(let R=0,b=A.length;R<b;R++)p(A[R],E,R,T);else p(A,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(m,_,S,T){if(g(m,_,S,T)===!0){let E=m.__offset,v=m.value;if(Array.isArray(v)){let A=0;for(let R=0;R<v.length;R++){let b=v[R],L=f(b,!0);y(b,m.__data,A),A+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else y(v,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,m.__data)}}function y(m,_,S){typeof m=="number"||typeof m=="boolean"?_[S]=m:m.isMatrix3?(_[S]=m.elements[0],_[S+1]=m.elements[1],_[S+2]=m.elements[2],_[S+3]=0,_[S+4]=m.elements[3],_[S+5]=m.elements[4],_[S+6]=m.elements[5],_[S+7]=0,_[S+8]=m.elements[6],_[S+9]=m.elements[7],_[S+10]=m.elements[8],_[S+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-S),S):m.toArray(_,S)}function g(m,_,S,T){let E=m.value,v=_+"_"+S;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let A=T[v],R=!1;for(let b=0;b<E.length;b++)d(E[b],A,b)===!0&&(R=!0);return R}return d(E,T,v)}function d(m,_,S){if(_[S]===void 0)return typeof m=="number"||typeof m=="boolean"?_[S]=m:ArrayBuffer.isView(m)?_[S]=m.slice():_[S]=m.clone(),!0;{let T=_[S];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return _[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function x(m){let _=m.uniforms,S=0,T=16;for(let v=0,A=_.length;v<A;v++){let R=Array.isArray(_[v])?_[v]:[_[v]];for(let b=0,L=R.length;b<L;b++){let P=R[b],C=Array.isArray(P.value)?P.value:[P.value],M=Array.isArray(_[v])||Array.isArray(P.value),I=S;for(let V=0,X=C.length;V<X;V++){let Y=C[V],Q=f(Y,M),nt=S%T,ft=nt%Q.boundary,W=nt+ft;S+=ft,W!==0&&T-W<Q.storage&&(S+=T-W),V===0&&(I=S),S+=Q.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((S-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let E=S%T;return E>0&&(S+=T-E),m.__size=S,m.__cache={},this}function f(m,_){let S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):le("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function u(m){let _=m.target;_.removeEventListener("dispose",u),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function a(){for(let m in s)i.deleteBuffer(s[m]);s={},r={}}return{bind:o,update:c,dispose:a}}var b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function w_(){return Wi===null&&(Wi=new oi(b_,16,16,Ri,Ci),Wi.name="DFG_LUT",Wi.minFilter=Ye,Wi.magFilter=Ye,Wi.wrapS=Oi,Wi.wrapT=Oi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Yl=class{constructor(t={}){let{canvas:e=c0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:g=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let f=d,u=new Set([fl,ul,hl]),a=new Set([hn,Ei,Us,hr,cl,ll]),m=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,E=null,v=[],A=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1,P=null,C=null,M=null,I=null;this._outputColorSpace=ii;let O=0,V=0,X=null,Y=-1,Q=null,nt=new ge,ft=new ge,W=null,z=new Pe(0),Z=0,lt=e.width,pt=e.height,yt=1,gt=null,Lt=null,Tt=new ge(0,0,lt,pt),Xt=new ge(0,0,lt,pt),ie=!1,Zt=new or,ye=new Uc,Ee=!1,Ge=!1,oe=new Oe,Ke=new ot,on=new ge,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function Nn(){return X===null?yt:1}let rt=n;function Kn(B,et){return e.getContext(B,et)}let $e,Ze,Vt,fn,ae,he,q,U,ct,Ct,ut,It,kt,mt,bt,Ot,K,_t,xt,Nt,Pt,Ut,ee;try{let B={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:y};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),rt===null){let et="webgl2";if(rt=Kn(et,B),rt===null)throw Kn(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(B){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),fe("WebGLRenderer: "+B.message),B}function _e(){$e=new F2(rt),$e.init(),Pt=new v_(rt,$e),Ze=new w2(rt,$e,t,Pt),Vt=new m_(rt,$e),Ze.reversedDepthBuffer&&g&&Vt.buffers.depth.setReversed(!0),C=rt.createFramebuffer(),M=rt.createFramebuffer(),I=rt.createFramebuffer(),fn=new k2(rt),ae=new e_,he=new g_(rt,$e,Vt,ae,Ze,Pt,fn),q=new D2(b),U=new zg(rt),Ut=new S2(rt,U),ct=new U2(rt,U,fn,Ut),Ct=new z2(rt,ct,U,Ut,fn),_t=new B2(rt,Ze,he),bt=new T2(ae),ut=new t_(b,q,$e,Ze,Ut,bt),It=new M_(b,ae),kt=new i_,mt=new l_($e),K=new M2(b,q,Vt,Ct,x,l),Ot=new p_(b,Ct,Ze),ee=new S_(rt,fn,Ze,Vt),xt=new b2(rt,$e,fn),Nt=new O2(rt,$e,fn),fn.programs=ut.programs,b.capabilities=Ze,b.extensions=$e,b.properties=ae,b.renderLists=kt,b.shadowMap=Ot,b.state=Vt,b.info=fn}f!==hn&&(R=new G2(f,e.width,e.height,c,s,r));let Rt=new tf(b,rt);this.xr=Rt,this.getContext=function(){return rt},this.getContextAttributes=function(){return rt.getContextAttributes()},this.forceContextLoss=function(){let B=$e.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=$e.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(B){B!==void 0&&(yt=B,this.setSize(lt,pt,!1))},this.getSize=function(B){return B.set(lt,pt)},this.setSize=function(B,et,vt=!0){if(Rt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=B,pt=et,e.width=Math.floor(B*yt),e.height=Math.floor(et*yt),vt===!0&&(e.style.width=B+"px",e.style.height=et+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,B,et)},this.getDrawingBufferSize=function(B){return B.set(lt*yt,pt*yt).floor()},this.setDrawingBufferSize=function(B,et,vt){lt=B,pt=et,yt=vt,e.width=Math.floor(B*vt),e.height=Math.floor(et*vt),this.setViewport(0,0,B,et)},this.setEffects=function(B){if(f===hn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let et=0;et<B.length;et++)if(B[et].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(nt)},this.getViewport=function(B){return B.copy(Tt)},this.setViewport=function(B,et,vt,at){B.isVector4?Tt.set(B.x,B.y,B.z,B.w):Tt.set(B,et,vt,at),Vt.viewport(nt.copy(Tt).multiplyScalar(Nn()).round())},this.getScissor=function(B){return B.copy(Xt)},this.setScissor=function(B,et,vt,at){B.isVector4?Xt.set(B.x,B.y,B.z,B.w):Xt.set(B,et,vt,at),Vt.scissor(ft.copy(Xt).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(B){Vt.setScissorTest(ie=B)},this.setOpaqueSort=function(B){gt=B},this.setTransparentSort=function(B){Lt=B},this.getClearColor=function(B){return B.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(B=!0,et=!0,vt=!0){let at=0;if(B){let ht=!1;if(X!==null){let Bt=X.texture.format;ht=u.has(Bt)}if(ht){let Bt=X.texture.type,Yt=a.has(Bt),zt=K.getClearColor(),Ht=K.getClearAlpha(),Qt=zt.r,ue=zt.g,we=zt.b;Yt?(m[0]=Qt,m[1]=ue,m[2]=we,m[3]=Ht,rt.clearBufferuiv(rt.COLOR,0,m)):(_[0]=Qt,_[1]=ue,_[2]=we,_[3]=Ht,rt.clearBufferiv(rt.COLOR,0,_))}else at|=rt.COLOR_BUFFER_BIT}et&&(at|=rt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(at|=rt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&rt.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),P=B},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),K.dispose(),kt.dispose(),mt.dispose(),he.dispose(),ae.dispose(),q.dispose(),Ct.dispose(),ct.dispose(),Ut.dispose(),ee.dispose(),ut.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Hs),Rt.removeEventListener("sessionend",xo),Li.stop()};function te(B){B.preventDefault(),Go("WebGLRenderer: Context Lost."),L=!0}function ve(){Go("WebGLRenderer: Context Restored."),L=!1;let B=fn.autoReset,et=Ot.enabled,vt=Ot.autoUpdate,at=Ot.needsUpdate,ht=Ot.type;_e(),fn.autoReset=B,Ot.enabled=et,Ot.autoUpdate=vt,Ot.needsUpdate=at,Ot.type=ht}function Gt(B){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function De(B){let et=B.target;et.removeEventListener("dispose",De),an(et)}function an(B){_i(B),ae.remove(B)}function _i(B){let et=ae.get(B).programs;et!==void 0&&(et.forEach(function(vt){ut.releaseProgram(vt)}),B.isShaderMaterial&&ut.releaseShaderCache(B))}this.renderBufferDirect=function(B,et,vt,at,ht,Bt){et===null&&(et=yn);let Yt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,zt=_r(B,et,vt,at,ht);Vt.setMaterial(at,Yt);let Ht=vt.index,Qt=1;if(at.wireframe===!0){if(Ht=ct.getWireframeAttribute(vt),Ht===void 0)return;Qt=2}let ue=vt.drawRange,we=vt.attributes.position,Jt=ue.start*Qt,Te=(ue.start+ue.count)*Qt;Bt!==null&&(Jt=Math.max(Jt,Bt.start*Qt),Te=Math.min(Te,(Bt.start+Bt.count)*Qt)),Ht!==null?(Jt=Math.max(Jt,0),Te=Math.min(Te,Ht.count)):we!=null&&(Jt=Math.max(Jt,0),Te=Math.min(Te,we.count));let qe=Te-Jt;if(qe<0||qe===1/0)return;Ut.setup(ht,at,zt,vt,Ht);let ke,Ie=xt;if(Ht!==null&&(ke=U.get(Ht),Ie=Nt,Ie.setIndex(ke)),ht.isMesh)at.wireframe===!0?(Vt.setLineWidth(at.wireframeLinewidth*Nn()),Ie.setMode(rt.LINES)):Ie.setMode(rt.TRIANGLES);else if(ht.isLine){let mn=at.linewidth;mn===void 0&&(mn=1),Vt.setLineWidth(mn*Nn()),ht.isLineSegments?Ie.setMode(rt.LINES):ht.isLineLoop?Ie.setMode(rt.LINE_LOOP):Ie.setMode(rt.LINE_STRIP)}else ht.isPoints?Ie.setMode(rt.POINTS):ht.isSprite&&Ie.setMode(rt.TRIANGLES);if(ht.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Ie.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let mn=ht._multiDrawStarts,Wt=ht._multiDrawCounts,_n=ht._multiDrawCount,de=Ht?U.get(Ht).bytesPerElement:1,Ni=ae.get(at).currentProgram.getUniforms();for(let Tn=0;Tn<_n;Tn++)Ni.setValue(rt,"_gl_DrawID",Tn),Ie.render(mn[Tn]/de,Wt[Tn])}else if(ht.isInstancedMesh)Ie.renderInstances(Jt,qe,ht.count);else if(vt.isInstancedBufferGeometry){let mn=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Wt=Math.min(vt.instanceCount,mn);Ie.renderInstances(Jt,qe,Wt)}else Ie.render(Jt,qe)};function vo(B,et,vt,at){P!==null&&B.isNodeMaterial&&P.setObject(at,B),Ee===!0&&bt.setState(B,vt,!1),B.transparent===!0&&B.side===Sn&&B.forceSinglePass===!1?(B.side=Xn,B.needsUpdate=!0,Mi(B,et,at),B.side=Fs,B.needsUpdate=!0,Mi(B,et,at),B.side=Sn):Mi(B,et,at)}this.compile=function(B,et,vt=null){vt===null&&(vt=B),P!==null&&P.renderStart(B,et,vt),E=mt.get(vt),E.init(et),A.push(E),vt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(E.pushLight(ht),ht.castShadow&&E.pushShadow(ht))}),B!==vt&&B.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(E.pushLight(ht),ht.castShadow&&E.pushShadow(ht))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Ge=this.localClippingEnabled,Ee=bt.init(this.clippingPlanes,Ge),Ee===!0&&bt.setGlobalState(this.clippingPlanes,et),P!==null&&Ot.render(E.state.shadowsArray,vt,et);let at=new Set;return B.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Bt=ht.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let zt=Bt[Yt];vo(zt,vt,et,ht),at.add(zt)}else vo(Bt,vt,et,ht),at.add(Bt)}),E=A.pop(),P!==null&&P.renderEnd(),at},this.compileAsync=function(B,et,vt=null){let at=this.compile(B,et,vt);return new Promise(ht=>{function Bt(){if(at.forEach(function(Yt){let Ht=ae.get(Yt).currentProgram;(Ht===void 0||Ht.isReady())&&at.delete(Yt)}),at.size===0){ht(B);return}setTimeout(Bt,10)}$e.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let hs=null;function Hn(B){hs&&hs(B)}function Hs(){Li.stop()}function xo(){Li.start()}let Li=new z0;Li.setAnimationLoop(Hn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(B){hs=B,Rt.setAnimationLoop(B),B===null?Li.stop():Li.start()},Rt.addEventListener("sessionstart",Hs),Rt.addEventListener("sessionend",xo),this.render=function(B,et){if(et!==void 0&&et.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(B,et);let vt=Rt.enabled===!0&&Rt.isPresenting===!0,at=R!==null&&(X===null||vt)&&R.begin(b,X);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(et),et=Rt.getCamera()),B.isScene===!0&&B.onBeforeRender(b,B,et,X),E=mt.get(B,A.length),E.init(et),E.state.textureUnits=he.getTextureUnits(),A.push(E),oe.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?ye.setFromArrayCamera(et):Zt.setFromProjectionMatrix(oe,pi,et.reversedDepth),Ge=this.localClippingEnabled,Ee=bt.init(this.clippingPlanes,Ge),T=kt.get(B,v.length),T.init(),v.push(T),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Yt=b.xr.getDepthSensingMesh();Yt!==null&&us(Yt,et,-1/0,b.sortObjects)}us(B,et,0,b.sortObjects),T.finish(),P!==null&&P.updateLights(E.state.lightsArray),b.sortObjects===!0&&T.sort(gt,Lt),Gn=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Gn&&K.addToRenderList(T,B),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&bt.beginShadows();let ht=E.state.shadowsArray;if(Ot.render(ht,B,et),Ee===!0&&bt.endShadows(),(at&&R.hasRenderPass())===!1){let Yt=T.opaque,zt=T.transmissive;if(E.setupLights(),et.isArrayCamera){let Ht=et.cameras;if(zt.length>0)for(let Qt=0,ue=Ht.length;Qt<ue;Qt++){let we=Ht[Qt];_o(Yt,zt,B,we)}Gn&&K.render(B);for(let Qt=0,ue=Ht.length;Qt<ue;Qt++){let we=Ht[Qt];yo(T,B,we,we.viewport)}}else zt.length>0&&_o(Yt,zt,B,et),Gn&&K.render(B),yo(T,B,et)}X!==null&&V===0&&(he.updateMultisampleRenderTarget(X),he.updateRenderTargetMipmap(X)),at&&R.end(b),B.isScene===!0&&B.onAfterRender(b,B,et),Ut.resetDefaultState(),Y=-1,Q=null,A.pop(),A.length>0?(E=A[A.length-1],he.setTextureUnits(E.state.textureUnits),Ee===!0&&bt.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,P!==null&&P.renderEnd()};function us(B,et,vt,at){if(B.visible===!1)return;if(B.layers.test(et.layers)){if(B.isGroup)vt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(et);else if(B.isLight)E.pushLight(B),B.castShadow&&E.pushShadow(B);else if(B.isSprite){let Yt=et.isArrayCamera?ye:Zt;if(!B.frustumCulled||B.intersectsFrustum(Yt)){at&&on.setFromMatrixPosition(B.matrixWorld).applyMatrix4(oe);let zt=Ct.update(B),Ht=B.material;Ht.visible&&T.push(B,zt,Ht,vt,on.z,null,et)}}else if(B.isMesh||B.isLine||B.isPoints){let Yt=et.isArrayCamera?ye:Zt;if(!B.frustumCulled||B.intersectsFrustum(Yt)){let zt=Ct.update(B),Ht=B.material;if(at&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),on.copy(B.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),on.copy(zt.boundingSphere.center)),on.applyMatrix4(B.matrixWorld).applyMatrix4(oe)),Array.isArray(Ht)){let Qt=zt.groups;for(let ue=0,we=Qt.length;ue<we;ue++){let Jt=Qt[ue],Te=Ht[Jt.materialIndex];Te&&Te.visible&&T.push(B,zt,Te,vt,on.z,Jt,et)}}else Ht.visible&&T.push(B,zt,Ht,vt,on.z,null,et)}}}let Bt=B.children;for(let Yt=0,zt=Bt.length;Yt<zt;Yt++)us(Bt[Yt],et,vt,at)}function yo(B,et,vt,at){let{opaque:ht,transmissive:Bt,transparent:Yt}=B;E.setupLightsView(vt),Ee===!0&&bt.setGlobalState(b.clippingPlanes,vt),at&&Vt.viewport(nt.copy(at)),ht.length>0&&Ws(ht,et,vt),Bt.length>0&&Ws(Bt,et,vt),Yt.length>0&&Ws(Yt,et,vt),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function _o(B,et,vt,at){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[at.id]===void 0){let Jt=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[at.id]=new pn(1,1,{generateMipmaps:!0,type:Jt?Ci:hn,minFilter:gi,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let Bt=E.state.transmissionRenderTarget[at.id],Yt=at.viewport||nt;Bt.setSize(Yt.z*b.transmissionResolutionScale,Yt.w*b.transmissionResolutionScale);let zt=b.getRenderTarget(),Ht=b.getActiveCubeFace(),Qt=b.getActiveMipmapLevel();b.setRenderTarget(Bt),b.getClearColor(z),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),Gn&&K.render(vt);let ue=b.toneMapping;b.toneMapping=Hi;let we=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),E.setupLightsView(at),Ee===!0&&bt.setGlobalState(b.clippingPlanes,at),Ws(B,vt,at),he.updateMultisampleRenderTarget(Bt),he.updateRenderTargetMipmap(Bt),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Te=0,qe=et.length;Te<qe;Te++){let ke=et[Te],{object:Ie,geometry:mn,material:Wt,group:_n}=ke;if(Wt.side===Sn&&Ie.layers.test(at.layers)){let de=Wt.side;Wt.side=Xn,Wt.needsUpdate=!0,Mo(Ie,vt,at,mn,Wt,_n),Wt.side=de,Wt.needsUpdate=!0,Jt=!0}}Jt===!0&&(he.updateMultisampleRenderTarget(Bt),he.updateRenderTargetMipmap(Bt))}b.setRenderTarget(zt,Ht,Qt),b.setClearColor(z,Z),we!==void 0&&(at.viewport=we),b.toneMapping=ue}function Ws(B,et,vt){let at=et.isScene===!0?et.overrideMaterial:null;for(let ht=0,Bt=B.length;ht<Bt;ht++){let Yt=B[ht],{object:zt,geometry:Ht,group:Qt}=Yt,ue=Yt.material;ue.allowOverride===!0&&at!==null&&(ue=at),zt.layers.test(vt.layers)&&Mo(zt,et,vt,Ht,ue,Qt)}}function Mo(B,et,vt,at,ht,Bt){P!==null&&ht.isNodeMaterial&&P.setObject(B,ht),B.onBeforeRender(b,et,vt,at,ht,Bt),B.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ht.onBeforeRender(b,et,vt,at,B,Bt),ht.transparent===!0&&ht.side===Sn&&ht.forceSinglePass===!1?(ht.side=Xn,ht.needsUpdate=!0,b.renderBufferDirect(vt,et,at,ht,B,Bt),ht.side=Fs,ht.needsUpdate=!0,b.renderBufferDirect(vt,et,at,ht,B,Bt),ht.side=Sn):b.renderBufferDirect(vt,et,at,ht,B,Bt),B.onAfterRender(b,et,vt,at,ht,Bt)}function xh(B){let et=0;for(let vt of B)vt.texture!==null&&et++;return et}function Mi(B,et,vt){et.isScene!==!0&&(et=yn);let at=ae.get(B),ht=E.state.lights,Bt=E.state.shadowsArray,Yt=ht.state.version,zt=ut.getParameters(B,ht.state,Bt,et,vt,E.state.lightProbeGridArray),Ht=ut.getProgramCacheKey(zt),Qt=at.programs;at.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?et.environment:null,at.fog=et.fog;let ue=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;at.envMap=q.get(B.envMap||at.environment,ue),at.envMapRotation=at.environment!==null&&B.envMap===null?et.environmentRotation:B.envMapRotation,Qt===void 0&&(B.addEventListener("dispose",De),Qt=new Map,at.programs=Qt,at.programVariants=new Map);let we=Qt.get(Ht);if(we!==void 0){if(at.currentProgram===we&&at.lightsStateVersion===Yt)return bo(B,zt),we}else zt.uniforms=ut.getUniforms(B),P!==null&&B.isNodeMaterial&&P.build(B,vt,zt),B.onBeforeCompile(zt,b),we=ut.acquireProgram(zt,Ht),Qt.set(Ht,we),at.uniforms=zt.uniforms;let Jt=at.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Jt.clippingPlanes=bt.uniform),bo(B,zt),at.needsLights=Mr(B),at.lightsStateVersion=Yt,at.needsLights&&(Jt.ambientLightColor.value=ht.state.ambient,Jt.lightProbe.value=ht.state.probe,Jt.sunLights.value=ht.state.sun,Jt.sunLightShadows.value=ht.state.sunShadow,Jt.directionalLights.value=ht.state.directional,Jt.directionalLightShadows.value=ht.state.directionalShadow,Jt.spotLights.value=ht.state.spot,Jt.spotLightShadows.value=ht.state.spotShadow,Jt.rectAreaLights.value=ht.state.rectArea,Jt.ltc_1.value=ht.state.rectAreaLTC1,Jt.ltc_2.value=ht.state.rectAreaLTC2,Jt.pointLights.value=ht.state.point,Jt.pointLightShadows.value=ht.state.pointShadow,Jt.hemisphereLights.value=ht.state.hemi,Jt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Jt.sunShadowCascade.value=ht.state.sunShadowCascade,Jt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Jt.spotLightMatrix.value=ht.state.spotLightMatrix,Jt.spotLightMap.value=ht.state.spotLightMap,Jt.pointShadowMatrix.value=ht.state.pointShadowMatrix),at.numLightProbeGrids=xh(E.state.lightProbeGridArray),at.currentProgram=we,at.uniformsList=null,we}function Pa(B,et,vt,at,ht){let Bt=ae.get(B),Yt=Bt.currentProgram.id+","+at+","+ht,zt=Bt.programVariants.get(Yt);return zt===void 0?(zt=Mi(B,et,vt),Bt.programVariants.set(Yt,zt)):(Bt.currentProgram=zt,Bt.uniformsList=null,Bt.outputColorSpace=at,Bt.toneMapping=ht),zt}function So(B){if(B.uniformsList===null){let et=B.currentProgram.getUniforms();B.uniformsList=ro.seqWithValue(et.seq,B.uniforms)}return B.uniformsList}function bo(B,et){let vt=ae.get(B);vt.outputColorSpace=et.outputColorSpace,vt.batching=et.batching,vt.batchingColor=et.batchingColor,vt.instancing=et.instancing,vt.instancingColor=et.instancingColor,vt.instancingMorph=et.instancingMorph,vt.skinning=et.skinning,vt.morphTargets=et.morphTargets,vt.morphNormals=et.morphNormals,vt.morphColors=et.morphColors,vt.morphTargetsCount=et.morphTargetsCount,vt.numClippingPlanes=et.numClippingPlanes,vt.numIntersection=et.numClipIntersection,vt.vertexAlphas=et.vertexAlphas,vt.vertexTangents=et.vertexTangents,vt.toneMapping=et.toneMapping}function _r(B,et,vt,at,ht){et.isScene!==!0&&(et=yn),he.resetTextureUnits();let Bt=et.fog,Yt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?et.environment:null,zt=X===null?b.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Re.workingColorSpace,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Qt=q.get(at.envMap||Yt,Ht),ue=at.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,we=!!vt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Jt=!!vt.morphAttributes.position,Te=!!vt.morphAttributes.normal,qe=!!vt.morphAttributes.color,ke=Hi;at.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ke=b.toneMapping);let Ie=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,mn=Ie!==void 0?Ie.length:0,Wt=ae.get(at),_n=E.state.lights;if(Ee===!0&&(Ge===!0||B!==Q)){let Be=B===Q&&at.id===Y;bt.setState(at,B,Be)}let de=!1,Ni=!1;at.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==_n.state.version||ht.isBatchedMesh&&Wt.batching===!1||!ht.isBatchedMesh&&Wt.batching===!0||ht.isBatchedMesh&&Wt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&Wt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&Wt.instancing===!1||!ht.isInstancedMesh&&Wt.instancing===!0||ht.isSkinnedMesh&&Wt.skinning===!1||!ht.isSkinnedMesh&&Wt.skinning===!0||ht.isInstancedMesh&&Wt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Wt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Wt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Wt.instancingMorph===!1&&ht.morphTexture!==null||Wt.envMap!==Qt||at.fog===!0&&Wt.fog!==Bt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==bt.numPlanes||Wt.numIntersection!==bt.numIntersection)||Wt.vertexAlphas!==ue||Wt.vertexTangents!==we||Wt.morphTargets!==Jt||Wt.morphNormals!==Te||Wt.morphColors!==qe||Wt.morphTargetsCount!==mn||Wt.numLightProbeGrids!==xh(E.state.lightProbeGridArray)?de=!0:(Wt.outputColorSpace!==zt||Wt.toneMapping!==ke)&&(Ni=!0):(de=!0,Wt.__version=at.version);let Tn=Wt.currentProgram;(de===!0||Ni===!0)&&(Tn=Ni===!0?Pa(at,et,ht,zt,ke):Mi(at,et,ht),P&&at.isNodeMaterial&&P.onUpdateProgram(at,Tn,Wt));let tn=!1,Wn=!1,Rn=!1,Ce=Tn.getUniforms(),gn=Wt.uniforms;if(Vt.useProgram(Tn.program)&&(tn=!0,Wn=!0,Rn=!0),at.id!==Y&&(Y=at.id,Wn=!0),tn||Q!==B){Vt.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Ce.setValue(rt,"projectionMatrix",B.projectionMatrix),Ce.setValue(rt,"viewMatrix",B.matrixWorldInverse);let dn=Ce.map.cameraPosition;dn!==void 0&&dn.setValue(rt,Ke.setFromMatrixPosition(B.matrixWorld)),Ze.logarithmicDepthBuffer&&Ce.setValue(rt,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ce.setValue(rt,"isOrthographic",B.isOrthographicCamera===!0),Q!==B&&(Q=B,Wn=!0,Rn=!0)}if(Wt.needsLights&&(_n.state.sunShadowMap.length>0&&Ce.setValue(rt,"sunShadowMap",_n.state.sunShadowMap,he),_n.state.directionalShadowMap.length>0&&Ce.setValue(rt,"directionalShadowMap",_n.state.directionalShadowMap,he),_n.state.spotShadowMap.length>0&&Ce.setValue(rt,"spotShadowMap",_n.state.spotShadowMap,he),_n.state.pointShadowMap.length>0&&Ce.setValue(rt,"pointShadowMap",_n.state.pointShadowMap,he)),ht.isSkinnedMesh){Ce.setOptional(rt,ht,"bindMatrix"),Ce.setOptional(rt,ht,"bindMatrixInverse");let Be=ht.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ce.setValue(rt,"boneTexture",Be.boneTexture,he))}ht.isBatchedMesh&&(Ce.setOptional(rt,ht,"batchingTexture"),Ce.setValue(rt,"batchingTexture",ht._matricesTexture,he),Ce.setOptional(rt,ht,"batchingIdTexture"),Ce.setValue(rt,"batchingIdTexture",ht._indirectTexture,he),Ce.setOptional(rt,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Ce.setValue(rt,"batchingColorTexture",ht._colorsTexture,he));let se=vt.morphAttributes;if((se.position!==void 0||se.normal!==void 0||se.color!==void 0)&&_t.update(ht,vt,Tn),(Wn||Wt.receiveShadow!==ht.receiveShadow)&&(Wt.receiveShadow=ht.receiveShadow,Ce.setValue(rt,"receiveShadow",ht.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&et.environment!==null&&(gn.envMapIntensity.value=et.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=w_()),Wn){if(Ce.setValue(rt,"toneMappingExposure",b.toneMappingExposure),Wt.needsLights&&qs(gn,Rn),Bt&&at.fog===!0&&It.refreshFogUniforms(gn,Bt),It.refreshMaterialUniforms(gn,at,yt,pt,E.state.transmissionRenderTarget[B.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Be=S,dn=0;for(let An of E.state.lightProbeGridArray)An.texture!==null&&(Be.textures[dn]=An.texture,Be.min[dn]=An.boundingBox.min,Be.max[dn]=An.boundingBox.max,Be.resolution[dn]=An.resolution,dn++);for(let An in Be)Be[An].length=dn;gn.probesSH.value=Be.textures,gn.probesMin.value=Be.min,gn.probesMax.value=Be.max,gn.probesResolution.value=Be.resolution}ro.upload(rt,So(Wt),gn,he)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ro.upload(rt,So(Wt),gn,he),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ce.setValue(rt,"center",ht.center),Ce.setValue(rt,"modelViewMatrix",ht.modelViewMatrix),Ce.setValue(rt,"normalMatrix",ht.normalMatrix),Ce.setValue(rt,"modelMatrix",ht.matrixWorld),at.uniformsGroups!==void 0){let Be=at.uniformsGroups;for(let dn=0,An=Be.length;dn<An;dn++){let wo=Be[dn];ee.update(wo,Tn),ee.bind(wo,Tn)}}return Tn}function qs(B,et){B.ambientLightColor.needsUpdate=et,B.lightProbe.needsUpdate=et,B.sunLights.needsUpdate=et,B.sunLightShadows.needsUpdate=et,B.directionalLights.needsUpdate=et,B.directionalLightShadows.needsUpdate=et,B.pointLights.needsUpdate=et,B.pointLightShadows.needsUpdate=et,B.spotLights.needsUpdate=et,B.spotLightShadows.needsUpdate=et,B.rectAreaLights.needsUpdate=et,B.hemisphereLights.needsUpdate=et}function Mr(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(B,et,vt){let at=ae.get(B);at.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),ae.get(B.texture).__webglTexture=et,ae.get(B.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:vt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,et){let vt=ae.get(B);vt.__webglFramebuffer=et,vt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(B,et=0,vt=0){X=B,O=et,V=vt;let at=null,ht=!1,Bt=!1;if(B){let zt=ae.get(B);if(zt.__useDefaultFramebuffer!==void 0){Vt.bindFramebuffer(rt.FRAMEBUFFER,zt.__webglFramebuffer),nt.copy(B.viewport),ft.copy(B.scissor),W=B.scissorTest,Vt.viewport(nt),Vt.scissor(ft),Vt.setScissorTest(W),Y=-1;return}else if(zt.__webglFramebuffer===void 0)he.setupRenderTarget(B);else if(zt.__hasExternalTextures)he.rebindTextures(B,ae.get(B.texture).__webglTexture,ae.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let ue=B.depthTexture;if(zt.__boundDepthTexture!==ue){if(ue!==null&&ae.has(ue)&&(B.width!==ue.image.width||B.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(B)}}let Ht=B.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Bt=!0);let Qt=ae.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Qt[et])?at=Qt[et][vt]:at=Qt[et],ht=!0):B.samples>0&&he.useMultisampledRTT(B)===!1?at=ae.get(B).__webglMultisampledFramebuffer:Array.isArray(Qt)?at=Qt[vt]:at=Qt,nt.copy(B.viewport),ft.copy(B.scissor),W=B.scissorTest}else nt.copy(Tt).multiplyScalar(yt).floor(),ft.copy(Xt).multiplyScalar(yt).floor(),W=ie;if(vt!==0&&(at=C),Vt.bindFramebuffer(rt.FRAMEBUFFER,at)&&Vt.drawBuffers(B,at),Vt.viewport(nt),Vt.scissor(ft),Vt.setScissorTest(W),ht){let zt=ae.get(B.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt.__webglTexture,vt)}else if(Bt){let zt=et;for(let Ht=0;Ht<B.textures.length;Ht++){let Qt=ae.get(B.textures[Ht]);rt.framebufferTextureLayer(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0+Ht,Qt.__webglTexture,vt,zt)}}else if(B!==null&&vt!==0){let zt=ae.get(B.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,zt.__webglTexture,vt)}Y=-1};function Sr(B){let et=ae.get(B);return(et.__readFormat!==B.format||et.__readType!==B.type)&&(et.__readFormat=B.format,et.__readType=B.type,et.__formatReadable=Ze.textureFormatReadable(B.format),et.__typeReadable=Ze.textureTypeReadable(B.type)),et}this.readRenderTargetPixels=function(B,et,vt,at,ht,Bt,Yt,zt=0){if(!(B&&B.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ae.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Vt.bindFramebuffer(rt.FRAMEBUFFER,Ht);try{let Qt=B.textures[zt],ue=Qt.format,we=Qt.type;B.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+zt);let Jt=Sr(Qt);if(Jt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=B.width-at&&vt>=0&&vt<=B.height-ht&&rt.readPixels(et,vt,at,ht,Pt.convert(ue),Pt.convert(we),Bt)}finally{let Qt=X!==null?ae.get(X).__webglFramebuffer:null;Vt.bindFramebuffer(rt.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(B,et,vt,at,ht,Bt,Yt,zt=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ae.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(et>=0&&et<=B.width-at&&vt>=0&&vt<=B.height-ht){Vt.bindFramebuffer(rt.FRAMEBUFFER,Ht);let Qt=B.textures[zt],ue=Qt.format,we=Qt.type;B.textures.length>1&&rt.readBuffer(rt.COLOR_ATTACHMENT0+zt);let Jt=Sr(Qt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=rt.createBuffer();rt.bindBuffer(rt.PIXEL_PACK_BUFFER,Te),rt.bufferData(rt.PIXEL_PACK_BUFFER,Bt.byteLength,rt.STREAM_READ),rt.readPixels(et,vt,at,ht,Pt.convert(ue),Pt.convert(we),0),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null);let qe=X!==null?ae.get(X).__webglFramebuffer:null;Vt.bindFramebuffer(rt.FRAMEBUFFER,qe);let ke=rt.fenceSync(rt.SYNC_GPU_COMMANDS_COMPLETE,0);return rt.flush(),await h0(rt,ke,4),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,Te),rt.getBufferSubData(rt.PIXEL_PACK_BUFFER,0,Bt),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,null),rt.deleteBuffer(Te),rt.deleteSync(ke),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,et=null,vt=0){let at=Math.pow(2,-vt),ht=Math.floor(B.image.width*at),Bt=Math.floor(B.image.height*at),Yt=et!==null?et.x:0,zt=et!==null?et.y:0;he.setTexture2D(B,0),rt.copyTexSubImage2D(rt.TEXTURE_2D,vt,0,0,Yt,zt,ht,Bt),Vt.unbindTexture()},this.copyTextureToTexture=function(B,et,vt=null,at=null,ht=0,Bt=0){let Yt,zt,Ht,Qt,ue,we,Jt,Te,qe,ke=B.isCompressedTexture?B.mipmaps[Bt]:B.image;if(vt!==null)Yt=vt.max.x-vt.min.x,zt=vt.max.y-vt.min.y,Ht=vt.isBox3?vt.max.z-vt.min.z:1,Qt=vt.min.x,ue=vt.min.y,we=vt.isBox3?vt.min.z:0;else{let Ce=Math.pow(2,-ht);Yt=Math.floor(ke.width*Ce),zt=Math.floor(ke.height*Ce),B.isDataArrayTexture?Ht=ke.depth:B.isData3DTexture?Ht=Math.floor(ke.depth*Ce):Ht=1,Qt=0,ue=0,we=0}at!==null?(Jt=at.x,Te=at.y,qe=at.z):(Jt=0,Te=0,qe=0);let Ie=Pt.convert(et.format),mn=Pt.convert(et.type),Wt;et.isData3DTexture?(he.setTexture3D(et,0),Wt=rt.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(he.setTexture2DArray(et,0),Wt=rt.TEXTURE_2D_ARRAY):(he.setTexture2D(et,0),Wt=rt.TEXTURE_2D),Vt.activeTexture(rt.TEXTURE0),Vt.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,et.flipY),Vt.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Vt.pixelStorei(rt.UNPACK_ALIGNMENT,et.unpackAlignment);let _n=Vt.getParameter(rt.UNPACK_ROW_LENGTH),de=Vt.getParameter(rt.UNPACK_IMAGE_HEIGHT),Ni=Vt.getParameter(rt.UNPACK_SKIP_PIXELS),Tn=Vt.getParameter(rt.UNPACK_SKIP_ROWS),tn=Vt.getParameter(rt.UNPACK_SKIP_IMAGES);Vt.pixelStorei(rt.UNPACK_ROW_LENGTH,ke.width),Vt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,ke.height),Vt.pixelStorei(rt.UNPACK_SKIP_PIXELS,Qt),Vt.pixelStorei(rt.UNPACK_SKIP_ROWS,ue),Vt.pixelStorei(rt.UNPACK_SKIP_IMAGES,we);let Wn=B.isDataArrayTexture||B.isData3DTexture,Rn=et.isDataArrayTexture||et.isData3DTexture;if(B.isDepthTexture){let Ce=ae.get(B),gn=ae.get(et),se=ae.get(Ce.__renderTarget),Be=ae.get(gn.__renderTarget);Vt.bindFramebuffer(rt.READ_FRAMEBUFFER,se.__webglFramebuffer),Vt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let dn=0;dn<Ht;dn++)Wn&&(rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,ae.get(B).__webglTexture,ht,we+dn),rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,ae.get(et).__webglTexture,Bt,qe+dn)),rt.blitFramebuffer(Qt,ue,Qt+Yt,ue+zt,Jt,Te,Jt+Yt,Te+zt,rt.DEPTH_BUFFER_BIT,rt.NEAREST);Vt.bindFramebuffer(rt.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else if(ht!==0||B.isRenderTargetTexture||ae.has(B)){let Ce=ae.get(B),gn=ae.get(et);Vt.bindFramebuffer(rt.READ_FRAMEBUFFER,M),Vt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,I);for(let se=0;se<Ht;se++)Wn?rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,Ce.__webglTexture,ht,we+se):rt.framebufferTexture2D(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,Ce.__webglTexture,ht),Rn?rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,gn.__webglTexture,Bt,qe+se):rt.framebufferTexture2D(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_2D,gn.__webglTexture,Bt),ht!==0?rt.blitFramebuffer(Qt,ue,Qt+Yt,ue+zt,Jt,Te,Jt+Yt,Te+zt,rt.COLOR_BUFFER_BIT,rt.NEAREST):Rn?rt.copyTexSubImage3D(Wt,Bt,Jt,Te,qe+se,Qt,ue,Yt,zt):rt.copyTexSubImage2D(Wt,Bt,Jt,Te,Qt,ue,Yt,zt);Vt.bindFramebuffer(rt.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else Rn?B.isDataTexture||B.isData3DTexture?rt.texSubImage3D(Wt,Bt,Jt,Te,qe,Yt,zt,Ht,Ie,mn,ke.data):et.isCompressedArrayTexture?rt.compressedTexSubImage3D(Wt,Bt,Jt,Te,qe,Yt,zt,Ht,Ie,ke.data):rt.texSubImage3D(Wt,Bt,Jt,Te,qe,Yt,zt,Ht,Ie,mn,ke):B.isDataTexture?rt.texSubImage2D(rt.TEXTURE_2D,Bt,Jt,Te,Yt,zt,Ie,mn,ke.data):B.isCompressedTexture?rt.compressedTexSubImage2D(rt.TEXTURE_2D,Bt,Jt,Te,ke.width,ke.height,Ie,ke.data):rt.texSubImage2D(rt.TEXTURE_2D,Bt,Jt,Te,Yt,zt,Ie,mn,ke);Vt.pixelStorei(rt.UNPACK_ROW_LENGTH,_n),Vt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,de),Vt.pixelStorei(rt.UNPACK_SKIP_PIXELS,Ni),Vt.pixelStorei(rt.UNPACK_SKIP_ROWS,Tn),Vt.pixelStorei(rt.UNPACK_SKIP_IMAGES,tn),Bt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&rt.generateMipmap(Wt),Vt.unbindTexture()},this.initRenderTarget=function(B){ae.get(B).__webglFramebuffer===void 0&&he.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?he.setTextureCube(B,0):B.isData3DTexture?he.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?he.setTexture2DArray(B,0):he.setTexture2D(B,0),Vt.unbindTexture()},this.resetState=function(){O=0,V=0,X=null,Vt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var T_=new Set("silo gasholder power1 coal oilst gasst woodst h2st tower towersea blades tower0 vanes solar battery electro efuel ammonia capture dac biogas platform nuclear solheat geo soec char tanks oiltanks crane1 crane2 pylon mast station substation heatpumps".split(" ")),A_=new Set(["sailship","steamship","cargo","greenship","ferry","fishing"]),E_=new Set(["car","lorry","loco","wagon","etrain"]);function J0(i,t){let e=t["m.I"],n=t["m.K"],s=t["m.P"],r=t["m.C"];for(let[o,{i:[c,l]}]of Object.entries(i.models)){let h=A_.has(o),p=E_.has(o),y=T_.has(o);if(!(o==="cloud"||o==="field"||o==="wet"))for(let g=c;g<c+l;g++){let d=e[g],x=r[d];n[d]||(o==="boxes"||(o==="cargo"||o==="greenship")&&s[d*3+2]>=717&&s[d*3+2]<=2110&&s[d*3]>=-3441&&s[d*3]<=4055&&Math.abs(s[d*3+1])<=926&&!(o==="greenship"&&x===0&&Math.abs(s[d*3+1])<328)?n[d]=32:x===19||x===20||x===40||x===46||o==="jetty"?n[d]=27:p?n[d]=x===34?25:x===32||x===24?24:x===11?26:23:h?n[d]=x===11?26:23:o==="quay"||x===53||x===41||x===42?n[d]=28:x===11||x===12||x===17||x===23?n[d]=26:y?n[d]=x===24||x===25?24:x===9?28:23:(x===5||x===6||x===15||x===16)&&(n[d]=30))}}}var ef=`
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
}`,j0=`
uniform mat4 uLens;
in vec2 vU;out vec4 o;
void main(){
 vec3 r=normalize((uLens*vec4(vU*2.-1.,1.,1.)).xyz);
 vec3 c=openSky(r,0.);
 float s=clamp(dot(uSun,r),0.,1.);
 c+=uSunC*(pow(s,350.)*.5+pow(s,45000.)*3.);
 o=vec4(out3(c),1.);
}`,Q0=`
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
}`;var nf=`precision highp float;in vec2 vU;out vec4 o;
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
}`,ao=`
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
}`;function tp(i){let{idx:t,n:e}=i,n=new Uint32Array(e),s=new Uint16Array(e);for(let m=0;m<e;m++)n[m]=m;function r(m){for(;n[m]!==m;)n[m]=n[n[m]],m=n[m];return m}for(let m=0;m<t.length;m+=3){let _=r(t[m]);n[r(t[m+1])]=_,n[r(t[m+2])]=_}for(let m=0;m<e;m++)s[r(m)]++;let o=[[-4.91,-.21,.222,.535,31],[-4.856,-.21,.224,.535,37],[-4.835,-.21,.215,.53,69],[-4.77,-.21,.207,.51,72],[-4.7,-.18,.19,.464,82],[-4.62,-.06,.185,.347,79],[-4.56,.02,.195,.275,63],[-4.42,.02,.195,.251,50],[-4.4,.02,.144,.2,39]],c=12,l=new Uint8Array((e+2*o.length*c*i.chunks.length)*16);l.set(i.points);let h=new Uint16Array(l.buffer),p=new Int8Array(l.buffer),y=[],g=[],d=new Uint8Array(e),x=new Uint8Array(e),f=e;function u(m,_){let S=f,T=i.ib[m<0?"footR":"footL"],E=_.startsWith("crew");for(let v=0;v<o.length;v++){let[A,R,b,L,P]=o[v];for(let C=0;C<c;C++){let M=C*2*Math.PI/c,I=Math.cos(M),O=Math.sin(M),V=f++,X=V*16,Y=[m*.31+I*b*1.08,R+O*L,-4.91+(A+4.91)*.75];for(let z=0;z<3;z++)h[V*8+z]=Math.round((Y[z]-i.lo[z])*8191/i.span);let Q=I*L,nt=O*b,ft=v===0?.01:v===8?.55:v===4||v===5?.18:.02,W=127/(Math.abs(Q)+Math.abs(nt)+ft);if(p[X+6]=Math.round(Q*W),p[X+7]=Math.round(nt*W),l.set([P,Math.round(P*(E?.7:.86)),Math.round(P*(E?.47:.79)),128,T,T,255,0],X+8),v>0){let z=S+v*c+(C+1)%c;g.push(V-c,z-c,z,V-c,z,V)}}}for(let v=1;v<c-1;v++)g.push(S,S+v+1,S+v)}for(let[m,_,S]of i.chunks){let T=g.length,E=m==="crew1"||m==="crew2";for(let v=_;v<_+S;v++){let A=t[v],R=s[r(A)],b=A*16,L=l[b+12];if(!x[A]){if(x[A]=1,L===i.ib.head)R===17||R===10||R===9&&h[8*A+2]*i.span/8191+i.lo[2]>.2||m==="woman2"&&R===28?d[A]=1:R===141?l[b+11]=32:R===65&&E?l[b+11]=96:R>=21&&R!==65&&l[b+11]===0&&(l[b+11]=64);else if(L===i.ib.footR||L===i.ib.footL)d[A]=1;else if(L===i.ib.handR||L===i.ib.handL)R<=31&&(l[b+11]=192);else if(E&&R===31)d[A]=1;else if(E&&R===61){l[b+11]=160;let P=h[8*A+1]*i.span/8191+i.lo[1];h[8*A+1]=Math.round((1.12*P-.006-i.lo[1])*8191/i.span)}else if(m==="girl0"&&R===208)d[A]=1;else if(m==="worker1"&&(R===30||R===31))d[A]=1;else if(m==="worker1"&&R===171)l[b+11]=224;else if(R===171&&/^woman[012]$|^girl0$/.test(m)){let P=h[8*A+2]*i.span/8191+i.lo[2];if(P<-2.35&&(L===i.ib.chest||L===i.ib.root))for(let C=0;C<2;C++){let M=h[8*A+C]*i.span/8191+i.lo[C];h[8*A+C]=Math.round((M*(1-.36*(-2.35-P))-i.lo[C])*8191/i.span)}}else if(R===23&&(m==="man2"||m==="man1"||m==="old3")&&l[b+8]>149&&l[b+11]===0){let P=h[8*A+1]*i.span/8191+i.lo[1];h[8*A+2]*i.span/8191+i.lo[2]<-1.65&&(h[8*A+1]=Math.round((.6*P-i.lo[1])*8191/i.span))}}}if(m==="girl0"||m==="woman2"){let[v,A]=m==="girl0"?i.at.woman1:i.at.woman3;for(let R=v;R<v+A;R+=3)s[r(t[R])]===111&&g.push(t[R],t[R+1],t[R+2])}for(let v=_;v<_+S;v+=3){let A=t[v],R=t[v+1],b=t[v+2];!d[A]&&!d[R]&&!d[b]&&g.push(A,R,b)}u(-1,m),u(1,m),y.push([m,T,g.length-T])}let a=Object.fromEntries(y.map(([m,_,S])=>[m,[_,S]]));return{...i,points:l,n:f,m:g.length,idx:Uint32Array.from(g),chunks:y,at:a}}var sf=`
vec3 stature(vec3 p,float head,float child,float seated){
 float leg=mix(1.47,1.20,child);
 float width=mix(.77,.78,child),chest=mix(1.13,1.16,child);
 float rise=mix(-4.96+1.96*leg,-2.95,seated);
 float torso=rise+(p.z+2.95)*chest;
 float height=mix(.45,.65,child);
 float neck=rise+1.92*chest;
 float z=p.z< -2.95?rise+(p.z+2.95)*leg:torso;
 z=mix(z,neck+(p.z+1.03)*height,head);
 return vec3(p.xy*mix(width,mix(.385,.555,child),head),z);
}
`,ep=`
float bandAt(float dist,float width,float px){
 return 1.-smoothstep(width-px,width+px,abs(dist));
}
vec3 complexion(vec3 albedo,vec3 p,float px,inout float gloss){
 vec2 eye=vec2(abs(p.x)-.303,p.z+.022);
 float x=eye.x/.145,arc=max(0.,1.-x*x);
 float y=eye.y-.022*x-.014*arc;
 float fade=(1.-smoothstep(.05,.25,px))*smoothstep(.28,.56,-p.y);
 float pupil=length(vec2(eye.x,eye.y-.005));
 float aperture=max(abs(y)-.051*arc,abs(eye.x)-.145);
 float lid=1.-smoothstep(-px,px,aperture);
 vec3 sclera=vec3(.39,.34,.30)*(1.-.52*smoothstep(-.01,.07,y));
 vec3 iris=mix(vec3(.067,.041,.023),vec3(.012,.009,.007),smoothstep(.04,.073,pupil));
 iris*=1.-.87*bandAt(pupil,.036,px);
 vec3 eyes=mix(sclera,iris,bandAt(pupil,.074,px));
 eyes+=vec3(.68)*bandAt(length(eye-vec2(.018,.029)),.015,px);
 float brow=eye.y-.14+.041*x*x;
 float browMask=bandAt(brow,.028,px)*bandAt(x,1.18,px*5.);
 float lash=bandAt(y-.051*arc,.014,px)*bandAt(x,1.,px*5.);
 float orbit=exp(-dot(eye*vec2(4.,6.),eye*vec2(4.,6.)));
 vec3 skin=albedo*(1.-.45*orbit);
 skin=mix(skin,eyes,lid);
 skin*=1.-.84*max(lash,browMask);
 float lip=p.z+.543-.038*pow(min(1.,abs(p.x)*4.3),2.);
 float mouth=bandAt(p.x,.226,px);
 skin*=mix(vec3(1.),vec3(.84,.57,.60),mouth*bandAt(lip,.043,px));
 skin*=1.-.72*bandAt(lip,.012,px)*mouth;
 skin*=1.-.65*bandAt(length(vec2(abs(p.x)-.091,(p.z+.351)*1.6)),.026,px);
 gloss+=.43*lid*fade;
 return mix(albedo,skin,fade);
}
vec3 attire(vec3 p,vec3 pos,vec3 n,vec3 fibre,vec3 base,inout vec3 detail,inout float gloss){
 // Project in bind space. A sleeve carries the very same threads through
 // every swing and the normal frame follows the bent elbow or knee.
 vec3 dx=dFdx(p),dy=dFdy(p),axis=abs(cross(dx,dy));
 vec2 uv=axis.z>max(axis.x,axis.y)?p.xy:(axis.x>axis.y?p.yz:p.xz);
 vec3 micro;vec3 sampleRGB=swatch(11,uv*.87,micro);
 detail=.14*fibre+unpackRelief(pos,uv,n,micro.xy)*.65;
 float tone=dot(sampleRGB,vec3(.3,.55,.15));
 float grain=(uv.y+.29*uv.x)*137.;
 float fine=1.-smoothstep(1.,3.,fwidth(grain));
 float crease=p.z*22.+3.*sin(uv.x*8.+p.z*6.)+1.2*sin(uv.x*19.);
 float bend=exp(-8.*abs(p.z+3.82))+exp(-7.*abs(p.z+2.35));
 float fold=sin(crease)*bend*(1.-smoothstep(.6,2.1,fwidth(crease)));
 gloss+=.16*(1.-micro.b);
 return base*clamp(.65+.9*tone,.78,1.21)*(1.+.029*sin(grain)*fine+.15*fold);
}
`;var ma=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];var ze=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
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
/* four companies on one land (the main game): one channel each = distance to its border, above zero inside. The upper half of the picture is the land before the last change, the lower half after it. What a company
   keeps stays, what it wins grows out of its border, what it loses draws back */
uniform sampler2D uFourT;uniform float uFour,uFourK;uniform vec3 uFourC[4];
vec4 four(vec2 p){
 vec2 u=vec2((p.x+190.)/390.,(205.-p.y)/377.);if(min(u.x,u.y)<0.||max(u.x,u.y)>1.)return vec4(-14.);u.y=clamp(u.y,.002,.998)*.5;
 vec4 b=(texture(uFourT,u+vec2(0.,.5))-.5)*28.;if(uFourK>=1.)return b;vec4 a=(texture(uFourT,u)-.5)*28.;
 return max(min(a,b),max(a-uFourK*18.,b-(1.-uFourK)*18.));
}
/* the land of a company as on a school map: a band of its colour inside the border, a breath of it over the rest, and a bright line with a dark one between two neighbours. sea: 1 on water */
vec3 rim4(vec3 c,vec2 p,float px,float sea){
 if(uFour<=0.)return c;vec4 s=four(p);float m=max(max(s.x,s.y),max(s.z,s.w)),w=max(.20,px*1.15),day=mix(1.,.62,uMix);if(m<-2.6*w)return c;
 vec3 C=(m==s.x?uFourC[0]:m==s.y?uFourC[1]:m==s.z?uFourC[2]:uFourC[3])*day;
 float far=smoothstep(.03,.30,px),e=max(m,0.),wide=mix(1.1,3.4,far),band=exp(-e*e/(wide*wide))*mix(.42,.74,far)*mix(1.,.60,sea),veil4=mix(.0,.17,far)*(1.-sea);
 float lum=dot(c,vec3(.3,.55,.15));
 c=mix(c,C*(lum*1.35+.05),max(band,veil4)*uFour);
 float line=1.-smoothstep(.55,1.15,abs(m-.95*w)/w),key=1.-smoothstep(.5,1.3,abs(m+.35*w)/w);
 c=mix(c,vec3(.012,.026,.034)*day,key*.80*uFour);
 return mix(c,C*1.10,line*uFour);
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
`,np=ze+ef+j0,ga=`#define TOWNS
${ze}
uniform float uStill;
in vec3 position;in vec2 aN;in float aC,aK,aS;in vec2 aU;in vec4 iP,iR,iA,iB;uniform mat4 uVP;uniform sampler2D uPal;uniform float uLight[14];
out vec3 vP,vN,vC;out vec2 vU;out float vS;flat out float vK,vL,vH,vG,vM;out vec3 vQ;
in float iBuild;
out float vCut;
float ease(float x){x=clamp(x,0.,1.);float s=1.-x;return 1.-s*s*s*(1.-2.2*x*1.0);}
void main(){
 vec3 p=position*8.,n=octn(aN);float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):ease((uT-iR.z)*1.35);
 vG=iR.w<0.&&uT<iR.z?1.:0.;if(vG>.5)g=ease((uT+iR.w+2.)*1.8);      /* planned, not built yet */
 if(uStill>.5&&vG>.5)g=1.;      /* a stopped clock cannot animate a ghost in */
 // Measure the lift in the original model before cartographic exaggeration.
 // The planned rotors are at zero phase until commissioning.
 vCut=vG>.5&&iBuild>0.?iP.z+p.z*iP.w-iBuild:-100.;
#ifdef FLOATS
 if(aK==33.){
   vec2 pivot=vec2(aU.x*.01,0.);float w=1.1*uT;
   mat2 spin=mat2(cos(w),-sin(w),sin(w),cos(w));
   p.xy=pivot+spin*(p.xy-pivot);n.xy=spin*n.xy;
 }
#endif
 // Hub-local rotation shared by the beauty and depth passes.
 if((aK==25.||aK==26.)&&aU.y>0.){
   vec2 pivot=aU*.01;float phase=iA.w*6.2831853;
   mat2 spin=mat2(cos(phase),-sin(phase),sin(phase),cos(phase));
   p.xz=pivot+spin*(p.xz-pivot);n.xz=spin*n.xz;
 }
#ifdef ROTOR
 #if defined(WHEEL) || defined(COG)
 float w=uT*ROTOR+iA.w*40.;
 #else
 float w=(uT+uGo)*ROTOR+iA.w*40.;          /* uGo: how far the wind of the hour has turned them more or less than usual */
 #endif
 if(vG>.5)w=0.;
 // Fit blades at the hub. A horizontal cut alone leaves detached tips
 // in the air while the tower is still below the axle.
 #if !defined(WHEEL) && !defined(COG)
 if(vG>.5&&iBuild>0.){
   g*=smoothstep(iP.z,iP.z+.35*iP.w,iBuild);
   vCut=-1.;
 }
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
 float leaf=step(14.5,aK)*step(aK,15.5);
#ifndef MOVES
 if(leaf>.5&&(aC==37.||aC==38.)){
   vec3 mid=vec3(0.,0.,.35);
   p=mid+(p-mid)*mix(.79,1.,smoothstep(2.2,4.6,length(uEye-iP.xyz)));
 }
#endif
 if(leaf>.5)p.xy+=vec2(sin(uT*1.1+iP.x*3.),cos(uT*.9+iP.y*3.))*.018*p.z;
 p*=iP.w;vQ=p;
#ifdef MOVES
 vQ=position*8.*iP.w;
#endif
 p=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,p.z);n=vec3(n.x*iR.x-n.y*iR.y,n.x*iR.y+n.y*iR.x,n.z);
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
 vK=aK==33.?26.:aK;vS=mix(.30,1.,aS*aS);vU=aU*.5;vL=uLight[tb];vH=iA.w;
#ifdef MOVES
 vH=.5;
#endif
 gl_Position=uVP*vec4(vP,1.);if(g<.002)gl_Position=vec4(2.,2.,2.,1.);
}`,ip=`${ze}
${ao}
${ef}
${Q0}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH,vG,vM;out vec4 o;
in float vCut;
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
 else if(k==31){E=vec3(1.,.026,.006)*(.52+1.6*uMix);}
 else if(k>19&&k<23){                                                             /* plasma shines by itself, by day too: 20 the disc of an arc (vU: how far from its middle), 21 methane, 22 CO2 */
  float w=uT*(k==20?29.:17.)+vH*40.,fl=1.+.09*sin(w+vQ.z*11.)+.07*sin(w*1.73+vQ.x*17.),core;vec3 p=k==20?vec3(1.,.60,.26):k==21?vec3(1.,.09,.52):vec3(.07,.27,1.);
  if(k==20){float r=length(vU)/32.,a=atan(vU.y,vU.x+1e-5),e=.90+.035*sin(a*9.+uT*7.)+.030*sin(a*5.-uT*11.);core=1.-smoothstep(.05,.80,r);p=mix(p,vec3(.55,.30,1.),smoothstep(e-.22,e,r));fl*=1.-.9*smoothstep(e,e+.07,r);}
  else core=.62*pow(max(dot(N,V),0.),7.);
  C=vec3(0.);E=mix(p,vec3(1.,.96,.92),.03+.80*core)*fl*mix(k==20?1.25:1.05,k==20?2.2:1.35,uMix);}
 else C*=.965+.07*hash(floor(vQ.xy*23.+vQ.z*17.));
#if !defined(ROTOR)&&!defined(FLOATS)&&!defined(MOVES)
 if(uYa.w>0.){float top=k==15?(fall?smoothstep(.30,.95,N.z)*.72*step(.62,twig):smoothstep(.0,.85,N.z)*(.35+.55*step(.42,hash3(floor(vQ*13.))))):smoothstep(.28,.60,N.z)*(k==8?.30:k==17||k==13||k==14||k>=20&&k<=25||k==31?0.:.96),n=uYa.w<1.?patch2(vP.xy*5.3)*.62+patch2(vP.yx*13.7+3.)*.38:.5;top*=white(clamp(n*1.5-.25,0.,1.));C=mix(C,SNOW*(.93+.10*n),top);ao=mix(ao,1.,top*.35);gl*=1.-top;}
#endif
 float sh=dot(N,uSun)>0.?shade(vP,N)*cloudy(vP):0.;
 float rough=.64,coat=0.;
 float resolved=(1.-smoothstep(10.,32.,length(uEye-vP)))*uScans;
 // Filter out unresolved grains before the last gutter-safe mip.
 resolved*=1.-smoothstep(.010,.060,length(dQ));
 if(detail>0.&&k!=13&&k!=14&&k!=15&&k<20){
   float glass=clamp(gl*1.65,0.,1.);
   float strength=k==6||k==10?.43:k==7?.54:k==8?.055:.24;
   N=normalize(N+micro*detail*strength*(1.-.91*glass));
   ao*=mix(1.,grain.a,detail*(1.-glass));
   C*=1.+detail*(.5-grain.b)*.26*(1.-glass);
   rough=clamp(mix(k==6||k==10?.52:.76,.235,glass)+.58*(grain.b-.5),.17,.95);
   coat=detail*max(glass,k==6||k==10?.39:k==8?.76:k==7?0.:.10);
 }
 if(resolved>0.&&(k<13||k==15||k==17||k==18||k==19||k>=23&&k!=31)){
   float pane=win?clamp(gl*1.83,0.,1.):0.;
   patina(k,win,vH,vP,vQ,V,pane,resolved,C,N,gl,rough,coat);
   float lum=dot(C,vec3(.30,.59,.11));
   C=mix(C,vec3(lum),resolved*.125);
 }
 vec3 L=lit(N,ao,sh);if(k==15||k==16)L+=uSunC*max(-dot(N,uSun),0.)*.18;
 L+=vec3(1.,.62,.30)*uMix*vL*.34*smoothstep(1.1,.0,vQ.z)*(.35+.65*(1.-abs(N.z)))*step(vK,12.5);      /* street light on the walls */
 vec3 c=C*L+E;
 if(gl>0.){vec3 R=reflect(-V,N);float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);vec3 sky=mix(uHaze*1.05,uSkyC*1.15,smoothstep(-.1,.8,R.z));c=mix(c,sky*ao,clamp(F*gl*1.3+.10*gl,0.,.8)*(k==4?1.:.75))+uSunC*pow(max(dot(R,uSun),0.),90.)*sh*gl*2.2;}
 else c+=uSunC*.018*pow(max(dot(reflect(-V,N),uSun),0.),12.)*sh;
 if(coat>0.)c=varnish(c,N,V,sh,rough,coat,ao);
 if(resolved>0.&&(gl>0.||k==26||k==23||k==9)){
   float fres=pow(1.-clamp(dot(N,V),0.,1.),4.);
   float strength=k==26?.36:k==23||k==9?.09:.41*gl;
   vec3 refl=surroundings(vP,reflect(-V,gl>.1?normalize(vN):N),rough);
   c=mix(c,refl*mix(.65,1.,ao),resolved*(strength+.39*fres)*(1.-uMix*.68));
 }
 c=veil(c,vP.xy,k==9&&uFour>0.?.10:1.);      /* the token of a company keeps its colour on the old map */
 /* Cyan blueprint with the original silhouette. Stripe frequency follows
    the model, with the drawing becoming a solid tint in the distance. */
 if(vG>.5&&vCut>0.){
  float band=abs(fract((vQ.z+.16*vQ.x)*5.)-.5);
  if(band>.044&&abs(dot(N,V))>.16)discard;
  c=mix(c,vec3(.18,.75,.91),.54);
 }else if(vG>.5&&vCut<=-90.){
  float band=1.-smoothstep(.26,.39,abs(fract((vQ.z+.33*vQ.x)*4.)-.5));
  float hatch=mix(.54,band,1.-smoothstep(.03,.13,length(dQ)));
  float rimLight=pow(1.-clamp(dot(N,V),0.,1.),2.);
  vec3 plan=mix(vec3(.026,.275,.49),vec3(.32,1.38,1.65),hatch*.73+.27*rimLight);
  c=mix(c,plan*mix(1.,.65,uMix),.70);
 }
 o=vec4(out3(haze(c,vP)),1.);
}`,Zl=`${ze}
${sf}
uniform float uChild;flat out int vTag;
in vec3 position;in vec2 aO;in vec4 aC,aB,iP,iR,iA;uniform mat4 uVP;uniform vec4 uL,uJ,uK;uniform float uLight[14];out vec3 vP,vN,vC,vRest;out float vL,vG;
/* forwards by the angle a around the point m */
vec2 fwd(vec2 q,vec2 m,float a){float s=sin(a),c=cos(a);q-=m;return m+vec2(c*q.x+s*q.y,c*q.y-s*q.x);}
void main(){
 vRest=uL.xyz+position*uL.w;vec3 q=vRest,n=octn(max(aO,-1.));int l=int(aB.x+.5),act=int(iR.w+.5);float f=iR.z,s=sin(f),c=cos(f),h=.5+.5*s,d=l==1||l==3?1.:-1.;
 float w1=aB.y/255.,w2=aB.z/255.,w0=aB.w/255.,arm=.05*sin(f*.23+d),elb=.18,leg=0.,knee=0.,lean=0.,hop=0.;
 if(act==1){float kick=max(0.,c*d);leg=.41*s*d+.26*kick;knee=-.73*kick;arm=-.32*s*d;elb=.35+.14*c*d;lean=.067;hop=-.18*s*s;}
 else if(act==2){float u=h*h*(3.-2.*h);leg=.16*d;hop=-.037;lean=mix(.37,.08,u);if(l==1){arm=mix(.53,1.77,u);elb=mix(.38,1.09,u);}else{arm=mix(.61,.86,u);elb=.62;}}
 else if(act==3){arm=2.75+.22*sin(f*2.1+d);elb=.22+.2*sin(f*1.7+d);hop=1.05*max(0.,s);knee=-.75*max(0.,-s);leg=.42*max(0.,-s);hop-=.28*max(0.,-s);}
 else if(act==4){leg=.21*d+.32*(1.-h);knee=-.59*(1.-h);lean=mix(.82,.26,h);arm=mix(.21,1.05,h);elb=.45;hop=-.06-.16*(1.-h);}
 else if(act==5){if(l==1){arm=2.65;elb=.35+.40*sin(f*1.6);}lean=-.03;}
 else if(act==6){leg=1.42;knee=-1.35;arm=.72;elb=.5;hop=.20-(uK.y+4.96);}
 else if(act==7){leg=1.02+.34*s*d;knee=-(1.05+.36*c*d);arm=.90;elb=.38;lean=.10;hop=2.46-(uK.y+4.96);}
 else if(act==8){float r=.5+.5*sin(f*.67+d);leg=.10*d;lean=.08+.21*r;arm=.28+.38*r;elb=1.04-.67*r;}
 float seated=act==6||act==7?1.:0.;
 q=stature(q,l==5?1.:0.,uChild,seated);
 if((l==1||l==2)&&vRest.z< -2.72)q.z+=min(.27,(-2.72-vRest.z)*.38);
 vec2 hip=stature(vec3(0.,uK.xy),0.,uChild,seated).yz;
 if(l>0&&l<3){
   vec2 elbow=stature(vec3(0.,uJ.zw),0.,uChild,seated).yz;
   vec2 shoulder=stature(vec3(0.,uJ.xy),0.,uChild,seated).yz;
   q.yz=fwd(q.yz,elbow,elb*w2);n.yz=fwd(n.yz,vec2(0.),elb*w2);q.yz=fwd(q.yz,shoulder,arm*w1);n.yz=fwd(n.yz,vec2(0.),arm*w1);
 }else if(l==3||l==4){
   vec2 joint=stature(vec3(0.,uK.zw),0.,uChild,seated).yz;
   if(aC.a>.49&&aC.a<.51&&seated<.5){
     vec2 ankle=stature(vec3(.0,.04,-4.70),0.,uChild,seated).yz;
     float pitch=-(leg+knee)+.38*min(0.,knee);
     q.yz=fwd(q.yz,ankle,pitch);n.yz=fwd(n.yz,vec2(0.),pitch);
   }
   q.yz=fwd(q.yz,joint,knee*w2);n.yz=fwd(n.yz,vec2(0.),knee*w2);q.yz=fwd(q.yz,hip,leg*w1);n.yz=fwd(n.yz,vec2(0.),leg*w1);
 }else if(l==5){
   vec2 neck=stature(vec3(0.,.11,-1.03),0.,uChild,seated).yz;
   float nod=(act==4||act==2?.09:-lean*.5)+.028*sin(f*.51);
   q.yz=fwd(q.yz,neck,nod);n.yz=fwd(n.yz,vec2(0.),nod);
 }
 q.yz=fwd(q.yz,hip,lean*w0);n.yz=fwd(n.yz,vec2(0.),lean*w0);
 vec2 a=iR.xy;vP=vec3(iP.xy+iP.w*(-q.y*a+q.x*vec2(-a.y,a.x)),iP.z+iP.w*(q.z+4.96+hop));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);
 vec3 k=aC.rgb*aC.rgb*1.16;vC=aC.a>.95?k*iA.rgb*iA.rgb*1.41:k;vL=uLight[int(iA.w+.5)];vG=0.;vTag=int(aC.a*8.+.5);gl_Position=uVP*vec4(vP,1.);
}`,sp=`${ze}
${sf}
flat out int vTag;
in vec3 position;in vec2 aO;in vec4 aC,aB;uniform mat4 uVP;uniform vec4 uL,uAt,uTo,uB[63];uniform float uLight[14];out vec3 vP,vN,vC,vRest;out float vL,vG;
void main(){
 vRest=uL.xyz+position*uL.w;vec4 q=vec4(vRest,1.);int i=int(aB.x+.5)*3,j=int(aB.y+.5)*3;float w=aB.z/255.;vec4 r0=mix(uB[j],uB[i],w),r1=mix(uB[j+1],uB[i+1],w),r2=mix(uB[j+2],uB[i+2],w);vec3 x=vec3(dot(r0,q),dot(r1,q),dot(r2,q)),m=octn(max(aO,-1.)),n=vec3(dot(r0.xyz,m),dot(r1.xyz,m),dot(r2.xyz,m));
 bool head=i==6||i>=45;
 if(head){
   vec4 pivot=vec4(0.,.12,-1.,1.);
   vec3 neck=vec3(dot(uB[6],pivot),dot(uB[7],pivot),dot(uB[8],pivot));
   x=stature(neck,0.,0.,0.)+(x-neck)*vec3(.405,.405,.45);
 }else x=stature(x,0.,0.,0.);
 vTag=head?9:0;
 vec2 a=uTo.xy;vP=vec3(uAt.xy+uAt.w*(-x.y*a+x.x*vec2(-a.y,a.x)),uAt.z+uAt.w*(x.z+4.96));vN=vec3(-n.y*a+n.x*vec2(-a.y,a.x),n.z);vC=aC.rgb*aC.rgb*1.25;vG=aC.a;vL=uLight[int(uTo.z+.5)];gl_Position=uVP*vec4(vP,1.);
}`,rf=`${ze}
${ao}
${ep}
flat in int vTag;
in vec3 vP,vN,vC,vRest;in float vL,vG;out vec4 o;
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vP);float sh=shade(vP,N)*cloudy(vP),g=vG*vG;
 float facing=clamp(dot(N,V),0.,1.),edge=1.-facing;
 vec3 scatter=vec3(0.),albedo=vC;
 if(uQuality>.5||distance(vP,uEye)<5.){
   vec3 fibres;vec4 weave=grainMap(vP,vRest*.75,N,fibres);
   float px=max(.002,length(fwidth(vRest))*.45);
   float warm=vTag==1||vTag==6?1.:vTag==9?smoothstep(.04,.27,vC.r-vC.b)*smoothstep(.07,.22,vC.g):0.;
   vec3 detail=vec3(0.);
   if(vTag==0||vTag==8||vTag==5||vTag==7){
     albedo=attire(vRest,vP,N,fibres,vC,detail,g);
     if(vTag==5){
       float seam=bandAt(vRest.x,.021,px);
       float vertical=bandAt(abs(vRest.x)-.397,.076,px)*smoothstep(-2.4,-2.36,vRest.z);
       float tape=max(vertical,bandAt(vRest.z+2.35,.065,px));
       albedo=mix(albedo,vec3(.49,.54,.52)*(.76+.24*facing),tape)*(1.-.77*seam);
       g+=.22*tape;
     }else if(vTag==7){
       float bib=bandAt(vRest.x,.44,px)*(1.-smoothstep(-1.65,-1.62,vRest.z));
       float straps=bandAt(abs(vRest.x)-.372,.064,px);
       float belt=1.-smoothstep(-2.51,-2.46,vRest.z);
       float denim=max(bib,max(straps,belt))*(1.-smoothstep(.57,.74,abs(vRest.x)));
       albedo=mix(albedo,albedo*vec3(.11,.18,.27),denim);
     }
   }else if(vTag==2){
     float w=atan(vRest.x,vRest.y+.0001)*58.+2.8*sin(vRest.z*7.);
     float strand=sin(w)*(1.-smoothstep(1.,3.,fwidth(w)));
     albedo*=1.+.19*strand;detail=fibres*.22;g=.20;
   }else if(vTag==3){
     g=.49;detail=fibres*.05;
   }else if(vTag==4){
     detail=fibres*.32;g=.22;
     float y=vRest.y+.14;
     float lace=bandAt(fract(y*10.)-.5,.10,min(.48,px*9.));
     albedo*=1.-.6*lace*bandAt(y,.15,px)*smoothstep(-4.75,-4.63,vRest.z);
   }else{
     detail=fibres*.08;
     if(vTag==1)albedo=complexion(vC,vRest,px,g);
     if(vTag==6){
       float finger=abs(fract((vRest.y+.035)*11.)-.5);
       float joints=bandAt(finger,.072,min(.46,px*11.))*(1.-smoothstep(-3.23,-3.11,vRest.z));
       albedo*=1.-.56*joints*(1.-smoothstep(.022,.06,px));
     }
     albedo*=1.+(weave.a-.89)*.37;
   }
   N=normalize(N+detail);
   // Approximate single scattering through a rounded section of the figure.
   // Shorter chords transmit more of the warm rim of the sun.
   float nl=dot(N,uSun),path=2.*max(.05,facing)*(.55+.45*abs(nl));
   vec3 transmission=exp(-path*mix(vec3(3.2),vec3(1.3,2.4,3.8),warm));
   float back=max(0.,-nl)*(.3+.7*max(0.,-dot(V,uSun)));
   scatter=transmission*uSunC*back*mix(.12,.6,sh)*(.38+.45*warm)
           +vC*uSunC*max(0.,1.-abs(nl)*3.)*.085*sh;
   scatter+=uSkyC*pow(edge,4.)*weave.b*.065;
   g=clamp(g+(weave.b-.5)*.24,0.,1.);
 }
 vec3 L=mix(uGndC,uSkyC,N.z*.5+.5)*1.12+uSunC*(.16+.84*max(dot(N,uSun),0.)*mix(.35,1.,sh))+vec3(1.,.66,.36)*uMix*(.16+.45*vL)*(.6+.4*N.z);
 float r=pow(1.-clamp(dot(N,V),0.,1.),3.);vec3 c=albedo*L+scatter+uSkyC*r*.087*(1.-uMix*.5)+uSunC*pow(max(dot(normalize(uSun+V),N),0.),mix(10.,140.,g))*(.018+.27*g)*sh;
 c=veil(c,vP.xy,1.-.62*uFour);o=vec4(out3(haze(c,vP)),1.);
}`,rp=rf,of="precision highp float;out vec4 o;void main(){o=vec4(1.);}",op=`precision highp float;
flat in float vG;in float vCut;out vec4 o;
void main(){
 if(vG>.5&&(vCut>0.||vCut<=-90.))discard;
 o=vec4(1.);
}`,va=`${ze}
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
 gl_Position=uVP*vec4(vP,1.);}`,af=`${ze}
${ao}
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
 #if !defined(WALL) && !defined(QUIET)
 float resolved=uScans*(1.-smoothstep(.004,.024,length(fwidth(vP))))*(1.-smoothstep(6.,22.,length(uEye-vP)))*(1.-uYa.w);
 if(resolved>0.){
   vec3 nr;vec2 coord=vP.xy*1.54;
   vec3 grass=swatch(6,coord,nr);
   float green=smoothstep(-.05,.05,C.g-C.r);
   C=mix(C,C*(.46+grass*grass*3.1)*vec3(.93,1.,.85),resolved*.9);
   C=mix(C,grass*grass*vec3(.59,1.10,.36),resolved*green*.55);
   N=normalize(N+unpackRelief(vP,coord,N,nr.rg)*.73*resolved);
 }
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
 c=rim4(rim(c,vP.xy,px),vP.xy,px,0.);
 #endif
 c=haze(c,vP);
#ifdef QUIET
 {vec2 q=vP.xy;float e=max(max(smoothstep(165.,222.,q.y),smoothstep(-250.,-318.,q.y)),max(smoothstep(330.,425.,q.x),smoothstep(-330.,-415.,q.x)));if(e>.985)discard;vec2 qr=vec2(q.x*.80-q.y*.60,q.x*.60+q.y*.80);float nn=texture(uTile,qr/173.).b-.5;vec3 far=vec3(.0205,.108,.184)*(.94+.35*nn)*lit(vec3(0.,0.,1.),1.,1.)+uHaze*.024;c=mix(c,mix(far,wash(q,nn),om),e);}      /* the neighbours fade into the sea where the map ends */
#endif
 o=vec4(out3(c),1.);
}`,ap=`${ze}
in vec3 position;uniform mat4 uVP;out vec3 vP;void main(){vP=position;vP.z+=uRs.y;gl_Position=uVP*vec4(vP,1.);}`,cp=`${ze}
in vec3 vP;out vec4 o;uniform sampler2D uSea,uTile,uWave,uOldT,uBase;uniform vec4 uBoxS;uniform vec4 uFrame;
uniform sampler2D uMirror;uniform mat4 uMirrorVP;uniform float uMirrorAmount;uniform vec3 uRight;
/* the drawings on the sea of the old map (old.js): middle, half size, which one (below zero: it looks the other way) */
const vec4 INKS[${ma.length}]=vec4[${ma.length}](${ma.map(i=>`vec4(${i.map(t=>t.toFixed(1))})`)});
float drawn(vec2 q,float px){float a=0.;for(int i=0;i<${ma.length};i++){vec4 k=INKS[i];vec2 u=(q-k.xy)/k.z;if(max(abs(u.x),abs(u.y))<1.)a=textureLod(uOldT,vec2((abs(k.w)-.5+.5*u.x*sign(k.w))/4.,.5-.5*u.y),max(0.,log2(px*180./k.z)-.35)).r;}return min(1.,a*1.3);}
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
 c=rim4(rim(c,q,px),q,px,1.);
 o=vec4(out3(haze(c,vP)),1.);
}`,lp=`${ze}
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
}`,hp=`${ze}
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
}`,up=`#define TOWNS
${ze}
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
 gl_Position.z-=2.*uNear*mix(.004,mix(.10,.62,uFar),smoothstep(.25,1.2,uNear))/max(.05,abs(gl_Position.w));
 if(lf.y<.5||(plan<.5&&(age<0.||age>=1.2||uStill>.5)))gl_Position=vec4(2.,2.,2.,1.);
}`,fp=`${ze}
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
}`,dp=`#define TOWNS
${ze}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform float uNear;
out vec2 vU;out vec3 vP;flat out vec2 vC;
void main(){
 int town=int(iQ.y+.5);
 vec3 sw=swell(iS.xy,town);vec2 lf=lift(iS.xy,sw.xy,town);
 float up=smoothstep(0.,.6,uT-iQ.z),base=iS.z+lf.x,three=iQ.x>.5&&iQ.x<1.5?1.34:1.;
 float wide=max(iS.w*(1.+uFar),uPx*length(vec3(sw.xy,base)-uEye)*6.5)*three*1.05;
 vU=position.xy*1.05;vec2 at=sw.xy+wide*position.xy*mix(.5,1.,up),h=land2(at);
 vP=vec3(at,iS.z<.05?uRs.y+.034:h.r>.5?max(h.g*8.,base-.6)+.040:min(base,.10));
 vC=vec2(iQ.x,wide/1.05);
 gl_Position=uVP*vec4(vP,1.);
 gl_Position.z-=2.*uNear*mix(.0035,mix(.09,.60,uFar),smoothstep(.25,1.2,uNear))/max(.05,abs(gl_Position.w));
 if(lf.y<.5||up<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,pp=`${ze}
in vec2 vU;in vec3 vP;flat in vec2 vC;out vec4 o;
void main(){
#ifdef RISE
 if(gone(vP.xy))discard;
#endif
 int c=int(vC.x+.5);vec2 p=vU,q=abs(p);
 /* how far inside the line of the shape a point lies, as it is drawn on the ground */
 float d=c==1?.60-max(-p.y-.17,dot(vec2(q.x,p.y+.17),vec2(.866,.5))):c==2?.91-pow(pow(q.x,8.)+pow(q.y,8.),.125):c==3&&p.x>0.&&p.y>0.?.96-pow(pow(p.x,8.)+pow(p.y,8.),.125):.96-length(p);
 d*=vC.y;float w=clamp(fwidth(d),.006,1.2),band=max(.17,2.7*w);
 float inside=smoothstep(0.,w,d),line=inside*(1.-smoothstep(band,band+w,d)),rim=smoothstep(-w*1.1-.045,-.02,d)-inside;
 vec3 C=uFourC[c]*mix(1.,.62,uMix);
 float a=max(line*.96,inside*mix(.15,.56,smoothstep(.03,.16,w)));
 float all=a+max(0.,rim)*.60*(1.-a);if(all<.004)discard;
 o=vec4(out3(haze(mix(vec3(.012,.026,.034),C,a/max(all,1e-4)),vP))*all,all);
}`,mp=`#define TOWNS
${ze}
in vec3 position;in vec4 iP,iR,iA;uniform mat4 uVP;uniform float uLight[14],uNear;out vec2 vU;out vec3 vP;flat out vec4 vA;flat out float vL;
void main(){float g=iR.w>0.&&uT>iR.w?1.-smoothstep(0.,.5,uT-iR.w):smoothstep(0.,.5,uT-iR.z);vec2 p=position.xy*mix(.4,1.,g);vU=position.xy;vA=iA;vL=uLight[int(iA.w*255.+.5)];int tb=int(iA.w*255.+.5);vec3 sw=swell(iP.xy,tb);p*=iP.w*sw.z;vP=vec3(p.x*iR.x-p.y*iR.y,p.x*iR.y+p.y*iR.x,.022)+vec3(sw.xy,iP.z);vP.z+=lift(iP.xy,vP.xy,tb).x;gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.001,mix(.28,.9,uFar),smoothstep(.25,1.2,uNear))/max(.05,abs(gl_Position.w));if(g<.01)gl_Position=vec4(2.,2.,2.,1.);}`,gp=`${ze}
${ao}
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
 float closeRoad=uScans*(1.-smoothstep(.007,.036,px))*(1.-smoothstep(11.,33.,length(uEye-vP)));
 float sheen=.72;
 if(closeRoad>0.){
   // Share a fixed coordinate system across all the road quarters.
   bool road=m>e,kerbP=m>e-.085;
   int material=road?(age<.5?14:age<2.5?15:3):kerbP||zone<.5?5:work>.5?4:inner>.5?15:6;
   vec2 uv=vP.xy*(material==3?.86:material==5?2.45:1.55);
   vec3 nr,al=swatch(material,uv,nr);
   float wear=1.-smoothstep(.016,.039,abs(m-.905));
   vec3 face=al*al;
   if(material==3)face=face*vec3(.67,.72,.79)*(1.-.19*wear)+vec3(.008,.010,.013);
   if(material==5)face=face*2.7;
   if(material==6)face*=vec3(.61,1.13,.45);
   if(material==14)face*=vec3(1.7,1.35,.96);
   C=mix(C,face,closeRoad*.95);
   N=normalize(N+unpackRelief(vP,uv,N,nr.rg)*closeRoad*.86);
   sheen=clamp(nr.b,.34,.92);
 }
 if(age>1.5){
  float kerb=smoothstep(e-.075-px,e-.075+px,m)-s;
  C=mix(C,pave,kerb*(.9-.76*closeRoad)*(1.-fr));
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
 leaf*=1.-.88*closeRoad;C=mix(C,lc,leaf);N=normalize(mix(N,vec3((cr.gb*2.-1.)*1.15,.85),leaf*(.92-.80*uYa.z)));
 if(uYa.w>0.){float n=t2.b,w0=white(clamp(n*1.1,0.,1.));C=mix(C,SNOW*(.92+.14*n),w0*mix(mix(.90,mix(.55,.18,uYa.z*wd),leaf*mix(.6,1.,uYa.z)),(age<.5?.62:age<2.5?.34:.10)+.45*smoothstep(e+.055,e,m)*(1.-fr),s)*mix(1.,.72,work));}
 float alpha=age<.5?smoothstep(1.,.55,m+(t.b-.5)*.7)*.85:1.;if(uFar>0.){vec2 u=(vP.xy-uBox.xy)/(uBox.zw-uBox.xy);alpha*=mix(1.,smoothstep(.45,.75,texture(uHigh,vec2(u.x,1.-u.y)).r),smoothstep(.1,.45,uFar));}
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 c=C*lit(N,.86,sh);
 if(closeRoad>0.)c=varnish(c,N,normalize(uEye-vP),sh,sheen,.26*closeRoad,.8);
 vec2 l1=vec2(.93)-q;float lamp=exp(-dot(l1,l1)*16.)+.8*exp(-dot(vec2(.93-q.x,q.y),vec2(.93-q.x,q.y))*22.)+.8*exp(-dot(vec2(q.x,.93-q.y),vec2(q.x,.93-q.y))*22.);c+=C*vec3(1.,.66,.32)*lamp*uMix*vL*2.1;c=veil(c,vP.xy,1.);
 o=vec4(out3(haze(c,vP))*alpha,alpha);}`,vp=`${ze}
in vec3 position;in vec4 aW;uniform mat4 uVP;uniform vec4 uWay[15];uniform float uNear,uFar;out vec3 vP;out vec2 vU;flat out vec4 vA;flat out int vT;
void main(){vP=position;vU=aW.xy;int i=int(aW.z+.5);vT=i/16-1;i-=16*(vT+1);vec4 w=uWay[i];float rail=aW.w<.5?1.:0.,on=rail>.5?w.x:w.y;vA=vec4(rail,rail>.5?w.x:w.y,w.z,aW.w>1.5?1.:0.);gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.001,mix(.25,1.1,uFar),smoothstep(.25,1.2,uNear))/max(.05,abs(gl_Position.w));if(on<=0.||(aW.w>2.5&&w.w<.5))gl_Position=vec4(2.,2.,2.,1.);}`,xp=`${ze}
${ao}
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
 float sh=shade(vP,vec3(0.,0.,1.))*cloudy(vP);vec3 N=vec3(0.,0.,1.);
 float closeRoad=uScans*(1.-smoothstep(12.,35.,length(vP-uEye)))*(1.-uYa.w);
 if(closeRoad>0.){
   vec3 nr,albedo=swatch(vA.y>1.5&&vA.x<.5?3:14,vP.xy,nr);
   C*=mix(vec3(1.),albedo*albedo*5.4,closeRoad*.79);
   N=normalize(N+unpackRelief(vP,vP.xy,N,nr.rg)*.65*closeRoad);
 }
 vec3 c=veil(C*lit(N,.95,sh),vP.xy,1.);o=vec4(out3(haze(c,vP))*al,al);}`,yp=`${ze}
in vec3 position;in float aL;uniform mat4 uVP;uniform float uLink[32];out vec3 vP;void main(){vP=position;gl_Position=uVP*vec4(position,1.);if(uLink[int(aL+.5)]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,_p=`${ze}
in vec3 vP;out vec4 o;uniform float uFar;void main(){float a=mix(.75,.40,uFar);o=vec4(out3(haze(mix(vec3(.10,.115,.13),vec3(.22,.27,.36),uMix)*.9,vP))*a,a);}`,Mp=`${ze}
in vec3 position;in vec4 aF;uniform mat4 uVP;uniform float uLink[32],uFlow[32];out vec3 vP;out vec2 vU;flat out float vF;out float vE;
void main(){vP=position;vU=aF.xy;int i=int(aF.z+.5);vF=uFlow[i];vE=aF.w;gl_Position=uVP*vec4(position,1.);if(uLink[i]<.5)gl_Position=vec4(2.,2.,2.,1.);}`,Sp=`${ze}
in vec3 vP;in vec2 vU;flat in float vF;in float vE;out vec4 o;
void main(){float a=1.-abs(vU.y),g=vF,p=fract(vU.x*.045-uT*.22),k=smoothstep(0.,.8,p)*smoothstep(1.,.96,p);float core=smoothstep(.0,.9,a);vec3 c=mix(vec3(.10,.72,.66),vec3(1.,.95,.7),k*.6);float al=core*core*(.10+.80*k)*g*vE*mix(.55,.95,uMix);o=vec4(c*al*mix(1.,1.5,uMix),al*mix(.75,.15,uMix));}`,bp=`#define TOWNS
${ze}
in vec3 position;in vec4 iS,iQ;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec2 uWind;out vec2 vU;out vec3 vP;flat out vec4 vA;
void main(){int tb=int(iQ.w);float id=fract(iQ.w),t=fract(uT*.075+iQ.z+id),s=iS.w*(1.25+5.6*pow(t,.8))*(1.+uFar);vec3 p=iS.xyz,sw=swell(p.xy,tb);vec2 lf=lift(p.xy,sw.xy,tb);p=vec3(sw.xy,p.z);float h=hash(vec2(id*91.,iQ.z*17.));p.z=p.z*(1.+uFar*.9)+lf.x;p.z+=iS.w*(.25+15.*pow(t,.66));p.xy+=uWind*iS.w*(1.+30.*t*t)+vec2(sin(t*7.+h*6.),cos(t*6.+h*9.))*iS.w*1.3*t;
 vU=position.xy;vP=p;vA=vec4(iQ.x*smoothstep(0.,.025,t)*pow(1.-t,.85),iQ.y,h,t);vP+=(uRight*position.x+uUp*position.y)*s;gl_Position=uVP*vec4(vP,1.);if(iQ.x<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,wp=`${ze}
in vec2 vU;in vec3 vP;flat in vec4 vA;out vec4 o;uniform sampler2D uTile;
void main(){float d=length(vU);if(d>1.)discard;float n=texture(uTile,vU*.045+vA.z*3.).b;float a=vA.x*smoothstep(1.02,.25,d+(n-.5)*.8);vec3 N=normalize(vec3(vU.x,-.4,vU.y+.35));vec3 C=mix(vec3(.80),vec3(.060,.056,.054),pow(vA.y,.75));vec3 c=C*(mix(uGndC,uSkyC,N.z*.5+.5)*.95+uSunC*(.35+.45*max(dot(N,uSun),0.)));a*=mix(.80,.92,vA.y);o=vec4(out3(haze(c,vP))*a,a);}`,Tp=`${ze}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform float uNear;out vec2 vU;out vec3 vP;void main(){vU=position.xy;float r=abs(iS.w);vec2 s=-normalize(uSun.xy),n=vec2(-s.y,s.x);vP=vec3(iS.xy+(s*(position.x*1.5+.55)+n*position.y)*r,iS.z+mix(.004,.04,smoothstep(.15,.55,uNear)));gl_Position=uVP*vec4(vP,1.);gl_Position.z-=2.*uNear*mix(.002,(iS.w<0.?.10:.45*max(1.,r)),smoothstep(.25,1.2,uNear))/max(.05,abs(gl_Position.w));}`,Ap=`${ze}
in vec2 vU;in vec3 vP;out vec4 o;void main(){float a=smoothstep(1.,.15,length(vU))*.62*(1.-.55*uMix);o=vec4(0.,0.,0.,a);}`,Ep=`${ze}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform vec4 uFl;uniform vec2 uFk;out vec2 vU;flat out vec3 vC;flat out float vA;
void main(){float t=uT,k=uFk.y,f=mix(.050,.034,k)*(.75+.5*iS.w);vec3 p=iS.xyz;p.z=fract(p.z-t*f);p.xy=fract(p.xy+vec2(.020,-.007)*t*(.6+.8*iS.w)+.012*vec2(sin(t*1.3+iS.w*40.),cos(t*1.1+iS.z*50.))-uFl.xy/uFl.w)-.5;
 vec3 q=vec3(uFl.xy+p.xy*uFl.w,uFl.z+p.z*uFl.w*.46);float e=max(abs(p.x),abs(p.y)),s=uFl.w*mix(.0021,.0022,k)*(.6+.8*iS.w),a=t*(1.4+2.*iS.w)+iS.x*40.;vU=position.xy;vec2 d=position.xy;if(k>.5)d=vec2(d.x*cos(a)-d.y*sin(a),(d.x*sin(a)+d.y*cos(a))*(.35+.65*abs(sin(a*.7))));
 vC=k>.5?(iS.w<.4?vec3(.62,.34,.05):iS.w<.75?vec3(.58,.20,.04):vec3(.42,.12,.04)):vec3(1.,1.02,1.05);vA=step(iS.y,uFk.x)*smoothstep(.5,.40,e)*smoothstep(0.,.06,p.z)*smoothstep(1.,.85,p.z);
 gl_Position=uVP*vec4(q+(uRight*d.x+uUp*d.y)*s,1.);if(vA<=.01)gl_Position=vec4(2.,2.,2.,1.);}`,Cp=`${ze}
in vec2 vU;flat in vec3 vC;flat in float vA;out vec4 o;uniform vec2 uFk;void main(){float d=length(uFk.y>.5?vU*vec2(1.,1.5):vU),a=smoothstep(1.,uFk.y>.5?.8:.25,d)*vA*mix(.92,.95,uFk.y);o=vec4(vC*mix(vec3(.95),vec3(.50,.56,.70),uMix)*a,a);}`,Rp=`#define TOWNS
${ze}
in vec3 position;in vec4 iS;uniform mat4 uVP;uniform vec3 uRight,uUp;uniform float uLight[14];out vec2 vU;flat out vec4 vL;void main(){vU=position.xy;int w=int(iS.w+.5),c=w>99?(w-100)/20:-1,t=c<0?w:(w-100)%20;vec3 sw=swell(iS.xy,t);vec2 lf=lift(iS.xy,sw.xy,t);
 /* above a town the shine of its windows at night; above a plasma plant that of its flame, by day too */
 vL=c<0?vec4(vec3(1.,.60,.26)*uLight[t]*uMix*(1.+.9*uFar)*.23,2.6*(1.+.8*uFar)):vec4((c==0?vec3(1.,.62,.32):c==1?vec3(1.,.28,.70):vec3(.28,.50,1.))*mix(.34,.62,uMix)*(1.+.08*sin(uT*17.+iS.x*7.)+.06*sin(uT*29.+iS.y*5.))*(1.+.7*uFar),1.25*(1.+3.4*uFar));
 vL.rgb*=lf.y*(c<0?smoothstep(3.,16.,uFog.x):1.);vec3 p=vec3(sw.xy,iS.z+lf.x)+(uRight*position.x+uUp*position.y)*vL.w;gl_Position=uVP*vec4(p,1.);if(vL.r+vL.b<.003)gl_Position=vec4(2.,2.,2.,1.);}`,Pp="precision highp float;in vec2 vU;flat in vec4 vL;out vec4 o;void main(){float d=max(0.,1.-length(vU));o=vec4(vL.rgb*d*d,0.);}",Ip=`${ze}
in vec3 vP,vN,vC,vQ;in vec2 vU;in float vS;flat in float vK,vL,vH;out vec4 o;uniform float uCl;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);float e=max(dot(N,V),0.),a=smoothstep(.02,.55,e)*uCl;vec3 L=mix(uGndC,uSkyC,N.z*.35+.65)*.95+uSunC*(.30+.42*max(dot(N,uSun),0.));o=vec4(out3(haze(vec3(.90)*L,vP))*a,a);}`,Jl="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Lp=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+71.7));}
vec4 vor(vec2 p,float n,float j){vec2 i=floor(p),f=fract(p),b,r0;float m=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;float d=dot(r,r);if(d<m){m=d;r0=r;b=g;id=h1(c+13.1);}}
 float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=b+vec2(x,y),c=mod(i+g,n),r=g+.5+(h2(c)-.5)*j-f;vec2 d=r-r0;if(dot(d,d)>1e-5)e=min(e,dot(.5*(r0+r),normalize(d)));}return vec4(sqrt(m),e,id,0.);}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y);}
void main(){vec2 u=vU;vec4 a=vor(u*vec2(16.),16.,.86),c=vor(u*72.,72.,.9);float n=vn(u*8.,8.)*.36+vn(u*19.+.3,19.)*.26+vn(u*47.,47.)*.2+vn(u*113.,113.)*.18;o=vec4(a.z,clamp(a.y,0.,1.),n,clamp(1.-c.x*1.25,0.,1.));}`,Np=`precision highp float;in vec2 vU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec2 p=vU*16.,i=floor(p),f=fract(p);float top=0.,id=.5;vec2 n=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,16.),r=g+.5+(vec2(h1(c),h1(c+71.7))-.5)*.72-f;float R=.56+.30*h1(c+31.3),d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d)*(.72+.5*h1(c+57.1));if(h>top){top=h;n=-r/R;id=h1(c+13.1);}}}
 o=vec4(clamp(top,0.,1.),n*.5+.5,id);}`,Dp="precision highp float;in vec3 position;uniform vec3 uScale;uniform vec4 uBox;out float vZ;void main(){vZ=position.z;vec2 p=(position.xy*uScale.xy-uBox.xy)/(uBox.zw-uBox.xy);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}",Fp="precision highp float;in float vZ;out vec4 o;void main(){o=vec4(1.,vZ,0.,1.);}",Up="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D uIn;uniform vec2 uStep;void main(){float s=0.,w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);s+=g*texture(uIn,vU+uStep*float(i)).r;w+=g;}o=vec4(s/w);}",Op=`precision highp float;in vec2 vU;out vec4 o;
void main(){vec2 u=vU*6.28318;vec2 g=vec2(0.);float h=0.,s=1.;for(int i=0;i<22;i++){float a=float(i)*2.39996,f=2.+float(i)*1.35;vec2 k=floor(vec2(cos(a),sin(a))*f+.5);if(dot(k,k)<.5)continue;float w=.9/(1.+.16*float(i)),p=dot(k,u)+float(i*i)*1.7;h+=sin(p)*w;g+=normalize(k)*cos(p)*w;s+=w;}o=vec4(clamp(g/s*1.5+.5,0.,1.),clamp(h/s*1.3+.5,0.,1.),1.);}`;function zp(i,t){let e=!(i[4]&1),n=t.age>=4;return{narrow:e,modern:n,x:e?.61:n?.33:-.08,y:-.39,s:.46*(e?.76:n?.87:1)}}function Vp(i,t){let e=i.a/1e3,n=Math.cos(e),s=Math.sin(e);return(r,o)=>[t[0]/100+r*n-o*s,t[1]/100+r*s+o*n,t[2]/100]}var jl=[[.79,.16,.09],[.11,.4,.39],[.21,.35,.6],[.86,.42,.12]],Bp=[1,1,1];function Gp(i,t,e,n,s,r,o,c,l){let{narrow:h,modern:p,x:y,y:g,s:d}=zp(t,e),x=Vp(i,t),f=i.a/1e3,u=0;function a(m,_,S,T,E,v=0,A=Bp){o(r+m,_,...x(S,T),E,f+v,A,Bp,s,c(t[5],85+u++))}if(p&&a("m","statue",h?.18:-.7,h?-.94:-.39,h?.62:1.1,-f),a(p?"fair":"m","market",y,g,d,0,jl[(s+(p?1:0))%jl.length]),h)n>4&&a("y0","bike",.58,-.97,.5,0,jl[0]);else if(a("bench","parkseat",-.99,-.42,.8,Math.PI/2),a("t0","tree1",-1.02,-.94,1.31),p||a("t1","tree1",.81,-.44,1.49),n>5&&a("x","fir",-.98,.02,.87),n>4)for(let m=0;m<(l?2:4);m++)a("y"+m,m%2?"bikeb":"bike",-.64+m*.16,-.95,.49,-Math.PI/2+c(s,m)*.19,jl[m]);a("t2","tree1",.98,-.99,1.14),e.age>0&&a("light","lantern",1.046,.03,.94),!l&&!h&&a("bed","flowers",-.47,.054,1)}function Hp(i,t,e,n){let{x:s,y:r,s:o}=zp(t,e),c=Vp(i,t),l=[];function h(p,y,g,d){let x=c(s+o*p,r+o*y);x[2]+=.032,l.push({at:[...x,i.a/1e3+g],job:d,scale:o})}return h(-.19,.233,-1.47,"serve"),h(-.12,-.29,1.71,"buy"),n||(h(.25,.213,-1.78,"serve"),h(.32,-.32,1.96,"buy")),l}function Wp({make:i,decorate:t,box:e,rod:n,tube:s,round:r,face:o}){i("market",()=>{for(let g of[-.54,.54]){for(let d of[-.115,.384])e(g-.018,g+.018,d-.018,d+.018,0,.68,35,27),n([g,d,.51],[g*.67,d,.67],.012,20);n([g,-.21,.65],[g,.13,.785],.018,35),n([g,.13,.785],[g,.47,.65],.018,35)}for(let g of[-.115,.384])e(-.58,.58,g-.018,g+.018,.659,.685,20);for(let g=0;g<11;g++){let d=(g-5.5)*.117,x=d+.117,f=g%2?0:9;for(let u of[-1,1]){let a=.13+u*.35,m=u<0?d:x,_=u<0?x:d,S=[[m,a,.645],[_,a,.645],[_,.13,.79],[m,.13,.79]];o(S,33,f,255),o(S.reverse(),33,f,175),o([[m,a,.59],[_,a,.59],[_,a,.645],[m,a,.645]],33,f),o([[m,a,.59],[(m+_)/2,a,.565],[(m+_)/2,a,.565],[_,a,.59]],33,f)}}e(-.542,.542,-.101,.097,.012,.217,35,27),e(-.59,.59,-.119,.12,.207,.23,20,27);for(let g=0;g<4;g++)e(-.524,.524,-.111,-.098,.041+g*.041,.076+g*.041,g%2?20:21,27);for(let g of[-.48,0,.48])e(g-.015,g+.015,-.118,-.105,.015,.207,35);for(let[g,d]of[[-.411,27],[-.16,28],[.09,37]]){e(g-.115,g+.115,-.09,.088,.23,.252,19);for(let x of[-.09,.09])e(g-.117,g+.117,x-.007,x+.007,.228,.275,21);for(let x of[-.118,.118])e(g+x-.007,g+x+.007,-.094,.094,.23,.275,20);for(let x of[-.072,0,.072])for(let f of[-.039,.039])r([[.026,.251,d],[.037,.277,d],[.021,.302,d],[0,.306,d]],{x:g+x,y:f,n:6})}e(.3,.46,-.086,.072,.23,.26,34),e(.34,.42,-.038,.027,.26,.312,50),r([[.054,.3,34],[.108,.344,50],[.091,.348,50],[0,.316,34]],{x:.38,n:12}),n([-.38,.114,.76],[-.38,.114,.626],.006,34),r([[.011,.54,47],[.043,.568,47],[.034,.619,34],[.088,.619,34],[.024,.654,34]],{x:-.38,y:.114,k:[13,13,0,0],n:8})}),i("flowers",()=>{e(-.276,.276,-.086,.086,.01,.095,53);for(let g of[-.088,.088])e(-.285,.285,g-.009,g+.009,.092,.121,2);for(let g=0;g<7;g++){let d=(g-3)*.07,x=Math.sin(g*7)*.036,f=.17+.037*Math.cos(g*3);r([[.022,.088,39],[.061,.132,37],[.024,f,37],[.045,f+.008,g%2?27:28],[0,f+.042,0]],{x:d,y:x,n:5})}});for(let[g,d]of[["row2",-.333],["row3",-.353]])t(g,()=>{for(let x of[-1,1]){let f=x*.355;e(f-.187,f+.187,d-.017,d+.008,.037,.223,33),e(f-.167,f+.167,d-.026,d-.009,.055,.209,25,24),e(f-.128,f+.128,d-.03,d-.023,.191,.2,47,13),e(f-.009,f+.009,d-.037,d-.022,.049,.218,34),e(f-.187,f+.187,d-.046,d,.038,.058,35);for(let u=0;u<7;u++){let a=f+(u-3.5)*.057,m=a+.057,_=u%2?33:g==="row2"?31:27;o([[a,d-.094,.233],[m,d-.094,.233],[m,d,.296],[a,d,.296]],_),o([[a,d-.094,.203],[m,d-.094,.203],[m,d-.094,.233],[a,d-.094,.233]],_)}n([f-.168,d,.17],[f-.168,d-.089,.228],.007,34),n([f+.168,d,.17],[f+.168,d-.089,.228],.007,34)}});t("office",()=>{for(let g of[-.43,-.23,0,.23,.43])e(g-.011,g+.011,-.417,-.387,.04,2.095,12);e(-.51,.21,-.596,-.4,.344,.375,17);for(let g of[-.482,.182])n([g,-.583,0],[g,-.583,.35],.014,23);for(let g of[-.11,.11])e(g-.249,g-.051,-.562,-.545,.012,.301,32),e(g-.235,g-.065,-.569,-.556,.038,.279,25,24);e(-.263,-.057,-.576,-.561,.279,.298,47,13);for(let g=0;g<2;g++){let d=.22+g*.13;e(d-.054,d+.054,.12,.289,2.13,2.213,11);for(let x=0;x<4;x++)e(d-.041,d+.041,.132+.035*x,.15+.035*x,2.212,2.226,17)}}),t("church2",()=>{for(let g of[-1,1]){for(let f of[-.72,-1.05])n([f,.41*g,1.48],[-.884,0,3.23],.012,39,5,.004);let d=(f,u,a)=>s(1,[-.885,g*(.353+f)-.009,.633],u,u,.018,a,{n:16});d(0,.204,50),d(.018,.178,26);let x=g*.386;n([-.885,x,.633],[-.799,x,.691],.012,33),n([-.885,x,.633],[-.974,x,.742],.01,33);for(let f=0;f<12;f++){let u=f*Math.PI/6,a=m=>[-.885+m*Math.cos(u),x,.633+m*Math.sin(u)];n(a(.145),a(.167),.008,50,4)}for(let f=0;f<5;f++){let u=-.38+f*.341,a=.396*g;e(u-.074,u+.074,a-.011,a+.011,.136,.383,25,13);let m=u-g*.074,_=u+g*.074;o([[_,a,.383],[m,a,.383],[u,a,.47],[u,a,.47]],25,13),e(u-.009,u+.009,a-.017,a+.017,.136,.449,33),e(u-.1,u+.1,a-.031,a+.031,.103,.139,53);for(let S of[m,_])n([S,a,.383],[u,a,.47],.011,33)}}e(-1.245,-1.216,-.149,.149,.01,.4,53),e(-1.258,-1.244,-.116,.116,.01,.378,35),e(-1.268,-1.254,-.01,.01,.01,.378,46)}),t("house1",()=>{e(-.068,.068,-.322,-.297,.338,.469,25,13),e(-.007,.007,-.33,-.321,.331,.478,33),e(-.087,.087,-.337,-.3,.314,.341,33),e(-.088,.088,-.312,-.286,.006,.219,33),e(-.071,.071,-.317,-.311,.008,.205,39),e(-.11,.11,-.374,-.295,.002,.033,53);for(let g of[-.39,.39])n([g,-.311,.017],[g,-.311,.255],.014,17);n([-.48,-.359,.223],[.48,-.359,.223],.014,17)})}function qp({make:i,decorate:t,box:e,tube:n,rod:s,face:r,U:o}){let g=(a,m,_,S,T)=>{let E=_>0?m:a,v=_>0?a:m;r([[E,_,S],[v,_,S],[v,_,S+T],[E,_,S+T]],32,24)},d=(a,m,_,S,T)=>{for(let E of[-1,1]){let v=E<0?a:m,A=E*_;r([[v,-A,S],[v,A,S],[v,A,S+T],[v,-A,S+T]],32,24),g(a,m,A,S,T);for(let R of[-.65,-.22,.22,.65])s([v,A*R,S],[v,A*R,S+T],.005,45,4)}},x=(a,m)=>{s([a,0,m],[a,0,m+.242],.011,11,6,.007,26);let _=o.length;e(a-.009,a+.009,-.092,.092,m+.169,m+.183,45,33,.002);for(let S=_;S<o.length;S+=2)o[S]=Math.round(100*a);e(a-.012,a+.012,-.012,.012,m+.232,m+.252,47,13)},f=(a,m)=>{for(let[_,[S,T,E]]of m.entries()){if(s([S,a*T,E-.022],[S,a*T,E+.055],.004,11,4,.004,26),!_)continue;let[v,A,R]=m[_-1];s([v,A*a,R+.055],[S,T*a,E+.055],.005,45,4,.005,26)}},u=(a,m,_)=>{for(let S of[-1,1])s([a,0,m],[a+.08,_*S,.17],.004,10,4),s([a,0,m],[a-.08,_*S,.17],.004,10,4)};t("sailship",()=>{u(-.24,.965,.16),u(.26,.99,.16);for(let[a,m]of[[-.24,1],[.26,1.12]]){for(let[_,S]of[[.56,.258],[.86,.2]])s([a+.068,-S,_],[a+.068,S,_],.008,19);e(a-.125,a,-.005,.005,m-.073,m-.018,27)}s([-.65,0,.135],[-.24,0,.96],.005,19),s([-.24,0,.96],[.26,0,1.07],.005,19),s([.26,0,1.07],[.92,0,.3],.005,19),e(-.56,-.34,-.095,.095,.12,.195,19,0,.015),e(-.57,-.33,-.1,.1,.195,.211,2)}),t("steamship",()=>{u(-.62,.8,.14),u(.6,.8,.14),s([-.62,0,.85],[.6,0,.85],.004,10),d(.097,.283,.103,.37,.045);for(let a of[-1,1])for(let m=-.35;m<.3;m+=.108)n(1,[m,a*.132-.004,.25],.022,.022,.008,10,{n:6,cap:47});n(2,[-.048,0,.8],.05,.05,.009,34)}),t("ferry",()=>{d(.117,.283,.143,.511,.048),d(-.363,.303,.173,.389,.053),x(.18,.58);for(let a of[-1,1]){f(a,[[.31,.221,.167],[.48,.221,.177],[.62,.19,.19],[.78,.086,.205]]);let m=a*.202;for(let _=0;_<9;_++){let S=-.587+.121*_;g(S,S+.093,m,.262,.048)}s([-.38,m,.344],[-.16,m,.344],.034,29,7),s([.025,m,.344],[.245,m,.344],.034,29,7)}e(-.242,-.098,-.062,.062,.64,.675,10)});for(let a of[!1,!0])t(a?"greenship":"cargo",()=>{d(-1.243,-.897,.253,.63,.039),x(-.95,.68);for(let m of[-1,1]){let _=.224*m;f(m,[[-1.38,.19,.2],[-1.2,.222,.2],[-.94,.244,.2],[-.78,.25,.2]]),f(m,[[.76,.245,.216],[.98,.2,.227],[1.12,.154,.235],[1.31,.048,.25]]),s([-1.18,_,.43],[-.94,_,.43],.015,11);for(let S of[.33,.51])for(let T of[-1.15,-1.05,-.95])g(T-.028,T+.028,_,S,.035);n(0,[-1.16,_,.395],.034,.034,.186,29,{n:7}),e(-.98,-.946,.24*m-.015,.24*m+.015,.68,.709,m===1?27:31,m===1?31:23)}if(s([1.13,0,.211],[1.13,0,.478],.012,11,6,.007),s([1.13,-.085,.414],[1.13,.085,.414],.009,45),a)for(let m of[-.6,.95])for(let _ of[.23,.93])n(2,[m,0,_],.073,.073,.043,31,{n:12,cap:-1});else n(2,[-1.06,0,.819],.056,.056,.02,10,{n:10})});i("trolley",()=>{e(-.302,.302,-.058,.058,0,.052,28),e(-.213,-.12,-.05,.05,-.107,.001,32,24),e(-.221,-.112,-.055,.055,-.126,-.103,45);for(let a of[-.284,.284])e(a-.02,a+.02,-.025,.025,-.027,0,47,13)}),i("hoistCable",()=>s([0,0,0],[0,0,1],.005,10,4,.005,26)),i("liftBox",()=>{e(-.118,.118,-.068,.068,0,.11,0,9,.001);for(let a of[-1,1])for(let m=0;m<7;m++){let _=-.099+.033*m;s([_,.068*a,.007],[_,.068*a,.102],.0028,0,4,.0028,9)}e(-.107,.107,-.051,.051,.11,.14,28);for(let a of[-.084,.084])e(a-.013,a+.013,-.064,.064,.11,.145,10)})}function co(i,t,e,n){return i==="car"?t<11?"oldcar":t>=13&&n<.42?"estate":"saloon":i!=="lorry"||t<12?i:(e?.ammonia||e?.efuel)&&n<.75?"tankTruck":e?.sea?.length&&n<.75?"towerTruck":n<.18?"tankTruck":"boxTruck"}function Xp({make:i,box:t,tube:e,rod:n,face:s}){let d=(u,a,m,_,S,T,E=0)=>{let v=a-Math.sign(u)*m/2,A=2*a-v;s([[u,v,_],[u,A,_],[u,A,_+S],[u,v,_+S]],T,E)},x=(u,a,m)=>{for(let _ of[-1,1]){let S=_*m;e(1,[u,S-.008,a],a,a,.016,34,{n:10,k:25}),e(1,[u,S+_*.009-.0015,a],a*.55,a*.55,.003,11,{n:7,k:26})}},f=(u,a)=>{for(let m of[-1,1])d(u,m*.032,.018,a,.009,47,13),d(-u,m*.032,.019,a,.011,27,31);d(-u,0,.026,a-.006,.008,45)};for(let u of[!1,!0])i(u?"estate":"saloon",()=>{t(-.108,.108,-.043,.043,.018,.026,34),t(-.11,.11,-.046,.046,.026,.049,0,9,.003),t(-.107,.107,-.043,.043,.049,.056,0,9,.006);let a=u?-.102:-.085,m=u?-.092:-.05,_=u?.087:.081;s([[a,.037,.056],[a,-.037,.056],[m,-.032,_],[m,.032,_]],32,17),s([[.063,-.037,.056],[.063,.037,.056],[.029,.032,_],[.029,-.032,_]],32,17);for(let S of[-1,1]){let T=[[a,.037*S,.056],[.063,.037*S,.056],[.029,.032*S,_],[m,.032*S,_]];s(S<0?T:T.reverse(),32,17);for(let[E,v]of[[a,m],[-.011,-.011],[.063,.029]])n([E,.037*S,.055],[v,.032*S,_],.0026,0,5,.0026,9);u&&n([m,.024*S,_+.006],[.024,.024*S,_+.006],.002,11),t(.037,.048,S*.042-.006,S*.042+.006,.055,.062,34,0,.001)}t(m-.003,.032,-.034,.034,_,_+.006,0,9,.003);for(let S of[-.068,.068])x(S,.02,.041);d(.1105,0,.037,.029,.01,34),f(.1105,.036)});for(let u of["boxTruck","tankTruck","towerTruck"])i(u,()=>{t(-.196,.196,-.041,.041,.028,.052,34);for(let a of[-.15,-.087,.147])x(a,.029,.046);t(.101,.199,-.05,.05,.044,.086,0,9,.003),t(.103,.196,-.046,.046,.086,.121,32,17,.005),t(.1,.193,-.046,.046,.121,.133,0,9,.006),t(.099,.124,-.046,.046,.084,.123,0,9,.003);for(let a of[-1,1])n([.197,.046*a,.083],[.191,.042*a,.122],.004,0,4,.004,9),t(.173,.186,.05*a-.006,.05*a+.006,.092,.11,34);if(d(.2,0,.055,.062,.019,34),d(.201,0,.053,.07,.003,11),t(-.2,.2,-.048,.048,.035,.045,11),f(.201,.047),t(-.198,.083,-.051,.051,.056,.066,11),u==="tankTruck"){e(0,[-.174,0,.11],.047,.047,.232,45,{n:14,k:26,cap:-1});for(let a of[-1,1]){let m=a<0?-.174:.058;n([m,0,.11],[m+a*.018,0,.11],.047,45,14,.033),e(0,[m+a*.018-.002,0,.11],.033,.033,.004,45,{n:14});let _=-.058+.085*a;e(0,[_-.008,0,.11],.048,.048,.016,31,{n:14,cap:-1}),e(2,[_,0,.156],.013,.013,.008,11,{n:8}),n([-.172,a*.046,.075],[.061,a*.046,.075],.004,11)}t(-.173,.063,-.01,.01,.155,.16,11)}else if(u==="towerTruck"){e(0,[-.197,0,.112],.046,.042,.28,45,{n:14,k:23,cap:-1});for(let a of[-.153,.038])t(a-.011,a+.011,-.052,.052,.065,.09,28),e(0,[a-.005,0,.112],.047,.047,.01,29,{n:14,cap:-1})}else{t(-.198,.081,-.051,.051,.066,.16,49,23,.001);for(let a of[-1,1]){for(let m=-.187;m<.08;m+=.026)n([m,.051*a,.067],[m,.051*a,.157],.002,25,4);d(-.199,a*.024,.042,.072,.082,43),d(-.2,a*.013,.0035,.073,.08,11)}}})}var Os={saloon:"streetSaloon",estate:"streetEstate",oldcar:"streetVintage",boxTruck:"streetFreight",tankTruck:"streetTank",towerTruck:"streetTower",bus:"streetBus"},Yp={car:.02,oldcar:.02,lorry:.03,bus:.03},Kp=i=>Os[i]||i;function cf(i,t){let e=i.model||i.k;return Os[e]&&t.d<24&&Math.hypot(i.p[0]-t.x,i.p[1]-t.y)<9?Os[e]:e}function lf(i){let t=Yp[i.k];if(!t)return .5;let e=i.way/(2*Math.PI*t*i.size);return e-Math.floor(e)}function $p({make:i,face:t,rod:e,tube:n,box:s,U:r,P:o,N:c,C:l,K:h,S:p,I:y,v0:g,q:d,oct:x}){let b=[-1,1],L=(W,z,Z,lt,pt,yt,gt=0)=>{let Lt=z-Math.sign(W)*Z/2,Tt=2*z-Lt;t([[W,Lt,lt],[W,Tt,lt],[W,Tt,lt+pt],[W,Lt,lt+pt]],yt,gt)},P=(W,z,Z,lt,pt,yt,gt=0)=>{let[Lt,Tt]=Z<0?[W,z]:[z,W];t([[Lt,Z,lt],[Tt,Z,lt],[Tt,Z,lt+pt],[Lt,Z,lt+pt]],yt,gt)},C=(W,z,Z,lt=11,pt=26)=>e(W,z,Z,lt,5,Z,pt);function M(W,z,Z,lt,pt=!1){let yt=g+o.length/3;for(let gt=0;gt<2;gt++)for(let Lt=0;Lt<W;Lt++){let[Tt,Xt]=lt(Lt,gt),ie=x(Xt);o.push(d(Tt[0]),d(Tt[1]),d(Tt[2])),c.push(ie[0]*127,ie[1]*127),l.push(z),h.push(Z),p.push(Tt[2]<.015?160:245),r.push(0,0)}for(let gt=0;gt<W;gt++){let Lt=yt+gt,Tt=yt+(gt+1)%W;pt?y.push(Lt,Lt+W,Tt+W,Lt,Tt+W,Tt):y.push(Lt,Tt,Tt+W,Lt,Tt+W,Lt+W)}}function I(W){let z=([yt,gt,Lt,Tt,Xt])=>Array.from({length:16},(ie,Zt)=>{let ye=Math.floor(Zt/4),Ee=Math.PI*(1+ye*.5+Zt%4/6),Ge=Math.cos(Ee),oe=Math.sin(Ee);return[[(ye===0||ye===3?yt+Xt:gt-Xt)+Ge*Xt,(ye<2?Xt-Lt:Lt-Xt)+oe*Xt,Tt],Ge,oe]}),Z=z(W[0]);for(let yt=1;yt<W.length;yt++){let gt=z(W[yt]),[,,,,,Lt=0,Tt=9]=W[yt-1];M(16,Lt,Tt,(Xt,ie)=>{let[Zt,ye,Ee]=Z[Xt],Ge=gt[Xt][0],oe=Ge[2]-Zt[2],Ke=ye*(Zt[0]-Ge[0])+Ee*(Zt[1]-Ge[1]);return[ie?Ge:Zt,[ye*oe,Ee*oe,Ke]]}),Z=gt}let[,,,,,lt=0,pt=9]=W[W.length-1];for(let yt=0;yt<7;yt++)t([Z[yt][0],Z[yt+1][0],Z[14-yt][0],Z[15-yt][0]],lt,pt)}function O(W,z,Z,lt,pt=!1){let yt=r.length;for(let gt of b){let Lt=Z+lt,Tt=(ie,Zt,ye)=>[W+z*ie*Math.cos(Zt),gt*(Lt+ye),z+z*ie*Math.sin(Zt)],Xt=(ie,Zt,ye,Ee,Ge,oe=26)=>{M(16,Ge,oe,(Ke,on)=>{let yn=Ke*Math.PI/8;return[Tt((on?Ee:ye)/z,yn,on?Zt:ie),[Math.cos(yn)*(Zt-ie),gt*(ye-Ee),Math.sin(yn)*(Zt-ie)]]},gt>0)};Xt(-2*lt,-2*lt,0,z,34,25),Xt(-2*lt,-.002,z,z,34,25),Xt(-.002,0,z,z*.89,34,25),Xt(0,7e-4,z*.89,z*.66,34,25),Xt(7e-4,.001,z*.66,z*.54,pt?2:12),Xt(.001,2e-4,z*.54,0,10);for(let ie=0;ie<6;ie++){let Zt=ie*Math.PI/3,ye=[Tt(.11,Zt-.34,.0015),Tt(.57,Zt+.02,.0015),Tt(.57,Zt+.27,.0015),Tt(.11,Zt+.34,.0015)];t(gt<0?ye:ye.reverse(),pt?2:11,26)}Xt(.0015,.002,z*.17,0,12)}for(let gt=yt;gt<r.length;gt+=2)r[gt]=Math.round(100*W),r[gt+1]=Math.round(100*z)}let V=(W,z,Z)=>{for(let lt of W)for(let pt of b){let yt=(gt,Lt)=>[lt+Lt*Math.cos(gt*Math.PI/10),z*pt,Z+Lt*Math.sin(gt*Math.PI/10)];for(let gt=0;gt<10;gt++){let Lt=[yt(gt,Z-.0015),yt(gt,Z+.003),yt(gt+1,Z+.003),yt(gt+1,Z-.0015)];t(pt<0?Lt:Lt.reverse(),34,25)}}},X=(W,z,Z)=>{for(let lt of[W,z])L(lt,0,.026,Z,.007,45),L(lt+Math.sign(lt)*4e-4,-.011,.003,Z,.007,30)},Y=(W,z,Z,lt=.032)=>{for(let pt of b)L(z,lt*pt,.017,Z,.008,11,26),L(z+4e-4,lt*pt,.016,Z+.002,.004,47,13),L(W,lt*pt,.017,Z,.008,27,31),L(W-5e-4,lt*pt,.012,Z+.003,.0015,45)};function Q(W){s(-.103,.103,-.03,.03,.013,.042,34,25),I([[-.106,.108,.042,.016,.009,34,25],[-.111,.111,.045,.022,.008],[-.11,.11,.046,.039,.008],[-.108,.107,.045,.047,.009],[-.103,.095,.041,.052,.009],[-.098,.058,.038,.057,.006]]);let z=W?-.099:-.077,Z=W?-.09:-.045,lt=W?.087:.081;I([[z,.058,.038,.057,.004,32,24],[Z,.025,.032,lt-.004,.003],[Z+.003,.022,.031,lt,.004],[Z+.006,.018,.024,lt+.002,.003]]);for(let pt of b){let yt=pt*.0465;for(let[gt,Lt,Tt,Xt,ie]of[[z+.002,Z+.001,0,9,.0035],[.056,.023,0,9,.0025],[-.01,-.01,34,25,.0032]])C([gt,.037*pt,.056],[Lt,.031*pt,lt-.003],ie,Tt,Xt);W&&(C([-.059,.038*pt,.056],[-.059,.032*pt,lt-.003],.0016,34,25),C([Z+.008,.026*pt,lt+.003],[.017,.026*pt,lt+.003],.0018)),C([z,.038*pt,.057],[.057,.038*pt,.057],.001),C([-.047,yt,.019],[.047,yt,.019],.0018,34,25);for(let gt of[-.047,-.01,.041])P(gt,gt+8e-4,yt,.022,.018,10),C([gt,yt,.04],[gt,pt*.0454,.047],46e-5,10),C([gt,pt*.0454,.047],[gt,pt*.038,.057],46e-5,10);for(let gt of[-.043,-.004])P(gt,gt+.011,yt,.046,.0026,11,26);C([.043,pt*.037,.059],[.039,pt*.048,.06],.0018,34,25),s(.034,.042,pt*.048-.003,pt*.048+.003,.059,.065,0,9,.001),L(-.1115,pt*.033,.013,.023,.002,27,31)}for(let pt of[-.07,.07])O(pt,Yp.car,.041,.007);V([-.07,.07],.047,.02),L(.1115,0,.038,.024,.016,34,25);for(let pt of[.026,.036,.039])L(.112,0,.036,pt,.0013,11,26);X(-.1115,.1122,.028),Y(-.1105,.1105,.039,.03)}i(Os.saloon,()=>Q(!1)),i(Os.estate,()=>Q(!0)),i(Os.oldcar,()=>{s(-.093,.096,-.031,.031,.023,.038,34,25),I([[-.099,.026,.038,.036,.006],[-.099,.022,.037,.071,.004,32,24],[-.096,.02,.035,.098,.003,34,25],[-.095,.019,.034,.105,.006,34,25]]),I([[.02,.093,.027,.033,.005],[.02,.091,.022,.062,.004],[.02,.09,.018,.067,.002]]),L(.094,0,.034,.034,.029,34,25);for(let W=-4;W<=4;W++)L(.095,W*.004,.001,.035,.027,11,26);for(let W of b){for(let z of[-.098,-.036,.022])C([z,W*.037,.07],[z,W*.035,.099],.003,0,9);P(-.036,-.034,W*.039,.036,.035,34),s(-.052,.052,W*.039-.01,W*.039+.01,.026,.032,10,26),n(0,[.074,W*.031,.057],.007,.01,.018,11,{n:10,k:26,cap:47}),L(-.1,W*.028,.009,.04,.006,27,31),C([-.102,.02*W,.028],[.101,.02*W,.028],.002,34);for(let z of[.06,-.07])s(z-.03,z+.03,W*.039-.01,W*.039+.01,.044,.052,0,9,.003)}for(let W of[-.07,.06])O(W,.02,.041,.006,!0);for(let W of[-.102,.101])C([W,-.043,.028],[W,.043,.028],.003);n(0,[-.104,0,.058],.021,.021,.008,34,{k:25,cap:34}),n(0,[-.106,0,.058],.013,.013,.003,2)});let nt=(W,z,Z=.053)=>{for(let lt of b)C([W,lt*.045,z+.008],[W,lt*Z,z+.008],.002,34,25),s(W-.004,W+.003,lt*Z-.003,lt*Z+.003,z-.009,z+.01,34,25,6e-4),P(W-.003,W+.002,lt*(Z+.003),z-.007,.014,11,26)};function ft(W){s(-.196,.196,-.032,.032,.028,.052,34,25);for(let z of[-.15,-.08,.15])O(z,.03,.044,.01);I([[.101,.2,.05,.035,.006],[.101,.2,.05,.084,.005,32,24],[.104,.195,.047,.122,.006],[.105,.194,.047,.128,.004],[.11,.185,.042,.142,.006]]),s(.101,.123,-.048,.048,.083,.124,0,9,.002);for(let z of b){C([.195,.049*z,.083],[.19,.045*z,.123],.004,0,9),C([.122,.05*z,.084],[.122,.047*z,.122],.0028,34,25),P(.126,.143,.051*z,.076,.003,34,25),P(.127,.178,.051*z,.067,.002,11,26);for(let Z of[.025,.035,.045])P(.102,.12,.05*z,Z,.005,11,26);s(-.033,.085,.037*z-.01,.037*z+.01,.022,.055,11,26,.002);for(let Z of[-.015,.067])P(Z,Z+.006,z*.048,.023,.03,34)}nt(.186,.104),V([-.15,-.08,.15],.052,.03),L(.2005,0,.062,.057,.026,34,25);for(let z=0;z<5;z++)L(.2015,0,.059,.059+z*.005,.0015,11,26);if(s(-.2,-.192,-.048,.048,.03,.053,11,26),X(-.201,.202,.036),Y(-.201,.201,.045),s(-.198,.083,-.051,.051,.063,.071,11,26),W==="tankTruck"){n(0,[-.174,0,.118],.047,.047,.232,11,{n:20,k:26,cap:-1});for(let z of b){let Z=z<0?-.174:.058;C([Z,0,.118],[Z+.014*z,0,.118],.03),e([Z,0,.118],[Z+.015*z,0,.118],.047,11,20,.037,26),e([Z+.015*z,0,.118],[Z+.022*z,0,.118],.037,11,20,.001,26);let lt=-.058+.085*z;n(0,[lt-.008,0,.118],.048,.048,.016,31,{n:20,k:23,cap:-1}),n(2,[lt,0,.164],.013,.013,.008,11,{n:10,k:26}),C([-.172,z*.047,.083],[.061,z*.047,.083],.004),C([-.2,z*.014,.063],[-.2,z*.014,.169],.0018),P(-.101,-.025,z*.0475,.111,.013,31,23)}for(let z=0;z<7;z++)C([-.2,-.014,.077+z*.015],[-.2,.014,.077+z*.015],.0016);s(-.2,.063,-.011,.011,.164,.169,11,26)}else if(W==="towerTruck"){n(0,[-.197,0,.118],.046,.042,.28,45,{n:20,k:23,cap:-1}),n(0,[-.197,0,.118],.043,.039,.28,10,{n:20,k:26,cap:-1});for(let z of[-.153,.038]){for(let Z of b)s(z-.011,z+.011,Z*.044-.008,Z*.044+.008,.071,.093,28);n(0,[z-.005,0,.118],.047,.047,.01,29,{n:20,k:23,cap:-1})}for(let z of[-.197,.079])n(0,[z,0,.118],.047,.047,.004,11,{n:20,k:26,cap:-1})}else{s(-.198,.081,-.051,.051,.071,.168,49,23,.001);for(let z of b){for(let Z=-.187;Z<.08;Z+=.019)C([Z,.051*z,.072],[Z,.051*z,.165],.0017,25,23);for(let Z of[.076,.167])C([-.198,.051*z,Z],[.081,.051*z,Z],.0018);L(-.199,z*.024,.043,.076,.087,43,23);for(let Z of[.011,.034])C([-.2,z*Z,.079],[-.2,z*Z,.161],.0015);for(let Z of[.092,.144])L(-.201,z*.042,.011,Z,.004,11,26)}}}for(let W of["boxTruck","tankTruck","towerTruck"])i(Os[W],()=>ft(W));i(Os.bus,()=>{I([[-.201,.202,.048,.021,.008],[-.204,.204,.049,.061,.006],[-.204,.204,.052,.064,.006,32,24],[-.202,.202,.052,.109,.006,45,23],[-.197,.196,.049,.122,.008,45,23]]),s(-.121,.119,-.035,.035,.122,.133,11,26,.005);for(let W of[-.12,.13])O(W,.03,.041,.01);V([-.12,.13],.05,.03),nt(.195,.093,.0505);for(let W of b){for(let z of[-.192,-.137,-.072,-.007,.058,.102,.164,.191])P(z,z+.005,W*.0526,.064,.045,34,25);P(-.196,.196,W*.0526,.059,.005,45,23);for(let z of[.027,.032,.037,.042,.047,.052])P(-.191,-.158,W*.0495,z,.0025,10)}for(let W of[.009,.161]){P(W,W+.033,-.053,.025,.081,34,25);for(let z of[0,.015])P(W+.003+z,W+.015+z,-.0535,.03,.073,32,24)}L(.203,0,.065,.096,.011,34),L(.204,0,.044,.099,.004,47,13),X(-.205,.205,.032),Y(-.205,.205,.043)})}var uf=1.04,Qn=[1,1,1],C_=[[.66,.6,.5],[.63,.61,.57],[.66,.67,.66]],Zp=[[.79,.36,.26],[.95,.93,.88],[.85,.71,.45]],Jp=[[.71,.33,.24],[.36,.4,.44]];function jp(i){let{make:t,box:e,round:n,tube:s,rod:r,quad:o,face:c}=i;qp(i);let l=34,h=19,p=20,y=28,g=31,d=11,x=45,f=()=>{e(-.52,.52,0,1.04,-.72,.03,53,28,0,95),o([[-.52,0,.034],[.52,0,.034],[.52,1.04,.034],[-.52,1.04,.034]],[0,0],53,28,[250,250,250,250])};t("kai",()=>{f(),e(-.52,.52,-.016,.085,-.06,.052,8),e(-.52,.52,.092,.108,.034,.0375,y,0,0,235);for(let u of[.17,.68])e(-.52,.52,u-.028,u+.028,.034,.0365,10,0,0,230),e(-.52,.52,u-.009,u+.009,.036,.046,d,0,0,235);for(let u of[-.36,-.02,.32]){s(1,[u,-.062,-.15],.082,.082,.046,l,{n:14,k:25}),s(1,[u,-.066,-.15],.036,.036,.004,53,{n:10,k:25});for(let a of[-1,1])r([u+a*.042,-.043,-.092],[u+a*.062,-.009,.038],.006,d,4,.006,26)}for(let u of[.105,.186])r([u,-.041,-.54],[u,-.041,.051],.007,y,5,.007,23);for(let u=0;u<8;u++)r([.105,-.041,.035-u*.077],[.186,-.041,.035-u*.077],.005,y,5,.005,23);for(let u of[-.26,.26])e(u-.043,u+.043,.002,.07,.052,.059,10,26),s(2,[u,.035,.059],.026,.026,.046,l,{n:10,k:26}),s(2,[u,.035,.105],.038,.034,.017,l,{n:10,k:26});e(-.52,.52,.98,.988,.034,.0355,9,0,0,225)}),t("apron",()=>{f(),e(-.004,.004,0,1.04,.034,.0352,9,0,0,225),e(-.52,.52,.516,.524,.034,.0352,9,0,0,225)}),t("coalheap",()=>{for(let[u,a,m,_]of[[-.33,.02,.27,.25],[-.06,-.04,.25,.19],[.18,.05,.28,.27],[.4,-.05,.2,.14],[-.18,-.16,.17,.1],[.26,-.18,.18,.11]])n([[m,0,l],[m*.86,_*.24,l],[m*.55,_*.62,l],[m*.24,_*.92,l],[0,_,l]],{x:u,y:a,n:7,sy:.92});e(-.6,.6,.33,.365,0,.13,h);for(let u of[-.6,.565])e(u,u+.035,-.3,.365,0,.13,h)}),t("goods",()=>{for(let[u,a,m,_]of[[-.38,.1,0,.2],[-.16,.13,0,.18],[-.3,.12,.2,.17],[.4,.12,0,.19]])e(u-_/2,u+_/2,a-_/2,a+_/2,m,m+_,p+(m?1:0),0,.004);for(let[u,a]of[[.06,.16],[.2,.1],[.1,0],[.24,-.05]])n([[.058,0,h],[.07,.075,p],[.07,.085,l],[.058,.16,h],[0,.16,p]],{x:u,y:a,n:9});for(let[u,a,m]of[[-.38,-.16,0],[-.24,-.18,0],[-.31,-.17,.085],[-.1,-.14,0]])n([[.05,0,2],[.086,.03,2],[.08,.075,2],[.02,.105,2],[0,.105,2]],{x:u,y:a,z:m,n:8,sx:1.15,sy:.8})}),t("greentanks",()=>{for(let[u,a,m]of[[-.36,.1,.3],[.32,.14,.26]])n([[m*1.12,0,8],[m*1.12,.04,8],[m,.04,x],[m,.3,x],[m,.3,g],[m,.37,g],[m,.37,x],[m*.86,.47,x],[m*.5,.55,x],[0,.58,x]],{x:u,y:a,n:18}),r([u,a,.57],[u,a,.64],.014,d,5);for(let u of[-.24,-.3]){s(0,[-.55,u,.07],.02,.02,1.1,u<-.27?d:g,{n:7});for(let a of[-.4,0,.4])e(a-.012,a+.012,u-.012,u+.012,0,.06,10)}r([-.36,-.2,.07],[-.36,-.24,.07],.02,g,6),r([.32,-.13,.07],[.32,-.24,.07],.02,g,6)}),t("windparts",()=>{for(let[u,a]of[[-.24,.14],[-.09,.14],[.06,.14]])r([-.8,u,a],[-.62,u,a],.034,0,8,.04),r([-.62,u,a],[.2,u,a+.012],.04,0,8,.026),r([.2,u,a+.012],[.82,u,a+.03],.026,0,8,.004);for(let u of[-.66,.1])e(u-.02,u+.02,-.3,.12,0,.105,y);for(let u of[-.44,.3]){s(0,[u-.3,.3,.115],.115,.11,.6,x,{n:14,cap:10});for(let a of[-.2,.2])e(u+a-.02,u+a+.02,.2,.4,0,.03,y)}}),t("motorship",()=>{let u=[-1.1,-1.02,-.8,-.4,.4,.72,.94,1.12],a=[.1,.17,.215,.225,.225,.18,.095,.006],m=_=>.155+.075*Math.max(0,(_-.35)/.77)**2+.03*Math.max(0,(-_-.6)/.5)**2;for(let _=0;_<u.length-1;_++){let[S,T]=[u[_],u[_+1]],[E,v]=[a[_],a[_+1]],A=m(S),R=m(T);for(let[b,L,P,C,M]of[[-.15,.03,.86,.94,48],[.03,.045,.94,.945,0],[.045,1,.945,1,26]]){let I=L===1,O=I?A:L,V=I?R:L,X=Q=>Q*P,Y=Q=>Q*C;c([[S,-X(E),b],[T,-X(v),b],[T,-Y(v),V],[S,-Y(E),O]],M),c([[T,X(v),b],[S,X(E),b],[S,Y(E),O],[T,Y(v),V]],M)}c([[S,-E,A-.022],[T,-v,R-.022],[T,v,R-.022],[S,E,A-.022]],p)}c([[u[0],a[0]*.86,-.15],[u[0],-a[0]*.86,-.15],[u[0],-a[0],m(u[0])],[u[0],a[0],m(u[0])]],26),e(-.24,.2,-.185,.185,.13,.25,0),e(-.2,.16,-.165,.165,.25,.35,0),e(0,.15,-.2,.2,.35,.43,0),e(.151,.154,-.17,.17,.375,.41,10);for(let _ of[-.187,.187])e(-.2,.16,_-.001,_+.001,.175,.2,10);n([[.062,.35,28],[.058,.5,28],[.058,.5,10],[.056,.56,10],[0,.56,10]],{x:-.1,n:12,sx:1.25});for(let[_,S]of[[-.62,1],[.52,-1]]){for(let T of[-.17,.17])e(_+T-.115,_+T+.115,-.105,.105,.12,.175,h),e(_+T-.1,_+T+.1,-.09,.09,.175,.188,2);r([_,0,.12],[_,0,.72],.016,7,6,.01),r([_,-.09,.6],[_,.09,.6],.008,7,5);for(let T of[-.3,.3])for(let E of[-.05,.05])r([_+Math.sign(T)*.02,E*.6,.24],[_+T,E*1.5,.52],.008,7,5,.006)}for(let _ of[-.17,.17])n([[0,0,0],[.034,.012,0],[.04,.034,0],[0,.036,9]],{x:-.12,y:_,z:.355,n:8,sx:1.9,sy:.8})}),t("floodlight",()=>{r([0,0,0],[0,0,1.02],.018,10,6,.012),e(-.13,.13,-.022,.022,1,1.035,10);for(let u of[-.1,0,.1])e(u-.032,u+.032,-.045,-.018,.985,1.045,47,13)})}var pr=(i,t,e)=>{let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3);return[i.p[0]/100+t*n-e*s,i.p[1]/100+t*s+e*n]},Ql=i=>i.L*uf/2,th=.58,dr=i=>i.L>5,eh=i=>dr(i)?[i.w*Ql(i)/2,-i.w*Ql(i)/2]:[0],Qp=i=>pr(i,eh(i)[0],-th),xa=(i,t,e=0)=>i<3?"sailship":i<7||i<10&&t<.45?"steamship":i<12?"motorship":t<e?"greenship":"cargo",tm=(i,t,e,n)=>{let s=xa(t.t,n(e*997,3*t.t),t.green);return eh(i)[1]+(n(e*997,4)<.5?1:-1)*(s==="greenship"?.22:-.18)},hf=i=>i<=0?0:i>=1?1:i*i*(3-2*i),R_=[[.79,.31,.19],[.24,.46,.7],[.26,.55,.42]];function em(i,t,e,n,s,r,o,c){if(!(t.t<12||n.d>(r?65:95)))for(let l=0;l<i.towns.length;l++){let h=i.towns[l].kai;if(!h||!dr(h)||t.areas[l].age<=2||Math.hypot(n.x-h.p[0]/100,n.y-h.p[1]/100)>n.d+10)continue;let p=tm(h,t,l,c),y=h.a/1e3,g=h.p[2]/100+.034,d=s?4:8-Math.abs(8-(e+l*3.71)%16),x=-th+(.425+th)*hf((d-2.5)/3),f=.4+(g+.46-.4)*hf((d-.5)/2)-.46*hf((d-5.5)/2),[u,a]=pr(h,p,x),m=g+.85*1.2-.05;o("trolley",u,a,m,1,y,Qn,l),o("liftBox",u,a,f,1,y,R_[l%3],l);for(let _ of[-1,1]){let[S,T]=pr(h,p+_*.084,x);o("hoistCable",S,T,f+.14,m-f-.14,y,Qn,l)}}}function nm(i,t,e,n,s,r,o){let c=i.kai;if(!c)return;let l=e.t,h=c.a/1e3,p=c.p[2]/100,y=Ql(c),g=M=>r(n*997,M),d=eh(c),x=0,f=(M,I,O,V=1,X=0,Y=Qn,Q=Qn,nt=.034)=>{let[ft,W]=pr(c,I,O);s(`kai${n}.${M}${x++}`,M,ft,W,p+nt,V,h+X,Y,Q,n,g(x))};if(c.j){let[M,I]=c.j;f("jetty",M/100,I/100+.8,1,0,Qn,Qn,-.02);for(let O of[-1,1])if(O<0||!o){let[V,X]=pr(c,M/100+O*.36,I/100+.55+.3*(O>0));s(`kai${n}.b${O}`,l<8?"sailship":"fishing",V,X,0,l<8?.42:.8,h+Math.PI/2*(O>0?1:-1),Qn,Qn,n,.5)}}if(d.length>1){let[M,I]=pr(c,d[1],-th);s(`moor${n}`,xa(l,g(3*l),e.green),M,I,0,1,h+(g(4)<.5?0:Math.PI),Qn,Qn,n,.5)}if(t.age<1){c.s.forEach((M,I)=>{let O=Math.max(1.6,M/100+.22),V=Math.ceil(O/1.6);for(let X=0;X<V;X++)f("jetty",d[I],-.12+.8+(V>1?(O-1.6)*X/(V-1):0),1,0,Qn,Qn,-.02);f("goods",d[I]+.55,M/100+.55,.8)});return}let u=C_[l<5?0:l<11?1:2],a=l>11&&t.age>2;for(let M=0;M<c.L;M++)for(let I=0;I<c.D;I++)f(I?"apron":"kai",-y+(M+.5)*uf,I*uf,1,0,u,Qn,0);if(c.g){let[M,I,O,V]=c.g,X=Math.hypot(O-M,V-I)/100,Y=Math.max(1,Math.ceil((X+.1)/.5)),Q=Math.atan2(V-I,O-M)-Math.PI/2;for(let nt=0;nt<Y;nt++){let ft=(nt+0)/Y;s(`kai${n}.g${nt}`,"apron",(M+(O-M)*ft)/100,(I+(V-I)*ft)/100,p-.004,.52,Q,[.45,.46,.48],Qn,n,.5)}}let m=a?dr(c)?[d[0],tm(c,e,n,r)]:[0]:dr(c)?[-y*.62,0,y*.62]:[-y*.45,y*.45];a&&c.L>6&&m.push(0);for(let M of m)f(a?"crane2":"crane1",M,.425,a?.85:1.05);let _=t.k.coal||t.hearthd>.6||t.stackd>.7||t.net==="coal",S=l>6&&(t.ride>1&&t.ride<5||t.k.oilst||t.stackd===.55),T=t.k.sea&&t.k.sea.length&&l>12,E=e.green>0||t.k.efuel||t.k.ammonia,v=[E&&"greentanks",S&&(l<12?"oiltanks":"tanks"),S&&l>11&&c.D>2&&dr(c)&&"tanks"].filter(M=>M),A=c.D>2,R=A?1.36:1.48,b=Math.max(2,Math.floor((2*y+.1)/1.25)),L=[...Array(b)].map((M,I)=>-y+(I+.5)*2*y/b),P=[];for(_&&P.push("coalheap"),T&&c.L>3&&P.push("windparts"),_&&!a&&b>4&&P.push("coalheap");P.length<b;)P.push(a?"boxes":"goods");if(A||(P[b-1]="ware",b>2&&v.length&&(P[b-2]=v[0])),L.forEach((M,I)=>{let O=P[(I*2+(I*2>=b&&b%2===0?1:0))%b];O==="ware"?f(O,M,R,.92,0,Zp[1],Jp[0]):f(O,M,R,O.endsWith("tanks")?.72:O==="boxes"?.96:O==="windparts"?.72:.94,O==="boxes"&&g(I)<.5?Math.PI:0)}),A){let M=Math.max(2,Math.floor(2*y/1.42));for(let I=0;I<M;I++){let O=-y+(I+.5)*2*y/M,V=M-1-I<M-1?v[M-1-I]:0;V?f(V,O,2.52,.76):f("ware",O,2.5,.96,0,Zp[(I+n)%3],Jp[I%2])}}if(l>4)for(let M of dr(c)?[-y+.12,0,y-.12]:[-y+.12,y-.12])f("floodlight",M,.9);let C=t.ride>1?co("lorry",l,t.k,g(9)):"cart";f(o?C:Kp(C),L[0]+.62,A?1.94:.98,t.ride>1?2.2:2.4,Math.PI*(g(8)<.5))}function im(i,t,e,n,s,r){let o=i.kai;if(!o)return[];let c=Ql(o),l=eh(o),h=[],p=o.p[2]/100+(t.age<1?0:.04),y=n<5?["farmer","man0","crew0"]:n<10?["worker1","crew0","man1"]:n<14?["worker1","crew1","man2"]:["crew1","crew2","woman3"],g=[[.3,.42,.6],[.38,.5,.34],[.74,.57,.28],[.54,.38,.3]],d=2,x=8,f=o.D>2?.93:1.04;return(t.age<1?l.map((a,m)=>[a,(o.s[m]??100)/100-.08,d,0]):(dr(o)?[[c*.33,.29],[-c*.4,f,x,Math.PI/2],[c*.92,.95],[-c*.9,.3],[-c*.28,.27],[c*.3,1.97]]:[[c*.22,.28],[-c*.86,.3],[c*.84,.94],[-c*.5,f,x,Math.PI/2]]).slice(0,r?4:6)).forEach(([a,m,_,S],T)=>{if(t.age>0&&o.D<3&&m>1.9)return;let[E,v]=pr(o,a,m),A=S??(T%2?.6:-Math.PI/2)+s(e*71+T,3);h.push({m:y[T%3],at:[E,v,p,o.a/1e3+A],act:_,phase:9*s(e*71+T,4),c:g[(e+T)%4],k:.97+.1*s(T,5)})}),h}function rm({make:i,box:t,round:e,tube:n,rod:s,quad:r,hue:o,U:c}){let _=o("#c8743c"),S=o("#7b5cc4"),T=(P,C)=>{t(-P,P,-C,C,-.45,.012,8,0,0,120),t(-P+.03,P-.03,-C+.03,C-.03,.012,.02,9)},E=(P,C,M,I=6)=>{for(let O=1;O<P.length;O++)s(P[O-1],P[O],C,M,I)},v=(P,C,M,I,O)=>e(Array.from({length:9},(V,X)=>{let Y=(X/8-.5)*3.14159;return[Math.cos(Y)*I,Math.sin(Y)*I,O]}),{x:P,y:C,z:M,n:14}),A=(P,C,M,I,O,V,X)=>{t(P,C,M,I,0,O,V),t(P-.012,C+.012,M-.012,I+.012,O-.13,O-.07,X),t(P-.015,C+.015,M-.015,I+.015,O,O+.03,10);let Y=Math.round((C-P)/.2);for(let Q=0;Q<Y;Q++){let nt=P+(Q+.5)*(C-P)/Y;for(let ft of[M-.004,I+.004])t(nt-.05,nt+.05,ft-.004,ft+.004,.12,.28,Q%3?47:32,Q%3?13:0)}for(let Q of[P-.004,C+.004])for(let nt of[M+.14,I-.14])t(Q-.004,Q+.004,nt-.05,nt+.05,.12,.28,47,13)},R=(P,C,M,I,O,V,X=24)=>{for(let Y=0;Y<X;Y+=2){let Q=ft=>[Math.cos(ft/X*6.28319),Math.sin(ft/X*6.28319)],nt=[Q(Y),Q(Y+1),Q(Y+2)];r([[P,C,M],...nt.map(([ft,W])=>[P+ft*I,C,M+W*I])],[0,-1],O,V,[245,245,245,245]),nt.forEach(([ft,W],z)=>{c[c.length-6+2*z]=Math.round(ft*64),c[c.length-5+2*z]=Math.round(W*64)})}},b=(P,C,M,I,O,V,X=20)=>{for(let Y=0;Y<X;Y++){let[Q,nt]=[Y/X*6.28319,(Y+1)/X*6.28319],ft=(W,z)=>[P+z*Math.cos(W),C,M+z*Math.sin(W)];r([ft(Q,I),ft(Q,O),ft(nt,O),ft(nt,I)],[0,-1],V,0,[235,235,235,235])}},L=P=>{t(P-.42,P+.42,-.27-.18,-.27+.18,0,.09,8),n(1,[P,-.27-.13,.53],.385+.07,.385+.07,.26,10,{n:20,cap:-1}),b(P,-.27-.13,.53,.385,.385+.07,10),n(1,[P,-.27-.13,.53],.385,.385,.1,34,{n:20,cap:-1}),R(P,-.27-.045,.53,.385,0,20);for(let O of[-1,1])s([P+O*.53,-.27-.1,.53],[P+O*.035,-.27-.1,.53],.02,_,6),t(P+O*.5-.045,P+O*.5+.045,-.27-.11,-.27+.11,.06,.53+.07,10),n(2,[P+O*.22,-.27+.01,.53+.385+.14],.115,.115,.19,_,{n:12}),n(2,[P+O*.22,-.27+.01,.53+.385+.225],.119,.119,.02,34,{n:12,cap:-1});t(P-.44,P+.44,-.27-.085,-.27+.105,.53+.385+.045,.53+.385+.15,10),t(P-.36,P+.36,-.27-.085,-.27+.105,.53+.385+.32,.53+.385+.385,10)};i("arc",()=>{T(1.26,.94),A(-1.12,.28,.24,.8,.66,5,10);for(let P of[-.66,.36])L(P);for(let P of[.52,-.04]){n(2,[1.01,P,0],.195,.176,1.44,53,{n:12,cap:9});for(let C of[.22,.62,1.02,1.4])n(2,[1.01,P,C],.206,.206,.03,10,{n:12,cap:-1})}E([[-.42,.52,.66],[-.42,.52,1.16],[.84,.52,1.24]],.04,11),E([[1.01,.52,1.42],[1.01,.46,1.6],[1.01,.02,1.6],[1.01,-.04,1.42]],.032,11),e([[.2,0,1],[.12,.08,1],[.03,.13,1],[0,.13,1]],{x:.98,y:-.6,n:9})}),i("pyro",()=>{T(1.24,.94),A(-1.08,-.22,.22,.76,.56,45,S);for(let M of[.4,1.97,3.54,5.11])s([.14+.3*Math.cos(M),.14+.3*Math.sin(M),0],[.14+.23*Math.cos(M),.14+.23*Math.sin(M),1.14],.022,11,5);for(let M of[.44,1.06])n(2,[.14,.14,M],.31,.31,.022,11,{n:16});e([[.05,.14,34],[.17,.37,34],[.19,.37,45],[.19,.56,45]],{x:.14,y:.14,n:16}),e([[.165,.56,0],[.165,.84,0]],{x:.14,y:.14,n:18,k:21});for(let M=0;M<8;M++){let I=M/8*6.28319+.2;s([.14+.178*Math.cos(I),.14+.178*Math.sin(I),.55],[.14+.178*Math.cos(I),.14+.178*Math.sin(I),.85],.02,45,4)}e([[.19,.84,45],[.19,1.14,45],[.15,1.14,10],[.11,1.22,10],[0,1.22,10]],{x:.14,y:.14,n:16});for(let M of[.2,2.3,4.4]){let I=[.14+.15*Math.cos(M),.14+.15*Math.sin(M),1.52];s([.14+.035*Math.cos(M),.14+.035*Math.sin(M),1.14],I,.026,34,6),E([I,[.14-.18,.14+.24,1.3+.03*M],[-.46,.48,.6]],.01,_,4)}v(.88,.46,.5,.27,45);for(let M of[.6,2.2,3.7,5.3])s([.88+.21*Math.cos(M),.46+.21*Math.sin(M),0],[.88+.2*Math.cos(M),.46+.2*Math.sin(M),.34],.016,11,5);E([[.14+.18,.14,.96],[.56,.22,.96],[.78,.38,.72]],.026,30),e([[.29,0,22],[.29,.18,22],[.29,.18,45],[.22,.26,45],[.12,.32,45],[0,.34,45]],{x:-.76,y:-.44,n:16}),E([[-.48,-.42,.14],[-.2,-.2,.14],[-.12,.1,.44],[.14-.18,.14,.47]],.026,22),e([[.38,0,34],[.31,.11,34],[.17,.24,34],[.05,.32,34],[0,.33,34]],{x:.1,y:-.56,n:12,sy:.82});for(let M of[-.24,-.56]){n(0,[.66,M,.15],.105,.105,.44,45,{n:10});for(let I of[.74,1.02])t(I-.02,I+.02,M-.07,M+.07,0,.08,11)}}),i("split",()=>{T(1.24,.94),A(-1.02,.4,.42,.82,.56,45,29);for(let P=0;P<4;P++){let C=-.9+.38*P,M=-.26;n(2,[C,M,.04],.112,.112,.14,11,{n:14}),e([[.085,.18,0],[.085,.9,0]],{x:C,y:M,n:16,k:22});for(let I of[.35,.71])n(2,[C,M,I],.097,.097,.016,11,{n:14,cap:-1});n(2,[C,M,.9],.112,.112,.13,11,{n:14}),s([C,M,1.02],[C,M,1.09],.024,11,6),t(C-.075,C+.075,-.165,.2,.45,.6,_);for(let I of[-1,1])t(C+I*.115-.022,C+I*.115+.022,M-.105,M+.1,.45,.6,_);t(C-.135,C+.135,.19,.39,.02,.7,45),t(C-.138,C+.138,.186,.394,.6,.65,29)}n(0,[-1.06,-.26,.09],.026,.026,1.42,11,{n:7}),n(0,[-1.06,-.26,1.09],.03,.03,1.42,11,{n:7}),E([[.36,-.26,1.09],[.56,-.06,1.09],[.66,.24,.94]],.03,11);for(let[P,C,M,I]of[[.7,.32,.115,1.2],[1.02,.5,.09,.94]]){e([[M,0,45],[M,I,45],[M*.6,I+.06,45],[0,I+.07,45]],{x:P,y:C,n:14});for(let O of[.4,I*.78])n(2,[P,C,O],M+.055,M+.055,.022,28,{n:12,cap:11})}E([[.7,.32,1.26],[.86,.4,1.32],[1.02,.5,1]],.022,11),e([[.23,0,45],[.23,.33,45],[.17,.38,45],[0,.4,45]],{x:.86,y:-.4,n:18});for(let P of[.12,.24])n(2,[.86,-.4,P],.234,.234,.014,11,{n:18,cap:-1});E([[1.02,.41,.26],[1,.1,.26],[.92,-.18,.26]],.022,29)})}var P_="75302146 34052167 05216743 40625137 43120765 65201473 47352016 73614205 03175264 30654127 04613572 40351276 0123".split(" ").map(i=>[...i].map(Number)),I_=1.28,sm={split:[2,[-.71,-.3,.54],[.05,-.3,.54]],pyro:[1,[.14,.1,.7]],arc:[0,[-.66,-.34,.53],[.36,-.34,.53]]};function om(i,t,e,n,s,r){let o=P_[n],c=l=>l!==void 0&&!e.has(l)&&!!t[l];for(let[l,h]of Object.keys(sm).entries()){let p=i[h];if(p)for(let y=0;y<Math.min(p[0],2);y++){let g=o[l+3*y];if(c(g)||(g=o.find(c)),g===void 0)break;e.add(g);let d=p[1]*I_,x=s(h,h,t,g,d);if(!x)continue;let[f,...u]=sm[h],a=Math.cos(x[3]),m=Math.sin(x[3]);for(let[_,S,T]of u)r.push([x[0]+(_*a-S*m)*d,x[1]+(_*m+S*a)*d,x[2]+T*d,100+20*f+n])}}}var nh=3.05,L_=12,N_=["homes","services","parks"];function am(i,t,e){if(t.core)return;let{b:n}=t,s=t.core=n.length,r=t.a/1e3,o=Math.cos(r),c=Math.sin(r),l=n[0][0]/100,h=n[0][1]/100,p=T=>[Math.round(((T[0]/100-l)*o+(T[1]/100-h)*c)/nh),Math.round(((T[1]/100-h)*o-(T[0]/100-l)*c)/nh)],y=new Set(n.map(T=>p(T).join())),g=new Map,d=Object.values(t.s).flat(),x=i.ways.flatMap(T=>T.p),f=i.trees,u=(T,E,v,A)=>v.some(R=>(R[0]-T)**2+(R[1]-E)**2<A*A);function a(T,E){let v=[T,E].join();if(y.has(v)||g.has(v))return;let A=l+(T*o-E*c)*nh,R=h+(T*c+E*o)*nh,b=Math.round(100*A),L=Math.round(100*R);if(u(b,L,d,215)||u(b,L,x,195)||t.kai&&u(b,L,[t.kai.p],420))return;for(let I=0;I<f.length;I+=4)if((f[I]-b)**2+(f[I+1]-L)**2<200**2)return;let P=1/0,C=0;for(let I of[-1.24,0,1.24])for(let O of[-1.24,0,1.24]){let V=e(A+o*I-c*O,R+c*I+o*O);if(!(V>0))return;P=Math.min(P,V),C=Math.max(C,V)}if(C-P>(t.id==="ronne"?1.5:.85))return;let M=(T+15)*311+(E+15)*127+n[0][5]&65535;g.set(v,{i:T,j:E,score:Math.hypot(T,E)+3*(C-P),lot:[b,L,Math.round(100*C),3,15,M,C-P]})}function m(T,E){a(T-1,E),a(T+1,E),a(T,E-1),a(T,E+1)}for(n.forEach(T=>m(...p(T)));g.size&&n.length<s+L_;){let T=[...g.values()].sort((v,A)=>v.score-A.score)[0],E=[T.i,T.j].join();g.delete(E),y.add(E),n.push(T.lot),m(T.i,T.j)}let _=n.map((T,E)=>E).filter(T=>T>=3&&n[T][4]===15&&n[T][3]<4),S=Math.max(3,Math.floor(.3*s));t.addresses=[..._.filter(T=>T>=S),..._.filter(T=>T<S)];for(let T=1;T<n.length&&t.addresses.length<6;T++)!t.addresses.includes(T)&&n[T][4]===15&&n[T][3]!==5&&!(T===2&&s>9)&&t.addresses.push(T);t.addresses=t.addresses.slice(0,6).sort((T,E)=>T-E)}var ff=i=>i.a/1e3-Math.round(i.a/1e3/(Math.PI/2))*Math.PI/2;function ih(i,t){let e=new Map,n={homes:0,services:0,parks:0};return!t.districts||!i.addresses||t.districts.forEach((s,r)=>{let o=i.addresses[r];o!==void 0&&N_.includes(s)&&e.set(o,{type:s,no:++n[s]})}),e}function cm(i,t,e,n,s,r,o,c){let l="district"+n+"."+e.type+e.no,h=ff(i),p=Math.cos(h),y=Math.sin(h),g=t[2]/100,d=[[.85,.49,.28],[.98,.85,.58],[.9,.73,.6]],x=[[.67,.22,.13],[.28,.34,.39],[.66,.25,.16]];function f(u,a,m,_,S=1,T=0,E=[1,1,1],v=[1,1,1]){r(u?"trim"+l+u:l,a,t[0]/100+m*p-_*y,t[1]/100+m*y+_*p,g,S,h+T,E,v,n,o(t[5],u.length+e.no))}if(e.type==="homes"){let u=(e.no+n)%3;f("","court",0,-.55,1,0,d[u],x[u]),f("a",s.age>=5?"ecohouse":s.age>=3?"villa":"cottage2",-.61,.65,.9,0,d[(u+1)%3],x[0]),f("b",s.age>=5?"eco":s.age>=2?"row2":"house1",.62,.65,.91,0,d[(u+2)%3],x[1]),f("street","lantern",1.19,-1.12,1),f("garden","tree1",-1.13,-.1,.7)}else if(e.type==="services")f("","infirmary",0,.36,1,0,[.84,.42,.29],[.31,.51,.47]),f("flag","dannebrog",-1.02,-.88,.55),f("young","tree2",.98,-.75,.9),f("seat","parkseat",.48,-.77,1),f("street","lantern",-.6,-.81,1);else{f("","garden",0,0);for(let u of[-1,1]){f("seat"+u,"parkseat",u*.85,-.06,1,u*Math.PI/2),f("street"+u,"lantern",u*1.12,-.38,.97);for(let a of[-1,1])f("tree"+u+a,a<0?"tree1":"tree2",u*.89,a*.93,a<0?.85:1.12),c||f("hedge"+u+a,"bush",u*.62,a*.56,.86)}}s.ride>3&&e.type!=="parks"&&f("charge","charger",1.18,1.04,.94),s.age>=2&&!c&&f("cycle","bike",-.69,-1.13,.58,0,[.74,.19,.12])}function lm(i){Wp(i);let{make:t,decorate:e,box:n,face:s,rod:r,tube:o,round:c,hue:l}=i,h=l("#aa4831"),p=l("#ffecbd"),y=l("#f4e3bf"),g=l("#4f9788"),d=l("#2a635f"),x=l("#3a4855"),f=l("#25343b"),u=l("#b8aa97"),a=l("#e5ad51"),m=l("#63b7c8"),_=l("#86aa5b"),S=l("#984f27"),T=l("#8e6439"),E=l("#303f39");function v(C,M){n(C-.071,C+.071,M-.018,M+.004,.043,.169,p),n(C-.061,C+.061,M-.023,M-.016,.055,.159,25,13),n(C-.005,C+.005,M-.03,M-.021,.05,.16,y),n(C-.078,C+.078,M-.043,M,.039,.051,h)}function A(C){n(.005,.145,C-.022,C+.002,.005,.208,y),n(.018,.132,C-.03,C-.02,.012,.191,d),n(.031,.119,C-.035,C-.02,.124,.171,24,13),n(-.029,.184,C-.085,C,.007,.034,u)}e("cottage1",()=>{A(-.25);for(let C of[-.359,-.138,.32])v(C,-.25);for(let C of[-.51,-.246,-.027,.179,.5])n(C-.011,C+.011,-.268,.256,.01,.216,19);for(let C of[-1,1])n(.52*C-.018,.52*C+.018,-.249,.249,.172,.203,19),n(.52*C-.022,.52*C+.022,-.057,.057,.27,.39,25,13);n(.092,.231,-.07,.07,.815,.847,h),n(.124,.199,-.035,.035,.843,.854,x)}),e("cottage2",()=>{A(.02),v(.291,.02),v(-.319,-.48);for(let C of[-.507,-.13])n(C-.012,C+.012,-.494,.433,.008,.201,19);for(let C of[-.356,-.113,.124,.337])n(-.54,-.514,C-.059,C+.059,.042,.163,y),n(-.545,-.525,C-.049,C+.049,.055,.151,25,13);n(-.535,-.51,-.479,.453,.161,.192,19),n(.055,.185,.169,.31,.772,.814,h),n(.089,.154,.203,.27,.808,.821,x)}),e("church",()=>{for(let C of[-1,1]){let M=(O,V,X,Y)=>{let Q=C*(.29+X);o(1,[O,Q-.011,.616],V,V,.022,Y,{n:14})};M(-.725,.184,.01,T),M(-.725,.157,.028,x),M(-.725,.134,.046,p);let I=C*.352;r([-.725,I,.616],[-.773,I,.669],.012,E),r([-.725,I,.616],[-.664,I,.703],.01,E);for(let O of[-.867,-.585])n(O-.017,O+.017,C*.302-.013,C*.302+.013,.02,1.108,u);n(-.966,-.478,C*.301-.012,C*.301+.012,.788,.818,u)}n(-1.026,-.998,-.116,.116,.01,.389,h),n(-1.033,-1.013,-.092,.092,.012,.358,S),r([-.997,0,1.62],[-.997,0,1.89],.015,T,8),r([-.997,-.079,1.8],[-.997,.079,1.8],.012,T,8)}),t("retainingwall",()=>{n(-1.51,1.51,-1.51,1.51,-1.69,-.04,u),n(-1.522,1.522,-1.522,1.522,-.12,-.008,8);for(let C of[-.38,-.74,-1.1,-1.46])n(-1.515,1.515,-1.515,1.515,C,C+.034,9)});function R(C,M,I,O,V,X,Y=0,Q=10,nt=16){let ft=[C-O,M-V,I],W=[C+O,M-V,I],z=[C+O,M+V,I],Z=[C-O,M+V,I],lt=[C-O+Y,M,I+X],pt=[C+O-Y,M,I+X];s([ft,W,pt,lt],nt,Q),s([z,Z,lt,pt],nt,Q),s([W,z,pt,pt],Y?nt:p,Y?Q:0),s([Z,ft,lt,lt],Y?nt:p,Y?Q:0),n(C-O+Y-.012,C+O-Y+.012,M-.018,M+.018,I+X-.012,I+X+.023,nt,Q)}function b(C,M,I,O=.136,V=.23){n(C-O*.5-.018,C+O*.5+.018,M-.022,M+.008,I-.018,I+V+.018,y),n(C-O*.5,C+O*.5,M-.027,M-.021,I,I+V,25,13),n(C-.008,C+.008,M-.038,M-.026,I,I+V,p),n(C-O*.5,C+O*.5,M-.038,M-.026,I+V*.6,I+V*.6+.013,p),n(C-O*.5-.032,C+O*.5+.032,M-.058,M,I-.03,I-.012,u)}function L(C,M,I){n(C-.055,C+.055,M-.067,M+.067,I,I+.38,h),n(C-.069,C+.069,M-.084,M+.084,I+.32,I+.37,p),n(C-.041,C+.041,M-.05,M+.05,I+.38,I+.39,f)}t("lantern",()=>{c([[.078,0,E],[.078,.075,E],[.055,.1,E],[.041,.17,E],[.021,.66,E],[.036,.685,T],[.036,.708,T],[.087,.728,E]],{n:10}),c([[.054,.72,p],[.089,.903,p]],{n:6,k:13}),c([[.115,.9,E],[.116,.919,E],[.038,.971,E],[.009,1.016,T]],{n:8});for(let C=0;C<6;C++){let M=C*Math.PI/3,I=Math.cos(M),O=Math.sin(M);r([I*.061,O*.061,.72],[I*.094,O*.094,.909],.009,E,5)}});function P(C,M,I){for(let O of[-1,1]){let V=C*O;n(V-.011,V+.011,M-.106,M+.106,I-.145,I+.145,p),n(V-.018,V+.018,M-.086,M+.086,I-.121,I+.121,25,13),n(V-.031,V+.031,M-.01,M+.01,I-.133,I+.133,y),n(V-.031,V+.031,M-.105,M+.105,I+.018,I+.035,y),n(V-.052,V+.052,M-.119,M+.119,I-.167,I-.136,u)}}t("court",()=>{n(-1.15,1.15,-.52,.51,-.17,.07,u);for(let C=0;C<3;C++){let M=(C-1)*.745,I=C===1?1.13:.93;n(M-.37,M+.37,-.42,.43,.06,I,[a,h,p][C],C===0?9:0),n(M-.37,M+.37,-.44,.45,I-.05,I,p),n(M-.37,M+.37,-.439,.439,.51,.535,y),R(M,0,I,.388,.48,.36),L(M+.21,.13,I+.16);for(let O of[-1,1])b(M+O*.185,-.42,.6,.145,.215);b(M+.14,-.42,.185,.21,.23),n(M-.29,M-.072,-.45,-.415,.065,.445,y),n(M-.269,M-.09,-.46,-.446,.065,.427,C===1?d:x),n(M-.25,M-.11,-.472,-.45,.329,.407,24,13),n(M-.323,M-.048,-.513,-.438,.063,.103,8),o(1,[M-.113,-.492,.217],.014,.014,.033,28,{n:8}),n(M-.1,M+.1,-.31,-.06,I+.11,I+.32,p),R(M,-.185,I+.32,.125,.16,.09,0,6,x),n(M-.062,M+.062,-.323,-.308,I+.14,I+.27,f),n(M+.035,M+.245,-.51,-.43,.123,.179,S);for(let O=0;O<3;O++)n(M+.036+O*.073,M+.094+O*.073,-.492,-.445,.177,.222,O===1?28:27);for(let O of[-1,1])n(M+O*.181-.075,M+O*.181+.075,.43,.451,.64,.84,25,13);for(let O=1;O<7;O++){let V=O/7;r([M-.386,-.481*(1-V),I+.36*V],[M+.386,-.481*(1-V),I+.36*V],.009,16,5,.009,10)}o(0,[M-.385,-.477,I-.01],.021,.021,.77,x,{n:7}),o(2,[M+.332,-.456,.09],.018,.018,I-.09,x,{n:7})}for(let C of[-.205,.205])for(let M of[.32,.727])P(1.116,C,M);P(1.119,0,1.07)}),t("infirmary",()=>{n(-1.09,1.09,-.62,.65,-.19,.095,u),n(-1.04,1.04,-.55,.55,.09,1.19,h);for(let C of[.12,.64,1.14])n(-1.055,1.055,-.567,.56,C,C+.047,p);R(0,0,1.19,1.11,.63,.4,.48);for(let C of[-1,1]){for(let M of[.225,.76]){for(let I of[.48,.84])b(C*I,-.55,M,.191,.286);for(let I of[.24,.74])n(C*I-.105,C*I+.105,.55,.572,M,M+.27,24,13)}L(C*.82,.17,1.32),o(2,[C*.985,-.585,.12],.02,.02,1.06,d,{n:6}),r([C*.395,-.634,1.19],[C*.541,0,1.59],.015,g);for(let M=0;M<7;M++){let I=C*(.357+M*.097);n(I-.021,I+.021,-.602,-.556,1.091,1.14,p)}}for(let C of[-.32,0,.32])for(let M of[.36,.9])P(1.045,C,M);n(-.3,.3,-.76,.05,.09,1.56,p),n(-.173,.173,-.784,-.754,.095,.57,d),n(-.013,.013,-.798,-.78,.095,.57,y),n(-.25,.25,-.89,-.735,.58,.64,g);for(let C of[0,1,2])n(-.26,.26,-1.03+C*.09,-.76,.012,.05+C*.046,u);n(-.206,.206,-.776,-.755,.842,.965,d),n(-.063,.063,-.776,-.755,.705,1.098,d),n(-.323,.323,-.79,.09,1.155,1.21,u);for(let C of[-.142,0,.142])n(C-.043,C+.043,-.778,-.756,1.286,1.49,f);R(0,-.35,1.56,.357,.45,.28,.32,6,g),o(2,[0,-.35,1.83],.022,.013,.26,a,{n:8}),n(-.13,.14,-.362,-.344,2,2.035,a),s([[.109,-.37,1.959],[.215,-.37,2.016],[.215,-.37,2.016],[.109,-.37,2.073]],a);for(let C of[-1,1]){let M=C*.09;n(M-.057,M+.057,-.794,-.78,.354,.531,24,13),n(M-.054,M+.054,-.797,-.789,.155,.296,g),o(1,[C*.039,-.811,.326],.012,.012,.038,a,{n:8}),n(C*.23-.036,C*.23+.036,-.833,-.777,.418,.522,p,13),n(C*.23-.042,C*.23+.042,-.84,-.768,.522,.549,f)}}),t("garden",()=>{n(-1.18,1.18,-1.18,1.18,-.18,.068,_),n(-1.18,1.18,-.143,.143,.065,.076,2),n(-.143,.143,-1.18,1.18,.065,.079,2);for(let C of[-1,1])for(let M of[-.78,.78]){n(C*.389-.1,C*.389+.1,M-.205,M+.205,.04,.092,u);for(let I=-2;I<=2;I++)n(C*.389-.079,C*.389+.079,M+I*.071-.029,M+I*.071+.029,.09,.131,I%2===0?28:27)}c([[.53,.045,u],[.52,.087,u],[.425,.09,8],[.415,.22,8],[.44,.23,p],[.44,.253,p],[.364,.253,p],[.352,.204,m],[0,.204,m]],{n:32}),c([[.13,.2,d],[.11,.284,d],[.058,.362,g],[.045,.5,g],[.21,.54,g],[.215,.586,g],[0,.586,m]],{n:24}),c([[.059,.58,T],[.097,.63,g],[.088,.69,g],[.062,.727,g],[0,.74,T]],{n:16});for(let C=0;C<8;C++){let M=C*Math.PI/4,I=Math.cos(M),O=Math.sin(M),V=X=>[I*X*.31,O*X*.31,.586+.51*X-.9*X*X];for(let X=0;X<8;X++)r(V(X/8),V((X+1)/8),.012,m,6)}}),t("parkseat",()=>{for(let C of[-.2,.2])n(C-.019,C+.019,-.074,.092,0,.16,f),n(C-.019,C+.019,.072,.1,.15,.37,f),r([C,.07,.29],[C,-.08,.29],.014,E,6),r([C,-.08,.29],[C,-.08,.18],.014,E,6);for(let C=0;C<3;C++)n(-.26,.26,-.09+C*.06,-.038+C*.06,.155,.187,S),n(-.26,.26,.048,.077,.218+C*.059,.265+C*.059,S)})}var D_=i=>{let t=Math.imul(i^i>>>15,2246822519);return t=Math.imul(t^t>>>13,3266489917),((t^t>>>16)>>>0)/4294967296},Mt=(i,t)=>D_(Math.imul(i+1,73856093)^Math.imul(t+7,19349663)),F_=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],Bn=i=>i.map(F_),Dt=[1,1,1],sh=[Bn(["#f3ede0","#f6f1e6","#efe3c8","#e5c48f","#e9d9c4"]),Bn(["#b9634a","#c97a5c","#e2c07c","#f0e6d2","#a9543f"]),Bn(["#b25a43","#d8b46e","#c27a5e","#e9d8b4","#9c4f3d","#dcb9a0"]),Bn(["#f1ece0","#e6cf95","#f4f1ea","#d9b98c","#c98f72"]),Bn(["#e9e4d8","#d8d3c8","#c9a98c","#eadfc6","#b8c4c8"]),Bn(["#f3f1ea","#d9d4ca","#b9c9cf","#c9a27c","#ece7db"]),Bn(["#f6f4ec","#dfe9dc","#d9b88c","#f0ead9","#cfe0e2"])],df=[Bn(["#b5543c"]),Bn(["#b5543c","#b9543a","#5c6670","#a94c37"]),Bn(["#b5543c","#a94c37","#b9543a","#5c6670","#b5543c"]),Bn(["#ad5039","#5c6670","#a94c37","#b9543a"]),Bn(["#b5563b","#8a5a48","#5d636b","#a65a42","#ad5039"]),Bn(["#4f565e","#a65a42","#b5563b","#6a7078","#ad5039"]),Bn(["#86ab5d","#b5563b","#4f565e","#7fa05c","#a65a42"])],gw=Bn(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a"]),pf=Bn(["#d9dde1","#33475b","#b23a2e","#e8e4da","#5a7f9c","#2c2f34","#d8a13a","#6d8f6a"]),U_={1:["cottage1 cottage2 cottage1 smithy","row2 house2 row2 house1","+block +block row3 corner","+block corner row3 funkis","+block row3 =slab corner","office +block office eco","sky +terrace office eco"],2:["cottage1 cottage2 . cottage1","house1 house2 house1 .","row3 house2 row2 +block","funkis row3 funkis house2","=slab tower1 funkis funkis","eco funkis office tower1","eco +terrace eco office"],3:["+farm . cottage2 .","cottage1 house1 . +farm","house1 house1 house2 .","house1 villa house1 villa","villa villa2 villa villa","villa2 ecohouse villa2 villa","ecohouse eco ecohouse ecohouse"],4:["smithy cottage1 . .","+factory workshop workshop house1","+factory +factory workshop gasholder","+factory silo +hall workshop","+hall silo +hall +factory","+hall +hallpv +hall silo","+hallpv +hallpv heatpumps +hallpv"]},O_=[0,.8,.62,.28,.36,.26,.5],um=[.28,.42,.56,.7,.86,.95,1];var rh=[[-.625,-.625],[.625,-.625],[.625,.625],[-.625,.625]];function Xi(i,t){let e=i.core||i.b.length,n=Math.max(2,Math.min(e,Math.round(e*(.62*um[t.age]+.38*Math.min(1,Math.sqrt(t.grown))))));if(!t.districts?.length)return n;let s=Math.max(0,...(i.addresses||[]).slice(0,t.districts.length));return Math.min(i.b.length,Math.max(n+2*t.districts.length,s+1))}var ya={coal:1,power1:1,oilst:.75,gasst:.32,woodst:.42,factory:1,workshop:.8},hm={bike:.45,bikeb:.45,parkseat:.36,lantern:.49,charger:.55,flowers:.57};function mf(i,t,e){let n=[],s=[],r=[],o=[],c=i.towns,l=(h,p,y,g,d,x=1,f=0,u=Dt,a=Dt,m=13,_=0)=>{hm[p]&&(x*=hm[p],d+=p==="bike"||p==="bikeb"?.027:.021),n.push({key:h,m:p,x:y,y:g,z:d,s:x,a:f,A:u,B:a,t:m,seed:_})};return c.forEach((h,p)=>{let y=t.areas[p],g=Math.cos(h.a/1e3),d=Math.sin(h.a/1e3),x=Xi(h,y),f=h.core||h.b.length,u=y.age,a=p*997,m=ih(h,y),_=(R,b,L)=>[R[0]/100+b*g-L*d,R[1]/100+b*d+L*g,R[2]/100];for(let R=0;R<x;R++){let b=h.b[R],L=b[3],P=b[5]+a,C=b[4]===15,M=0;for(;M<u&&R>=um[M]*f;)M++;let I=Math.min(M,u);for(let W=I+1;W<=u;W++)(Mt(P,W)<O_[W]*(L===1&&W<6&&W>3?.45:1)||L===4&&W>I)&&(I=W);let O=`p${p}.${R}`;R>=f&&l(O+"foundation","retainingwall",..._(b,0,0),1,h.a/1e3,Dt,Dt,p);for(let W=0;W<4;W++)if(b[4]>>W&1){let[z,Z,lt]=_(b,0,0);s.push({key:O+W,x:z,y:Z,z:lt,s:1.525,a:h.a/1e3+[0,1,2,3][W]*Math.PI/2,age:u,zone:L===5&&!y.rail?2:L,seed:Mt(P,40),t:p})}if(((R&1)===0||f<8)&&o.push([b[0]/100,b[1]/100,b[2]/100+.8,p]),m.has(R)){cm(h,b,m.get(R),p,y,l,Mt,e),R&1&&f>=8&&o.push([b[0]/100,b[1]/100,b[2]/100+.8,p]);continue}let V=W=>sh[I][Math.floor(Mt(P,60+W)*sh[I].length)],X=W=>df[I][Math.floor(Mt(P,80+W)*df[I].length)];if(L===0){let[W,z,Z]=_(b,.05,.72);l(O+"c",u>1&&f>14?"church2":"church",W,z,Z,.92,h.a/1e3,Dt,Dt,p),Gp(h,b,y,t.t,p,O,l,Mt,e);continue}if(y.ride>3&&L<4&&C&&R%3===1){let[W,z,Z]=_(b,1.17,R%2?.58:-.58);l(O+"ch","charger",W,z,Z,1.15,h.a/1e3,Dt,Dt,p)}if(L===5&&y.rail){let[W,z,Z]=_(b,0,.25);l(O+"s","station",W,z,Z,1,h.a/1e3,Dt,Dt,p);let[lt,pt,yt]=_(b,-.75,-.75);l(O+"h",u<2?"house1":u<4?"row3":"funkis",lt,pt,yt,.95,h.a/1e3,V(1),X(1),p,Mt(P,3));let[gt,Lt,Tt]=_(b,.75,-.72);l(O+"h2",u<2?"house2":u<5?"row2":"office",gt,Lt,Tt,.95,h.a/1e3,V(2),X(2),p,Mt(P,4));continue}let Y=L===5?2:L,Q=U_[Y][I].split(" "),nt=Q[Math.floor(Mt(P,I*7+1)*Q.length)],ft=Math.floor(Mt(P,5)*4)*Math.PI/2;if(R===2&&u>1&&Y===1&&C&&f>9){let[W,z,Z]=_(b,0,.5);l(O+"th","townhall",W,z,Z,1.25,h.a/1e3,Dt,Dt,p,Mt(P,2));for(let lt=0;lt<4;lt++){let[pt,yt,gt]=_(b,-.9+lt*.6,-.75);l(O+"t"+lt,"tree2",pt,yt,gt,.7,0,Dt,Dt,p,Mt(P,lt))}continue}if(nt[0]==="+"&&C){let W=nt.slice(1),[z,Z,lt]=_(b,0,0),pt=["factory","hall","hallpv"].includes(W),yt=h.a/1e3+(pt?Mt(P,9)<.5?0:Math.PI:ft);if(pt){let[gt,Lt]=_(b,0,.42);l(O+"b",W,gt,Lt,lt,.98,yt,V(0),X(0),p,Mt(P,3));let[Tt,Xt]=_(b,-.7,-.95);l(O+"b2",u<3?"workshop":u<6?"tanks":"battery",Tt,Xt,lt,u<3?.8:.62,h.a/1e3,V(1),X(1),p,Mt(P,4))}else l(O+"b",W,z,Z,lt,W==="farm"?1:.98,yt,V(0),X(0),p,Mt(P,3));if(W==="block")for(let gt=0;gt<(e?1:3);gt++){let Lt=Mt(P,gt+50)*6.3,[Tt,Xt,ie]=_(b,(.12+.2*gt)*Math.cos(Lt),(.12+.2*gt)*Math.sin(Lt));l(O+"t"+gt,gt===1?"tree2":"tree1",Tt,Xt,ie,.62+.3*Mt(P,gt+53),0,Dt,Dt,p,Mt(P,gt+56))}if(ya[W]&&y.stack>0&&r.push({i:p,m:W,x:z,y:Z,z:lt,a:yt,s:.98,p:y.stack*ya[W],d:y.stackd,w:[z,Z]}),W==="farm")for(let gt=0;gt<2;gt++){let[Lt,Tt,Xt]=_(b,-1.1+2.2*gt,-1.05+Mt(P,gt)*.5);l(O+"t"+gt,"tree1",Lt,Tt,Xt,1,0,Dt,Dt,p,Mt(P,gt+20))}continue}if(nt[0]==="="&&C){for(let W=0;W<2;W++){let[z,Z,lt]=_(b,0,W?.66:-.6);l(O+"b"+W,nt.slice(1),z,Z,lt,.98,h.a/1e3,V(W),X(W),p,Mt(P,W+3))}for(let W=0;W<4;W++){let[z,Z,lt]=_(b,-1+W*.66,.05);l(O+"t"+W,"tree1",z,Z,lt,.85,0,Dt,Dt,p,Mt(P,W))}continue}if(C&&Y>0&&Y<4&&Mt(P,71)<(e?.45:.7)){let[W,z,Z]=_(b,(Mt(P,72)-.5)*.34,(Mt(P,73)-.5)*.34);l(O+"sn","snowman",W,z,Z,.8,Mt(P,74)*1.6-.8,Dt,Dt,p,.5)}for(let W=0;W<4;W++){if(!(b[4]>>W&1))continue;let z=Q[Math.floor(Mt(P,W*11+I*3+2)*Q.length)].replace(/^[+=]/,"");["block","terrace","farm","factory","hall","hallpv","slab"].includes(z)&&(z=Y===4?I<3?"workshop":"silo":Q.find(Tt=>!/^[+=.]/.test(Tt))||"house1");let Z=I===0?.22:.05,[lt,pt,yt]=_(b,rh[W][0]+(Mt(P,W+30)-.5)*Z,rh[W][1]+(Mt(P,W+34)-.5)*Z),gt=I===0?(Mt(P,W+50)-.5)*1.1:0,Lt=h.a/1e3+(W<2?0:Math.PI)+gt;if(z==="."){for(let Tt=0;Tt<(e?1:3);Tt++)l(O+W+"g"+Tt,Mt(P,Tt+W*5)<.5?"tree1":"tree2",lt+(Mt(P,Tt+W*9+90)-.5)*.9,pt+(Mt(P,Tt+W*9+95)-.5)*.9,yt,.85+.4*Mt(P,Tt+70),0,Dt,Dt,p,Mt(P,Tt+71));continue}if(l(O+W,z,lt,pt,yt,I===0?1.04:.98,Lt,V(W),X(W),p,Mt(P,W+13)),ya[z]&&y.stack>0&&r.push({i:p,m:z,x:lt,y:pt,z:yt,a:Lt,s:.98,p:y.stack*ya[z],d:y.stackd}),W===0&&y.hearth>0&&I<5&&(R&1)===0&&r.push({i:p,x:lt+.15*g,y:pt+.15*d,z:yt+[.82,.95,1.45,1.3,1.3][I],r:.055,p:y.hearth,d:y.hearthd}),!e&&(u===0||u>4||W===1&&Y>1)){let[Tt,Xt,ie]=_(b,rh[W][0]*1.86,rh[W][1]*1.86);l(O+W+"t",u===0?"tree2":"tree1",Tt,Xt,ie,.62+.3*Mt(P,W+44),0,Dt,Dt,p,Mt(P,W+45))}}}if(u>1){let R=h.b[Math.min(f-1,Math.round(f*.55))];if(R[3]<4&&x>f*.55){let[b,L,P]=_(R,1.36,1.36);l(`w${p}`,"watertower",b,L,P,1.05,0,Dt,Dt,p)}}if(u>3&&f>12){let[R,b,L]=_(h.b[Math.min(x,f)-1],-1.3,1.3);l(`tv${p}`,"mast",R,b,L,1.2,.4,Dt,Dt,p)}nm(h,y,t,p,l,Mt,e),h.s.H.forEach((R,b)=>{let L=R[0]/100,P=R[1]/100,C=R[2]/100,M=R[3]/1e3;l(`f${p}.${b}`,"farm",L,P,C,.95,M,sh[0][b%3],u>1&&Mt(a,b+77)<.18+u*.12?df[1][b%3?0:1]:Dt,p,Mt(a,b+90)),u>3&&l(`fs${p}.${b}`,"silo",L+1.35,P+.3,C,.6,M,Dt,Dt,p);for(let I=0;I<(e?2:4);I++)l(`ft${p}.${b}.${I}`,"tree1",L-1.3+Mt(a+b,I)*.4,P-.9+I*.55,C,1.15,0,Dt,Dt,p,Mt(a+b,I+9))});let S=(R,b)=>{let L=R[b];return L&&[L[0]/100,L[1]/100,(L[2]??0)/100,(L[3]??0)/1e3]},T=(R,b,L,P,C,M=0,I=0)=>{let O=S(L,P);if(O)return l(`${R}${p}.${P}`,b,O[0],O[1],O[2],C,O[3],sh[1][3],Dt,p,Mt(a,P)),M>0&&r.push({i:p,m:b,x:O[0],y:O[1],z:O[2],a:O[3],s:C,p:M,d:I}),O},E=y.k,v=h.s,A=new Set;for(let[R,b]of[["coal",0],["gasst",1],["woodst",2],["oilst",3]]){let L=E[R];if(!L)continue;let[P,C,M]=L;for(let I=0;I<P;I++)A.add(b+4*I)&&T(R,M?"power1":R,v.S,b+4*I,M?C*1.05:C,(y.burn[R]||0)*ya[R],{coal:.62,oilst:.55,gasst:.08,woodst:.18}[R])}for(let[R,b,L]of[["electro",0,7],["efuel",1,7],["battery",2,7],["ammonia",3,0],["h2st",4,0],["capture",5,0],["dac",6,0]]){let P=E[R];if(P)for(let C=0;C<Math.min(P[0],L?2:1);C++)T(R,R,v.X,b+C*L,P[1])}for(let[R,b]of[["nuclear",v.N],["abroad",v.C],["solheat",v.T],["geo",v.G],["soec",v.Y],["char",v.K]]){let L=E[R];if(!(!L||!b))for(let P=0;P<Math.min(L[0],b.length);P++)T(R,R,b,P,L[1])}om(E,v.S,A,p,T,o);for(let R=0;R<(E.wet||0);R++)T("wet","wet",v.L,R,1);y.net&&T("net",y.net==="hp"?"heatpumps":y.net==="wood"?"woodst":y.net==="gas"?"gasst":"power1",v.X,v.X.length-1,y.net==="hp"?1:.62,y.net==="hp"?0:.35,y.net==="coal"?.6:.15);for(let R=0;R<(E.windmill||0);R++){let b=T("mill","mill",v.M,R,1);b&&l(`mills${p}.${R}`,"sails",b[0]+Math.sin(b[3])*.36,b[1]-Math.cos(b[3])*.36,b[2]+1.62,1,b[3],Dt,Dt,p,Mt(a,R+5))}for(let R=0;R<(E.watermill||0);R++){let b=T("wm","watermill",v.R,R,1.05);b&&l(`wmw${p}.${R}`,"wheel",b[0]-.63*Math.cos(b[3]),b[1]-.63*Math.sin(b[3]),b[2]+.21,1.05,b[3],Dt,Dt,p,Mt(a,R+5))}for(let R=0;R<(E.turbine||0);R++)T("hy","hydro",v.R,v.R.length-1-R,1.05);for(let R=0;R<(E.biogas||0);R++)T("bio","biogas",v.B,R,1);for(let R=0;R<(E.sun||0);R++)T("pv","solar",v.P,R,1.05);(E.wind||[]).forEach((R,b)=>{let L=S(v.W,b);if(!L)return;let P=t.yaw+L[3]*.25,C=R<0?"tower0":"tower",M=i.hub[C],I=Math.abs(R);l(`wt${p}.${b}`,C,L[0],L[1],L[2],I,P,Dt,Dt,p,Mt(a,b)),l(`wb${p}.${b}`,R<0?"vanes":"blades",L[0]-M[1]*-Math.sin(P)*I,L[1]+M[1]*Math.cos(P)*I,L[2]+M[2]*I,I,P,Dt,Dt,p,Mt(a,b+300))}),(E.sea||[]).forEach((R,b)=>{let L=v.O[b];if(!L)return;let P=t.yaw+(Mt(a,b)-.5)*.12,C=i.hub.towersea,M=L[0]/100,I=L[1]/100;l(`ot${p}.${b}`,"towersea",M,I,0,R,P,Dt,Dt,13,Mt(a,b)),l(`ob${p}.${b}`,"blades",M+C[1]*Math.sin(P)*-R,I+C[1]*Math.cos(P)*R,C[2]*R,R*1.06,P,Dt,Dt,13,Mt(a,b+300))});for(let R=0;R<(E.forest||0);R++){let b=S(v.F,R);if(!b)continue;let L=e?9:19;for(let P=0;P<L;P++){let C=1.75*Math.sqrt((P+.5)/L),M=P*2.4+R;l(`wo${p}.${R}.${P}`,Mt(a+R,P)<.45?"pine":"tree1",b[0]+C*Math.cos(M),b[1]+C*Math.sin(M),b[2],1.05+.5*Mt(a+R,P+40),0,Dt,Dt,p,Mt(a+R,P+60))}}}),t.store&&t.store.forEach((h,p)=>h&&l(`ccs${p}`,"platform",i.ccs[p][0],i.ccs[p][1],0,1.25,.3,Dt,Dt,13)),{out:n,plots:s,smoke:r,glow:o}}function fm(i,t){let e=[],n=[],s=[],r=[],o=[],c=[],l=[],h=t["m.P"].length/3,p=t["m.I"].length,y=b=>Math.round(b/8*32767),g=(b,L,P,C,M)=>{let I=h+e.length/3;for(let[O,V]of b.entries())e.push(y(V[0]),y(V[1]),y(V[2])),n.push(L[0]*127,L[1]*127),s.push(P),r.push(C),o.push(M[O]),c.push(0,0);l.push(I,I+1,I+2,I,I+2,I+3)},d=(b,L,P,C,M,I,O,V=0,X=0,Y=150)=>{let Q=b+X,nt=L-X,ft=P+X,W=C-X,z=[Y,Y,245,245];g([[b,P,M],[L,P,M],[nt,ft,I],[Q,ft,I]],[0,-1],O,V,z),g([[L,P,M],[L,C,M],[nt,W,I],[nt,ft,I]],[1,0],O,V,z),g([[L,C,M],[b,C,M],[Q,W,I],[nt,W,I]],[0,1],O,V,z),g([[b,C,M],[b,P,M],[Q,ft,I],[Q,W,I]],[-1,0],O,V,z),g([[Q,ft,I],[nt,ft,I],[nt,W,I],[Q,W,I]],[0,0],O,V,[255,255,255,255])},x=([b,L,P])=>{let C=Math.abs(b)+Math.abs(L)+Math.abs(P);return b/=C,L/=C,P>=0?[b,L]:[(1-Math.abs(L))*(b<0?-1:1),(1-Math.abs(b))*(L<0?-1:1)]},f=(b,L,P,C)=>{let M=h+e.length/3;for(let I=0;I<2;I++)for(let O=0;O<b;O++){let[V,X,Y]=L(O,I);e.push(y(V[0]),y(V[1]),y(V[2])),n.push(X[0]*127,X[1]*127),s.push(P),r.push(C),o.push(Y),c.push(0,0)}for(let I=0;I<b;I++){let O=(I+1)%b;l.push(M+I,M+O,M+b+O,M+I,M+b+O,M+b+I)}},u=0,a=(b,L)=>{let P=u=p+l.length;L(),i.models[b]={i:[P,p+l.length-P],f:[40,20]}},m=(b,L)=>{let P=i.models[b],[C,M]=P.i,I=p+l.length;for(let O=C;O<C+M;O++)l.push(O<p?t["m.I"][O]:l[O-p]);L(),P.i=[I,p+l.length-I]},_=b=>{let L=i.pal.indexOf(b);return L<0?i.pal.push(b)-1:L},S=(b,L,P=0,C=235)=>{let M=b[0],I=b[1],O=b[3],V=[I[0]-M[0],I[1]-M[1],I[2]-M[2]],X=[O[0]-M[0],O[1]-M[1],O[2]-M[2]];g(b,x([V[1]*X[2]-V[2]*X[1],V[2]*X[0]-V[0]*X[2],V[0]*X[1]-V[1]*X[0]]),L,P,[C,C,C,C])},T=(b,{x:L=0,y:P=0,z:C=0,f:M=1,n:I=12,k:O=0,sx:V=1,sy:X=1,col:Y}={})=>{let Q=b.map((nt,ft)=>{let W=b[Math.max(0,ft-1)],z=b[Math.min(b.length-1,ft+1)],Z=z[1]-W[1],lt=W[0]-z[0],pt=Math.hypot(Z,lt)||1;return[Z/pt,lt/pt]});if(!Y){for(let nt=0;nt<b.length-1;nt++)f(I,(ft,W)=>{let z=nt+W,Z=ft/I*6.28319;return[[L+M*V*b[z][0]*Math.cos(Z),P+M*X*b[z][0]*Math.sin(Z),C+M*b[z][1]],x([Q[z][0]*Math.cos(Z)/V,Q[z][0]*Math.sin(Z)/X,Q[z][1]+1e-4]),C+M*b[z][1]<.03?170:245]},b[nt][2],Array.isArray(O)?O[nt]:O);return}for(let nt=0;nt<b.length-1;nt++)for(let ft=0;ft<I;ft++){let W=[ft/I*6.28319,(ft+1)/I*6.28319],z=(gt,Lt)=>[L+M*V*b[Lt][0]*Math.cos(gt),P+M*X*b[Lt][0]*Math.sin(gt),C+M*b[Lt][1]],Z=(gt,Lt)=>x([Q[Lt][0]*Math.cos(gt)/V,Q[Lt][0]*Math.sin(gt)/X,Q[Lt][1]+1e-4]),lt=Y?Y(nt,(W[0]+W[1])/2):b[nt][2],pt=h+e.length/3,yt=[[W[0],nt],[W[1],nt],[W[1],nt+1],[W[0],nt+1]];for(let[gt,Lt]of yt){e.push(...z(gt,Lt).map(y));let Tt=Z(gt,Lt);n.push(Tt[0]*127,Tt[1]*127),s.push(lt),r.push(Array.isArray(O)?O[nt]:O),o.push(C+M*b[Lt][1]<.03?170:245),c.push(0,0)}l.push(pt,pt+1,pt+2,pt,pt+2,pt+3)}},E=(b,L,P,C,M,I,{n:O=10,k:V=0,cap:X=I}={})=>{let Y=(ft,W,z)=>{let Z=[0,0,0];return Z[b]=z,Z[(b+1)%3]=W*Math.cos(ft),Z[(b+2)%3]=W*Math.sin(ft),[L[0]+Z[0],L[1]+Z[1],L[2]+Z[2]]},Q=ft=>{let W=[0,0,0];return W[(b+1)%3]=Math.cos(ft),W[(b+2)%3]=Math.sin(ft),x(W)},nt=ft=>{let W=[0,0,0];return W[b]=ft,x(W)};f(O,(ft,W)=>{let z=ft/O*6.28319;return[Y(z,W?C:P,W?M:0),Q(z),225]},I,V);for(let[ft,W,z]of[[P,0,-1],[C,M,1]]){if(X<0||ft<1e-4)continue;let Z=h+e.length/3,lt=nt(z);for(let pt=0;pt<O;pt++)e.push(...Y(pt/O*6.28319,ft,W).map(y)),n.push(lt[0]*127,lt[1]*127),s.push(X),r.push(0),o.push(235),c.push(0,0);for(let pt=1;pt<O-1;pt++)z>0?l.push(Z,Z+pt,Z+pt+1):l.push(Z,Z+pt+1,Z+pt)}},v=(b,L,P,C,M=5,I=P,O=0)=>{let V=[L[0]-b[0],L[1]-b[1],L[2]-b[2]],X=Math.hypot(...V)||1;V.forEach((z,Z)=>V[Z]=z/X);let Y=Math.abs(V[2])<.9?[0,0,1]:[1,0,0],Q=(z,Z)=>[z[1]*Z[2]-z[2]*Z[1],z[2]*Z[0]-z[0]*Z[2],z[0]*Z[1]-z[1]*Z[0]],nt=Q(Y,V),ft=Math.hypot(...nt);nt.forEach((z,Z)=>nt[Z]=z/ft);let W=Q(V,nt);f(M,(z,Z)=>{let lt=z/M*6.28319,pt=Math.cos(lt),yt=Math.sin(lt),gt=[0,1,2].map(Xt=>nt[Xt]*pt+W[Xt]*yt),Lt=Z?L:b,Tt=Z?I:P;return[gt.map((Xt,ie)=>Lt[ie]+Xt*Tt),x(gt),235]},C,O)},A=b=>{let L=Math.cos(b),P=Math.sin(b),C=l[u-p]-h,M=1e9;for(let I=C;I<e.length/3;I++){let O=e[3*I],V=e[3*I+2];e[3*I]=Math.round(O*L-V*P),e[3*I+2]=Math.round(O*P+V*L),M=Math.min(M,e[3*I+2]);let X=n[2*I]/127,Y=n[2*I+1]/127,Q=1-Math.abs(X)-Math.abs(Y);Q<0&&([X,Y]=[(1-Math.abs(Y))*(X<0?-1:1),(1-Math.abs(X))*(Y<0?-1:1)]);let nt=x([X*L-Q*P,Y,X*P+Q*L]);n[2*I]=nt[0]*127,n[2*I+1]=nt[1]*127}for(let I=C;I<e.length/3;I++)e[3*I+2]-=M};function R(){let b=h+e.length/3>65535?Uint32Array:Uint16Array,L=(P,C,M)=>{let I=new C(t[P].length+M.length);I.set(t[P]),I.set(M,t[P].length),t[P]=I};L("m.P",Int16Array,e),L("m.N",Int8Array,n),L("m.C",Uint8Array,s),L("m.K",Uint8Array,r),L("m.S",Uint8Array,o),L("m.U",Int8Array,c),L("m.I",b,l)}return{P:e,N:n,C:s,K:r,S:o,U:c,I:l,v0:h,q:y,oct:x,quad:g,box:d,face:S,round:T,tube:E,rod:v,make:a,decorate:m,lean:A,hue:_,done:R}}var fi=0,Yi=1,mr=2,lo=3,ch=4,ks=5,Sa=6,lh=7,dm=8,pm=(i,t,e)=>i<t?t:i>e?e:i,mm=.023;function gm({box:i,quad:t,make:e}){e("crane",()=>{i(-.1,.1,-.1,.1,0,.08,8),i(-.045,.045,-.045,.045,.08,2.1,28),i(-.07,.07,-.07,.07,2.1,2.28,11),i(-1.35,.55,-.03,.03,2.28,2.35,28),i(.36,.56,-.07,.07,2.12,2.28,9),i(-.03,.03,-.03,.03,2.35,2.62,28),i(-1,-.985,-.008,.008,1.35,2.28,10),i(-1.06,-.92,-.05,.05,1.25,1.36,53)}),e("ring",()=>{for(let h=0;h<28;h++){let p=h/28*6.28319,y=(h+1)/28*6.28319,g=Math.cos,d=Math.sin;t([[.8*g(p),.8*d(p),0],[1*g(p),1*d(p),0],[1*g(y),1*d(y),0],[.8*g(y),.8*d(y),0]],[0,0],29,0,[255,255,255,255])}});let n=(o,c)=>e(o,()=>{let l=c.length,h=.13,p=(y,g,d)=>[c[y%l][0]*g,c[y%l][1]*g,d];for(let y=0;y<l;y++){let g=p(y,1.1,0),d=p(y+1,1.1,0),x=Math.hypot(d[0]-g[0],d[1]-g[1])||1,f=(d[1]-g[1])/x,u=(g[0]-d[0])/x,a=Math.abs(f)+Math.abs(u);t([g,d,p(y+1,1.1,h),p(y,1.1,h)],[f/a,u/a],34,0,[120,120,200,200]),t([p(y,1.1,h),p(y+1,1.1,h),p(y+1,1,h+.02),p(y,1,h+.02)],[0,0],34,0,[235,235,235,235]),t([[0,0,h+.02],p(y,1,h+.02),p(y+1,1,h+.02),[0,0,h+.02]],[0,0],0,9,[255,235,235,255])}}),s=(o,c,l,h,p,y)=>Array.from({length:y},(g,d)=>{let x=h+(p-h)*d/(y-1);return[o+l*Math.cos(x),c+l*Math.sin(x)]}),r=Math.PI;n("co0",s(0,0,1,0,2*r*23/24,24)),n("co1",[0,1,2].flatMap(o=>{let c=r/2+o*2*r/3;return s(.98*Math.cos(c),.98*Math.sin(c)-.08,.24,c-r/3,c+r/3,6)})),n("co2",[0,1,2,3].flatMap(o=>{let c=r/4+o*r/2;return s(.92*Math.cos(c),.92*Math.sin(c),.24,c-r/4,c+r/4,5)})),n("co3",[[.96,.96],...s(0,0,.96,r/2,2*r,19)]),e("dannebrog",()=>{i(-.022,.022,-.022,.022,0,2.62,0),i(-.04,.04,-.04,.04,2.62,2.7,50);let o=.03,c=1.86,l=.94,h=.71,p=.3,y=.12;for(let[g,d,x,f]of[[0,p,0,(h-y)/2],[0,p,(h+y)/2,h],[p+y,l,0,(h-y)/2],[p+y,l,(h+y)/2,h]])i(o+g,o+d,-.012,.012,c+x,c+f,27,0,0,235);i(o+p,o+p+y,-.014,.014,c,c+h,0,0,0,240),i(o,o+l,-.013,.013,c+(h-y)/2,c+(h+y)/2,0,0,0,240)})}function gf(i,t,e){let n=i.models[e];if(n.size)return n.size;let[s,r]=n.i,o=t["m.I"],c=t["m.P"],l=0,h=0;for(let p=s;p<s+r;p++){let y=o[p]*3;l=Math.max(l,c[y+2]),h=Math.max(h,Math.abs(c[y]),Math.abs(c[y+1]))}return n.size=[l/32767*8,h/32767*8]}var _a=3.05,vm=[[[.66,.3,.24],[.3,.42,.6],[.74,.57,.28],[.38,.5,.34],[.54,.38,.3]],[[.4,.42,.5],[.58,.44,.4],[.62,.58,.5],[.36,.46,.44],[.5,.36,.34]],[[.86,.42,.34],[.36,.56,.78],[.9,.8,.52],[.44,.66,.5],[.92,.92,.9],[.56,.42,.66]]];function k_(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,o=i.b[0][1]/100,c=g=>{let d=g[0]/100-r,x=g[1]/100-o;return[Math.round((d*n+x*s)/_a),Math.round((-d*s+x*n)/_a)]},l=new Map,h=(g,d)=>g*4096+d,p=(g,d,x)=>{let f=h(g,d),u=l.get(f);if(!u){let a=(g-.5)*_a,m=(d-.5)*_a;l.set(f,u={x:r+a*n-m*s,y:o+a*s+m*n,z:x,to:new Set})}return u},y=[];for(let g=0;g<t;g++){let d=i.b[g],[x,f]=c(d),u=d[2]/100,a=[p(x,f,u),p(x+1,f,u),p(x+1,f+1,u),p(x,f+1,u)];for(let m=0;m<4;m++){let _=a[(m+1)%4];e([a[m].x,a[m].y],[_.x,_.y])&&(a[m].to.add(_),_.to.add(a[m]))}y.push({z:d[3],q:a})}return{B:y,all:[...l.values()].filter(g=>g.to.size)}}function B_(i,t){if(i===t)return[i];let e=new Map([[i,null]]),n=[i];for(let r=0;r<n.length;r++){let o=n[r];if(o===t)break;for(let c of o.to)e.has(c)||(e.set(c,o),n.push(c))}if(!e.has(t))return null;let s=[];for(let r=t;r;r=e.get(r))s.push(r);return s.reverse()}var oh=[["man0","woman0","farmer","woman0","man0","girl0"],["man1","woman1","worker1","woman1","worker1","girl0"],["man2","woman2","worker1","woman2","man2","boy3"],["man3","woman3","old3","woman3","man3","boy3"]],ah=i=>i<5?0:i<10?1:i<14?2:3,ba=i=>i<10?["crew0","crew0","crew0"]:["crew1","crew2","crew1"];function xm(i,t,e,n,s=0,r=()=>!0,o=()=>!0){let c=Xi(i,t),l=k_(i,c,o),h=l.B.filter(a=>a.z>0&&a.z<4||a.z===5),p=l.B.filter(a=>a.z===4||a.z===0||a.z===1),y=[],g=vm[t.age<2?0:t.age<4?1:2],d=[...i.s.H.slice(0,t.age<3?7:3),...t.k.coal||t.k.gasst||t.k.woodst||t.k.oilst||t.k.nuclear?i.s.S.slice(0,1):[]].map(a=>[a[0]/100,a[1]/100,a[2]/100]);for(let a=0;a<c;a++){let m=i.b[a];if(m[3]===0)for(let[_,S]of Hp(i,m,t,n).entries()){if(!r(S.at[0],S.at[1]))continue;let T=Ma(s,m[5]+_,t.age);S.job==="serve"&&(T.m=oh[ah(s)][_===0?2:1]),T.k=S.scale*(/girl|boy/.test(T.m)?.63:.9),y.push({...T,at:S.at,job:S.job})}}let x=Math.round((n?46:80)*pm(.35+c/22,.4,1.5));if(!h.length||!p.length)return y;for(let a=0;a<x;a++){let m=h[Math.floor(Mt(e*97+a,11)*h.length)],_=m.q[Math.floor(Mt(e*97+a,12)*4)],S=Mt(e*97+a,13)<(t.age<2?.42:t.age<4?.18:.07)&&d.length,T=null,E=null;if(S){E=d[Math.floor(Mt(e*97+a,14)*d.length)];let I=1e9;for(let O of l.all){let V=Math.hypot(O.x-E[0],O.y-E[1]);V<I&&(I=V,T=O)}if(!T||!o([T.x,T.y],E))continue}else T=p[Math.floor(Mt(e*97+a,15)*p.length)].q[Math.floor(Mt(e*97+a,16)*4)];let v=B_(_,T);if(!v||v.length+(E?1:0)<2)continue;let A=(Mt(e*97+a,17)<.5?-1:1)*(.361+.03*Mt(e*97+a,37)),R=v.map((I,O)=>{let V=v[Math.min(v.length-1,O+1)],X=v[Math.max(0,O-1)],Y=Math.hypot(V.x-X.x,V.y-X.y)||1;return[I.x-(V.y-X.y)/Y*A,I.y+(V.x-X.x)/Y*A,I.z]});E&&R.push([E[0]+(Mt(a,18)-.5)*1.2,E[1]+(Mt(a,19)-.5)*1.2,E[2]]);let b=[0];for(let I=1;I<R.length;I++)b.push(b[I-1]+Math.hypot(R[I][0]-R[I-1][0],R[I][1]-R[I-1][1]));let L=b[b.length-1],P=S&&s<5?"farmer":oh[ah(s)][Math.floor(Mt(a,20)*6)],C=.149+.083*Mt(a,21),M=3+7*Mt(a,22);y.push({m:P,p:R,L:b,len:L,v:C,rest:M,s:0,phase:Mt(e*97+a,23)*(2*L/C+2*M),c:g[Math.floor(Mt(a,24)*g.length)],k:(/girl|boy/.test(P)?.68:.95)+.12*Mt(a,25)})}let f=Math.cos(i.a/1e3),u=Math.sin(i.a/1e3);for(let[a,{type:m}]of ih(i,t)){let _=i.b[a],S=m==="parks"?.05:m==="services"?-.39:.82,T=m==="parks"?-.87:m==="services"?-1.1:-1.19,E=ff(i),v=Math.cos(E),A=Math.sin(E);for(let R of[-1,1]){let b=S+R*.185,L=E+(R>0?Math.PI:0),P=Ma(s,e*97+a*2+R,t.age);y.push({...P,at:[_[0]/100+b*v-T*A,_[1]/100+b*A+T*v,_[2]/100+.07,L]})}}if(l.all.length)for(let a=0;a<(n?7:12);a++){let m=l.all[Math.floor(Mt(e*53+a,31)*l.all.length)],_=Mt(e*53+a,32)<.5?-1:1,S=Mt(e*53+a,38)<.5?-1:1,T=Mt(e*53+a,39)<.5,E=b=>{let L=T?S*b:_*.345,P=T?_*.345:S*b;return[m.x+L*f-P*u,m.y+L*u+P*f]},v=E(.62),A=E(1.1);if(!r(...v)||!r(...A))continue;let R=Math.atan2(A[1]-v[1],A[0]-v[0]);for(let b of[1,-1]){let L=b>0?v:A;y.push({m:oh[ah(s)][Math.floor(Mt(a*2+(b>0?1:0),33)*5)],at:[L[0],L[1],m.z+mm,R+(b>0?0:Math.PI)],phase:9*Mt(a*2+(b>0?1:0),34),c:g[Math.floor(Mt(a*2+(b>0?1:0),35)*g.length)],k:.95+.12*Mt(a,36)})}}if(c>i.core){let a=i.b.slice(i.core,c),m=(_,S,T)=>{let E=-1/0;for(let v of a){let A=_-v[0]/100,R=S-v[1]/100,b=Math.max(Math.abs(A*f+R*u),Math.abs(R*f-A*u))-_a*.5;if(b>=.3)continue;let L=v[2]/100+.05;b<=0?E=Math.max(E,L):L>T&&(E=Math.max(E,T+(L-T)*(1-b/.3)))}return E===-1/0?T:E};for(let _ of y)_.at?_.at[2]=m(_.at[0],_.at[1],_.at[2]):_.pavement=m}return y}var Ma=(i,t,e=0)=>{let n=oh[ah(i)][Math.floor(Mt(t,40)*6)],s=vm[e<2?0:e<4?1:2];return{m:n,c:s[Math.floor(Mt(t,41)*s.length)],k:(/girl|boy/.test(n)?.68:.95)+.12*Mt(t,42),phase:9*Mt(t,43)}};function vf(i,t){if(i.job){let[_,S,T,E]=i.at,v=i.job==="serve",A=Math.sin(t*.82+i.phase);return[_,S,T,E+.18*A,1,0,v||A>.64?dm:fi]}if(i.at){let[_,S,T,E]=i.at,v=i.phase||0,A=Math.sin(t*.43+v*3)>.941,R=i.act!==void 0?Math.sin(t*.59+v)>.84?fi:i.act:A?ks:fi;return[_,S,T,E+(R===fi?.17:.06)*Math.sin(t*.72+v),1,0,R]}let e=i.len/i.v,n=2*e+2*i.rest,s=(t+i.phase)%n,r,o=!1;if(s<i.rest)return null;if(s-=i.rest,s<e)r=s*i.v;else{if(s-=e,s<i.rest)return null;s-=i.rest,r=i.len-s*i.v,o=!0}let c=i.L,l=0;for(;l<c.length-2&&c[l+1]<r;)l++;let h=i.p[l],p=i.p[l+1],y=c[l+1]-c[l]||1,g=pm((r-c[l])/y,0,1),d=p[0]-h[0],x=p[1]-h[1],f=h[0]+d*g,u=h[1]+x*g,a=h[2]+(p[2]-h[2])*g+mm,m=g<.5?l:l+1;if(m>0&&m<c.length-1){let _=c[m]-c[m-1],S=c[m+1]-c[m],T=Math.min(.29,_*.49,S*.49);if(Math.abs(r-c[m])<T){let E=i.p[m],v=i.p[m-1],A=i.p[m+1],R=.5+.5*(r-c[m])/T,b=1-R,L=(E[0]-v[0])/_,P=(E[1]-v[1])/_,C=(A[0]-E[0])/S,M=(A[1]-E[1])/S;f=E[0]+T*(R*R*C-b*b*L),u=E[1]+T*(R*R*M-b*b*P),d=b*L+R*C,x=b*P+R*M}}return[f,u,i.pavement?i.pavement(f,u,a):a,Math.atan2(x,d)+(o?Math.PI:0),Math.min(1,r*3,(i.len-r)*3),o?i.len-r:r,Yi]}function xf(i,t=!1){let{idx:e,n}=i,s=new Uint8Array((n+e.length)*16);s.set(i.points);let r=new Int8Array(s.buffer),o=new Uint16Array(s.buffer),c=new Float32Array(3*n);for(let m=0;m<n;m++){let _=r[m*16+6]/127,S=r[m*16+7]/127,T=1-Math.abs(_)-Math.abs(S);if(T<0){let v=_;_=(1-Math.abs(S))*(v<0?-1:1),S=(1-Math.abs(v))*(S<0?-1:1)}let E=1/Math.hypot(_,S,T);c[3*m]=_*E,c[3*m+1]=S*E,c[3*m+2]=T*E}let l=new Map,h=new Uint32Array(e.length*4),p=((t?.046:.072)*8191/i.span)**2,y=n,g=0;function d(m,_){let S=m<_?m*n+_:_*n+m,T=l.get(S);if(T!==void 0)return T;let E=16*m,v=16*_,A=8*m,R=8*_,b=o[R]-o[A],L=o[R+1]-o[A+1],P=o[R+2]-o[A+2];if(b*b+L*L+P*P<p)return-1;let C=m*3,M=_*3,I=c[C],O=c[C+1],V=c[C+2],X=c[M],Y=c[M+1],Q=c[M+2],nt=I*X+O*Y+V*Q;if(nt<.4||nt>.99975)return-1;let ft=s[E+12],W=s[E+13],z=s[v+12],Z=s[v+13],lt=ft,pt=W,yt=s[E+14],gt=s[v+14];if(ft===W||yt===255)if(yt=255,ft===z)pt=Z;else if(ft===Z)pt=z,gt=255-gt;else if(z===Z||gt===255)pt=z,gt=0;else return-1;else if(z===Z||gt===255){if(z!==ft&&z!==W)return-1;gt=z===ft?255:0}else if(z===W&&Z===ft)gt=255-gt;else if(z!==ft||Z!==W)return-1;let Lt=y++,Tt=Lt*16,Xt=(I*b+O*L+V*P)*.125,ie=(X*b+Y*L+Q*P)*.125;for(let oe=0;oe<3;oe++){let Ke=(o[A+oe]+o[R+oe])*.5-Xt*c[C+oe]+ie*c[M+oe];o[8*Lt+oe]=Math.max(0,Math.round(Ke))}let Zt=I+X,ye=O+Y,Ee=V+Q,Ge=Math.abs(Zt)+Math.abs(ye)+Math.abs(Ee);if(Zt/=Ge,ye/=Ge,Ee<0){let oe=Zt;Zt=(1-Math.abs(ye))*(oe<0?-1:1),ye=(1-Math.abs(oe))*(ye<0?-1:1)}r[Tt+6]=Math.round(127*Zt),r[Tt+7]=Math.round(127*ye);for(let oe=8;oe<12;oe++)s[Tt+oe]=Math.round((s[E+oe]+s[v+oe])*.5);return s[Tt+12]=lt,s[Tt+13]=pt,s[Tt+14]=Math.round((yt+gt)*.5),l.set(S,Lt),Lt}function x(m,_,S){h[g++]=m,h[g++]=_,h[g++]=S}function f(m,_,S,T){x(m,T,S),x(T,_,S)}function u(m,_,S,T,E){x(T,_,E),x(m,T,S),x(T,E,S)}let a=new Map;for(let[m,_,S]of i.chunks){let T=g;for(let E=_;E<_+S;E+=3){let v=e[E],A=e[E+1],R=e[E+2],b=d(v,A),L=d(A,R),P=d(R,v);b>=0&&L>=0&&P>=0?(x(v,b,P),x(b,A,L),x(P,L,R),x(b,L,P)):b>=0&&L>=0?u(v,A,R,b,L):L>=0&&P>=0?u(A,R,v,L,P):P>=0&&b>=0?u(R,v,A,P,b):b>=0?f(v,A,R,b):L>=0?f(A,R,v,L):P>=0?f(R,v,A,P):x(v,A,R)}a.set(_,[T,g-T])}return{points:s.slice(0,16*y),idx:h.slice(0,g),ranges:a,n:y}}var hh=6.2;function ym(i,{mesh:t,own:e,small:n,cast:s}){i=tp(i);let r=xf(i,!0),o=r.n,c=r.points,l=new Uint8Array(c.length),h=i.bones.map(S=>({uarmR:[1,1,0],farmR:[1,1,1],handR:[1,1,1],uarmL:[2,1,0],farmL:[2,1,1],handL:[2,1,1],thighR:[3,1,0],shinR:[3,1,1],footR:[3,1,1],thighL:[4,1,0],shinL:[4,1,1],footL:[4,1,1]})[S]||[0,0,0]);l.set(c);for(let S=0;S<o;S++){let T=S*16,E=c[T+14]/255,v=[0,0,0,0,0],A=[0,0,0,0,0],R=0;for(let[L,P]of[[c[T+12],E],[c[T+13],1-E]]){let[C,,M]=h[L];v[C]+=P,A[C]+=M*P,L>0&&L<9&&(R+=P)}let b=0;for(let L=1;L<5;L++)v[L]>(b?v[b]:0)&&(b=L);l[T+12]=b,l[T+13]=255*(b>2?Math.abs(v[3]-v[4]):v[b]),l[T+14]=255*A[b],l[T+15]=255*R}for(let S=0;S<c.length;S+=16)c[S+12]===i.ib.head&&(l[S+12]=5);let p=new zi(new Uint16Array(l.buffer),8),y=new zi(l,16),g=new mi(p,3,0,!0),d=new zi(new Int8Array(l.buffer),16),x=new mi(d,2,6,!0),f=new mi(y,4,8,!0),u=new mi(y,4,12,!1),a=new ge(i.lo[0],i.lo[1],i.lo[2],i.span*65535/8191),m={},_=n?90:150;for(let[S,T,E]of i.chunks){let v=new Gi,A=i.joints[S],R=I=>{let O=new Is(new Float32Array(_*4),4);return O.setUsage(so),v.setAttribute(I,O),O},b=(I,O)=>[(A[I+"R"][1]+A[I+"L"][1])/2,(A[I+"R"][2]+A[I+"L"][2])/2],[L,P]=r.ranges.get(T),C=new(r.n>65535?Uint32Array:Uint16Array)(E+P);C.set(i.idx.subarray(T,T+E)),C.set(r.idx.subarray(L,L+P),E),v.setIndex(new be(C,1)),v.setAttribute("position",g),v.setAttribute("aO",x),v.setAttribute("aC",f),v.setAttribute("aB",u);let M={c:0,g:v,P:R("iP"),R:R("iR"),A:R("iA")};M.m=t(v,e(Zl,rf,{uL:{value:a},uJ:{value:new ge(...b("S"),...b("E"))},uK:{value:new ge(...b("H"),...b("K"))},uChild:{value:/girl|boy/.test(S)?1:0}}),1),v.instanceCount=0,M.m.visible=!1,m[S]=M,s&&(M.shadow=s(v,M.m.material)),M.m.onBeforeRender=(I,O,V)=>{let X=M.P.array,Y=V.position,Q=I.domElement.height*V.projectionMatrix.elements[5]*hh/(n?104:80),nt=!1;for(let ft=0;ft<4*M.c;ft+=4)if((Y.x-X[ft])**2+(Y.y-X[ft+1])**2+(Y.z-X[ft+2])**2<(X[ft+3]*Q)**2){nt=!0;break}v.setDrawRange(nt?E:0,nt?P:E)}}return{has:S=>!!m[S],kinds:Object.keys(m),clear(){for(let S in m)m[S].c=0},add(S,T,E,v,A,R,b=0,L=0,P=[.6,.6,.6],C=13){let M=m[S];if(!M||M.c>=_)return;let I=4*M.c++;M.P.array.set([T,E,v,A/hh],I),M.R.array.set([Math.cos(R),Math.sin(R),L%6283.1853,b],I),M.A.array.set([P[0],P[1],P[2],C],I)},flush(){for(let S in m){let T=m[S];if(T.g.instanceCount=T.c,T.m.visible=T.c>0,T.shadow&&(T.shadow.visible=T.m.visible),T.c)for(let E of[T.P,T.R,T.A])E.clearUpdateRanges(),E.addUpdateRange(0,T.c*4),E.needsUpdate=!0}}}}function _m(i,{mesh:t,own:e,scene:n}){let s=i.H,r=s.map3d||(s.map3d=(()=>{let p=xf(s),y=new sn,g=p.points,d=new zi(new Uint16Array(g.buffer,g.byteOffset,g.length/2),8),x=new zi(g,16),f=new zi(new Int8Array(g.buffer,g.byteOffset,g.length),16),u=new Uint32Array(s.idx.length+p.idx.length);return u.set(s.idx),u.set(p.idx,s.idx.length),y.userData.ranges=p.ranges,y.setAttribute("position",new mi(d,3,0,!0)),y.setAttribute("aO",new mi(f,2,6,!0)),y.setAttribute("aC",new mi(x,4,8,!0)),y.setAttribute("aB",new mi(x,4,12,!1)),y.setIndex(new be(u,1)),y})()),o=new Float32Array(252),c={uL:{value:new ge(s.lo[0],s.lo[1],s.lo[2],s.span*65535/8191)},uB:{value:o},uAt:{value:new ge},uTo:{value:new ge}},l=e(sp,rp,c),h=[0,1,2,3,4].map(()=>{let p=t(r,l,1);return p.visible=!1,p});return{P:i,show(p,y,g,d,x,f,u){i.matrices(u).forEach((m,_)=>o.set(m,_*12)),c.uAt.value.set(p,y,g,d/hh),c.uTo.value.set(Math.cos(x),Math.sin(x),f,0);let a=i.parts();h.forEach((m,_)=>{m.visible=!!a[_],a[_]&&(m.range=a[_])})},ready(){h.forEach(p=>p.onBeforeRender=(y,g,d)=>{let[x,f]=p.range,u=d.position,a=c.uAt.value;if(y.domElement.height*d.projectionMatrix.elements[5]*a.w*hh>220*Math.hypot(u.x-a.x,u.y-a.y,u.z-a.z)){let[_,S]=r.userData.ranges.get(x);r.setDrawRange(s.idx.length+_,S)}else r.setDrawRange(x,f)})},hide(){h.forEach(p=>p.visible=!1)},gone(){h.forEach(p=>n.remove(p)),l.dispose()}}}var wa=Math.PI/180,ho=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Aa=i=>1-ho(1.05,6.6,i),gr=i=>i<6.6?26*(1-Aa(i)):i<45?26+7*ho(22,45,i):33+20*ho(45,330,i),Mm=(i,t)=>({near:Math.max(.014,i*(.014+.046*ho(1.5,9,i))),fov:27+(t?38:29)*Aa(i)});function Ta({az:i,el:t,d:e}){let n=e*Math.cos(t*wa);return[-Math.sin(i*wa)*n,-Math.cos(i*wa)*n]}function yf(i,t,e){let n=Aa(i.d),s=Ta(i);i.az+=t,i.el=Math.max(22-89*n,Math.min(74,i.el+e));let r=Ta(i);i.x+=(s[0]-r[0])*n,i.y+=(s[1]-r[1])*n}function Sm(i,t,e,n){let s=i.az*wa,r=Math.sin(s),o=Math.cos(s),c=Math.max(.56,i.d)*1.44/Math.max(1,n);i.x+=c*(-t*o+e*r),i.y+=c*(t*r+e*o)}function bm(i,t,e,n,s,r){let o={az:n,el:s,d:.88},[c,l]=Ta(o);return{...o,x:i-c,y:t-l,deck:{x:i,y:t,z:e,eye:r}}}function rs(i,t,e,n,s,r=.207){let o=Math.cos(i.a),c=Math.sin(i.a);return bm(i.x+o*t-c*e,i.y+c*t+o*e,i.z,n-i.a/wa,s,r)}function wm(i,t=i.b.length){let e=i.a/1e3,n=Math.cos(e),s=Math.sin(e),[r,o]=i.b[0],c=new Map,l=[],h=i.core||i.b.length;i.b.slice(0,t).forEach(([g,d,x,,f],u)=>{if(f!==15)return;let a=Math.round(((g-r)*n+(d-o)*s)/305),m=Math.round(((d-o)*n-(g-r)*s)/305);l.push({i:a,j:m,X:g,Y:d,Z:x}),c.set(a+","+m,u<h?1:-1)});let p=-1/0,y;for(let{i:g,j:d,X:x,Y:f,Z:u}of l)for(let a=0;a<4;a++){let m=[1,0,-1,0][a],_=[0,1,0,-1][a],S=-Math.hypot(g,d)*.56-(g===0&&d===0?2:0);for(let T=0;T<4;T++)for(let E of[0,1]){let v=c.get(g+m*E-_*T+","+(d+_*E+m*T));v&&(S+=(4-T)*(T>2?1:v))}S>p&&(p=S,y=rs({x:x/100,y:f/100,z:u/100,a:e+a*Math.PI/2},1.282,-.67,5,-5))}return y||rs({x:r/100,y:o/100,z:i.b[0][2]/100,a:e},1.24,-.92,4,-5)}function Tm(i,t,e,n){if(t.kind==="harbour"){let[s,r,o]=i.kai.p;return rs({x:s/100,y:r/100,z:o/100,a:i.kai.a/1e3},-.92,.108,100,-4,.307)}if(!e)return bm(t.x,t.y-.91,t.z-.36,0,-3,.215);if(t.kind==="market")return rs(e,-.328,-.712,24,3);if(t.kind==="sea"&&t.state==="building")return rs(e,-1.04,-8.44,7,-16,.87);if(t.kind==="sea")return rs(e,-1.69,-4.06,22,-18,.54);if(t.state==="building")return rs(e,-.7,-2.9,18,-9,.29);if(n){let[,s,r]=n,o=r*e.s;return rs(e,-.72*o,-s*e.s-2.04*o,23,1,.09+.4*o)}return rs(e,-.65,-Math.max(1.86,e.s*1.9),17,-10)}function Am(i,t,e,n,s,r,o=.05){let c=Math.cos(n),l=Math.sin(n),h=i[0]-t,p=i[1]-e,y=h*c+p*l,g=p*c-h*l;if(Math.abs(g)>=s+o||Math.abs(y)>=r+1.1)return null;let d=g<.02?1:-1,x=d*(s+o)+g,f=a=>x*(1-ho(r+.1,r+1.1,Math.abs(a))),u=f(y);return[t-l*u,e+c*u,n+Math.atan2(f(y-.04)-u,.04)]}function Em(i,t,e,n){if(!e)return n(i,t)+.212;let s=ho(.4,2.4,Math.hypot(i-e.x,t-e.y)),r=e.z+e.eye;return s?r+(n(i,t)+.212-r)*s:r}var Cm=[1,1,1],Rm=24,rn=26,vr=27,xn=28,Ki=33,Bs=34,uh=17,fh=10,zs=53,Pm=50,Im=20,_f=39,Nm={house1:[.42,.29,.32,5,1],house2:[.44,.3,.56,5,2],cottage1:[.52,.25,.25,6,1],smithy:[.36,.28,.3,4,1],villa:[.36,.2,.25,4,1,-.06],villa2:[.275,.22,.26,3,1,-.175],ecohouse:[.42,.26,.52,5,2],funkis:[.55,.27,1.06,6,4],tower1:[.36,.36,2.7,5,11],slab:[1.12,.24,2,14,8],eco:[.54,.32,1.3,7,5],office:[.46,.4,2.1,8,8]},Dm={factory:[-.8,1.15,-.72,.5],hall:[-1.05,1.05,-.6,.52],hallpv:[-1.05,1.05,-.6,.5],workshop:[-.5,.5,-.32,.42],coal:[-1.35,-.2,-.42,1.65],gasst:[-.81,.05,-.4,.62],electro:[-1.2,.25,-.5,.56],efuel:[-1.2,-.05,-.42,.34],ammonia:[-1.15,-.1,-.45,.44]},z_=["row2","row3","block","corner","church","church2","market","towersea","tower","battery","solar"],V_=new Set([...Object.keys(Nm),...Object.keys(Dm),...z_]);function Lm(i,t,e){let n=e?369:523,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=e?.36:.34,o=e?.122:.163,c=e?.19:.17,l=(p,y,g)=>[p[0]+y[0]*g,p[1]+y[1]*g,p[2]+y[2]*g],h=(p,y,g)=>i(p,y,g,40,4,g*.42,vr);h([0,0,.108],[.008,0,r+c*.72],.018);for(let p=0;p<41;p++){let y=1.84*(p+.5)/41-.85,g=2.39996*p+.29*s(),d=Math.sqrt(1-y*y)*o*(.94+.23*s()),x=[0,0,.15+(y+1)*.119],f=Math.cos(g),u=Math.sin(g),a=[.71*d*f,.71*d*u,r+c*y*.82];h(x,a,.005+.003*s());for(let m=-1;m<=1;m++){let _=g+m*.29+(s()-.5)*.24,S=d*Math.cos(_)-a[0],T=d*Math.sin(_)-a[1],E=r+c*y-a[2]+.064*(s()-.5),v=[S,T,E];h(a,l(a,v,1),.0025);for(let A=0;A<8;A++){let R=_+(A%2?1:-1)*(.36+1.23*s()),b=Math.cos(R),L=Math.sin(R),P=.023+s()*.022,C=P*(.18+.1*s()),M=.85*s()-.5+y*.18,I=s()*1.34-.67,O=l(a,v,(A+s())/8),V=[b,L,M],X=l(O,V,P),Y=l(O,V,P*.26),Q=l(O,V,P*.61),nt=[-L,b,I],ft=s()<.61?37:s()<.77?38:36,W=Math.round(162+s()*58+y*18);Y[2]-=.0014,Q[2]-=.0023,t([O,l(Y,nt,-C),l(Q,nt,-C*.88),X],ft,15,W),t([O,X,l(Q,nt,C*.91),l(Y,nt,C)],ft,15,W+14)}}}}function Fm({make:i,face:t,rod:e,tube:n,box:s,round:r}){let o=(d,x,f,u=uh)=>e(d,x,f,u,6,f,rn);function c(d,x,f,u,a=Ki){let m=Math.sign(x),_=d-u,S=d+u,T=x+m*.019,E=f-.011;t([[_,T,E],[S,T,E],[S,T,f],[_,T,f]],a,xn,198),t([[_,T,f],[S,T,f],[S,x,f],[_,x,f]],a,xn)}function l(d,x,f,u,a,m,_=0){let S=(x-d)/a,T=u/m;for(let E=0;E<a;E++)for(let v=_;v<m;v++)c(d+S*(E+.5),f,(v+.18)*T,S*.35)}function h(d,x,f,u=.078,a=.232){s(d-u-.032,d+u+.032,x-.094,x+.008,.006,.041,zs,xn),s(d-u-.012,d+u+.012,x-.025,x+.005,.04,a+.011,Ki,xn),s(d-u,d+u,x-.03,x-.024,.04,a,f,vr);for(let m of[-1,1]){let _=d+m*u*.49;s(_-u*.364,_+u*.364,x-.035,x-.029,a*.55,a*.94,32,Rm),s(_-u*.355,_+u*.355,x-.034,x-.029,.056,a*.48,f,vr)}o([d+u*.74,x-.043,.109],[d+u*.74,x-.043,.141],.005,Pm),o([d+u*.74,x-.043,.116],[d+u*.74,x-.022,.116],.005,Pm)}function p(d,x,f){let u=x-.014;o([d,u,.07],[d,u,f-.052],.01),o([d,u,.07],[d,u-.038,.047],.009),o([d,u,f-.052],[d,u-.028,f-.018],.01);for(let a=.14;a<f-.06;a+=.42)n(2,[d,u,a],.013,.013,.012,Bs,{n:6,cap:-1,k:rn})}function y(d,x,f,u,a){let m=d-u,_=d+u,S=x-(a?.166:.116);s(m,_,S,x+.004,f-.021,f,a?9:Ki,xn);for(let T of[m,_])o([T,x,f+.092],[T,S,f+.092],.005,Bs),o([T,S,f],[T,S,f+.092],.005,Bs);if(o([m,S,f+.09],[_,S,f+.09],.006,a?12:Bs),a)t([[m,S,f],[_,S,f],[_,S,f+.085],[m,S,f+.085]],25,Rm);else for(let T=1;T<9;T++){let E=m+(_-m)*T/9;e([E,S,f],[E,S,f+.09],.0035,Bs,4)}}function g(d,x,f,u=0,a=16){e([d,u,f],[x,u,f],.018,a,8,.018,10)}for(let[d,[x,f,u,a,m,_=0]]of Object.entries(Nm))i("arch"+d,()=>{let S=m<3,T=_-x,E=_+x,v=["house1","house2","smithy"].includes(d);if(v||d==="cottage1"){l(T,E,-f,u,a,m),l(T,E,f,u,a,m);let R={house1:.765,house2:.985,cottage1:.685,smithy:.625}[d];if(d!=="cottage1")g(T-.05,E+.05,R);else for(let b=0;b<=6;b++){let L=T+b*2*x/6;s(L-.009,L+.009,-f-.009,-f+.005,.024,.17,46,vr),b>0&&b<6&&o([L,-.079,R-.067],[L,.079,R-.067],.012,46)}}let A=d==="tower1"?-.42:d==="slab"?-.31:-f;if(d!=="office"&&d!=="smithy"){let R=d==="cottage1"?.075:d==="eco"?-.185:d==="funkis"?-.055:_;A<-f&&s(R-.106,R+.106,A,-f,.014,.249,12,rn),h(R,Math.min(A,d==="house1"?-.313:A),d==="house1"||d==="villa"?_f:v?6:32,S?.064:.093,S?.206:.237)}if(S){if(d==="house2")for(let R of[T+.024,E-.024])p(R,-f,u-.06);if(d!=="cottage1"){let R={house1:[.18,.08,.82],house2:[-.22,.06,1.04],smithy:[.2,.1,.756],villa:[-.12,.05,.492]}[d];if(R){let[b,L,P]=R;s(b-.068,b+.068,L-.068,L+.068,P-.023,P+.006,zs,xn);for(let C of[-.03,.03])n(2,[b+C,L,P],.022,.026,.043,6,{n:8,cap:Bs,k:30})}}return}for(let R of[T,E])s(R-.016,R+.016,-f-.003,f+.003,.017,u,12,rn);s(T-.023,E+.023,-f-.027,f+.027,u-.011,u+.013,fh,rn);for(let R=1;R<m;R++){let b=u*R/m;s(T,E,f-.004,f+.021,b-.014,b+.017,12,rn),d==="office"?s(T,E,-f-.024,-f+.003,b-.011,b+.011,23,rn):(d==="slab"||d==="tower1"||d==="funkis"||d==="eco")&&y(d==="tower1"||d==="slab"?0:d==="eco"?-.22:.28,-f,b,d==="tower1"?.222:d==="slab"?.31:.177,!0)}if(d==="office"){for(let R of[T,E])for(let b=1;b<7;b++){let L=f*(2*b/7-1);s(R-.013,R+.013,L-.006,L+.006,.021,u,12,rn)}for(let R of[-.203,-.119])o([R,-.58,.121],[R,-.58,.218],.006,12);s(-.49,.18,-.591,-.545,.025,.048,zs,xn)}});for(let[d,x,f]of[["row2",-.33,[[-.61,.04,.6,4,2],[.04,.61,.74,3,3]]],["row3",-.35,[[-.61,-.2,1.07,3,4],[-.2,.23,.815,3,3],[.23,.61,1.07,3,4]]],["block",-1.1,[[-1.18,1.18,1.24,12,5]]]])i("arch"+d,()=>{let u=d==="block";for(let[a,m,_,S,T]of f)if(l(a,m,x,_,S,T,u?0:1),l(a,m,-x,_,S,T),p(a+.017,x,_-.05),s(a,m,x-.022,x+.005,_-.075,_-.048,Ki,xn),u)for(let E of[-.87,.87])g(-.99,.99,_+.345,E);else g(a,m,_+(d==="row3"?.405:.385));if(u){for(let a of[-.79,0,.79])h(a,x,_f,.096,.222),y(a,x,.27,.15,!1),y(a,x,.766,.15,!1);for(let a of[-1.18,1.18])for(let m=1;m<=5;m++){let _=1.24*m/5-.058;s(a-.019,a+.019,-1.1,1.1,_,_+.016,m===5?Ki:zs,xn)}}else{h(.014,x-.014,_f,.073,.262);for(let a of[-.35,.35])y(a,x,.313,.144,!1)}});i("archcorner",()=>{l(-.58,.58,.52,1.3,6,5),l(.02,.58,-.2,1.3,3,5);for(let d=1;d<5;d++)y(.305,-.2,d*.26,.159,!1);h(-.102,-.54,32),p(.558,-.2,1.24);for(let d of[.264,1.29,1.438])n(2,[-.44,-.44,d],.211,.215,.025,Ki,{n:10,k:xn,cap:-1})});for(let d of["church","church2"])i("arch"+d,()=>{let x=d==="church2",f=x?.39:.32,u=x?.634:.52,a=x?-.549:-.45,m=x?1.159:.95;for(let _ of[-1,1]){let S=_*f;s(a,m,S-.041,S+.041,.02,.092,zs,xn);for(let T=0;T<=5;T++){let E=a+(m-a)*T/5;if(s(E-.036,E+.036,S-.056,S+.056,.072,u*.72,x?6:Ki,x?30:xn),s(E-.045,E+.045,S-.065,S+.065,u*.72,u*.72+.027,zs,xn),s(E-.03,E+.03,S-.031,S+.031,u*.72,u-.05,x?5:Ki,x?30:xn),T===0||T===5)continue;let v=E-(m-a)/10;s(v-.073,v+.073,S-.025,S+.025,u*.12,u*.164,zs,xn)}o([a,S*1.16,u-.091],[m,S*1.16,u-.091],.016)}});i("archmarket",()=>{for(let[d,x,f]of[[-.76,-.07,0],[-.76,.18,0],[-.76,.18,.181],[.776,.185,0]]){s(d-.128,d+.128,x-.104,x+.104,f+.014,f+.054,Im,vr);for(let u of[-1,1]){let a=d+u*.128,m=x+u*.105;s(a-.011,a+.011,x-.115,x+.115,f+.031,f+.189,Im,vr);for(let _=0;_<2;_++)s(d-.133,d+.133,m-.011,m+.011,f+.066+_*.069,f+.117+_*.069,21,vr)}for(let u of[-1,0,1])for(let a of[-1,1]){let m=d<0?37:a===1?27:29;r([[.037,.169,m],[.038,.197,m],[.018,.224,m],[.003,.225,m]],{x:d+u*.073,y:x+.045*a,z:f,n:7})}}for(let d of[-.416,-.16,.093])e([d,-.031,.252],[d,-.031,.402],.006,46),s(d-.064,d+.064,-.037,-.025,.333,.404,34),s(d-.043,d+.043,-.04,-.037,.373,.379,Ki),s(d-.018,d+.018,-.04,-.037,.355,.361,Ki)}),i("archkerb",()=>{for(let d of[!1,!0]){let x=(f,u,a,m,_,S,T,E)=>d?s(a,m,f,u,_,S,T,E):s(f,u,a,m,_,S,T,E);for(let f=0;f<7;f++){let u=f*.142;x(-u-.14,-u,-1.244,-1.195,.017,.049,f%2?53:9,xn)}x(-1.156,-.996,-1.244,-1.195,.017,.031,53,xn),x(-1.217,-1.158,-1.244,-1.195,.017,.049,53,xn),x(-.912,-.764,-1.308,-1.245,.021,.029,Bs,rn);for(let f=0;f<7;f++){let u=-.907+.021*f;x(u,u+.01,-1.309,-1.247,.029,.033,42,rn)}}s(-1.243,-1.217,-1.243,-1.217,.017,.048,9,xn)});for(let[d,[x,f,u,a]]of Object.entries(Dm))i("arch"+d,()=>{let m=f-x,_=(f+x)/2,S={hall:32,hallpv:32,coal:uh,gasst:12}[d]||10;for(let A of[x+.023,f-.023])p(A,u,a);s(x-.025,f+.025,u-.032,u+.012,a-.036,a-.004,S,rn);let T=_+m*.222,E=Math.min(a-.067,.373),v=Math.min(.181,m*.17);s(T-v,T+v,u-.029,u,.023,E,S,rn);for(let A=1;A<8;A++){let R=.023+(E-.023)*A/8;s(T-v,T+v,u-.036,u-.029,R,R+.006,23,rn)}for(let A of[-1,1]){let R=T+A*v;s(R-.012,R+.012,u-.041,u+.005,.009,E,fh,rn),s(T+A*v*.5-.036,T+A*v*.5+.036,u-.038,u-.022,.095,.105,Bs,rn)}if(s(T-v-.014,T+v+.014,u-.067,u+.009,E,E+.021,fh,rn),s(T-.074,T+.074,u-.055,u-.022,E-.014,E,47,13),a>.49)for(let A=0;A<6;A++){let R=x+m*.13+.034*A;s(R,R+.015,u-.026,u+.004,.2,a-.112,23,rn)}});i("archsolar",()=>{for(let d=0;d<5;d++){let x=-.86+d*.42;o([-1.2,x,.06],[1.2,x,.06],.006,11),o([-1.2,x+.27,.22],[1.2,x+.27,.22],.006,11),o([-1.2,x+.2,.169],[1.2,x+.2,.169],.009,10);for(let f=0;f<=10;f++){let u=-1.2+f*.24;e([u,x,.06],[u,x+.27,.22],.004,11,4,.004,rn)}for(let f of[-1,-.33,.33,1])o([f,x+.2,.022],[f,x+.046,.079],.009),s(f-.039,f+.039,x+.168,x+.232,.001,.025,zs,xn)}for(let d=0;d<4;d++)s(1.23,1.35,-.112,-.1,.049+d*.022,.06+d*.022,uh,rn)}),i("archbattery",()=>{for(let d of[-.42,.08])for(let x of[-.6,-.18,.24,.66]){for(let f of[-.142,.142])s(x+f-.008,x+f+.008,d-.018,d+.01,.015,.234,fh,rn);for(let f=0;f<4;f++)s(x-.112,x+.112,d-.025,d+.005,.056+f*.026,.067+f*.026,17,rn)}});for(let d of["tower","towersea"])i("arch"+d,()=>{let x=d==="towersea",f=x?.56:.05;for(let u of[f+.36,f+1.24,f+2.18]){let a=(x?.101:.091)-(u-f)*.0145;n(2,[0,0,u],a,a,.013,12,{k:rn,n:14,cap:-1})}if(x){let u=(a,m)=>[.187*Math.cos(a*Math.PI/6),.187*Math.sin(a*Math.PI/6),m];for(let a=0;a<12;a++){if(a!==9)for(let m of[.614,.668])o(u(a,m),u(a+1,m),.004,28);o(u(a,.54),u(a,.67),.005,28)}for(let a of[-.016,.098])o([a,-.18,.007],[a,-.18,.662],.01,28);for(let a=1;a<8;a++)o([-.016,-.18,a*.071],[.098,-.18,a*.071],.006,28)}s(-.032,.032,.073,.1,f,f+.174,12,rn),s(-.025,.025,.099,.102,f+.008,f+.163,uh,rn)});i("archtree1",()=>Lm(e,t,!1)),i("archtree2",()=>Lm(e,t,!0))}function Um(){let i=[],t=[],e=[],n=[];function s(o,c){i.length=t.length=e.length=0;for(let l of o.values())l.t0>=1e8||l.t1>0||l.s<=0||(V_.has(l.m)&&i.push({p:l,m:"arch"+l.m,d:0}),(l.m==="tree1"||l.m==="tree2")&&e.push({p:l,m:"arch"+l.m,d:0}));for(let l of c.values())l.age>=2&&t.push({p:l,m:"archkerb",d:0})}function r({cur:o,T:c,small:l,high:h,emit:p}){if(!(o.d>35))for(let y of[i,t,e]){let g=y===e;if(g&&o.d>19)continue;let d=g?h?l?5:10:3:h?l?16:36:10,x=g?Math.min(8,4+o.d*.9):Math.min(11,5+.42*o.d);n.length=0;for(let f of y){let u=f.p;if(c<u.t0+.8)continue;let a=u.x-o.x,m=u.y-o.y;Math.abs(a)>x||Math.abs(m)>x||(f.d=a*a+m*m,f.d<=x*x&&n.push(f))}n.sort((f,u)=>f.d-u.d);for(let f=0;f<Math.min(d,n.length);f++){let{p:u,m:a}=n[f],m=g?u.a+u.seed*2*Math.PI:u.a;p(a,u.x,u.y,u.z,y===t?1:u.s,m,-9,0,u.A||Cm,u.B||Cm,u.t,u.seed)}}}return{set:s,draw:r}}var os=3.05,xi=.145,yi=.37,$i=os-2*yi,Mf=(i,t,e)=>i<t?t:i>e?e:i,G_={cart:[2.5,1.12,.46],oldcar:[2.9,.62,1.02],car:[2.8,.64,1.08],lorry:[2.55,1.04,.98],bus:[2.7,1.12,.98],bike:[1,.36,.8],bikeb:[1,.36,.78],boxbike:[1,.5,.74]};function Om(i){let{make:t,box:e,round:n,tube:s,rod:r,hue:o}=i;Xp(i),$p(i);let c=34,l=46,h=32,p=47,y=11,g=3,d=27,x=o("#2b2d31"),f=o("#f3ead6"),u=o("#c79a5b"),a=o("#5fd08a"),m=(E,v,A,R,b,L=y)=>{s(1,[E,v-b,A],R,R,2*b,x,{n:12,k:25});let P=v<0?-1:1;s(1,[E,v+P*b-(P<0?.003:0),A],R*.58,R*.58,.003,L,{n:8,k:26})},_=(E,v,A,R)=>{let L=(P,C,M)=>[E+C*Math.cos(P),v+M,A+C*Math.sin(P)];for(let P=0;P<14;P++){let C=P/14*6.28319,M=(P+1)/14*6.28319;r(L(C,R,0),L(M,R,0),.016,x,4,.016,25)}for(let P=0;P<3;P++){let C=P*1.0472+.3;r(L(C,R,0),L(C+3.14159,R,0),.005,y,3,.005,26)}r([E,v-.022,A],[E,v+.022,A],.018,y,5,.018,26)},S=(E,v)=>{r([E,-.105,v],[E,.105,v],.011,y,4);for(let A of[-1,1])r([E-.002,A*.105,v],[E-.045,A*.115,v-.004],.014,x,4)},T=E=>()=>{let v=(A,R,b=.014)=>r(A,R,b,0,5,b,9);_(-.225,0,.15,.15),_(.235,0,.15,.15),v([-.225,.014,.15],[-.03,.014,.14]),v([-.03,0,.14],[-.092,0,.345]),v([-.03,0,.14],[.15,0,.33]),v([-.085,0,.32],[.148,0,.345]),v([-.225,0,.15],[-.088,0,.33],.01),v([.143,0,.405],[.235,0,.15],.015),r([.143,0,.4],[.128,0,.455],.011,y,4),S(.122,.458),e(-.15,-.03,-.034,.034,.345,.372,l,0,.008),e(-.33,-.13,-.03,.03,.312,.322,c),s(1,[-.03,-.028,.14],.036,.036,.056,c,{n:8}),E&&(e(.205,.335,-.07,.07,.325,.425,u,27,-.012),e(.211,.329,-.064,.064,.4255,.4265,l))};t("bike",T(!1)),t("bikeb",T(!0)),t("boxbike",()=>{let E=(v,A,R=.014)=>r(v,A,R,0,5,R,9);_(-.3,0,.15,.15);for(let v of[-1,1])_(.3,v*.205,.13,.13);E([-.3,.014,.15],[-.11,.014,.14]),E([-.11,0,.14],[-.165,0,.345]),E([-.11,0,.14],[.08,0,.23]),E([-.3,0,.15],[-.16,0,.33],.01),r([.08,0,.23],[.045,0,.44],.013,y,4),S(.04,.446),e(-.225,-.105,-.034,.034,.345,.372,l,0,.008),s(1,[-.11,-.028,.14],.036,.036,.056,c,{n:8}),e(.095,.505,-.165,.165,.105,.3,0,9,-.018),e(.112,.488,-.15,.15,.3005,.3015,l),r([.3,-.185,.13],[.3,.185,.13],.012,c,4)}),t("oldcar",()=>{e(-.1,.096,-.032,.032,.024,.036,c),e(-.104,.026,-.039,.039,.034,.07,0,9,.002),e(.026,.09,-.024,.024,.034,.064,0,9,.004),e(.089,.094,-.021,.021,.03,.062,y,0,.002),e(-.094,.02,-.036,.036,.07,.098,h,24,.003);for(let E of[-.094,-.038,.016])for(let v of[-1,1])e(E,E+.006,v<0?-.0385:.034,v<0?-.034:.0385,.07,.098,0,9);e(-.101,.028,-.04,.04,.098,.107,l,0,.006);for(let E of[-1,1]){let v=E<0?-.054:.034,A=E<0?-.034:.054;for(let R of[.06,-.066])e(R-.034,R+.034,v,A,.046,.055,0,9,.004),m(R,E*.045,.025,.025,.006,f);e(-.04,.034,v,A,.026,.031,c),s(0,[.078,E*.031,.06],.0085,.01,.014,y,{n:8,cap:p})}s(0,[-.112,0,.056],.021,.021,.008,x,{n:12}),s(0,[-.114,0,.056],.012,.012,.003,f,{n:8})}),t("bus",()=>{e(-.205,.205,-.052,.052,.026,.072,0,9,.002),e(-.202,.202,-.05,.05,.072,.108,h,24);for(let E of[-.202,-.137,-.072,-.007,.058,.123,.194])e(E,E+.008,-.0515,.0515,.072,.108,f);e(-.205,.205,-.052,.052,.106,.123,f,0,.007),e(-.206,.206,-.0528,.0528,.068,.0725,f),e(.2045,.2065,-.03,.03,.109,.118,p,0,.001);for(let E of[-1,1]){e(.2045,.207,E*.036-.008,E*.036+.008,.036,.046,p,13),e(-.207,-.2045,E*.036-.008,E*.036+.008,.036,.046,d,31);for(let v of[.128,-.118])m(v,E*.046,.026,.026,.008)}}),t("puff",()=>{let E=[];for(let v=0;v<=6;v++){let A=(v/6-.5)*3.14159;E.push([Math.cos(A),Math.sin(A),0])}n(E,{n:8,k:9})}),t("charger",()=>{e(-.03,.03,-.022,.022,0,.3,f,0,.003),e(.0295,.032,-.014,.014,.205,.265,a),e(-.034,.034,-.026,.026,.3,.314,c),r([.028,0,.15],[.07,.012,.055],.008,c,4),r([.07,.012,.055],[.03,.03,.12],.008,c,4)})}function km(i,t,e){let n=Math.cos(i.a/1e3),s=Math.sin(i.a/1e3),r=i.b[0][0]/100,o=i.b[0][1]/100,c=new Map,l=[],h=(p,y,g)=>{let d=p*4096+y,x=c.get(d);if(!x){let f=(p-.5)*os,u=(y-.5)*os;c.set(d,x={x:r+f*n-u*s,y:o+f*s+u*n,z:g,out:[],by:null})}return x};for(let p=0;p<t;p++){let y=i.b[p];if(y[4]!==15)continue;let g=y[0]/100-r,d=y[1]/100-o,x=Math.round((g*n+d*s)/os),f=Math.round((-g*s+d*n)/os),u=y[2]/100,a=[h(x,f+1,u),h(x+1,f+1,u),h(x+1,f,u),h(x,f,u)],m=a.map((_,S)=>{let T=a[(S+1)%4],E=[(T.x-_.x)/os,(T.y-_.y)/os];return{A:_,B:T,d:E,r:[E[1],-E[0]],z:u,on:[]}});if(m.every(_=>[.1,.5,.9].every(S=>e(_.A.x+_.d[0]*S*os+_.r[0]*.2,_.A.y+_.d[1]*S*os+_.r[1]*.2))))for(let _ of m)_.A.out.push(_),l.push(_)}return l}function H_(i,t){let e=i.d[0]*t.d[0]+i.d[1]*t.d[1],n=i.r[0]*t.d[0]+i.r[1]*t.d[1];return e>.5?[2*yi,2*yi]:e<-.5?[3.14159*xi,4*xi]:n>0?[1.5708*(yi-xi),1.657*(yi-xi)]:[1.5708*(yi+xi),1.657*(yi+xi)]}function W_(i,t){let e=i.a,n=i.to;if(t<=$i){let T=yi+t;return[e.A.x+e.d[0]*T+e.r[0]*xi,e.A.y+e.d[1]*T+e.r[1]*xi,Math.atan2(e.d[1],e.d[0])]}let[s,r]=i.bend,o=Mf((t-$i)/s,0,1),c=e.B,l=c.x-e.d[0]*yi+e.r[0]*xi,h=c.y-e.d[1]*yi+e.r[1]*xi,p=c.x+n.d[0]*yi+n.r[0]*xi,y=c.y+n.d[1]*yi+n.r[1]*xi,g=o*o,d=g*o,x=2*d-3*g+1,f=d-2*g+o,u=3*g-2*d,a=d-g,m=6*g-6*o,_=3*g-4*o+1,S=3*g-2*o;return[x*l+f*r*e.d[0]+u*p+a*r*n.d[0],x*h+f*r*e.d[1]+u*y+a*r*n.d[1],Math.atan2(m*(h-y)+_*r*e.d[1]+S*r*n.d[1],m*(l-p)+_*r*e.d[0]+S*r*n.d[0])]}var xr=i=>i.map(t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255)),Vs={old:xr(["#2f3f55","#7a2f2a","#3f5a45","#6b5a45","#28292d","#8a7a55"]),petrol:xr(["#c9ced3","#33506f","#b23a2e","#e6dfcc","#5a86a5","#c98a2d","#4f7a5a"]),clean:xr(["#f2f4f3","#8fd0e8","#f6c95a","#9bdcb4","#f08a6a","#dfe6ea"]),bike:xr(["#c23b32","#2f6fa8","#2c2f34","#3f8a5a","#e0a53a","#e9e4d8"]),bus:xr(["#e3a52f"]),newbus:xr(["#4fb889"]),box:xr(["#d8543f","#3d7fb5","#e9b949"])};function Bm(i,t,e,n,s,r){let o=[];if(i.length<4)return o;let c=n>1,l=c?e<8?.24:e<11?.34:.46:e<4?.2:.34,h=Math.min(s?34:52,Math.max(2,Math.round(i.length*l)));for(let p=0;p<h;p++){let y=Mt(t*61+p,71),g=Mt(t*61+p,72),d="cart";if(c){let _=e<11?.34:e<16?.24:.36,S=.11,T=e<8?0:.07,E=e<9?.12:0;d=y<_?e>=14&&y<_*.34?"boxbike":g<.5?"bike":"bikeb":y<_+S?"lorry":y<_+S+T?"bus":y<_+S+T+E?"cart":e<11?"oldcar":"car"}else e>=4&&y<(e<5?.3:.62)&&(d=g<.6?"bike":"bikeb");let x=n===5||n===4&&d==="car",f=d==="oldcar"?Vs.old:d==="car"?x?Vs.clean:Vs.petrol:d.startsWith("bike")?Vs.bike:d==="boxbike"?Vs.box:d==="bus"?n===5?Vs.newbus:Vs.bus:Vs.petrol,u=i[Math.floor((p+.15+.7*Mt(t*61+p,73))/h*i.length)%i.length],a=G_[d];if(u.on.some(_=>_.k!==void 0))continue;let m={id:t*61+p,k:d,a:u,s:.3+1.2*g,f:a[2]*(.94+.12*Mt(t*61+p,74)),now:0,way:9*g,turns:0,big:0,len:a[1],size:a[0],c:f[Math.floor(Mt(t*61+p,75)*f.length)],smoke:c&&!x&&/car|lorry|bus/.test(d),wait:0,hold:0,free:0};m.model=co(d,e,r?.k,Mt(m.id,76)),zm(m),u.on.push(m),o.push(m)}for(let p of i)p.on.length=0;return o}function zm(i){let t=i.a.B.out,e=t.filter(o=>o.d[0]*i.a.d[0]+o.d[1]*i.a.d[1]>-.5),n=e.length?e:t,s=n.find(o=>o.d[0]*i.a.d[0]+o.d[1]*i.a.d[1]>.5),r=Mt(i.id*7+i.turns++,81);i.to=s&&r<.5?s:n[Math.floor(Mt(i.id*7+i.turns,82)*n.length)],i.bend=H_(i.a,i.to)}function Vm(i,t,e,n){for(let s of i)s.a.on.push(s);for(let s of i){let r=s.s+s.len/2,o=s.bend[0],c=s.a.B,l=9;for(let y of s.a.on)y!==s&&y.s>s.s&&(l=Math.min(l,y.s-y.len/2-r));if(s.s>$i-1.6)for(let y of s.to.on)y!==s&&(l=Math.min(l,$i+o+y.s-y.len/2-r));if(c.out.length>1&&s.s<$i&&r>$i-.55&&c.by!==s&&(!c.by||s.hold>4.5?(c.by=s,s.at=c,s.hold=0):(s.hold+=t,l=Math.min(l,$i-.06-r))),s.at&&s.at!==c&&s.s-s.len/2>-.02&&(s.at.by===s&&(s.at.by=null),s.at=null),s.free-=t,s.free<0&&s.p){let y=Math.cos(s.p[2]),g=Math.sin(s.p[2]),d=9;for(let x of e){let f=x[1]-s.p[0],u=x[2]-s.p[1],a=f*y+u*g;a>s.len*.35&&a<s.len/2+.55&&Math.abs(u*y-f*g)<.19&&(d=Math.min(d,a-s.len/2-.14))}d<9?(l=Math.min(l,d),s.wait+=t,s.wait>2.8&&(s.wait=0,s.free=2.5)):s.wait=Math.max(0,s.wait-t)}let h=n&&n(s)?0:s.f*(s.s>$i?.8:1)*Mf((l-.1)/.45,0,1);s.now+=Mf(h-s.now,-5*t,1.5*t),s.now<0&&(s.now=0);let p=s.now*t;s.s+=p,s.way+=p,s.big=Math.min(1,s.big+t*1.5),s.s>=$i+o&&(s.s-=$i+o,s.a=s.to,zm(s))}for(let s of i)s.a.on.length=0,s.p=W_(s,s.s),s.z=s.a.z}var Sf=[1,1,1],Ii=2*Math.PI,Ea=34,Ln=10,as=11,Pi=12,q_=32,Gm=30,X_=26,cs=27,uo=33,bf=28,fo=17,yr=20,dh=19,Y_=9,Hm=.137,ph=[-.73,-.193,.403],po=[-.895,0,.543];function Wm(i){let{make:t,box:e,tube:n,rod:s,round:r,face:o,hue:c}=i,l=c("#c8743c"),h=c("#4f9788"),p=c("#5fd08a"),y=(a,m,..._)=>{for(let S=1;S<_.length;S++){let T=_[S-1],E=_[S];s(T,E,m,a,12,m,26),S+1<_.length&&n(2,[E[0],E[1],E[2]-m],m*1.04,m*1.04,m*2,a,{n:12,k:26})}},g=(a,m,_)=>{n(2,[a,m,.046],.025,.016,_,Ln,{n:6}),s([a,m,_],[a,m-.16,_],.017,Ln),e(a-.056,a+.056,m-.205,m-.115,_-.034,_+.014,Ln),e(a-.036,a+.036,m-.19,m-.126,_-.046,_-.035,47,13)};function d(a,m,_){n(1,[a,m,_],.065,.065,.044,Ln,{n:18,k:26,cap:uo});for(let S=0;S<11;S++){let T=S*Ii/14-Ii/9,E=v=>[a+Math.cos(T)*v,m-.002,_+Math.sin(T)*v];s(E(S%2?.049:.044),E(.057),.002,S<3?cs:Ea,4)}s([a,m-.006,_],[a+.024,m-.006,_+.032],.004,cs,4),n(1,[a,m-.011,_],.009,.009,.021,Ln,{n:8,k:26}),s([a,m+.018,_-.135],[a,m+.018,_-.04],.012,as)}function x(a){if(e(-1.36,1.36,-.715,.35,-.21,.045,a?Y_:dh,a?28:27),a){for(let m of[-.685,-.31])e(-1.31,1.31,m,m+.026,.046,.048,bf);for(let m=0;m<7;m++){let _=-1.24+m*.085;o([[_,-.266,.049],[_+.035,-.266,.049],[_+.102,-.2,.049],[_+.067,-.2,.049]],Ea)}}else for(let m=0;m<8;m++){let _=-1.346+m*.337;e(_,_+.331,-.714,.34,.045,.055,m%3===0?21:yr,27)}}t("indProcess",()=>{x(!0),e(-1.235,-.555,-.265,.265,.046,.481,h);for(let m=0;m<5;m++)e(-1.16,-.63,-.286,-.264,.13+m*.055,.154+m*.055,Ln);n(2,[po[0],0,.469],.261,.261,.049,Ea,{n:28}),n(2,[po[0],0,.475],.268,.268,.096,as,{n:28,cap:-1,k:26});for(let m=0;m<14;m++){let _=m*Ii/14,S=.268*Math.cos(_),T=.268*Math.sin(_);s([po[0]+S,T,.57],[po[0],0,.606],.005,Ln,5,.005,26)}for(let m of[.115,.203]){let _=.606-.036*m/.268;n(2,[po[0],0,_],m,m,.01,Ln,{n:24,k:26,cap:-1})}for(let m of[-.43,.44]){for(let _ of[-.1,.137])e(m-.022,m+.022,_-.022,_+.022,.049,.714,Ln);for(let _ of[.286,.682])e(m-.024,m+.024,-.174,.2,_,_+.034,as)}s([-.43,.15,.13],[.44,.15,.546],.021,fo),s([-.43,.15,.546],[.44,.15,.13],.021,fo);for(let[m,_,S]of[[.352,-.1,Gm],[.362,.088,Pi],[.758,.095,l],[.762,-.092,uo]]){y(S,.039,[-.62,_,m],[.79,_,m]);for(let T of[-.28,.235]){for(let E of[0,.028])n(0,[T+E,_,m],.059,.059,.018,fo,{n:12,k:26});for(let E=0;E<6;E++){let v=E*Ii/6,A=_+.049*Math.cos(v),R=m+.049*Math.sin(v);n(0,[T-.008,A,R],.006,.006,.062,Pi,{n:5,k:26})}}m>.6&&y(S,.039,[-.62,_,m],[-.62,_,.46])}r([[.17,.055,Ln],[.17,.126,Pi],[.215,.2,Pi],[.215,.787,h],[.215,.861,Pi],[.19,.94,Pi],[.11,1.013,Pi],[.005,1.036,Pi]],{x:.906,n:26,k:26});for(let m of[.307,.701])n(2,[.906,0,m],.223,.223,.026,fo,{n:26,cap:-1,k:26});n(1,[.49,-.231,.352],.015,.015,.132,as,{n:8,k:26}),n(1,[.49,-.197,.352],.038,.038,.094,Gm,{n:10,k:26});let a=m=>[.49+.081*Math.cos(m),-.229,.352+.081*Math.sin(m)];for(let m=0;m<18;m++)s(a(m*Ii/18),a((m+1)*Ii/18),.008,cs,6,.008,26),m%6===0&&s(a(m*Ii/18),[.49,-.229,.352],.007,cs,5,.007,26);y(as,.033,[.91,0,.98],[.91,0,1.175],[.91,.54,1.175],[.91,.54,.11]);for(let m of[1.149,1.276])s([m,-.052,.05],[m,-.052,1.05],.013,bf);for(let m=0;m<8;m++)s([1.145,-.052,.136+m*.11],[1.28,-.052,.136+m*.11],.011,bf,4);e(-.213,.167,-.243,-.154,.121,.398,fo),e(-.191,.147,-.252,-.242,.216,.375,X_),e(-.166,.026,-.258,-.253,.244,.347,43,24);for(let m=0;m<8;m++){let _=-.15+m*.02,S=.018+.044*(.5+.5*Math.cos(m));e(_,_+.012,-.261,-.258,.257,.257+S,m===5?cs:p,13)}for(let m of[-.132,-.018,.092])n(1,[m,-.258,.167],.023,.023,.02,m<0?p:cs,{n:6});d(.893,-.237,.594),g(-1.26,.187,1.05)}),t("indFan",()=>{n(2,[0,0,-.045],.065,.05,.083,as,{n:10});let a=(m,_,S)=>[_*Math.cos(m),_*Math.sin(m),S];for(let m=0;m<6;m++){let _=m/6*Ii;o([a(_,.048,-.018),a(_+.084,.24,-.018),a(_+.39,.228,.017),a(_+.56,.049,.01)],Pi)}}),t("indPower",()=>{x(!0);for(let a of[-.88,.88]){e(a-.31,a+.31,-.259,.234,.05,.454,25);for(let m=0;m<7;m++)e(a-.26+m*.082,a-.23+m*.082,-.3,-.24,.118,.41,as);for(let m of[-.204,0,.204])r([[.045,.452,Ln],[.035,.488,uo],[.054,.552,uo],[.035,.567,uo],[.054,.627,uo],[.019,.64,l],[.019,.738,l]],{x:a+m,n:6}),s([a+m,0,.709],[a+m,.562,.457],.012,Ea,4)}e(-.28,.28,-.227,.194,.046,.625,as,26),e(-.255,.255,-.246,-.227,.08,.56,45),e(-.166,.166,-.25,-.246,.315,.497,q_,24);for(let a of[-.2,.2]){s([a,-.26,.162],[a,-.26,.252],.009,Ln,6,.009,26);for(let m of[.172,.242])s([a,-.26,m],[a,-.24,m],.008,Ln,6,.008,26)}for(let a of[-.11,0,.11])e(a-.032,a+.032,-.258,-.251,.363,.451,a===0?28:p,13);e(-.301,.301,-.25,.214,.59,.65,cs),g(-1.265,.174,.973)}),t("indSteam",()=>{x(!1);for(let a of[-.745,-.283,.182])e(a-.08,a+.08,-.185,.177,.055,.398,Ln);n(1,[-.73,-.234,.403],.052,.052,.506,as,{n:8}),n(0,[-.284,-.195,.403],.127,.127,.573,h,{n:12});for(let a of[-.28,.224])n(0,[a,-.195,.403],.147,.147,.05,l,{n:12});e(.406,1.188,-.263,.29,.055,.275,5),n(0,[.409,.018,.485],.241,.241,.782,Ln,{n:24,k:26});for(let a of[.426,.78,1.105])n(0,[a,.018,.485],.25,.25,.053,l,{n:24,cap:-1,k:26});n(2,[.924,0,.64],.1,.079,.52,Ea,{n:10}),n(2,[.924,0,1.124],.115,.115,.063,l,{n:10}),y(l,.039,[.591,0,.639],[.591,0,.906],[.046,0,.906],[.046,-.195,.906],[.046,-.195,.447]),d(.719,-.248,.554);for(let a of[-1.207,-.37,.337,1.23])s([a,-.362,.05],[a,-.362,.312],.016,fo);s([-1.207,-.362,.31],[1.23,-.362,.31],.016,l)});let f=i.I.length;t("indWheel",()=>{n(1,[0,-.067,0],.073,.073,.15,l,{n:10});for(let a=0;a<18;a++){let m=a*Ii/18,_=(a+1)*Ii/18,S=(T,E)=>[T*Math.cos(E),0,T*Math.sin(E)];s(S(.316,m),S(.316,_),.039,cs,6),a%3===0&&s(S(.046,m),S(.315,m),.022,cs,6)}n(1,[Hm,-.132,0],.032,.032,.144,Pi,{n:8})});let u=i.I.slice(f);t("indStop",()=>i.I.push(...u)),t("indYoke",()=>{for(let a of[-.052,.052])e(a-.017,a+.017,-.103,-.063,-.188,.188,l);for(let a of[-.182,.182])e(-.074,.074,-.103,-.063,a-.016,a+.016,l);n(0,[.058,-.081,0],.029,.029,.595,Pi,{n:8})}),t("indMill",()=>{x(!1);for(let a of[-1.218,-.285])e(a-.038,a+.038,.061,.14,.05,.947,dh),s([a,.11,.584],[a,-.292,.875],.028,dh,4);for(let a=0;a<7;a++){let m=-1.337+a*.168;o([[m,-.344,.85],[m+.164,-.344,.85],[m+.164,.316,1.01],[m,.316,1.01]],a%2?20:35,27)}for(let[a,m,_]of[[-1.026,-.109,0],[-.68,-.103,0],[-.348,-.118,0],[-.86,-.119,.303]])r([[.1,.055,2],[.159,.134,2],[.14,.291,2],[.033,.352,19],[.04,.38,2],[.072,.41,2],[0,.43,2]],{x:a,y:m,z:_,n:7});for(let a of[.311,.749])r([[.151,.056,yr],[.172,.108,Ln],[.181,.14,yr],[.18,.307,Ln],[.171,.346,yr],[.157,.405,yr],[.001,.406,yr]],{x:a,y:-.069,n:10});for(let a of[.894,1.205])s([a,-.14,.35],[a,.564,.927],.043,dh,4);o([[.895,-.15,.297],[1.205,-.15,.297],[1.205,.564,.884],[.895,.564,.884]],yr)})}var Tf={mill:["indMill",.65,.53],watermill:["indMill",.72,.56],power1:["indSteam",.57,.82],coal:["indProcess",.88,1],woodst:["indProcess",.45,.82],oilst:["indProcess",.49,.84],gasst:["indProcess",.79,.75],electro:["indProcess",.86,.88],efuel:["indProcess",.55,.94],ammonia:["indProcess",.62,.91],h2st:["indProcess",.48,.76],capture:["indProcess",.51,.55],dac:["indProcess",.51,.72],nuclear:["indProcess",1.14,1],solheat:["indProcess",1.05,.9],geo:["indProcess",.76,.61],soec:["indProcess",.62,.82],char:["indProcess",.59,.72],arc:["indProcess",.94,.79],pyro:["indProcess",.94,.79],split:["indProcess",.94,.79],biogas:["indProcess",.65,.7],heatpumps:["indProcess",.44,.62],battery:["indPower",.43,.55],solar:["indPower",.86,.76],tower:["indPower",.2,.38],tower0:["indPower",.2,.36],hydro:["indPower",.7,.43],abroad:["indPower",.92,.85]},wf=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function qm({HANDS:i,STAND:t,WALK:e,WORK:n}){let s=[],r=[],o;function c(h,p){s.length=0,o=i(p.t);for(let[y,g]of h){let d=Tf[g.m];if(!d||g.t>=13||g.t0>=1e8||g.t1>0||g.s<=0||/^p\d/.test(y))continue;let[x,f,u]=d,a=Math.cos(g.a),m=Math.sin(g.a),_=g.s*u,S=-f*g.s-.3*_,T=g.x-m*S,E=g.y+a*S,v=y.split(/[0-9]/,1)[0],A=p.areas[g.t],R=/^(coal|gasst|woodst|oilst)$/.test(v),b=R&&p.t<10?"indSteam":x,L=R?A.burn[v]>0:b==="indMill"||v==="net"||A.light>0;s.push({p:g,model:b,s:_,c:a,u:m,x:T,y:E,z:g.z+.02,on:L,d:0})}}function l({cur:h,T:p,small:y,still:g,high:d,crowd:x,blob:f,emit:u}){if(h.d>96||!s.length)return;let a=h.d*.65+3,m=d?y?5:9:3;r.length=0;for(let _ of s)p<_.p.t0+.8||(_.d=(h.x-_.x)**2+(h.y-_.y)**2,_.d<a*a&&r.push(_));r.sort((_,S)=>_.d-S.d);for(let _=0;_<Math.min(r.length,m);_++){let{p:S,model:T,s:E,c:v,u:A,x:R,y:b,z:L,on:P}=r[_],C=P&&!g,M=(W,z=0,Z=0,lt=0,pt=0,yt=0)=>u(W,R+E*(z*v-Z*A),b+E*(z*A+Z*v),L+E*lt,E,S.a+pt,-9,0,Sf,Sf,S.t,yt);if(M(T),T==="indSteam"){let W=Math.floor(S.seed*255)/255,z=C?p*2.75+W*40:0;M(C?"indWheel":"indStop",...ph,0,W),M("indYoke",ph[0]+Hm*Math.cos(z),ph[1],ph[2])}else T==="indProcess"&&M("indFan",...po,C?p*4.3+S.seed*Ii:0);if(!x||h.d>68)continue;let I=T==="indMill"||T==="indSteam"?.055:.045,O=(W,z,Z,lt,pt)=>{let gt=(W?.413:.44)*E,Lt=R+E*(v*z-A*-.496),Tt=b+E*(A*z+v*-.496),Xt=L+E*I;x.add(o[W],Lt,Tt,Xt,gt,S.a+Z,lt,pt,Sf,S.t),f(Lt,Tt,Xt,.24*gt)},V=g?0:(p+S.seed*10)%10,X=V>=5,Y=V%5,Q=1.55*wf((Y-.3)/3.7),nt=wf(Y/.45)*(1-wf((Y-3.85)/.45)),ft=Y>.3&&Y<4;O(0,X?.62-Q:Q-.93,Math.PI*.5*(1+(X?nt:-nt)),ft?e:P?n:t,ft?Q*9.6/.44:g?1:p*4+S.seed),d&&_<3&&h.d<38&&E>.48&&O(1,1.035,1.79,P?n:t,g?0:p*3.6+1.9)}}return{set:c,draw:l}}var Gs=/^(coal|gasst|woodst|oilst|electro|efuel|battery|ammonia|h2st|capture|dac|nuclear|abroad|solheat|geo|soec|char|arc|pyro|split|wet|net|mills?|wmw?|hy|bio|pv|w[tb]|o[tb]|wo|ccs)(\d+)/,mo=(i,t,e)=>Math.max(t,Math.min(e,i));function Xm(i,t,e,n,s){let r=0,o=0;for(let[c,l]of i){if(r*4>=n.length)break;if(l.t0<e-1.2||l.t1>0)continue;let h=Gs.exec(c);if(!h||/^(mills|wb|ob|wmw)$/.test(h[1]))continue;let p=h[1]==="wo";if(p&&!c.endsWith(".0"))continue;let y=p?2.15:mo(.42+t(l.m)[1]*l.s,1.05,3.8);n.set([l.x,l.y,l.z,y],r*4),s.set([l.t0,l.t,l.t0>=1e8?1:0,l.seed],r*4),o=Math.max(o,l.t0+1.2),r++}return{count:r,end:o}}function Ym(i,t,e,n,s,r){if(i.rest>0||e<=0||!i.v)return;let{s:o,v:c,p:l,quay:h,k:p}=i,y=Math.sign(c),g=Math.abs(c)*(h?mo(.16+o/5,0,1):1),d=y>0?o-(i.s0||0):l.len-o,x=n*p*(1+s)*e,f=Math.min(d,x*(3.25+2.6*g));if(f<x*.62||x<=0)return;let u=h&&y>0&&o<4.2?-1:1,a=Math.cos(i.yaw)*u,m=Math.sin(i.yaw)*u,_=o-y*f,S=(i.o||0)*y*(h?mo((_-2)/6,0,1):1),T=r(l,_,S),E=mo(((T[1]-t[1])*a-(T[0]-t[0])*m)/f,-.38,.38),v=mo(g,0,1)*e*mo(f/x-.62,0,1);return{x:a,y:m,hull:x,span:f,bend:E,strength:v}}var Km={mill:"mills",wm:"wmw",ot:"ob",wt:"wb"},K_={mill:"windmill",wm:"watermill",hy:"turbine",pv:"sun",wt:"wind",ot:"sea",bio:"biogas",wo:"forest"},Ca=(i,t,e)=>Math.max(t,Math.min(i,e)),$m=[1,1,1];function Zm({box:i,make:t,rod:e,tube:n}){t("siteMast",()=>{i(-.31,.31,-.31,.31,0,.13,53);for(let h of[-1,1])for(let p of[-1,1]){let y=h*.112,g=p*.112;e([y,g,.11],[y,g,3.05],.022,28);for(let d=0;d<8;d++){let x=.14+d*.36,f=d%2?1:-1;h===1?e([y*f,g,x],[-y*f,g,x+.36],.014,28,4):e([g,f*y,x],[g,-f*y,x+.36],.014,28,4)}}n(2,[0,0,2.95],.26,.26,.12,11)}),t("siteBoom",()=>{i(-.82,2.2,-.08,.08,.04,.13,28),i(-.84,-.46,-.2,.2,-.13,.14,53),i(.02,.36,-.22,.04,-.3,.04,11,4),i(.02,.36,-.225,.05,-.3,-.22,28);for(let h of[-.08,.08])e([-.78,h,.14],[0,0,.62],.016,34),e([0,0,.62],[1.87,h,.15],.012,34),e([0,h,.1],[0,0,.63],.021,28);e([0,0,.27],[2.2,0,.15],.017,28);for(let h=0;h<10;h++)e([.22*h,0,.27-.012*h],[.22*h+.11,0,.12],.013,28,4);i(1.38,1.58,-.095,.095,-.08,.04,34)}),t("siteWire",()=>e([0,0,-1],[0,0,0],.006,34,5)),t("siteLoad",()=>{for(let h of[-.16,.16])e([-.33,h,-.35],[0,0,0],.011,11,4);for(let h of[-.16,.16])e([.33,h,-.35],[0,0,0],.011,11,4);for(let h=0;h<3;h++)i(-.38,.38,-.16,.16,-.48+h*.055,-.44+h*.055,20);for(let h of[-.24,.24])i(h-.022,h+.022,-.164,.164,-.484,-.317,11)}),t("siteSpool",()=>{n(2,[0,0,-.69],.16,.145,.42,0,{n:12});for(let h of[-.7,-.29])n(2,[0,0,h],.177,.177,.034,11,{n:12});for(let h=0;h<3;h++){let p=h*Math.PI*2/3;e([.15*Math.sin(p),.15*Math.cos(p),-.26],[0,0,0],.011,34)}}),t("siteStage",()=>{for(let h of[-.69,0,.69])for(let p of[-.17,.17])e([h,p,0],[h,p,1.02],.021,19);for(let h of[.32,.68,.96])e([-.69,-.17,h],[.69,-.17,h],.016,20);for(let h of[-.69,0])e([h,-.17,.01],[h+.69,-.17,.65],.016,19);for(let h=0;h<3;h++)i(-.75,.75,-.19+.13*h,-.07+.13*h,.59,.65,20)}),t("siteBarge",()=>{i(-1.28,1.28,-.48,.48,-.22,.16,34),i(-1.25,1.25,-.46,.46,.16,.2,11);for(let h of[-1.17,1.17])for(let p of[-.4,.4])n(2,[h,p,-.37],.055,.055,.91,28);for(let h=-5;h<=5;h++)i(.19*h-.05,.19*h+.05,-.495,-.477,.063,.133,28)}),t("siteStock",()=>{for(let h=0;h<4;h++)i(-.36,.36,-.2,.2,h*.065,.055+h*.065,20);for(let h of[-.26,.26])i(h-.024,h+.024,-.208,.208,0,.27,19)})}function Jm(i,t,e=new Map){let n=[];for(let[s,r]of i){let o=Gs.exec(s);if(!o||/^(mills|wb|ob|wmw|ccs)$/.test(o[1]))continue;let c=o[1],l=+o[2],h=c+l+".";if(c==="wo"&&!s.endsWith(".0"))continue;let[p,y]=t(r.m),g=Km[c]&&i.get(Km[c]+s.slice(c.length)),d=g?Math.max(p*r.s,g.z-r.z+Math.max(...t(g.m))*g.s):p*r.s,x;if(c==="wo"){let f=s.slice(0,-1);x=[...i.values()].filter(u=>u!==r&&u.key.startsWith(f));for(let u of x)d=Math.max(d,u.z-r.z+t(u.m)[0]*u.s)}n.push({key:s,id:h,town:l,kind:K_[c]||c,plant:r,rot:g,parts:x,sea:c==="ot",field:c==="wo"||c==="wet",height:Math.max(d,.24),r:Ca(y*r.s,.62,1.85)})}for(let[s,{project:r,town:o,kind:c}]of e){let l=i.get(s);if(!l)continue;let h=[...i.values()].filter(y=>y.key.startsWith("trim"+s)),p=Math.max(...[l,...h].map(y=>y.z-l.z+t(y.m)[0]*y.s));n.push({key:s,id:s,town:o,kind:c,plant:l,parts:h,field:c==="parks",height:p,r:1.04,local:{get progress(){return r.work}}})}for(let s of n)s.meshes=s.parts?[s.plant,...s.parts]:s.rot?[s.plant,s.rot]:[s.plant];return n}function Ef(i,t){for(let e of i)e.job=e.local||null;if(t)for(let e of t){if(e.state!=="work"||!e.site)continue;let n=i.find(s=>!s.job&&s.id===e.site&&s.plant.t0>=1e8)||i.find(s=>!s.job&&s.id===e.site);n&&(n.job=e)}}function jm(i){if(!i.job||i.plant.t0<1e8)return 0;let t=Ca(i.job.progress,0,1);return Math.max(.001,i.plant.z+i.height*(.04+t*.96))}function Qm({sites:i,cur:t,T:e,era:n,emit:s,worker:r,small:o,still:c}){if(t.d>=150)return;let l=o?3:6,h=0;for(let p of i){if(!p.job)continue;let{x:y,y:g,z:d}=p.plant;if(Math.hypot(y-t.x,g-t.y)>Math.max(p.sea?9:4.5,t.d*.52))continue;if(h++>=l)break;let x=p.plant.a,f=Math.cos(x),u=Math.sin(x),a=p.r,m=(b,L)=>[y+b*f-L*u,g+L*f+b*u],_=(b,L,P,C,M=1,I=0)=>s(b,...m(L,P),C,M,x+I,-9,0,$m,$m,p.sea?13:p.town,.5),S=Ca(p.job.progress,0,1),T=c?0:e,E=p.sea?.2:d,v=t.d<72;if(p.sea&&_("siteBarge",0,-a-.48,0),!p.field){let b=-a-(p.sea?.48:.35);if(n>=9){let L=Ca((p.height+.55)/2.93,.84,p.sea?1.67:1.26),P=p.sea?-.82:-a-.25,C=(p.sea?.4:.72)+.46*Math.sin(T*.61+h);_("siteMast",P,b,E,L);let M=E+3.06*L;_("siteBoom",P,b,M,L,C);let I=(.52+.72*(1+Math.sin(T*1.16+h)))*L,O=P+1.48*L*Math.cos(C),V=b+1.48*L*Math.sin(C);_("siteWire",O,V,M,I),_(p.sea||p.kind==="wind"?"siteSpool":"siteLoad",O,V,M-I,L)}p.sea||_("siteStage",0,-a-.09,d,1),_("siteStock",p.sea?.89:a+.28,b,E,.93)}if(!v)continue;let A=Math.sin(T*.93+h),R=p.sea?-a-.58:-a-.66;r(...m(.4,R),E,x+1.56,"work",T*4.6+h),r(...m(-.36,R),E,x+1.3,p.field||S<.26?"dig":"work",T*4.2),!p.field&&!p.sea&&r(...m(.18,-a-.09),E+.65,x+1.62,"work",T*3.1),(!o||t.d<36)&&r(...m(.6*A,R-(p.sea?.18:.45)),E,x+(Math.cos(T*.93+h)<0?Math.PI:0),"walk",A*10)}}var Af=i=>Math.atan2(-Math.sin(i),Math.cos(i))*180/Math.PI;function t1(i,t,e,n,s){let r=[];Ef(e,n);for(let c of e){let l=c.plant,h=!!c.job,p=l.t0>=1e8,y=c.height+(h?.86:0);r.push({town:c.town,kind:c.kind,key:c.key,x:l.x,y:l.y,z:l.z+y*(h?.42:.34),d:Ca(Math.max(11,4.2*y,5.7*c.r)+(h?3:0),11,36),az:Af(l.a)+15,el:c.field?45:h?33:29,state:h?"building":p?"planned":"built",progress:h?c.job.progress:0,co:h?c.job.co:c.co})}for(let c of t.values()){let l=c.m==="market",h=c.key.startsWith("district");!l&&!h||c.t0>=1e8||r.push({town:c.t,kind:l?"market":c.key.split(".")[1].replace(/\d+$/,""),key:c.key,x:c.x,y:c.y,z:c.z+.55,d:l?9.8:12,az:Af(c.a)-12,el:32,state:"built"})}let o={};for(let c of n||[]){if(c.state!=="work"||e.some(g=>g.job===c))continue;let l=o[c.a]=(o[c.a]||0)+1,[h,p,y]=s(c.a,l);r.push({town:c.a,kind:"crew",key:"crew"+c.id,x:h,y:p,z:y+.36,d:10,az:8,el:30,state:"building",progress:c.progress,co:c.co,crew:c.id})}return i.towns.forEach(({kai:c},l)=>{if(!c)return;let[h,p,y]=c.p;r.push({town:l,kind:"harbour",key:"kai"+l,x:h/100,y:p/100,z:y/100+.62,d:16,az:Af(c.a/1e3)-16,el:28,state:"built"})}),r}function $_(i,t){let e=t.map(()=>0),n=t.map((s,r)=>r).filter(s=>t[s]>1e-9).sort((s,r)=>t[r]-t[s]||s-r);if(!n.length)return new Array(i).fill(-1);for(let s=0;s<i;s++)e[s<n.length?n[s]:n.reduce((r,o)=>t[o]/(2*e[o]+1)>t[r]/(2*e[r]+1)?o:r)]++;return e.flatMap((s,r)=>new Array(s).fill(r<4?r:-1))}function e1(i,t){let e=new Map;for(let n of i)n.co=void 0,!(n.plant.t0>=1e8||n.local)&&(e.has(n.id)||e.set(n.id,[]),e.get(n.id).push(n));for(let n of e.values()){let s=t(n[0].kind,n[0].town);if(!s)continue;let r=o=>+o.key.slice(o.key.indexOf(".")+1)||0;n.sort((o,c)=>r(o)-r(c)),$_(n.length,Array.from(s)).forEach((o,c)=>{n[c].co=o})}}function n1(i,t,e,n){let s=0;for(let r of i){if(!(r.co>=0)||4*s>=e.length)continue;let o=r.plant,c=r.kind==="forest"?2.2:Math.min(3.1,Math.max(.62,t(o.m)[1]*o.s*1.16+.16));e.set([o.x,o.y,o.z,c],4*s),n.set([r.co,o.t,o.t0,o.a||0],4*s),s++}return s}function i1({make:i,box:t,round:e,tube:n,rod:s,face:r,lean:o,hue:c}){let a=c("#e7b13c"),m=(v,A,R,b,L,P=34,C=11)=>{n(1,[v,A-L,R],b,b,2*L,P,{n:12,k:P===19?27:25});let M=A<0?-1:1;n(1,[v,A+M*L-(M<0?.003:0),R],b*.55,b*.55,.003,C,{n:8,k:P===19?27:26})};i("cart",()=>{t(-.205,.035,-.05,.05,.062,.074,20,27);for(let v of[-1,1])t(-.207,.037,v<0?-.055:.048,v<0?-.048:.055,.07,.104,3,27,.001);t(-.21,-.203,-.052,.052,.07,.104,3,27);for(let v of[-1,1])m(-.12,v*.064,.044,.044,.006,19,21),t(.035,.165,v<0?-.031:.027,v<0?-.027:.031,.07,.076,19,27);t(-.198,-.128,-.04,0,.074,.122,7,0,.006),t(-.19,-.12,.002,.04,.074,.112,8,0,.006),t(-.112,.03,-.04,.04,.074,.092,21,0,.002),n(0,[.088,0,.098],.025,.029,.094,46,{n:8});for(let v of[.098,.106,.166,.174])t(v-.006,v+.006,v%.016<.008?-.024:.012,v%.016<.008?-.012:.024,0,.085,46,0,.001);r([[.16,-.014,.105],[.186,-.012,.1],[.212,-.009,.156],[.192,-.009,.166]],46),r([[.186,.012,.1],[.16,.014,.105],[.192,.009,.166],[.212,.009,.156]],46),r([[.186,-.012,.1],[.186,.012,.1],[.212,.009,.156],[.212,-.009,.156]],46),r([[.16,.014,.105],[.16,-.014,.105],[.192,-.009,.166],[.192,.009,.166]],34),t(.194,.234,-.01,.01,.146,.166,46,0,.002),t(.194,.199,-.009,-.004,.166,.176,34),t(.194,.199,.004,.009,.166,.176,34),t(.076,.086,-.005,.005,.05,.108,34)}),i("lorry",()=>{t(-.2,.196,-.038,.038,.03,.046,34),t(.082,.15,-.052,.052,.044,.128,0,9,.005),r([[.147,-.046,.088],[.147,.046,.088],[.1435,.044,.118],[.1435,-.044,.118]],32,24,255);for(let v of[-1,1])r((A=>v<0?A:A.reverse())([[.094,v*.0515,.086],[.14,v*.0515,.086],[.138,v*.0495,.116],[.096,v*.0495,.116]]),32,24,255);t(.15,.198,-.046,.046,.044,.09,0,9,.004),t(.197,.202,-.04,.04,.046,.056,11);for(let v of[-1,1])t(.197,.201,v*.03-.007,v*.03+.007,.062,.076,47,13);t(-.202,.078,-.056,.056,.044,.056,20,27);for(let v of[-1,1])t(-.202,.078,v<0?-.058:.052,v<0?-.052:.058,.056,.084,3,27);t(-.206,-.2,-.058,.058,.05,.084,3,27),t(-.19,-.108,-.044,.044,.056,.112,21,27,.002);for(let[v,A]of[[-.03,.068],[0,.068],[.03,.068],[-.015,.093],[.015,.093]])n(0,[-.098,v,A],.0135,.0135,.168,31,{n:8,k:23,cap:34});for(let v of[.15,-.07,-.146])for(let A of[-1,1])m(v,A*.05,.03,.03,.009)});let _=()=>{t(-.11,.11,-.046,.046,.02,.056,0,9,.004),t(-.076,.046,-.041,.041,.056,.088,32,24,.012),t(-.062,.032,-.03,.03,.0865,.092,0,9,.002),t(-.112,-.108,-.04,.04,.026,.036,11),t(.108,.112,-.04,.04,.026,.036,11);for(let v of[-1,1]){t(.107,.111,v*.032-.007,v*.032+.007,.04,.05,47,13),t(-.111,-.107,v*.032-.007,v*.032+.007,.04,.05,27,31);for(let A of[.066,-.066])m(A,v*.042,.021,.021,.007)}};i("car",_),i("carup",()=>{_(),o(.62)});let S=(v,A,R,b)=>[[v,A,b],[v,R,b],[v,R,b]];i("plinth",()=>{e([...S(.52,0,.06,53),...S(.44,.06,.12,41),[.38,.12,8],[.38,.12,8],[.35,.16,8],[.35,.25,8],[.35,.25,a],[.4,.27,a],[.4,.31,a],[.4,.31,1],[0,.31,1]],{n:22})}),i("lighthouse",()=>{e([[.24,0,8],[.24,.06,8],[.24,.06,1],[.185,.1,1],[.165,.34,1],[.165,.34,27],[.15,.54,27],[.15,.54,1],[.125,.8,1],[.125,.8,34],[.19,.82,34],[.19,.86,34],[.19,.86,34],[.1,.86,34],[.1,.86,47],[.1,1,47],[.1,1,27],[.15,1,27],[.12,1.07,27],[.02,1.17,27],[0,1.22,27]],{n:14})}),i("globe",()=>{e([[.26,0,8],[.26,.05,8],[.26,.05,8],[.06,.09,8],[.05,.17,8]],{n:14});let v=.36,A=.17+v,R=[];for(let P=0;P<=10;P++){let C=(P/10-.5)*3.14159;R.push([Math.cos(C)*v,Math.sin(C)*v,30])}e(R,{z:A,n:18});let b=26,L=.42;for(let[P,C,M]of[[.47,.54,1]])for(let I=0;I<b;I++){let O=(Y,Q,nt)=>{let ft=Q*Math.cos(Y),W=Q*Math.sin(Y);return[ft*Math.cos(L)-nt*Math.sin(L),W,A+ft*Math.sin(L)+nt*Math.cos(L)]},V=I/b*6.28319,X=(I+1)/b*6.28319;for(let Y of[.02,-.02])r((Q=>Y>0?Q:Q.reverse())([O(V,P,Y),O(V,C,Y),O(X,C,Y),O(X,P,Y)]),a);r([O(V,C,-.02),O(X,C,-.02),O(X,C,.02),O(V,C,.02)],a),r([O(X,P,-.02),O(V,P,-.02),O(V,P,.02),O(X,P,.02)],a)}}),i("flag",()=>{e([[.21,0,8],[.21,.07,8],[.1,.11,8],[0,.11,8]],{n:14}),n(2,[0,0,.05],.045,.034,1.27,11,{n:9}),e([[0,1.3,a],[.065,1.345,a],[0,1.4,a]],{n:9});let v=7,A=.032,R=[.66,1.27],b=X=>.085*Math.sin(X*5.4)*X,L=X=>X>.68?(X-.68)/.32*.21:0,P=(R[0]+R[1])/2,C=(X,Y,Q)=>[.03+X*.82,b(X)+Q,Y-.05*X*X],M=()=>R[1],I=()=>R[0],O=X=>P+L(X),V=X=>P-L(X);for(let X=0;X<v;X++){let Y=X/v,Q=(X+1)/v;for(let[nt,ft]of[[I,V],[O,M]]){for(let W of[A,-A])r([C(Y,nt(Y),W),C(Q,nt(Q),W),C(Q,ft(Q),W),C(Y,ft(Y),W)],27);for(let W of[nt,ft])(W===I||W===M||L(Q)>0)&&r([C(Y,W(Y),-A),C(Q,W(Q),-A),C(Q,W(Q),A),C(Y,W(Y),A)],27);X===v-1&&r([C(Q,nt(Q),-A),C(Q,ft(Q),-A),C(Q,ft(Q),A),C(Q,nt(Q),A)],27)}}}),i("wingwheel",()=>{for(let P=0;P<20;P++){let C=P/20*6.28319,M=(P+1)/20*6.28319,I=(O,V,X)=>[V*Math.cos(O),X,.52+V*Math.sin(O)];r([I(C,.4,.055),I(M,.4,.055),I(M,.4,-.055),I(C,.4,-.055)],a),r([I(M,.31,.055),I(C,.31,.055),I(C,.31,-.055),I(M,.31,-.055)],a);for(let O of[1,-1])r([I(C,.31,O*.055),I(M,.31,O*.055),I(M,.4,O*.055),I(C,.4,O*.055)],a)}n(1,[0,-.09,.52],.095,.095,.18,a,{n:12});for(let P=0;P<8;P++){let C=P/8*6.28319+.39;s([.08*Math.cos(C),0,.52+.08*Math.sin(C)],[.32*Math.cos(C),0,.52+.32*Math.sin(C)],.026,a,5)}s([0,0,0],[0,0,.14],.1,a,10,.07);for(let P of[-1,1])for(let[C,M,I]of[[0,.98,.62],[1,.8,.36],[2,.6,.13]]){let O=P*.1,V=.1*(P>0?1:-1)*0;r([[O,.07,.52+.1-C*.07],[O,.07,.52-.02-C*.07],[P*M*.86,.02,.52+I-.1],[P*M,.02,.52+I+.05]],a)}}),i("stork",()=>{e([[.25,0,5],[.25,.07,5],[.19,.09,5],[.145,.74,5],[.145,.74,5],[.175,.76,5],[.175,.82,5],[.175,.82,20],[.25,.9,20],[.23,.95,20],[.1,.92,20]],{n:14});for(let v of[-1,1])s([.01,v*.035,.92],[0,v*.035,1.15],.014,27,5);e(Array.from({length:7},(v,A)=>{let R=(A/6-.5)*3.14159;return[Math.cos(R)*.105,Math.sin(R)*.095,1]}),{z:1.22,n:12,sx:1.75}),s([-.15,0,1.21],[-.3,0,1.13],.055,34,6,.02),s([.13,0,1.26],[.2,0,1.45],.036,1,7,.028),e(Array.from({length:6},(v,A)=>{let R=(A/5-.5)*3.14159;return[Math.cos(R)*.052,Math.sin(R)*.05,1]}),{x:.21,z:1.48,n:10}),s([.24,0,1.48],[.44,0,1.43],.021,27,5,.006)});let T=(v,A,R)=>{for(let b of[-A,A])for(let L=1;L<v.length-1;L+=2)r([v[0],v[L],v[L+1],v[Math.min(L+2,v.length-1)]].map(([P,C])=>[P,b,C]),R);v.forEach(([b,L],P)=>{let[C,M]=v[(P+1)%v.length];r([[b,-A,L],[C,-A,M],[C,A,M],[b,A,L]],R)})},E=(v=.2,A=.1)=>e([[v,0,a],[v,A*.6,a],[v*.45,A,a],[0,A,a]],{n:12});i("sunface",()=>{E(),s([0,0,.08],[0,0,.4],.05,a,8),n(1,[0,-.075,.66],.27,.27,.15,a,{n:18});for(let A=0;A<12;A++){let R=A/12*6.28319+.262,b=(L,P)=>[L*Math.cos(R)-P*Math.sin(R),.66+L*Math.sin(R)+P*Math.cos(R)];T([b(.31,-.075),b(.31,.075),b(A%2?.5:.58,0)],.05,a)}}),i("bolt",()=>{E(.24),T([[0,1.3],[.33,1.3],[.1,.62],[-.23,.62]],.085,a),T([[-.1,.78],[.29,.78],[-.12,.07]],.085,a)}),i("arrow",()=>{e([[.4,0,a],[.4,.09,a],[.31,.12,a],[.27,.04,34],[0,.04,34]],{n:20}),T([[-.115,1.25],[.115,1.25],[.115,.58],[-.115,.58]],.1,a),T([[-.33,.62],[.33,.62],[0,.1]],.1,a)}),i("molecule",()=>{let v=c("#3b6fd9"),A=(R,b,L,P,C,M,I)=>e(Array.from({length:I+1},(O,V)=>{let X=(V/I-.5)*3.14159;return[Math.cos(X)*P,Math.sin(X)*P,C]}),{x:R,y:b,z:L,n:M});E(.24),s([0,0,.06],[0,0,.46],.05,a,8),A(0,0,.78,.33,v,16,9);for(let R=0;R<3;R++){let b=R*2.0944-1.5708;A(.39*Math.cos(b),.39*Math.sin(b),.62,.2,0,12,7)}}),i("pylon",()=>{E(.34,.07);let v=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[A,R]of v)s([A*.21,R*.21,.04],[A*.055,R*.055,.98],.026,a,5,.02),s([A*.055,R*.055,.96],[0,0,1.32],.02,a,5);for(let A=0;A<4;A++){let[R,b]=v[A],[L,P]=v[(A+1)%4];for(let[C,M,I,O]of[[.1,.2,.42,.148],[.42,.148,.7,.1]])s([R*M,b*M,C],[L*O,P*O,I],.013,a,4)}for(let[A,R]of[[.88,.46],[1.1,.32]]){s([-R,0,A],[R,0,A],.024,a,5);for(let b of[-1,1])s([b*(R-.03),0,A],[b*(R-.03),0,A-.13],.022,34,5)}}),i("rotor",()=>{E(),s([0,0,.06],[0,0,.84],.055,a,8,.036),n(1,[0,-.12,.84],.075,.075,.17,a,{n:10});for(let v=0;v<3;v++){let A=1.5708+v*2.0944,R=(b,L)=>[b*Math.cos(A)-L*Math.sin(A),.84+b*Math.sin(A)+L*Math.cos(A)];T([R(.05,-.035),R(.18,-.085),R(.56,-.012),R(.56,.012),R(.05,.045)],.03,a)}}),i("keep",()=>{e([...S(.36,0,.06,8),[.29,.06,1],[.265,.16,1],[.25,.78,1],[.25,.78,1],[.33,.88,1],[.33,1,1],[.33,1,1],[.25,1,1],[.25,1,41],[.25,.93,41],[.25,.93,41],[0,.93,41]],{n:18});for(let v=0;v<8;v++){let A=v/8*6.28319;s([.29*Math.cos(A),.29*Math.sin(A),.99],[.29*Math.cos(A),.29*Math.sin(A),1.13],.062,1,4)}for(let v=0;v<8;v++){let A=v/8*6.28319;t(.29*Math.cos(A)-.04,.29*Math.cos(A)+.04,.29*Math.sin(A)-.04,.29*Math.sin(A)+.04,1.12,1.132,1)}}),i("snowman",()=>{e([[.1,0,0],[.15,.07,0],[.135,.17,0],[.06,.235,0]],{n:12}),e([[.06,.2,0],[.104,.26,0],[.098,.34,0],[.04,.39,0]],{n:12}),e([[.03,.365,0],[.074,.41,0],[.07,.475,0],[.03,.515,0],[0,.52,0]],{n:12}),e([[.092,.495,34],[.092,.507,34],[.058,.509,34],[.056,.6,34],[0,.602,34]],{n:10}),s([0,-.066,.445],[0,-.16,.437],.015,29,6,.003);for(let v of[-.026,.026])t(v-.008,v+.008,-.077,-.062,.462,.478,34);for(let v of[.26,.31])t(-.009,.009,-.113,-.095,v,v+.018,34);for(let v of[-1,1])s([v*.085,0,.31],[v*.235,-.02,.4],.009,19,5),s([v*.19,-.012,.375],[v*.235,-.05,.42],.006,19,4);e([[.08,.375,27],[.088,.39,27],[.08,.405,27]],{n:12}),s([.05,-.07,.39],[.065,-.115,.27],.02,27,5,.016)}),i("fir",()=>{n(2,[0,0,0],.055,.05,.2,19,{n:7}),t(-.17,.17,-.17,.17,0,.07,20);for(let[v,A,R]of[[.42,.16,.66],[.345,.44,.92],[.265,.7,1.16],[.18,.95,1.4]])e([[0,A,39],[v,A,39],[v*.92,A+.035,39],[0,R,39]],{n:13,k:15});for(let[v,A,R]of[[.415,.205,11],[.345,.485,9],[.268,.745,8],[.185,.995,6],[.3,.36,9],[.24,.63,7],[.165,.885,6]])for(let b=0;b<R;b++){let L=b/R*6.283+A*5,P=v*.97*Math.cos(L),C=v*.97*Math.sin(L);t(P-.018,P+.018,C-.018,C+.018,A,A+.04,47,13)}e([[0,1.375,28],[.06,1.42,28],[0,1.47,28]],{n:5})}),i("wood",()=>{let v=(A,R,b)=>{n(2,[A,R,0],.035*b,.03*b,.2*b,19,{n:6});for(let[L,P,C]of[[.21,.14,.46],[.17,.34,.64],[.12,.54,.86]])e([[0,P*b,39],[L*b,P*b,39],[L*b,P*b,39],[0,C*b,39]],{x:A,y:R,n:9})};v(0,.02,1.25),v(.27,-.12,.86),v(-.25,-.1,.95)})}var s1={rail:[["wingwheel"]],one:[["flag",-.3]],light:[["lighthouse"]],grid:[["bolt"]],warm:[["sunface"]],walls:[["keep"]],sea:[["rotor"]],half:[["mill"],["sails",0,-.36,1.62]],cars:[["carup"]],forest:[["wood"]],coal:[["stork"]],fuel:[["sailship"]],store:[["arrow"]],zero:[["globe"]],mole:[["molecule"]],mast:[["pylon"]]};var zn=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),go=[0,0,0,0,0,0,0,0],Cf=[[0,.945],[.085,1],[.36,1.36],[.62,1.745],[.76,1.86],[1,1.945]],Z_=i=>{let t=1;for(;i>Cf[t][0];)t++;let[e,n]=Cf[t-1],[s,r]=Cf[t];return(n+(r-n)*(i-e)/(s-e))%1};function Rf(i,t){if(!(i>=0))return go;i%=1;let e=i;t&&(i=Z_(i));let n=i>.5?zn(.755,.86,i):1-zn(0,.045,i),s=i>.5?zn(.665,.75,i):1-zn(.015,.085,i);return[zn(.03,.1,i)*(1-zn(.19,.3,i)),zn(.49,.6,i)*(1-zn(.7,.76,i)),s,n,i>.4?zn(.455,.55,i):1-zn(.02,.12,i),zn(.745,.78,i)*(1-zn(.93,.97,i)),zn(.585,.62,i)*(1-zn(.71,.75,i)),t?e>.5?zn(.7,.88,e):1-zn(0,.1,e):0]}var ce=400,Ve=387,o1=-190,J_=200,j_=-172,r1=205,Pf=(J_-o1)/ce,Q_=14,t3=9;function If(i,t){let n=Math.max(ce,Ve),s=new Float32Array(n),r=new Int32Array(n),o=new Float32Array(n+1),c=new Float32Array(ce*Ve),l=t&&new Int32Array(ce*Ve),h=(g,d,x)=>{let f=0;r[0]=0,o[0]=-1e9,o[1]=1e9;for(let u=0;u<g;u++)s[u]=d(u);for(let u=1;u<g;u++){let a;for(;;){let m=r[f];if(a=(s[u]+u*u-(s[m]+m*m))/(2*u-2*m),a<=o[f]&&f>0)f--;else break}a<=o[f]?(r[f]=u,o[f+1]=1e9):(f++,r[f]=u,o[f]=a,o[f+1]=1e9)}f=0;for(let u=0;u<g;u++){for(;o[f+1]<u;)f++;let a=r[f];x(u,(u-a)*(u-a)+s[a],a)}},p=new Float32Array(ce*Ve),y=t&&new Int32Array(ce*Ve);for(let g=0;g<ce;g++)h(Ve,d=>i[d*ce+g]?0:1e7,(d,x,f)=>{p[d*ce+g]=x,y&&(y[d*ce+g]=f*ce+g)});for(let g=0;g<Ve;g++)h(ce,d=>p[g*ce+d],(d,x,f)=>{c[g*ce+d]=Math.sqrt(x),l&&(l[g*ce+d]=y[g*ce+f])});return t?[c,l]:c}function Lf(i,t,e,n,s){let r=new Uint8Array(ce*Ve),o=new Uint8Array(ce*Ve);for(let h=0;h<Ve;h++)for(let p=0;p<ce;p++)o[h*ce+p]=r[h*ce+p]=i[Math.min(e-1,Math.round((h+.5)/Ve*e-.5))*t+Math.min(t-1,Math.round((p+.5)/ce*t-.5))];let c=new Uint8Array(ce*Ve),l=450/32767;for(let h=0;h<s.length;h+=3){let p=[0,1,2].map(x=>(n[s[h+x]*3]*l-o1)/Pf),y=[0,1,2].map(x=>(r1-n[s[h+x]*3+1]*l)/(r1-j_)*Ve),g=Math.max(0,Math.floor(Math.min(...y))),d=Math.min(Ve-1,Math.ceil(Math.max(...y)));for(let x=g;x<=d;x++){let f=[];for(let u=0,a=2;u<3;a=u++)y[u]>x+.5!=y[a]>x+.5&&f.push(p[u]+(p[a]-p[u])*(x+.5-y[u])/(y[a]-y[u]));if(f.length>1)for(let u=Math.max(0,Math.floor(Math.min(...f)));u<=Math.min(ce-1,Math.ceil(Math.max(...f)));u++)c[x*ce+u]=1}}{let[h,p]=If(o.map(d=>d?1:0),!0);for(let d=0;d<r.length;d++)!r[d]&&!c[d]&&h[d]*Pf<t3&&(r[d]=o[p[d]]);let y=new Uint8Array(ce*Ve),g=[];for(let d=0;d<ce;d++)g.push(d,(Ve-1)*ce+d);for(let d=0;d<Ve;d++)g.push(d*ce,d*ce+ce-1);for(let d of g)y[d]=1;for(;g.length;){let d=g.pop(),x=d%ce;for(let f of[x?d-1:-1,x<ce-1?d+1:-1,d-ce,d+ce])f>=0&&f<ce*Ve&&!y[f]&&!r[f]&&(y[f]=1,g.push(f))}for(let d=0;d<r.length;d++)!r[d]&&!y[d]&&!c[d]&&(r[d]=o[p[d]])}return function(p){let y=new Uint8Array(ce*Ve),g=new Uint8Array(ce*Ve);for(let a=0;a<y.length;a++)y[a]=r[a]&&p[r[a]-1]?1:0,g[a]=1-y[a];let d=If(g),x=If(y),f=new Float32Array(ce*Ve),u=new Float32Array(ce*Ve);for(let a=0;a<f.length;a++)f[a]=(y[a]?d[a]-.5:.5-x[a])*Pf;for(let a=0;a<2;a++){for(let m=0;m<Ve;m++)for(let _=0;_<ce;_++){let S=m*ce+_;u[S]=(f[_?S-1:S]+2*f[S]+f[_<ce-1?S+1:S])/4}for(let m=0;m<Ve;m++)for(let _=0;_<ce;_++){let S=m*ce+_;f[S]=(u[m?S-ce:S]+2*u[S]+u[m<Ve-1?S+ce:S])/4}}return Uint8Array.from(f,a=>Math.max(0,Math.min(255,127.5+a/Q_*127.5)))}}function Nf(i,t){let e=i.ways.map(c=>({a:c.a,b:c.b,L:[t(c.p,1)]})),n=new Map,s=i.towns.map(c=>[c.c[0],c.c[1],c.c[2]]),r=Qp(i.towns[12].kai).map(c=>c*100),o=i.frame;e.push({a:11,b:12,sea:!0,L:[t([s[11],[14350,-4100,0],[15100,-5600,0],[17200,-7600,0]],1),t([[o[0]+480,r[1]-650,0],[r[0]-420,r[1]-60,0],[r[0]-60,r[1],0]],1)]});for(let c of e)c.len=c.L.reduce((l,h)=>l+h.len,0);return(c,l)=>{let h=c*16+l;if(n.has(h))return n.get(h);let p=s.map(()=>1e9),y=[],g=new Set([c]);for(p[c]=0;g.size;){let f=-1;for(let u of g)(f<0||p[u]<p[f])&&(f=u);if(g.delete(f),f===l)break;for(let u of e){let a=u.a===f?u.b:u.b===f?u.a:-1;if(a<0)continue;let m=p[f]+u.len;m<p[a]&&(p[a]=m,y[a]=[u,f],g.add(a))}}let d=[];for(let f=l;f!==c&&y[f];f=y[f][1]){let u=y[f][0],a=u.b===y[f][1],m=u.L.map(_=>({p:_,back:a,sea:!!u.sea}));d.unshift(...a?m.reverse():m)}let x={L:d,len:d.reduce((f,u)=>f+u.p.len,0)};return n.set(h,x),x}}var e3=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},n3=.62,i3=.02,s3=i=>i<=0?0:n3*e3(0,.35,i)+i3*i,a1=64,c1=62,r3=.1/4;function l1({R:i,U:t,cam:e,picture:n,texture:s,meshes:r,ask:o}){let c=0,l=0,h=0,p=0,y=null,g=!1,d=null,x=2.6,f=new Uint8Array(a1*c1),u=new oi(f,a1,c1,Yn,hn);u.minFilter=u.magFilter=Ye,u.unpackAlignment=1,u.needsUpdate=!0;let a=S=>{let T=S.uniforms;T.uRise=t.uRise,T.uSurge=t.uSurge;let E=new ci({glslVersion:vi,uniforms:T,vertexShader:S.vertexShader,fragmentShader:S.fragmentShader,defines:{...S.defines,RISE:1}});for(let v of["side","transparent","depthTest","depthWrite","blending","blendSrc","blendDst"])E[v]=S[v];return E},m=()=>d=d||(async()=>{t.uRise={value:s(await n("rise"))},t.uSurge={value:u};let S=new ri;y=r.map(T=>{let E=a(T.material),v=new ln(T.geometry,E);return v.frustumCulled=!1,S.add(v),E}),await i.compileAsync(S,e)})().catch(S=>{throw d=null,S}),_=S=>{S!==g&&(g=S,r.forEach((T,E)=>{let v=T.material;T.material=y[E],y[E]=v}))};return{async to(S,{at:T,cells:E,quick:v}={}){if(await m(),E){for(let A=0;A<f.length;A++)f[A]=Math.round(Math.min(6.375,E[A])/r3);u.needsUpdate=!0}l=Math.max(0,S),p=T||0,x=v||2.6,(l>0||p>0)&&_(!0),o()},ready:m,get on(){return g},get level(){return c},get storm(){return h},step(S,T){if(!g)return;let E=T?1:1-Math.exp(-S*x),v=(A,R)=>Math.abs(R-A)<.004?R:A+(R-A)*E;c=v(c,l),h=v(h,p),t.uRs.value.set(c,s3(Math.max(c,h*3)),h,0),c===0&&h===0&&l===0&&p===0&&(t.uRs.value.set(0,0,0,0),_(!1))}}}var o3=`precision highp float;precision highp sampler2D;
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
}`;function h1(i,t){let e={colour:{value:null},depth:{value:null},pixel:{value:new xe},planes:{value:new xe},proj:{value:new ge},strength:{value:1}},n=new sn,s=new ri,r=new xe;n.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let o=new ln(n,new ci({glslVersion:vi,uniforms:e,defines:{TAPS:t?8:14},depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position;void main(){gl_Position=vec4(position,1.);}",fragmentShader:o3}));o.frustumCulled=!1,s.add(o);let c;return function(h,p,y,g){i.getDrawingBufferSize(r);let{x:d,y:x}=r,f=d*x;if(!g||y>115||f>(t?22e5:62e5)){!g&&c&&(c.dispose(),c=null,e.colour.value=e.depth.value=null),i.render(h,p);return}let u=f>34e5?0:t||f>21e5?2:4;(!c||c.samples!==u)&&(c?.dispose(),c=new pn(d,x,{depthTexture:new ai(d,x),samples:u})),c.setSize(d,x);let a=p.projectionMatrix.elements;e.colour.value=c.texture,e.depth.value=c.depthTexture,e.pixel.value.set(1/d,1/x),e.planes.value.set(p.near,1-p.near/p.far),e.proj.value.set(1/a[0],1/a[5],a[8],a[9]),e.strength.value=Math.min(1,(115-y)/25);let m=i.getRenderTarget();try{i.setRenderTarget(c),i.render(h,p)}finally{i.setRenderTarget(m)}let _={...i.info.render};i.render(s,p),Object.assign(i.info.render,_)}}function u1(i,t,e){let n={uMirror:{value:null},uMirrorVP:{value:new Oe},uMirrorAmount:{value:0}},s=new Pn,r=n.uMirrorVP.value,o=new ot(1,-1,1),c=new ge,l=new ge,h=new xe,p=new Pe,y=new ot,g=[];s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1;let d=null,x=-1/0,f=!1;function u(m,_){let S=s.matrixWorld.makeScale(1,1,-1).setPosition(0,0,2*_).multiply(m.matrixWorld).scale(o);s.position.setFromMatrixPosition(S),s.matrixWorldInverse.copy(S).invert();let T=s.projectionMatrix.copy(m.projectionMatrix),E=T.elements,v=S.elements;E[9]*=-1,c.set(v[2],v[6],v[10],v[14]-_-.001),l.set(Math.sign(c.x),Math.sign(c.y),1,1).applyMatrix4(s.projectionMatrixInverse.copy(T).invert());let A=c.dot(l);return A<1e-5?!1:(c.multiplyScalar(2/A),E[2]=c.x,E[6]=c.y,E[10]=c.z+1,E[14]=c.w,s.projectionMatrixInverse.copy(T).invert(),r.multiplyMatrices(T,s.matrixWorldInverse),!0)}function a(m,_,S,T,E){if(f)return;let v=t.uRs.value.y,A=t.uT.value,R=e?105:180;if(n.uMirrorAmount.value=0,!t.uQuality.value||!S.visible||T>=R||_.position.z<=v+.01){x=-1/0,!t.uQuality.value&&d&&(d.dispose(),d=null,n.uMirror.value=null);return}i.getDrawingBufferSize(h);let b=Math.min(e?.36:.5,(e?420:768)/Math.max(h.x,h.y)),L=Math.max(1,Math.round(h.x*b)),P=Math.max(1,Math.round(h.y*b));if(d||(d=new pn(L,P)),(L!==d.width||P!==d.height)&&(d.setSize(L,P),x=-1/0),E||A-x>=(e?.15:.083)||y.distanceToSquared(_.position)>.01*T*T){if(!u(_,v))return;let C=i.getRenderTarget(),M=i.getClearAlpha(),I=t.uVP.value,O=t.uEye.value;i.getClearColor(p),f=!0;try{for(let V of m.children)V.visible&&(V===S||V.material?.transparent)&&(g.push(V),V.visible=!1);t.uVP.value=r,t.uEye.value=s.position,i.setRenderTarget(d),i.setClearColor(0,0),i.render(m,s),n.uMirror.value=d.texture,x=A,y.copy(_.position)}finally{t.uVP.value=I,t.uEye.value=O;for(let V of g)V.visible=!0;g.length=0,f=!1,i.setRenderTarget(C),i.setClearColor(p,M)}}n.uMirrorAmount.value=Math.min(1,(R-T)/(.4*R))}return{uniforms:n,render:a}}var f1=[[255,106,43],[115,150,242],[255,228,92],[134,232,204]],Df=i=>new URL("../../"+i,import.meta.url).href,re=(i,t,e)=>i+(t-i)*e,Qe=(i,t,e)=>i<t?t:i>e?e:i,Vn=(i,t,e)=>{let n=Qe((e-i)/(t-i),0,1);return n*n*(3-2*n)};async function a3(){let i=await fetch(Df("models/denmark-2.bin"));if(!i.ok||!i.body)throw new Error("map "+i.status);let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={},r=4+e,o=performance.now(),c=async()=>{performance.now()-o>9&&(await new Promise(l=>setTimeout(l)),o=performance.now())};for(let l of n.arrays){await c();let h=l.len,p=l.k==="i"?3:l.k==="s"?2:1;if(l.k==="i"){let g=new Uint8Array(t,r,h),d=new Uint8Array(t,r+h,h),x=new Uint8Array(t,r+2*h,h),f=new Uint16Array(h);r+=3*h;let u=0;for(let a=0;a<h;a++){let m=g[a]|d[a]<<8|x[a]<<16;u+=m>>>1^-(m&1),f[a]=u}s[l.n]=f;continue}let y=new(l.k==="s"?Int16Array:l.k==="b"?Int8Array:Uint8Array)(h*l.c);for(let g=0;g<l.c;g++){let d=0,x=g,f=new Uint8Array(t,r,h),u=p===2?new Uint8Array(t,r+h,h):null;r+=h*p;for(let a=0;a<h;a++,x+=l.c){let m=u?f[a]|u[a]<<8:f[a];d+=m>>>1^-(m&1),y[x]=d}}s[l.n]=y}return{H:n,A:s}}async function Ra(i){for(let t of["avif","webp"])try{let e=new Image;return e.decoding="async",e.src=Df(`img/game/world/${i}.${t}`),await e.decode(),e}catch{}throw new Error("picture "+i)}var c3=i=>{let t=e=>Math.pow(parseInt(i.slice(e,e+2),16)/255,2.2);return[t(1),t(3),t(5)]},ls={sun:[-.55,-.5,.67],sunC:[2.55,2.28,1.86],sky:[.62,.76,.98],gnd:[.36,.33,.26],haze:[.66,.79,.9]},mh={sun:[-.46,-.44,.77],sunC:[.13,.17,.3],sky:[.052,.078,.155],gnd:[.028,.032,.05],haze:[.03,.05,.095]},gh=[[0,0,.95],[0,0,.95],[0,0,.95],[0,0,.95],[-1,0,.95],[2,2,.95],[-1,1.5,.95],[-4,1,.65],[0,0,.95],[3.5,-3.5,.95],[-2.5,.5,.95],[-3,3,.85],[2,3,.95]],vh=[[-150,150,9],[-95,-150,8],[60,150,8],[175,40,9],[70,-20,6.5],[-10,-155,8],[-170,20,8]];async function M5(i,t={}){let e=!!t.small,[{H:n,A:s},r,o,c]=await Promise.all([a3(),Ra("mask"),Ra("base"),Ra("sea")]);{let w=s["m.I"],D=n.models.townhall.i[0]+54;w.fill(w[D],D,D+12),J0(n,s);let k=fm(n,s);gm(k),i1(k),Om(k),jp(k),rm(k),lm(k),Wm(k),Zm(k),Fm(k),k.done()}let l=new Yl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});l.outputColorSpace=rr,l.autoClear=!0,l.setClearColor(10470614,1),l.info.autoReset=!0,l.sortObjects=!0;let h=l.getContext(),p={...n.map,hub:{}};for(let w in n.models)n.models[w].hub&&(p.hub[w]=n.models[w].hub);p.ccs=[[-118,96],[-150,30],[-96,150]];let y=new Float32Array(13),g=new Float32Array(13).fill(1),d=new Float32Array(13).fill(1),x=w=>new ot(...w),f={uQuality:{value:t.high===!1?0:1},uT:{value:0},uGo:{value:0},uMix:{value:t.night?1:0},uPx:{value:1},uSun:{value:x(ls.sun).normalize()},uSunC:{value:x(ls.sunC)},uSkyC:{value:x(ls.sky)},uGndC:{value:x(ls.gnd)},uHaze:{value:x(ls.haze)},uEye:{value:new ot},uFog:{value:new xe(300,900)},uShF:{value:new Oe},uShN:{value:new Oe},uShP:{value:new ge(1/2048,0,9e-4,.12)},uMapF:{value:null},uMapN:{value:null},uCloud:{value:vh.map(()=>new ge)},uVP:{value:new Oe},uLight:{value:new Float32Array(14)},uRight:{value:new ot},uUp:{value:new ot},uWind:{value:new xe(.94,-.34)},uScale:{value:new ot(450,450,8)},uBox:{value:new ge(-190,-172,200,205)},uBoxS:{value:new ge(-430,-330,440,232)},uSel:{value:0},uFar:{value:0},uRs:{value:new ge},uTown:{value:p.towns.map(w=>new ge(w.c[0]/100,w.c[1]/100,4,0))},uSwell:{value:gh.map(x)},uNear:{value:1},uFrame:{value:new ge(...p.frame.map(w=>w/100))},uWay:{value:Array.from({length:15},()=>new ge)},uLink:{value:new Float32Array(32)},uFlow:{value:new Float32Array(32)},uCl:{value:1},uLev:{value:new Float32Array(13).fill(-1)},uPaint:{value:0},uHov:{value:-1},uReal:{value:0},uOld:{value:0},uRealK:{value:1},uYa:{value:new ge},uYb:{value:new xe},uFl:{value:new ge(0,0,0,100)},uFk:{value:new xe}};f.uStill={value:t.still?1:0};let u=(w,D,k,N)=>{let F=new On(w);return F.format=D,F.flipY=!1,F.colorSpace=ui,F.minFilter=k?gi:Ye,F.magFilter=Ye,F.generateMipmaps=!!k,F.anisotropy=e?1:2,F.needsUpdate=!0,F};f.uMask={value:u(r,Yn,!0)},f.uBase={value:u(o,In,!0)},f.uSea={value:u(c,Yn,!1)},f.uColour={value:null},f.uRelief={value:null},f.uDome={value:null},f.uScans={value:0},f.uSkyReady={value:0},f.uLens={value:new Oe};let a;async function m(w){let D=new Image;D.decoding="async",D.src=Df(w),await D.decode();let k=u(D,In,!0);return k.anisotropy=e?2:4,k}function _(){return a??(a=Promise.all([Promise.all([m("img/game/world/colour.webp"),m("img/game/world/relief.webp")]).then(([w,D])=>{f.uColour.value=w,f.uRelief.value=D,f.uScans.value=1,Se()},()=>{}),m("img/game/world/sky.webp").then(w=>{w.wrapS=Es,f.uDome.value=w,f.uSkyReady.value=1,Se()},()=>{})]))}let S=new Float32Array(512);n.pal.forEach((w,D)=>S.set([...c3(w),1],D*4));let T=new oi(S,128,1,In,hi);T.needsUpdate=!0,f.uPal={value:T};let E=new is(new ot,1e5),v=new ri,A=new ri,R=(w,D,k={})=>new ci({glslVersion:vi,uniforms:f,vertexShader:w,fragmentShader:D,...k}),b={transparent:!0,depthWrite:!1,blending:nl,blendSrc:il,blendDst:na},L=(w,D,k=0,N=ln,F=v)=>{w.boundingSphere=E;let H=new N(w,D);return H.frustumCulled=!1,H.renderOrder=k,H.matrixAutoUpdate=!1,F.add(H),H},P=(w,D)=>{let k=new pn(D,D,{format:In,type:hn,minFilter:gi,magFilter:Ye,wrapS:Es,wrapT:Es,generateMipmaps:!0,depthBuffer:!1});k.texture.anisotropy=e?1:2,k.texture.colorSpace=ui;let N=new sn;N.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let F=new ri;return L(N,R(Jl,w,{depthTest:!1,depthWrite:!1,uniforms:{}}),0,ln,F),l.setRenderTarget(k),l.render(F,M),l.setRenderTarget(null),k.texture},C=(w,D,k)=>R(w,D,{side:Sn,uniforms:{...f,...k}}),M=new Pn(27,1,1,4e3);M.up.set(0,0,1),f.uSurface={value:P(nf,512)};let I=new sn;I.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let O=L(I,R(Jl,np,{depthWrite:!1,depthTest:!1}),-2);O.visible=!1,f.uTile={value:P(Lp,1024)},f.uWave={value:P(Op,512)},f.uCrown={value:P(Np,512)},f.uCoast={value:null},f.uHigh={value:null};let V=512,X=Math.round(512*377/390),Y=new Uint8Array(V*X),Q=new oi(Y,V,X,Yn,hn);Q.minFilter=Q.magFilter=Ye,Q.unpackAlignment=1,Q.needsUpdate=!0,f.uSelT={value:Q};let nt=1024,ft=990,W=new Uint8Array(nt*ft),z=new oi(W,nt,ft,Yn,hn);z.minFilter=z.magFilter=un,z.unpackAlignment=1,f.uAreaT={value:z};let Z=!1,lt=new Uint8Array(ce*Ve*2),pt=new oi(lt,ce,Ve,Ri,hn);pt.minFilter=pt.magFilter=Ye,pt.unpackAlignment=1,pt.needsUpdate=!0,f.uRealT={value:pt},f.uRealG={value:0},f.uOldT={value:new oi(new Uint8Array(4),1,1)};let yt=new Uint8Array(ce*Ve*8),gt=new oi(yt,ce,Ve*2,In,hn);gt.minFilter=gt.magFilter=Ye,gt.needsUpdate=!0,f.uFourT={value:gt},f.uFour={value:0},f.uFourK={value:1},f.uFourC={value:f1.map(w=>new ot(...w.map(D=>Math.pow(D/255,2.2)*1.25)))},f.uOldT.value.needsUpdate=!0;function Lt(){Z||(Z=!0,p.areas.forEach((w,D)=>{for(let k of w)for(let N=0;N<ft;N++){let F=205-(N+.5)/ft*377,H=[];for(let G=0,tt=k.length/2,$=tt-1;G<tt;$=G++){let j=k[2*$+1]/10,it=k[2*G+1]/10;j>F!=it>F&&H.push((k[2*$]+(k[2*G]-k[2*$])*(F-j)/(it-j))/10)}H.sort((G,tt)=>G-tt);for(let G=0;G+1<H.length;G+=2)for(let tt=Math.max(0,Math.ceil((H[G]+190)/390*nt-.5));tt<=Math.min(nt-1,Math.floor((H[G+1]+190)/390*nt-.5));tt++)W[N*nt+tt]=D+1}}),z.needsUpdate=!0)}let Tt=(w,D)=>new be(w,D,!0),Xt=(w,D)=>new be(w,D,!0),ie=(w,D,k)=>new ci({glslVersion:vi,uniforms:{...f,uVP:Zt,...k},vertexShader:D,fragmentShader:D===ga?op:of,defines:w,side:Sn,colorWrite:!1}),Zt={value:new Oe},ye=new ri,Ee=[];for(let[w,D]of[["dk",0],["nb",1]]){let k=new sn;k.setIndex(new be(s[w+".I"],1)),k.setAttribute("position",Tt(s[w+".P"],3)),k.setAttribute("aN",Xt(s[w+".N"],2)),k.setAttribute("aS",Tt(s[w+".S"],1));let N=D?{QUIET:1}:{};{let St=L(k,R(va,af,{defines:N}),1);D||Ee.push(St)}L(k,R(Dp,Fp,{depthTest:!1,depthWrite:!1,side:Sn}),0,ln,ye),D||L(k,ie({},va),0,ln,A);let F=s[w+".E"],H=s[w+".P"],G=F.length/2,tt=new Float32Array(G*12),$=new Float32Array(G*12),j=new Uint32Array(G*6),it=[450/32767,450/32767,8/32767];for(let St=0;St<G;St++){let wt=F[2*St]*3,Et=F[2*St+1]*3,Ft=H[wt]*it[0],Kt=H[wt+1]*it[1],jt=H[wt+2]*it[2],$t=H[Et]*it[0],Me=H[Et+1]*it[1],Fe=H[Et+2]*it[2],Ue=Math.hypot($t-Ft,Me-Kt)||1,Xe=(Me-Kt)/Ue,en=(Ft-$t)/Ue;tt.set([Ft,Kt,jt,$t,Me,Fe,$t,Me,-.3,Ft,Kt,-.3],St*12);for(let je=0;je<4;je++)$.set([Xe,en,.12],St*12+je*3);j.set([St*4,St*4+2,St*4+1,St*4,St*4+3,St*4+2],St*6)}let J=new sn;J.setIndex(new be(j,1)),J.setAttribute("position",new be(tt,3)),J.setAttribute("aW",new be($,3));let st={...f,uScale:{value:new ot(1,1,1)}},dt=L(J,new ci({glslVersion:vi,uniforms:st,vertexShader:va.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:af,defines:{...N,WALL:1},side:Sn}),1);D||Ee.push(dt),D||L(J,new ci({glslVersion:vi,uniforms:{...st,uVP:Zt},vertexShader:va.replace("in vec2 aN;in float aS;","").replace("vS=aS*1.7;","vS=1.;"),fragmentShader:of,defines:{WALL:1},side:Sn,colorWrite:!1}),0,ln,A)}let Ge=null,oe=null,Ke=(w,D)=>{let F=f.uBox.value;oe||(oe=new Uint8Array(1024*990*4),l.setRenderTarget(Ge),h.readPixels(0,0,1024,990,h.RGBA,h.UNSIGNED_BYTE,oe),l.setRenderTarget(null));let H=Math.floor((w-F.x)/(F.z-F.x)*1024),G=Math.floor((F.w-D)/(F.w-F.y)*990);return H>=0&&G>=0&&H<1024&&G<990&&oe[4*(G*1024+H)]>127},on=(w,D)=>{let k=Math.ceil(Math.hypot(D[0]-w[0],D[1]-w[1])/.3);for(let N=0;N<=k;N++)if(!Ke(w[0]+(D[0]-w[0])*N/k,w[1]+(D[1]-w[1])*N/k))return!1;return!0};{let w=tt=>{let $=new pn(1024,990,{format:tt,type:hn,minFilter:Ye,magFilter:Ye,depthBuffer:!1});return $.texture.colorSpace=ui,$},D=w(Ri),k=w(Yn),N=w(Yn),F=new sn;F.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let H={uIn:{value:null},uStep:{value:new xe}},G=new ri;L(F,R(Jl,Up,{depthTest:!1,depthWrite:!1,uniforms:H}),0,ln,G),l.setClearColor(0,1),l.setRenderTarget(D),l.clear(),l.render(ye,M);for(let[tt,$,j,it]of[[D,N,1/1024,0],[N,k,0,1/990]])H.uIn.value=tt.texture,H.uStep.value.set(j,it),l.setRenderTarget($),l.render(G,M);l.setRenderTarget(null),l.setClearColor(10470614,1),f.uCoast.value=k.texture,f.uHigh.value=D.texture,Ge=D,N.dispose()}let yn=u1(l,f,e),Gn=h1(l,e),Nn;{let w=new sn,D=2600;w.setAttribute("position",new be(new Float32Array([-D,-D,0,D,-D,0,D,D,0,-D,D,0]),3)),w.setIndex([0,1,2,0,2,3]),Nn=L(w,R(ap,cp,{uniforms:{...f,...yn.uniforms}}),2),Ee.push(Nn)}let rt=Tt(s["m.P"],3),Kn=Xt(s["m.N"],2),$e=new be(s["m.C"],1),Ze=new be(s["m.K"],1),Vt=Tt(s["m.S"],1),fn=new be(s["m.U"],2),ae=s["m.I"],he={indWheel:"2.75",sails:"0.75",blades:"1.15",vanes:"1.7",wheel:"0.9"},q=new Set(["sailship","steamship","motorship","cargo","greenship","ferry","fishing"]),U=new Set(["snowman","fir"]),ct={},Ct=(w,D)=>{let k=he[w]?w:q.has(w)?"float":U.has(w)?"cold":D?"moves":"solid";return ct[k]||(ct[k]=[k==="solid"?{}:k==="float"?{FLOATS:1}:k==="cold"?{WINTER:1,MOVES:1}:k==="moves"?{MOVES:1}:{ROTOR:he[w],...w==="wheel"?{WHEEL:1}:w==="indWheel"?{COG:1}:{}}].map(N=>[R(ga,ip,{defines:N,side:Sn}),ie(N,ga)])[0])},ut={};function It(w,D,k){let N=n.models[w],F=new Gi;F.setIndex(new be(ae.subarray(N.i[0],N.i[0]+N.i[1]),1)),F.setAttribute("position",rt),F.setAttribute("aN",Kn),F.setAttribute("aC",$e),F.setAttribute("aK",Ze),F.setAttribute("aS",Vt),F.setAttribute("aU",fn);let H=(j,it,J,st)=>{let dt=new Is(it,J,st);return dt.setUsage(so),F.setAttribute(j,dt),dt},G={n:w,cap:D,g:F,cut:H("iBuild",new Float32Array(D),1),P:H("iP",new Float32Array(D*4),4),R:H("iR",new Float32Array(D*4),4),A:H("iA",new Uint8Array(D*4),4,!0),B:H("iB",new Uint8Array(D*4),4,!0),c:0},[tt,$]=w==="cloud"?[R(ga,Ip,b),null]:Ct(w,k);return G.m=L(F,tt,w==="cloud"?9:0),$&&(!q.has(w)&&!k||/^(arch|street|ind|site)/.test(w))&&(G.d=L(F,$,0,ln,A)),F.instanceCount=0,ut[w]=G}let kt=new Set(["mill","sails","watermill","wheel","hydro","power1","coal","oilst","gasst","woodst","h2st","tower","towersea","blades","tower0","vanes","solar","battery","electro","efuel","ammonia","capture","dac","biogas","platform","sailship","steamship","motorship","cargo","greenship","ferry","fishing","tree1","tree2","pine","farm","nuclear","abroad","solheat","geo","soec","char","arc","pyro","split"]),mt=(w,D,k,N,F,H,G,tt,$,j,it,J)=>{if(w.c>=w.cap)return;kt.has(w.n)&&(it+=32);let st=w.c++;w.P.array.set([D,k,N,F],st*4),w.R.array.set([Math.cos(H),Math.sin(H),G,tt],st*4),w.A.array.set([$[0]*255,$[1]*255,$[2]*255,J*255],st*4),w.B.array.set([j[0]*255,j[1]*255,j[2]*255,it],st*4)},bt=["position","aN","aC","aK","aS","aU"],Ot=w=>{v.remove(w.m),w.d&&A.remove(w.d),w.g.setIndex(null);for(let D of bt)w.g.deleteAttribute(D);w.g.dispose()},K=w=>{w.g.instanceCount=w.c;for(let D of["P","R","A","B"])w[D].needsUpdate=!0;w.m.visible=w.c>0,w.d&&(w.d.visible=w.c>0)},_t=()=>{let w=new Gi;return w.setAttribute("position",new be(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),w.setIndex([0,1,2,0,2,3]),w},xt=(w,D,k,N,F)=>{let H=new Is(F?new Uint8Array(k*N):new Float32Array(k*N),N,!!F);return H.setUsage(so),w.setAttribute(D,H),H},Nt=new Gi;Nt.setAttribute("position",new be(new Float32Array([-1.02,-1.02,0,0,-1.02,0,0,0,0,-1.02,0,0]),3)),Nt.setIndex([0,1,2,0,2,3]);let Pt=1800,Ut=xt(Nt,"iP",Pt,4),ee=xt(Nt,"iR",Pt,4),_e=xt(Nt,"iA",Pt,4,!0);Ee.push(L(Nt,R(mp,gp,{...b}),3));{let w=[],D=[],k=[];p.ways.forEach((F,H)=>{let G=(it,J)=>{let st=p.towns[J].c,dt=Math.ceil(Math.hypot(st[0]-it[0],st[1]-it[1])/60);return Array.from({length:dt},(St,wt)=>[re(it[0],st[0],(wt+1)/dt),re(it[1],st[1],(wt+1)/dt),it[2],0])},tt=F.p.length,$=G(F.p[0],F.a).reverse(),j=[...$,...F.p,...G(F.p[tt-1],F.b)];for(let[it,J,st]of[[0,.3,0],[.78,.27,1]]){let dt=st?j:F.p,St=Ft=>st?Ft<=$.length?16*(F.a+1):Ft>=$.length+tt-1?16*(F.b+1):0:0,wt=-1,Et=0;for(let Ft=0;Ft<dt.length;Ft++){let Kt=dt[Math.max(0,Ft-1)],jt=dt[Math.min(dt.length-1,Ft+1)],$t=dt[Ft],Me=jt[0]-Kt[0],Fe=jt[1]-Kt[1],Ue=Math.hypot(Me,Fe)||1;Me/=Ue,Fe/=Ue,Ft&&(Et+=Math.hypot($t[0]-dt[Ft-1][0],$t[1]-dt[Ft-1][1])/100);let Xe=$t[0]/100-Fe*it,en=$t[1]/100+Me*it,je=$t[2]/100+($t[3]?.1:.045),Ne=w.length/3,Fi=$t[3]?3:0;w.push(Xe+Fe*J,en-Me*J,je,Xe-Fe*J,en+Me*J,je),D.push(Et,-1,H+St(Ft),st,Et,1,H+St(Ft),st),wt>=0&&!($t[3]&&dt[Ft-1][3]&&!1)&&k.push(wt,Ne,Ne+1,wt,Ne+1,wt+1),wt=Ne}}});let N=new sn;N.setAttribute("position",new be(new Float32Array(w),3)),N.setAttribute("aW",new be(new Float32Array(D),4)),N.setIndex(k),Ee.push(L(N,R(vp,xp,{...b,side:Sn}),4))}let Rt=[];{let w=[],D=[],k=[],N=[],F=[];p.cables.forEach((tt,$)=>{let j=0;for(let[it,...J]of tt.s){let st=it===1,dt=J.map(wt=>[wt[0]/100,wt[1]/100,wt[2]/100]),St=(wt,Et,Ft,Kt,jt,$t)=>{let Me=Et[0]-wt[0],Fe=Et[1]-wt[1],Ue=Math.hypot(Me,Fe)||1,Xe=st?.22:.34,en=Fe/Ue*Xe,je=-Me/Ue*Xe,Ne=k.length/3;k.push(wt[0]+en,wt[1]+je,Ft,wt[0]-en,wt[1]-je,Ft,Et[0]+en,Et[1]+je,Kt,Et[0]-en,Et[1]-je,Kt),N.push(j,-1,$,jt,j,1,$,jt,j+Ue,-1,$,$t,j+Ue,1,$,$t),F.push(Ne,Ne+2,Ne+3,Ne,Ne+3,Ne+1),j+=Ue};if(st){dt.forEach((wt,Et)=>{let Ft=dt[Math.max(0,Et-1)],Kt=dt[Math.min(dt.length-1,Et+1)];Rt.push([$,wt[0],wt[1],wt[2],Math.atan2(Kt[1]-Ft[1],Kt[0]-Ft[0])+Math.PI/2])});for(let wt=1;wt<dt.length;wt++){let Et=dt[wt-1],Ft=dt[wt],Kt=Ft[0]-Et[0],jt=Ft[1]-Et[1],$t=Math.hypot(Kt,jt)||1,Me=6;for(let Fe of[-.34,.34]){let Ue=-jt/$t*Fe,Xe=Kt/$t*Fe;for(let en=0;en<Me;en++){let je=en/Me,Ne=(en+1)/Me,Fi=Dr=>re(Et[2],Ft[2],Dr)+.93-4*.3*Dr*(1-Dr);w.push(Et[0]+Kt*je+Ue,Et[1]+jt*je+Xe,Fi(je),Et[0]+Kt*Ne+Ue,Et[1]+jt*Ne+Xe,Fi(Ne)),D.push($,$)}}for(let Fe=0;Fe<4;Fe++){let Ue=Fe/4,Xe=(Fe+1)/4,en=Fi=>re(Et[2],Ft[2],Fi)+1-4*.3*Fi*(1-Fi),je=[Et[0]+Kt*Ue,Et[1]+jt*Ue],Ne=[Et[0]+Kt*Xe,Et[1]+jt*Xe];St(je,Ne,en(Ue),en(Xe),1,1)}}}else{let wt=dt[0],Et=dt[1],Ft=Math.max(1,Math.round(Math.hypot(Et[0]-wt[0],Et[1]-wt[1])/4)),Kt=it===2||tt.e&&tt.s.indexOf(tt.s.find(jt=>jt[1]===J[0]))>0;for(let jt=0;jt<Ft;jt++){let $t=jt/Ft,Me=(jt+1)/Ft;St([re(wt[0],Et[0],$t),re(wt[1],Et[1],$t)],[re(wt[0],Et[0],Me),re(wt[1],Et[1],Me)],.06,.06,Kt?1-$t:1,Kt?1-Me:1)}}}});let H=new sn;H.setAttribute("position",new be(new Float32Array(w),3)),H.setAttribute("aL",new be(new Float32Array(D),1)),L(H,R(yp,_p,b),5,Ko);let G=new sn;G.setAttribute("position",new be(new Float32Array(k),3)),G.setAttribute("aF",new be(new Float32Array(N),4)),G.setIndex(F),L(G,R(Mp,Sp,{...b,side:Sn}),6)}let te=_t(),ve=e?1300:3600,Gt=xt(te,"iS",ve,4),De=xt(te,"iQ",ve,4);L(te,R(bp,wp,b),8),te.instanceCount=0;let an=_t(),_i=320,vo=xt(an,"iS",_i,4);L(an,R(Tp,Ap,b),4.5),an.instanceCount=0;let hs=0,Hn=(w,D,k,N)=>{hs<_i&&vo.array.set([w,D,k,N],4*hs++)},Hs=_t(),xo=420,Li=xt(Hs,"iS",xo,4);L(Hs,R(Rp,Pp,{...b,depthTest:!1}),7),Hs.instanceCount=0;let us=_t(),yo=xt(us,"iS",160,4),_o=xt(us,"iQ",160,4),Ws=L(us,R(up,fp,b),6.5),Mo=0,Mi=(w=>{let D=new Gi,k=[],N=[];for(let F=0;F<=w;F++)for(let H=0;H<=w;H++)if(k.push(2*H/w-1,2*F/w-1,0),H<w&&F<w){let G=F*(w+1)+H;N.push(G,G+1,G+w+2,G,G+w+2,G+w+1)}return D.setAttribute("position",new be(new Float32Array(k),3)),D.setIndex(N),D})(e?8:12),Pa=e?700:1e3,So=xt(Mi,"iS",Pa,4),bo=xt(Mi,"iQ",Pa,4),_r=L(Mi,R(dp,pp,b),6.3),qs=null;Mi.instanceCount=0,_r.visible=!1,Ee.push(_r);let Mr=_t(),Sr=xt(Mr,"iS",64,4),B=xt(Mr,"iQ",64,4),et=L(Mr,R(lp,hp,b),2.5);Ws.visible=et.visible=!1;let vt=e?300:520,at=_t(),ht=xt(at,"iS",vt,4);for(let w=0;w<vt;w++)ht.array.set([Mt(w,61),Mt(w,62),Mt(w,63),Mt(w,64)],w*4);ht.needsUpdate=!0,at.instanceCount=vt;let Bt=L(at,R(Ep,Cp,{...b,depthTest:!1}),10);Bt.visible=!1;let Yt=p.trees,zt=Yt.length/4;for(let[w,D]of["tree1","tree2","pine"].entries()){let k=[];for(let N=0;N<zt;N++)Yt[4*N+3]===w&&(!e||N%2===0)&&k.push(N);It(("woods"+w in ut,D),k.length+1500),ut["w"+w]={m:D,L:k}}let Ht=It("cloud",vh.length);vh.forEach((w,D)=>mt(Ht,w[0],w[1],e?17:18,w[2]/4,Mt(D,3)*.5-.25,-9,0,Dt,Dt,13,Mt(D,1))),K(Ht);let Qt=w=>{let D=new pn(w,w,{format:Yn,type:hn,minFilter:un,magFilter:un,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});return D.depthTexture=new ai(w,w,Us),D.depthTexture.compareFunction=ha,D.depthTexture.minFilter=D.depthTexture.magFilter=Ye,D},ue=e?2048:4096,we=2048,Jt=Qt(ue),Te=Qt(we);f.uMapF.value=Jt.depthTexture,f.uMapN.value=Te.depthTexture;let qe=new ot,ke=new ot,Ie=new ot;function mn(w,D,k,N,F,H){Ie.copy(f.uSun.value),qe.crossVectors(new ot(0,0,1),Ie).normalize(),ke.crossVectors(Ie,qe);let G=new ot(D,k,1),tt=N*(N>100?.86:.8),$=new Oe().set(qe.x/N,qe.y/N,qe.z/N,-G.dot(qe)/N,ke.x/tt,ke.y/tt,ke.z/tt,-G.dot(ke)/tt,-Ie.x/F,-Ie.y/F,-Ie.z/F,G.dot(Ie)/F,0,0,0,1);Zt.value.copy($),H.copy(new Oe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply($)),l.setRenderTarget(w),l.clear(),l.render(A,M),l.setRenderTarget(null)}let Wt=null,_n=-9,de=2,Ni=-1;mn(Te,0,0,40,60,f.uShN.value);function Tn(w){(de>1||w)&&(mn(Jt,-17,18,212,330,f.uShF.value),f.uShP.value.w=424/ue*1.4,_n=f.uT.value),At.d<18&&f.uT.value-(Wt?.time??-1)>.055&&(de=Math.max(de,1));let D=At.d<190?{x:At.x,y:At.y,h:Qe(At.d*.61+2,4.6,62),time:f.uT.value}:null;D?(w||de||!Wt||Math.hypot(D.x-Wt.x,D.y-Wt.y)>Wt.h*.16||Math.abs(D.h/Wt.h-1)>.22)&&(Wt=D,mn(Te,Wt.x,Wt.y,Wt.h,60,f.uShN.value),f.uShP.value.set(1/we,Wt.h*2/we*1.35,re(84e-6,.0011,Vn(6,25,Wt.h)),f.uShP.value.w)):(f.uShP.value.y=0,Wt=null),de=0}let tn=new Map,Wn=new Map,Rn=[],Ce=[],gn=[],se=null,Be=[],dn=new Set,An=[],wo=Um(),Ff=qm({HANDS:ba,STAND:fi,WALK:Yi,WORK:mr});function d1(w,D=0,k=!1,N=null,F=[]){let H=new Map;for(let{town:J,kind:st,project:dt}of F){let St=w.areas[J],wt=St.districts||[];St.districts=[...wt,st];let Et=St.districts.filter(Ft=>Ft===st).length;H.set("district"+J+"."+st+Et,{town:J,kind:st,project:dt})}w.areas.forEach((J,st)=>{!J.districts?.length||p.towns[st].core||am(p,p.towns[st],(dt,St)=>{if(!Ke(dt,St))return 0;let wt=f.uBox.value,Et=Math.floor((dt-wt.x)/(wt.z-wt.x)*1024),Ft=Math.floor((wt.w-St)/(wt.w-wt.y)*990);return oe[4*(Ft*1024+Et)+1]*8/255})});let G=f.uT.value,tt=mf(p,w,e),$=new Set,j=J=>{if(!D)return-9;let st=Mt(J.length*31+J.charCodeAt(J.length-1)*7+J.charCodeAt(1)*13+J.charCodeAt(J.length>>1)*17,5),dt=w.pace&&Gs.exec(J);return G+.1+(dt&&dt[1]!=="ccs"?w.pace[+dt[2]]*(.15+.85*st):st)*D};for(let J of tt.out){$.add(J.key);let st=tn.get(J.key);if(H.size&&/^(?:trim)?district/.test(J.key)&&[...H.keys()].some(St=>J.key.startsWith(St)||J.key.startsWith("trim"+St))){tn.set(J.key,{...J,t0:1e9,t1:-2});continue}if(st&&st.m===J.m&&Math.hypot(st.x-J.x,st.y-J.y)<.02){if(st.s=J.s,st.a=J.a,st.A=J.A,st.B=J.B,!k&&st.t1<0){let St=st.cut&&st.cut.attr.array[st.cut.at]>0;st.t0=St?G-.75:j(J.key),(St||!D)&&(st.t1=0)}continue}if(k&&Gs.test(J.key)&&!dn.has(J.key)){st&&(st.t1=.001,Rn.push(st)),tn.set(J.key,{...J,t0:1e9,t1:-(D?G+2:2)});continue}let dt=j(J.key);st&&(st.t1=D?dt:.001,Rn.push(st)),tn.set(J.key,{...J,t0:dt,t1:0})}if(k||(dn=new Set($)),N){for(let J of mf(p,N,e).out)if(Gs.test(J.key)&&!$.has(J.key)){$.add(J.key);let st=tn.get(J.key);if(st&&st.t1<0){st.x=J.x,st.y=J.y,st.z=J.z,st.s=J.s;continue}st&&(st.t1=.001,Rn.push(st)),tn.set(J.key,{...J,t0:1e9,t1:-(D?G+2:2)})}}for(let[J,st]of tn)$.has(J)||(D&&(st.t1<0&&(st.t0=-9),st.t1=st.t1<0||k?G+.02:j(J),Rn.push(st)),tn.delete(J));_h=k||D||N?y1():[],Rn=D?Rn.filter(J=>J.t1>G-1):[];let it=new Set;for(let J of tt.plots){it.add(J.key);let st=Wn.get(J.key);st?Object.assign(st,J):Wn.set(J.key,{...J,t0:D?j(J.key)*1-.1:-9})}for(let J of Wn.keys())it.has(J)||Wn.delete(J);se=w,Ce=tt.smoke,gn=tt.glow,w.areas.forEach((J,st)=>{y[st]=J.light,f.uLight.value[st]=J.light*g[st];let dt=p.towns[st],St=J.districts?.length?Xi(dt,J):Math.max(2,Math.round((dt.core||dt.b.length)*[.28,.42,.56,.7,.86,.95,1][J.age])),wt=0;for(let Et=0;Et<Math.min(St,dt.b.length);Et++)wt=Math.max(wt,Math.hypot(dt.b[Et][0]-dt.c[0],dt.b[Et][1]-dt.c[1])/100);f.uTown.value[st].z=wt+1.5,f.uTown.value[st].w=Qe((J.age-1)/3,0,.8)}),f.uLight.value[13]=.7,p.ways.forEach((J,st)=>{let dt=w.areas[J.a],St=w.areas[J.b];f.uWay.value[st].set(dt.rail&&St.rail?1:0,dt.cars&&St.cars?2:1,0,1)});for(let J=0;J<32;J++)f.uLink.value[J]=w.links[J]?1:0,f.uFlow.value[J]=w.flows[J]||0;An=Jm(tn,Zn,H),Ff.set(tn,w),wo.set(tn,Wn),Uf(),v1(),de=2,Se()}let br=0;function Uf(){let w={};for(let F of tn.values())(w[F.m]=w[F.m]||[]).push(F);for(let F of Rn)(w[F.m]=w[F.m]||[]).push(F);Rt.forEach(([F,H,G,tt,$])=>{se.links[F]&&(w[se.t<8?"pole":"pylon"]=w[se.t<8?"pole":"pylon"]||[]).push({x:H,y:G,z:tt,s:se.t<8?1.5:1,a:$,t0:-9,t1:0,A:Dt,B:Dt,t:13,seed:.5})}),["w0","w1","w2"].forEach(F=>{let{m:H,L:G}=ut[F];w[H]=w[H]||[]});for(let F in w){let H=ut[F],G=w[F],tt=F==="tree1"?ut.w0.L:F==="tree2"?ut.w1.L:F==="pine"?ut.w2.L:null,$=G.length+(tt?tt.length:0);if((!H||H.cap<$)&&(H&&H.g&&Ot(H),H=It(F,Math.ceil($*1.5)+8)),H.c=0,tt)for(let j of tt)mt(H,Yt[4*j]/100,Yt[4*j+1]/100,Yt[4*j+2]/100-.03,1.25+.75*Mt(j,2),0,-9,0,Dt,Dt,13,Mt(j,3));for(let j of G)j.t0>=1e8&&(j.cut={attr:H.cut,at:H.c},H.cut.array[H.c]=0,H.cut.needsUpdate=!0),mt(H,j.x,j.y,j.z,j.s,j.a,j.t0,j.t1,j.A,j.B,j.t,j.seed),br=Math.max(br,j.t0<1e8?j.t0+1.2:-j.t1,j.t1+.6);K(H)}for(let F in ut){let H=ut[F];H.g&&!w[F]&&F!=="cloud"&&!H.dyn&&(H.c=0,K(H))}let D=0;for(let F of Wn.values()){if(D>=Pt)break;Ut.array.set([F.x-F.s*0,F.y,F.z,F.s],D*4),ee.array.set([Math.cos(F.a),Math.sin(F.a),F.t0,0],D*4),_e.array.set([F.age,F.zone,F.seed*255,F.t],D*4),D++}Nt.instanceCount=D,Ut.needsUpdate=ee.needsUpdate=_e.needsUpdate=!0,D=0;let k=e?8:12;for(let F of Ce){let H=F.m?n.models[F.m].smoke||(F.m==="workshop"?[[.3,.4,1.36,.07]]:[]):[[0,0,0,F.r]];for(let G of H){let tt=Math.cos(F.a||0),$=Math.sin(F.a||0),j=F.s||1,it=F.x+(G[0]*tt-G[1]*$)*j,J=F.y+(G[0]*$+G[1]*tt)*j,st=F.z+G[2]*j,dt=Mt(D,9);for(let St=0;St<k&&D<ve;St++)Gt.array.set([it,J,st,G[3]*j*1.7],D*4),De.array.set([Math.min(1,F.p),F.d||0,St/k,(F.i??13)+Math.min(.999,dt)],D*4),D++}}te.instanceCount=D,Gt.needsUpdate=De.needsUpdate=!0,D=0;for(let F of gn){if(D>=xo)break;Li.array.set(F,D*4),D++}Hs.instanceCount=D,Li.needsUpdate=!0;let N=Xm(tn,Zn,f.uT.value,yo.array,_o.array);if(Mo=N.end,us.instanceCount=N.count,N.count&&(yo.needsUpdate=_o.needsUpdate=!0),qs||_r.visible){qs&&e1(An,qs);let F=qs?n1(An,Zn,So.array,bo.array):0;Mi.instanceCount=F,_r.visible=F>0,F&&(So.needsUpdate=bo.needsUpdate=!0)}}let To=(w,D)=>{let k=[0];for(let N=1;N<w.length;N++)k.push(k[N-1]+Math.hypot(w[N][0]-w[N-1][0],w[N][1]-w[N-1][1])/100);return{Q:w,L:k,len:k[k.length-1],z:D}},p1=p.lanes.map(w=>To(w)),m1=p.port.map(w=>To(w.p)),g1=p.ways.map(w=>To(w.p,1)),Xs=(w,D,k=0)=>{let N=w.L;D=Qe(D,0,w.len-.001);let F=0,H=N.length-1;for(;H-F>1;){let st=F+H>>1;N[st]<=D?F=st:H=st}let G=w.Q[F],tt=w.Q[F+1],$=(D-N[F])/(N[F+1]-N[F]||1),j=tt[0]-G[0],it=tt[1]-G[1],J=Math.hypot(j,it)||1;return[(G[0]+j*$)/100-it/J*k,(G[1]+it*$)/100+j/J*k,w.z?re(G[2],tt[2],$)/100+.05:0,Math.atan2(it,j),G[3]]};function v1(){Be=[];let w=se.t,D=N=>xa(w,Mt(N*7+w,3),se.green);p1.forEach((N,F)=>{let H=Math.max(1,Math.round(N.len/(w<3?95:w<10?75:58)));for(let G=0;G<H;G++)Be.push({m:D(F*31+G),p:N,s:N.len*(G+Mt(F,G))/H,v:(Mt(F,G+50)<.5?1:-1)*(w<3?.9:1.35),k:1.15,o:.9,sea:1})}),m1.forEach((N,F)=>{let H=p.towns[p.port[F].t].kai;Be.push({m:w>3&&(F%3===1||w>11&&(F%3===0||H.L<6))?"ferry":xa(w,Mt(F*7+w,5),se.green),p:N,s:N.len*Mt(F,8)*Mt(F,9),v:1.1,k:.95,back:1,sea:1,o:.4,quay:1,lie:H.a/1e3}),F%2===0&&Be.push({m:w<8?"sailship":"fishing",p:N,s:N.len*Mt(F,18),v:.7,k:w<8?.75:1.05,back:1,sea:1,o:-1,s0:6})}),g1.forEach((N,F)=>{let H=p.ways[F],G=se.areas[H.a],tt=se.areas[H.b];if(G.rail&&tt.rail){let it=G.rail===1||tt.rail===1,J=N.len>60?2:1;for(let st=0;st<J;st++)Be.push({m:it?"loco":"etrain",p:N,s:N.len*(st+Mt(F,4))/J,v:(st?-1:1)*(it?2.1:3.4),k:1.35,back:1,train:it?4:2,rail:1})}let $=G.cars&&tt.cars,j=Math.round(N.len/($?7.5:17)*(e?.6:1));for(let it=0;it<j;it++){let J=Mt(F,it+30)<.5?1:-1;Be.push({m:$?co(Mt(F,it)<.25?"lorry":"car",se.t,G.k,Mt(F,it+21)):"cart",p:N,s:N.len*Mt(F,it+7),v:J*($?2.2+Mt(F,it+9):.42),k:$?1.7:1.9,back:1,o:.78+(J>0?-.12:.12),c:pf[Math.floor(Mt(F,it+2)*8)],road:1})}});let k={};for(let N of Be)k[N.m]=(k[N.m]||0)+(N.train&&N.m!=="etrain"?1:N.train||1),N.m==="loco"&&(k.wagon=(k.wagon||0)+N.train-1);for(let N in k)if(!ut["$"+N]||ut["$"+N].cap<k[N]){let F=ut[N],H=ut["$"+N];H&&Ot(H);let G=It(N,k[N]+24,!0);G.dyn=!0,ut["$"+N]=G,F?ut[N]=F:delete ut[N]}}let Of=[[.7,.25,.18],[.92,.86,.7],[.24,.4,.3],[.7,.25,.18]],kf=w=>(w.o||0)*(w.quay?Qe((w.s-2)/6,0,1):1);function x1(w){hs=0,En&&En.clear();for(let N in ut)ut[N].dyn&&(ut[N].c=0);let D=At.d<150,k=0;Ws.visible=f.uT.value<Mo;for(let N of Be){let F=N.p.len,H=N.s0||0;if(N.rest>0?N.rest-=w:N.s+=N.v*w*(N.quay?Qe(.16+N.s/5,0,1):1),N.back?(N.s>F&&(N.s=F,N.v=-Math.abs(N.v)),N.s<H&&(N.s=H,N.v=Math.abs(N.v),N.quay&&(N.rest=9+7*Mt(N.p.Q.length,1)))):N.s=(N.s+F)%F,N.road&&!D)continue;let G=ut["$"+N.m];if(!G)continue;let tt=N.v<0?-1:1,$=N.sea&&!N.back?Qe(Math.min(N.s,F-N.s)/6,0,1):1,j=Xs(N.p,N.s,kf(N)*(N.road?1:tt));if(!(j[4]&&N.road)){if(N.sea){let it=N.quay&&tt>0&&N.s<4.2?-1:1,J=it*tt,st=Xs(N.p,N.s+J*1.2>0?N.s+J*1.2:N.s+1.2,kf(N)*tt),dt=N.s+J*1.2>0?Math.atan2(st[1]-j[1],st[0]-j[0]):Math.atan2(j[1]-st[1],j[0]-st[0]);if(N.quay&&N.s<1.4&&N.yaw!==void 0&&(dt=Math.cos(N.yaw-N.lie)<0?N.lie+Math.PI:N.lie),N.yaw=yh(N.yaw??dt,dt,w*1.2),mt(G,j[0],j[1],0,N.k*$,N.yaw,-9,0,Dt,Dt,13,Mt(G.c,1)),!pe&&f.uQuality.value&&k<Sr.count){let St=Ym(N,j,$,Zn(N.m)[1],f.uFar.value,Xs);St&&(Sr.array.set([j[0],j[1],St.x,St.y],k*4),B.array.set([St.hull,St.span,St.bend,St.strength],k*4),k++)}continue}if(mt(G,j[0],j[1],j[2],N.road?N.k*re(1.5,1,Vn(34,110,At.d)):N.k,j[3]+(tt<0?Math.PI:0),-9,0,N.c||Dt,Dt,13,.5),N.train){let it=ut["$"+(N.m==="loco"?"wagon":"etrain")],J=N.m==="loco"?.6:1.2;for(let st=1;st<N.train;st++){let dt=Xs(N.p,N.s-tt*st*J*N.k,0);it&&mt(it,dt[0],dt[1],dt[2],N.k,dt[3]+(tt<0?Math.PI:0)+(N.m==="etrain"?Math.PI:0),-9,0,N.m==="loco"?Of[st%4]:Dt,Dt,13,.5)}}}}Mr.instanceCount=k,et.visible=k>0,k&&(Sr.needsUpdate=B.needsUpdate=!0),At.d<95&&em(p,se,f.uT.value,At,pe,e,(N,F,H,G,tt,$,j,it)=>mt($n(N,32),F,H,G,tt,$,-9,0,j,Dt,it,.5),Mt),Ef(An,Er);for(let N of An){let F=jm(N);for(let H of N.meshes)if(H.cut&&H.t0>=1e8){let{attr:G,at:tt}=H.cut;(Math.abs(G.array[tt]-F)>.001||F===0&&G.array[tt]!==0)&&(G.array[tt]=F,G.needsUpdate=!0,(pe||f.uT.value-Ni>.28)&&(Ni=f.uT.value,de=Math.max(de,f.uT.value-_n>1||pe?2:1)))}}if(At.d<150){Da();let N=ba(se.t),F=(H,...G)=>mt($n(H,48),...G);Qm({sites:An,cur:At,T:f.uT.value,era:se.t,emit:F,small:e,still:pe,worker:(H,G,tt,$,j,it)=>{if(!En)return;let J=j==="work"?0:j==="dig"?1:2;En.add(N[J],H,G,tt+.016,re(.227,.46,Vn(4,17,At.d)),$,[mr,ch,Yi][J],it),Hn(H,G,tt+.02,re(.063,.13,Vn(4,17,At.d)))}}),Ff.draw({cur:At,T:f.uT.value,small:e,still:pe,high:f.uQuality.value,crowd:En,blob:Hn,emit:F}),wo.draw({cur:At,T:f.uT.value,small:e,high:f.uQuality.value,emit:F})}w1(w),L1(),N1(),F1(w),E1(w),En&&En.flush();for(let N in ut)ut[N].dyn&&K(ut[N]);an.instanceCount=hs,vo.needsUpdate=!0}let yh=(w,D,k)=>{let N=(D-w+Math.PI*3)%(Math.PI*2)-Math.PI;return w+N*Math.min(1,k)},Ia=[],Bf="",La=[],zf="",Na=1,_h=[],En=null,Vf=!1,Gf=new Float32Array(13).fill(-9),Da=()=>{Vf||!t.figure||(Vf=!0,t.figure("folk").then(w=>{En=ym(w,{mesh:L,own:C,small:e,cast:(D,k)=>L(D,ie({},Zl,{...k.uniforms,uVP:Zt}),0,ln,A)}),Se()}).catch(()=>{}))},$n=(w,D)=>{let k="$"+w;if(ut[k])return ut[k];let N=ut[w],F=It(w,D,!0);return F.dyn=!0,ut[k]=F,N?ut[w]=N:delete ut[w],F},Mh=()=>re(.212,Qe(.6*At.d/40,.5,1.15),Vn(4,23,At.d));function Fa(w,D,k,N,F,H,G,tt=1){if(!En)return;let $=ba(se?se.t:0),j=Math.cos(F),it=Math.sin(F),J=.46*N;for(let st=0;st<3;st++){let dt=st?-.3*N:.18*N,St=st?st===1?-J:J:0,wt=w+dt*j-St*it,Et=D+dt*it+St*j;En.add($[st],wt,Et,k,N*(st===1?.96:1),F+(H===fi?(st-1)*.18:0),H,G+st*1.9),tt&&Hn(wt,Et,k,.24*N)}}function y1(){let w=[],D={};for(let[k,N]of tn){if(!(N.t1<0)||N.m==="blades"||N.m==="vanes"||N.m==="sails"||N.m==="wheel")continue;let F=Gs.exec(k);if(!F||F[1]==="wo"&&!k.endsWith(".0")||F[1]==="ccs"||F[1][0]==="o"&&F[1]!=="oilst")continue;let H=F[1]+F[2];(D[H]=(D[H]||0)+1)>2||w.push({x:N.x,y:N.y,z:N.z,a:+F[2],k,tree:F[1]==="wo"||F[1]==="wet",n:w.length})}return w}let cn=null,Ys=-1,fs=[],Hf=(w,D,k)=>{if(!cn||cn.w!==w||!k)return k;if(D<cn.t1){let N=cn.q;return[N[0],N[1],N[2],Math.atan2(M.position.y-N[1],M.position.x-N[0]),1,0,D<cn.t0+1.5?ks:fi]}return w.phase!==void 0&&!w.stay&&(w.phase-=cn.t1-cn.t0),cn=null,w.stay?k:vf(w,D)||k};function _1(w,D){let k=null,N=1;if(At.d>70)return k;for(let F of fs){let[,H,G,tt,$]=F,[j,it]=Qs.project(H,G,tt+$*.5),J=$/2/(2*Math.tan(M.fov*Math.PI/360)/We*Math.hypot(M.position.x-H,M.position.y-G,M.position.z-tt)),st=Math.max(Math.abs(w-j)/Math.max(15,J*.7),Math.abs(D-it)/Math.max(20,J*1.15));st<N&&(N=st,k=F)}return k}function Wf(w){let D=f.uT.value,[k,N,F,H]=w;return cn&&cn.w!==k&&!cn.w.stay&&cn.w.phase!==void 0&&(cn.w.phase-=Math.min(D,cn.t1)-cn.t0),cn={w:k,q:[N,F,H],h:w[4],t0:D,t1:D+7},Se(),{a:Ys,m:k.m,ride:k.ride,w:k}}let ti=null;function M1(w,D=1){if(!(w>=0)){ti&&!ti.t1&&(ti.t1=f.uT.value),Se();return}if(!se||ti&&ti.i===w&&!ti.t1)return;let k=Rr(w,0),N=p.towns[w],F=N.b.slice(0,Xi(N,se.areas[w])),H=Math.cos(N.a/1e3),G=Math.sin(N.a/1e3),tt=za(w).slice(0,4),$=[],j=[],it=[],J=e?18:26,st=(dt,St,wt,Et)=>dt.every(Ft=>Math.hypot(Ft[0]-St,Ft[1]-wt)>Et);for(let dt=0,St=-3;St<=4.4;St+=.38)for(let wt=-4.4;wt<=4.4;wt+=.38,dt++){let Et=k[0]+wt+.2*(Mt(dt,51)-.5),Ft=k[1]+St+.2*(Mt(dt,52)-.5),Kt=Math.hypot(Et-k[0],Ft-k[1]);if(Kt<1.05||Kt>4.6||!Ke(Et,Ft))continue;let jt=Kt+(St<0?-1.1*St:0),$t=!0;for(let Me of F){let Fe=Et-Me[0]/100,Ue=Ft-Me[1]/100;if(Math.max(Math.abs(Fe*H+Ue*G),Math.abs(Ue*H-Fe*G))<1.24){$t=!1;break}Math.abs(Fe)<1.5&&Ue>0&&Ue<3.6&&(jt+=(3.6-Ue)*.7)}$t&&st(tt,Et,Ft,.55)&&$.push([Et,Ft,jt])}if($.sort((dt,St)=>dt[2]-St[2]),D!==2)for(let[dt,St]of $){if(it.length>4)break;Math.hypot(dt-k[0],St-k[1])>1.5&&St>k[1]-.4&&st(it,dt,St,1.35)&&it.push([dt,St,Ks(dt,St)])}for(let[dt,St]of $){if(j.length>=J)break;if(!st(j,dt,St,.5)||!st(it,dt,St,.36))continue;let wt=j.length,Et=Math.atan2(St-k[1],dt-k[0]);j.push(Object.assign([dt,St],Ma(se.t,wt+37*w,se.areas[w].age),{stay:!0,x:dt,y:St,z:Ks(dt,St)+.03,a:Et+Math.PI,far:[dt+1.9*Math.cos(Et),St+1.9*Math.sin(Et)],act:D===2?fi:[lo,ks,fi,lo,ks][wt%5],late:.9*Mt(wt,53)}))}ti={i:w,P:j,F:it,t0:f.uT.value},Se()}function S1(w,D,k){if(!ti)return;let N=ti,F=N.t1?Qe((w-N.t1)/1.8,0,1):0;if(F>=1){ti=null;return}if(N.i!==k)return;for(let G of N.P){let tt=Qe((w-N.t0-G.late)/1.7,0,1);if(tt<=0)continue;let $=pe?1:F?1-F:tt,j=$<1&&$>0,it=[re(G.far[0],G.x,$),re(G.far[1],G.y,$),G.z,G.a+(F?Math.PI:0),1,0,j?Yi:G.act];it=Hf(G,w,it);let J=D*1.06*G.k*Qe($*4,.2,1);fs.push([G,it[0],it[1],it[2],J]),En.add(G.m,it[0],it[1],it[2],J,it[3],it[6],it[6]===Yi?w*7+G.phase:it[6]===lo?w*6+G.phase:w*4.4+G.phase,G.c,k),Hn(it[0],it[1],it[2],.24*J)}let H=D*1.12;N.F.forEach((G,tt)=>{let $=(pe?1:Qe((w-N.t0-.12*tt)/.5,0,1))*(1-F);$>0&&mt($n("dannebrog",10),G[0],G[1],G[2]-(1-$)*2.8*H,H,.22*Math.sin(w*1.7+tt*1.3)+.1*Math.sin(w*4.1+tt),-9,0,Dt,Dt,13,.5)})}let qf=(w,D,k,N,F)=>At.d<1.6?Am([M.position.x,M.position.y],w,D,k,N,F):null,Sh=w=>{let D="st$"+w;if(ut[D])return ut[D];let k=ut[w],N=It(w,w==="puff"?208:60,!0);return N.dyn=!0,ut[D]=N,k?ut[w]=k:delete ut[w],N};function b1(w,D,k,N){let F=ti&&ti.i===N&&!ti.t1;if(Na=pe?F?0:1:Na+((F?0:1)-Na)*(1-Math.exp(-w*2.6)),!La.length)return;Vm(La,pe?0:w,fs.filter(G=>G[5]===Yi),G=>!!cn&&cn.w===G.who&&D<cn.t1);let H=(1-Vn(78,116,At.d))*Na;if(!(H<.02))for(let G of La){let[tt,$,j]=qf(G.p[0],G.p[1],G.p[2],G.k.includes("bike")?.05:G.k==="cart"?.19:.155,G.len/2)||G.p,it=G.z+.023+.022*Vn(4,16,At.d),J=Math.cos(j),st=Math.sin(j),dt=H*(pe?1:G.big),St=G.who||(G.who=Object.assign(Ma(se.t,G.id,se.areas[N].age),{stay:!0,ride:G.k==="bikeb"?"bike":G.k})),wt=k*St.k*dt;if(G.k.includes("bike")){let Ft=G.k==="boxbike",Kt=Ft?.165:.09;wt=k*(.95+.1*(St.phase/9))*dt,mt(Sh(G.k),tt,$,it,wt,j,-9,0,G.c,Dt,N,.5),En.add(St.m,tt-J*Kt*wt,$-st*Kt*wt,it,wt,j,lh,G.way*3.1/wt,St.c,N),Hn(tt,$,it-.02,-.27*wt),fs.push([St,tt,$,it+.1,wt,lh]),Ft&&En.add(G.id%2?"girl0":"boy3",tt+J*.27*wt,$+st*.27*wt,it+.13*wt,wt*.6,j,Sa,0,G.c,N);continue}let Et=G.size*dt;mt(Sh(cf(G,At)),tt,$,it,Et,j,-9,0,G.c,Dt,N,lf(G));for(let Ft of G.len>.8?[-.27,.27]:[0])Hn(tt+J*Ft*G.len,$+st*Ft*G.len,it-.02*Vn(4,16,At.d),-(G.len>.8?.3:.32)*dt);if(G.k==="cart"&&(En.add(St.m,tt-J*.062*Et,$-st*.062*Et,it+.093*Et,wt*.96,j,Sa,0,St.c,N),fs.push([St,tt-J*.062*Et,$-st*.062*Et,it+.06*Et,wt,Sa])),G.smoke&&At.d>9&&At.d<72)for(let Ft=0;Ft<4;Ft++){let Kt=((pe?.2:D*.8)+Ft/4+G.id*.37)%1,jt=G.len*.5+.015+Kt*(.06+.2*G.now),$t=(G.k==="lorry"||G.k==="bus"?.4:.56)+.26*Kt;mt(Sh("puff"),tt-J*jt+.02*Math.sin(Kt*9+G.id),$-st*jt+.02*Math.cos(Kt*8+G.id),it+.05+.17*Kt,(.024+.04*Kt)*Math.min(1,(1-Kt)*2.4)*dt,0,-9,0,[$t,$t*.985,$t*.96],Dt,N,.5)}}}function w1(w){if(fs.length=0,Ys=-1,At.d>150||(Da(),!En))return;let D=f.uT.value,k=-1,N=1e9;p.towns.forEach(($,j)=>{let it=Math.hypot(At.x-$.c[0]/100,At.y-$.c[1]/100)/($.R/100);it<N&&(N=it,k=j)});let F=se.areas[k],H=N<2.2?[k,F.age,se.t,Xi(p.towns[k],F),F.k.coal?1:0,F.districts].join():"";H!==Bf&&(Bf=H,Ia=H?[...xm(p.towns[k],F,k,e,se.t,Ke,on),...im(p.towns[k],F,k,se.t,Mt,e)]:[]);{let $=H?Xi(p.towns[k],F):0,j=H?[k,$,se.t,F.ride||0,!!F.k.ammonia,!!F.k.efuel,!!F.k.sea].join():"";j!==zf&&(zf=j,La=j?Bm(km(p.towns[k],$,Ke),k,se.t,F.ride||0,e,F):[])}let G=Mh();if(Ia.length){let $=D<Gf[k];Ys=k;for(let j of Ia){let it=Hf(j,D,vf(j,D));if(!it)continue;let J=it[6]===Yi&&qf(it[0],it[1],it[3],.06,.03);J&&(it=[J[0],J[1],it[2],J[2],...it.slice(4)]);let st=(j.job==="serve"||j.job==="buy"?.5:j.job?Math.min(G,.53):G)*j.k*Qe(it[4],.2,1);fs.push([j,it[0],it[1],it[2],st,it[6]]),En.add(j.m,it[0],it[1],it[2],st,it[3],$?lo:it[6],$?D*7+j.phase:it[6]===Yi?it[5]*7.6/G:D*(it[6]===ks?5:4)+j.phase,j.c,k),Hn(it[0],it[1],it[2],.24*st)}}if(Ys=k,b1(w,D,G,k),S1(D,G,k),Er)return;let tt=0;for(let $ of _h){if(tt>8)break;let j=tn.get($.k);if(!j||j.t0<D||Math.hypot($.x-At.x,$.y-At.y)>At.d*.5)continue;tt++;let it=Mt($.n,3)*6.28;$.tree||mt($n("crane",24),$.x+1.25*Math.cos(it),$.y+1.25*Math.sin(it),$.z,1.15,D*.22+it,-9,0,Dt,Dt,13,.5);let J=ba(se.t);for(let st=0;st<5;st++){let dt=it+.9+st*1.13+.1*Math.sin(D*.3+st*2.1),St=1.05+.28*Mt($.n*7+st,4),wt=$.x+St*Math.cos(dt),Et=$.y+St*Math.sin(dt);En.add(J[($.n+st)%3],wt,Et,$.z+.02,G*1.05,dt+Math.PI+.25*(Mt(st,$.n)-.5),$.tree||st%3===2?ch:mr,D*(4.6+Mt(st,5))+st*2.2),Hn(wt,Et,$.z+.02,.25*G)}}}let T1={u0:[["court"]],u1:[["infirmary"]],u2:[["garden"],["tree1",-.82,.88,.06,1.32],["tree1",.82,.88,.06,1.32],["tree2",.82,-.88,.06,.8],["tree2",-.82,-.88,.06,.8]],flag:[["dannebrog"]],windmill:[["mill"],["sails",0,-.36,1.62]],watermill:[["watermill"],["wheel",-.6,0,.2]],turbine:[["hydro"]],sea:[["towersea"],["blades",0,-.21,3.45]],sun:[["solar"]],forest:[["tree1",0,0,0,2],["pine",.34,.1,0,1.9],["tree2",-.32,.17,0,1.8],["tree1",.1,-.33,0,1.7],["pine",-.22,-.28,0,1.6]]},Mn=null;function A1(w,D){if(w==="crew")return Da(),Mn={P:[],crew:!0,big:1.18,w:1,x:At.x,y:At.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:-1.32},Se(),!0;let k=(w==="wind"?D>=13?[["tower"],["blades",0,-.21,3.05]]:[["tower0"],["vanes",0,-.2,1.92]]:T1[w]||[[w]]).map(([G,tt=0,$=0,j=0,it=1])=>({m:G,x:tt,y:$,z:j,s:it}));if(k.some(G=>!n.models[G.m]))return Mn=null,!1;let N=0,F=0;for(let G of k){let[tt,$]=gf(n,s,G.m);N=Math.max(N,G.z+tt*G.s),F=Math.max(F,Math.hypot(G.x,G.y)+$*G.s)}let H=new Map;for(let G of k)H.set(G.m,(H.get(G.m)||0)+1);for(let[G,tt]of H)if(!ut["h$"+G]){let $=ut[G],j=It(G,tt+4,!0);j.dyn=!0,ut["h$"+G]=j,$?ut[G]=$:delete ut[G]}return Mn={P:k,big:Math.max(N,F*1.25),w:N>F*3?1.45:1,x:At.x,y:At.y,gx:0,gy:0,k:0,on:!1,new:!0,to:null,yaw:.5},Se(),!0}function E1(w){let D=Mn;if(!D)return;let k=f.uT.value,N=pe?1:1-Math.exp(-w*26);D.k+=((D.on?1:0)-D.k)*(pe?1:1-Math.exp(-w*15)),D.on&&(D.x=re(D.x,D.gx,N),D.y=re(D.y,D.gy,N));let F=.48*Math.hypot(M.position.x-D.x,M.position.y-D.y,M.position.z)/We,H=D.yaw+(pe?0:.22*Math.sin(k*1.4)),G=(e?64:78)*D.w*F/D.big*Math.max(.001,D.k),tt=D.x,$=D.y,j=.7+G*D.big*(pe?.12:.12+.03*Math.sin(k*5)),it=F*(e?17:21)*D.k;if(D.to){D.p=Math.min(1,(D.p||0)+(pe?1:w*3.2));let dt=D.p*D.p*(3-2*D.p);if(tt=re(tt,D.to.x,dt),$=re($,D.to.y,dt),j=re(j,D.to.z,D.p*D.p),G=re(G,D.to.s,dt),it*=1-dt,D.p>=1){Mn=null;return}}else if(!D.on&&D.k<.02&&D.end){Mn=null;return}let J=Math.cos(H),st=Math.sin(H);for(let dt of D.P){let St=ut["h$"+dt.m];St&&St.c<St.cap&&mt(St,tt+(dt.x*J-dt.y*st)*G,$+(dt.x*st+dt.y*J)*G,j+dt.z*G,G*dt.s,H,-9,0,Dt,Dt,13,.5)}D.crew&&Fa(tt,$,j,G*1.05,H,ks,k*5,0),it>.05&&mt($n("ring",2),tt,$,.95,it,0,-9,0,Dt,Dt,13,.5),Hn(tt,$,.7,G*D.big*.34)}let wr=null,Tr=0,Ar=0,Xf=null,Ao="",bh=["",null],Ua=null,Er=null,wh=w=>Array.from(w,D=>D?1:0).join("");function Yf(w){let D=wh(w);return bh[0]!==D&&(Lt(),wr=wr||Lf(W,nt,ft,s["nb.P"],s["nb.I"]),bh=[D,wr(w)]),bh[1]}function Th(w,D){if(!w){Tr=Ar=0,Ao="",D&&(f.uReal.value=f.uOld.value=0),Se();return}let k=wh(w);if(k===Ao)return;let N=Yf(w),F=!Ao||D;f.uRealG.value=[...Ao].some((H,G)=>H==="1"&&k[G]==="0")?1:0,Ao=k;for(let H=0;H<N.length;H++)lt[2*H]=F?N[H]:lt[2*H+1],lt[2*H+1]=N[H];pt.needsUpdate=!0,f.uRealK.value=F?1:0,Tr=1,Ar=w.every?.(H=>H)?0:1,D&&(f.uReal.value=1,f.uOld.value=Ar),Xf=Xf||Ra("old").then(H=>{let G=u(H,Yn,!0);f.uOldT.value.dispose(),f.uOldT.value=G,Se()},()=>{}),Se()}let Oa="",ka=0,Kf=["","","",""],$f=[];function C1(w,D){if(!w){ka=0,Oa="",D&&(f.uFour.value=0),Th(null,D),Se();return}let k=Array.from(w).join();if(k===Oa)return;let N=!Oa||D;Oa=k,Lt(),wr=wr||Lf(W,nt,ft,s["nb.P"],s["nb.I"]);let F=ce*Ve*4;N||yt.copyWithin(0,F);for(let H=0;H<4;H++){let G=Array.from(w,j=>j===H),tt=wh(G);Kf[H]!==tt&&(Kf[H]=tt,$f[H]=wr(G));let $=$f[H];for(let j=0,it=F+H;j<$.length;j++,it+=4)yt[it]=$[j]}N&&yt.copyWithin(0,F),gt.needsUpdate=!0,f.uFourK.value=N?1:0,ka=1,Th(Array.from(w,H=>H>=0),D),Tr=0,D&&(f.uFour.value=1,f.uReal.value=0),Se()}let Cr=w=>{let D=p.towns[w].c,k=gh[w],N=f.uFar.value;return[D[0]/100+k[0]*N,D[1]/100+k[1]*N,1+k[2]*N]},Zf={},Zn=w=>Zf[w]=Zf[w]||gf(n,s,w),Ah=[],Jf=w=>{if(Ah[w]!==void 0)return Ah[w];let D=p.towns[w],k=f.uTown.value[w].z-1.5,N=-1.2,F=-1;for(let H of[-1.2,-.8,-1.65,-.45,-2.1,-.05,.3,-2.5,-2.9,3])for(let G of[1]){let tt=0;for(let[$,j]of[[1.9,.6],[1.9,2],[1,.6],[1.9,3.4]])Co(D.c[0]/100+(k*$+j)*Math.cos(H),D.c[1]/100+(k*$+j)*Math.sin(H))===w&&(tt+=G);tt>F&&(F=tt,N=H)}return Ah[w]=N},jf=new Map,Ks=(w,D)=>{let k=Math.round(w*2)*2048+Math.round(D*2),N=jf.get(k);if(N===void 0){let F=s["dk.P"],H=w*32767/450,G=D*32767/450,tt=1e18,$=0;for(let j=0;j<F.length;j+=3){let it=(F[j]-H)**2+(F[j+1]-G)**2;it<tt&&(tt=it,$=j)}N=tt<(3*32767/450)**2?F[$+2]*8/32767:0,jf.set(k,N)}return N},Eh=[],Ch={},R1=[[1,.74,.24],[.72,.79,.9]],P1=[.24,.15,.07],I1=w=>{if(Ch[w]!==void 0)return Ch[w];let D=p.towns[w],k=f.uTown.value[w].z-1.5,N=Jf(w),F=-2.5,H=-1;for(let G of[-2.45,-2.9,2.9,-2.05,2.45,-1.65,-.2,.3,2,1.5]){if(Math.abs(Math.atan2(Math.sin(G-N),Math.cos(G-N)))<.75)continue;let tt=0;for(let[$,j]of[[1.9,1.5],[1.9,3.5],[1,1.2],[1.9,5]])Co(D.c[0]/100+gh[w][0]+(k*$+j)*Math.cos(G),D.c[1]/100+gh[w][1]+(k*$+j)*Math.sin(G))===w&&tt++;tt>H&&(H=tt,F=G)}return Ch[w]=F};function L1(){if(!Eh.length)return;let w=f.uT.value,D={},k=2*Math.tan(M.fov*Math.PI/360)/We,N=M.matrixWorld.elements,F=(e?1:1.4)*Qe(f.uFar.value*1.6-.4,0,1);for(let H of Eh){let G=s1[H.k];if(!G)continue;let tt=D[H.a]=(D[H.a]??-1)+1,$=I1(H.a),j=Cr(H.a),it=(f.uTown.value[H.a].z-1.5)*j[2],J=Math.hypot(M.position.x-j[0],M.position.y-j[1],M.position.z),st=Math.max(1.05,(e?31:47)*k*J/1.76),dt=it*1.06+.9*st+.7*(1-f.uFar.value),St=j[0]+dt*Math.cos($)-tt*1.45*st*Math.sin($),wt=j[1]+dt*Math.sin($)+tt*1.45*st*Math.cos($),Et=0,Ft=0;for(let[Ue,Xe=0,en=0,je=0]of G){let Ne=Zn(Ue);Et=Math.max(Et,je+Ne[0]),Ft=Math.max(Ft,Math.hypot(Xe,en)+Ne[1])}let Kt=Ks(St,wt),jt=Math.min(1.45/Et,.86/Ft),$t=re(.55,.16,f.uFar.value)+(pe?0:.3*Math.sin(w*.55+H.a)),Me=Math.cos($t),Fe=Math.sin($t);Hn(St,wt,Kt,.78*st),mt($n("plinth",16),St,wt,Kt,st,0,-9,0,Dt,Dt,13,.5);for(let[Ue,Xe=0,en=0,je=0]of G){let Ne=St+(Xe*Me-en*Fe)*jt*st,Fi=wt+(Xe*Fe+en*Me)*jt*st,Dr=Kt+(.31+je*jt)*st,rd=jt*st/(kt.has(Ue)?1+f.uFar.value:1);if(mt($n(Ue,60),Ne,Fi,Dr,rd,$t,-9,0,R1[H.first?0:1],Dt,77,.5),F>0)for(let tg of[-1,1])for(let eg of[-1,1]){let ng=F*k*J,ig=.22*st,Uh=Oh=>ng*(tg*N[Oh]+eg*N[4+Oh])-ig*N[8+Oh];mt($n(Ue,60),Ne+Uh(0),Fi+Uh(1),Dr+Uh(2),rd,$t,-9,0,P1,Dt,205,.5)}}}}let Qf=(w,D,k,N,F)=>mt($n("co"+w,40),D,k,N,F,0,-9,0,f1[w].map(H=>H/255),Dt,13,.5);function N1(){if(!Er)return;Da();let w=f.uT.value,D={},k=2*Math.tan(M.fov*Math.PI/360)/We;for(let N of Er){if(N.state==="go"&&N.a!==N.b){let Ft=(Ua=Ua||Nf(p,To))(N.a,N.b),Kt=Qe(N.f,0,1)*Ft.len,jt=Ft.L[Ft.L.length-1];for(let Ne of Ft.L){if(Kt<=Ne.p.len){jt=Ne;break}Kt-=Ne.p.len}let $t=Xs(jt.p,jt.back?jt.p.len-Kt:Kt,0),Me=jt.sea||$t[4],Fe=Me?se.t<3?"sailship":"steamship":N.kind===2?"lorry":N.kind===1?"loco":"cart",Ue=k*Math.hypot(M.position.x-$t[0],M.position.y-$t[1],M.position.z),Xe=Math.max(Me?1:N.kind===1?1.35:1.8,(Me?e?26:32:N.kind===1?e?17:22:e?25:32)*Ue/(2*Zn(Fe)[1]));N.co>=0&&Qf(N.co,$t[0],$t[1],Me?.04:$t[2]+.03,Zn(Fe)[1]*Xe*(Me?.95:1.05)),Me||Hn($t[0],$t[1],$t[2],Zn(Fe)[1]*Xe*.95);let en=N.yaw=yh(N.yaw??$t[3]+(jt.back?Math.PI:0),$t[3]+(jt.back?Math.PI:0),.14);mt($n(Fe,40),$t[0],$t[1],Me?0:$t[2],Xe,en,-9,0,Fe==="lorry"?pf[6]:Dt,Dt,13,.5);let je=[$t[0],$t[1],(Me?.55:.8)*Zn(Fe)[0]*Xe+(Me?0:$t[2])];if(Fe==="loco"){let Ne=Xs(jt.p,(jt.back?jt.p.len-Kt:Kt)-(jt.back?-1:1)*.66*Xe,0);mt($n("wagon",80),Ne[0],Ne[1],Ne[2],Xe,en,-9,0,Of[N.id%2],Dt,13,.5),je=[Ne[0],Ne[1],Ne[2]+.8*Zn("wagon")[0]*Xe]}Fa(je[0],je[1],je[2],(e?16:20)*Ue,-1.45,fi,w*4+N.id,0);continue}if(N.state==="work"&&N.site&&At.d<150&&An.some(Ft=>Ft.job===N))continue;if(N.state==="work"&&At.d<150){let Ft=za(N.a),Kt=D[N.a+"w"]=(D[N.a+"w"]??0)+1,jt=Ft[Math.min(Ft.length-1,Kt+1)];Fa(jt[0],jt[1],jt[2],Mh()*1.05,2.2,mr,w*4.8+N.id*2);continue}let F=p.towns[N.a],H=D[N.a]=(D[N.a]??-1)+1,G=Jf(N.a)+Math.ceil(H/2)*(N.co>=0?.8:.62)*(H%2?-1:1),tt=N.co>0&&At.d>=150,$=f.uTown.value[N.a],j=Cr(N.a),it=($.z-1.5)*j[2]+.6+H*.4,J=j[0]+it*Math.cos(G),st=j[1]+it*Math.sin(G),dt=Ks(J,st),St=k*Math.hypot(M.position.x-J,M.position.y-st,M.position.z);if(N.state==="work"){let Ft=Zn("crane")[0],Kt=Math.max(1.3,(tt?e?23:31:e?32:42)*St/Ft);Hn(J,st,dt,.34*Kt),mt($n("crane",40),J,st,dt,Kt,w*.45+N.id*2,-9,0,Dt,Dt,13,.5)}if(N.co>=0&&Qf(N.co,J+(N.state==="work"?.25:0),st-(N.state==="work"?.15:0),dt+.02,(tt?e?9:13:N.state==="work"?e?13:18:e?11:15)*St),tt)continue;let wt=Math.max(Mh(),(N.state==="work"?e?27:34:e?22:28)*St*Vn(4,23,At.d)),Et=N.state==="work"?.8*wt:0;Fa(J+Et,st-Et*.4,dt,wt,-1.45+(N.state==="work"?.9:0),N.state==="work"?mr:fi,w*(N.state==="work"?4.8:4)+N.id*2)}}let Ba={};function za(w){let D=se&&se.areas[w],k=p.towns[w],N=D?Xi(k,D):4,F=N+"";if(Ba[w]&&Ba[w].key===F)return Ba[w].l;let H=k.c,G=k.b.slice(0,N).map(J=>[J[0]/100,J[1]/100]),tt=[],$=H[0]/100,j=H[1]/100;for(let J=-7;J<=5;J+=.45)for(let st=-7;st<=7;st+=.45){let dt=$+st,St=j+J,wt=Ke(dt,St)&&Ke(dt-.5,St)&&Ke(dt+.5,St)&&Ke(dt,St-.4),Et=Math.hypot(st,J*1.15);if(wt){for(let[Ft,Kt]of G){let jt=Math.abs(dt-Ft),$t=St-Kt;if(Math.max(jt,Math.abs($t))<1.62){wt=!1;break}jt<1.7&&$t>0&&$t<4.6&&(Et+=(4.6-$t)*1.1)}wt&&tt.push([Et,dt,St])}}tt.sort((J,st)=>J[0]-st[0]);let it=[];for(let[,J,st]of tt)if(it.every(dt=>Math.hypot(dt[0]-J,dt[1]-st)>1.15)&&it.push([J,st,Ks(J,st)+.03]),it.length>5)break;return it.length||it.push([$,j,H[2]/100]),Ba[w]={key:F,l:it},it}let Rr=(w,D)=>{let k=za(w);return k[Math.min(k.length-1,D)]},Pr=new Map,Va=[],D1=(w,D,k)=>{let N=(Ua=Ua||Nf(p,To))(w,D),F=Qe(k,0,1)*N.len,H=N.L[N.L.length-1];for(let tt of N.L){if(F<=tt.p.len){H=tt;break}F-=tt.p.len}let G=Xs(H.p,H.back?H.p.len-F:F,0);return{q:G,yaw:G[3]+(H.back?Math.PI:0),wet:H.sea||G[4]}};function F1(w){if(!Va.length)return;let D=f.uT.value,k=2*Math.tan(M.fov*Math.PI/360)/We,N=f.uFar.value;for(let F of Va){let H=Pr.get(F.id);(!H||H.P!==F.P)&&(H&&H.gone(),H=_m(F.P,{mesh:L,own:C,scene:v}),H.ready(),Pr.set(F.id,H));let G=(e?58:80)*(F.big||1),tt,$,j,it,J,st=!1,dt=!1,St=(wt,Et,Ft)=>re(.235,Math.max(1.22,G*re(1,1.15,N)*k*Math.hypot(M.position.x-wt,M.position.y-Et,M.position.z-Ft)),Vn(3.2,22,At.d));if(F.b!==void 0&&F.b!==F.a){let wt=D1(F.a,F.b,F.f);[tt,$,j]=wt.q,st=!!wt.wet,it=wt.yaw,dt=!0,J=St(tt,$,j);let Et=Rr(F.a,F.k||0),Ft=Rr(F.b,F.k||0),Kt=Qe(F.f*14,0,1),jt=Qe((1-F.f)*14,0,1);if(Kt<1&&(tt=re(Et[0],tt,Kt),$=re(Et[1],$,Kt),j=re(Et[2],j,Kt)),jt<1&&(tt=re(Ft[0],tt,jt),$=re(Ft[1],$,jt),j=re(Ft[2],j,jt)),st){let $t=se.t<3?"sailship":se.t<10?"steamship":"ferry",Me=Math.max(1.2,J*.95/Zn($t)[0]);mt($n($t,40),tt,$,0,Me,it,-9,0,Dt,Dt,13,.5),j=.42*Zn($t)[0]*Me}}else{let wt=Rr(F.a,F.k||0),Et=[-2.15,-2.75,-1.55,2.7][F.k||0],Ft=Cr(F.a),Kt=(f.uTown.value[F.a].z-1.5)*Ft[2];J=St(wt[0],wt[1],wt[2]);let jt=Ft[0]+(Kt+.35*J)*Math.cos(Et),$t=Ft[1]+(Kt+.35*J)*Math.sin(Et);tt=re(wt[0],jt,N),$=re(wt[1],$t,N),j=re(wt[2],Ks(jt,$t),N),it=Math.atan2(M.position.y-$,M.position.x-tt)+(F.turn||0)}if(H.yaw=H.yaw===void 0||pe?it:yh(H.yaw,it,w*(dt?4:6)),F.P.walk=dt&&!st?7.5:0,F.P.run(w,pe),F.light&&F.light(F.a),H.at=[tt,$,j,J],H.show(tt,$,j,J,H.yaw,F.a,pe),st||Hn(tt,$,j,.3*J),F.ring){let wt=.42*J;mt($n("ring",6),tt,$,j+.03,wt*(1+.05*Math.sin(D*3)),0,-9,0,Dt,Dt,13,.5)}}}function U1(w){Va=w||[];let D=new Set(Va.map(k=>k.id));for(let[k,N]of Pr)D.has(k)||(N.gone(),Pr.delete(k));Se()}function td(w,D){let k=null,N=1;for(let[F,H]of Pr){if(!H.at)continue;let[G,tt,$,j]=H.at,[it,J]=Qs.project(G,tt,$+j*.5),st=j/2/(2*Math.tan(M.fov*Math.PI/360)/We*Math.hypot(M.position.x-G,M.position.y-tt,M.position.z-$)),dt=Math.max(Math.abs(w-it)/Math.max(18,st*.62),Math.abs(D-J)/Math.max(24,st*1.1));dt<N&&(N=dt,k=F)}return k}let Eo=-1,Ir=0,Rh=0;function O1(w){let D=new Float32Array(V*X),k=[-190,-172,200,205];for(let F of p.areas[w])for(let H=0;H<X;H++){let G=k[3]-(H+.5)/X*377,tt=[];for(let $=0,j=F.length/2,it=j-1;$<j;it=$++){let J=F[2*it+1]/10,st=F[2*$+1]/10;J>G!=st>G&&tt.push((F[2*it]+(F[2*$]-F[2*it])*(G-J)/(st-J))/10)}tt.sort(($,j)=>$-j);for(let $=0;$+1<tt.length;$+=2){let j=(tt[$]+190)/390*V,it=(tt[$+1]+190)/390*V;for(let J=Math.max(0,Math.floor(j));J<=Math.min(V-1,Math.floor(it));J++)D[H*V+J]=Math.max(D[H*V+J],Math.min(J+1,it)-Math.max(J,j))}}let N=new Float32Array(V*X);for(let F=0;F<2;F++){for(let H=0;H<X;H++)for(let G=0;G<V;G++){let tt=H*V+G;N[tt]=(D[H*V+Math.max(0,G-1)]+D[tt]*2+D[H*V+Math.min(V-1,G+1)])/4}for(let H=0;H<X;H++)for(let G=0;G<V;G++){let tt=H*V+G;D[tt]=(N[Math.max(0,H-1)*V+G]+N[tt]*2+N[Math.min(X-1,H+1)*V+G])/4}}for(let F=0;F<D.length;F++)Y[F]=D[F]*255;Q.needsUpdate=!0}let Co=(w,D)=>{w*=10,D*=10;for(let k=0;k<13;k++)for(let N of p.areas[k]){let F=!1;for(let H=0,G=N.length/2,tt=G-1;H<G;tt=H++)N[2*H+1]>D!=N[2*tt+1]>D&&w<(N[2*tt]-N[2*H])*(D-N[2*H+1])/(N[2*tt+1]-N[2*H+1])+N[2*H]&&(F=!F);if(F)return k}return-1};function k1(w,D,k,N=9){let F=Co(w,D);if(F>=0&&(!k||k[F]))return F;let H=-1,G=N*10;w*=10,D*=10;for(let tt=0;tt<13;tt++)if(!(k&&!k[tt])){for(let $ of p.areas[tt])for(let j=0;j<$.length;j+=4){let it=Math.hypot($[j]-w,$[j+1]-D);it<G&&(G=it,H=tt)}for(let $ of p.towns[tt].s.O){let j=Math.hypot($[0]/10-w,$[1]/10-D)*.8;j<G&&(G=j,H=tt)}}return H>=0?H:F}let Dn=2,We=2,Je={l:0,r:0,t:0,b:0},Lr=[0,0],B1=[...p.areas.flatMap(w=>w.flatMap(D=>{let k=[];for(let N=0;N<D.length;N+=16)k.push([D[N]/10,D[N+1]/10]);return k})),[f.uFrame.value.x,f.uFrame.value.y],[f.uFrame.value.x,f.uFrame.value.w],[f.uFrame.value.z,f.uFrame.value.y],[f.uFrame.value.z,f.uFrame.value.w]],ed="",Ph=null;function Ih(){let w=[Dn,We,Je.l,Je.r,Je.t,Je.b].join();if(w===ed)return{...Ph};let D=Math.max(120,Dn-Je.l-Je.r)*.965,k=Math.max(120,We-Je.t-Je.b)*.955,N=53,F=We/(2*Math.tan(27*Math.PI/360)),H=Math.sin(N*Math.PI/180),G=Math.cos(N*Math.PI/180),tt=-13,$=14,j=700;for(let it=0;it<14;it++){let J=9,st=-9,dt=9,St=-9;for(let[wt,Et]of B1){let Ft=j+G*(Et-$),Kt=(wt-tt)/Ft,jt=H*(Et-$)/Ft;J=Math.min(J,Kt),st=Math.max(st,Kt),dt=Math.min(dt,jt),St=Math.max(St,jt)}tt+=(J+st)/2*j,$+=(dt+St)/2*j/H,j*=Math.max((st-J)*F/D,(St-dt)*F/k)}return ed=w,Ph={x:tt,y:$,d:j,az:0,el:N},{...Ph}}let At={x:-13,y:14,d:800,az:0,el:53},ne={...At},z1=null,Ga=null;function V1(w){let D=w.flatMap(it=>Array.isArray(it)?[it]:p.areas[it].flatMap(J=>{let st=[];for(let dt=0;dt<J.length;dt+=16)st.push([J[dt]/10,J[dt+1]/10]);return st})),k=Math.max(120,Dn-Je.l-Je.r)*.94,N=Math.max(120,We-Je.t-Je.b)*.9,F=We/(2*Math.tan(27*Math.PI/360)),H=0,G=0,tt=300,$=50;for(let[it,J]of D)H+=it/D.length,G+=J/D.length;for(let it=0;it<14;it++){$=gr(tt);let J=Math.sin($*Math.PI/180),st=Math.cos($*Math.PI/180),dt=9,St=-9,wt=9,Et=-9;for(let[Ft,Kt]of D){let jt=Math.max(20,tt+st*(Kt-G)),$t=(Ft-H)/jt,Me=J*(Kt-G)/jt;dt=Math.min(dt,$t),St=Math.max(St,$t),wt=Math.min(wt,Me),Et=Math.max(Et,Me)}H+=(dt+St)/2*tt,G+=(wt+Et)/2*tt/J,tt*=Math.max((St-dt)*F/k,(Et-wt)*F/N)}let j=Ih();return tt>j.d*.96?j:{x:H,y:G,d:Math.max(60,tt),az:0,el:$}}let Ha=0,$s=0,ds=!1,nd=w=>{ds=!1,Ga=null,Object.assign(ne,Ih()),w&&Object.assign(At,ne),Eo=-1,Ir=0,Se()};function G1(w,D=1,k=!1,N){ds=!1;let F=p.towns[w],H=Math.max(120,Dn-Je.l-Je.r),G=Math.max(120,We-Je.t-Je.b),tt=Math.tan(27*Math.PI/360),$=Math.max(F.R/100,7)+4,j=Math.max(2.15*$*We/(2*tt)/H,2*$*.62*We/(2*tt)/G)*D;Object.assign(ne,{x:F.c[0]/100,y:F.c[1]/100,d:j,az:0,el:gr(j)-3},N),k&&Object.assign(At,ne),Se()}function Ro(){let w=Ih();ne.d=Qe(ne.d,.36,w.d*1.12);let D=1-Qe(ne.d/w.d,0,1);ne.x=Qe(ne.x,re(w.x,-185,D**.6),re(w.x,185,D**.6)),ne.y=Qe(ne.y,re(w.y,-165,D**.6),re(w.y,195,D**.6))}function H1(){let w=At.el*Math.PI/180,[D,k]=Ta(At),N=At.x+D,F=At.y+k,H=Aa(At.d),G=Math.sin(w)*At.d,tt=Mm(At.d,Dn<We),$=H?re(1+G,Em(N,F,Ga,Ks),H):1+G;M.position.set(N,F,$),M.up.set(0,0,1),M.lookAt(At.x,At.y,$-G),M.fov=tt.fov,M.near=tt.near,M.far=At.d*9+500,f.uNear.value=M.near,M.aspect=Dn/We,M.setViewOffset(Dn,We,Lr[0],Lr[1],Dn,We),M.updateProjectionMatrix(),M.updateMatrixWorld(),M.matrixWorldInverse.copy(M.matrixWorld).invert(),f.uVP.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),f.uEye.value.copy(M.position),f.uFog.value.set(re(At.d*1.25+20,3,H),re(At.d*4.2+260,54,H)),f.uPx.value=2*Math.tan(M.fov*Math.PI/360)/We,O.visible=At.d<42,O.visible&&(_(),f.uLens.value.copy(M.matrixWorld).setPosition(0,0,0).multiply(M.projectionMatrixInverse));let j=M.matrixWorld.elements;f.uRight.value.set(j[0],j[1],j[2]),f.uUp.value.set(j[4],j[5],j[6])}let Wa=new ot;function ps(w,D,k=.62){Wa.set(w/Dn*2-1,1-D/We*2,.5).unproject(M).sub(M.position),At.d<3&&(k=M.position.z-.2);let N=(k-M.position.z)/Wa.z;return N>0&&(At.d>=3||N<6)?[M.position.x+Wa.x*N,M.position.y+Wa.y*N]:null}let Si=new Map,ms=0,W1=null,Zs=!1,qa=w=>{let D=i.getBoundingClientRect();return[w.clientX-D.left,w.clientY-D.top]},q1=w=>{Zs&&(i.setPointerCapture?.(w.pointerId),Si.set(w.pointerId,qa(w)),ms=0,W1=null,z1=null,$s=0,i.classList.add("drag"))},X1=w=>{let D=qa(w);if(!Si.has(w.pointerId)){if(w.pointerType==="mouse"&&t.onHover){let N=ps(...D);t.onHover(N?Co(...N):-1,...D)}return}let k=Si.get(w.pointerId);if(Si.size===1){let N=D[0]-k[0],F=D[1]-k[1];if(ms+=Math.abs(N)+Math.abs(F),ms<5&&w.pointerType!=="mouse")return;if(w.buttons&2||w.shiftKey)yf(ne,N*.25,F*.18),At.az=ne.az,At.el=ne.el,ne.d<6.6&&(At.x=ne.x,At.y=ne.y);else if(ne.d<4)Sm(ne,N,F,We),Ro(),At.x=ne.x,At.y=ne.y;else{let H=ps(...k),G=ps(...D);H&&G&&(ne.x+=H[0]-G[0],ne.y+=H[1]-G[1],Ro(),At.x=ne.x,At.y=ne.y)}Si.set(w.pointerId,D)}else if(Si.size===2){let N=[...Si].find(([J])=>J!==w.pointerId)[1],F=Math.hypot(D[0]-N[0],D[1]-N[1]),H=Math.hypot(k[0]-N[0],k[1]-N[1])||1,G=Math.atan2(D[1]-N[1],D[0]-N[0]),tt=Math.atan2(k[1]-N[1],k[0]-N[0]);ms+=9;let $=[(D[0]+N[0])/2,(D[1]+N[1])/2],j=ps(...$);Lh(H/F,j,!0);let it=(G-tt)*180/Math.PI;it>180&&(it-=360),it<-180&&(it+=360),yf(ne,it*.8,0),Object.assign(At,ne),Si.set(w.pointerId,D)}ms>=5&&(ds=!0),Se()};function Lh(w,D,k){let N=ne.d;ne.d*=w,Ro();let F=1-ne.d/N;D&&F>0&&N>4&&(ne.x+=(D[0]-ne.x)*F,ne.y+=(D[1]-ne.y)*F),(N>1.05||ne.d>1.05)&&(ne.el=gr(ne.d)),ne.d>6.6&&(Ga=null),Ro(),k&&Object.assign(At,ne),ds=!0,Se()}let Y1=w=>{if(!Si.has(w.pointerId))return;let D=qa(w);if(Si.delete(w.pointerId),i.classList.remove("drag"),ms<6&&Zs&&t.onHero){let k=td(...D);if(k){t.onHero(k);return}}if(ms<6&&Zs&&t.onFolk){let k=_1(...D);if(k){t.onFolk(Wf(k));return}}if(ms<6&&Zs&&t.onPick){let k=ps(...D);if(k){let N=-1,F=1e9;p.towns.forEach((H,G)=>{let tt=Cr(G),$=Math.hypot(k[0]-tt[0],k[1]-tt[1]-1)/(H.R/100);$<F&&(F=$,N=G)}),t.onPick(F<1.15?N:Co(...k),...D)}}},K1=w=>{Zs&&(w.preventDefault(),Lh(Math.exp(Qe(w.deltaY,-120,120)*(w.ctrlKey?.006:.0016)),ps(...qa(w))))};i.addEventListener("pointerdown",q1),i.addEventListener("pointermove",X1),i.addEventListener("pointerup",Y1),i.addEventListener("pointercancel",w=>{Si.delete(w.pointerId),i.classList.remove("drag")}),i.addEventListener("pointerleave",()=>t.onHover&&t.onHover(-1)),i.addEventListener("wheel",K1,{passive:!1}),i.addEventListener("contextmenu",w=>Zs&&w.preventDefault());let Jn=1,Xa=0,gs=0,Nr=0,Nh=0,Ya=!0,pe=!!t.still,vs=t.night?1:0,Js=vs,Po=null,Ka=!1,Dh=1,id=1,$a=(w,D,k,N)=>N.set(re(w[0],D[0],k),re(w[1],D[1],k),re(w[2],D[2],k));function $1(){let w=vs;if(Po){let k=(f.uT.value-Po.t)/Po.d;if(k>=1)Po=null;else{let N=Vn(.18,.42,k)*(1-Vn(.66,.92,k));w=vs<.5?N*.92:1-N}}f.uMix.value=w,$a(ls.sunC,mh.sunC,Vn(0,.8,w),f.uSunC.value),$a(ls.sky,mh.sky,w,f.uSkyC.value),$a(ls.gnd,mh.gnd,w,f.uGndC.value);let D=1-Vn(3,14,At.d);if(f.uSkyC.value.multiplyScalar(1-.22*D*(1-w)),f.uGndC.value.multiplyScalar(1-.3*D*(1-w)),$a(ls.haze,mh.haze,w,f.uHaze.value),w>.02&&w<.98){let k=Math.sin(w*Math.PI);f.uSunC.value.multiply(new ot(1+.1*k,1-.18*k,1-.42*k)),f.uHaze.value.multiply(new ot(1+.3*k,1-.02*k,1-.18*k))}}let xs=go,ys=go,_s=null,Za=!1;function Z1(w){if(_s){let J=(f.uT.value-_s.t)/_s.d;ys=J<1?Rf((.36+J)%1,Za):go,J>=1&&(_s=null)}if(xs!==ys){let J=pe?1:1-Math.exp(-w*(_s?9:2.2)),st=0;xs=xs.map((dt,St)=>{let wt=ys[St]-dt;return st=Math.max(st,Math.abs(wt)),dt+wt*J}),(st<.002||pe)&&(xs=ys)}let[D,k,N,F,H,G,tt,$]=xs;if(f.uYa.value.set(D,k,N,F),f.uYb.value.set(H,$),F>0){let J=1-f.uMix.value;f.uSunC.value.multiply(new ot(1-.13*F,1-.07*F,1+.03*F)),f.uGndC.value.multiplyScalar(1+.75*F),f.uSkyC.value.multiply(new ot(1-.06*F*J,1-.02*F*J,1+.03*F*J))}let j=tt*.3*Qe((95-At.d)/40,0,1),it=pe?0:Math.max(G*(At.d>200?.7:1),j);Bt.visible=it>.01,it>.01&&(f.uFk.value.set(it,G>=j?0:1),f.uFl.value.set(At.x,At.y,0,Qe(At.d*1.35,16,470)))}function sd(w){f.uStill.value=pe?1:0,$s&&(Ha+=($s-Ha)*(1-Math.exp(-w*2.2)),Math.abs(Math.log(ne.d/At.d))<.012&&Math.hypot(ne.x-At.x,ne.y-At.y)<At.d*.01&&($s=0)),f.uT.value+=w;let D=f.uT.value,k=1-Math.exp(-w*($s?Ha:4.2));pe&&(Object.assign(At,ne),vs=Js);let N=$s?.42*Math.hypot(ne.x-At.x,ne.y-At.y):0;At.d*=Math.exp(Math.log((ne.d+N)/At.d)*k),At.x=re(At.x,ne.x,k),At.y=re(At.y,ne.y,k),At.az=ne.az+(1-k)*Math.atan2(Math.sin((At.az-ne.az)*Math.PI/180),Math.cos((At.az-ne.az)*Math.PI/180))*180/Math.PI,At.el=re(At.el,N>1?gr(ne.d+N):ne.el,k);{let F=pe?1:k,H=(Je.r-Je.l)/2,G=(Je.b-Je.t)/2;Lr=[re(Lr[0],H,F),re(Lr[1],G,F)]}vs=Math.abs(Js-vs)<.004?Js:re(vs,Js,1-Math.exp(-w*3)),f.uSel.value=re(f.uSel.value,Ir,pe?1:1-Math.exp(-w*7)),f.uPaint.value=re(f.uPaint.value,Rh,pe?1:1-Math.exp(-w*11)),f.uPaint.value<.004&&!Rh&&(f.uPaint.value=0),Ja.step(w,pe),f.uReal.value=re(f.uReal.value,Ja.on?0:Tr,pe?1:1-Math.exp(-w*2.4)),f.uReal.value<.004&&!Tr&&(f.uReal.value=0),f.uOld.value=re(f.uOld.value,Ar,pe?1:1-Math.exp(-w*(Tr&&!Ar?.7:2.4))),f.uOld.value<.004&&!Ar&&(f.uOld.value=0),f.uRealK.value=pe?1:Math.min(1,f.uRealK.value+w/1.7),f.uFourK.value=pe?1:Math.min(1,f.uFourK.value+w/1.7),f.uFour.value=re(f.uFour.value,Ja.on?0:ka,pe?1:1-Math.exp(-w*2.4)),f.uFour.value<.004&&!ka&&(f.uFour.value=0),$1(),Z1(w),Dh=re(Dh,id,1-Math.exp(-w*3)),f.uGo.value+=w*(Dh-1);for(let F=0;F<13;F++)if(g[F]!==d[F]){let H=d[F];g[F]=pe||Math.abs(g[F]-H)<.01?H:re(g[F],H,1-Math.exp(-w*9)),f.uLight.value[F]=y[F]*g[F]}if(vh.forEach((F,H)=>{let G=(F[0]+D*.42*(1+.2*H%3)+230)%470-230;Ht.P.array[H*4]=G,f.uCloud.value[H].set(G,F[1],F[2]*1.05,f.uCl.value*(1-f.uMix.value*.6))}),Ht.P.needsUpdate=!0,f.uFar.value=.95*Vn(150,460,At.d),f.uCl.value=Vn(170,420,At.d)*(se&&se.clouds===0?0:.93),Ht.m.visible=f.uCl.value>.01,H1(),se&&x1(pe?0:w),D<br&&!pe)!de&&(D*30|0)%4===0&&(de=1),D-_n>.35&&(de=2);else if(br&&D>=br){br=0,de=2;let F=Rn.length;Rn=[],F&&Uf()}Tn(),yn.render(v,M,Nn,At.d,pe||!w),Gn(v,M,At.d,f.uQuality.value),t.onFrame&&t.onFrame(Qs)}function js(w){if(Xa=0,Ka||!Ya)return;let D=gs?Math.min(.05,(w-gs)/1e3):.016;if(gs&&!pe){let k=w-gs;if(k>27?Nr++:k<20&&Nh++,Nr+Nh>=50){let N=Math.min(devicePixelRatio||1,2);Nr>24&&Jn>.8?(Jn=Math.max(.8,Jn*.84),l.setPixelRatio(Jn),l.setSize(Dn,We,!1)):Nr>24&&k>75?f.uQuality.value?(f.uQuality.value=0,de=2):Jn>.65&&(Jn=.65,l.setPixelRatio(Jn),l.setSize(Dn,We,!1)):Nr<3&&Jn<N&&!js.max&&(Jn=Math.min(N,Jn*1.12),l.setPixelRatio(Jn),l.setSize(Dn,We,!1),js.n=(js.n||0)+1,js.n>4&&(js.max=1)),Nr=Nh=0}}gs=w,sd(pe?0:D),pe||(Xa=requestAnimationFrame(js))}function Se(){!Xa&&Ya&&!Ka&&!J1&&(Xa=requestAnimationFrame(js))}let J1=!!t.manual,Fh=()=>{let w=i.getBoundingClientRect();Dn=Math.max(2,Math.round(w.width)),We=Math.max(2,Math.round(w.height)),l.setPixelRatio(Jn),l.setSize(Dn,We,!1),Se()};Jn=t.ratio||Math.min(devicePixelRatio||1,e?1.75:1.5),Fh(),new ResizeObserver(()=>{Fh(),Ro()}).observe(i),document.addEventListener("visibilitychange",()=>{Ya=!document.hidden,gs=0,Ya&&Se()}),i.addEventListener("webglcontextlost",w=>{w.preventDefault(),Ka=!0,t.onLost&&t.onLost()});let Di=new ot,Ja=l1({R:l,U:f,cam:M,picture:Ra,texture:w=>u(w,Yn,!0),meshes:Ee,ask:Se}),j1=()=>se?se.t>9?8:se.t>4?5:0:0,Io=null;function Q1(w,D,k){if(!Io||Io.of!==se||Io.a!==Ys){let tt=[];for(let $ of tn.values())if($.t===Ys&&$.t0<1e8){let[j,it]=Zn($.m);j*$.s>.3&&it*$.s>.25&&tt.push([$.x,$.y,$.z+j*$.s*.88,it*$.s*.72])}Io={of:se,a:Ys,L:tt}}let N=M.position,F=w-N.x,H=D-N.y,G=F*F+H*H||1;for(let[tt,$,j,it]of Io.L){let J=((tt-N.x)*F+($-N.y)*H)/G;if(J>0&&J<1&&(N.x+F*J-tt)**2+(N.y+H*J-$)**2<it*it&&N.z+(k-N.z)*J<j)return 0}return Math.sqrt(G+(k-N.z)**2)}let Qs={map:p,loadDetail:_,sees:Q1,get high(){return!!f.uQuality.value},quality(w){f.uQuality.value=w?1:0,de=2,Se()},set:d1,home:nd,visit:G1,zoom:Lh,cur:At,goal:ne,info:()=>l.info.render,get strayed(){return ds},get ratio(){return Jn},size:Fh,pad(w,D){Je={...Je,...w},D&&(Lr=[(Je.r-Je.l)/2,(Je.b-Je.t)/2]),Se()},free(w){Zs=w,i.style.touchAction=w?"none":""},still(w){pe=w,gs=0,Se()},stop(w){Ka=w,gs=0,w||Se()},round(w,D){Za=!!D,_s=w&&!pe?{t:f.uT.value,d:w}:null,_s||(ys=go),Se()},season(w,D,k){_s=null,Za=!!k,ys=Rf(w,Za),D&&(xs=ys),(xs!==ys||D)&&Se()},get year(){return xs},rise:Ja,hour(w){id=w?w.wind:1;for(let D=0;D<13;D++)d[D]=w&&w.lit?w.lit[D]:1;w&&(Js=w.dark),Se()},night(w,D){Js=w?1:0,D&&(vs=Js),Se()},swing(w){Po=w&&!pe?{t:f.uT.value,d:w}:null},select(w){w>=0?(w!==Eo&&O1(w),Ir=1):Ir=0,Eo=w,Se()},clouds(w){f.uCl.value=w},paint(w){w&&(Lt(),f.uLev.value.set(w),f.uHov.value=-1),Rh=w?1:0,Se()},hover(w){f.uHov.value=w,Se()},at(w,D,k,N){let F=ps(w,D);return F?{a:k1(F[0],F[1],k,N),x:F[0],y:F[1]}:{a:-1}},hold:A1,holdAt(w,D){if(!Mn)return;let k=ps(w,D);Mn.on=!!k,k&&(Mn.gx=k[0],Mn.gy=k[1],Mn.new&&(Mn.x=k[0],Mn.y=k[1],Mn.new=!1)),Se()},letGo(w,D){if(!Mn)return;if(Mn.end=!0,w===void 0||w<0){Mn.on=!1,Se();return}let k=null;if(D){for(let[F,H]of tn)if(F.startsWith(D)&&H.t1<0&&(k=H,!Mn.first))break}let N=Cr(w);Mn.to=k?{x:k.x,y:k.y,z:k.z,s:k.s}:{x:N[0],y:N[1],z:1,s:.4},Se()},heroes:U1,heroAt(w){let D=Pr.get(w);if(!D||!D.at)return null;let[k,N,F,H]=D.at,G=Qs.project(k,N,F),tt=Qs.project(k,N,F+H);return[tt[0],tt[1],G[1]-tt[1],k,N,F,H]},hit:td,street(w,D=!1,k=0,N){ds=!1,k=k||Qe(28*We/844,17,31);let F=Rr(w,0);Object.assign(ne,{x:F[0],y:F[1]+1.4,d:k,az:0,el:gr(k)+j1()},N),D&&Object.assign(At,ne),Eo=-1,Ir=0,Se()},spots:za,glide(w){Ha=0,$s=w},look(w,D,k,N){ds=!1,Ga=N?.deck||null,Object.assign(ne,{x:w,y:D,d:k,az:0,el:gr(k)},N),k<42&&_(),Se()},find(w){let D=null;for(let[k,N]of tn)if(k.startsWith(w)&&N.m!=="blades"&&N.m!=="vanes"&&N.m!=="sails"&&N.m!=="wheel"&&(!D||N.t1<0)&&(D=N,N.t1<0))break;return D&&[D.x,D.y,D.z]},locations:()=>t1(p,tn,An,Er,Rr),eyeStop(w){let D=p.towns[w.town],k=tn.get(w.key);return w.kind==="streets"?wm(D,Xi(D,se.areas[w.town])):Tm(D,w,k,Tf[k?.m])},realm:Th,four:C1,owners(w){qs=w},prepare:w=>{Yf(w)},crews(w){Er=w,(!w||pe)&&Se()},marks(w){Eh=w||[],Se()},frame(w,D){ds=!1,Object.assign(ne,V1(w)),D&&Object.assign(At,ne),Eo=-1,Ir=0,Se()},folkAt(){if(!cn||f.uT.value>cn.t1)return null;let w=cn.q;return Qs.project(w[0],w[1],w[2]+cn.h*1.12)},get near(){return fs},askFolk:Wf,feast:M1,cheer(w,D=5){Gf[w]=f.uT.value+D,Se()},get folk(){return Ia.length},get crowd(){return En},get works(){return _h.length},town(w,D){let k=Cr(w),N=se?se.areas[w].age:0;return D?Di.set(k[0],k[1]-3.4-f.uFar.value*(f.uTown.value[w].z-1.5)*.9,.4):Di.set(k[0],k[1]+2.2+f.uFar.value*(f.uTown.value[w].z-1.5)*.8,1.5+[1.5,1.8,2.4,2.4,3,3.4,4][N]*(1+f.uFar.value)),Di.project(M),[(Di.x*.5+.5)*Dn,(.5-Di.y*.5)*We,Di.z<1]},project(w,D,k){return Di.set(w,D,k).project(M),Math.abs(Di.z)>1?[-1e5,-1e5]:[(Di.x*.5+.5)*Dn,(.5-Di.y*.5)*We]},step(w,D=1){for(let k=0;k<D;k++)sd(w)},get puffs(){return te.instanceCount},smS:Gt,smQ:De,renderer:l,U:f};return nd(!0),Qs}export{M5 as createWorld};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
